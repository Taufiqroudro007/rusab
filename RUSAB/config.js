/* =====================================================================
   RUSAB SETTINGS: this is the only file you normally need to edit.
   Keep the quotes and commas. Empty "" means "not set yet".
   ===================================================================== */
window.CONFIG = {
  DEFAULT_LANG: "en",                       // "en" or "bn" for first-time visitors
  LOGO_URL: "rusab-logo.png",               // place rusab-logo.png in the same folder as index.html

  // Home 100vh Hero Background Slideshow Photos (local filenames or Google Drive share links)
  HERO_PHOTOS: [
    "rusab-group.jpg",
    "rusab-event1.jpg",
    "rusab-event2.jpg"
  ],

  // Admission Hub Header Low-Visibility Background Photo (subtle, keeps text main focus)
  ADMISSION_BG_PHOTO: "rusab-campus.jpg",

  // About Page Full-Visibility Zig-Zag Photo & Text Sections
  // Row 1 (even index 0): Left Text + Right Full-Visibility Photo
  // Row 2 (odd index 1):  Left Full-Visibility Photo + Right Text
  ABOUT_SHOWCASE: [
    {
      badge: { en: "COMMUNITY & BROTHERHOOD", bn: "ঐক্য ও ভ্রাতৃত্ব" },
      title: { en: "Uniting Bhairab's Brightest Minds in Rajshahi", bn: "রাজশাহীতে ভৈরবের শিক্ষার্থীদের মিলনমেলা" },
      text: {
        en: "From freshman orientation and annual grand reunions to cultural evenings on the banks of the Padma, RUSAB creates a home away from home for every student coming from Bhairab to RU and RUET.",
        bn: "নবীনবরণ ও বার্ষিক পুনর্মিলনী থেকে শুরু করে পদ্মাপাড়ের আড্ডা—ভৈরব থেকে রাবি ও রুয়েটে পড়তে আসা প্রতিটি শিক্ষার্থীর জন্য রুসাব এক পরিবার ও নিরাপদ আশ্রয়।"
      },
      image: "rusab-group.jpg"
    },
    {
      badge: { en: "ADMISSION & WELFARE", bn: "ভর্তি সহায়তা ও ছাত্রকল্যাণ" },
      title: { en: "Standing Beside Every Admission Candidate", bn: "প্রতিটি ভর্তিচ্ছু শিক্ষার্থীর পাশে" },
      text: {
        en: "During admission tests at Rajshahi University and RUET, our volunteers arrange free residential accommodation, seat-plan guidance, exam-day transport support, and 24/7 emergency helpdesks.",
        bn: "রাবি ও রুয়েট ভর্তি পরীক্ষার সময় আমাদের স্বেচ্ছাসেবীরা ভৈরবের পরীক্ষার্থীদের জন্য নিরাপদ আবাসন, আসন বিন্যাস তথ্য, পরীক্ষা কেন্দ্র নির্দেশনা এবং সার্বক্ষণিক হেল্পডেস্ক পরিচালনা করে।"
      },
      image: "rusab-admission-help.jpg"
    }
  ],
  NAME: {
    en: "Rajshahi University Students' Association of Bhairab (RUSAB)",
    bn: "রাজশাহী বিশ্ববিদ্যালয় স্টুডেন্টস অ্যাসোসিয়েশন অব ভৈরব (রুসাব)"
  },
  TAGLINE: {
    en: "Established 2017 • An organisation of University students from Bhairab in Rajshahi",
    bn: "প্রতিষ্ঠাঃ ২০১৭ খ্রি. • রাজশাহীতে অবস্থানরত ভৈরবের বিশ্ববিদ্যালয় পড়ুয়া শিক্ষার্থীদের সংগঠন"
  },
  ADDRESS: { en: "University of Rajshahi, Rajshahi-6205", bn: "রাজশাহী বিশ্ববিদ্যালয়, রাজশাহী-৬২০৫" },

  MEMBER_FORM_URL: "https://forms.gle/VDCSkhKU7xGTc5N37",
  CONTACT_EMAIL: "rusab.bhairab@gmail.com",
  CONTACT_PHONE: "+8801613227718",
  WEB3FORMS_KEY: "613e90d9-dc04-45c4-8e61-7d1889ff08a1",

  // Footer and social links (full address starting with https://)
  LINKS: {
    facebookPage: "https://www.facebook.com/share/1BKNJDRtUK/",
    facebookGroup: "https://www.facebook.com/groups/699155297712600",
    youtube: "https://www.youtube.com/channel/UCotOoDweDfcuqqAeqn0B4dQ",
    whatsapp: "https://wa.me/8801613227718"
  },
  MORE_LINKS: [
    { label: { en: "University of Rajshahi (RU)", bn: "রাজশাহী বিশ্ববিদ্যালয় (রাবি)" }, url: "https://www.ru.ac.bd/" },
    { label: { en: "RUET", bn: "রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (রুয়েট)" }, url: "https://www.ruet.ac.bd/" },
    { label: { en: "PF Bhairab", bn: "পিএফ ভৈরব (PF Bhairab)" }, url: "https://pfbhairab.com/" }
  ],

  // SUPPORT US PAGE. Fill in the organisation's real accounts. Rows with an empty number stay hidden.
  DONATE: {
    mobile: [
      { provider: "bKash",  number: "01884451530", accountType: "Personal", holder: "Rokib Rafsan" },
      { provider: "Nagad",  number: "01613227718", accountType: "Personal", holder: "Rokib Rafsan" },
      { provider: "Rocket", number: "015952538778", accountType: "Personal", holder: "Rokib Rafsan" }
    ],
    banks: [
      { bank: "", branch: "", holder: "", number: "", routing: "" }
    ]
  },

  // Google Sheet tabs: File > Share > Publish to web > choose ONE tab > CSV, then paste the link
  CSV_URLS: {
    members: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8ijKxtl0cUuRttQ03bfooSZfLpZ2iQiVHtIDTm7wxyNEVhRopoN_rPEUIYcVQUPViq4l3KobrR_Tg/pub?gid=875752277&single=true&output=csv",
    events: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8ijKxtl0cUuRttQ03bfooSZfLpZ2iQiVHtIDTm7wxyNEVhRopoN_rPEUIYcVQUPViq4l3KobrR_Tg/pub?gid=1542987474&single=true&output=csv",
    updates: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8ijKxtl0cUuRttQ03bfooSZfLpZ2iQiVHtIDTm7wxyNEVhRopoN_rPEUIYcVQUPViq4l3KobrR_Tg/pub?gid=778327207&single=true&output=csv",
    admission_prep: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8ijKxtl0cUuRttQ03bfooSZfLpZ2iQiVHtIDTm7wxyNEVhRopoN_rPEUIYcVQUPViq4l3KobrR_Tg/pub?gid=373334332&single=true&output=csv",
    videos: "",
    media: "", // Publish the new media tab as CSV and paste its URL here.
    question_papers: "",
    results: ""
  },

  // Google Apps Script Web App URL for public event-folder galleries (deploy as Anyone).
  DRIVE_GALLERY_API_URL: "https://script.google.com/macros/s/AKfycbz8OljKp54iT9PEYba02atf0TKhabrqx5yHStWJAL6oJcGiJdWScg1kcrNgRIoVpu4u/exec", // RUSAB Drive Gallery Web App

  // Cloudflare Worker API URL (set after deploying workers/exam-api)
  EXAM_API_URL: "https://rusab-exam-api.m-taufiqul-roudro.workers.dev",

  DATE_ORDER: "MDY",
  URGENT_DAYS: 7,

  // ADMISSION: separated into RU and RUET (update once a year from official circulars)
  ADMISSION: {
    RU: {
      session: "2026-27",
      profile: {
        summary: {
          en: "Second-largest and second-oldest public research university in Bangladesh (established 6 July 1953; autonomous under the 1973 Act), located on a lush 753-acre green residential campus at Motihar, Rajshahi.",
          bn: "বাংলাদেশের দ্বিতীয় বৃহত্তম ও দ্বিতীয় প্রাচীনতম সরকারি গবেষণা বিশ্ববিদ্যালয় (প্রতিষ্ঠা: ৬ জুলাই ১৯৫৩; ১৯৭৩ সালের অধ্যাদেশ অনুযায়ী স্বায়ত্তশাসিত), রাজশাহীর মতিহারে ৭৫৩ একরের সবুজ আবাসিক ক্যাম্পাসে অবস্থিত।"
        },
        rows: [
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Name (English)", bn: "বিশ্ববিদ্যালয়ের নাম (ইংরেজি)" }, detail: { en: "University of Rajshahi", bn: "University of Rajshahi" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Name (Bangla)", bn: "বিশ্ববিদ্যালয়ের নাম (বাংলা)" }, detail: { en: "রাজশাহী বিশ্ববিদ্যালয়", bn: "রাজশাহী বিশ্ববিদ্যালয়" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Acronym & Established", bn: "সংক্ষিপ্ত নাম ও প্রতিষ্ঠা" }, detail: { en: "RU • Established 1953 (July 6, 1953)", bn: "RU • প্রতিষ্ঠা: ১৯৫৩ (৬ জুলাই ১৯৫৩)" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Location & Campus", bn: "অবস্থান ও ক্যাম্পাস" }, detail: { en: "Motihar, Rajshahi District & Division • Urban / Green Residential Campus (753 acres)", bn: "মতিহার, রাজশাহী জেলা ও বিভাগ • শহুরে / সবুজ আবাসিক ক্যাম্পাস (৭৫৩ একর)" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Type", bn: "বিশ্ববিদ্যালয়ের ধরন" }, detail: { en: "Public Research University (Autonomous under the 1973 Act)", bn: "সরকারি গবেষণা বিশ্ববিদ্যালয় (১৯৭৩ সালের অধ্যাদেশ অনুযায়ী স্বায়ত্তশাসিত)" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Official Emblem / Logo", bn: "অফিসিয়াল প্রতীক / লোগো" }, detail: { en: "Official Emblem featuring an open book in red and gold inside a blue/white circular border", bn: "নীল ও সাদা বৃত্তাকার সীমানার ভেতরে লাল ও সোনালি রঙের খোলা বই খচিত অফিসিয়াল প্রতীক" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Official Website & Contact", bn: "ওয়েবসাইট ও যোগাযোগ" }, detail: { en: "https://www.ru.ac.bd • Phone: +880-2-588865011 • Email: registrar@ru.ac.bd", bn: "https://www.ru.ac.bd • ফোন: +880-2-588865011 • ইমেইল: registrar@ru.ac.bd" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Faculties, Departments & Institutes", bn: "অনুষদ, বিভাগ ও ইনস্টিটিউট" }, detail: { en: "12 Faculties, 59 Departments, 6 Institutes, and 5 Specialized Research Centers", bn: "১২টি অনুষদ, ৫৯টি বিভাগ, ৬টি ইনস্টিটিউট এবং ৫টি বিশেষায়িত গবেষণা কেন্দ্র" } },

          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Offered Programs", bn: "কোর্স ও প্রোগ্রামসমূহ" }, detail: { en: "Honours, Masters, MPhil, PhD, Diploma, Certificate", bn: "অনার্স (স্নাতক), মাস্টার্স (স্নাতকোত্তর), এমফিল, পিএইচডি, ডিপ্লোমা ও সার্টিফিকেট কোর্স" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Total Seats (UG & PG)", bn: "মোট আসন (স্নাতক ও স্নাতকোত্তর)" }, detail: { en: "Undergraduate: ~4,017 (A Unit: 1,897; B Unit: 584; C Unit: 1,536 — excluding quota seats) • Postgraduate: ~4,500+ across regular Masters, Evening Masters, MPhil & PhD programs", bn: "স্নাতক: ~৪,০১৭টি (এ ইউনিট: ১,৮৯৭; বি ইউনিট: ৫৮৪; সি ইউনিট: ১,৫৩৬ — কোটা আসন ব্যতীত) • স্নাতকোত্তর: ~৪,৫০০+ (নিয়মিত ও সান্ধ্যকালীন মাস্টার্স, এমফিল ও পিএইচডি)" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Admission Test Type & Medium", bn: "ভর্তি পরীক্ষার ধরন ও মাধ্যম" }, detail: { en: "MCQ (100 marks, 80 questions, 1 hour; -0.25 negative marking per wrong answer) + Practical/Written test for specific departments (English, Law, Fine Arts, Music, Dramatics) • Medium: Bangla & English • Period: January – February", bn: "এমসিকিউ (১০০ নম্বর, ৮০টি প্রশ্ন, ১ ঘণ্টা; প্রতিটি ভুল উত্তরে -০.২৫ নেগেটিভ মার্কিং) + নির্দিষ্ট বিভাগের জন্য ব্যবহারিক/লিখিত পরীক্ষা (ইংরেজি, আইন, চারুকলা, সংগীত, নাট্যকলা) • মাধ্যম: বাংলা ও ইংরেজি • সময়কাল: জানুয়ারি – ফেব্রুয়ারি" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Minimum GPA Requirement", bn: "ন্যূনতম জিপিএ যোগ্যতা" }, detail: { en: "Science: SSC & HSC min 3.50 each, combined total ≥ 7.50 • Humanities: SSC & HSC min 3.00 each, combined total ≥ 6.50 • Commerce: SSC & HSC min 3.00 each, combined total ≥ 6.50", bn: "বিজ্ঞান: এসএসসি ও এইচএসসিতে ন্যূনতম ৩.৫০, মোট ≥ ৭.৫০ • মানবিক: ন্যূনতম ৩.০০, মোট ≥ ৬.৫০ • বাণিজ্য: ন্যূনতম ৩.০০, মোট ≥ ৬.৫০" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Application Fee", bn: "আবেদন ফি" }, detail: { en: "Unit A: 1,320 BDT, Unit B: 1,100 BDT, Unit C: 1,320 BDT (incl. service charge)", bn: "এ ইউনিট: ১,৩২০ টাকা, বি ইউনিট: ১,১০০ টাকা, সি ইউনিট: ১,৩২০ টাকা (সার্ভিস চার্জসহ)" } },

          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Quota System & Ratio", bn: "কোটা ব্যবস্থা ও অনুপাত" }, detail: { en: "Freedom Fighter (5%), Tribal / Ethnic Minority (1%), Disability / Special Needs (1%), plus Sports (BKSP/Athletes) & Ward (Poshya) quotas • Ratio: ~92% Merit / ~8%+ Quota", bn: "মুক্তিযোদ্ধা সন্তান (৫%), ক্ষুদ্র নৃগোষ্ঠী (১%), প্রতিবন্ধী/বিশেষ চাহিদাসম্পন্ন (১%), খেলোয়াড় (বিকেএসপি/অ্যাথলেট) ও পোষ্য কোটা • অনুপাত: ~৯২% মেধা / ~৮%+ কোটা" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Annual Tuition & First Year Cost", bn: "বার্ষিক টিউশন ও ১ম বর্ষের খরচ" }, detail: { en: "Annual Tuition: ~3,000 – 6,000 BDT (varies slightly by lab/non-lab dept) • Estimated 1st Year Total: ~5,300 – 8,000 BDT (including admission fee ~5,304–5,431 BDT, semester/tuition & hall fees)", bn: "বার্ষিক টিউশন ফি: ~৩,০০০ – ৬,০০০ টাকা • ১ম বর্ষের আনুমানিক মোট খরচ: ~৫,৩০০ – ৮,০০০ টাকা (ভর্তি ফি ~৫,৩০৪–৫,৪৩১ টাকা, টিউশন ও হল ফি-সহ)" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Monthly Hall & Dining Fee", bn: "মাসিক হল ও ডাইনিং খরচ" }, detail: { en: "Hall Seat Rent & Establishment: ~150 – 300 BDT/month • Hall Dining / Meals (separate): ~1,800 – 2,500 BDT/month", bn: "হলের সিট ভাড়া ও সংস্থাপন ফি: ~১৫০ – ৩০০ টাকা/মাস • ডাইনিং/খাবার খরচ (আলাদা): ~১,৮০০ – ২,৫০০ টাকা/মাস" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Scholarship Facilities", bn: "বৃত্তির সুযোগ" }, detail: { en: "Government Scholarship (Board/UGC), University Scholarship (Stipends/Free Studentship), Merit (Prime Minister's Gold Medal / Dean's Award), Financial Aid (poor/needy fund), Research (NST/MPhil/PhD fellowships)", bn: "সরকারি বৃত্তি (বোর্ড/ইউজিসি), বিশ্ববিদ্যালয় বৃত্তি (স্টাইপেন্ড/ফ্রি স্টুডেন্টশিপ), মেধা পুরস্কার (প্রধানমন্ত্রী স্বর্ণপদক / ডিনস অ্যাওয়ার্ড), দরিদ্র তহবিল সহায়তা এবং গবেষণা ফেলোশিপ (NST/এমফিল/পিএইচডি)" } },

          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Residential Halls & Seat Probability", bn: "আবাসিক হল ও আসন পাওয়ার সম্ভাবনা" }, detail: { en: "17 Residential Halls (11 Male Student Halls & 6 Female Student Halls) • Seat Probability: Moderate to High (especially for female students and from 2nd year onward; allocated based on merit, distance & financial need)", bn: "১৭টি আবাসিক হল (১১টি ছাত্র হল ও ৬টি ছাত্রী হল) • আসন পাওয়ার সম্ভাবনা: মাঝারি থেকে বেশি (বিশেষত ছাত্রীদের জন্য এবং ২য় বর্ষ থেকে; মেধা, দূরত্ব ও আর্থিক প্রয়োজনের ভিত্তিতে বরাদ্দ)" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Library & Digital Access", bn: "লাইব্রেরি ও ডিজিটাল সুবিধা" }, detail: { en: "Rajshahi University Central Library (2nd largest university library in BD; 350,000+ books, rare manuscripts, thesis collections & AC reading rooms) + Digital access to IEEE, Emerald, World Scientific & BdREN (library.ru.ac.bd)", bn: "রাজশাহী বিশ্ববিদ্যালয় কেন্দ্রীয় গ্রন্থাগার (দেশের ২য় বৃহত্তম বিশ্ববিদ্যালয় লাইব্রেরি; ৩,৫০,০০০+ বই, দুর্লভ পাণ্ডুলিপি, থিসিস ও এসি রিডিং রুম) + IEEE, Emerald, World Scientific ও BdREN ডিজিটাল অ্যাক্সেস" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Internet & Medical Center", bn: "ইন্টারনেট ও মেডিকেল সেন্টার" }, detail: { en: "34+ km underground optical fiber LAN & Wi-Fi across academic buildings & halls via ICT Center & BdREN at 2,800 Mbps • RU Medical Center at campus center with outdoor shifts, emergency services, specialist units & free medicine", bn: "আইসিটি সেন্টার ও BdREN-এর মাধ্যমে একাডেমিক ভবন ও হলে ৩৪+ কিমি অপটিক্যাল ফাইবার ও ২,৮০০ Mbps ওয়াই-ফাই • ক্যাম্পাসের কেন্দ্রে রাবি মেডিকেল সেন্টারে আউটডোর, জরুরি সেবা, বিশেষজ্ঞ ইউনিট ও বিনামূল্যে ওষুধ" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "University Transport", bn: "পরিবহন সুবিধা" }, detail: { en: "16+ routes (fleet of ~30–35 university buses running multiple daily trips) covering Rajshahi City Corporation within a 15–20 km radius (Shaheb Bazar, Court Station, Laxmipur, Railgate, Nawdapara, Katakhali, Talaimari & Vodra)", bn: "১৬+ রুট (~৩০–৩৫টি বিশ্ববিদ্যালয়ের বাস) যা ক্যাম্পাস থেকে ১৫–২০ কিমি ব্যাসার্ধের মধ্যে সমগ্র রাজশাহী সিটি কর্পোরেশন (সাহেব বাজার, কোর্ট স্টেশন, লক্ষ্মীপুর, রেলগেট, নওদাপাড়া, কাটাখালী, তালাইমারী ও ভদ্রা) কাভার করে" } },

          { cat: { en: "Rankings", bn: "র‍্যাঙ্কিং" }, field: { en: "National & International Rankings", bn: "জাতীয় ও আন্তর্জাতিক র‍্যাঙ্কিং" }, detail: { en: "UGC Ranking: Top 3–5 public general universities in BD (1st autonomous university outside Dhaka under 1973 Act) • QS Asia 2027: #349 (#76 in South Asia, #7 in BD) • QS World: 1201–1400 • THE World: 1001–1200 • US News Global: #612", bn: "ইউজিসি র‍্যাঙ্কিং: দেশের শীর্ষ ৩–৫ পাবলিক সাধারণ বিশ্ববিদ্যালয় (ঢাকার বাইরে ১ম স্বায়ত্তশাসিত বিশ্ববিদ্যালয়) • QS Asia 2027: #৩৪৯ (দক্ষিণ এশিয়ায় #৭৬, বাংলাদেশে #৭) • QS World: ১২০১–১৪০০ • THE World: ১০০১–১২০০ • US News Global: #৬১২" } }
        ],
        faculties: [
          {
            name: { en: "Faculty of Arts (12 Departments)", bn: "কলা অনুষদ (১২টি বিভাগ)" },
            depts: [
              "Philosophy", "History", "English", "Bangla", "Islamic History & Culture", "Arabic",
              "Islamic Studies", "Theatre", "Music", "Persian Language and Literature", "Sanskrit", "Urdu"
            ]
          },
          {
            name: { en: "Faculty of Law (2 Departments)", bn: "আইন অনুষদ (২টি বিভাগ)" },
            depts: ["Law", "Law and Land Administration"]
          },
          {
            name: { en: "Faculty of Science (9 Departments)", bn: "বিজ্ঞান অনুষদ (৯টি বিভাগ)" },
            depts: [
              "Mathematics", "Physics", "Chemistry", "Statistics and Data Science",
              "Biochemistry & Molecular Biology", "Pharmacy", "Population Science & Human Resource Development",
              "Applied Mathematics", "Physical Education and Sports Sciences"
            ]
          },
          {
            name: { en: "Faculty of Business Studies (6 Departments)", bn: "বিজনেস স্টাডিজ অনুষদ (৬টি বিভাগ)" },
            depts: [
              "Accounting and Information Systems", "Management Studies", "Marketing",
              "Finance", "Banking and Insurance", "Tourism and Hospitality Management"
            ]
          },
          {
            name: { en: "Faculty of Social Science (10 Departments)", bn: "সামাজিক বিজ্ঞান অনুষদ (১০টি বিভাগ)" },
            depts: [
              "Economics", "Political Science", "Social Work", "Sociology",
              "Mass Communication and Journalism", "Information Science & Library Management",
              "Public Administration", "Anthropology", "Folklore & Social Development Studies", "International Relations"
            ]
          },
          {
            name: { en: "Faculty of Agriculture (2 Departments)", bn: "কৃষি অনুষদ (২টি বিভাগ)" },
            depts: ["Agronomy and Agricultural Extension", "Crop Science and Technology"]
          },
          {
            name: { en: "Faculty of Engineering (5 Departments)", bn: "প্রকৌশল অনুষদ (৫টি বিভাগ)" },
            depts: [
              "Applied Chemistry & Chemical Engineering", "Computer Science & Engineering",
              "Information & Communication Engineering", "Materials Science and Engineering",
              "Electrical and Electronic Engineering"
            ]
          },
          {
            name: { en: "Faculty of Fine Arts (3 Departments)", bn: "চারুকলা অনুষদ (৩টি বিভাগ)" },
            depts: [
              "Painting, Oriental Art & Printmaking", "Ceramics and Sculpture",
              "Graphic Design, Crafts and History of Art"
            ]
          },
          {
            name: { en: "Faculty of Biological Sciences (6 Departments)", bn: "জীববিজ্ঞান অনুষদ (৬টি বিভাগ)" },
            depts: [
              "Psychology", "Botany", "Zoology", "Genetic Engineering & Biotechnology",
              "Clinical Psychology", "Microbiology"
            ]
          },
          {
            name: { en: "Faculty of Geosciences (2 Departments)", bn: "ভূ-বিজ্ঞান অনুষদ (২টি বিভাগ)" },
            depts: ["Geography & Environmental Studies", "Geology & Mining"]
          },
          {
            name: { en: "Faculty of Fisheries (1 Department)", bn: "ফিশারিজ অনুষদ (১টি বিভাগ)" },
            depts: ["Fisheries"]
          },
          {
            name: { en: "Faculty of Veterinary & Animal Sciences (1 Department)", bn: "ভেটেরিনারি অ্যান্ড অ্যানিমেল সায়েন্সেস অনুষদ (১টি বিভাগ)" },
            depts: ["Veterinary & Animal Sciences"]
          }
        ],
        institutes: [
          {
            name: { en: "Institute of Business Administration (IBA)", bn: "ইনস্টিটিউট অব বিজনেস অ্যাডমিনিস্ট্রেশন (IBA)" },
            desc: { en: "Programs: BBA, MBA, Executive MBA (EMBA), MPhil, PhD.", bn: "প্রোগ্রামসমূহ: BBA, MBA, Executive MBA (EMBA), এমফিল ও পিএইচডি।" }
          },
          {
            name: { en: "Institute of Education and Research (IER)", bn: "শিক্ষা ও গবেষণা ইনস্টিটিউট (IER)" },
            desc: { en: "Programs: B.Ed (Honours), M.Ed, PGDEd, MPhil, PhD.", bn: "প্রোগ্রামসমূহ: B.Ed (অনার্স), M.Ed, PGDEd, এমফিল ও পিএইচডি।" }
          },
          {
            name: { en: "Institute of Bangladesh Studies (IBS)", bn: "ইনস্টিটিউট অব বাংলাদেশ স্টাডিজ (IBS)" },
            desc: { en: "Programs: MPhil, PhD, Postgraduate Diploma.", bn: "প্রোগ্রামসমূহ: এমফিল, পিএইচডি ও পোস্টগ্র্যাজুয়েট ডিপ্লোমা।" }
          },
          {
            name: { en: "Institute of Biological Sciences (IBSc)", bn: "ইনস্টিটিউট অব বায়োলজিক্যাল সায়েন্সেস (IBSc)" },
            desc: { en: "Programs: MPH (Evening), MPhil, PhD.", bn: "প্রোগ্রামসমূহ: MPH (সান্ধ্যকালীন), এমফিল ও পিএইচডি।" }
          },
          {
            name: { en: "Institute of Environmental Science (IES)", bn: "পরিবেশ বিজ্ঞান ইনস্টিটিউট (IES)" },
            desc: { en: "Programs: MSc, MPhil, PhD.", bn: "প্রোগ্রামসমূহ: এমএসসি, এমফিল ও পিএইচডি।" }
          },
          {
            name: { en: "Institute of English and Other Languages (IEOL)", bn: "ইংরেজি ও অন্যান্য ভাষা ইনস্টিটিউট (IEOL)" },
            desc: { en: "Programs: MA in ELT, Certificate & Diploma courses in Languages (English, French, German, Japanese, Chinese, Arabic, etc.).", bn: "প্রোগ্রামসমূহ: MA in ELT এবং বিভিন্ন ভাষায় (ইংরেজি, ফরাসি, জার্মান, জাপানি, চীনা, আরবি ইত্যাদি) সার্টিফিকেট ও ডিপ্লোমা কোর্স।" }
          },
          {
            name: { en: "5 Specialized Research Centers (CSL, VRM, Mental Health, Science Workshop & ICT Center)", bn: "৫টি বিশেষায়িত গবেষণা কেন্দ্র (CSL, VRM, মানসিক স্বাস্থ্য, সায়েন্স ওয়ার্কশপ ও ICT সেন্টার)" },
            desc: { en: "Central Science Laboratory (CSL), Varendra Research Museum (VRM — est. 1910, country's oldest museum), Mental Health Center, Science Workshop, and ICT Center (BdREN Virtual Classroom & AR/VR/MR Lab).", bn: "সেন্ট্রাল সায়েন্স ল্যাবরেটরি (CSL), বরেন্দ্র গবেষণা জাদুঘর (VRM — প্রতিষ্ঠা ১৯১০, দেশের প্রাচীনতম জাদুঘর), মানসিক স্বাস্থ্য কেন্দ্র, সায়েন্স ওয়ার্কশপ এবং আইসিটি সেন্টার (BdREN ভার্চুয়াল ক্লাসরুম ও AR/VR/MR ল্যাব)।" }
          }
        ],
        highlights: [
          {
            title: { en: "Second-Oldest University & 753-Acre Campus", bn: "দ্বিতীয় প্রাচীনতম বিশ্ববিদ্যালয় ও ৭৫৩ একর ক্যাম্পাস" },
            text: { en: "Established on July 6, 1953, RU spans a lush 753-acre campus in Motihar and was the first autonomous university outside Dhaka under the 1973 Act.", bn: "৬ জুলাই ১৯৫৩ সালে প্রতিষ্ঠিত রাবি মতিহারে ৭৫৩ একরের সবুজ ক্যাম্পাস জুড়ে বিস্তৃত এবং ১৯৭৩ সালের অধ্যাদেশ অনুযায়ী ঢাকার বাইরে প্রথম স্বায়ত্তশাসিত বিশ্ববিদ্যালয়।" }
          },
          {
            title: { en: "Home to Varendra Research Museum (Est. 1910)", bn: "বরেন্দ্র গবেষণা জাদুঘর (প্রতিষ্ঠা: ১৯১০)" },
            text: { en: "Houses the country's oldest archaeological and heritage museum with ancient Bengal artifacts, manuscripts, and a folklore gallery.", bn: "দেশের প্রাচীনতম প্রত্নতাত্ত্বিক ও ঐতিহ্যবাহী জাদুঘর, যেখানে প্রাচীন বাংলার নিদর্শন, পাণ্ডুলিপি ও ফোকলোর গ্যালারি সংরক্ষিত আছে।" }
          },
          {
            title: { en: "First B.Jur. (Hons) in South Asia (1970)", bn: "দক্ষিণ এশিয়ায় প্রথম B.Jur. (Hons) ডিগ্রি (১৯৭০)" },
            text: { en: "First institution in South Asia to offer a Bachelor of Jurisprudence (B.Jur. Hons) degree in 1970.", bn: "১৯৭০ সালে দক্ষিণ এশিয়ার প্রথম প্রতিষ্ঠান হিসেবে ব্যাচেলর অব জুরিসপ্রুডেন্স (B.Jur. Hons) ডিগ্রি চালু করে।" }
          },
          {
            title: { en: "1969 Mass Uprising & 1971 Liberation War Legacy", bn: "১৯৬৯-এর গণঅভ্যুত্থান ও ১৯৭১-এর মুক্তিযুদ্ধের ঐতিহ্য" },
            text: { en: "Played a pivotal historic role in Bangladesh's 1969 Mass Uprising (martyrdom of Prof. Dr. Shamsuzzoha) and the 1971 Liberation War.", bn: "১৯৬৯-এর গণঅভ্যুত্থান (শহীদ অধ্যাপক ড. শামসুজ্জোহার আত্মত্যাগ) এবং ১৯৭১-এর মহান মুক্তিযুদ্ধে গৌরবময় ঐতিহাসিক ভূমিকা পালন করে।" }
          }
        ]
      },
      applyStart: "2026-11-15T12:00:00+06:00",
      applyEnd: "2026-11-30T23:59:59+06:00",
      exams: [
        { unit: "B", date: "2027-02-12" },
        { unit: "C", date: "2027-02-13" },
        { unit: "A", date: "2027-02-20" }
      ],
      dates: [
        { unit: "A", appStart: "2026-11-15", appEnd: "2026-11-30", examDate: "2027-02-20", resultDate: "TBA", subjectChoiceEnd: "TBA" },
        { unit: "B", appStart: "2026-11-15", appEnd: "2026-11-30", examDate: "2027-02-12", resultDate: "TBA", subjectChoiceEnd: "TBA" },
        { unit: "C", appStart: "2026-11-15", appEnd: "2026-11-30", examDate: "2027-02-13", resultDate: "TBA", subjectChoiceEnd: "TBA" }
      ],
      units: {
        A: {
          title: { en: "Unit A — Faculty of Arts, Law, Social Sciences & Fine Arts", bn: "এ ইউনিট — কলা, আইন, সামাজিক বিজ্ঞান ও চারুকলা অনুষদ" },
          fee: { en: "1,320 BDT (incl. service charge)", bn: "১,৩২০ টাকা (সার্ভিস চার্জসহ)" },
          eligibility: {
            en: "HSC passed in 2025 or 2026. Humanities: SSC & HSC min GPA 3.00 each, Total ≥ 6.50. Business: min GPA 3.00 each, Total ≥ 6.50. Science: min GPA 3.50 each, Total ≥ 7.50 (including 4th subject).",
            bn: "২০২৫ বা ২০২৬ সালে এইচএসসি উত্তীর্ণ। মানবিক: এসএসসি ও এইচএসসিতে ন্যূনতম জিপিএ ৩.০০, মোট ≥ ৬.৫০। বাণিজ্য: ন্যূনতম ৩.০০, মোট ≥ ৬.৫০। বিজ্ঞান: ন্যূনতম ৩.৫০, মোট ≥ ৭.৫০ (৪র্থ বিষয়সহ)।"
          },
          examSystem: {
            en: "80 MCQ questions, 100 Marks, Duration: 1 Hour. Marks distribution: Bangla (35), English (35), General Knowledge (30).",
            bn: "৮০টি এমসিকিউ প্রশ্ন, মোট ১০০ নম্বর, সময়: ১ ঘণ্টা। নম্বর বণ্টন: বাংলা (৩৫), ইংরেজি (৩৫), সাধারণ জ্ঞান (৩০)।"
          },
          passMark: { en: "40 Marks out of 100", bn: "১০০ নম্বরের মধ্যে ৪০ নম্বর" },
          negativeMarks: { en: "0.25 marks deducted for every wrong answer (1 mark for 4 wrong answers)", bn: "প্রতিটি ভুল উত্তরের জন্য ০.২৫ নম্বর কাটা যাবে (৪টি ভুলে ১ নম্বর কাটা)" },
          calculator: { en: "Not Allowed (No electronic devices permitted)", bn: "অনুমোদিত নয় (কোনো ইলেকট্রনিক ডিভাইস আনা যাবে না)" },
          meritFormula: {
            en: "100% based on Admission MCQ Test Score (100 Marks). In case of tie, HSC GPA and subject-wise marks are prioritized.",
            bn: "সম্পূর্ণ ভর্তি পরীক্ষার এমসিকিউ নম্বরের (১০০ নম্বর) ভিত্তিতে মেধাক্রম নির্ধারিত হয়। নম্বর সমান হলে এইচএসসি জিপিএ ও বিষয়ভিত্তিক নম্বর দেখা হয়।"
          },
          seats: { en: "Approx. 1,897 General Seats (+ Quota seats)", bn: "প্রায় ১,৮৯৭টি সাধারণ আসন (+ কোটা আসন)" },
          subjectConditions: {
            en: "English Dept requires min 18 marks in English MCQ + separate written test. Law, Fine Arts, Music & Dramatics require practical/written tests.",
            bn: "ইংরেজি বিভাগে ভর্তির জন্য এমসিকিউ ইংরেজিতে ন্যূনতম ১৮ নম্বর এবং আলাদা লিখিত পরীক্ষায় উত্তীর্ণ হতে হবে। আইন, চারুকলা, সংগীত ও নাট্যকলায় ব্যবহারিক/লিখিত পরীক্ষা প্রযোজ্য।"
          },
          syllabus: {
            en: "Based on NCTB Syllabus of HSC (Bangla 1st & 2nd Paper, English 1st & 2nd Paper, and Contemporary/Bangladesh & International GK).",
            bn: "এইচএসসি বোর্ড নির্ধারিত পাঠ্যসূচি অনুযায়ী (বাংলা ১ম ও ২য় পত্র, ইংরেজি ১ম ও ২য় পত্র এবং বাংলাদেশ ও আন্তর্জাতিক সাধারণ জ্ঞান)।"
          },
          noticeUrl: "https://admstorage.ru.ac.bd/storage/files/u2h3qHRPTL7pvazKJRwKkar3ZiU7J0nF_1794712872.pdf",
          helpline: { en: "RUSAB Unit-A Helpdesk: +8801613227718", bn: "রুসাব এ-ইউনিট হেল্পডেস্ক: +8801613227718" }
        },
        B: {
          title: { en: "Unit B — Faculty of Business Studies & IBA", bn: "বি ইউনিট — বিজনেস স্টাডিজ অনুষদ ও আইবিএ" },
          fee: { en: "1,100 BDT (incl. service charge)", bn: "১,১০০ টাকা (সার্ভিস চার্জসহ)" },
          eligibility: {
            en: "HSC passed in 2025 or 2026. Business Studies: SSC & HSC min GPA 3.00 each, Total ≥ 6.50. Humanities: min GPA 3.00 each, Total ≥ 6.50. Science: min GPA 3.50 each, Total ≥ 7.50.",
            bn: "২০২৫ বা ২০২৬ সালে এইচএসসি উত্তীর্ণ। ব্যবসায় শিক্ষা: এসএসসি ও এইচএসসিতে ন্যূনতম জিপিএ ৩.০০, মোট ≥ ৬.৫০। মানবিক: মোট ≥ ৬.৫০। বিজ্ঞান: মোট ≥ ৭.৫০।"
          },
          examSystem: {
            en: "80 MCQ questions, 100 Marks, Duration: 1 Hour. Commerce group: Bangla (15), English (25), Accounting (25), Business Org & Management (25), ICT (10). Non-Commerce: Bangla (20), English (30), GK & Math/Analytical (50).",
            bn: "৮০টি এমসিকিউ, মোট ১০০ নম্বর, সময়: ১ ঘণ্টা। বাণিজ্য শাখা: বাংলা (১৫), ইংরেজি (২৫), হিসাববিজ্ঞান (২৫), ব্যবসায় সংগঠন ও ব্যবস্থাপনা (২৫), আইসিটি (১০)। অ-বাণিজ্য: বাংলা (২০), ইংরেজি (৩০), সাধারণ জ্ঞান ও গণিত (৫০)।"
          },
          passMark: { en: "40 Marks out of 100", bn: "১০০ নম্বরের মধ্যে ৪০ নম্বর" },
          negativeMarks: { en: "0.25 marks deducted for every wrong answer", bn: "প্রতিটি ভুল উত্তরের জন্য ০.২৫ নম্বর কাটা যাবে" },
          calculator: { en: "Non-programmable simple calculator allowed (subject to annual circular notice)", bn: "নন-প্রোগ্রামেবল সাধারণ ক্যালকুলেটর অনুমোদিত (বার্ষিক বিজ্ঞপ্তি সাপেক্ষে)" },
          meritFormula: {
            en: "100% based on Admission MCQ Test Score (100 Marks). Separate merit lists for Commerce and Non-Commerce applicants.",
            bn: "সম্পূর্ণ ভর্তি পরীক্ষার এমসিকিউ নম্বরের (১০০ নম্বর) ভিত্তিতে মেধাক্রম নির্ধারিত হয়। বাণিজ্য ও অ-বাণিজ্য শাখার জন্য আলাদা মেধাতালিকা হয়।"
          },
          seats: { en: "Approx. 584 General Seats (+ Quota seats)", bn: "প্রায় ৫৮৪টি সাধারণ আসন (+ কোটা আসন)" },
          subjectConditions: {
            en: "IBA (Institute of Business Administration) requires minimum 10 marks in English MCQ + separate written test; check Department Conditions PDF for exact cutoffs.",
            bn: "আইবিএ (IBA)-তে ভর্তির জন্য এমসিকিউ ইংরেজিতে ন্যূনতম ১০ নম্বর এবং আলাদা লিখিত পরীক্ষায় উত্তীর্ণ হতে হবে; বিস্তারিত বিভাগভিত্তিক শর্ত পিডিএফে দেখুন।"
          },
          syllabus: {
            en: "HSC Board Syllabus for Accounting, Management, ICT, Bangla, English, and Basic Mathematics / General Knowledge.",
            bn: "এইচএসসি বোর্ড সিলেবাস অনুযায়ী হিসাববিজ্ঞান, ব্যবস্থাপনা, আইসিটি, বাংলা, ইংরেজি এবং মৌলিক গণিত ও সাধারণ জ্ঞান।"
          },
          noticeUrl: "https://admstorage.ru.ac.bd/storage/files/u2h3qHRPTL7pvazKJRwKkar3ZiU7J0nF_1794712872.pdf",
          helpline: { en: "RUSAB Unit-B Helpdesk: +8801642525442", bn: "রুসাব বি-ইউনিট হেল্পডেস্ক: +8801642525442" }
        },
        C: {
          title: { en: "Unit C — Faculty of Science, Agriculture, Engineering & Life Sciences", bn: "সি ইউনিট — বিজ্ঞান, কৃষি, প্রকৌশল ও জীববিজ্ঞান অনুষদ" },
          fee: { en: "1,320 BDT (incl. service charge)", bn: "১,৩২০ টাকা (সার্ভিস চার্জসহ)" },
          eligibility: {
            en: "HSC passed in 2025 or 2026 from Science group (or Non-Science quota subjects). SSC & HSC min GPA 3.50 each, Total GPA ≥ 7.50 (including 4th subject).",
            bn: "বিজ্ঞান বিভাগ থেকে ২০২৫ বা ২০২৬ সালে এইচএসসি উত্তীর্ণ। এসএসসি ও এইচএসসিতে ন্যূনতম জিপিএ ৩.৫০ এবং মোট জিপিএ ≥ ৭.৫০ (৪র্থ বিষয়সহ)।"
          },
          examSystem: {
            en: "80 MCQ questions, 100 Marks, Duration: 1 Hour. Compulsory (60 Marks): Physics (25), Chemistry (25), ICT (10). Elective (40 Marks — choose one): Mathematics (40), Biology (40), or Biology + Math combined (40).",
            bn: "৮০টি এমসিকিউ, মোট ১০০ নম্বর, সময়: ১ ঘণ্টা। আবশ্যিক (৬০ নম্বর): পদার্থবিজ্ঞান (২৫), রসায়ন (২৫), আইসিটি (১০)। ঐচ্ছিক (৪০ নম্বর — যেকোনো একটি): গণিত (৪০), জীববিজ্ঞান (৪০), অথবা জীববিজ্ঞান ও গণিত (৪০)।"
          },
          passMark: { en: "40 Marks out of 100", bn: "১০০ নম্বরের মধ্যে ৪০ নম্বর" },
          negativeMarks: { en: "0.25 marks deducted for every wrong answer", bn: "প্রতিটি ভুল উত্তরের জন্য ০.২৫ নম্বর কাটা যাবে" },
          calculator: { en: "Not Allowed in Unit C MCQ Examination", bn: "সি ইউনিট পরীক্ষায় ক্যালকুলেটর ব্যবহার সম্পূর্ণ নিষিদ্ধ" },
          meritFormula: {
            en: "100% based on Admission MCQ Test Score (100 Marks). Tied scores are resolved using Physics + Chemistry + Math/Biology marks and HSC GPA.",
            bn: "সম্পূর্ণ ভর্তি পরীক্ষার এমসিকিউ নম্বরের (১০০ নম্বর) ভিত্তিতে মেধাক্রম নির্ধারিত হয়। নম্বর সমান হলে পদার্থ, রসায়ন ও গণিত/জীববিজ্ঞান নম্বর দেখা হয়।"
          },
          seats: { en: "Approx. 1,536 General Seats (+ Quota seats)", bn: "প্রায় ১,৫৩৬টি সাধারণ আসন (+ কোটা আসন)" },
          subjectConditions: {
            en: "CSE, EEE, ICE & Engineering departments require Mathematics in HSC & MCQ test. Pharmacy, Genetic Engineering & Microbiology require Biology in HSC & Admission MCQ test. Those who answer Math+Biology will be eligible for all subjects.",
            bn: "সিএসই, ইইই, আইসিই ও ইঞ্জিনিয়ারিং বিভাগগুলোর জন্য এইচএসসি ও ভর্তি পরীক্ষায় গণিত থাকতে হবে। ফার্মেসি, জেনেটিক ইঞ্জিনিয়ারিং ও মাইক্রোবায়োলজির জন্য জীববিজ্ঞান আবশ্যক। যারা গণিত+জীববিজ্ঞান অংশ থেকে পরীক্ষায় উত্তর করবে তারা সকল বিষয়ের জন্য যোগ্য।"
          },
          syllabus: {
            en: "NCTB HSC Syllabus for Physics, Chemistry, Higher Mathematics, Biology, and ICT.",
            bn: "এনসিটিবি নির্ধারিত এইচএসসি পাঠ্যসূচি অনুযায়ী পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, জীববিজ্ঞান এবং আইসিটি।"
          },
          noticeUrl: "https://admstorage.ru.ac.bd/storage/files/u2h3qHRPTL7pvazKJRwKkar3ZiU7J0nF_1794712872.pdf",
          helpline: { en: "RUSAB Unit-C Helpdesk: +8801572914073", bn: "রুসাব সি-ইউনিট হেল্পডেস্ক: +8801572914073" }
        }
      },
      hscYears: [2026, 2025],
      rules: {
        science:    { ssc: 3.50, hsc: 3.50, total: 7.50 },
        humanities: { ssc: 3.00, hsc: 3.00, total: 6.50 },
        commerce:   { ssc: 3.00, hsc: 3.00, total: 6.50 }
      },
      pattern: { questions: 80, marks: 100, negative: 0.25, pass: 40 },
      noticeUrl: "https://admstorage.ru.ac.bd/storage/files/u2h3qHRPTL7pvazKJRwKkar3ZiU7J0nF_1794712872.pdf",
      conditionsUrl: "https://admstorage.ru.ac.bd/storage/files/Lu3Ysp3rkZFxOzRhnqrSvx9n1jU6POIH_1795958906.pdf",
      portalUrl: "https://admission.ru.ac.bd/"
    },

    RUET: {
      session: "2026-27",
      profile: {
        summary: {
          en: "Second-oldest public engineering university in Bangladesh (est. 1964 as Rajshahi Engineering College; upgraded to RUET in 2003), located on a 152-acre green residential campus at Kazla, Rajshahi.",
          bn: "বাংলাদেশের দ্বিতীয় প্রাচীনতম সরকারি প্রকৌশল বিশ্ববিদ্যালয় (১৯৬৪ সালে রাজশাহী ইঞ্জিনিয়ারিং কলেজ হিসেবে প্রতিষ্ঠিত এবং ২০০৩ সালে রুয়েট হিসেবে উন্নীত), রাজশাহীর কাজলায় ১৫২ একরের সবুজ আবাসিক ক্যাম্পাসে অবস্থিত।"
        },
        rows: [
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Name (English)", bn: "বিশ্ববিদ্যালয়ের নাম (ইংরেজি)" }, detail: { en: "Rajshahi University of Engineering & Technology", bn: "Rajshahi University of Engineering & Technology" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Name (Bangla)", bn: "বিশ্ববিদ্যালয়ের নাম (বাংলা)" }, detail: { en: "রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়", bn: "রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Acronym & Established", bn: "সংক্ষিপ্ত নাম ও প্রতিষ্ঠা" }, detail: { en: "RUET • Established as University in 2003 (Founded 1964 as Rajshahi Engineering College)", bn: "RUET • বিশ্ববিদ্যালয় হিসেবে প্রতিষ্ঠা: ২০০৩ (১৯৬৪ সালে রাজশাহী ইঞ্জিনিয়ারিং কলেজ হিসেবে যাত্রা শুরু)" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Location & Campus", bn: "অবস্থান ও ক্যাম্পাস" }, detail: { en: "Kazla, Rajshahi District & Division • Urban Green Residential Campus (152 acres along Rajshahi–Dhaka Highway)", bn: "কাজলা, রাজশাহী জেলা ও বিভাগ • শহুরে সবুজ আবাসিক ক্যাম্পাস (রাজশাহী-ঢাকা মহাসড়কের পাশে ১৫২ একর)" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "University Type", bn: "বিশ্ববিদ্যালয়ের ধরন" }, detail: { en: "Public Engineering & Technological Research University", bn: "সরকারি প্রকৌশল ও প্রযুক্তি গবেষণা বিশ্ববিদ্যালয়" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Official Crest / Logo", bn: "অফিসিয়াল লোগো" }, detail: { en: "Official crest featuring a gear, open book, and Liberation War monument in navy blue, golden yellow, and green.", bn: "নেভি ব্লু, সোনালি হলুদ ও সবুজ রঙে গিয়ার, খোলা বই এবং মুক্তিযুদ্ধের স্মৃতিস্তম্ভ খচিত অফিসিয়াল প্রতীক।" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Official Website & Contact", bn: "ওয়েবসাইট ও যোগাযোগ" }, detail: { en: "https://www.ruet.ac.bd • Phone: +880-721-750105 / +880-721-750742 • Email: registrar@ruet.ac.bd", bn: "https://www.ruet.ac.bd • ফোন: +880-721-750105 / +880-721-750742 • ইমেইল: registrar@ruet.ac.bd" } },
          { cat: { en: "Basic Information", bn: "মৌলিক তথ্য" }, field: { en: "Faculties, Departments & Institutes", bn: "অনুষদ, বিভাগ ও ইনস্টিটিউট" }, detail: { en: "4 Faculties, 18 Departments (14 Undergraduate-Offering + 4 Postgraduate/Supporting), and 2 Institutes", bn: "৪টি অনুষদ, ১৮টি বিভাগ (১৪টি স্নাতক ও ৪টি স্নাতকোত্তর/সহায়ক বিভাগ) এবং ২টি ইনস্টিটিউট" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Offered Programs", bn: "কোর্স ও প্রোগ্রামসমূহ" }, detail: { en: "Honours (B.Sc. Engg., BURP, B.Arch), Masters (M.Sc. Engg., M.Engg., MPhil), PhD, Postgraduate Diploma (PGD), Certificate", bn: "স্নাতক (B.Sc. Engg., BURP, B.Arch), স্নাতকোত্তর (M.Sc. Engg., M.Engg., MPhil), পিএইচডি, পিজিডি ও সার্টিফিকেট কোর্স" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Total Seats (UG & PG)", bn: "মোট আসন (স্নাতক ও স্নাতকোত্তর)" }, detail: { en: "Undergraduate: 1,235 across 14 departments (1,230 general + 5 ethnic minority; highest in CE: 180, EEE: 180, ME: 180, CSE: 180) • Postgraduate: ~1,000+", bn: "স্নাতক: ১৪টি বিভাগে ১,২৩৫টি আসন (১,২৩০ সাধারণ + ৫ ক্ষুদ্র নৃগোষ্ঠী; সর্বোচ্চ CE: ১৮০, EEE: ১৮০, ME: ১৮০, CSE: ১৮০) • স্নাতকোত্তর: ~১,০০০+" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Admission Test Type & Medium", bn: "ভর্তি পরীক্ষার ধরন ও মাধ্যম" }, detail: { en: "MCQ / Written + Freehand Drawing (for Architecture) • Medium: Bangla & English • Period: January", bn: "এমসিকিউ / লিখিত + মুক্তহস্ত অঙ্কন (স্থাপত্য বিভাগের জন্য) • মাধ্যম: বাংলা ও ইংরেজি • সময়কাল: জানুয়ারি" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Minimum GPA Requirement", bn: "ন্যূনতম জিপিএ যোগ্যতা" }, detail: { en: "Science: SSC min GPA 4.00 & HSC min GPA 4.50 (with required subject grade points) • Humanities & Commerce: Not Applicable", bn: "বিজ্ঞান: এসএসসিতে ন্যূনতম জিপিএ ৪.০০ এবং এইচএসসিতে ৪.৫০ (নির্দিষ্ট বিষয়ভিত্তিক জিপি-সহ) • মানবিক ও বাণিজ্য: প্রযোজ্য নয়" } },
          { cat: { en: "Programs & Admission", bn: "প্রোগ্রাম ও ভর্তি তথ্য" }, field: { en: "Application Fee", bn: "আবেদন ফি" }, detail: { en: "~1,200 – 1,500 BDT (Group Ka: ~1,250 BDT, Group Kha: ~1,450 BDT)", bn: "~১,২০০ – ১,৫০০ টাকা (ক গ্রুপ: ~১,২৫০ টাকা, খ গ্রুপ: ~১,৪৫০ টাকা)" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Quota System & Ratio", bn: "কোটা ব্যবস্থা ও অনুপাত" }, detail: { en: "Tribal (Ethnic Minority): 5 reserved seats (1 Bandarban + 4 CHT & other districts) • Ratio: ~99.6% Merit (1,230) / ~0.4% Quota (5)", bn: "ক্ষুদ্র নৃগোষ্ঠী কোটা: ৫টি সংরক্ষিত আসন (১টি বান্দরবান + ৪টি পার্বত্য চট্টগ্রাম ও অন্যান্য জেলা) • অনুপাত: ~৯৯.৬% মেধা / ~০.৪% কোটা" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Annual Tuition & First Year Cost", bn: "বার্ষিক টিউশন ও ১ম বর্ষের খরচ" }, detail: { en: "Annual Tuition: ~3,000 – 6,000 BDT (subsidized semester credit system) • Est. 1st Year Total: ~5,500 – 8,500 BDT (admission, registration, lab & hall charges)", bn: "বার্ষিক টিউশন ফি: ~৩,০০০ – ৬,০০০ টাকা • ১ম বর্ষের আনুমানিক মোট খরচ: ~৫,৫০০ – ৮,৫০০ টাকা (ভর্তি, রেজিস্ট্রেশন, ল্যাব ও হল ফি-সহ)" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Monthly Hall & Dining Fee", bn: "মাসিক হল ও ডাইনিং খরচ" }, detail: { en: "Hall Seat & Utility: ~150 – 300 BDT/month • Hall Dining/Meals (separate): ~1,800 – 2,500 BDT/month", bn: "হলের সিট ভাড়া ও ইউটিলিটি: ~১৫০ – ৩০০ টাকা/মাস • ডাইনিং/খাবার খরচ (আলাদা): ~১,৮০০ – ২,৫০০ টাকা/মাস" } },
          { cat: { en: "Quota & Estimated Cost", bn: "কোটা ও আনুমানিক খরচ" }, field: { en: "Scholarship Facilities", bn: "বৃত্তির সুযোগ" }, detail: { en: "Government Technical Stipends (Board/UGC), University Merit & Dean's List Awards, Student Welfare Financial Aid, NST/M.Sc/PhD Research Fellowships", bn: "সরকারি বৃত্তি (বোর্ড/ইউজিসি কারিগরি বৃত্তি), বিশ্ববিদ্যালয় মেধা ও ডিনস লিস্ট পুরস্কার, ছাত্রকল্যাণ তহবিল সহায়তা এবং NST/গবেষণা ফেলোশিপ" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Residential Halls & Seat Probability", bn: "আবাসিক হল ও সিট পাওয়ার সম্ভাবনা" }, detail: { en: "8 Male Halls & 3 Female Halls • High probability of getting a seat (allocated by merit & home district distance; strong priority for female & out-of-Rajshahi students)", bn: "৮টি ছাত্র হল ও ৩টি ছাত্রী হল • সিট পাওয়ার সম্ভাবনা অনেক বেশি (মেধা ও নিজ জেলার দূরত্ব অনুযায়ী বরাদ্দ; ছাত্রী ও রাজশাহীর বাইরের শিক্ষার্থীদের অগ্রাধিকার)" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Library & Digital Access", bn: "লাইব্রেরি ও ডিজিটাল সুবিধা" }, detail: { en: "RUET Central Library (45,000+ engineering books, journals, theses & seminar libraries) + Digital access to IEEE Xplore, SpringerLink, ScienceDirect, ACM & BdREN (library.ruet.ac.bd)", bn: "রুয়েট কেন্দ্রীয় গ্রন্থাগার (৪৫,০০০+ প্রকৌশল বই, জার্নাল, থিসিস ও সেমিনার লাইব্রেরি) + IEEE Xplore, SpringerLink, ScienceDirect, ACM ও BdREN ডিজিটাল অ্যাক্সেস" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "Internet & Medical Center", bn: "ইন্টারনেট ও মেডিকেল সেন্টার" }, detail: { en: "Campus-wide high-speed optical fiber & Wi-Fi via CCC & BdREN • On-campus RUET Medical Center with free healthcare, medicines & 24/7 ambulance referral to RMCH (6 km away)", bn: "ক্যাম্পাসজুড়ে উচ্চগতির অপটিক্যাল ফাইবার ও ওয়াই-ফাই • ক্যাম্পাস মেডিকেল সেন্টারে বিনামূল্যে চিকিৎসা, ওষুধ এবং ২৪/৭ অ্যাম্বুলেন্স সুবিধা" } },
          { cat: { en: "Campus Life & Facilities", bn: "ক্যাম্পাস জীবন ও সুবিধাসমূহ" }, field: { en: "University Transport", bn: "পরিবহন সুবিধা" }, detail: { en: "8+ bus routes covering Rajshahi City within a 15–20 km radius from Kazla (Shaheb Bazar, Railgate, Court Station, Laxmipur, Vodra, Talaimari, Nawdapara, Katakhali)", bn: "৮+ বাস রুট যা কাজলা ক্যাম্পাস থেকে ১৫–২০ কিমি ব্যাসার্ধের মধ্যে সমগ্র রাজশাহী শহর (সাহেব বাজার, রেলগেট, কোর্ট স্টেশন, লক্ষ্মীপুর, ভদ্রা, তালাইমারী, নওদাপাড়া, কাটাখালী) কাভার করে" } },
          { cat: { en: "Rankings", bn: "র‍্যাঙ্কিং" }, field: { en: "National & International Rankings", bn: "জাতীয় ও আন্তর্জাতিক র‍্যাঙ্কিং" }, detail: { en: "QS World 2026: 1401+ • QS Asia 2026: #470 (#121–140 in South Asia) • THE World 2027: 1401–1600 • THE Impact 2024: 601–800 (#3 public engineering & #15 public university by seniority in BD)", bn: "QS World 2026: 1401+ • QS Asia 2026: #470 (দক্ষিণ এশিয়ায় #১২১–১৪০) • THE World 2027: 1401–1600 • THE Impact 2024: 601–800 (বাংলাদেশে ৩য় সরকারি প্রকৌশল বিশ্ববিদ্যালয়)" } }
        ],
        faculties: [
          {
            name: { en: "Faculty of Civil Engineering (4 Departments)", bn: "পুরকৌশল অনুষদ (৪টি বিভাগ)" },
            depts: [
              "Civil Engineering (CE)",
              "Urban and Regional Planning (URP)",
              "Architecture (Arch)",
              "Building Engineering and Construction Management (BECM)"
            ]
          },
          {
            name: { en: "Faculty of Mechanical Engineering (6 Departments)", bn: "যন্ত্রকৌশল অনুষদ (৬টি বিভাগ)" },
            depts: [
              "Mechanical Engineering (ME)",
              "Industrial and Production Engineering (IPE)",
              "Glass and Ceramic Engineering (GCE)",
              "Mechatronics Engineering (MTE)",
              "Materials Science and Engineering (MSE)",
              "Chemical Engineering (ChE)"
            ]
          },
          {
            name: { en: "Faculty of Electrical and Computer Engineering (4 Departments)", bn: "তড়িৎ ও কম্পিউটার কৌশল অনুষদ (৪টি বিভাগ)" },
            depts: [
              "Electrical and Electronic Engineering (EEE)",
              "Computer Science and Engineering (CSE)",
              "Electronic and Telecommunication Engineering (ETE)",
              "Electrical and Computer Engineering (ECE)"
            ]
          },
          {
            name: { en: "Faculty of Applied Science and Humanities (4 Departments — PG & UG Foundation)", bn: "ফলিত বিজ্ঞান ও মানবিক অনুষদ (৪টি বিভাগ — স্নাতকোত্তর ও মৌলিক কোর্স)" },
            depts: ["Mathematics", "Physics", "Chemistry", "Humanities"]
          }
        ],
        institutes: [
          {
            name: { en: "Institute of Information and Communication Technology (IICT)", bn: "ইনস্টিটিউট অব ইনফরমেশন অ্যান্ড কমিউনিকেশন টেকনোলজি (IICT)" },
            desc: { en: "Offers M.Sc. Engg., M.Engg., Postgraduate Diploma (PGD in ICT), PhD, and specialized ICT training.", bn: "M.Sc. Engg., M.Engg., পোস্টগ্র্যাজুয়েট ডিপ্লোমা (PGD in ICT), পিএইচডি এবং বিশেষায়িত আইসিটি প্রশিক্ষণ প্রদান করে।" }
          },
          {
            name: { en: "Institute of Energy and Environmental Studies (IEES)", bn: "ইনস্টিটিউট অব এনার্জি অ্যান্ড এনভায়রনমেন্টাল স্টাডিজ (IEES)" },
            desc: { en: "Dedicated to postgraduate research and academic programs in sustainable energy and environmental studies.", bn: "নবায়নযোগ্য জ্বালানি ও পরিবেশ বিজ্ঞান বিষয়ে স্নাতকোত্তর গবেষণা ও উচ্চশিক্ষা কার্যক্রম পরিচালনা করে।" }
          },
          {
            name: { en: "Research Centers & Academic Cells (DRE, CCC, IQAC & Labs)", bn: "গবেষণা কেন্দ্র ও একাডেমিক সেল (DRE, CCC, IQAC ও ল্যাবসমূহ)" },
            desc: { en: "Directorate of Research & Extension (DRE), Central Computer Center (CCC) & Cisco Networking Academy, Institutional Quality Assurance Cell (IQAC — BAETE/IEB OBE accreditation), and specialized labs in Renewable Energy, VLSI, Robotics & Deep Learning.", bn: "গবেষণা ও সম্প্রসারণ অধিদপ্তর (DRE), সেন্ট্রাল কম্পিউটার সেন্টার (CCC) ও সিসকো নেটওয়ার্কিং একাডেমি, IQAC এবং নবায়নযোগ্য শক্তি, VLSI, রোবোটিক্স ও ডিপ লার্নিং গবেষণাগার।" }
          }
        ],
        highlights: [
          {
            title: { en: "Premier Engineering Hub of North Bengal", bn: "উত্তরবঙ্গের শীর্ষ প্রকৌশল বিদ্যাপীঠ" },
            text: { en: "Established in 1964 as Rajshahi Engineering College, RUET is the second-oldest engineering institution in Bangladesh and a premier hub for engineering, robotics, and architecture education.", bn: "১৯৬৪ সালে রাজশাহী ইঞ্জিনিয়ারিং কলেজ হিসেবে প্রতিষ্ঠিত রুয়েট বাংলাদেশের দ্বিতীয় প্রাচীনতম প্রকৌশল প্রতিষ্ঠান এবং প্রকৌশল, রোবোটিক্স ও স্থাপত্য শিক্ষার অন্যতম কেন্দ্র।" }
          },
          {
            title: { en: "Global Innovation & SDG Recognition", bn: "বৈশ্বিক উদ্ভাবন ও এসডিজি স্বীকৃতি" },
            text: { en: "Ranked in the Top 100 globally in three categories of WURI 2024 (#3 in Industrial Application, #4 in Student Mobility) and #101–200 globally in THE Impact Rankings for Quality Education (SDG-4).", bn: "WURI 2024 র‍্যাঙ্কিংয়ের তিনটি ক্যাটাগরিতে বিশ্বের সেরা ১০০-এর মধ্যে স্থান (#৩ ইন্ডাস্ট্রিয়াল অ্যাপ্লিকেশন, #৪ স্টুডেন্ট মোবিলিটি) এবং THE Impact র‍্যাঙ্কিংয়ে মানসম্মত শিক্ষায় (SDG-4) বিশ্বব্যাপী ১০১–২০০তম।" }
          },
          {
            title: { en: "Pioneering Specialized Disciplines", bn: "বিশেষায়িত প্রকৌশল বিষয়ের পথিকৃৎ" },
            text: { en: "Among the first public universities in Bangladesh to introduce dedicated undergraduate programs in Mechatronics Engineering (MTE), Glass & Ceramic Engineering (GCE), Electrical & Computer Engineering (ECE), and BECM.", bn: "বাংলাদেশের সরকারি বিশ্ববিদ্যালয়গুলোর মধ্যে সর্বপ্রথম মেকাট্রনিক্স (MTE), গ্লাস অ্যান্ড সিরামিক (GCE), ইলেকট্রিক্যাল অ্যান্ড কম্পিউটার ইঞ্জিনিয়ারিং (ECE) এবং BECM বিভাগ চালু করে।" }
          },
          {
            title: { en: "Robotics & Tech Competition Excellence", bn: "রোবোটিক্স ও প্রযুক্তি প্রতিযোগিতায় সাফল্য" },
            text: { en: "Student teams from RUET Robotics Society and IEEE branches regularly win national and international awards in robotics, autonomous vehicles, and programming contests.", bn: "রুয়েট রোবোটিক্স সোসাইটি ও IEEE শাখার শিক্ষার্থীরা নিয়মিত জাতীয় ও আন্তর্জাতিক রোবোটিক্স, অটোনোমাস ভেহিকেল এবং প্রোগ্রামিং প্রতিযোগিতায় পুরস্কার অর্জন করছে।" }
          },
          {
            title: { en: "Scenic Green Campus & 1971 Legacy", bn: "সবুজ ক্যাম্পাস ও মুক্তিযুদ্ধের ঐতিহ্য" },
            text: { en: "Sprawling 152-acre campus adjacent to the University of Rajshahi, featuring the iconic Liberation War monument and a vibrant residential engineering community.", bn: "রাজশাহী বিশ্ববিদ্যালয়ের পাশেই ১৫২ একরের সবুজ ক্যাম্পাস, যেখানে রয়েছে ঐতিহাসিক মুক্তিযুদ্ধের ভাস্কর্য এবং প্রাণবন্ত আবাসিক প্রকৌশল পরিবেশ।" }
          }
        ]
      },
      applyStart: "2026-12-01T10:00:00+06:00",
      applyEnd: "2026-12-15T17:00:00+06:00",
      exams: [
        { unit: "Ka", date: "2027-01-25" },
        { unit: "Kha", date: "2027-01-25" }
      ],
      dates: [
        { unit: "Ka", appStart: "2026-12-01", appEnd: "2026-12-15", examDate: "2027-01-25", resultDate: "TBA", subjectChoiceEnd: "TBA" },
        { unit: "Kha", appStart: "2026-12-01", appEnd: "2026-12-15", examDate: "2027-01-25", resultDate: "TBA", subjectChoiceEnd: "TBA" }
      ],
      units: {
        Ka: {
          title: { en: "Group Ka — Engineering Departments & Urban & Regional Planning (URP)", bn: "ক গ্রুপ — ইঞ্জিনিয়ারিং বিভাগসমূহ এবং নগর ও অঞ্চল পরিকল্পনা (URP)" },
          fee: { en: "1,250 BDT (Online Payment)", bn: "১,২৫০ টাকা (অনলাইন পেমেন্ট)" },
          eligibility: {
            en: "HSC passed in 2026 (Science group). SSC min GPA 4.00 (out of 5.00). HSC: minimum Grade Point 4.00 in Mathematics, Physics & Chemistry individually, min 3.50 in English, and combined total GP ≥ 18.00 across Math, Physics, Chemistry & English.",
            bn: "২০২৬ সালে বিজ্ঞান বিভাগ থেকে এইচএসসি উত্তীর্ণ। এসএসসিতে ন্যূনতম জিপিএ ৪.০০। এইচএসসিতে গণিত, পদার্থবিজ্ঞান ও রসায়নে পৃথকভাবে ন্যূনতম জিপি ৪.০০, ইংরেজিতে ৩.৫০ এবং এই ৪ বিষয়ে মোট জিপি ≥ ১৮.০০ থাকতে হবে।"
          },
          examSystem: {
            en: "Written / MCQ Admission Test: 400 Marks (Duration: 2 Hours 30 Minutes). Mathematics (100), Physics (100), Chemistry (100), Functional English (100). Shortlisted top ~18,000–20,000 candidates sit for the test.",
            bn: "লিখিত / এমসিকিউ ভর্তি পরীক্ষা: মোট ৪০০ নম্বর (সময়: ২ ঘণ্টা ৩০ মিনিট)। গণিত (১০০), পদার্থবিজ্ঞান (১০০), রসায়ন (১০০) এবং ইংরেজি (১০০)। প্রাথমিক বাছাইকৃত প্রায় ১৮,০০০–২০,০০০ শিক্ষার্থী পরীক্ষায় অংশ নেয়।"
          },
          passMark: { en: "40% Marks (Subject to Admission Committee decision)", bn: "৪০% নম্বর (ভর্তি কমিটির সিদ্ধান্ত সাপেক্ষে)" },
          negativeMarks: { en: "No negative marking in written section (0.25 per wrong answer if MCQ format applies)", bn: "লিখিত অংশে নেগেটিভ মার্কিং নেই (এমসিকিউ হলে প্রতি ভুলে ০.২৫ কাটা)" },
          calculator: { en: "Non-programmable Scientific Calculator Allowed (Approved model list published with admit card)", bn: "নন-প্রোগ্রামেবল সায়েন্টিফিক ক্যালকুলেটর অনুমোদিত (অনুমোদিত মডেলের তালিকা প্রবেশপত্রের সাথে প্রকাশিত হয়)" },
          meritFormula: {
            en: "100% based on Admission Test Score (400 Marks). Tied scores are resolved using Mathematics, Physics, Chemistry, and English marks respectively.",
            bn: "সম্পূর্ণ ভর্তি পরীক্ষার নম্বরের (৪০০ নম্বর) ভিত্তিতে মেধাক্রম নির্ধারিত হয়। নম্বর সমান হলে যথাক্রমে গণিত, পদার্থবিজ্ঞান, রসায়ন ও ইংরেজি নম্বর দেখা হয়।"
          },
          seats: { en: "1,200 General Seats across 13 Engineering & URP Departments (+ Quota seats)", bn: "১৩টি ইঞ্জিনিয়ারিং ও ইউআরপি বিভাগে ১,২০০টি সাধারণ আসন (+ কোটা আসন)" },
          subjectConditions: {
            en: "Includes EEE, CSE, Mechanical, Civil, ETE, Industrial & Production, Mechatronics, Glass & Ceramic, Chemical, Materials Science, Building Engineering, and URP.",
            bn: "ইইই, সিএসই, মেকানিক্যাল, সিভিল, ইটিই, আইপিই, মেকাট্রনিক্স, গ্লাস অ্যান্ড সিরামিক, কেমিক্যাল, ম্যাটেরিয়ালস সায়েন্স, বিল্ডিং ইঞ্জিনিয়ারিং এবং ইউআরপি বিভাগ অন্তর্ভুক্ত।"
          },
          syllabus: {
            en: "NCTB HSC Syllabus for Higher Mathematics (1st & 2nd), Physics (1st & 2nd), Chemistry (1st & 2nd), and Functional English.",
            bn: "এনসিটিবি নির্ধারিত এইচএসসি পাঠ্যসূচি অনুযায়ী উচ্চতর গণিত (১ম ও ২য়), পদার্থবিজ্ঞান (১ম ও ২য়), রসায়ন (১ম ও ২য়) এবং ইংরেজি।"
          },
          noticeUrl: "https://admission.ruet.ac.bd/",
          helpline: { en: "RUSAB RUET Helpdesk: +8801613227718", bn: "রুসাব রুয়েট হেল্পডেস্ক: +8801613227718" }
        },
        Kha: {
          title: { en: "Group Kha — Engineering, URP + Department of Architecture", bn: "খ গ্রুপ — ইঞ্জিনিয়ারিং, ইউআরপি এবং স্থাপত্য (Architecture) বিভাগ" },
          fee: { en: "1,450 BDT (Online Payment — includes Freehand Drawing test fee)", bn: "১,৪৫০ টাকা (অনলাইন পেমেন্ট — মুক্তহস্ত অঙ্কন পরীক্ষার ফিসহ)" },
          eligibility: {
            en: "Same HSC/SSC GPA and subject grade point criteria as Group Ka (Science group 2026, min GP 4.00 in Math, Physics, Chemistry; 3.50 in English; Total GP ≥ 18.00).",
            bn: "ক গ্রুপের অনুরূপ যোগ্যতা (২০২৬ বিজ্ঞান বিভাগ, গণিত, পদার্থ ও রসায়নে ন্যূনতম জিপি ৪.০০, ইংরেজিতে ৩.৫০ এবং ৪ বিষয়ে মোট জিপি ≥ ১৮.০০)।"
          },
          examSystem: {
            en: "Total 600 Marks: Group Ka Written/MCQ Test (400 Marks, 2h 30m) + Freehand Drawing & Architectural Aptitude Test (200 Marks, 1 Hour).",
            bn: "মোট ৬০০ নম্বর: ক গ্রুপের লিখিত/এমসিকিউ পরীক্ষা (৪০০ নম্বর, ২ ঘণ্টা ৩০ মিনিট) + মুক্তহস্ত অঙ্কন ও স্থাপত্য বিষয়ক পরীক্ষা (২০০ নম্বর, ১ ঘণ্টা)।"
          },
          passMark: { en: "40% Marks overall + minimum qualifying score in Freehand Drawing", bn: "সামগ্রিক ৪০% নম্বর + মুক্তহস্ত অঙ্কন পরীক্ষায় ন্যূনতম পাস নম্বর" },
          negativeMarks: { en: "No negative marking in written/drawing sections", bn: "লিখিত ও অঙ্কন অংশে নেগেটিভ মার্কিং নেই" },
          calculator: { en: "Non-programmable Scientific Calculator Allowed (Drawing tools required for Architecture session)", bn: "নন-প্রোগ্রামেবল সায়েন্টিফিক ক্যালকুলেটর অনুমোদিত (স্থাপত্য পরীক্ষার জন্য অঙ্কন সরঞ্জাম আনতে হবে)" },
          meritFormula: {
            en: "Architecture merit list is prepared from total 600 Marks (400 + 200 Drawing). Engineering/URP merit list uses the 400-mark score.",
            bn: "স্থাপত্য বিভাগের মেধাতালিকা মোট ৬০০ নম্বরের (৪০০ + ২০০ অঙ্কন) ভিত্তিতে এবং ইঞ্জিনিয়ারিং/ইউআরপি মেধাতালিকা ৪০০ নম্বরের ভিত্তিতে তৈরি হয়।"
          },
          seats: { en: "30 General Seats in Architecture (+ 1,200 seats in Group Ka departments)", bn: "স্থাপত্য বিভাগে ৩০টি সাধারণ আসন (+ ক গ্রুপের ১,২০০টি আসন)" },
          subjectConditions: {
            en: "Candidates must attend both the morning Engineering session and afternoon Freehand Drawing session to be considered for Architecture.",
            bn: "স্থাপত্য বিভাগে ভর্তির জন্য সকালে ইঞ্জিনিয়ারিং পরীক্ষা এবং বিকালে মুক্তহস্ত অঙ্কন—উভয় পরীক্ষায় অংশগ্রহণ বাধ্যতামূলক।"
          },
          syllabus: {
            en: "HSC Physics, Chemistry, Higher Math, English + Freehand Drawing, Perspective, Light & Shade, and Creative Design.",
            bn: "এইচএসসি পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত, ইংরেজি + মুক্তহস্ত অঙ্কন, পরিপ্রেক্ষিত, আলো-ছায়া ও সৃজনশীল নকশা।"
          },
          noticeUrl: "https://admission.ruet.ac.bd/",
          helpline: { en: "RUSAB RUET Helpdesk: +8801613227718", bn: "রুসাব রুয়েট হেল্পডেস্ক: +8801613227718" }
        }
      },
      hscYears: [2026],
      rules: {
        science:    { ssc: 4.00, hsc: 4.00, total: 8.50 },
        humanities: { ssc: 5.01, hsc: 5.01, total: 10.01 },
        commerce:   { ssc: 5.01, hsc: 5.01, total: 10.01 }
      },
      pattern: { questions: 400, marks: 400, negative: 0, pass: 160 },
      noticeUrl: "https://admission.ruet.ac.bd/",
      conditionsUrl: "https://admission.ruet.ac.bd/",
      portalUrl: "https://admission.ruet.ac.bd/"
    }
  }
};
