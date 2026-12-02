/* Admission: RU & RUET switcher, university information, unit/group info, dates, eligibility, results and papers */

const showMoment = (iso) => {
  const d = new Date(iso);
  const datePart = d.toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
  const timePart = d.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Dhaka" });
  return `${datePart} . ${timePart}`;
};

const dhakaToday = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);

const unitKey = (v) => {
  const raw = String(v || "").trim();
  if (/^kha$/i.test(raw) || /খ/.test(raw)) return "Kha";
  if (/^ka$/i.test(raw) || /ক/.test(raw)) return "Ka";
  const x = raw.toUpperCase().replace(/UNIT|GROUP|ইউনিট|গ্রুপ|[^A-Z]/g, "");
  if (["A", "B", "C"].includes(x)) return x;
  if (x === "KA") return "Ka";
  if (x === "KHA") return "Kha";
  return "";
};

const unitName = (v) => unitKey(v) ? t("unit_" + unitKey(v)) : (v || t("unit_general"));
const uniLabel = (u) => t("uni_" + u);
const uniShort = (u) => t("uni_short_" + u);

state.uni = "RU";
state.infoUnit = "A";

const admConfig = () => CONFIG.ADMISSION[state.uni] || CONFIG.ADMISSION.RU;

function applicationStatus(A = admConfig(), u = state.uni) {
  const now = Date.now(), uni = uniShort(u);
  if (now < Date.parse(A.applyStart)) return t("apply_opens", { uni, date: showMoment(A.applyStart) });
  if (now <= Date.parse(A.applyEnd)) return t("apply_open", { uni, date: showMoment(A.applyEnd) });
  return t("apply_closed", { uni, date: showMoment(A.applyEnd) });
}

function renderUniSwitcher() {
  const box = $("uni-switcher");
  if (!box) return;
  box.innerHTML = ["RU", "RUET"].map(u => `
    <button type="button" data-uni="${u}"
      class="px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 transition flex items-center gap-2 ${state.uni === u
        ? "bg-[#0d527a] text-amber-400 border-[#0d527a] shadow-sm"
        : "bg-white text-[#06324d] border-slate-300 hover:border-[#0d527a]"}">
      <span aria-hidden="true">🏛️</span>
      <span>${esc(uniLabel(u))}</span>
    </button>
  `).join("");
}

function renderAdmissionCard() {
  const host = $("home-admission");
  if (!host) return;

  const today = dhakaToday(), now = Date.now();
  const nextFor = (u) => {
    const A = CONFIG.ADMISSION[u];
    const list = (A.dates && A.dates.length) ? A.dates.map(d => ({ unit: d.unit, date: d.examDate })) : A.exams;
    const next = list.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
    const days = next ? Math.round((Date.parse(next.date) - Date.parse(today)) / 864e5) : 0;
    return { A, next, days };
  };

  const ru = nextFor("RU"), ruet = nextFor("RUET");
  const appEntries = [
    { u: "RU", A: ru.A, open: now <= Date.parse(ru.A.applyEnd), text: applicationStatus(ru.A, "RU") },
    { u: "RUET", A: ruet.A, open: now <= Date.parse(ruet.A.applyEnd), text: applicationStatus(ruet.A, "RUET") }
  ];
  const activeApp = appEntries.find(x => x.open) || appEntries[0];

  const countdownSquare = (u, info, isGold) => {
    const badgeCls = isGold ? "bg-amber-400 text-[#06324d]" : "bg-[#06324d] text-amber-400";
    const boxCls = isGold ? "box-3d box-3d-gold" : "box-3d";
    if (!info.next) {
      return `<div class="${boxCls} min-w-0 p-2.5 text-center flex flex-col justify-center">
        <span class="mx-auto px-2 py-0.5 rounded-full text-[10px] font-extrabold ${badgeCls}">${esc(uniShort(u))}</span>
        <p class="text-xs text-slate-500 mt-1.5">${t("date_tba")}</p>
      </div>`;
    }
    return `<a href="#admission/dates" class="${boxCls} min-w-0 p-2.5 text-center flex flex-col items-center justify-between">
      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${badgeCls}">${esc(uniShort(u))}</span>
      <div class="my-1.5">
        <p class="text-2xl sm:text-[1.7rem] font-extrabold text-[#06324d] leading-none">${info.days ? num(info.days) : t("today")}</p>
        ${info.days ? `<p class="text-[10px] font-bold uppercase tracking-wider text-amber-700 mt-0.5">${t("days_left")}</p>` : ""}
      </div>
      <div class="w-full pt-1.5 border-t border-slate-200/80 text-[10px] leading-tight min-w-0">
        <p class="font-bold text-slate-800 truncate">${esc(unitName(info.next.unit))}</p>
        <p class="text-slate-500 mt-0.5">${esc(showDate(info.next.date))}</p>
      </div>
    </a>`;
  };

  host.innerHTML = `<div class="home-admission-card w-full max-w-[340px] mx-auto lg:mr-0 bg-white/95 text-slate-800 rounded-2xl p-3 sm:p-3.5 shadow-lg border-t-4 border-amber-400 flex flex-col justify-between">
    <h2 class="font-extrabold text-sm sm:text-base text-[#06324d] mb-2.5 text-center sm:text-left">${t("adm_card_title", { session: ru.A.session })}</h2>
    <div class="grid grid-cols-2 gap-2.5">
      ${countdownSquare("RU", ru, false)}
      ${countdownSquare("RUET", ruet, true)}
    </div>
    <div class="mt-2.5 bg-amber-100 border border-amber-300 text-[#06324d] px-2.5 py-2 rounded-xl text-center">
      <p class="text-xs sm:text-[13px] font-extrabold leading-snug break-words">${esc(activeApp.text)}</p>
    </div>
    <div class="grid grid-cols-2 gap-2 mt-2.5">
      <a href="#admission/dates" class="btn-light !py-1.5 !px-2 !text-xs font-bold text-center">${t("tab_dates")}</a>
      <a href="#admission/check" class="btn-gold !py-1.5 !px-2 !text-xs text-center">${t("btn_check")}</a>
    </div>
  </div>`;
}

function renderInfo() {
  const A = admConfig();
  const keys = Object.keys(A.units || {});
  if (!keys.includes(state.infoUnit)) state.infoUnit = keys[0] || "A";
  const uKey = state.infoUnit;
  const u = (A.units && A.units[uKey]) || {};

  const switcher = keys.map(k =>
    `<button type="button" data-info-unit="${k}" class="chip ${k === uKey ? "on" : ""}">${esc(unitName(k))}</button>`
  ).join("");

  const detailCard = (icon, labelKey, valueObj) => {
    const val = valueObj ? both(valueObj) : "";
    if (!val) return "";
    return `<div class="card border-l-4 border-l-[#06324d] flex flex-col gap-1">
      <h3 class="text-xs font-extrabold uppercase tracking-wider text-amber-700">${icon} ${t(labelKey)}</h3>
      <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">${esc(val)}</p>
    </div>`;
  };

  $("adm-info").innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex flex-wrap gap-2">${switcher}</div>
      <div class="flex flex-wrap gap-2 text-xs">
        ${link(A.noticeUrl, t("official_notice") + " ↗", "btn-light")}
        ${A.conditionsUrl !== A.noticeUrl ? link(A.conditionsUrl, t("official_conditions") + " ↗", "btn-light") : ""}
        ${link(A.portalUrl, t("official_portal") + " ↗", "btn-gold")}
      </div>
    </div>
    <div class="rounded-2xl bg-gradient-to-r from-[#06324d] to-[#0d527a] text-white p-6 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-[#06324d] text-xs font-extrabold uppercase">${esc(uniShort(state.uni))}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-amber-400 text-xs font-bold">${esc(unitName(uKey))}</span>
        </div>
        <h2 class="text-xl sm:text-2xl font-extrabold">${esc(u.title ? both(u.title) : unitName(uKey))}</h2>
        <p class="text-xs text-blue-200 mt-1">${esc(u.helpline ? both(u.helpline) : "")}</p>
      </div>
      <div class="flex gap-2">
        ${link(u.noticeUrl || A.noticeUrl, t("lbl_unit_notice") + " ↗", "btn-gold")}
        <a href="#about/contact" class="btn-light">${t("helpline")}</a>
      </div>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${detailCard("💳", "lbl_fee", u.fee)}
      ${detailCard("✅", "lbl_eligibility", u.eligibility)}
      ${detailCard("📝", "lbl_exam_system", u.examSystem)}
      ${detailCard("🎯", "lbl_pass_mark", u.passMark)}
      ${detailCard("⚠️", "lbl_negative", u.negativeMarks)}
      ${detailCard("🧮", "lbl_calculator", u.calculator)}
      ${detailCard("🏆", "lbl_merit", u.meritFormula)}
      ${detailCard("💺", "lbl_seats", u.seats)}
      ${detailCard("📌", "lbl_conditions", u.subjectConditions)}
      ${detailCard("📚", "lbl_syllabus", u.syllabus)}
    </div>
    <p class="text-xs text-slate-500 mt-4">${t("official_warning")}</p>
  `;
}

function renderProfile() {
  const A = admConfig();
  const P = A.profile;
  const box = $("adm-profile");
  if (!box) return;
  if (!P) {
    box.innerHTML = `<p class="text-sm text-slate-500">${t("coming_soon")}</p>`;
    return;
  }

  const grouped = [];
  (P.rows || []).forEach(r => {
    const catName = both(r.cat);
    let grp = grouped.find(g => g.cat === catName);
    if (!grp) { grp = { cat: catName, items: [] }; grouped.push(grp); }
    grp.items.push(r);
  });

  const twoColRowsHtml = grouped.map(g => `
    <tr>
      <td colspan="2" class="bg-sky-50/90 text-[#06324d] font-extrabold text-xs uppercase tracking-wider py-2 px-4 border-y border-sky-100">${esc(g.cat)}</td>
    </tr>
    ${g.items.map(r => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="font-semibold text-[#06324d] align-top w-1/3">${esc(both(r.field))}</td>
        <td class="text-slate-700 leading-relaxed whitespace-pre-line">${esc(both(r.detail))}</td>
      </tr>
    `).join("")}
  `).join("");

  const facultiesHtml = (P.faculties || []).map((f, idx) => `
    <details class="acc-item" data-acc-group="faculties" ${idx === 0 ? "open" : ""}>
      <summary><span>${esc(both(f.name))}</span><span class="acc-chevron" aria-hidden="true">▼</span></summary>
      <div class="p-4 bg-slate-50/70 border-t border-slate-100">
        <ul class="space-y-1.5 text-sm text-slate-700">
          ${(f.depts || []).map(d => `<li class="flex items-start gap-2"><span class="text-amber-500 font-bold">•</span><span>${esc(d)}</span></li>`).join("")}
        </ul>
      </div>
    </details>
  `).join("");

  const institutesHtml = (P.institutes || []).map((inst, idx) => `
    <details class="acc-item" data-acc-group="institutes" ${idx === 0 ? "open" : ""}>
      <summary><span>${esc(both(inst.name))}</span><span class="acc-chevron" aria-hidden="true">▼</span></summary>
      <div class="p-4 bg-slate-50/70 border-t border-slate-100 text-sm text-slate-700 leading-relaxed">${esc(both(inst.desc))}</div>
    </details>
  `).join("");

  const highlightsHtml = (P.highlights || []).map(h => `
    <div class="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 border-l-4 border-l-amber-400">
      <h4 class="font-extrabold text-sm text-[#06324d] mb-1">🏅 ${esc(both(h.title))}</h4>
      <p class="text-xs text-slate-600 leading-relaxed">${esc(both(h.text))}</p>
    </div>
  `).join("");

  // Both logos are shown in University Information. Add these files beside index.html:
  // ru-logo.png and ruet-logo.png. Missing files are hidden gracefully.
  const universityLogos = `
    <div class="university-logo-group flex items-center gap-3 shrink-0" aria-label="University logos">
      <img src="ru-logo.png" alt="University of Rajshahi logo" loading="lazy"
        class="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white p-1 object-contain border border-white/50"
        onerror="this.style.display='none'" />
      <img src="ruet-logo.png" alt="Rajshahi University of Engineering & Technology logo" loading="lazy"
        class="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white p-1 object-contain border border-white/50"
        onerror="this.style.display='none'" />
    </div>`;

  box.innerHTML = `
    <div class="space-y-8">
      <div class="rounded-2xl bg-gradient-to-r from-[#06324d] to-[#0d527a] text-white p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div class="max-w-3xl">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/60 text-amber-400 text-xs font-extrabold uppercase mb-2">${esc(uniShort(state.uni))}</span>
          <h2 class="text-xl sm:text-2xl font-extrabold">${esc(uniLabel(state.uni))}</h2>
          <p class="text-sm text-sky-100 mt-1.5 leading-relaxed">${esc(both(P.summary))}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          ${universityLogos}
          ${link(A.portalUrl, t("official_portal") + " ↗", "btn-gold shrink-0")}
        </div>
      </div>

      <div class="grid lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8 table-wrap shadow-sm">
          <table>
            <thead><tr><th class="w-1/3">${t("prof_col_field")}</th><th>${t("prof_col_detail")}</th></tr></thead>
            <tbody>${twoColRowsHtml}</tbody>
          </table>
        </div>
        ${highlightsHtml ? `
          <div class="lg:col-span-4 card border-t-4 border-t-amber-400 space-y-3">
            <h3 class="text-base font-extrabold text-[#06324d] flex items-center gap-1.5">✨ ${t("prof_highlights")}</h3>
            <div class="space-y-3">${highlightsHtml}</div>
          </div>
        ` : ""}
      </div>

      <div class="grid lg:grid-cols-2 gap-6 items-start">
        ${facultiesHtml ? `
          <div class="space-y-3">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-lg font-extrabold text-[#06324d]">🏛️ ${t("prof_faculties")}</h3>
              <span class="text-xs text-slate-500">${t("prof_expand_hint")}</span>
            </div>
            <div class="space-y-2.5">${facultiesHtml}</div>
          </div>
        ` : ""}
        ${institutesHtml ? `
          <div class="space-y-3">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-lg font-extrabold text-[#06324d]">🔬 ${t("prof_institutes")}</h3>
              <span class="text-xs text-slate-500">${t("prof_expand_hint")}</span>
            </div>
            <div class="space-y-2.5">${institutesHtml}</div>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function renderDates() {
  const A = admConfig();
  const rows = A.dates || [];
  $("adm-dates").innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
      <div>
        <h2 class="text-xl font-bold text-slate-900">${t("exam_dates", { uni: uniLabel(state.uni) })}</h2>
        <p class="text-sm text-slate-600">${t("dates_sub", { uni: uniShort(state.uni), session: A.session })}</p>
      </div>
      ${link(A.portalUrl, t("official_portal") + " ↗", "btn-primary")}
    </div>
    <div class="table-wrap shadow-sm">
      <table>
        <thead><tr><th>${t("unit")}</th><th>${t("col_app_start")}</th><th>${t("col_app_end")}</th><th>${t("col_exam_date")}</th><th>${t("col_result_date")}</th><th>${t("col_sub_choice")}</th></tr></thead>
        <tbody>${rows.map(r => `
          <tr>
            <td class="font-bold text-[#06324d]">${esc(unitName(r.unit))}</td>
            <td>${esc(showDate(parseDate(r.appStart), r.appStart))}</td>
            <td>${esc(showDate(parseDate(r.appEnd), r.appEnd))}</td>
            <td class="font-bold text-amber-800 bg-amber-50/70">${esc(showDate(parseDate(r.examDate), r.examDate))}</td>
            <td>${esc(showDate(parseDate(r.resultDate), r.resultDate))}</td>
            <td>${esc(showDate(parseDate(r.subjectChoiceEnd), r.subjectChoiceEnd))}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="text-xs text-slate-500 mt-4">${esc(applicationStatus(A, state.uni))} • ${t("official_warning")}</p>
  `;
}

function checkEligibility(group, year, ssc, hsc) {
  const A = admConfig(), rule = A.rules[group], round = (n) => Math.round(n * 100);
  if (!rule) return { pass: false, checks: [{ ok: false, text: t("err_fill") }] };
  const total = (round(ssc) + round(hsc)) / 100;
  const checks = [
    { ok: A.hscYears.includes(Number(year)), text: t("crit_year", { years: A.hscYears.map(y => num(y)).join(" / ") }) },
    { ok: round(ssc) >= round(rule.ssc), text: t("crit_ssc", { min: num(rule.ssc, 2) }) },
    { ok: round(hsc) >= round(rule.hsc), text: t("crit_hsc", { min: num(rule.hsc, 2) }) },
    { ok: round(total) >= round(rule.total), text: t("crit_total", { min: num(rule.total, 2), got: num(total, 2) }) }
  ];
  return { pass: checks.every(c => c.ok), checks };
}

function setupAdmission() {
  const uniSwitcher = $("uni-switcher");
  if (uniSwitcher) uniSwitcher.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-uni]");
    if (!btn || btn.dataset.uni === state.uni) return;
    state.uni = btn.dataset.uni;
    state.infoUnit = Object.keys(admConfig().units || {})[0] || "A";
    const checkResult = $("check-result");
    if (checkResult) checkResult.innerHTML = "";
    renderAdmission();
  });

  const profile = $("adm-profile");
  if (profile) profile.addEventListener("click", (e) => {
    const summary = e.target.closest("summary");
    if (!summary) return;
    const current = summary.parentElement;
    const group = current.dataset.accGroup;
    if (!current.open && group) {
      profile.querySelectorAll(`details[data-acc-group="${group}"][open]`).forEach(el => {
        if (el !== current) el.removeAttribute("open");
      });
    }
  });

  const info = $("adm-info");
  if (info) info.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-info-unit]");
    if (!btn) return;
    state.infoUnit = btn.dataset.infoUnit;
    renderInfo();
  });

  const checkForm = $("check-form");
  if (checkForm) {
    checkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const A = admConfig();
      const f = new FormData(e.target), group = f.get("group"), year = f.get("year"), out = $("check-result");
      const gpa = (v) => {
        const s = latinDigits(v).trim().replace(",", ".");
        return /^\d(\.\d{1,2})?$/.test(s) && +s >= 1 && +s <= 5 ? +s : null;
      };
      const links = `<p class="text-sm mt-3">${link(A.noticeUrl, t("official_notice") + " ↗", "text-[#06324d] font-semibold underline")}${A.conditionsUrl !== A.noticeUrl ? ` · ${link(A.conditionsUrl, t("official_conditions") + " ↗", "text-[#06324d] font-semibold underline")}` : ""}</p>`;

      if (state.uni === "RUET" && group && group !== "science") {
        out.innerHTML = `<div class="card !bg-rose-50 !border-rose-300"><p class="font-bold text-rose-800">${t("res_ruet_science_only")}</p>${links}</div>`;
        return;
      }
      if (group === "other") {
        out.innerHTML = `<div class="card border-amber-300"><p class="font-bold">${t("res_other")}</p>${links}</div>`;
        return;
      }
      const ssc = gpa(f.get("ssc")), hsc = gpa(f.get("hsc"));
      if (!group || !year || ssc === null || hsc === null) {
        out.innerHTML = `<p class="text-sm font-semibold text-rose-700">${t("err_fill")}</p>`;
        return;
      }
      const r = checkEligibility(group, year, ssc, hsc);
      const extraNote = state.uni === "RUET" ? t("res_ruet_note") : t("res_note");
      out.innerHTML = `<div class="card ${r.pass ? "!bg-blue-50 !border-blue-300" : "!bg-rose-50 !border-rose-300"}">
        <p class="font-extrabold">${t(r.pass ? "res_pass" : "res_fail")}</p>
        <ul class="mt-2 text-sm space-y-1">${r.checks.map(c => `<li>${c.ok ? "✅" : "❌"} ${esc(c.text)}</li>`).join("")}</ul>
        ${r.pass ? `<p class="text-sm mt-3 font-medium text-[#06324d]">${extraNote}</p><p class="text-sm mt-1">${esc(applicationStatus(A, state.uni))}</p>` : ""}${links}
      </div>`;
    });
    checkForm.addEventListener("input", () => {
      const result = $("check-result");
      if (result) result.innerHTML = "";
    });
  }

  ["res-unit", "res-dept", "res-metric"].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener("input", renderResults);
  });
  ["paper-unit", "paper-year"].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener("input", renderPapers);
  });
}

const byUni = (rows) => (rows || []).filter(r => (r.university || "RU").trim().toUpperCase() === state.uni);

function renderResults() {
  const rows = byUni(state.results || []);
  $("results-sub").textContent = t("results_sub", { uni: uniShort(state.uni) });
  options($("res-unit"), [...new Set(rows.map(r => unitKey(r.unit)).filter(Boolean))].sort().map(u => [u, unitName(u)]), t("all_units"));
  const unit = $("res-unit").value, inUnit = rows.filter(r => !unit || unitKey(r.unit) === unit);
  options($("res-dept"), [...new Map(inUnit.map(r => [r.department, L(r, "department")])).entries()].sort((a, b) => a[1].localeCompare(b[1])), t("all_departments"));
  options($("res-metric"), [["last_score", t("last_score")], ["last_merit_position", t("last_position")]]);
  const dept = $("res-dept").value, metric = $("res-metric").value;
  const list = inUnit.filter(r => !dept || r.department === dept)
    .sort((a, b) => b.year.localeCompare(a.year) || a.department.localeCompare(b.department));
  const columns = [["year", "year"], ["unit", "unit"], ["shift", "shift"], ["department", "department"], ["applicant_group", "group"], ["seats", "seats"], ["last_merit_position", "last_position"], ["last_score", "last_score"]]
    .filter(([c]) => list.some(r => r[c]));
  $("res-table").innerHTML = list.length ? `<div class="table-wrap"><table><thead><tr>${columns.map(([, k]) => `<th>${t(k)}</th>`).join("")}<th>${t("source")}</th></tr></thead>
    <tbody>${list.slice(0, 300).map(r => `<tr>${columns.map(([c]) => `<td>${esc(L(r, c))}</td>`).join("")}<td>${link(r.source_url, "↗", "text-[#06324d] font-bold")}</td></tr>`).join("")}</tbody></table></div>`
    : `<p class="text-sm text-slate-500 col-span-full">${rows.length ? t("no_match") : t("no_results", { uni: uniShort(state.uni) })}</p>`;

  $("res-chart-box").classList.toggle("hidden", !rows.length);
  if (!rows.length || state.sub !== "results") return;
  const value = (r) => { const n = parseFloat(latinDigits(r[metric])); return isNaN(n) ? null : n; };
  const points = list.filter(r => value(r) !== null);
  const series = (r) => [r.unit && unitName(r.unit), r.shift && `${t("shift")} ${r.shift}`, r.applicant_group].filter(Boolean).join(" · ") || t(metric === "last_score" ? "last_score" : "last_position");
  const years = [...new Set(points.map(r => r.year))].sort(), names = [...new Set(points.map(series))];
  const colors = ["#06324d", "#f59e0b", "#2563eb", "#0d9488", "#e11d48", "#8b5cf6", "#64748b", "#ec4899"];
  drawChart("res-chart", {
    type: "bar",
    data: { labels: years, datasets: names.map((n, i) => ({
      label: n,
      backgroundColor: colors[i % colors.length],
      data: years.map(y => { const r = points.find(p => p.year === y && series(p) === n); return r ? value(r) : null; })
    })) },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
  }, !dept ? t("pick_dept") : points.length ? "" : t("no_match"));
}

function fileButtons(url, label) {
  const id = driveId(url);
  if (id) return `<div class="flex gap-2"><button type="button" class="btn-primary flex-1" data-pdf="${id}">${label}</button>
    <a class="btn-light" target="_blank" rel="noopener" href="https://drive.google.com/uc?export=download&id=${id}" aria-label="${esc(t("download") + ": " + label)}">⬇</a></div>`;
  return link(url, label + " ↗", "btn-primary w-full");
}

function renderPapers() {
  const uni = uniShort(state.uni);
  $("papers-title").textContent = t("papers_title", { uni });
  $("resources-title").textContent = t("resources_title", { uni });

  const all = byUni(state.question_papers || []);
  options($("paper-unit"), [...new Set(all.map(p => unitKey(p.unit)).filter(Boolean))].sort().map(u => [u, unitName(u)]), t("all_units"));
  options($("paper-year"), [...new Set(all.map(p => p.year))].sort().reverse().map(y => [y, y]), t("all_years"));
  const unit = $("paper-unit").value, year = $("paper-year").value;
  const list = all.filter(p => (!unit || unitKey(p.unit) === unit) && (!year || p.year === year))
    .sort((a, b) => b.year.localeCompare(a.year) || String(a.unit).localeCompare(String(b.unit)));
  $("papers-grid").innerHTML = list.map(p => `<div class="card flex flex-col gap-3">
      <div><span class="badge bg-blue-100 text-[#06324d]">${esc(p.year)}</span>
        <h3 class="font-bold mt-2">${esc(unitName(p.unit))}${p.shift ? ` · ${t("shift")} ${esc(p.shift)}` : ""}</h3>
        ${p.solved_by ? `<p class="text-xs text-slate-500">${esc(t("solved_by", { name: p.solved_by }))}</p>` : ""}</div>
      ${fileButtons(p.question_url, t("question_pdf")) || `<p class="text-xs text-slate-500">${t("file_soon")}</p>`}
      ${fileButtons(p.solution_url, t("solution_pdf"))}
    </div>`).join("") || `<p class="text-sm text-slate-500 col-span-full">${all.length ? t("no_match") : t("no_papers", { uni })}</p>`;

  const prepList = byUni(state.admission_prep || []);
  $("resources-grid").innerHTML = prepList.map(a => `<div class="card flex flex-col justify-between gap-3">
      <div><span class="badge bg-amber-100 text-amber-900">${esc(unitName(a.unit))}</span> <span class="text-xs text-slate-500">${esc(L(a, "resource_type"))}</span>
        <h3 class="font-bold mt-2">${esc(L(a, "title"))}</h3><p class="text-sm text-slate-600">${esc(L(a, "description"))}</p></div>
      ${fileButtons(a.file_url, t("open_file")) || `<p class="text-xs text-slate-500">${t("file_soon")}</p>`}
    </div>`).join("") || `<p class="text-sm text-slate-500 col-span-full">${t("no_resources", { uni })}</p>`;
}

function renderAdmission() {
  const A = admConfig(), uni = uniShort(state.uni);
  renderUniSwitcher();
  $("check-title").textContent = t("check_title", { uni });
  $("check-sub").textContent = t("check_sub", { uni, session: A.session });
  const groups = state.uni === "RUET" ? ["science", "other"] : ["science", "humanities", "commerce", "other"];
  options($("check-group"), groups.map(g => [g, t("g_" + g)]), t("choose"));
  options($("check-year"), [...A.hscYears.map(y => [String(y), num(y)]), ["0", t("other_year")]], t("choose"));
  renderAdmissionCard();
  renderInfo();
  renderProfile();
  renderDates();
  renderResults();
  renderPapers();
}
