/* Practice exam (scored and ranked by the Google Apps Script) and live Google Form exams */
const SAVE_KEY = "rusab_attempt";
let answerSaveTimer = null;
let answerSaveChain = Promise.resolve();
function queueAnswerSave() {
  if (!exam.run || !CONFIG.EXAM_API_URL) return;
  clearTimeout(answerSaveTimer);
  answerSaveTimer = setTimeout(() => { const payload = { action: "save", token: exam.run?.token, answers: exam.run?.answers || {} }; answerSaveChain = answerSaveChain.then(() => api(null, payload)).catch(() => {}); }, 500);
}
const exam = { view: "list", sets: [], live: [], offset: 0, loaded: false, loading: false, error: "", fetchedAt: 0,
  set: null, run: null, result: null, board: null, boardSet: "all", period: "all", busy: false, formError: "" };

async function api(params, body) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
  try {
    const url = CONFIG.EXAM_API_URL + (params ? "?" + new URLSearchParams(params) : "");
    // "text/plain" keeps the browser from sending a pre-check that Apps Script cannot answer
    const res = await fetch(url, body ? { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: stop.signal } : { signal: stop.signal });
    const data = await res.json();
    if (!data.ok) throw Object.assign(new Error(data.error), { code: data.error });
    return data;
  } catch (err) {
    if (!err.code) err.code = "server";
    throw err;
  } finally { clearTimeout(timer); }
}
const errorText = (code) => t(STRINGS.en["err_" + code] ? "err_" + code : "err_server");

async function loadExams(force) {
  if (!CONFIG.EXAM_API_URL || exam.loading || (!force && Date.now() - exam.fetchedAt < 60000)) return;
  exam.loading = true; exam.fetchedAt = Date.now();
  try {
    const data = await api({ action: "sets" });
    Object.assign(exam, { sets: data.sets, live: data.live, offset: data.now - Date.now(), loaded: true, error: "" });
  } catch (err) { exam.error = err.code; }
  exam.loading = false;
  // Never redraw a running exam or a half-filled start form
  if (exam.view === "list") renderPractice();
  renderLive();
}
function examShown() { loadExams(); renderLive(); }

const saveRun = () => store.set(SAVE_KEY, exam.run ? JSON.stringify(exam.run) : null);
const clock = (sec) => { const s = Math.max(0, Math.round(sec)), h = Math.floor(s / 3600); return `${h ? h + ":" : ""}${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; };
const answeredCount = () => Object.keys(exam.run.answers).length;

function show(view) {
  exam.view = view; renderPractice();
  if (state.page === "admission" && state.sub === "practice") $("exam-root").scrollIntoView({ block: "start" });
}

async function beginExam(form) {
  if (exam.busy) return;
  const f = new FormData(form);
  const who = { name: String(f.get("name")).trim(), college: String(f.get("college")).trim(), phone: latinDigits(f.get("phone")).replace(/[\s-]/g, "").replace(/^(\+?88)/, "") };
  const fail = (code) => { $("start-error").textContent = errorText(code); };
  if (who.name.length < 2 || who.college.length < 2) return fail("bad_name");
  if (!/^01[3-9]\d{8}$/.test(who.phone)) return fail("bad_phone");
  const button = form.querySelector("button[type=submit]");
  exam.busy = true; button.disabled = true; $("start-error").textContent = t("loading");
  try {
    const data = await api(null, { action: "start", set: exam.set.id, ...who });
    exam.run = { set: exam.set, token: data.token, ranked: data.ranked, questions: data.questions, answers: {}, endsAt: Date.now() + data.remaining_sec * 1000 };
    // Restarting the same unfinished attempt keeps the answers already chosen
    const old = JSON.parse(store.get(SAVE_KEY) || "null");
    if (old && data.ranked && old.set.id === exam.set.id && old.phone === who.phone) exam.run.answers = old.answers;
    exam.run.phone = who.phone;
    saveRun(); exam.formError = ""; show("run");
  } catch (err) { button.disabled = false; fail(err.code); }
  exam.busy = false;
}

async function submitExam() {
  if (exam.busy || !exam.run) return;
  exam.busy = true; exam.formError = ""; show("submitting");
  try {
    const run = exam.run;
    const data = await api(null, { action: "submit", token: run.token, answers: run.answers });
    exam.result = { ...data, set: run.set, questions: run.questions };
    exam.run = null; saveRun(); show("result");
  } catch (err) { exam.formError = err.code; show("failed"); }
  exam.busy = false;
}

async function openBoard(setId, period) {
  exam.boardSet = setId; exam.period = period; exam.board = null; exam.formError = ""; show("board");
  try {
    const data = await api({ action: "leaderboard", set: setId, period });
    if (exam.boardSet !== setId || exam.period !== period) return;     // a newer choice is loading
    exam.board = data;
  } catch (err) { exam.formError = err.code; }
  if (exam.view === "board") renderPractice();
}

const setInfo = (s) => `${t("q_count", { n: s.questions })} · ${t("minutes", { n: s.duration_min })} · ${t("marking", { plus: s.marks_per_question, minus: s.negative_marks })}`;

function viewList() {
  const resume = exam.run ? `<div class="card !border-amber-400 !bg-amber-50 mb-5 flex flex-wrap items-center justify-between gap-3">
      <p class="font-bold">${esc(L(exam.run.set, "title"))} · ${t("answered", { a: answeredCount(), b: exam.run.questions.length })}</p>
      <button type="button" class="btn-primary" data-exam="resume">${t("resume_exam")}</button><p class="w-full text-xs text-slate-600">${t("finish_first")}</p></div>` : "";
  let body;
  if (!CONFIG.EXAM_API_URL) body = `<p class="text-sm text-slate-500">${t("exam_soon")}</p>`;
  else if (!exam.loaded) body = exam.error ? `<p class="text-sm text-rose-700">${errorText(exam.error)}</p><button type="button" class="btn-light mt-2" data-exam="reload">${t("retry")}</button>` : `<p class="text-sm text-slate-500">${t("loading")}</p>`;
  else body = `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">${exam.sets.map((s, i) => `<div class="card flex flex-col justify-between gap-3">
        <div><span class="badge bg-blue-100 text-[#0d527a]">${esc(unitName(s.unit))}</span><h3 class="font-bold mt-2">${esc(L(s, "title"))}</h3><p class="text-sm text-slate-600 mt-1">${setInfo(s)}</p></div>
        <div class="flex gap-2"><button type="button" class="btn-primary flex-1" data-exam="pick" data-i="${i}" ${exam.run ? "disabled" : ""}>${t("start_exam")}</button><button type="button" class="btn-light" data-exam="board" data-set="${esc(s.id)}">${t("ranking")}</button></div>
      </div>`).join("") || `<p class="text-sm text-slate-500">${t("no_sets")}</p>`}</div>
      <button type="button" class="btn-dark mt-6" data-exam="board" data-set="all">🏆 ${t("overall_ranking")}</button>`;
  return `<p class="page-sub">${t("exam_intro")}</p>${resume}${body}`;
}

function viewForm() {
  const s = exam.set;
  return `<div class="max-w-xl"><h2 class="text-xl font-bold">${esc(L(s, "title"))}</h2><p class="page-sub">${setInfo(s)}</p>
    <form id="start-form" class="card space-y-4" novalidate>
      <label class="field"><span>${t("your_name")}</span><input name="name" maxlength="60" autocomplete="name" /></label>
      <label class="field"><span>${t("college")}</span><input name="college" maxlength="80" /></label>
      <label class="field"><span>${t("mobile")}</span><input name="phone" inputmode="tel" maxlength="17" autocomplete="tel" placeholder="01XXXXXXXXX" /></label>
      <p class="text-xs text-slate-600">${t("privacy_note")}</p><p class="text-xs font-semibold">${t("rules_note")}</p>
      <p id="start-error" class="text-sm font-semibold text-rose-700" role="status"></p>
      <div class="flex gap-2"><button type="submit" class="btn-primary flex-1">${t("begin")}</button><button type="button" class="btn-light" data-exam="list">${t("back")}</button></div>
    </form></div>`;
}

const optionText = (q, k) => (state.lang === "bn" && q.options_bn?.[k]) || q.options[k];
function viewRun() {
  const run = exam.run;
  return `<div class="max-w-3xl">
    <div class="timer card !py-3 flex items-center justify-between gap-3 mb-4">
      <p class="text-sm"><span class="text-slate-500">${t("time_left")}</span> <strong id="time-left" class="text-xl tabular-nums">${clock((run.endsAt - Date.now()) / 1000)}</strong></p>
      <p id="answered" class="text-xs text-slate-500">${t("answered", { a: answeredCount(), b: run.questions.length })}</p>
    </div>
    ${run.ranked ? "" : `<p class="mb-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm">${t("practice_only")}</p>`}
    <ol class="space-y-4">${run.questions.map((q, i) => `<li class="card">
      <fieldset><legend class="font-semibold mb-3 whitespace-pre-line break-words">${num(i + 1)}. ${esc(L(q, "question"))}</legend>
        ${imageUrl(q.image_url) ? `<img src="${esc(imageUrl(q.image_url))}" alt="" class="max-w-full mb-3 rounded-lg" />` : ""}
        <div class="space-y-2">${Object.keys(q.options).map(k => `<label class="option"><input type="radio" name="q-${esc(q.id)}" value="${k}" data-q="${esc(q.id)}" ${run.answers[q.id] === k ? "checked" : ""} class="mt-1" /><span class="break-words min-w-0">${esc(optionText(q, k))}</span></label>`).join("")}</div>
        <button type="button" class="text-xs text-slate-500 underline mt-2" data-exam="clear" data-q="${esc(q.id)}">${t("clear_choice")}</button>
      </fieldset></li>`).join("")}</ol>
    <div id="submit-area" class="mt-6"><button type="button" class="btn-primary w-full" data-exam="ask">${t("submit")}</button></div></div>`;
}

function viewResult() {
  const r = exam.result;
  const stat = (k, v) => `<div class="card text-center"><p class="text-2xl font-extrabold">${v}</p><p class="text-xs text-slate-500">${t(k)}</p></div>`;
  const review = (r.review || []).map((v) => {
    const i = r.questions.findIndex(q => q.id === v.id), q = r.questions[i];
    if (!q) return "";
    const tone = !v.your ? "!border-slate-300" : v.your === v.answer ? "!border-blue-400" : "!border-rose-400";
    return `<li class="card ${tone}"><p class="font-semibold whitespace-pre-line break-words">${num(i + 1)}. ${esc(L(q, "question"))}</p>
      <p class="text-sm mt-2">${t("your_answer")}: <strong>${v.your ? esc(optionText(q, v.your)) : "–"}</strong> ${!v.your ? "" : v.your === v.answer ? "✅" : "❌"}</p>
      <p class="text-sm">${t("right_answer")}: <strong>${esc(optionText(q, v.answer))}</strong></p>
      ${L(v, "explanation") ? `<p class="text-sm text-slate-600 mt-2 whitespace-pre-line break-words">${esc(L(v, "explanation"))}</p>` : ""}</li>`;
  }).join("");
  const status = r.ranked ? t("your_rank", { rank: r.rank, total: r.participants }) : t(r.late ? "late_note" : "practice_only");
  return `<div class="max-w-3xl"><h2 class="text-xl font-bold">${esc(L(r.set, "title"))}</h2>
    <div class="card !bg-[#0d527a] text-white text-center my-4"><p class="text-sm text-amber-300">${t("your_score")}</p><p class="text-5xl font-extrabold">${num(r.score)} / ${num(r.total)}</p><p class="mt-2 font-semibold">${status}</p></div>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${stat("correct", num(r.correct))}${stat("wrong", num(r.wrong))}${stat("skipped", num(r.skipped))}${stat("time_taken", clock(r.seconds))}</div>
    <div class="flex flex-wrap gap-2 my-5"><button type="button" class="btn-primary" data-exam="board" data-set="${esc(r.set.id)}">${t("ranking")}</button><button type="button" class="btn-light" data-exam="list">${t("back")}</button></div>
    ${review ? `<h3 class="font-bold text-lg mb-3">${t("review")}</h3><ol class="space-y-3">${review}</ol>` : ""}</div>`;
}

function viewBoard() {
  const all = exam.boardSet === "all", set = exam.sets.find(s => s.id === exam.boardSet);
  const chips = ["today", "week", "month", "all"].map(p => `<button type="button" class="chip ${p === exam.period ? "on" : ""}" data-exam="period" data-period="${p}">${t("p_" + p)}</button>`).join("");
  let body = `<p class="text-sm text-slate-500">${t("loading")}</p>`;
  if (exam.formError) body = `<p class="text-sm text-rose-700">${errorText(exam.formError)}</p>`;
  else if (exam.board) body = exam.board.rows.length ? `<div class="table-wrap"><table><thead><tr><th>${t("rank")}</th><th>${t("name")}</th><th>${t("college")}</th>${all ? `<th>${t("exams_taken")}</th>` : ""}<th>${t("score")}</th><th>${t("time")}</th></tr></thead>
      <tbody>${exam.board.rows.map(r => `<tr><td class="font-bold">${["🥇", "🥈", "🥉"][r.rank - 1] || num(r.rank)}</td><td class="font-semibold">${esc(r.name)}</td><td>${esc(r.college)}</td>${all ? `<td>${num(r.exams)}</td>` : ""}<td class="font-bold">${num(r.score)}</td><td class="tabular-nums">${clock(r.seconds)}</td></tr>`).join("")}</tbody></table></div>`
    : `<p class="text-sm text-slate-500">${t("no_ranks")}</p>`;
  return `<button type="button" class="btn-light mb-4" data-exam="list">← ${t("back")}</button>
    <h2 class="text-xl font-bold">🏆 ${all ? t("overall_ranking") : esc(set ? L(set, "title") : t("ranking"))}</h2><p class="page-sub">${t("rank_rule")}</p>
    <div class="flex flex-wrap gap-2 mb-4">${chips}</div>${body}`;
}

function renderPractice() {
  const root = $("exam-root");
  // Keep what the visitor typed if the language is switched on the start form
  const typed = $("start-form") ? Object.fromEntries(new FormData($("start-form"))) : null;
  const views = { list: viewList, form: viewForm, run: viewRun, result: viewResult, board: viewBoard,
    submitting: () => `<p class="font-semibold">${t("submitting")}</p>`,
    failed: () => `<div class="card max-w-xl"><p class="font-semibold text-rose-700">${t("submit_failed")}</p><p class="text-sm text-slate-600 mt-1">${errorText(exam.formError)}</p>
      <div class="flex flex-wrap gap-2 mt-4"><button type="button" class="btn-primary" data-exam="send">${t("retry")}</button><button type="button" class="btn-light" data-exam="discard">${t("discard")}</button></div></div>` };
  root.innerHTML = views[exam.view]();
  if (typed && $("start-form")) Object.entries(typed).forEach(([k, v]) => { $("start-form").elements[k].value = v; });
}

function duration(ms) {
  const m = Math.max(1, Math.ceil(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m / 60) % 24;
  return [d && `${num(d)} ${t("d_short")}`, h && `${num(h)} ${t("h_short")}`, !d && `${num(m % 60)} ${t("m_short")}`].filter(Boolean).join(" ");
}
function renderLive() {
  const now = Date.now() + exam.offset;
  let body;
  if (!CONFIG.EXAM_API_URL) body = `<p class="text-sm text-slate-500">${t("no_live")}</p>`;
  else if (!exam.loaded) body = `<p class="text-sm text-slate-500">${exam.error ? errorText(exam.error) : t("loading")}</p>`;
  else {
    const order = { live: 0, upcoming: 1, ended: 2 };
    const list = exam.live.map(x => ({ ...x, status: now < x.start ? "upcoming" : now <= x.end ? "live" : "ended" }))
      .sort((a, b) => order[a.status] - order[b.status] || (a.status === "ended" ? b.start - a.start : a.start - b.start));
    const tone = { live: "bg-rose-100 text-rose-700", upcoming: "bg-amber-100 text-amber-800", ended: "bg-slate-100 text-slate-600" };
    body = `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">${list.map(x => `<div class="card flex flex-col justify-between gap-3">
      <div><span class="badge ${tone[x.status]}">${t(x.status === "live" ? "live_now" : x.status)}</span> <span class="text-xs text-slate-500">${esc(unitName(x.unit))}</span>
        <h3 class="font-bold mt-2">${esc(L(x, "title"))}</h3><p class="text-sm text-slate-600">${showMoment(x.start)} – ${showMoment(x.end)}</p>
        ${L(x, "note") ? `<p class="text-sm text-slate-600 mt-1 whitespace-pre-line">${esc(L(x, "note"))}</p>` : ""}
        ${x.status !== "ended" ? `<p class="text-sm font-bold mt-2">${t(x.status === "live" ? "ends_in" : "starts_in", { t: duration((x.status === "live" ? x.end : x.start) - now) })}</p>` : ""}</div>
      ${x.status === "live" ? link(x.form_url, t("enter_exam") + " ↗", "btn-primary") : ""}
      ${x.status === "ended" ? link(x.result_url, t("see_result") + " ↗", "btn-light") || `<p class="text-xs text-slate-500">${t("result_soon")}</p>` : ""}
    </div>`).join("") || `<p class="text-sm text-slate-500">${t("no_live")}</p>`}</div>`;
  }
  $("live-root").innerHTML = `<p class="page-sub">${t("live_intro")}</p>${body}`;
}

function renderExam() { renderPractice(); renderLive(); }

function setupExam() {
  try {
    const saved = JSON.parse(store.get(SAVE_KEY) || "null");
    if (saved?.token && Array.isArray(saved.questions)) exam.run = saved;
  } catch {}
  const root = $("exam-root");
  root.addEventListener("submit", (e) => { e.preventDefault(); beginExam(e.target); });
  root.addEventListener("change", (e) => {
    if (!e.target.dataset.q || !exam.run) return;
    exam.run.answers[e.target.dataset.q] = e.target.value; saveRun(); queueAnswerSave();
    $("answered").textContent = t("answered", { a: answeredCount(), b: exam.run.questions.length });
  });
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-exam]");
    if (!el) return;
    const d = el.dataset;
    switch (d.exam) {
      case "pick": exam.set = exam.sets[d.i]; show("form"); break;
      case "list": show("list"); loadExams(true); break;
      case "reload": exam.error = ""; renderPractice(); loadExams(true); break;
      case "resume": show("run"); break;
      case "board": openBoard(d.set, "all"); break;
      case "period": openBoard(exam.boardSet, d.period); break;
      case "clear": delete exam.run.answers[d.q]; saveRun(); queueAnswerSave(); root.querySelectorAll(`input[data-q="${CSS.escape(d.q)}"]`).forEach(i => { i.checked = false; });
        $("answered").textContent = t("answered", { a: answeredCount(), b: exam.run.questions.length }); break;
      case "ask": $("submit-area").innerHTML = `<div class="card !border-amber-400"><p class="font-bold">${t("confirm_submit", { n: exam.run.questions.length - answeredCount() })}</p>
          <div class="flex gap-2 mt-3"><button type="button" class="btn-primary flex-1" data-exam="send">${t("submit")}</button><button type="button" class="btn-light" data-exam="resume">${t("cancel")}</button></div></div>`; break;
      case "send": submitExam(); break;
      case "discard": exam.run = null; saveRun(); show("list"); break;
    }
  });
  // Countdown; submits by itself when time runs out
  setInterval(() => {
    if (exam.run && Date.now() >= exam.run.endsAt && (exam.view === "run" || exam.view === "list")) { submitExam(); return; }
    if (exam.run && $("time-left")) $("time-left").textContent = clock((exam.run.endsAt - Date.now()) / 1000);
  }, 1000);
  // Live exam cards change from "upcoming" to "live" without a refresh
  setInterval(() => {
    if (state.page !== "admission" || state.sub !== "live") return;
    renderLive();
    const now = Date.now() + exam.offset;
    if (Date.now() - exam.fetchedAt > 15000 && exam.live.some(x => now >= x.start && now <= x.end && !x.form_url)) loadExams(true);
  }, 20000);
}
