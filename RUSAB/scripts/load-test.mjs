// Basic API load test for a small RUSAB pilot exam.
// Run: API_URL=https://... SET_ID=set_... COUNT=20 CONCURRENCY=5 node scripts/load-test.mjs
const api = process.env.API_URL;
const setId = process.env.SET_ID;
const count = Math.max(1, Math.min(500, Number(process.env.COUNT || 10)));
const concurrency = Math.max(1, Math.min(50, Number(process.env.CONCURRENCY || 5)));
if (!api || !setId) {
  console.error("Set API_URL and SET_ID environment variables.");
  process.exit(1);
}
const results = [];
let next = 0;
async function candidate(i) {
  const started = Date.now();
  const phone = "017" + String((Date.now() + i) % 100000000).padStart(8, "0");
  try {
    const startRes = await fetch(api, { method:"POST", headers:{"content-type":"text/plain;charset=utf-8"}, body:JSON.stringify({action:"start",set:setId,name:`Load Test ${i+1}`,college:"RUSAB Pilot",phone}) });
    const start = await startRes.json();
    if (!startRes.ok || !start.ok) throw new Error(`start: ${start.error || startRes.status}`);
    const saveRes = await fetch(api, { method:"POST", headers:{"content-type":"text/plain;charset=utf-8"}, body:JSON.stringify({action:"save",token:start.token,answers:{}}) });
    const save = await saveRes.json();
    if (!saveRes.ok || !save.ok) throw new Error(`save: ${save.error || saveRes.status}`);
    const submitRes = await fetch(api, { method:"POST", headers:{"content-type":"text/plain;charset=utf-8"}, body:JSON.stringify({action:"submit",token:start.token,answers:{}}) });
    const submit = await submitRes.json();
    if (!submitRes.ok || !submit.ok) throw new Error(`submit: ${submit.error || submitRes.status}`);
    results.push({ok:true,ms:Date.now()-started});
  } catch (e) { results.push({ok:false,ms:Date.now()-started,error:e.message}); }
}
async function worker(){ while(true){const i=next++;if(i>=count)return;await candidate(i);} }
const allStart=Date.now();
await Promise.all(Array.from({length:Math.min(concurrency,count)},worker));
const elapsed=Date.now()-allStart;
const ok=results.filter(x=>x.ok), bad=results.filter(x=>!x.ok), times=ok.map(x=>x.ms).sort((a,b)=>a-b);
const percentile=p=>times.length?times[Math.min(times.length-1,Math.ceil(p*times.length)-1)]:null;
console.log(JSON.stringify({requested:count,concurrency,success:ok.length,failed:bad.length,total_ms:elapsed,avg_success_ms:ok.length?Math.round(ok.reduce((s,x)=>s+x.ms,0)/ok.length):null,p50_ms:percentile(.50),p95_ms:percentile(.95),errors:bad.slice(0,10)},null,2));
if(bad.length)process.exitCode=1;
