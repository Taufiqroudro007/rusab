const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const encoder = new TextEncoder();

function response(data, status = 200, origin = "*") {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, "access-control-allow-origin": origin, "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS", "access-control-allow-headers": "Content-Type,Authorization", "vary": "Origin", "x-content-type-options": "nosniff" } });
}
function fail(error, status = 400, origin = "*") { return response({ ok: false, error }, status, origin); }
function allowedOrigin(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : (origin === "" ? "*" : "null");
}
function json(value, fallback = {}) { try { return JSON.parse(value || ""); } catch { return fallback; } }
function id(prefix = "") { return prefix + crypto.randomUUID(); }
function base64url(bytes) { let s = ""; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,""); }
function unbase64url(s) { s = s.replace(/-/g,"+").replace(/_/g,"/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
async function sha256(value) { return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)))); }
async function hmac(value, secret) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return base64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value))));
}
async function makeSession(email, secret) {
  const payload = base64url(encoder.encode(JSON.stringify({ sub: email, exp: Math.floor(Date.now()/1000) + 8*60*60 })));
  return payload + "." + await hmac(payload, secret);
}
async function verifySession(request, env) {
  const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token || !env.ADMIN_SECRET) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || signature !== await hmac(payload, env.ADMIN_SECRET)) return null;
  try { const data = JSON.parse(new TextDecoder().decode(unbase64url(payload))); return data.exp > Date.now()/1000 ? data : null; } catch { return null; }
}
async function body(request) { try { return await request.json(); } catch { return {}; } }
function cleanText(v, max = 5000) { return String(v ?? "").trim().slice(0, max); }
function safeQuestion(row, includeAnswer = false) {
  const q = { id: row.id, question: row.question, question_bn: row.question_bn || "", options: json(row.options_json, {}), options_bn: json(row.options_bn_json, {}), image_url: row.image_url || "" };
  if (includeAnswer) Object.assign(q, { correct_option: row.correct_option, explanation: row.explanation || "", explanation_bn: row.explanation_bn || "" });
  return q;
}
async function audit(env, actor, action, entity = "", entityId = "") {
  await env.DB.prepare("INSERT INTO admin_audit(actor,action,entity,entity_id) VALUES(?,?,?,?)").bind(actor, action, entity, entityId).run();
}
async function publicSets(env) {
  const sets = await env.DB.prepare(`SELECT s.*, (SELECT COUNT(*) FROM questions q WHERE q.set_id=s.id AND q.status='published') AS questions FROM exam_sets s WHERE s.published=1 ORDER BY s.created_at DESC`).all();
  const live = await env.DB.prepare(`SELECT l.*, s.duration_min FROM live_exams l LEFT JOIN exam_sets s ON s.id=l.set_id WHERE l.published=1 ORDER BY l.start_at`).all();
  return {
    sets: sets.results.map(s => ({ id:s.id, title:s.title, title_bn:s.title_bn, unit:s.unit, questions:s.questions, duration_min:s.duration_min, marks_per_question:s.marks_per_question, negative_marks:s.negative_marks })),
    live: live.results.map(x => ({ id:x.id, set_id:x.set_id, title:x.title, title_bn:x.title_bn, unit:x.unit, start:x.start_at, end:x.end_at, note:x.note, note_bn:x.note_bn, form_url:x.mode === "google_form" ? x.form_url : "", result_url:x.result_url || "", mode:x.mode })),
    now: Date.now()
  };
}
async function startAttempt(env, data) {
  const setId = cleanText(data.set, 100), name = cleanText(data.name, 60), college = cleanText(data.college, 80), phone = cleanText(data.phone, 20);
  if (name.length < 2 || college.length < 2 || !/^01[3-9]\d{8}$/.test(phone)) return { error:"bad_name" };
  const set = await env.DB.prepare("SELECT * FROM exam_sets WHERE id=? AND published=1").bind(setId).first();
  if (!set) return { error:"not_found" };
  const existing = await env.DB.prepare("SELECT status FROM exam_attempts WHERE set_id=? AND phone=? ORDER BY created_at DESC LIMIT 1").bind(setId, phone).first();
  if (existing?.status === "submitted") return { error:"already_taken" };
  if (existing?.status === "in_progress") return { error:"attempt_exists" };
  const rows = await env.DB.prepare("SELECT * FROM questions WHERE set_id=? AND status='published' ORDER BY RANDOM() LIMIT ?").bind(setId, set.question_limit).all();
  if (!rows.results.length) return { error:"no_questions" };
  const token = crypto.randomUUID() + crypto.randomUUID(), tokenHash = await sha256(token), attemptId = id("att_"), now = Date.now();
  const deadline = now + set.duration_min * 60000;
  await env.DB.prepare(`INSERT INTO exam_attempts(id,token_hash,set_id,candidate_name,college,phone,started_at,deadline_at,assigned_question_ids) VALUES(?,?,?,?,?,?,?,?,?)`).bind(attemptId, tokenHash, setId, name, college, phone, now, deadline, JSON.stringify(rows.results.map(q=>q.id))).run();
  return { token, ranked:true, questions:rows.results.map(r => safeQuestion(r)), remaining_sec:set.duration_min*60, set:{ id:set.id,title:set.title,title_bn:set.title_bn,unit:set.unit,questions:rows.results.length,duration_min:set.duration_min,marks_per_question:set.marks_per_question,negative_marks:set.negative_marks } };
}
async function submitAttempt(env, data) {
  const token = cleanText(data.token, 200), tokenHash = await sha256(token);
  const attempt = await env.DB.prepare(`SELECT a.*,s.marks_per_question,s.negative_marks,s.allow_review FROM exam_attempts a JOIN exam_sets s ON s.id=a.set_id WHERE a.token_hash=?`).bind(tokenHash).first();
  if (!attempt) return { error:"invalid_token" };
  if (attempt.status === "submitted") return json(attempt.result_json, { error:"already_submitted" });
  if (attempt.status !== "in_progress") return { error:"expired" };
  const now = Date.now();
  if (now > attempt.deadline_at + 30000) {
    await env.DB.prepare("UPDATE exam_attempts SET status='expired' WHERE id=?").bind(attempt.id).run();
    return { error:"expired" };
  }
  const savedAnswers = json(attempt.answers_json, {});
  const incomingAnswers = data.answers && typeof data.answers === "object" ? data.answers : {};
  const answers = { ...savedAnswers, ...incomingAnswers };
  const assignedIds = json(attempt.assigned_question_ids, []);
  if (!Array.isArray(assignedIds) || !assignedIds.length) return { error:"attempt_data_error" };
  const placeholders = assignedIds.map(()=>'?').join(',');
  const rows = await env.DB.prepare(`SELECT * FROM questions WHERE set_id=? AND id IN (${placeholders})`).bind(attempt.set_id, ...assignedIds).all();
  if (rows.results.length !== assignedIds.length) return { error:"attempt_data_error" };
  let correct=0, wrong=0, skipped=0, total=0;
  const review=[];
  for (const q of rows.results) {
    const your = cleanText(answers[q.id], 1) || "";
    const has = Object.prototype.hasOwnProperty.call(answers,q.id) && ['A','B','C','D'].includes(your);
    if (!has) skipped++; else if (your === q.correct_option) correct++; else wrong++;
    total += Number(attempt.marks_per_question);
    if (attempt.allow_review) review.push({ id:q.id, your, answer:q.correct_option, explanation:q.explanation, explanation_bn:q.explanation_bn });
  }
  const score = Math.max(0, correct*Number(attempt.marks_per_question) - wrong*Number(attempt.negative_marks));
  const seconds = Math.max(0, Math.min(Math.floor((now-attempt.started_at)/1000), Math.floor((attempt.deadline_at-attempt.started_at)/1000)));
  const result = { score, total, correct, wrong, skipped, seconds, ranked:true, rank:0, participants:0, review };
  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM exam_attempts WHERE set_id=? AND status='submitted'").bind(attempt.set_id).first();
  const rank = await env.DB.prepare("SELECT COUNT(*)+1 AS n FROM exam_attempts WHERE set_id=? AND status='submitted' AND (score>? OR (score=? AND duration_seconds<?))").bind(attempt.set_id,score,score,seconds).first();
  result.rank = rank.n; result.participants = count.n + 1;
  await env.DB.prepare(`UPDATE exam_attempts SET submitted_at=?,answers_json=?,score=?,total_marks=?,correct_count=?,wrong_count=?,skipped_count=?,duration_seconds=?,status='submitted',result_json=? WHERE id=?`).bind(now,JSON.stringify(answers),score,total,correct,wrong,skipped,seconds,JSON.stringify(result),attempt.id).run();
  return result;
}
async function saveAnswers(env, data) {
  const token=cleanText(data.token,200), tokenHash=await sha256(token);
  const attempt=await env.DB.prepare("SELECT * FROM exam_attempts WHERE token_hash=?").bind(tokenHash).first();
  if(!attempt) return {error:"invalid_token"};
  if(attempt.status!=="in_progress") return {error:"expired"};
  if(Date.now()>attempt.deadline_at+30000) return {error:"expired"};
  const assigned=json(attempt.assigned_question_ids,[]), incoming=data.answers&&typeof data.answers==="object"?data.answers:{};
  const clean={};
  for(const qid of assigned){const value=incoming[qid];if(["A","B","C","D"].includes(value)) clean[qid]=value;}
  await env.DB.prepare("UPDATE exam_attempts SET answers_json=? WHERE id=? AND status='in_progress'").bind(JSON.stringify(clean),attempt.id).run();
  return {saved:true,saved_count:Object.keys(clean).length};
}
async function leaderboard(env, setId, period) {
  const since = period === "today" ? Date.now()-86400000 : period === "week" ? Date.now()-7*86400000 : period === "month" ? Date.now()-30*86400000 : 0;
  const where = setId === "all" ? "" : " AND set_id=?";
  const params = since ? [since] : [];
  let sql = `SELECT candidate_name AS name,college,score,duration_seconds AS seconds,set_id FROM exam_attempts WHERE status='submitted' AND submitted_at>=?${where} ORDER BY score DESC,duration_seconds ASC LIMIT 100`;
  if (!since) { sql = `SELECT candidate_name AS name,college,score,duration_seconds AS seconds,set_id FROM exam_attempts WHERE status='submitted'${where} ORDER BY score DESC,duration_seconds ASC LIMIT 100`; }
  if (setId !== "all") params.push(setId);
  const result = await env.DB.prepare(sql).bind(...params).all();
  return { rows:result.results.map((r,i)=>({...r,rank:i+1,exams:1})), total:result.results.length };
}
async function adminRoute(request, env, url, origin) {
  const path = url.pathname.replace(/^\/admin\/?/, "");
  if (path === "login" && request.method === "POST") {
    const data = await body(request);
    if (!env.ADMIN_PASSWORD || !env.ADMIN_SECRET) return fail("admin_not_configured",503,origin);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipHash = await sha256(ip);
    const now = Date.now();
    const limit = await env.DB.prepare("SELECT * FROM admin_login_limits WHERE ip_hash=?").bind(ipHash).first();
    if (limit?.locked_until > now) return fail("login_locked",429,origin);
    if (cleanText(data.password,256) !== env.ADMIN_PASSWORD) {
      if (!limit || now-limit.window_start > 15*60*1000) {
        await env.DB.prepare(`INSERT INTO admin_login_limits(ip_hash,attempts,window_start,locked_until) VALUES(?,1,?,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=1,window_start=excluded.window_start,locked_until=0`).bind(ipHash,now).run();
      } else {
        const attempts=limit.attempts+1, locked=attempts>=5?now+15*60*1000:0;
        await env.DB.prepare("UPDATE admin_login_limits SET attempts=?,locked_until=? WHERE ip_hash=?").bind(attempts,locked,ipHash).run();
      }
      return fail("invalid_credentials",401,origin);
    }
    await env.DB.prepare("DELETE FROM admin_login_limits WHERE ip_hash=?").bind(ipHash).run();
    const token = await makeSession(cleanText(env.ADMIN_EMAIL || "admin",120),env.ADMIN_SECRET);
    return response({ok:true,token,expires_in:28800},200,origin);
  }
  const session = await verifySession(request,env);
  if (!session) return fail("unauthorized",401,origin);
  if (path === "me" && request.method === "GET") return response({ok:true,email:session.sub},200,origin);
  if (path === "sets" && request.method === "GET") {
    const rows=await env.DB.prepare(`SELECT s.*,(SELECT COUNT(*) FROM questions q WHERE q.set_id=s.id) AS question_count FROM exam_sets s ORDER BY s.created_at DESC`).all();
    return response({ok:true,sets:rows.results},200,origin);
  }
  if (path === "sets" && request.method === "POST") {
    const d=await body(request), setId=id("set_");
    if (!cleanText(d.title,160)) return fail("bad_input",400,origin);
    await env.DB.prepare(`INSERT INTO exam_sets(id,title,title_bn,unit,description,duration_min,marks_per_question,negative_marks,question_limit,published,allow_review) VALUES(?,?,?,?,?,?,?,?,?,?,?)`).bind(setId,cleanText(d.title,160),cleanText(d.title_bn,160),cleanText(d.unit,30),cleanText(d.description,1000),Math.max(1,Math.min(240,Number(d.duration_min)||10)),Number(d.marks_per_question)||1,Math.max(0,Number(d.negative_marks)||0),Math.max(1,Math.min(200,Number(d.question_limit)||10)),d.published?1:0,d.allow_review===false?0:1).run();
    await audit(env,session.sub,"create","exam_set",setId); return response({ok:true,id:setId},200,origin);
  }
  if (path === "questions" && request.method === "GET") {
    const setId=url.searchParams.get("set")||""; const rows=await env.DB.prepare("SELECT * FROM questions WHERE set_id=? ORDER BY created_at DESC").bind(setId).all();
    return response({ok:true,questions:rows.results.map(q=>({...q,options:json(q.options_json,{}),options_bn:json(q.options_bn_json,{}),options_json:undefined,options_bn_json:undefined}))},200,origin);
  }
  if (path.startsWith("sets/") && request.method === "PUT") {
    const sid=path.split("/")[1], d=await body(request);
    await env.DB.prepare(`UPDATE exam_sets SET title=?,title_bn=?,unit=?,description=?,duration_min=?,marks_per_question=?,negative_marks=?,question_limit=?,published=?,allow_review=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(cleanText(d.title,160),cleanText(d.title_bn,160),cleanText(d.unit,30),cleanText(d.description,1000),Math.max(1,Math.min(240,Number(d.duration_min)||10)),Number(d.marks_per_question)||1,Math.max(0,Number(d.negative_marks)||0),Math.max(1,Math.min(200,Number(d.question_limit)||10)),d.published?1:0,d.allow_review===false?0:1,sid).run();
    await audit(env,session.sub,"update","exam_set",sid); return response({ok:true},200,origin);
  }
  if (path.startsWith("sets/") && request.method === "DELETE") {
    const sid=path.split("/")[1]; await env.DB.prepare("DELETE FROM exam_sets WHERE id=?").bind(sid).run(); await audit(env,session.sub,"delete","exam_set",sid); return response({ok:true},200,origin);
  }
  if (path === "questions" && request.method === "POST") {
    const d=await body(request), qid=id("q_");
    const opts=d.options||{}; if(!d.set_id||!cleanText(d.question,5000)||Object.keys(opts).length<2||!opts[d.correct_option]) return fail("bad_question",400,origin);
    const set=await env.DB.prepare("SELECT id FROM exam_sets WHERE id=?").bind(d.set_id).first(); if(!set) return fail("not_found",404,origin);
    await env.DB.prepare(`INSERT INTO questions(id,set_id,subject,topic,question,question_bn,options_json,options_bn_json,correct_option,explanation,explanation_bn,image_url,difficulty,status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(qid,d.set_id,cleanText(d.subject,100),cleanText(d.topic,100),cleanText(d.question,5000),cleanText(d.question_bn,5000),JSON.stringify(opts),JSON.stringify(d.options_bn||{}),d.correct_option,cleanText(d.explanation,3000),cleanText(d.explanation_bn,3000),cleanText(d.image_url,1000),cleanText(d.difficulty,20)||"medium",d.status==="published"?"published":"draft").run();
    await audit(env,session.sub,"create","question",qid); return response({ok:true,id:qid},200,origin);
  }
  if (path.startsWith("questions/") && request.method === "PUT") {
    const qid=path.split("/")[1], d=await body(request), opts=d.options||{};
    if(!cleanText(d.question,5000)||Object.keys(opts).length<2||!opts[d.correct_option]) return fail("bad_question",400,origin);
    await env.DB.prepare(`UPDATE questions SET subject=?,topic=?,question=?,question_bn=?,options_json=?,options_bn_json=?,correct_option=?,explanation=?,explanation_bn=?,image_url=?,difficulty=?,status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(cleanText(d.subject,100),cleanText(d.topic,100),cleanText(d.question,5000),cleanText(d.question_bn,5000),JSON.stringify(opts),JSON.stringify(d.options_bn||{}),d.correct_option,cleanText(d.explanation,3000),cleanText(d.explanation_bn,3000),cleanText(d.image_url,1000),cleanText(d.difficulty,20)||"medium",d.status==="published"?"published":"draft",qid).run();
    await audit(env,session.sub,"update","question",qid); return response({ok:true},200,origin);
  }
  if (path.startsWith("questions/") && request.method === "DELETE") {
    const qid=path.split("/")[1]; await env.DB.prepare("DELETE FROM questions WHERE id=?").bind(qid).run(); await audit(env,session.sub,"delete","question",qid); return response({ok:true},200,origin);
  }
  if (path === "live" && request.method === "GET") { const r=await env.DB.prepare("SELECT * FROM live_exams ORDER BY start_at DESC").all(); return response({ok:true,live:r.results},200,origin); }
  if (path === "live" && request.method === "POST") {
    const d=await body(request), lid=id("live_");
    if(!cleanText(d.title,160)||!Number(d.start_at)||!Number(d.end_at)||Number(d.end_at)<=Number(d.start_at)) return fail("bad_input",400,origin);
    await env.DB.prepare(`INSERT INTO live_exams(id,set_id,title,title_bn,unit,start_at,end_at,note,note_bn,mode,form_url,result_url,published) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(lid,d.set_id||null,cleanText(d.title,160),cleanText(d.title_bn,160),cleanText(d.unit,30),Number(d.start_at),Number(d.end_at),cleanText(d.note,1000),cleanText(d.note_bn,1000),d.mode==="google_form"?"google_form":"integrated",cleanText(d.form_url,1000),cleanText(d.result_url,1000),d.published?1:0).run();
    await audit(env,session.sub,"create","live_exam",lid); return response({ok:true,id:lid},200,origin);
  }
  if (path.startsWith("live/") && request.method === "DELETE") { const lid=path.split("/")[1]; await env.DB.prepare("DELETE FROM live_exams WHERE id=?").bind(lid).run(); await audit(env,session.sub,"delete","live_exam",lid); return response({ok:true},200,origin); }
  if (path === "results" && request.method === "GET") { const r=await env.DB.prepare(`SELECT id,set_id,candidate_name,college,phone,score,total_marks,correct_count,wrong_count,skipped_count,duration_seconds,submitted_at,status FROM exam_attempts ORDER BY created_at DESC LIMIT 300`).all(); return response({ok:true,results:r.results},200,origin); }
  return fail("not_found",404,origin);
}
export default {
  async fetch(request, env) {
    const origin=allowedOrigin(request,env), url=new URL(request.url);
    if(request.method==="OPTIONS") return new Response(null,{status:204,headers:{"access-control-allow-origin":origin,"access-control-allow-methods":"GET,POST,PUT,DELETE,OPTIONS","access-control-allow-headers":"Content-Type,Authorization","access-control-max-age":"86400","vary":"Origin"}});
    if(origin==="null") return fail("origin_not_allowed",403,"null");
    try {
      if(url.pathname.startsWith("/admin/")) return await adminRoute(request,env,url,origin);
      if(request.method==="GET" && url.searchParams.get("action")==="sets") return response({ok:true,...await publicSets(env)},200,origin);
      if(request.method==="GET" && url.searchParams.get("action")==="leaderboard") return response({ok:true,...await leaderboard(env,url.searchParams.get("set")||"all",url.searchParams.get("period")||"all")},200,origin);
      if(request.method==="POST") {
        const d=await body(request);
        if(d.action==="start") { const r=await startAttempt(env,d); return r.error?fail(r.error,400,origin):response({ok:true,...r},200,origin); }
        if(d.action==="save") { const r=await saveAnswers(env,d); return r.error?fail(r.error,400,origin):response({ok:true,...r},200,origin); }
        if(d.action==="submit") { const r=await submitAttempt(env,d); return r.error?fail(r.error,400,origin):response({ok:true,...r},200,origin); }
      }
      return fail("not_found",404,origin);
    } catch(e) { console.error(e); return fail("server",500,origin); }
  }
};
