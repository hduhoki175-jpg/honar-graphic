/* =========================================================
   honar.graphic — story portfolio
   ---------------------------------------------------------
   ✏️  EDIT YOUR VIDEOS HERE
   video: the video file, e.g. 'videos/4mbsoft.mp4'
   link:  the Instagram reel it opens (after the visitor says yes)
   brand: the company name shown in the question
   ========================================================= */
const BEST_WORK = [
  { video: 'videos/web/jwan.mp4?v=1797068763', link: 'https://www.instagram.com/reel/Dfz3rIwxpj_/', brand: 'Ms. Jwan', title: { ku: 'م. جوان', en: 'Ms. Jwan', ar: 'م. جوان' } },
  { video: 'videos/web/ehsan.mp4?v=1797068763', link: 'https://www.instagram.com/reel/DeClSBmM2Af/', brand: 'Mr. Ehsan', title: { ku: 'م. ئیحسان', en: 'Mr. Ehsan', ar: 'م. إحسان' } },
  { video: 'videos/web/bekas.mp4?v=1797068763', link: 'https://www.instagram.com/reel/DgVUWXItkp8/', brand: 'Mr. Bekas', title: { ku: 'م. بێکەس', en: 'Mr. Bekas', ar: 'م. بيكس' } },
  { video: 'videos/web/amed.mp4?v=1797068763', link: 'https://www.instagram.com/reel/Dgfnd0BzE_v/', brand: 'Mr. Amed', title: { ku: 'م. ئامەد', en: 'Mr. Amed', ar: 'م. آمد' } },
  // link comes tomorrow — until then a tap does nothing, press & hold still plays
  { video: 'videos/web/rebar.mp4?v=1797068763', link: 'https://www.instagram.com/reel/Dgxo_rrvpNd/', brand: 'Mr. Rebar', title: { ku: 'م. ڕێبەر', en: 'Mr. Rebar', ar: 'م. ريبر' } },
];
const IG_REELS = 'https://www.instagram.com/honar.designer/reels/';
const BRAND_REELS = [
  // same 5 best videos first, then 5 more brand videos
  ...BEST_WORK.map((w, i) => ({ video: w.video, link: w.link, brand: w.brand, type: 'edit' })),
  // 5 more brand videos
  { video: 'videos/web/amed2.mp4?v=1797068763', link: 'https://www.instagram.com/reel/DgLCWAkNfRP/', brand: 'Mr. Amed', type: 'edit' },
  { video: 'videos/web/ehsan2.mp4?v=1797068763', link: 'https://www.instagram.com/reel/DcWcboquZRZ/', brand: 'Mr. Ehsan', type: 'edit' },
  { video: 'videos/web/amed3.mp4?v=1797068763', link: 'https://www.instagram.com/reel/Dgp6VZpM_tP/', brand: 'Mr. Amed', type: 'edit' },
  { video: 'videos/web/jwan2.mp4?v=1797068763', link: 'https://www.instagram.com/reel/De7MqFssdzU/', brand: 'Ms. Jwan', type: 'edit' },
  { video: 'videos/web/ehsan3.mp4?v=1797068763', link: 'https://www.instagram.com/reel/Df7kWLWvhLl/', brand: 'Mr. Ehsan', type: 'edit' },
];

/* ---------------- translations ---------------- */
const T = {
  ku: {
    tag: 'دیزاینەر و ڤیدیۆ ئیدیتۆر', name: 'هونەر نزار حسن', ig: 'ئینستاگرام', tt: 'تیکتۆک', wa: 'واتس ئاپ', tg: 'تێلیگرام',
    next: 'بۆ پێشڤە', restart: 'دووبارە ژ دەستپێکێ', music: 'مۆزیکا گیتارێ',
    who: 'ئەز کیمە؟', hello: 'سلاڤ، ئەز<br>هونەر نزار حسن',
    bio: 'دیزاینەرێ گرافیکی، مۆنتاژکەر و ڤیدیۆگرافەرم. ناڤەرۆکێن سۆشیالێ دنڤیسم و دیجیتال مارکێتینگێ بۆ براندان دکەم، دا بگەهنە خەڵکی و سۆشیالا وان زیندی ببیت.',
    years: 'ساڵێن ئەزموونێ', worked: 'کارکرن دگەل براند و جهان', whatIDo: 'چ کار دکەم',
    s1: 'دیزاینا پۆستەران', s2: 'لۆگۆ و براندینگ', s3: 'مۆنتاژا ریلسان', s4: 'مۆشن گرافیک', s5: 'بڕێڤەبرنا سۆشیالێ', s6: 'ڤیدیۆگرافی', s7: 'نڤیسینا ناڤەرۆکێن سۆشیالێ', s8: 'دیجیتال مارکێتینگ', musicLbl: 'مۆزیک',
    ongoing: 'کارێن بەردەوام', freelance: 'فرێلانس',
    toolsLbl: 'ئامرازێن من', toolsTitle: 'ئەو بەرنامێن<br>ئەز کار پێ دکەم',
    c_ps: 'دیزاین', c_ai: 'لۆگۆ و ڤێکتەر', c_pr: 'مۆنتاژ', c_ae: 'مۆشن گرافیک', c_dr: 'ڕەنگ و مۆنتاژ', c_vn: 'مۆنتاژ ب مۆبایلێ', c_cc: 'ریلس و تیکتۆک', c_pa: 'دیزاین ب مۆبایلێ', c_wd: 'نڤیسین و ڕاپۆرت', c_xl: 'خشتە و داتا',
    toolsNote: 'ژ کۆمپیوتەرێ هەتا مۆبایلێ — ئەز دشێم ل هەر جهەکی کاری ب کوالێتیەکا بلند بکەم.',
    bestLbl: 'کارێن هەلبژارتی', bestTitle: '5 نموونە ژ<br>باشترین کارێن من', bestHint: 'کلیک بکە دا ڤەببیت',
    drag: 'بکێشە بۆ چەپێ و ڕاستێ', live: 'لایڤ', soon: 'ڤیدیۆ دێ ئێت', askT: 'بچییە ناڤ ئینستاگرامێ؟', askB: 'ئەرێ تە دڤێت ڤی ڤیدیۆیی ل ناڤ ئینستاگراما <b>{b}</b> ببینی؟', askP: 'ئەرێ تە دڤێت ڤی ڤیدیۆیی ل ناڤ ئینستاگرامێ ببینی؟', yes: 'بەلێ، ڤەکە', no: 'نە، ل ڤێرێ', holdHint: 'دەستێ خۆ ل سەر ڤیدیۆیێ بهێلە دا کار بکەت',
    reelsLbl: 'پۆرتفۆلیۆ', reelsTitle: 'کارێن من بۆ براندان', reelsHint: 'کلیک ← ریلس ل ئینستاگرامێ',
    design: 'دیزاین', edit: 'مۆنتاژ',
    learnLbl: 'فێربوون · VIP', coursesTitle: 'کۆرسێن VIP', coursesSub: 'دیزاین و مۆنتاژ · یەک بۆ یەک · هەر کۆرسەک بۆ ماوێ هەیڤەکێ · ژ سەرەتاییێ هەتا پرۆفیشنال',
    psCourse: 'کۆرسێ Photoshop', prCourse: 'کۆرسێ Premiere Pro', design1m: 'دیزاین · بۆ ماوێ هەیڤەکێ', edit1m: 'مۆنتاژ · بۆ ماوێ هەیڤەکێ',
    beg: 'سەرەتایی', mid: 'ناڤنجی', pro: 'پرۆفیشنال', book: 'جهێ خۆ بگرە',
    vipWhat: 'VIP چەوایە؟', v1: 'وانێن ئۆنلاین', v2: 'وانێن ڕیکۆرد کری', v3: 'پشتگیری ل واتس ئاپی', v4: 'کارکرن ل سەر پرۆژێن ڕاستەقینە', vipPlus: 'ژبلی بابەتێن مە، ئەڤە ژی تێدا هەنە:', x1: 'چەوانیا بکارئینانا AI', x2: 'چەوا سێرچێن خۆ باش بکەی', x3: 'وێبسایتێن هاریکار', x4: 'فۆلدەرێن هاریکار بۆ کارێ مە، دیاری',
    bizLbl: 'بۆ کۆمپانی و براندان', bizTitle: 'بلا براندێ تە<br>ل سۆشیالێ <span>دیار ببیت</span>',
    bizText: 'ئەز دشێم مارکێتینگا تە بکەم و سۆشیال میدیایا تە ژ دەستپێکێ هەتا دوماهیێ ب ڕێڤە ببەم.',
    b1: 'بڕێڤەبرنا سۆشیال میدیایێ', b2: 'ریلس و ناڤەرۆک', b3: 'دیزاینا ڕێکلامان', b4: 'پلانا مارکێتینگێ', waBtn: 'نامەکێ ل سەر واتس ئاپی بنێرە', waHint: 'کلیک ل سەر کارەکی بکە، نامە ب خۆ ئامادە دبیت', waHi: 'سلاڤ هونەر، من دڤێت دەربارەی «{s}» بۆ براندێ خۆ پتر بزانم.', waGen: 'سلاڤ هونەر، من دڤێت دەربارەی کارکرنا د گەل تە پتر بزانم.',
  },
  en: {
    tag: 'Graphic Designer & Video Editor', name: 'Honar Nizar Hassan', ig: 'Instagram', tt: 'TikTok', wa: 'WhatsApp', tg: 'Telegram',
    next: 'Next', restart: 'Start again', music: 'Guitar music',
    who: 'Who am I?', hello: "Hi, I'm<br>Honar Nizar Hassan",
    bio: 'I’m a graphic designer, video editor and videographer. I also write social media content and run digital marketing, helping brands reach people and bring their social media to life.',
    years: 'Years of experience', worked: 'Brands & places worked with', whatIDo: 'What I do',
    s1: 'Poster design', s2: 'Logo & branding', s3: 'Reels editing', s4: 'Motion graphics', s5: 'Social media management', s6: 'Videography', s7: 'Social media copywriting', s8: 'Digital marketing', musicLbl: 'Music',
    ongoing: 'Ongoing work', freelance: 'Freelance',
    toolsLbl: 'My tools', toolsTitle: 'The software<br>I work with',
    c_ps: 'Design', c_ai: 'Logos & vector', c_pr: 'Editing', c_ae: 'Motion graphics', c_dr: 'Color & editing', c_vn: 'Mobile editing', c_cc: 'Reels & TikTok', c_pa: 'Mobile design', c_wd: 'Documents & reports', c_xl: 'Sheets & data',
    toolsNote: 'From desktop to phone — I can deliver high-quality work anywhere.',
    bestLbl: 'Selected work', bestTitle: '5 samples of<br>my best work', bestHint: 'Tap to open',
    drag: 'Drag left and right', live: 'LIVE', soon: 'Video coming soon', askT: 'Open on Instagram?', askB: 'Do you want to watch this video on <b>{b}</b>’s Instagram?', askP: 'Do you want to watch this video on Instagram?', yes: 'Yes, open it', no: 'No, stay here', holdHint: 'Press and hold the video to play it',
    reelsLbl: 'Portfolio', reelsTitle: 'My work for brands', reelsHint: 'Tap → Instagram reel',
    design: 'Design', edit: 'Editing',
    learnLbl: 'Learn · VIP', coursesTitle: 'VIP courses', coursesSub: 'Design & editing · one-to-one · 1 month each · beginner to professional',
    psCourse: 'Photoshop course', prCourse: 'Premiere Pro course', design1m: 'Design · 1 month', edit1m: 'Editing · 1 month',
    beg: 'Beginner', mid: 'Intermediate', pro: 'Professional', book: 'Book your seat',
    vipWhat: 'What is VIP like?', v1: 'Online lessons', v2: 'Recorded lessons', v3: 'WhatsApp support', v4: 'Work on real projects', vipPlus: 'Besides our lessons, you also get:', x1: 'How to use AI', x2: 'How to search better', x3: 'Helpful websites', x4: 'Helper folders for our work, as a gift',
    bizLbl: 'For companies & brands', bizTitle: 'Let your brand<br><span>stand out</span> on social',
    bizText: 'I can run your marketing and manage your social media from start to finish.',
    b1: 'Social media management', b2: 'Reels & content', b3: 'Ad design', b4: 'Marketing plan', waBtn: 'Send a WhatsApp message', waHint: 'Tap a service — the message is written for you', waHi: 'Hi Honar, I’d like to know more about “{s}” for my brand.', waGen: 'Hi Honar, I’d like to know more about working with you.',
  },
  ar: {
    tag: 'مصمم جرافيك ومونتير', name: 'هونر نزار حسن', ig: 'إنستغرام', tt: 'تيك توك', wa: 'واتساب', tg: 'تيليجرام',
    next: 'التالي', restart: 'من البداية', music: 'موسيقى الغيتار',
    who: 'من أنا؟', hello: 'مرحباً، أنا<br>هونر نزار حسن',
    bio: 'مصمم جرافيك ومونتير ومصوّر فيديو. أكتب محتوى السوشيال ميديا وأعمل في التسويق الرقمي، لأوصل العلامات التجارية إلى الناس وأجعل حساباتها نابضة بالحياة.',
    years: 'سنوات من الخبرة', worked: 'تعاملت مع علامات وأماكن', whatIDo: 'ماذا أقدّم',
    s1: 'تصميم البوسترات', s2: 'الشعارات والهوية', s3: 'مونتاج الريلز', s4: 'موشن جرافيك', s5: 'إدارة السوشيال ميديا', s6: 'تصوير الفيديو', s7: 'كتابة محتوى السوشيال', s8: 'التسويق الرقمي', musicLbl: 'موسيقى',
    ongoing: 'أعمال مستمرة', freelance: 'عمل حر',
    toolsLbl: 'أدواتي', toolsTitle: 'البرامج التي<br>أعمل عليها',
    c_ps: 'تصميم', c_ai: 'شعارات وفيكتور', c_pr: 'مونتاج', c_ae: 'موشن جرافيك', c_dr: 'تلوين ومونتاج', c_vn: 'مونتاج بالموبايل', c_cc: 'ريلز وتيك توك', c_pa: 'تصميم بالموبايل', c_wd: 'مستندات وتقارير', c_xl: 'جداول وبيانات',
    toolsNote: 'من الكمبيوتر إلى الموبايل — أقدّم عملاً بجودة عالية في أي مكان.',
    bestLbl: 'أعمال مختارة', bestTitle: '5 نماذج من<br>أفضل أعمالي', bestHint: 'اضغط للفتح',
    drag: 'اسحب يميناً ويساراً', live: 'مباشر', soon: 'الفيديو قريباً', askT: 'فتح في إنستغرام؟', askB: 'هل تريد مشاهدة هذا الفيديو على إنستغرام <b>{b}</b>؟', askP: 'هل تريد مشاهدة هذا الفيديو على إنستغرام؟', yes: 'نعم، افتحه', no: 'لا، هنا', holdHint: 'اضغط مطولاً على الفيديو لتشغيله',
    reelsLbl: 'معرض الأعمال', reelsTitle: 'أعمالي للعلامات التجارية', reelsHint: 'اضغط ← ريلز إنستغرام',
    design: 'تصميم', edit: 'مونتاج',
    learnLbl: 'تعلّم · VIP', coursesTitle: 'كورسات VIP', coursesSub: 'تصميم ومونتاج · فردي · كل كورس شهر واحد · من المبتدئ إلى المحترف',
    psCourse: 'كورس Photoshop', prCourse: 'كورس Premiere Pro', design1m: 'تصميم · شهر', edit1m: 'مونتاج · شهر',
    beg: 'مبتدئ', mid: 'متوسط', pro: 'محترف', book: 'احجز مقعدك',
    vipWhat: 'كيف هو VIP؟', v1: 'دروس أونلاين', v2: 'دروس مسجّلة', v3: 'دعم عبر واتساب', v4: 'العمل على مشاريع حقيقية', vipPlus: 'إلى جانب دروسنا، ستحصل أيضاً على:', x1: 'كيفية استخدام الذكاء الاصطناعي', x2: 'كيف تحسّن بحثك', x3: 'مواقع مساعدة', x4: 'مجلدات مساعدة لعملنا، هدية',
    bizLbl: 'للشركات والعلامات التجارية', bizTitle: 'اجعل علامتك<br><span>تتألق</span> على السوشيال',
    bizText: 'أستطيع إدارة التسويق وحسابات التواصل الاجتماعي لعلامتك من البداية حتى النهاية.',
    b1: 'إدارة السوشيال ميديا', b2: 'ريلز ومحتوى', b3: 'تصميم الإعلانات', b4: 'خطة تسويقية', waBtn: 'أرسل رسالة واتساب', waHint: 'اضغط على خدمة وستُكتب الرسالة تلقائياً', waHi: 'مرحباً هونر، أود معرفة المزيد عن «{s}» لعلامتي التجارية.', waGen: 'مرحباً هونر، أود معرفة المزيد عن العمل معك.',
  },
};

/* ---------------- story engine ---------------- */
const app = document.getElementById('app');
const slides = [...document.querySelectorAll('.slide')];
const barsEl = document.getElementById('bars');
const bgl = document.getElementById('bgl');
const countEl = document.getElementById('count');
const nextBtn = document.getElementById('next');
const DEFAULT_DUR = 10000; // 10 seconds per screen
let cur = 0, elapsed = 0, held = false, askOpen = false, last = performance.now();
let lang = localStorage.getItem('hg-lang') || 'ku';

slides.forEach(() => { const b = document.createElement('div'); b.className = 'bar'; b.appendChild(document.createElement('i')); barsEl.appendChild(b); });
const fills = [...barsEl.querySelectorAll('i')];

function show(i) {
  cur = (i + slides.length) % slides.length; elapsed = 0;
  slides.forEach((s, k) => s.classList.toggle('active', k === cur));
  const s = slides[cur];
  reelVids();
  const root = document.documentElement.style;
  root.setProperty('--a', s.dataset.a); root.setProperty('--t', s.dataset.t); root.setProperty('--on', s.dataset.on);
  bgl.style.opacity = 0; setTimeout(() => { bgl.src = s.dataset.logo; bgl.style.opacity = ''; }, 250);
  countEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  fills.forEach((f, k) => { f.style.width = k < cur ? '100%' : '0'; });
  s.scrollTop = 0;
  if (window.hgSeen) hgSeen(cur);
  moveGlow();
  nextBtn.querySelector('span').textContent = T[lang][cur === slides.length - 1 ? 'restart' : 'next'];
}
const go = (d) => show(cur + d);
/* background light slowly wanders to a new place */
const glowEl = document.querySelector('.glow');
function moveGlow() {
  if (!glowEl) return;
  glowEl.style.setProperty('--gx', (12 + Math.random() * 76).toFixed(1) + '%');
  glowEl.style.setProperty('--gy', (10 + Math.random() * 70).toFixed(1) + '%');
}
setInterval(moveGlow, 7000);

function tick(now) {
  const dt = now - last; last = now;
  if (!held && !askOpen && !document.hidden) {
    elapsed += dt;
    const dur = +(slides[cur].dataset.dur || DEFAULT_DUR);
    fills[cur].style.width = Math.min(100, (elapsed / dur) * 100) + '%';
    if (elapsed >= dur) go(1);
  }
  requestAnimationFrame(tick);
}

/* tap left/right to navigate, hold to pause */
let downX = 0, downY = 0, downT = 0, onInteractive = false, askWasOpen = false;
app.addEventListener('pointerdown', (e) => {
  askWasOpen = !document.getElementById('ask').hidden;
  onInteractive = askWasOpen || !!e.target.closest('a,button,.trk');
  downX = e.clientX; downY = e.clientY; downT = Date.now();
  held = true;
});
app.addEventListener('pointerup', (e) => {
  held = false;
  if (onInteractive) return;
  const dx = e.clientX - downX, dy = e.clientY - downY, quick = Date.now() - downT < 350;
  const rtl = document.documentElement.dir === 'rtl';
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { go((dx > 0) === rtl ? 1 : -1); return; }
  if (!quick || Math.abs(dy) > 10) return;
  const r = app.getBoundingClientRect(), leftHalf = e.clientX - r.left < r.width / 2;
  go(leftHalf === rtl ? 1 : -1);
});
app.addEventListener('pointercancel', () => { held = false; });
nextBtn.addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  const rtl = document.documentElement.dir === 'rtl';
  if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
  if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
});

/* ---------------- language ---------------- */
const WA = 'https://wa.me/9647518571775?text=';
function setWa() {
  document.querySelectorAll('[data-wa]').forEach((a) => {
    const k = a.dataset.wa, msg = k === 'general' ? T[lang].waGen : T[lang].waHi.replace('{s}', T[lang][k]);
    a.href = WA + encodeURIComponent(msg);
  });
}
function setLang(l) {
  lang = T[l] ? l : 'ku'; localStorage.setItem('hg-lang', lang);
  const h = document.documentElement;
  h.lang = lang === 'ku' ? 'ckb' : lang; h.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = T[lang][el.dataset.i] ?? ''; });
  document.querySelectorAll('[data-ih]').forEach((el) => { el.innerHTML = T[lang][el.dataset.ih] ?? ''; });
  document.querySelectorAll('[data-ia]').forEach((el) => el.setAttribute('aria-label', T[lang][el.dataset.ia]));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderCards(); setWa(); if (typeof reelVids === 'function' && slides) reelVids();
  nextBtn.querySelector('span').textContent = T[lang][cur === slides.length - 1 ? 'restart' : 'next'];
}
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------------- video cards ---------------- */
const PLAY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
function media(v, logoSrc) {
  return v.video
    ? `<video src="${v.video}#t=0.1" muted loop playsinline preload="metadata" disablepictureinpicture></video>`
    : `<div class="ph"><img src="${logoSrc}" alt=""><span>${T[lang].soon}</span></div>`;
}
function renderCards() {
  const best = document.getElementById('bestTrack');
  const copies = app.classList.contains('wide') ? 3 : 2;
  const loop = (el, html) => {
    el.dataset.copies = copies;
    el.innerHTML = html + Array(copies - 1).fill(html.replace(/class="wcard /g, 'aria-hidden="true" class="wcard clone ').replace(/tabindex="0"/g, 'tabindex="-1"')).join('');
  };
  loop(best, BEST_WORK.map((w, i) => ({ w, i })).reverse().map(({ w, i }) => `
    <div class="wcard big" role="button" tabindex="0" data-href="${w.link || ''}" data-brand="${w.brand || ''}" aria-label="${w.title[lang]}">
      ${media(w, 'assets/logo-blue.png')}
      ${i === 0 ? `<span class="live gl" dir="auto"><i></i>${T[lang].live}</span>` : ''}
      <span class="cap gld" dir="${document.documentElement.dir}"><b>${w.title[lang]}</b><span class="play" style="color:var(--on)">${PLAY}</span></span>
    </div>`).join(''));
  const reel = (r, i) => `
    <div class="wcard reel" role="button" tabindex="0" data-href="${r.link || ''}" data-brand="${r.brand || ''}" aria-label="Reel ${i + 1}">
      ${media(r, 'assets/logo-darkred.png')}
      <span class="rtag gl">${T[lang][r.type]}</span>
      <span class="play" style="color:var(--on)">${PLAY}</span>
    </div>`;
  // laptop: all reels in one row; phone: two rows
  const half = app.classList.contains('wide') ? BRAND_REELS.length : Math.ceil(BRAND_REELS.length / 2);
  loop(document.getElementById('reelsA'), BRAND_REELS.slice(0, half).map(reel).reverse().join(''));
  loop(document.getElementById('reelsB'), BRAND_REELS.slice(half).map((r, i) => reel(r, i + half)).join(''));
  document.querySelectorAll('.trk video').forEach((v) => vidIO && vidIO.observe(v));
}

/* brand-reels screen: every video plays silently while that screen is open */
var vidIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { es.forEach((e) => { e.target._vis = e.isIntersecting; }); reelVids(); }, { rootMargin: '0px 60px' }) : null;
if (vidIO) document.querySelectorAll('.trk video').forEach((v) => vidIO.observe(v));
function reelVids() {
  document.querySelectorAll('.trk video').forEach((v) => {
    const on = slides[cur] && slides[cur].contains(v);
    if (on && (v._vis || !vidIO)) { v.muted = true; v.preload = 'auto'; if (v.paused && v !== holdVid) v.play().catch(() => {}); }
    else if (v !== holdVid) v.pause();
  });
}

/* auto-moving sliders the visitor can also drag */
function autoScroll(el, dir) {
  let pos = null, hold = false, wait = false, t;
  const pause = () => { hold = true; clearTimeout(t); };
  const resume = () => { clearTimeout(t); t = setTimeout(() => { pos = el.scrollLeft; hold = false; }, 1500); };
  el.addEventListener('pointerenter', pause); el.addEventListener('pointerleave', resume);
  el.addEventListener('touchstart', pause, { passive: true }); el.addEventListener('touchend', resume);
  el.addEventListener('wheel', () => { pause(); resume(); }, { passive: true });
  /* keep waiting while the finger's momentum is still moving the row, so the auto-move never fights it */
  el.addEventListener('scroll', () => { if (hold && !dragging) resume(); }, { passive: true });
  /* mouse drag on desktop */
  let dragging = false, sx = 0, sl = 0, moved = false;
  el.addEventListener('mousedown', (e) => { dragging = true; moved = false; sx = e.clientX; sl = el.scrollLeft; pause(); });
  window.addEventListener('mousemove', (e) => { if (!dragging) return; const d = e.clientX - sx; if (Math.abs(d) > 4) moved = true; el.scrollLeft = sl - d; });
  window.addEventListener('mouseup', () => { if (dragging) { dragging = false; resume(); } });
  el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  (function step() {
    const slide = el.closest('.slide');
    if (slide.classList.contains('active') && !hold && !wait) {
      const max = el.scrollWidth - el.clientWidth, cards = el.children, n = cards.length / (+el.dataset.copies || 1);
      const P = n >= 1 && cards[n] ? cards[n].offsetLeft - cards[0].offsetLeft : 0; // width of one full set
      if (max > 0 && P > 0) {
        if (pos == null) pos = dir < 0 ? max : 0;
        pos += dir * 0.5;
        if (pos <= 0) pos += P; else if (pos >= max) pos -= P;
        el.scrollLeft = pos;
      }
    }
    requestAnimationFrame(step);
  })();
}

/* ---------------- guitar music (synthesised, original) ---------------- */
const gtr = document.getElementById('gtr');
let ac, master, bus, timer, nextT = 0, bar = 0, stepN = 0, playing = false;
const cache = {};
const PROG = [[45,57,60,64],[50,57,62,65],[43,55,59,62],[48,55,60,64],[41,57,60,65],[50,57,62,65],[40,56,59,64],[45,57,60,64]];
const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
function pluck(m) {
  if (cache[m]) return cache[m];
  const sr = ac.sampleRate, len = Math.floor(sr * 3), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
  const N = Math.max(2, Math.round(sr / mf(m))), ring = new Float32Array(N);
  let prev = 0;
  for (let i = 0; i < N; i++) { prev = prev * 0.6 + (Math.random() * 2 - 1) * 0.4; ring[i] = prev; }
  const decay = m < 50 ? 0.997 : 0.998; let idx = 0;
  for (let i = 0; i < len; i++) { const nx = (idx + 1) % N, v = ring[idx]; d[i] = v; ring[idx] = decay * 0.5 * (v + ring[nx]); idx = nx; }
  return (cache[m] = buf);
}
function note(m, t, v) {
  const s = ac.createBufferSource(), g = ac.createGain();
  s.buffer = pluck(m); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + 2.2, 0.3);
  s.connect(g); g.connect(bus); s.start(t); s.stop(t + 3);
}
function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  ac = new AC(); master = ac.createGain(); master.gain.value = 0;
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; bus = lp;
  const dry = ac.createGain(); dry.gain.value = 0.8;
  const conv = ac.createConvolver(), L = Math.floor(ac.sampleRate * 2.4), ir = ac.createBuffer(2, L, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < L; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3); }
  conv.buffer = ir; const wet = ac.createGain(); wet.gain.value = 0.28;
  lp.connect(dry); dry.connect(master); lp.connect(conv); conv.connect(wet); wet.connect(master); master.connect(ac.destination);
  return true;
}
function schedule() {
  const e = 0.26, pat = [0, 1, 2, 3, 2, 1];
  while (nextT < ac.currentTime + 0.4) {
    const ch = PROG[bar % PROG.length], t = nextT + Math.random() * 0.012;
    if (stepN === 0) note(ch[0], t, 0.55); else note(ch[pat[stepN]], t, 0.28 + Math.random() * 0.08);
    if (++stepN === 6) { stepN = 0; bar++; }
    nextT += e;
  }
}
gtr.addEventListener('click', () => {
  if (!ac && !initAudio()) return;
  const now = ac.currentTime; playing = !playing;
  master.gain.cancelScheduledValues(now); clearInterval(timer);
  if (playing) { ac.resume(); nextT = ac.currentTime + 0.1; timer = setInterval(schedule, 100); master.gain.setTargetAtTime(0.22, now, 0.4); }
  else master.gain.setTargetAtTime(0, now, 0.15);
  gtr.classList.toggle('playing', playing); gtr.setAttribute('aria-pressed', String(playing));
});

/* ---------------- fit stage to screen ---------------- */
function fit() {
  const w = document.documentElement.clientWidth || innerWidth, h = innerHeight;
  // fill the whole screen (phone or laptop); content is designed for 390x844 and scaled to fit
  const s = w < 600 ? Math.min(w / 390, h / 844) : Math.min(w / 390, h / 844, 1.15);
  const W = w / s;
  app.style.setProperty('--s', s);
  app.style.setProperty('--px', Math.max(24, (W - 680) / 2) + 'px');
  app.style.width = W + 'px';
  app.style.height = (h / s) + 'px';
  const wide = w >= 900;
  if (wide !== app.classList.contains('wide')) { app.classList.toggle('wide', wide); if (typeof lang !== 'undefined') renderCards(); }
}
addEventListener('resize', fit); if (window.visualViewport) visualViewport.addEventListener('resize', fit); fit();

/* ---------------- video cards: tap → ask to open Instagram · press & hold → play here ---------------- */
const ask = document.getElementById('ask'), toast = document.getElementById('toast');
let askLink = '', holdT = 0, holdVid = null, wasHold = false, hx = 0, hy = 0, toastT;
function openAsk(card) {
  const b = card.dataset.brand;
  askLink = card.dataset.href;
  document.getElementById('askT').textContent = T[lang].askT;
  document.getElementById('askX').innerHTML = b ? T[lang].askB.replace('{b}', b.replace(/[<>&"]/g, '')) : T[lang].askP;
  document.getElementById('askYes').textContent = T[lang].yes;
  document.getElementById('askNo').textContent = T[lang].no;
  ask.hidden = false; askOpen = true;
}
function closeAsk() { ask.hidden = true; askOpen = false; }
function showToast(msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2600); }
document.getElementById('askYes').addEventListener('click', () => {
  const link = askLink; closeAsk();
  if (window.hgClick) hgClick(/\/reels?\//.test(link) ? 'reel' : 'instagram');
  window.open(link, '_blank', 'noopener');
});
document.getElementById('askNo').addEventListener('click', () => { closeAsk(); showToast(T[lang].holdHint); });
ask.addEventListener('click', (e) => { if (!e.target.closest('.askc')) { closeAsk(); showToast(T[lang].holdHint); } });
const zoom = document.getElementById('zoom'), zv = zoom.querySelector('video');
let soundOk = false, musicWas = false;
// iPhone/Android only allow a video with sound after a tap: every tap "unlocks" the big player until it has played with sound
function unlockSound() {
  if (soundOk || (holdVid && !zv.paused)) return;
  const first = document.querySelector('.wcard video');
  if (!zv.getAttribute('src') && first) zv.src = first.getAttribute('src').split('#')[0];
  if (!zv.getAttribute('src')) return;
  zv.muted = false;
  const p = zv.play(); zv.pause(); // called inside the tap → iPhone/Android now allow sound for this player
  if (p && p.catch) p.catch(() => {});
}
['pointerup', 'touchend', 'click', 'keydown'].forEach((ev) => addEventListener(ev, unlockSound, true));
function stopHold() {
  clearTimeout(holdT);
  if (!holdVid) return;
  zv.pause();
  if (zv.currentTime > 0.3 && !zv.seeking) holdVid.currentTime = zv.currentTime; // sound off, video keeps playing
  holdVid.muted = true; holdVid.play().catch(() => {});
  zv.currentTime = 0;
  holdVid.closest('.wcard').classList.remove('playing'); zoom.classList.remove('on');
  if (musicWas && ac) ac.resume();
  holdVid = null; askOpen = false;
}
app.addEventListener('pointerdown', (e) => {
  const card = e.target.closest('.wcard'); if (!card) return;
  wasHold = false; hx = e.clientX; hy = e.clientY;
  const v = card.querySelector('video'); if (!v) return;
  holdT = setTimeout(() => {
    wasHold = true; holdVid = v; askOpen = true; card.classList.add('playing');
    musicWas = playing; if (playing && ac) ac.suspend();
    const src = v.getAttribute('src').split('#')[0];
    if (zv.getAttribute('src') !== src) zv.src = src;
    const t0 = v.currentTime;
    const seek = () => { if (holdVid === v && Math.abs(zv.currentTime - t0) > 0.4) zv.currentTime = t0; };
    if (zv.readyState >= 1) zv.currentTime = t0; else { zv.addEventListener('loadedmetadata', seek, { once: true }); zv.addEventListener('canplay', seek, { once: true }); }
    zv.muted = false;
    zoom.classList.add('on');
    zv.play().then(() => { soundOk = true; seek(); }).catch(() => { zv.muted = true; zv.play().then(seek).catch(() => {}); });
  }, 220);
});
app.addEventListener('pointermove', (e) => { if (Math.abs(e.clientX - hx) > 10 || Math.abs(e.clientY - hy) > 10) { if (!holdVid) clearTimeout(holdT); } });
['pointerup', 'pointercancel'].forEach((ev) => addEventListener(ev, stopHold));
app.addEventListener('contextmenu', (e) => { if (e.target.closest('.wcard')) e.preventDefault(); });
app.addEventListener('click', (e) => {
  const card = e.target.closest('.wcard'); if (!card) return;
  e.preventDefault();
  if (wasHold) { wasHold = false; return; }
  if (card.dataset.href) openAsk(card);
});

/* ---------------- visit analytics (anonymous: no IP, no names) ---------------- */
(function () {
  const API = 'https://honar-graphic.vercel.app/api/track';
  if (/^(localhost|127\.)/.test(location.hostname) || navigator.webdriver) return;
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  let vid = localStorage.getItem('hg-vid'); const isNew = !vid;
  if (!vid) { vid = rid(); localStorage.setItem('hg-vid', vid); }
  const sid = rid(), seen = new Set(), q = new URLSearchParams(location.search);
  let active = 0, mark = document.hidden ? 0 : Date.now();
  const dur = () => Math.round((active + (mark ? Date.now() - mark : 0)) / 1000);
  const send = (d, beacon) => {
    const body = JSON.stringify(Object.assign({ sid, vid }, d));
    if (beacon && navigator.sendBeacon) navigator.sendBeacon(API, body);
    else fetch(API, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
  };
  const state = () => ({ dur: dur(), sl: [...seen].sort((a, b) => a - b).join(','), lang });
  window.hgSeen = (i) => seen.add(i + 1);
  window.hgClick = (name) => send(Object.assign({ e: 'click', name }, state()), true);
  seen.add(cur + 1);
  const uad = navigator.userAgentData;
  const hints = uad && uad.getHighEntropyValues ? uad.getHighEntropyValues(['model']).catch(() => ({})) : Promise.resolve({});
  Promise.race([hints, new Promise((r) => setTimeout(() => r({}), 800))]).then((hv) => {
    send({ e: 'start', isNew, ref: document.referrer, utm: q.get('s') || q.get('utm_source') || q.get('ref') || '',
      ua: navigator.userAgent, w: screen.width, h: screen.height, tl: navigator.language, host: location.hostname, model: (hv && hv.model) || '' });
  });
  setInterval(() => { if (!document.hidden) send(Object.assign({ e: 'ping' }, state())); }, 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (mark) { active += Date.now() - mark; mark = 0; } send(Object.assign({ e: 'ping' }, state()), true); }
    else mark = Date.now();
  });
  addEventListener('pagehide', () => send(Object.assign({ e: 'ping' }, state()), true));
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href]'); if (!a || a.classList.contains('wcard')) return;
    const h = a.href;
    const name = /instagram\.com\/reel|\/reels/.test(h) ? 'reel' : /instagram/.test(h) ? 'instagram' : /tiktok/.test(h) ? 'tiktok'
      : /wa\.me|whatsapp/.test(h) ? 'whatsapp' : /t\.me|telegram/.test(h) ? 'telegram' : 'other';
    send(Object.assign({ e: 'click', name }, state()), true);
  });
})();

/* ---------------- start ---------------- */
setLang(lang);
autoScroll(document.getElementById('bestTrack'), -1);
autoScroll(document.getElementById('reelsA'), -1);
autoScroll(document.getElementById('reelsB'), 1);
show(0);
requestAnimationFrame((t) => { last = t; tick(t); });
