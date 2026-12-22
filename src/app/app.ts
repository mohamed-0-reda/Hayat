import { AfterViewInit, Component, computed, HostListener, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AREAS, DOCTORS, REPORTS, SPECIALTIES, TRIAGE, Doctor } from './core/medic-data';

type Lang = 'ar' | 'en';
type Theme = 'light' | 'dark';

const STR: Record<string, { ar: string; en: string }> = {
  tagline: { ar: 'عيادتك في منطقتك', en: 'Your clinic in your area' },
  doctors: { ar: 'الدكاترة', en: 'Doctors' },
  triage: { ar: 'أروح لمين؟', en: 'Who do I see?' },
  reports: { ar: 'تقاريري', en: 'My reports' },
  doctorDash: { ar: 'لوحة الدكتور', en: 'Doctor dashboard' },
  admin: { ar: 'الأدمن', en: 'Admin' },
  donate: { ar: 'اتبرع', en: 'Donate' },
  hero1: { ar: 'احجز كشفك عند دكتور', en: 'Book your visit with a doctor' },
  hero2: { ar: 'في منطقتك انت', en: 'in your own area' },
  heroP1: { ar: 'انت في', en: 'You are in' },
  heroP2: { ar: '؟ هتشوف دكاترة', en: '? You will only see doctors in' },
  heroP3: { ar: 'بس — مش هنبعتك القاهرة وانت تعبان.', en: '— we will not send you across the city while you are unwell.' },
  searchPh: { ar: 'دوّر باسم الدكتور أو التخصص…', en: 'Search by doctor name or specialty…' },
  sortRating: { ar: 'الأعلى تقييمًا', en: 'Highest rated' },
  sortFee: { ar: 'الأقل سعرًا', en: 'Lowest fee' },
  allAreas: { ar: 'دكاترة كل المناطق', en: 'Doctors in all areas' },
  doctorsIn: { ar: 'دكاترة', en: 'Doctors in' },
  widen: { ar: 'وسّع البحث لمناطق قريبة', en: 'Widen search to nearby areas' },
  backArea: { ar: 'ارجع لمنطقتي بس', en: 'Back to my area only' },
  demo: { ar: 'نسخة عرض — الدكاترة دول بيانات تجريبية لحد ما الدكاترة الحقيقيين يتوثقوا بكارنيه النقابة.', en: 'Demo version — these doctors are sample data until real doctors are verified with their syndicate card.' },
  none1: { ar: 'مفيش دكاترة', en: 'No' },
  none2: { ar: 'في', en: 'doctors in' },
  none3: { ar: 'دلوقتي.', en: 'right now.' },
  widenShort: { ar: 'وسّع البحث', en: 'Widen search' },
  wait: { ar: 'الانتظار', en: 'Wait' },
  reviews: { ar: 'تقييم', en: 'reviews' },
  fee: { ar: 'ج', en: 'EGP' },
  visit: { ar: 'كشف', en: 'visit' },
  book: { ar: 'احجز كشف', en: 'Book a visit' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  myBookings: { ar: 'حجوزاتي', en: 'My bookings' },
  bookAt: { ar: 'حجز عند', en: 'Book with' },
  patientName: { ar: 'اسم المريض', en: 'Patient name' },
  confirm: { ar: 'أكّد الحجز', en: 'Confirm booking' },
  cancel: { ar: 'إلغاء', en: 'Cancel' },
  needName: { ar: 'اكتب اسمك واختار معاد الأول', en: 'Enter your name and pick a time first' },
  bookedOk: { ar: 'اتحجز معادك بنجاح هنبعتلك تأكيد واتساب', en: 'Booked successfully We will send a WhatsApp confirmation' },
  triageTitle: { ar: 'تعبان من إيه؟ نقولك تروح لمين', en: 'What hurts? We will point you to the right doctor' },
  triageAlert: { ar: 'ده توجيه للتخصص المناسب بس، مش تشخيص، ومش بيغني عن الدكتور. لو عندك وجع صدر، ضيق نفس، نزيف شديد أو فقدان وعي — اتصل بالطوارئ 123 فورًا.', en: 'This only points you to the right specialty — it is not a diagnosis and does not replace a doctor. Chest pain, breathing trouble, heavy bleeding or fainting: call emergency 123 now.' },
  emergencyBtn: { ar: 'عندي عرض طارئ', en: 'I have an emergency symptom' },
  emergencyMsg: { ar: 'اتصل بـ 123 دلوقتي أو روح أقرب طوارئ. متستناش حجز كشف.', en: 'Call 123 now or go to the nearest emergency room. Do not wait for a booking.' },
  triageResult1: { ar: 'الأعراض دي غالبًا بتتابع مع دكتور', en: 'These symptoms are usually followed by a' },
  triageResult2: { ar: '', en: 'doctor' },
  seeDoctors: { ar: 'شوف دكاترة', en: 'See' },
  seeDoctorsIn: { ar: 'في', en: 'doctors in' },
  reportsTitle: { ar: 'تقاريري وروشتاتي', en: 'My reports & prescriptions' },
  doctorTitle: { ar: 'لوحة الدكتور', en: 'Doctor dashboard' },
  adminTitle: { ar: 'لوحة الأدمن', en: 'Admin dashboard' },
  demoTag: { ar: '(عرض)', en: '(demo)' },
  todayBookings: { ar: 'حجز النهاردة', en: 'bookings today' },
  myRating: { ar: 'تقييمي', en: 'my rating' },
  followups: { ar: 'متابعات مستحقة', en: 'follow-ups due' },
  verifiedDoctors: { ar: 'دكتور موثّق', en: 'verified doctors' },
  verifyRequests: { ar: 'طلب توثيق', en: 'verification requests' },
  areasCount: { ar: 'مناطق', en: 'areas' },
  footer: { ar: 'إنشاء بواسطة Eng || Mohamed Reda · التوجيه للتخصص مش تشخيص · الطوارئ 123', en: 'Built by Eng || Mohamed Reda · Specialty guidance is not a diagnosis · Emergency 123' },
  doctorShort: { ar: 'الدكتور', en: 'Doctor' },
  dark: { ar: 'ليلي', en: 'Dark' },
  light: { ar: 'نهاري', en: 'Light' },
  donateTitle: { ar: 'اتبرع لدعم حياة', en: 'Donate to support Hayat' },
  donateP: { ar: 'تبرعك بيساعدنا نوصل مرضى أكتر بدكاترة موثّقين في مناطقهم، ونطوّر المنصة ونخليها مجانية للمرضى.', en: 'Your donation helps us connect more patients with verified doctors in their own areas, and keeps the platform free for patients.' },
  donateAmount: { ar: 'اختار مبلغ التبرع (جنيه)', en: 'Choose a donation amount (EGP)' },
  donateCustom: { ar: 'مبلغ تاني', en: 'Other amount' },
  donateMethod: { ar: 'طريقة الدفع', en: 'Payment method' },
  donateNow: { ar: 'اتبرع دلوقتي', en: 'Donate now' },
  donateSoon: { ar: 'الدفع الإلكتروني لسه بيتربط — بوابات Paymob وInstaPay هتتفعل قريب، ومفيش أي مبلغ هيتخصم دلوقتي.', en: 'Online payment is still being connected — Paymob and InstaPay will be enabled soon, and nothing will be charged now.' },
  donateThanks: { ar: 'شكرًا لدعمك حياة', en: 'Thank you for supporting Hayat' },
  donateWhere: { ar: 'تبرعك بيروح فين؟', en: 'Where does your donation go?' },
  donateWhere1: { ar: 'تشغيل المنصة واستضافتها', en: 'Running and hosting the platform' },
  donateWhere2: { ar: 'توثيق الدكاترة ومراجعة كارنيهاتهم', en: 'Verifying doctors and reviewing their cards' },

  heroBadge: { ar: 'دكاترة موثّقين في منطقتك', en: 'Verified doctors in your area' },
  statDoctors: { ar: 'دكتور موثّق', en: 'verified doctors' },
  statAreas: { ar: 'مناطق بنخدمها', en: 'areas served' },
  statRating: { ar: 'متوسط التقييم', en: 'average rating' },
  verified: { ar: 'موثّق', en: 'Verified' },
  nextSlot: { ar: 'أقرب معاد', en: 'Next slot' },
  howTitle: { ar: 'الحجز في ٣ خطوات', en: 'Booking in 3 steps' },
  step1t: { ar: 'اختار منطقتك', en: 'Pick your area' },
  step1d: { ar: 'هتشوف دكاترة منطقتك بس، من غير مشاوير بعيدة وانت تعبان.', en: 'You only see doctors in your area — no long trips while unwell.' },
  step2t: { ar: 'قارن واحجز', en: 'Compare & book' },
  step2d: { ar: 'التقييم والسعر والانتظار قدامك، واحجز المعاد اللي يناسبك.', en: 'Rating, fee and wait time up front — book the slot that suits you.' },
  step3t: { ar: 'تابع تقاريرك', en: 'Follow your reports' },
  step3d: { ar: 'تقرير الكشف والروشتة ومواعيد المتابعة في ملفك على طول.', en: 'Visit report, prescription and follow-ups in your file, always.' },
  home:{ar:'الرئيسية',en:'Home'},appointments:{ar:'مواعيدي',en:'Appointments'},messages:{ar:'الرسائل',en:'Messages'},settings:{ar:'الإعدادات',en:'Settings'},logout:{ar:'تسجيل الخروج',en:'Log out'},patient:{ar:'مريض',en:'Patient'},
  topSearch:{ar:'ابحث عن طبيب، تخصص أو عرض…',en:'Search doctor, specialty or symptom…'},
  healthSummary:{ar:'ملخص صحتك',en:'Your health summary'},healthGood:{ar:'حالة صحية جيدة',en:'Good health status'},lastCheck:{ar:'آخر فحص',en:'Last check'},daysAgo:{ar:'منذ ٥ أيام',en:'5 days ago'},nextFollow:{ar:'المتابعة القادمة',en:'Next follow-up'},inDays:{ar:'بعد ٣ أيام',en:'in 3 days'},viewDetails:{ar:'عرض التفاصيل',en:'View details'},
  aiTriage:{ar:'فرز الأعراض الذكي',en:'Smart symptom triage'},aiTriageP:{ar:'اكتب أعراضك وهنوجّهك للتخصص المناسب — توجيه مش تشخيص.',en:'Describe symptoms and we point you to the right specialty — guidance, not diagnosis.'},aiTriageBtn:{ar:'حلّل الأعراض',en:'Analyze symptoms'},newTag:{ar:'جديد',en:'New'},
  specialtiesTitle:{ar:'أقسام التخصصات الطبية',en:'Medical specialties'},viewAll:{ar:'عرض الكل',en:'View all'},topDoctors:{ar:'أفضل الأطباء في منطقتك',en:'Top doctors in your area'},
  upcoming:{ar:'مواعيدي القادمة',en:'Upcoming appointments'},noAppt:{ar:'مفيش مواعيد قادمة — احجز كشفك الأول.',en:'No upcoming appointments yet.'},
  healthTrack:{ar:'متابعة الصحة',en:'Health tracking'},bp:{ar:'ضغط الدم',en:'Blood pressure'},pulse:{ar:'معدل النبض',en:'Pulse'},sugar:{ar:'معدل السكر',en:'Blood sugar'},improve:{ar:'تحسّن',en:'improvement'},
  donateCardT:{ar:'التبرع من أجل حياة أفضل',en:'Donate for a better life'},donateCardP:{ar:'ساهم في دعم كشوفات الحالات غير القادرة وتطوير المنصة.',en:'Help fund visits for patients who cannot afford them.'},
  trust1:{ar:'أطباء موثّقون',en:'Verified doctors'},trust2:{ar:'استجابة سريعة',en:'Fast response'},trust3:{ar:'أمان وخصوصية',en:'Safety & privacy'},
  slogan:{ar:'صحتك في منطقتك، بأيد أمينة',en:'Your health, in your area, in trusted hands'},newsletter:{ar:'اشترك في نشرتنا الصحية',en:'Join our health newsletter'},emailPh:{ar:'أدخل بريدك الإلكتروني',en:'Enter your email'},
  heroTitle1:{ar:'دكتورك الصح،',en:'The right doctor,'},
  heroTitle2:{ar:'في منطقتك.',en:'in your area.'},
  heroSub:{ar:'احجز كشفك بسهولة، وتابع تقاريرك وروشتاتك بكل أمان — من غير مشاوير بعيدة وانت تعبان.',en:'Book easily and follow your reports and prescriptions safely — no long trips while unwell.'},
  bookNow:{ar:'احجز كشفك الآن',en:'Book your visit now'},
  triageCta:{ar:'أروح لمين؟',en:'Who do I see?'},
  availToday:{ar:'متاح اليوم',en:'Available today'},
  nearest:{ar:'أقرب دكاترة ليك',en:'Nearest doctors to you'},
  specTitle:{ar:'اختار تخصصك',en:'Choose your specialty'},
  specSub:{ar:'دوس على التخصص وهنوريك دكاترته في منطقتك على طول.',en:'Tap a specialty and we show its doctors in your area instantly.'},
  whyTitle:{ar:'ليه حياة؟',en:'Why Hayat?'},
  trustVerified:{ar:'أطباء موثّقون بالكارنيه',en:'Doctors verified by syndicate card'},
  trustFast:{ar:'حجز في دقيقة',en:'Booking in a minute'},
  trustReports:{ar:'متابعة وتقارير في ملفك',en:'Reports & follow-up in your file'},
  trustDonate:{ar:'تبرع لدعم المرضى',en:'Donate to support patients'},
  donateBannerT:{ar:'تبرعك بيوصّل كشف لمريض محتاج',en:'Your donation funds a visit for a patient in need'},
  donateBannerP:{ar:'ساعدنا نخلي حياة مجانية للمرضى وندعم كشوفات الحالات غير القادرة.',en:'Help keep Hayat free for patients and fund visits for those who cannot afford them.'},
  portal:{ar:'بوابة الدكتور والأدمن',en:'Doctor & admin portal'},
  successT:{ar:'تم حجز موعدك بنجاح',en:'Your appointment is booked'},
  successP:{ar:'هنبعتلك تأكيد واتساب قبل المعاد.',en:'We will send a WhatsApp confirmation before your visit.'},
  donateWhere3: { ar: 'دعم كشوفات للحالات غير القادرة', en: 'Supporting visits for patients who cannot afford them' },
};

const AREA_EN: Record<string, string> = { 'شبرا الخيمة': 'Shubra El Kheima', 'القاهرة': 'Cairo', 'بنها': 'Benha', 'قليوب': 'Qalyub' };
const SPEC_EN: Record<string, string> = { 'الكل': 'All', 'باطنة': 'Internal medicine', 'أطفال': 'Pediatrics', 'أسنان': 'Dentistry', 'عظام': 'Orthopedics', 'جلدية': 'Dermatology', 'نساء وتوليد': 'OB/GYN', 'عيون': 'Ophthalmology', 'أنف وأذن': 'ENT' };

@Component({ selector: 'app-root', imports: [FormsModule], templateUrl: './app.html', styleUrl: './app.css' })
export class App implements AfterViewInit {
  areas = AREAS; specialties = SPECIALTIES; triage = TRIAGE; reports = REPORTS;
  view = signal<'home' | 'triage' | 'reports' | 'doctor' | 'admin' | 'donate'>('home');
  area = signal('شبرا الخيمة'); widened = signal(false);
  specialty = signal('الكل'); query = signal(''); sort = signal('rating');
  selected = signal<Doctor | null>(null); slot = signal(''); patientName = signal(''); booked = signal<any[]>([]);
  toast = signal(''); triageResult = signal<any>(null); emergency = signal(false);
  lang = signal<Lang>((localStorage.getItem('hayat-lang') as Lang) || 'ar');
  theme = signal<Theme>((localStorage.getItem('hayat-theme') as Theme) || 'light');
  donateAmount = signal(100); donateMethod = signal('instapay');
  favs = signal<Set<number>>(new Set(JSON.parse(localStorage.getItem('hayat-favs')||'[]')));
  statDoctors = signal(0); statAreas = signal(0); statRating = signal(0);
  triageStep = signal(0); scrollPct = signal(0); heartBurst = signal(false); justBooked = signal(false);

  constructor() {
    const q = new URLSearchParams(location.search);
    const ql = q.get('lang'), qt = q.get('theme'), qv = q.get('view');
    if (ql === 'ar' || ql === 'en') this.lang.set(ql);
    if (qt === 'light' || qt === 'dark') this.theme.set(qt);
    if (qv && ['home', 'triage', 'reports', 'doctor', 'admin', 'donate'].includes(qv)) this.view.set(qv as any);
    this.applyPrefs();
  }

  t(key: string) { return STR[key]?.[this.lang()] ?? key; }
  areaName(a: string) { return this.lang() === 'en' ? (AREA_EN[a] ?? a) : a; }
  specName(s: string) { return this.lang() === 'en' ? (SPEC_EN[s] ?? s) : s; }

  applyPrefs() {
    const l = this.lang(), th = this.theme();
    document.documentElement.lang = l === 'ar' ? 'ar-EG' : 'en';
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset['theme'] = th;
    localStorage.setItem('hayat-lang', l);
    localStorage.setItem('hayat-theme', th);
  }
  toggleLang() { this.lang.set(this.lang() === 'ar' ? 'en' : 'ar'); this.applyPrefs(); }
  toggleTheme() { this.theme.set(this.theme() === 'light' ? 'dark' : 'light'); this.applyPrefs(); }

  doctors = computed(() => {
    let list = DOCTORS.filter(d => d.verified);
    if (!this.widened()) list = list.filter(d => d.area === this.area());
    if (this.specialty() !== 'الكل') list = list.filter(d => d.specialty === this.specialty());
    if (this.query()) list = list.filter(d => d.name.includes(this.query()) || d.specialty.includes(this.query()));
    return [...list].sort((a, b) => this.sort() === 'fee' ? a.fee - b.fee : b.rating - a.rating);
  });
  setArea(a: string) { this.area.set(a); this.widened.set(false); }
  pickTriage(t: any) { this.emergency.set(false); this.triageResult.set(t); this.triageStep.set(1); setTimeout(()=>document.querySelector('.report.result')?.scrollIntoView({behavior:'smooth',block:'center'}),80); }
  book() {
    if (!this.selected() || !this.slot() || !this.patientName().trim()) { this.showToast(this.t('needName')); return; }
    this.booked.update(b => [{ doctor: this.selected()!.name, slot: this.slot(), name: this.patientName(), area: this.selected()!.area }, ...b]);
    this.showToast(this.t('bookedOk')); this.justBooked.set(true); setTimeout(()=>this.justBooked.set(false),2600); this.selected.set(null); this.slot.set('');
  }
  donate() { this.heartBurst.set(true); setTimeout(()=>this.heartBurst.set(false),1200); this.showToast(this.t('donateSoon') + ' ' + this.t('donateThanks')); }
  pickSpecialty(sp:string){ this.specialty.set(sp); document.getElementById('doctors')?.scrollIntoView({behavior:'smooth',block:'start'}); }
  @HostListener('window:scroll') onScroll(){ const h=document.documentElement; const max=h.scrollHeight-h.clientHeight; this.scrollPct.set(max>0?Math.min(100,h.scrollTop/max*100):0); }
  go(v: any) { this.view.set(v); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(()=>this.observeReveals(),60); }
  ngAfterViewInit(){ this.observeReveals(); this.animateCounters(); }
  observeReveals(){
    const els=document.querySelectorAll('.reveal:not(.in)');
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
    els.forEach(el=>io.observe(el));
  }
  animateCounters(){
    const t0=performance.now(), dur=1400;
    const tick=(t:number)=>{const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,3);
      this.statDoctors.set(Math.round(7*e)); this.statAreas.set(Math.round(4*e));
      this.statRating.set(Math.round(4.8*e*10)/10);
      if(p<1) requestAnimationFrame(tick);};
    requestAnimationFrame(tick);
  }
  toggleFav(id:number,ev:Event){ ev.stopPropagation();
    const next=new Set(this.favs()); next.has(id)?next.delete(id):next.add(id);
    this.favs.set(next); localStorage.setItem('hayat-favs',JSON.stringify([...next])); }
  showToast(msg:string){ this.toast.set(msg); setTimeout(()=>{if(this.toast()===msg)this.toast.set('');},4200); }
  @HostListener('document:keydown',['$event']) onKey(e:KeyboardEvent){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();
      this.go('home'); setTimeout(()=>document.querySelector<HTMLInputElement>('.search-box input')?.focus(),80);}
    if(e.key==='Escape'){ this.selected.set(null); }
  }
}
