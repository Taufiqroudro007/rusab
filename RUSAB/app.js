/* Core: language, pages, Google Sheet data, home, events, members, publication, about, support */
const TABS = ["members", "events", "updates", "admission_prep", "videos", "media", "question_papers", "results"];
const REQUIRED = { members: "full_name", events: "title", updates: "headline", admission_prep: "title", videos: "youtube_id", media: "title", question_papers: "year", results: "department" };
const ALIASES = {
  members: {
    fullname: "full_name",
    name_bn: "full_name_bn", bangla_name: "full_name_bn", name_in_bangla: "full_name_bn", full_name_bangla: "full_name_bn", bn_name: "full_name_bn",
    role: "role_type",
    dept: "department", subject: "department",
    organization: "current_org", organisation: "current_org",
    photo: "photo_url",
    facebook: "fb_link", facebook_link: "fb_link", social_link: "fb_link",
    whatsapp_number: "whatsapp", phone: "whatsapp", mobile: "whatsapp",
    linkedin_link: "linkedin", linkedin_url: "linkedin",
    email_address: "email"
  },
  events: { event_title: "title", date: "event_date", venue: "location", registration_link: "reg_link", gallery_folder: "gallery_folder_url", drive_folder_url: "gallery_folder_url" },
  updates: { title: "headline" },
  admission_prep: { link: "file_url" },
  videos: { youtube_link: "youtube_id", youtube_url: "youtube_id" },
  media: { type: "media_type", url: "media_url", thumbnail: "thumbnail_url" },
  question_papers: { question: "question_url", solution: "solution_url" },
  results: { merit_position: "last_merit_position", score: "last_score" }
};

const state = Object.fromEntries(TABS.map(t => [t, []]));
Object.assign(state, { errors: {}, loaded: false, lang: "en", page: "home", sub: "", charts: {},
  eventTab: "notices", calMonth: null, calDay: "", memberLimit: 24, galleryCache: {} });

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayLocal = () => isoOf(new Date());
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
};
const latinDigits = (v) => String(v || "").replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));
const num = (v, digits) => Number(v).toLocaleString(state.lang === "bn" ? "bn-BD" : "en-GB",
  digits === undefined ? { useGrouping: false, maximumFractionDigits: 2 } : { minimumFractionDigits: digits, maximumFractionDigits: digits });
const t = (key, values = {}) => {
  const text = (STRINGS[state.lang] || {})[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, k) => k in values ? (typeof values[k] === "number" ? num(values[k]) : values[k]) : `{${k}}`);
};
const L = (row, key) => (state.lang === "bn" && row[`${key}_bn`]) || row[key] || "";
const both = (obj) => obj[state.lang] || obj.en;

function safeUrl(value) {
  const u = String(value || "").trim();
  if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
  if (/^(www\.)?[\w-]+(\.[\w-]+)*\.(com|org|net|edu|gov|bd|io|me|app|dev|gle|be|ly)([\/?#]|$)/i.test(u)) return "https://" + u;
  return "";
}
const link = (url, label, cls = "") => { const u = safeUrl(url); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener" class="${cls}">${label}</a>` : ""; };

function whatsappUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return safeUrl(s);
  const digits = latinDigits(s).replace(/\D/g, "");
  if (/^01[3-9]\d{8}$/.test(digits)) return "https://wa.me/88" + digits;
  if (/^8801[3-9]\d{8}$/.test(digits)) return "https://wa.me/" + digits;
  if (/^1[3-9]\d{8}$/.test(digits)) return "https://wa.me/880" + digits;
  return "";
}

function parseDate(value) {
  const s = latinDigits(value).trim();
  let y, m, d, x;
  if ((x = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) {
    [y, m, d] = [+x[1], +x[2], +x[3]];
  } else if ((x = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/))) {
    const a = +x[1], b = +x[2]; y = +x[3];
    [d, m] = a > 12 || (b <= 12 && CONFIG.DATE_ORDER === "DMY") ? [a, b] : [b, a];
  } else if (/[a-z]{3}/i.test(s) && /\d{4}/.test(s) && !isNaN(Date.parse(s))) {
    const p = new Date(s); [y, m, d] = [p.getFullYear(), p.getMonth() + 1, p.getDate()];
  } else return "";
  const c = new Date(y, m - 1, d);
  return c.getMonth() === m - 1 && c.getDate() === d ? isoOf(c) : "";
}
const locale = () => state.lang === "bn" ? "bn-BD" : "en-GB";
const showDate = (iso, raw) => iso ? new Date(iso + "T00:00:00").toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" }) : (raw || t("date_tba"));

function driveId(url) {
  const u = safeUrl(url);
  if (!/drive\.google\.com|docs\.google\.com/.test(u)) return "";
  const x = u.match(/\/d\/([\w-]+)/) || u.match(/[?&]id=([\w-]+)/);
  return x ? x[1] : "";
}
const imageUrl = (url) => {
  const u = String(url || "").trim();
  if (!u) return "";
  if (driveId(u)) return `https://drive.google.com/thumbnail?id=${driveId(u)}&sz=w1000`;
  if (/^[\w./-]+\.(jpe?g|png|webp|gif|svg)$/i.test(u)) return u;
  return safeUrl(u);
};
const initialsImage = (name) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "R")}&background=142459&color=fbbf24`;
const avatar = (m, size) => `<img src="${esc(imageUrl(m.photo_url) || initialsImage(m.full_name))}" data-fallback="${esc(initialsImage(m.full_name))}" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="" loading="lazy" class="${size} rounded-full object-cover border border-slate-200 shrink-0" />`;

function youtubeId(v) {
  const s = String(v || "").trim();
  const x = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return x ? x[1] : (/^[\w-]{11}$/.test(s) ? s : "");
}
const normalizeBlood = (v) => String(v || "").toUpperCase().replace(/[\s()]/g, "").replace(/−|–/g, "-").replace(/POSITIVE|\+VE/, "+").replace(/NEGATIVE|-VE/, "-");
const empty = (tab, key) => `<p class="text-sm text-slate-500 col-span-full">${t(!state.loaded ? "loading" : state.errors[tab] ? "load_error" : key)}</p>`;
const options = (select, list, first) => {
  const old = select.value;
  select.innerHTML = (first === undefined ? "" : `<option value="">${esc(first)}</option>`) +
    list.map(([v, label]) => `<option value="${esc(v)}">${esc(label)}</option>`).join("");
  if ([...select.options].some(o => o.value === old)) select.value = old;
};
function isApproved(row) {
  return String(row.approved || "").trim().toUpperCase() === "TRUE";
}

function canShowPhone(row) {
  // Phone / WhatsApp is public only when the sheet explicitly says YES.
  return String(row.show_phone || "").trim().toUpperCase() === "YES";
}

/* ---------- modal for videos and Drive PDFs ---------- */
function openModal(src, tall) {
  $("modal-frame").src = src;
  $("modal-frame").style.height = tall ? "80vh" : "min(56.25vw, 430px)";
  $("modal").classList.replace("hidden", "flex");
}
function closeModal() { $("modal-frame").removeAttribute("src"); $("modal").classList.replace("flex", "hidden"); }

/* ---------- member details modal ---------- */
let lastMemberTrigger = null;
function openMemberModal(index, trigger) {
  const member = state.members[index];
  if (!member) return;
  const modal = $("member-modal"), content = $("member-modal-content");
  if (!modal || !content) return;
  lastMemberTrigger = trigger || document.activeElement;

  const primaryName = L(member, "full_name");
  const secondaryName = state.lang === "bn"
    ? (member.full_name && member.full_name !== primaryName ? member.full_name : "")
    : (member.full_name_bn && member.full_name_bn !== primaryName ? member.full_name_bn : "");
  const phoneVisible = canShowPhone(member);
  const phone = phoneVisible ? String(member.whatsapp || "").trim() : "";
  const wa = phoneVisible ? whatsappUrl(phone) : "";
  const email = String(member.email || "").trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const fb = safeUrl(member.fb_link || member.social_link);
  const linkedin = safeUrl(member.linkedin);
  const photo = imageUrl(member.photo_url) || initialsImage(member.full_name);

  const detail = (label, value) => value
    ? `<div class="border-b border-slate-100 py-2.5"><dt class="text-xs font-semibold text-slate-500">${esc(label)}</dt><dd class="mt-0.5 text-sm text-slate-800 break-words">${esc(value)}</dd></div>`
    : "";
  const contact = (label, href, value) => href && value
    ? `<div class="border-b border-slate-100 py-2.5"><dt class="text-xs font-semibold text-slate-500">${esc(label)}</dt><dd class="mt-0.5 text-sm"><a class="font-semibold text-[#0d527a] hover:underline break-all" href="${esc(href)}" ${href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'}>${esc(value)}</a></dd></div>`
    : "";

  $("member-modal-title").textContent = t("member_details") === "member_details" ? "Member details" : t("member_details");
  content.innerHTML = `
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-5">
      <img src="${esc(photo)}" alt="${esc(primaryName)}" onerror="this.onerror=null;this.src='${esc(initialsImage(member.full_name))}'" class="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-amber-300 shadow-sm shrink-0" />
      <div class="text-center sm:text-left min-w-0">
        <h3 class="text-xl sm:text-2xl font-extrabold text-[#06324d] break-words">${esc(primaryName)}</h3>
        ${secondaryName ? `<p class="text-sm text-slate-500 mt-1">${esc(secondaryName)}</p>` : ""}
        <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${member.role_type === "Alumni" ? "bg-amber-100 text-amber-900" : "bg-sky-100 text-sky-900"}">${esc(roleName(member.role_type))}</span>
      </div>
    </div>
    <dl class="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6">
      ${detail(t("department"), member.department)}
      ${detail(t("session"), member.session)}
      ${detail(t("affiliation"), member.current_org)}
      ${detail(t("blood_group"), member.blood_group)}
      ${detail(t("role"), roleName(member.role_type))}
      ${phoneVisible ? detail(t("phone"), phone) : ""}
      ${contact(t("email"), emailValid ? `mailto:${email}` : "", email)}
      ${contact("WhatsApp", wa, phone)}
      ${contact("Facebook", fb, fb ? (member.fb_link || member.social_link) : "")}
      ${contact("LinkedIn", linkedin, linkedin ? member.linkedin : "")}
      ${detail(t("address"), member.address)}
      ${detail(t("about"), L(member, "bio") || L(member, "details"))}
    </dl>`;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  $("member-modal-close")?.focus();
}
function closeMemberModal() {
  const modal = $("member-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  $("member-modal-content").innerHTML = "";
  document.body.classList.remove("overflow-hidden");
  if (lastMemberTrigger && document.contains(lastMemberTrigger)) lastMemberTrigger.focus();
  lastMemberTrigger = null;
}

/* ---------- router: #page or #page/tab ---------- */
const OLD_LINKS = { updates: "events/notices", news: "events/notices", "news/notices": "events/notices", "news/videos": "publication/youtube", "news/facebook": "publication/facebook_post", media: "publication/youtube", "publication/videos": "publication/youtube", "publication/facebook": "publication/facebook_post", contact: "about/contact", analytics: "directory" };
const DEFAULT_TAB = { admission: "profile", events: "notices", publication: "youtube" };
function route() {
  let hash = location.hash.slice(1);
  if (OLD_LINKS[hash]) { history.replaceState(null, "", "#" + OLD_LINKS[hash]); hash = OLD_LINKS[hash]; }
  let [page, sub] = hash.split("/");
  if (!$(`page-${page}`)) page = "home";
  const section = $(`page-${page}`);
  if (DEFAULT_TAB[page] && !section.querySelector(`[data-panel="${CSS.escape(sub || "")}"]`) && !section.querySelector(`[data-tab="${CSS.escape(sub || "")}"]`)) sub = DEFAULT_TAB[page];
  const samePage = state.page === page && section.classList.contains("active");
  state.page = page; state.sub = sub || "";
  document.querySelectorAll(".page-view").forEach(el => el.classList.toggle("active", el === section));
  document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("nav-active", a.dataset.nav === page));
  section.querySelectorAll("[data-panel]").forEach(el => el.classList.toggle("on", el.dataset.panel === state.sub));
  section.querySelectorAll("[data-tab]").forEach(a => a.classList.toggle("on", a.dataset.tab === state.sub));
  $("mobile-menu").classList.add("hidden"); $("menu-button").setAttribute("aria-expanded", "false");
  updateNavbarStyle();
  closeModal();
  closeMemberModal();
  if (!samePage) window.scrollTo({ top: 0 });
  if (page === "about" && sub === "contact") $("contact").scrollIntoView();
  afterRoute();
}

function updateNavbarStyle() {
  const header = $("main-header");
  if (!header) return;
  const overHero = state.page === "home" && window.scrollY < 60;
  header.classList.toggle("bg-[#06324d]", !overHero);
  header.classList.toggle("shadow-lg", !overHero);
  header.classList.toggle("bg-[#06324d]/40", overHero);
  header.classList.toggle("backdrop-blur-md", overHero);
}

function afterRoute() {
  if (state.page === "directory") renderMemberCharts();
  if (state.page === "publication") renderMedia();
  if (state.page === "admission" && state.sub === "results") renderResults();
  if (state.page === "admission" && (state.sub === "practice" || state.sub === "live")) examShown();
}

/* ---------- data ---------- */
async function loadTab(tab) {
  const url = CONFIG.CSV_URLS[tab];
  if (!url) return [];
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
  try {
    const res = await fetch(url, { signal: stop.signal });
    const text = await res.text();
    if (!res.ok || text.trimStart().startsWith("<")) throw new Error(`not a CSV file (HTTP ${res.status})`);
    const parsed = Papa.parse(text, { header: true, skipEmptyLines: "greedy", transformHeader: h => {
      const key = h.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      return ALIASES[tab][key] || key;
    } });
    const fields = parsed.meta.fields || [];
    if (text.trim() && !fields.includes(REQUIRED[tab])) throw new Error(`column "${REQUIRED[tab]}" not found. Found: ${fields.join(", ")}`);
    return parsed.data
      .map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, String(v ?? "").trim()])))
      .filter(r => r[REQUIRED[tab]] && isApproved(r));
  } catch (err) {
    console.warn(`RUSAB: could not load "${tab}":`, err.message);
    state.errors[tab] = true;
    return [];
  } finally { clearTimeout(timer); }
}

function normalizeRole(raw) {
  const r = String(raw || "").trim().toLowerCase();
  return r === "alumni" ? "Alumni" : "Current Student";
}

function prepare() {
  const isSessionVal = (v) => /^(\d{4}\s*[-–]\s*\d{2,4}|20\d{2})$/.test(latinDigits(v).trim());
  state.members = state.members.filter(isApproved)
    .map(m => {
      let dept = m.department || "", sess = m.session || "";
      if (isSessionVal(dept) && sess && !isSessionVal(sess)) {
        [dept, sess] = [sess, dept];
      }
      return { ...m, department: dept, session: sess, role_type: normalizeRole(m.role_type), blood_group: normalizeBlood(m.blood_group) };
    });
  state.events = state.events.map(e => { const iso = parseDate(e.event_date), end = parseDate(e.end_date); return { ...e, iso, end: end > iso ? end : iso }; });
  state.updates = state.updates.map(u => ({ ...u, iso: parseDate(u.date) })).sort((a, b) => b.iso.localeCompare(a.iso));
  state.videos = state.videos.map(v => ({ ...v, id: youtubeId(v.youtube_id) })).filter(v => v.id);
}

/* ---------- notices and home ---------- */
const BADGES = { urgent: "bg-rose-100 text-rose-700", notice: "bg-amber-100 text-amber-800", achievement: "bg-blue-100 text-[#06324d]" };
const categoryKey = (u) => String(u.category || "notice").toLowerCase();
const badge = (u) => `<span class="badge ${BADGES[categoryKey(u)] || "bg-slate-100 text-slate-700"}">${esc(BADGES[categoryKey(u)] ? t("c_" + categoryKey(u)) : u.category)}</span>`;
const upcomingEvents = () => state.events.filter(e => !e.iso || e.end >= todayLocal()).sort((a, b) => (a.iso || "9999").localeCompare(b.iso || "9999"));
const pastEvents = () => state.events.filter(e => e.iso && e.end < todayLocal()).sort((a, b) => b.iso.localeCompare(a.iso));

function renderHome() {
  $("nav-site-name").textContent = both(CONFIG.NAME);
  $("site-name").textContent = both(CONFIG.NAME);
  if (CONFIG.LOGO_URL) $("nav-logo").src = CONFIG.LOGO_URL;

  const since = new Date(); since.setDate(since.getDate() - CONFIG.URGENT_DAYS);
  const urgent = state.updates.find(u => categoryKey(u) === "urgent" && u.iso >= isoOf(since) && u.iso <= todayLocal());
  $("home-urgent").innerHTML = urgent ? `<a href="#publication/notices" class="block rounded-xl bg-rose-700 text-white text-sm px-4 py-2.5 text-center shadow"><strong>${t("urgent")}:</strong> ${esc(L(urgent, "headline"))} →</a>` : "";

  $("home-updates").innerHTML = state.updates.slice(0, 3).map(u => `
    <a href="#publication/notices" class="block rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 hover:border-amber-400 hover:bg-white transition">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">${badge(u)}<h3 class="font-bold text-slate-900 text-sm mt-1 break-words">${esc(L(u, "headline"))}</h3></div>
        <span class="text-xs text-slate-400 shrink-0">${esc(u.iso ? showDate(u.iso) : u.date)}</span>
      </div>
    </a>`).join("") || empty("updates", "no_notices");

  const next = upcomingEvents()[0];
  $("home-event").innerHTML = next ? eventCard(next, true) : empty("events", "no_event");

  const yearsActive = Math.max(1, new Date().getFullYear() - 2017);
  const stats = [
    ["stat_members", state.loaded && !state.errors.members ? num(state.members.length) + "+" : "–", true],
    ["stat_events_total", state.loaded && !state.errors.events ? num(state.events.length) + "+" : "–", false],
    ["stat_years", num(yearsActive) + "+", true]
  ];
  $("home-stats").innerHTML = stats.map(([key, val, gold]) => `<div class="px-2 select-none">
    <p class="text-xl sm:text-3xl font-extrabold ${gold ? "text-amber-400" : "text-white"} leading-none">${val}</p>
    <p class="text-[11px] sm:text-xs font-semibold text-sky-100 mt-1">${t(key)}</p>
  </div>`).join("");
}

function renderNews() {
  const cats = [...new Set(state.updates.map(categoryKey))];
  options($("filter-category"), cats.map(c => [c, BADGES[c] ? t("c_" + c) : c]), t("all"));
  const q = $("search-news").value.trim().toLowerCase(), cat = $("filter-category").value;
  const list = state.updates.filter(u => (!cat || categoryKey(u) === cat) &&
    [u.headline, u.headline_bn, u.details, u.details_bn].join(" ").toLowerCase().includes(q));
  $("updates-grid").innerHTML = list.map(u => `
    <article class="card flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">${badge(u)}<span class="text-xs text-slate-400">${esc(u.iso ? showDate(u.iso) : u.date)}</span></div>
        <h2 class="font-bold text-slate-900 mb-1.5 break-words">${esc(L(u, "headline"))}</h2>
        <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-line break-words">${esc(L(u, "details"))}</p>
      </div>
      ${link(u.attachment_url, t("attachment"), "mt-4 text-xs font-bold text-[#06324d] hover:text-amber-700 hover:underline")}
    </article>`).join("") || empty("updates", state.updates.length ? "no_match" : "no_notices");

  $("videos-grid").innerHTML = state.videos.map(v => `
    <button type="button" data-video="${v.id}" class="card !p-0 overflow-hidden text-left">
      <div class="relative aspect-video bg-slate-900">
        <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" class="w-full h-full object-cover" />
        <span class="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-500 text-[#06324d] font-bold flex items-center justify-center shadow-lg">▶</span>
      </div>
      <div class="p-4"><span class="text-xs font-bold text-[#06324d]">${esc(L(v, "category"))}</span><h3 class="font-bold text-sm mt-0.5">${esc(L(v, "title"))}</h3></div>
    </button>`).join("") || empty("videos", "no_videos");
}

function renderFacebook() {
  const box = $("fb-box"), url = safeUrl(CONFIG.LINKS.facebookPage);
  if (!url) { box.innerHTML = `<p class="py-8">${t("fb_soon")}</p>`; return; }
  if (!box.clientWidth) return;
  if (box.dataset.lang === state.lang) return;
  box.dataset.lang = state.lang;
  const width = Math.max(180, Math.min(500, box.clientWidth - 40));
  const src = "https://www.facebook.com/plugins/page.php?" + new URLSearchParams({ href: url, tabs: "timeline,events", width, height: 600, adapt_container_width: "true" });
  box.innerHTML = `<div class="text-center"><iframe title="Facebook" src="${esc(src)}" width="${width}" height="600" class="border-0"></iframe>
    ${link(url, t("fb_open"), "block mt-2 font-semibold text-[#06324d] hover:underline")}</div>`;
}

/* ---------- events and calendar ---------- */
function calendarLink(e) {
  const day = (iso, add = 0) => { const d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + add); return isoOf(d).replace(/-/g, ""); };
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: L(e, "title"),
    dates: `${day(e.iso)}/${day(e.end, 1)}`, location: L(e, "location"), details: L(e, "summary") });
}
function eventCard(e, compact) {
  const past = e.iso && e.end < todayLocal(), banner = imageUrl(e.banner_url);
  const dates = showDate(e.iso, e.event_date) + (e.end > e.iso ? " – " + showDate(e.end) : "");
  return `<article class="${compact ? "rounded-xl border border-slate-200 bg-slate-50/60" : "card !p-0"} overflow-hidden">
    ${banner && !compact ? `<img src="${esc(banner)}" alt="" loading="lazy" onerror="this.remove()" class="w-full h-44 object-cover" />` : ""}
    <div class="${compact ? "p-4" : "p-5"}">
      <span class="badge bg-amber-100 text-amber-900">${esc(dates)}</span>
      <h3 class="font-bold text-slate-900 mt-2 break-words">${esc(L(e, "title"))}</h3>
      ${L(e, "location") ? `<p class="text-xs text-[#06324d] font-semibold mt-1">📍 ${esc(L(e, "location"))}</p>` : ""}
      <p class="text-sm text-slate-600 mt-2 whitespace-pre-line break-words">${esc(L(e, "summary"))}</p>
      <div class="flex flex-wrap gap-2 mt-3">
        ${!past ? link(e.reg_link, t("register"), "btn-primary") : ""}
        ${!past && e.iso ? link(calendarLink(e), t("add_calendar"), "btn-light") : ""}
        ${link(e.gallery_url, t("photos"), "btn-light")}
      </div>
    </div></article>`;
}
function eventGalleryFolderId(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const match = raw.match(/\/folders\/([a-zA-Z0-9_-]+)/) || raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : (/^[a-zA-Z0-9_-]{15,}$/.test(raw) ? raw : "");
}
async function loadEventGallery(event) {
  const folderId = eventGalleryFolderId(event.gallery_folder_url || event.gallery_url);
  if (!folderId || !CONFIG.DRIVE_GALLERY_API_URL) return [];
  if (state.galleryCache[folderId]) return state.galleryCache[folderId];
  try {
    const images = await new Promise((resolve, reject) => {
      const callback = "rusabGallery_" + Math.random().toString(36).slice(2);
      const script = document.createElement("script");
      const timer = setTimeout(() => { cleanup(); reject(new Error("Gallery request timed out")); }, 15000);
      const cleanup = () => { clearTimeout(timer); delete window[callback]; script.remove(); };
      window[callback] = data => { cleanup(); resolve(Array.isArray(data.images) ? data.images.filter(x => safeUrl(x.thumbnailUrl || x.url)) : []); };
      const url = new URL(CONFIG.DRIVE_GALLERY_API_URL);
      url.searchParams.set("folderId", folderId);
      url.searchParams.set("callback", callback);
      script.src = url.toString();
      script.onerror = () => { cleanup(); reject(new Error("Gallery script failed to load")); };
      document.head.appendChild(script);
    });
    state.galleryCache[folderId] = images;
    return images;
  } catch (err) {
    console.warn("RUSAB: event gallery could not load", err);
    return [];
  }
}
function renderEventGallery() {
  const host = $("events-list");
  const items = state.events.filter(e => e.gallery_folder_url || e.gallery_url);
  host.innerHTML = items.map(e => `<article class="card"><h2 class="font-bold text-[#06324d] mb-1">${esc(L(e,"title"))}</h2><p class="text-xs text-slate-500 mb-3">${esc(showDate(e.iso,e.event_date))}</p><div class="event-gallery grid grid-cols-2 sm:grid-cols-3 gap-3" data-gallery-folder="${esc(eventGalleryFolderId(e.gallery_folder_url || e.gallery_url))}"><p class="text-sm text-slate-500">${esc(t("gallery_loading"))}</p></div></article>`).join("") || empty("events", "gallery_empty");
  items.forEach(async e => {
    const folderId = eventGalleryFolderId(e.gallery_folder_url || e.gallery_url);
    const target = host.querySelector(`[data-gallery-folder="${CSS.escape(folderId)}"]`);
    if (!target) return;
    const images = await loadEventGallery(e);
    if (!target.isConnected) return;
    target.innerHTML = images.length ? images.map(img => `<a href="${esc(safeUrl(img.url || img.thumbnailUrl))}" target="_blank" rel="noopener"><img src="${esc(safeUrl(img.thumbnailUrl || img.url))}" alt="${esc(img.name || L(e,"title"))}" loading="lazy" class="w-full h-36 sm:h-44 object-cover rounded-lg" /></a>`).join("") : `<p class="text-sm text-slate-500 col-span-full">${esc(t("gallery_unavailable"))}</p>`;
  });
}
function renderEvents() {
  const tabs = ["notices", "upcoming", "past", "gallery"];
  $("event-toolbar").innerHTML = tabs.map(k => `<button type="button" class="chip ${k === state.eventTab ? "on" : ""}" data-events="${k}">${esc(t("event_tab_" + k))}</button>`).join("");
  const calendar = $("calendar");
  $("calendar-column").classList.toggle("hidden", state.eventTab === "notices" || state.eventTab === "gallery");
  $("event-list-column").classList.toggle("lg:col-span-7", state.eventTab !== "notices" && state.eventTab !== "gallery");
  $("event-list-column").classList.toggle("lg:col-span-12", state.eventTab === "notices" || state.eventTab === "gallery");
  if (state.eventTab === "notices") {
    $("events-list").innerHTML = state.updates.map(u => `<article class="card"><div class="flex items-center justify-between gap-2 mb-3">${badge(u)}<span class="text-xs text-slate-400">${esc(u.iso ? showDate(u.iso) : u.date)}</span></div><h2 class="font-bold text-slate-900 mb-1.5">${esc(L(u,"headline"))}</h2><p class="text-sm text-slate-600 whitespace-pre-line">${esc(L(u,"details"))}</p>${link(u.attachment_url,t("attachment"),"mt-3 inline-block text-xs font-bold text-[#06324d] hover:underline")}</article>`).join("") || empty("updates", "no_notices");
    return;
  }
  if (state.eventTab === "gallery") { renderEventGallery(); return; }
  if (!state.calMonth) { const n = new Date(); state.calMonth = new Date(n.getFullYear(), n.getMonth(), 1); }
  const month = state.calMonth, y = month.getFullYear(), m = month.getMonth();
  const days = new Date(y, m + 1, 0).getDate(), offset = month.getDay();
  const onDay = iso => state.events.filter(e => e.iso && e.iso <= iso && e.end >= iso);
  const weekdays = [...Array(7)].map((_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale(), { weekday: "narrow" }));
  let cells = weekdays.map(w => `<div class="font-bold text-slate-400 py-1">${w}</div>`).join("") + "<div></div>".repeat(offset);
  for (let d = 1; d <= days; d++) {
    const iso = `${y}-${pad(m + 1)}-${pad(d)}`, n = onDay(iso).length;
    const cls = ["cal-day", n ? "has" : "", iso === todayLocal() ? "today" : "", iso === state.calDay ? "on" : ""].join(" ");
    cells += `<button type="button" class="${cls}" data-day="${iso}" ${n ? `aria-label="${esc(showDate(iso))}: ${n}"` : ""}>${num(d)}</button>`;
  }
  calendar.innerHTML = `<div class="flex items-center justify-between mb-3"><button type="button" class="btn-light" data-month="-1">‹</button><h2 class="font-bold text-[#06324d]">${month.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</h2><button type="button" class="btn-light" data-month="1">›</button></div><div class="cal-grid">${cells}</div>`;
  let list;
  if (state.calDay) list = onDay(state.calDay).map(e => eventCard(e)).join("") || empty("events", "no_day");
  else list = (state.eventTab === "upcoming" ? upcomingEvents() : pastEvents()).map(e => eventCard(e)).join("") || empty("events", "no_" + state.eventTab);
  $("events-list").innerHTML = list;
}

/* ---------- publication media cards ---------- */
function mediaTypeLabel(type) {
  return ({ youtube_video: t("media_youtube"), facebook_video: t("media_facebook_video"), facebook_post: t("media_facebook_post") })[String(type || "").toLowerCase()] || t("media_item");
}
function renderMedia() {
  const host = $("media-grid");
  if (!host) return;
  const selected = state.sub === "facebook_video" ? ["facebook_video"] : state.sub === "facebook_post" ? ["facebook_post"] : ["youtube_video"];
  const rows = state.media.filter(m => selected.includes(String(m.media_type || "").toLowerCase()))
    .sort((a, b) => (parseDate(b.date) || "").localeCompare(parseDate(a.date) || ""));
  host.innerHTML = rows.map(m => {
    const url = safeUrl(m.media_url), thumb = imageUrl(m.thumbnail_url);
    const yt = youtubeId(url || "");
    const preview = thumb || (yt ? `https://img.youtube.com/vi/${yt}/hqdefault.jpg` : "");
    const action = yt ? `<button type="button" data-video="${esc(yt)}" class="block w-full text-left">` : `<a href="${esc(url)}" target="_blank" rel="noopener" class="block">`;
    const close = yt ? "</button>" : "</a>";
    return `<article class="card !p-0 overflow-hidden"><div class="relative aspect-video bg-slate-100">${action}${preview ? `<img src="${esc(preview)}" alt="" loading="lazy" class="w-full h-full object-cover"/>` : `<div class="w-full h-full flex items-center justify-center text-slate-400">${esc(mediaTypeLabel(m.media_type))}</div>`}<span class="absolute bottom-3 right-3 badge bg-white/90">${esc(mediaTypeLabel(m.media_type))}</span>${close}</div><div class="p-4"><h2 class="font-bold text-slate-900">${esc(L(m,"title"))}</h2><p class="text-sm text-slate-600 mt-2 whitespace-pre-line">${esc(L(m,"description"))}</p>${!yt && url ? link(url,t("media_open"),"inline-block mt-3 text-sm font-bold text-[#0d527a] hover:underline") : ""}</div></article>`;
  }).join("") || empty("media", "media_empty");
}

/* ---------- members (2 roles only: Alumni & Current Student) ---------- */
const ROLE_KEYS = { alumni: "role_alumni", "current student": "role_student" };
const roleName = (r) => ROLE_KEYS[r.toLowerCase()] ? t(ROLE_KEYS[r.toLowerCase()]) : t("role_student");
function renderMembers() {
  options($("filter-role"), Object.keys(ROLE_KEYS).map(r => [r, t(ROLE_KEYS[r])]), t("all_roles"));
  options($("filter-session"), [...new Set(state.members.map(m => m.session).filter(Boolean))].sort().reverse().map(s => [s, s]), t("all_sessions"));
  options($("filter-blood"), ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(b => [b, b]), t("any_blood"));
  const q = $("search-member").value.trim().toLowerCase(), role = $("filter-role").value, session = $("filter-session").value, blood = $("filter-blood").value;
  const list = state.members.filter(m => [m.full_name, m.full_name_bn, m.department, m.current_org].join(" ").toLowerCase().includes(q) &&
    (!role || m.role_type.toLowerCase() === role) && (!session || m.session === session) && (!blood || m.blood_group === blood));
  const shown = list.slice(0, state.memberLimit);
  $("member-count").textContent = list.length ? t("showing", { a: shown.length, b: list.length }) : "";
  $("member-more").classList.toggle("hidden", shown.length >= list.length);
  const iconBtn = (href, title, bgCls, svg) => href
    ? `<a href="${esc(href)}" ${href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(title)}" title="${esc(title)}" class="w-8 h-8 rounded-full flex items-center justify-center transition ${bgCls}">${svg}</a>`
    : "";

  const svgWa = `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2.546 20.2c-.151.512.333.996.845.845l3.032-.892A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>`;
  const svgFb = `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>`;
  const svgIn = `<svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`;
  const svgMail = `<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>`;

  $("members-grid").innerHTML = shown.map(m => {
    const isAlumni = m.role_type === "Alumni";
    const roleBadge = isAlumni ? "bg-amber-400 text-[#06324d]" : "bg-[#0d527a] text-white";
    const borderTop = isAlumni ? "border-t-4 border-t-amber-400" : "border-t-4 border-t-[#0d527a]";

    const primaryName = L(m, "full_name");
    const secondaryName = state.lang === "bn"
      ? (m.full_name && m.full_name !== primaryName ? m.full_name : "")
      : (m.full_name_bn && m.full_name_bn !== primaryName ? m.full_name_bn : "");

    const waHref = canShowPhone(m) ? whatsappUrl(m.whatsapp) : "";
    const fbHref = safeUrl(m.fb_link || m.social_link);
    const inHref = safeUrl(m.linkedin);
    const mailRaw = String(m.email || "").trim();
    const mailHref = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailRaw) ? `mailto:${mailRaw}` : "";

    const contactIcons = [
      iconBtn(waHref, "WhatsApp", "bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white", svgWa),
      iconBtn(fbHref, "Facebook", "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white", svgFb),
      iconBtn(inHref, "LinkedIn", "bg-sky-50 text-sky-700 hover:bg-sky-700 hover:text-white", svgIn),
      iconBtn(mailHref, mailRaw || "Email", "bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white", svgMail)
    ].filter(Boolean).join("");

    return `
    <div class="card !p-6 ${borderTop} flex flex-col justify-between hover:shadow-md transition">
      <div>
        <div class="flex items-center gap-4 mb-4">${avatar(m, "w-16 h-16 ring-2 ring-amber-400/60")}
          <div class="min-w-0">
            <h3 class="font-extrabold text-base leading-snug break-words"><button type="button" data-member="${state.members.indexOf(m)}" class="member-name-button text-left text-slate-900 hover:text-[#0d527a] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded" aria-haspopup="dialog">${esc(primaryName)}</button></h3>
            ${secondaryName ? `<p class="text-xs font-medium text-slate-500 mt-0.5 break-words">${esc(secondaryName)}</p>` : ""}
            <span class="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${roleBadge}">${esc(roleName(m.role_type))}</span>
          </div>
        </div>
        <div class="text-sm text-slate-700 space-y-2 border-t border-slate-100 pt-3.5 break-words">
          <p class="flex items-start gap-2"><span class="text-slate-400">🎓</span><span><strong>${t("department")}:</strong> ${esc(m.department || "–")}${m.session ? ` <span class="text-slate-500">(${esc(m.session)})</span>` : ""}</span></p>
          <p class="flex items-start gap-2"><span class="text-slate-400">🏢</span><span><strong>${t("affiliation")}:</strong> ${esc(m.current_org || "–")}</span></p>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 mt-5 pt-3 border-t border-slate-100">
        <span class="badge bg-rose-50 text-rose-700 !text-xs !px-3 !py-1 shrink-0">🩸 ${esc(m.blood_group || "–")}</span>
        <div class="flex items-center gap-1.5 flex-wrap justify-end">${contactIcons}</div>
      </div>
    </div>`;
  }).join("") || empty("members", state.members.length ? "no_match" : "no_members");
}

function drawChart(id, config, message) {
  state.charts[id]?.destroy(); delete state.charts[id];
  const canvas = $(id), box = canvas.parentElement;
  let note = box.querySelector("p");
  if (!note) { note = document.createElement("p"); note.className = "text-sm text-slate-500"; box.appendChild(note); }
  const problem = !window.Chart ? t("chart_error") : message;
  canvas.style.display = problem ? "none" : "";
  box.style.height = problem ? "auto" : "";
  note.textContent = problem || "";
  if (!problem) state.charts[id] = new Chart(canvas, config);
}
function renderMemberCharts() {
  const draw = (id, key, color, horizontal, sortByLabel = false) => {
    const counts = state.members.reduce((a, m) => { const v = m[key] || t("not_given"); a[v] = (a[v] || 0) + 1; return a; }, {});
    const entries = Object.entries(counts).sort((a, b) => sortByLabel ? a[0].localeCompare(b[0]) : b[1] - a[1]);
    drawChart(id, { type: "bar",
      data: { labels: entries.map(e => e[0]), datasets: [{ data: entries.map(e => e[1]), backgroundColor: color, borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: horizontal ? "y" : "x", plugins: { legend: { display: false } },
        scales: { [horizontal ? "x" : "y"]: { beginAtZero: true, ticks: { precision: 0 } } } } },
      entries.length ? "" : t(!state.loaded ? "loading" : state.errors.members ? "load_error" : "no_members"));
  };
  draw("dept-chart", "department", "#06324d", true, false);
  draw("session-chart", "session", "#d97706", true, true);
  draw("blood-chart", "blood_group", "#e11d48", false, false);
}

/* ---------- about, support, footer ---------- */
function renderAboutShowcase() {
  const box = $("about-showcase");
  if (!box) return;
  const items = CONFIG.ABOUT_SHOWCASE || [];
  box.innerHTML = items.map((item, idx) => {
    const imgSrc = imageUrl(item.image);
    const isImageLeft = idx % 2 === 1; // Row 0: Left Text + Right Image; Row 1: Left Image + Right Text
    const textCol = `
      <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-3 ${isImageLeft ? "lg:order-2" : "lg:order-1"}">
        <span class="badge bg-amber-100 text-amber-900 self-start">${esc(both(item.badge))}</span>
        <h2 class="text-xl sm:text-2xl font-extrabold text-[#06324d] leading-snug">${esc(both(item.title))}</h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">${esc(both(item.text))}</p>
      </div>`;
    const imgCol = `
      <div class="lg:col-span-6 bg-slate-200 min-h-[240px] sm:min-h-[300px] ${isImageLeft ? "lg:order-1" : "lg:order-2"}">
        <img src="${esc(imgSrc)}" alt="${esc(both(item.title))}"
             onerror="this.closest('.about-zig-card').style.display='none'"
             class="w-full h-full object-cover" />
      </div>`;
    return `<div class="about-zig-card card !p-0 overflow-hidden grid lg:grid-cols-12 items-stretch shadow-md border-slate-200">${textCol}${imgCol}</div>`;
  }).join("");
}

function renderStatic() {
  renderAboutShowcase();
  if (CONFIG.LOGO_DISCUSSION_URL && $("logo-discussion-img")) $("logo-discussion-img").src = CONFIG.LOGO_DISCUSSION_URL;
  const mail = CONFIG.CONTACT_EMAIL, phone = CONFIG.CONTACT_PHONE;
  const item = (label, html) => `<div><p class="font-bold text-slate-900">${t(label)}</p><p>${html}</p></div>`;
  $("contact-info").innerHTML = item("address", esc(both(CONFIG.ADDRESS))) +
    item("email", `<a class="text-[#06324d] font-semibold hover:underline" href="mailto:${esc(mail)}">${esc(mail)}</a>`) +
    (phone ? item("phone", `<a class="text-[#06324d] font-semibold hover:underline" href="tel:${esc(phone)}">${esc(phone)}</a>`) : "") +
    link(CONFIG.LINKS.facebookPage, t("fb_page") + " ↗", "block text-[#06324d] font-semibold hover:underline");

  const row = (label, value, copy) => value ? `<div class="flex items-center justify-between gap-3 border-t border-slate-100 py-2">
      <div class="min-w-0"><p class="text-xs text-slate-500">${t(label)}</p><p class="font-semibold break-all ${copy ? "text-lg tracking-wide" : ""}">${esc(value)}</p></div>
      ${copy ? `<button type="button" class="btn-light shrink-0" data-copy="${esc(value)}">${t("copy")}</button>` : ""}</div>` : "";
  const mfs = CONFIG.DONATE.mobile.filter(a => a.number), banks = CONFIG.DONATE.banks.filter(a => a.number);
  const block = (title, cards) => cards.length ? `<h2 class="text-xl font-bold mb-3 text-[#06324d]">${t(title)}</h2><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">${cards.join("")}</div>` : "";
  $("donate-body").innerHTML = mfs.length || banks.length
    ? block("mfs_title", mfs.map(a => `<div class="card border-t-4 border-t-amber-400"><h3 class="font-extrabold text-[#06324d] mb-2">${esc(a.provider)}</h3>${row("account_no", a.number, true)}${row("account_type", a.accountType)}${row("account_name", a.holder)}</div>`)) +
      block("bank_title", banks.map(a => `<div class="card border-t-4 border-t-[#06324d]"><h3 class="font-extrabold text-[#06324d] mb-2">${esc(a.bank)}</h3>${row("account_no", a.number, true)}${row("account_name", a.holder)}${row("branch", a.branch)}${row("routing", a.routing, true)}</div>`)) +
      `<p class="rounded-xl bg-amber-50 border border-amber-300 p-4 text-sm text-amber-950">${t("donate_warn")} <a class="font-semibold underline" href="mailto:${esc(mail)}">${esc(mail)}</a></p>`
    : `<div class="card max-w-xl"><p>${t("donate_soon")}</p><a href="#about/contact" class="btn-primary mt-3">${t("contact_title")}</a></div>`;

  // Social icon buttons (Facebook & YouTube) + Direct Phone & Email in Footer Col 4
  const fbUrl = safeUrl(CONFIG.LINKS.facebookPage);
  const ytUrl = safeUrl(CONFIG.LINKS.youtube);
  const socialIcons = `
    <div class="flex items-center gap-2.5 pt-2">
      ${fbUrl ? `<a href="${esc(fbUrl)}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"
        class="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-400 hover:text-[#06324d] flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
      </a>` : ""}
      ${ytUrl ? `<a href="${esc(ytUrl)}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"
        class="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-400 hover:text-[#06324d] flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
      </a>` : ""}
    </div>`;

  const contactCol = `<div>
    <h2 class="font-bold text-amber-400 mb-2">${t("follow")}</h2>
    <ul class="space-y-1.5 text-xs sm:text-sm">
      ${phone ? `<li><a href="tel:${esc(phone)}" class="hover:text-amber-400 flex items-center gap-1.5"><span>📞</span><span>${esc(phone)}</span></a></li>` : ""}
      ${mail ? `<li><a href="mailto:${esc(mail)}" class="hover:text-amber-400 flex items-center gap-1.5 break-all"><span>✉️</span><span>${esc(mail)}</span></a></li>` : ""}
      <li><a href="#about/contact" class="hover:text-amber-400 flex items-center gap-1.5"><span>💬</span><span>${t("contact_title")}</span></a></li>
    </ul>
    ${socialIcons}
  </div>`;

  const column = (title, items) => `<div><h2 class="font-bold text-amber-400 mb-2">${title}</h2><ul class="space-y-1.5 text-xs sm:text-sm">${items.map(i => `<li>${i}</li>`).join("")}</ul></div>`;
  $("footer").innerHTML = `<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <p class="font-extrabold text-white text-base leading-snug">${esc(both(CONFIG.NAME))}</p>
        <p class="mt-2 text-slate-300 text-xs leading-relaxed">${esc(both(CONFIG.TAGLINE))}</p>
      </div>
      ${column(t("quick_links"), ["admission", "directory", "events", "publication", "about", "donate"].map(p => `<a href="#${p}" class="hover:text-amber-400">${t("nav_" + p)}</a>`))}
      ${column(t("useful_links"), CONFIG.MORE_LINKS.map(l => link(l.url, esc(both(l.label)) + " ↗", "hover:text-amber-400")))}
      ${contactCol}
    </div><div class="border-t border-white/15 text-center text-xs text-slate-300 py-4 px-4 space-y-1">
      <p>© 2026-27 ${esc(both(CONFIG.NAME))}</p>
      <p class="text-slate-400">Designed & Made by <span class="text-amber-400 font-semibold">M Taufiqul Islam Roudro</span></p>
    </div>`;
}

function renderAll() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); el.setAttribute("aria-label", el.placeholder); });
  document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
  $("lang-toggle").textContent = state.lang === "en" ? "বাংলা" : "English";
  $("contact-status").textContent = ""; $("check-result").innerHTML = "";
  renderStatic(); renderHome(); renderEvents(); renderMembers(); renderAdmission(); if (typeof renderExam === "function") renderExam();
}

function setupEvents() {
  $("lang-toggle").addEventListener("click", () => { state.lang = state.lang === "en" ? "bn" : "en"; store.set("rusab_lang", state.lang); renderAll(); afterRoute(); });
  $("menu-button").addEventListener("click", () => { const hidden = $("mobile-menu").classList.toggle("hidden"); $("menu-button").setAttribute("aria-expanded", String(!hidden)); });
  document.querySelectorAll("[data-member-form]").forEach(a => { a.href = CONFIG.MEMBER_FORM_URL; });
  ["search-member", "filter-role", "filter-session", "filter-blood"].forEach(id => $(id).addEventListener("input", () => { state.memberLimit = 24; renderMembers(); }));
  $("member-more").addEventListener("click", () => { state.memberLimit += 24; renderMembers(); });
  $("modal-close").addEventListener("click", closeModal);
  $("modal").addEventListener("click", e => { if (e.target === $("modal")) closeModal(); });
  $("member-modal-close")?.addEventListener("click", closeMemberModal);
  $("member-modal")?.addEventListener("click", e => { if (e.target === $("member-modal")) closeMemberModal(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if ($("member-modal") && !$("member-modal").classList.contains("hidden")) closeMemberModal();
      else closeModal();
    }
  });
  document.addEventListener("click", e => {
    const memberButton = e.target.closest("[data-member]");
    if (memberButton) {
      openMemberModal(Number(memberButton.dataset.member), memberButton);
      return;
    }
    const el = e.target.closest("[data-video],[data-pdf],[data-month],[data-day],[data-events],[data-copy]");
    if (!el) return;
    const d = el.dataset;
    if (d.video) openModal(`https://www.youtube.com/embed/${d.video}?autoplay=1`);
    else if (d.pdf) openModal(`https://drive.google.com/file/d/${d.pdf}/preview`, true);
    else if (d.month) { state.calMonth = new Date(state.calMonth.getFullYear(), state.calMonth.getMonth() + Number(d.month), 1); state.calDay = ""; renderEvents(); }
    else if (d.day) { state.calDay = state.calDay === d.day ? "" : d.day; renderEvents(); }
    else if (d.events) { state.eventTab = d.events; state.calDay = ""; renderEvents(); }
    else if (d.copy) navigator.clipboard?.writeText(d.copy).then(() => { el.textContent = t("copied"); setTimeout(() => { el.textContent = t("copy"); }, 1500); });
  });
  $("contact-form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const form = ev.target, status = $("contact-status"), data = new FormData(form), email = CONFIG.CONTACT_EMAIL;
    if (!CONFIG.WEB3FORMS_KEY) {
      const body = `${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`;
      location.href = `mailto:${email}?subject=${encodeURIComponent("Website message from " + data.get("name"))}&body=${encodeURIComponent(body)}`;
      status.textContent = t("mail_open", { email });
      return;
    }
    const button = form.querySelector("button[type=submit]");
    button.disabled = true; status.textContent = t("sending");
    data.append("access_key", CONFIG.WEB3FORMS_KEY);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!(await res.json()).success) throw new Error("rejected");
      form.reset(); status.textContent = t("sent");
    } catch { status.textContent = t("send_failed", { email }); }
    finally { button.disabled = false; }
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("scroll", updateNavbarStyle, { passive: true });
}

function setupHeroSlideshow(containerId, dotsId, photoList, opacityClass = "opacity-25", intervalMs = 4500) {
  const box = $(containerId);
  const dotsBox = dotsId ? $(dotsId) : null;
  const urls = (photoList || []).map(imageUrl).filter(Boolean);
  if (!box || !urls.length) return;

  box.innerHTML = urls.map((src, i) => `
    <img src="${esc(src)}" alt="" onerror="this.remove()"
         class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === 0 ? opacityClass : "opacity-0"}" />
  `).join("");

  if (dotsBox && urls.length > 1) {
    dotsBox.innerHTML = urls.map((_, i) => `
      <button type="button" data-slide="${i}" aria-label="Slide ${i + 1}"
              class="h-2 rounded-full transition-all ${i === 0 ? "w-6 bg-amber-400" : "w-2 bg-white/40 hover:bg-white/70"}"></button>
    `).join("");
  }

  if (urls.length < 2) return;
  let idx = 0;
  const goTo = (next) => {
    const imgs = box.querySelectorAll("img");
    if (imgs.length < 2) return;
    imgs[idx % imgs.length].classList.replace(opacityClass, "opacity-0");
    if (dotsBox) {
      const dots = dotsBox.querySelectorAll("button");
      if (dots[idx % dots.length]) dots[idx % dots.length].className = "h-2 w-2 rounded-full bg-white/40 hover:bg-white/70 transition-all";
    }
    idx = next % imgs.length;
    imgs[idx].classList.replace("opacity-0", opacityClass);
    if (dotsBox) {
      const dots = dotsBox.querySelectorAll("button");
      if (dots[idx]) dots[idx].className = "h-2 w-6 rounded-full bg-amber-400 transition-all";
    }
  };

  if (dotsBox) {
    dotsBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-slide]");
      if (btn) goTo(Number(btn.dataset.slide));
    });
  }
  setInterval(() => goTo(idx + 1), intervalMs);
}

async function start() {
  const saved = store.get("rusab_lang") || CONFIG.DEFAULT_LANG;
  state.lang = saved === "bn" ? "bn" : "en";
  setupEvents(); setupAdmission(); if (typeof setupExam === "function") setupExam();
  renderAll(); route();
  setupHeroSlideshow("home-hero-bg", "home-hero-dots", CONFIG.HERO_PHOTOS, "opacity-50", 4500);
  setupHeroSlideshow("about-hero-bg", null, CONFIG.HERO_PHOTOS, "opacity-45", 5000);
  setupHeroSlideshow("adm-page-bg", null, [CONFIG.ADMISSION_BG_PHOTO], "admission-bg-opacity", 6000);
  const results = await Promise.all(TABS.map(loadTab));
  TABS.forEach((tab, i) => { state[tab] = results[i]; });
  prepare();
  state.loaded = true;
  renderAll(); afterRoute();
}
