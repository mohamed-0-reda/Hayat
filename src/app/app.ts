import { AfterViewInit, Component, computed, HostListener, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AREAS, EGYPT_GOVERNORATES, DOCTORS, REPORTS, SPEC_IMG, SPECIALTIES, TRIAGE, Doctor } from './core/medic-data';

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
  locate: { ar: 'حدّد منطقتي', en: 'Find my area' },
  locating: { ar: 'بنحدّد موقعك…', en: 'Locating you…' },
  located: { ar: 'انت أقرب لـ', en: 'You are nearest to' },
  locateFail: { ar: 'معرفناش نحدّد موقعك — اختار منطقتك بنفسك', en: 'Could not locate you — pick your area manually' },
  locatePrivacy: { ar: 'تحديد الموقع اختياري وبيتستخدم مرة واحدة لعرض دكاترة منطقتك، ومش بيتحفظ ولا بيتبعت لحد.', en: 'Location is optional, used once to show doctors in your area, and is never stored or shared.' },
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
  bookedOk: { ar: 'اتحجز معادك بنجاح، وهنبعتلك تأكيد واتساب', en: 'Booked successfully. We will send you a WhatsApp confirmation.' },
  triageTitle: { ar: 'تعبان من إيه؟ نقولك تروح لمين', en: 'What hurts? We will point you to the right doctor' },
  triageAlert: { ar: 'ده توجيه للتخصص المناسب بس، مش تشخيص، ومش بيغني عن الدكتور. لو عندك وجع صدر، ضيق نفس، نزيف شديد أو فقدان وعي — اتصل بالطوارئ 123 فورًا.', en: 'This only points you to the right specialty — it is not a diagnosis and does not replace a doctor. Chest pain, breathing trouble, heavy bleeding or fainting: call emergency 123 now.' },
  emergencyBtn: { ar: 'عندي عرض طارئ', en: 'I have an emergency symptom' },
  emergencyMsg: { ar: 'اتصل بـ 123 دلوقتي أو روح أقرب طوارئ. متستناش حجز كشف.', en: 'Call 123 now or go to the nearest emergency room. Do not wait for a booking.' },
  triageResult1: { ar: 'الأعراض دي غالبًا بتتابع مع دكتور', en: 'These symptoms are usually treated by a' },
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
  donorName:{ar:'اسم المتبرع (اختياري)',en:'Donor name (optional)'},donorPhone:{ar:'رقم الموبايل للإيصال',en:'Mobile for receipt'},donorEmail:{ar:'البريد الإلكتروني (اختياري)',en:'Email (optional)'},anon:{ar:'تبرع بدون اسم',en:'Donate anonymously'},purpose:{ar:'التبرع موجه لـ',en:'Donation directed to'},purposeVisit:{ar:'كشوفات حالات غير قادرة',en:'Visits for patients in need'},purposePlatform:{ar:'تشغيل وتطوير المنصة',en:'Running & developing the platform'},purposeVerify:{ar:'توثيق الدكاترة',en:'Doctor verification'},summary:{ar:'ملخص التبرع',en:'Donation summary'},total:{ar:'الإجمالي',en:'Total'},noFees:{ar:'بدون رسوم إضافية من حياة',en:'No extra Hayat fees'},processing:{ar:'بنجهز طلب التبرع…',en:'Preparing your donation…'},receipt:{ar:'إيصال طلب التبرع',en:'Donation request receipt'},refNo:{ar:'رقم المرجع',en:'Reference'},statusPending:{ar:'بانتظار تفعيل بوابة الدفع — لم يتم خصم أي مبلغ',en:'Awaiting payment gateway activation — nothing was charged'},copyRef:{ar:'نسخ الرقم المرجعي',en:'Copy reference'},downloadReceipt:{ar:'تنزيل الإيصال',en:'Download receipt'},newDonate:{ar:'تبرع جديد',en:'New donation'},walletNumber:{ar:'رقم محفظة فودافون كاش',en:'Vodafone Cash wallet number'},methodInstapayD:{ar:'تحويل لحظي من تطبيق البنك أو InstaPay',en:'Instant transfer from your bank app or InstaPay'},methodVodafoneD:{ar:'ادفع من محفظة فودافون كاش برقم موبايلك',en:'Pay from your Vodafone Cash wallet'},methodFawryD:{ar:'خد كود مرجعي وادفع في أي منفذ فوري',en:'Get a reference code and pay at any Fawry outlet'},methodCardD:{ar:'فيزا / ماستركارد / ميزة عبر صفحة دفع آمنة',en:'Visa / Mastercard / Meeza via secure checkout'},instapayStep:{ar:'حوّل من InstaPay على رقم 01124074802، وتأكد من اسم المستلم قبل التأكيد، واحتفظ بلقطة التحويل ورقمه المرجعي.',en:'Transfer via InstaPay to 01124074802, verify the recipient name before confirming, and keep your transfer screenshot/reference.'},vodafoneStep:{ar:'حوّل من فودافون كاش على محفظة 01124074802، وتأكد من اسم المستلم قبل التأكيد — حياة مش هتطلب الرقم السري أبدًا.',en:'Transfer via Vodafone Cash to wallet 01124074802 and verify the recipient name — Hayat will never ask for your PIN.'},fawryStep:{ar:'استخدم الرقم المرجعي في الإيصال للدفع في منفذ فوري خلال 48 ساعة بعد تفعيل الخدمة.',en:'Use the receipt reference at a Fawry outlet within 48 hours once enabled.'},cardStep:{ar:'الدفع بالكارت هيتم في صفحة Paymob الآمنة، وحياة مش هتخزن بيانات الكارت.',en:'Card payment happens on Paymob secure page; Hayat never stores card data.'},needDonorPhone:{ar:'اكتب رقم موبايل صحيح للإيصال أو الدفع بالمحفظة',en:'Enter a valid mobile for receipt / wallet payment'},needAmount:{ar:'الحد الأدنى للتبرع 10 جنيه',en:'Minimum donation is 10 EGP'},copied:{ar:'اتنسخ الرقم المرجعي',en:'Reference copied'},donateAccount:{ar:'حساب التبرع',en:'Donation account'},copyAccount:{ar:'نسخ الرقم',en:'Copy number'},accountCopied:{ar:'اتنسخ رقم حساب التبرع',en:'Donation account number copied'},verifyRecipient:{ar:'تأكد من اسم المستلم قبل ما تأكد التحويل',en:'Verify the recipient name before confirming'},secureNote:{ar:'مفيش خصم حقيقي دلوقتي: بوابات الدفع لسه محتاجة بيانات التاجر الرسمية وربط Paymob/InstaPay وفوري.',en:'No real charge yet: gateways still need official merchant credentials for Paymob/InstaPay/Fawry.'},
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
  account:{ar:'حسابي',en:'My account'},heroBig1:{ar:'حياة أفضل..',en:'A better life..'},heroBig2:{ar:'لصحة أجمل',en:'for better health'},heroPlatform:{ar:'منصة حياة تجمع بين الرعاية الطبية الحديثة والدعم المجتمعي في مكان واحد',en:'Hayat combines modern medical care and community support in one place'},explore:{ar:'استكشف المنصة',en:'Explore platform'},feat1:{ar:'رعاية طبية متقدمة',en:'Advanced medical care'},feat2:{ar:'دعم مجتمعي حقيقي',en:'Real community support'},feat3:{ar:'أمان وخصوصية تامة',en:'Full safety & privacy'},slogan2:{ar:'صحتك .. مسؤوليتنا',en:'Your health.. our responsibility'},chooseTime:{ar:'اختر الموعد المناسب',en:'Choose the right time'},dec2026:{ar:'ديسمبر 2026',en:'December 2026'},aboutDoc:{ar:'نبذة عن الدكتور',en:'About the doctor'},addFav:{ar:'أضف للمفضلة',en:'Add to favorites'},tabs:{ar:'المواعيد · الخبرة · التقييمات',en:'Times · Experience · Reviews'},welcome:{ar:'مرحبًا محمد رضا',en:'Welcome Mohamed Reda'},welcomeP:{ar:'نتمنى لك دوام الصحة والعافية',en:'Wishing you lasting health'},donateBalance:{ar:'رصيد التبرعات',en:'Donation balance'},reportsCount:{ar:'التقارير الطبية',en:'Medical reports'},nextAppt:{ar:'موعد قادم',en:'Next appointment'},apptDetails:{ar:'تفاصيل الموعد',en:'Appointment details'},donationsT:{ar:'التبرعات',en:'Donations'},donationsP:{ar:'معًا .. نساهم في إنقاذ حياة. تبرع الآن وساهم في دعم المرضى وتوفير العلاج لمن يحتاجه',en:'Together we help save lives. Donate now to support patients in need'},donors:{ar:'متبرع',en:'donors'},donatedAmt:{ar:'مبلغ التبرعات',en:'donated'},beneficiaries:{ar:'مستفيد',en:'beneficiaries'},clinicStats:{ar:'إحصائيات العيادة',en:'Clinic statistics'},commit:{ar:'معدل الالتزام',en:'commitment rate'},todayPatients:{ar:'مواعيد اليوم',en:'Today appointments'},newPatients:{ar:'المرضى الجدد',en:'New patients'},avgRating:{ar:'متوسط التقييم',en:'Average rating'},backAppts:{ar:'العودة إلى مواعيدي',en:'Back to my appointments'},bookingNo:{ar:'رقم الحجز',en:'Booking no.'},download:{ar:'تنزيل',en:'Download'},viewReport:{ar:'عرض التقرير',en:'View report'},phone:{ar:'رقم الموبايل',en:'Mobile number'},reason:{ar:'سبب الزيارة (اختياري)',en:'Reason for visit (optional)'},freeCancel:{ar:'إلغاء مجاني قبل المعاد بـ3 ساعات · الدفع عند العيادة',en:'Free cancellation up to 3h before · Pay at clinic'},specMed:{ar:'التخصصات الطبية',en:'Medical specialties'},specMedP:{ar:'اكتشف جميع التخصصات الطبية مع أفضل الأطباء',en:'Discover all medical specialties with the best doctors'},login:{ar:'تسجيل الدخول',en:'Log in'},createAccount:{ar:'إنشاء حساب جديد',en:'Create account'},withHayat:{ar:'مع حياة .. تعيش بصحة أفضل',en:'With Hayat.. live healthier'},statUsers:{ar:'مستخدم سعيد',en:'happy users'},statCert:{ar:'دكتور معتمد',en:'certified doctors'},statSpec:{ar:'تخصص طبي',en:'medical specialties'},statSat:{ar:'رضا المرضى',en:'patient satisfaction'},
  authT:{ar:'تسجيل الدخول بالإيميل والباسورد',en:'Log in with email & password'},needPhone:{ar:'اكتب رقم موبايل صحيح 11 رقم يبدأ بـ01',en:'Enter a valid 11-digit mobile starting 01'},cancelBooking:{ar:'إلغاء الحجز',en:'Cancel booking'},cancelled:{ar:'اتلغى الحجز',en:'Booking cancelled'},offline:{ar:'انت أوفلاين — الحجوزات المحفوظة ظاهرة، والحجز الجديد محتاج نت',en:'You are offline — saved bookings shown, new booking needs internet'},faqEyebrow:{ar:'كل اللي محتاج تعرفه',en:'Everything you need to know'},faqP:{ar:'إجابات واضحة عن الحجز والدفع والخصوصية، من غير لف ودوران.',en:'Clear answers about booking, payment and privacy.'},faqHelpT:{ar:'لسه عندك سؤال؟',en:'Still have a question?'},faqHelpP:{ar:'فريق حياة بيرد عليك على واتساب في أوقات العمل.',en:'The Hayat team replies on WhatsApp during working hours.'},faq4q:{ar:'أقدر ألغي أو أغيّر معادي؟',en:'Can I cancel or reschedule?'},faq4a:{ar:'أيوه، الإلغاء مجاني قبل المعاد بـ3 ساعات من حسابك، وتقدر تحجز معاد جديد على طول.',en:'Yes — free cancellation up to 3 hours before, right from your account.'},faq5q:{ar:'تقاريري وروشتاتي سرية؟',en:'Are my reports private?'},faq5a:{ar:'أيوه، ملفك الطبي خاص بيك، ومفيش دكتور بيشوفه إلا اللي انت حاجز عنده وبموافقتك.',en:'Yes — your medical file is yours; only your chosen doctor sees it, with your consent.'},donateEyebrow:{ar:'حياة | دعم مجتمعي',en:'Hayat | Community support'},donateNote:{ar:'الدفع الإلكتروني بيتربط قريبًا',en:'Online payment is being connected'},dTrust1:{ar:'دعم كشوفات حقيقية',en:'Funds real visits'},dTrust2:{ar:'شفافية في أوجه الصرف',en:'Transparent spending'},dTrust3:{ar:'المنصة مجانية للمرضى',en:'Free for patients'},faqT:{ar:'أسئلة شائعة',en:'FAQ'},faq1q:{ar:'هل حياة بتشخّص حالتي؟',en:'Does Hayat diagnose me?'},faq1a:{ar:'لا، بنوجّهك للتخصص المناسب بس، والتشخيص عند الدكتور.',en:'No — we only point you to the right specialty.'},faq2q:{ar:'ليه بشوف دكاترة منطقتي بس؟',en:'Why only my area?'},faq2a:{ar:'عشان متسافرش وانت تعبان، وتقدر توسّع البحث باختيارك.',en:'So you do not travel while unwell; widen only if you choose.'},faq3q:{ar:'الدفع إزاي؟',en:'How do I pay?'},faq3a:{ar:'الدفع عند العيادة، والتبرع الإلكتروني لسه بيتربط.',en:'Pay at the clinic; online donation is being connected.'}, donateWhere3: { ar: 'دعم كشوفات للحالات غير القادرة', en: 'Supporting visits for patients who cannot afford them' },
};

const AREA_EN: Record<string, string> = { 'شبرا الخيمة': 'Shubra El Kheima', 'القاهرة': 'Cairo', 'بنها': 'Benha', 'قليوب': 'Qalyub','الجيزة':'Giza','الإسكندرية':'Alexandria','المنصورة':'Mansoura','طنطا':'Tanta','بهتيم':'Bahtim','مسطرد':'Mostorod','الشارع الجديد':'New Street','المنشية':'Mansheya','مدينة نصر':'Nasr City','وسط البلد':'Downtown' };
const DOC_EN: Record<string,string>={'د. أحمد سامي':'Dr. Ahmed Samy','د. مريم خالد':'Dr. Mariam Khaled','د. كريم عادل':'Dr. Karim Adel','د. سارة محمود':'Dr. Sara Mahmoud','د. عمر فاروق':'Dr. Omar Farouk','د. هبة ناصر':'Dr. Heba Nasser','د. يوسف حاتم':'Dr. Youssef Hatem','د. نورهان علي':'Dr. Nourhan Ali','د. أحمد محمد علي':'Dr. Ahmed Mohamed Ali'};
const BIO_EN: Record<string,string>={'استشاري باطنة وجهاز هضمي':'Internal medicine & gastroenterology consultant','أخصائية طب الأطفال وحديثي الولادة':'Pediatrics & newborn specialist','زراعة وتجميل الأسنان':'Dental implants & cosmetics','جلدية وتجميل وليزر':'Dermatology, cosmetics & laser','جراحة عظام ومفاصل':'Orthopedic & joint surgery','متابعة حمل وولادة':'Pregnancy follow-up & delivery','ليزك ومياه بيضاء':'LASIK & cataract','أنف وأذن وحنجرة':'ENT specialist','استشاري أمراض القلب والضغط، خبرة أكثر من ٢٠ سنة في تشخيص وعلاج أمراض القلب':'Cardiology & hypertension consultant, 20+ years experience'};
const TRIAGE_EN: Record<string,[string,string]>={'خفقان / نهجان مع المجهود':['Palpitations / breathlessness','Bring any old ECG or echo'],'وجع بطن / حموضة / إسهال':['Stomach pain / acidity / diarrhea','Bring your medication list'],'طفل سخن / كحة / رضاعة':['Child fever / cough / feeding','Bring vaccination record'],'وجع سنان / لثة':['Tooth / gum pain','Avoid strong painkillers 2h before'],'وجع ضهر / ركبة / مفاصل':['Back / knee / joint pain','Bring old X-rays'],'حبوب / حساسية / شعر':['Acne / allergy / hair','No creams before visit'],'حمل / متابعة نساء':['Pregnancy / OB follow-up','Bring previous tests'],'ضعف نظر / وجع عين':['Weak vision / eye pain','Bring current glasses'],'ودن / مناخير / زور':['Ear / nose / throat','Note when symptoms started']};
const REPORT_EN:Record<string,any>={'تقرير كشف ومتابعة':{date:'15 December 2026',doctor:'Dr. Ahmed Samy — Internal medicine',title:'Visit & follow-up report',body:'Blood pressure is stable. Continue current medication and reduce salt. Follow up in two weeks with kidney function tests.',rx:'Concor 5 mg — one tablet in the morning · Omez 20 — before breakfast'},'تقرير متابعة طفل':{date:'28 November 2026',doctor:'Dr. Mariam Khaled — Pediatrics',title:'Child follow-up report',body:'Growth is normal and weight is within range. Next vaccination in one month.',rx:'Vitamin D — 4 drops daily'}};
function translit(t:string):string{const m:Record<string,string>={'ا':'a','أ':'a','إ':'e','آ':'a','ب':'b','ت':'t','ث':'th','ج':'g','ح':'h','خ':'kh','د':'d','ذ':'z','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'o','ي':'y','ى':'a','ة':'a','ؤ':'o','ئ':'e','ء':'','َ':'a','ِ':'e','ُ':'o','ْ':'','ّ':'','ٰ':'a'};
 return t.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).split(/\s+/).map(w=>{let x=w.replace(/^ال/,'El ');if(x!==w)return 'El '+cap(x.slice(3).split('').map(c=>m[c]??c).join(''));return cap(w.split('').map(c=>m[c]??c).join(''));}).join(' ');}
function cap(t:string){return t?t[0].toUpperCase()+t.slice(1):t;}
const SPEC_EN: Record<string, string> = { 'الكل': 'All', 'باطنة': 'Internal medicine', 'أطفال': 'Pediatrics', 'قلب':'Cardiology','أسنان': 'Dentistry', 'عظام': 'Orthopedics', 'جلدية': 'Dermatology', 'نساء وتوليد': 'OB/GYN', 'عيون': 'Ophthalmology', 'أنف وأذن': 'ENT' };

@Component({ selector: 'app-root', imports: [FormsModule], templateUrl: './app.html', styleUrl: './app.css' })
export class App implements AfterViewInit, OnDestroy {
  areas = AREAS; governorates = EGYPT_GOVERNORATES; quickAreas=['شبرا الخيمة','القاهرة','الجيزة','الإسكندرية','المنصورة','طنطا']; specialties = SPECIALTIES; triage = TRIAGE; reports = REPORTS;
  view = signal<'home' | 'triage' | 'reports' | 'doctor' | 'admin' | 'donate' | 'patient' | 'success' | 'auth'>('home');
  area = signal(localStorage.getItem('hayat-area')||'شبرا الخيمة'); widened = signal(false); locating = signal(false);
  specialty = signal('الكل'); query = signal(''); sort = signal('rating');
  selected = signal<Doctor | null>(null); slot = signal(''); patientName = signal(''); booked = signal<any[]>((()=>{try{const all=JSON.parse(localStorage.getItem('hayat-bookings')||'[]');const sess=JSON.parse(localStorage.getItem('hayat-session')||sessionStorage.getItem('hayat-session')||'null');return sess?.email?all.filter((b:any)=>b.owner===sess.email):[];}catch{return[]}})()); authMode=signal<'login'|'register'>('login'); authName=signal(''); authAge=signal(''); authPhone=signal(''); authGender=signal(''); authArea=signal('شبرا الخيمة'); humanChecked=signal(false); mathA=signal(0); mathB=signal(0); mathAnswer=signal(''); turnstileToken=signal(''); turnstileKey=(window as any).HAYAT_TURNSTILE_SITE_KEY||''; authEmail=signal(''); authPassword=signal(''); authConfirm=signal(''); showPassword=signal(false); showConfirm=signal(false); rememberMe=signal(true); authError=signal(''); authBusy=signal(false); pendingView=signal(''); online=signal(navigator.onLine);
  // Local demo auth (until Supabase): users + SHA-256 salted hash in this browser only, never the plain password.
  private savedSession = (()=>{ try{ return JSON.parse(localStorage.getItem('hayat-session')||sessionStorage.getItem('hayat-session')||'null'); }catch{ return null; } })();
  loggedIn = signal(!!this.savedSession?.email);
  role = signal<string>(this.savedSession?.role || 'patient');
  allDoctors = signal<Doctor[]>((()=>{ try{ const d=JSON.parse(localStorage.getItem('hayat-doctors')||'null'); return Array.isArray(d)&&d.length?d:DOCTORS; }catch{ return DOCTORS; } })());
  joinRequests = signal<any[]>((()=>{ try{ return JSON.parse(localStorage.getItem('hayat-join-requests')||'[]'); }catch{ return []; } })());
  docForm=signal<any>({name:'',specialty:'باطنة',area:'شبرا الخيمة',district:'',fee:'',exp:'',bio:'',phone:'',photo:''}); editingId=signal<number|null>(null);
  joinForm=signal<any>({name:'',specialty:'باطنة',area:'شبرا الخيمة',phone:'',note:''}); joinDone=signal(false);
  userEmail = signal(this.savedSession?.email || '');
  userName = signal(this.savedSession?.name || '');
  toast = signal(''); railIndex=signal(0); railSnap=signal(false); railPaused=signal(false); private railDir=1; private railTimer:any=null; private railAnimating=false; triageResult = signal<any>(null); emergency = signal(false);
  lang = signal<Lang>((localStorage.getItem('hayat-lang') as Lang) || 'ar');
  theme = signal<Theme>((localStorage.getItem('hayat-theme') as Theme) || 'light');
  donateAmount = signal(100); donateMethod = signal('instapay'); donorName=signal(''); donorPhone=signal(''); donorEmail=signal(''); donorAnon=signal(false); donatePurpose=signal('visit'); donateProcessing=signal(false); lastDonation=signal<any>(null); donations=signal<any[]>(JSON.parse(localStorage.getItem('hayat-donations')||'[]'));
  favs = signal<Set<number>>(new Set(JSON.parse(localStorage.getItem('hayat-favs')||'[]')));
  statDoctors = signal(0); statAreas = signal(0); statRating = signal(0);
  triageStep = signal(0); calDay=signal(0); phone=signal(''); reason=signal(''); lastBooking=signal<any>(null); calDays=[0,1,2,3,4,5,6,7,8,9,10,11,12,13]; bookedDays:number[]=[]; scrollPct = signal(0); showIntro = signal(!sessionStorage.getItem('hayat-splash-seen') && !matchMedia('(prefers-reduced-motion: reduce)').matches); soundOn = signal(false); heartBurst = signal(false); justBooked = signal(false);

  constructor() {
    const q = new URLSearchParams(location.search);
    const ql = q.get('lang'), qt = q.get('theme'), qv = q.get('view');
    if (ql === 'ar' || ql === 'en') this.lang.set(ql);
    if (qt === 'light' || qt === 'dark') this.theme.set(qt);
    if (qv && ['home', 'triage', 'reports', 'doctor', 'admin', 'donate','patient','success','auth'].includes(qv)) if(((qv==='patient'||qv==='reports')&&!this.loggedIn())||(qv==='admin'&&this.role()!=='admin')||(qv==='doctor'&&!['doctor','admin'].includes(this.role()))){this.pendingView.set(qv);this.view.set('auth');}else this.view.set(qv as any);
    this.applyPrefs(); this.newMath();
  }

  t(key: string) { return STR[key]?.[this.lang()] ?? key; }
  areaName(a: string) { return this.lang() === 'en' ? (AREA_EN[a] ?? translit(a||'')) : a; }
  resolveArea(v:string){const x=(v||'').trim();if(this.areas.includes(x))return x;const hit=this.areas.find(a=>(AREA_EN[a]??translit(a)).toLowerCase()===x.toLowerCase());return hit??x;}
  rep(r:any,k:string){return this.lang()==='en'?(REPORT_EN[r.title]?.[k]??translit(String(r[k]??''))):r[k];}
  specImg(s: string) { return SPEC_IMG[s] ?? ''; }
  specName(s: string) { return this.lang() === 'en' ? (SPEC_EN[s] ?? translit(s||'')) : s; }
  docName(n:string){if(this.lang()!=='en')return n;return DOC_EN[n]??('Dr. '+translit((n||'').replace(/^د\.\s*/,'')));}
  docBio(b:string){return this.lang()==='en'?(BIO_EN[b]??translit(b||'')):b;}
  docExp(e:string){if(this.lang()!=='en')return e;return e.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace('سنة خبرة','years experience').replace('خبرة موثقة','Verified experience').replace(/[\u0600-\u06FF]+/g,w=>translit(w));}
  docWait(w:string){if(this.lang()!=='en')return w;return w.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace('دقائق','min').replace('دقيقة','min');}
  slotLabel(sl:string){if(this.lang()!=='en')return sl;return sl.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace('النهاردة','Today').replace('بكرة','Tomorrow').replace(' ص',' AM').replace(' م',' PM');}
  num(n:any){return this.lang()==='en'?String(n).replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))):String(n);}
  triSymptom(tr:any){return this.lang()==='en'?(TRIAGE_EN[tr.symptom]?.[0]??tr.symptom):tr.symptom;}
  triNote(tr:any){return this.lang()==='en'?(TRIAGE_EN[tr.symptom]?.[1]??tr.note):tr.note;}
  // Booking calendar: next 14 days from today
  calDate(offset:number){const d=new Date();d.setDate(d.getDate()+offset);return d;}
  calDayNum(offset:number){return this.calDate(offset).getDate();}
  calWeekday(offset:number){return this.calDate(offset).toLocaleDateString(this.lang()==='ar'?'ar-EG':'en-GB',{weekday:'short'});}
  calMonthLabel(){const a=this.calDate(0),b=this.calDate(13);const f=(d:Date)=>d.toLocaleDateString(this.lang()==='ar'?'ar-EG':'en-GB',{month:'long',year:'numeric'});return f(a)===f(b)?f(a):f(a)+' – '+f(b);}
  bookingDateLabel(b:any){if(b?.dateISO)return new Date(b.dateISO).toLocaleDateString(this.lang()==='ar'?'ar-EG':'en-GB',{weekday:'short',day:'numeric',month:'long'});return (b?.day??'')+' '+this.t('dec2026');}
  nextBookingLabel(){const up=this.booked().filter((b:any)=>!b.dateISO||new Date(b.dateISO)>=new Date(new Date().toDateString())).sort((a:any,b:any)=>(a.dateISO||'').localeCompare(b.dateISO||''));return up.length?this.bookingDateLabel(up[0]):this.calDate(1).toLocaleDateString(this.lang()==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'long'});}
  daySlots(offset:number){const d=this.selected();const times=(d?.slots?.length?d.slots:['٦:٠٠ م']).map((x:string)=>x.replace(/^(النهاردة|بكرة)\s+/,''));
    const uniq=[...new Set(times)];const extra=['٠٩:٠٠ ص','١٠:٣٠ ص','١٢:٠٠ م','٠٤:٠٠ م','٠٧:٣٠ م'].filter(x=>!uniq.includes(x));
    return offset===0?uniq:[...uniq,...extra].slice(0,6);}
  openBooking(d:any){if(!this.loggedIn()){this.pendingDoctor.set(d);this.pendingView.set('home');this.showToast(this.lang()==='ar'?'سجل دخول الأول عشان تحجز باسمك':'Log in first to book under your name');this.go('auth');return;}
    this.selected.set(d);this.calDay.set(0);this.slot.set('');
    if(!this.patientName())this.patientName.set(this.userName());
    const me=this.authUsers().find(u=>u.email===this.userEmail()); if(me?.phone&&!this.phone())this.phone.set(me.phone);}
  closeBooking(){this.selected.set(null);this.slot.set('');}
  isPlaceholderPhone(ph:string){return /^0100000000\d$/.test(ph||'');}
  pickDay(offset:number){this.calDay.set(offset);this.slot.set('');}
  triageText=signal(''); triageError=signal(''); pendingDoctor=signal<any>(null); accountTab=signal('appointments'); donateLocked=signal(false); areaError=signal(''); analyzeTriage(){const raw=this.triageText().trim();const q=raw.toLowerCase();this.triageError.set('');
    const ar=this.lang()==='ar';
    if(raw.length<3||!/[\u0600-\u06FFa-z]/i.test(raw)){this.triageError.set(ar?'اكتب الأعراض بكلمات واضحة أو اختار كارت من تحت':'Describe your symptoms in clear words, or pick a card below');return;}
    // Negation: remove negated clauses so "مفيش وجع صدر" does not escalate
    const cleaned=q.replace(/(مفيش|ما فيش|لا يوجد|مش عندي|معنديش|بدون|من غير|no|not|without|denies|never)\s+[^،,.؛;]*/gi,' ');
    const emergencyKeys=['وجع صدر','ألم صدر','الم صدر','وجع في الصدر','ألم في الصدر','ضغط على الصدر','ضيق نفس','ضيق تنفس','مش قادر اتنفس','مش قادرة اتنفس','صعوبة في التنفس','نزيف شديد','فقدان وعي','فقدت الوعي','إغماء','اغماء','chest pain','chest pressure','difficulty breathing','shortness of breath',"can't breathe",'cannot breathe','heavy bleeding','fainting','passed out','unconscious'];
    if(emergencyKeys.some(k=>cleaned.includes(k))){this.emergency.set(true);this.triageResult.set(null);this.triageStep.set(1);
      setTimeout(()=>document.querySelector('.emergency-alert')?.scrollIntoView({behavior:'smooth',block:'center'}),80);return;}
    const map:[string[],string][]=[[ ['قلب','خفقان','نهجان','heart','palpitation'],'قلب'],[['بطن','حموضة','معدة','إسهال','stomach','acidity'],'باطنة'],[['طفل','سخن','كحة','child','fever'],'أطفال'],[['سنان','أسنان','ضرس','لثة','tooth'],'أسنان'],[['ضهر','ركبة','مفصل','عظام','back','knee'],'عظام'],[['جلد','حبوب','حساسية','شعر','skin','acne'],'جلدية'],[['حمل','نساء','ولادة','pregnan'],'نساء وتوليد'],[['عين','نظر','eye'],'عيون'],[['ودن','مناخير','زور','حلق','ear','throat'],'أنف وأذن']];
    const hit=map.find(m=>m[0].some(k=>cleaned.includes(k)));
    if(!hit){this.triageError.set(ar?'مش واضح التخصص من الكلام ده — اكتب العرض أوضح أو اختار أقرب كارت':'That was not clear enough — describe the symptom or pick the closest card');return;}
    const tr=this.triage.find((x:any)=>x.specialty===hit[1]); if(tr)this.pickTriage(tr);}
  settingsOpen=signal(false);
  downloadReport(r:any){const txt=`${this.lang()==='ar'?'Hayat | حياة':'Hayat'}\n${this.rep(r,'title')}\n${this.rep(r,'date')} · ${this.rep(r,'doctor')}\n\n${this.rep(r,'body')}\nRx: ${this.rep(r,'rx')}`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));a.download='hayat-'+this.rep(r,'title').replace(/[^\w\u0600-\u06FF]+/g,'-')+'.txt';a.click();URL.revokeObjectURL(a.href);this.showToast(this.lang()==='ar'?'اتنزل التقرير':'Report downloaded');}
  saveSettings(){const ar=this.lang()==='ar';
    if(this.userName().trim().length<3){this.showToast(ar?'اكتب اسم صحيح (3 حروف على الأقل)':'Enter a valid name');return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.userEmail().trim())){this.showToast(ar?'اكتب إيميل صحيح':'Enter a valid email');return;}
    if(!this.areas.includes(this.area())){this.showToast(ar?'اختار منطقة صح من القائمة':'Pick a valid area');return;}
    localStorage.setItem('hayat-settings',JSON.stringify({name:this.userName(),email:this.userEmail(),area:this.area(),lang:this.lang(),theme:this.theme()}));
    const sess={name:this.userName(),email:this.userEmail(),area:this.area(),role:this.role()};
    (localStorage.getItem('hayat-session')?localStorage:sessionStorage).setItem('hayat-session',JSON.stringify(sess));
    this.showToast(ar?'اتحفظت الإعدادات':'Settings saved');}


  applyPrefs() {
    const l = this.lang(), th = this.theme();
    document.documentElement.lang = l === 'ar' ? 'ar-EG' : 'en'; document.title=l==='ar'?'Hayat | حياة — عيادتك في منطقتك':'Hayat — Your clinic in your area';
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset['theme'] = th;
    localStorage.setItem('hayat-lang', l);
    localStorage.setItem('hayat-theme', th);
  }
  toggleLang() { this.lang.set(this.lang() === 'ar' ? 'en' : 'ar'); this.applyPrefs(); }
  toggleTheme() { this.theme.set(this.theme() === 'light' ? 'dark' : 'light'); this.applyPrefs(); }

  doctors = computed(() => {
    let list = this.allDoctors().filter((d:any) => d.verified && !d.hidden);
    if (!this.widened()) list = list.filter(d => d.area === this.area());
    if (this.specialty() !== 'الكل') list = list.filter(d => d.specialty === this.specialty());
    if (this.query()){const q=this.query().toLowerCase();list=list.filter(d=>d.name.includes(this.query())||d.specialty.includes(this.query())||(DOC_EN[d.name]||'').toLowerCase().includes(q)||(SPEC_EN[d.specialty]||'').toLowerCase().includes(q));}
    return [...list].sort((a,b)=>this.sort()==='fee'?a.fee-b.fee:this.sort()==='wait'?parseInt(a.wait.replace(/[^0-9]/g,''))||99-(parseInt(b.wait.replace(/[^0-9]/g,''))||99):this.sort()==='name'?a.name.localeCompare(b.name):b.rating-a.rating);
  });
  pickArea(a:string){ const v=this.resolveArea(a); if(this.areas.includes(v)){this.areaError.set('');this.setArea(v);} else if(a.trim().length>2) this.areaError.set(this.lang()==='ar'?'اختار منطقة من القائمة':'Pick an area from the list'); }
  clearFilters(){this.query.set('');this.specialty.set('الكل');this.widened.set(false);this.sort.set('rating');}
  railPages(){return Math.max(1,this.doctors().length-2);}
  railGo(i:number){const rail=document.getElementById('docRail');const card=rail?.querySelector('.lux-card') as HTMLElement|null;if(!rail||!card)return;const gap=parseFloat(getComputedStyle(rail).gap)||20;rail.scrollTo({left:i*(card.offsetWidth+gap)*(this.lang()==='ar'?-1:1),behavior:'smooth'});this.railIndex.set(i);}
  onRailScroll(){const rail=document.getElementById('docRail');const card=rail?.querySelector('.lux-card') as HTMLElement|null;if(!rail||!card)return;const gap=parseFloat(getComputedStyle(rail).gap)||20;this.railIndex.set(Math.min(this.railPages()-1,Math.round(Math.abs(rail.scrollLeft)/(card.offsetWidth+gap))));}
  setArea(a: string) { this.area.set(a); this.widened.set(false); localStorage.setItem('hayat-area',a); }
  locate(){
    if(!navigator.geolocation){ this.showToast(this.t('locateFail')); return; }
    this.locating.set(true);
    const centers:[string,number,number][]=[['شبرا الخيمة',30.125,31.243],['قليوب',30.179,31.205],['بنها',30.466,31.184],['القاهرة',30.044,31.236]];
    navigator.geolocation.getCurrentPosition(pos=>{
      this.locating.set(false);
      const {latitude:la,longitude:lo}=pos.coords;
      const dist=(a:number,b:number)=>{const R=6371,dLa=(a-la)*Math.PI/180,dLo=(b-lo)*Math.PI/180;const h=Math.sin(dLa/2)**2+Math.cos(la*Math.PI/180)*Math.cos(a*Math.PI/180)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
      const nearest=centers.map(c=>[c[0],dist(c[1],c[2])] as [string,number]).sort((x,y)=>x[1]-y[1])[0];
      this.setArea(nearest[0]);
      this.showToast(this.t('located')+' '+this.areaName(nearest[0])+' · '+nearest[1].toFixed(1)+' km');
      document.getElementById('doctors')?.scrollIntoView({behavior:'smooth'});
    },()=>{ this.locating.set(false); this.showToast(this.t('locateFail')); },{timeout:10000,maximumAge:300000});
  }
  railDisplayIndex=computed(()=>Math.min(this.railIndex(),this.doctors().length));
  railStep(step:number){
    const rail=document.getElementById('docRail'); if(!rail)return;
    const card=rail.querySelector('.lux-card') as HTMLElement|null; if(!card)return;
    const gap=parseFloat(getComputedStyle(rail).gap)||20;
    const delta=card.offsetWidth+gap, max=rail.scrollWidth-rail.clientWidth;
    if(step>0 && rail.scrollLeft>=max-4){ rail.scrollTo({left:0,behavior:'smooth'}); return; }
    if(step<0 && rail.scrollLeft<=4){ rail.scrollTo({left:max,behavior:'smooth'}); return; }
    rail.scrollBy({left:step*delta,behavior:'smooth'});
  }
  scrollRail(dir:number){this.railDir=dir>0?1:-1;this.railStep(this.railDir);this.startRailTimer();}
  startRailTimer(){
    clearInterval(this.railTimer);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    this.railTimer=setInterval(()=>{if(!this.railPaused()&&!document.hidden&&this.view()==='home')this.railStep(this.railDir);},3400);
  }
  ngOnDestroy(){clearInterval(this.railTimer);}
  pickTriage(t: any) { this.emergency.set(false); this.triageResult.set(t); this.triageStep.set(1); setTimeout(()=>document.querySelector('.report.result')?.scrollIntoView({behavior:'smooth',block:'center'}),80); }
  book() { if(!this.loggedIn()){this.pendingDoctor.set(this.selected());this.selected.set(null);this.go('auth');return;}
    if(!this.slot()){this.showToast(this.lang()==='ar'?'اختار اليوم والمعاد الأول':'Pick a day and time first');return;} if (!this.selected() || !this.patientName().trim()) { this.showToast(this.t('needName')); return; } if(!/^01\d{9}$/.test(this.phone().trim())){this.showToast(this.t('needPhone'));return;}
    const bk={owner:this.userEmail(),dateISO:this.calDate(this.calDay()).toISOString(),doctor:this.selected()!.name,specialty:this.selected()!.specialty,photo:this.selected()!.photo,slot:this.slot(),day:this.calDay(),name:this.patientName(),area:this.selected()!.area,fee:this.selected()!.fee,code:'H2026-'+Math.floor(10000+Math.random()*89999)}; this.booked.update(b=>[bk,...b]); const others=(()=>{try{return JSON.parse(localStorage.getItem('hayat-bookings')||'[]').filter((x:any)=>x.owner&&x.owner!==this.userEmail())}catch{return[]}})(); localStorage.setItem('hayat-bookings',JSON.stringify([...this.booked(),...others])); this.lastBooking.set(bk);
    this.showToast(this.t('bookedOk')); this.justBooked.set(true); this.selected.set(null); this.slot.set(''); this.view.set('success'); window.scrollTo({top:0});
  }
  private async hashPassword(password:string,salt:string){
    const data=new TextEncoder().encode(salt+':'+password);
    if(crypto?.subtle){ const buf=await crypto.subtle.digest('SHA-256',data);
      return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join(''); }
    let h=0; for(const b of data)h=(h*31+b)>>>0; return 'fallback-'+h.toString(16);
  }
  private authUsers():any[]{ try{ return JSON.parse(localStorage.getItem('hayat-users')||'[]'); }catch{ return []; } }
  private startSession(u:any){
    const sess={name:u.name,email:u.email,area:u.area||'',role:u.role||'patient'}; this.role.set(sess.role); if(u.area)this.setArea(u.area);
    (this.rememberMe()?localStorage:sessionStorage).setItem('hayat-session',JSON.stringify(sess));
    if(!this.rememberMe())localStorage.removeItem('hayat-session'); else sessionStorage.removeItem('hayat-session');
    this.userName.set(u.name); this.userEmail.set(u.email); this.loggedIn.set(true);
    this.authPassword.set(''); this.authConfirm.set('');
    this.showToast(this.lang()==='ar'?'أهلًا بيك في حياة':'Welcome to Hayat');
    try{this.booked.set(JSON.parse(localStorage.getItem('hayat-bookings')||'[]').filter((b:any)=>b.owner===sess.email));}catch{this.booked.set([]);}
    const dest=this.pendingView()||(sess.role==='admin'?'admin':sess.role==='doctor'?'doctor':'patient'); this.pendingView.set(''); this.go(dest);
    if(this.pendingDoctor()&&sess.role==='patient'){const d=this.pendingDoctor();this.pendingDoctor.set(null);setTimeout(()=>this.openBooking(d),120);}
  }
  async submitAuth(){
    if(this.authBusy())return;
    const ar=this.lang()==='ar', email=this.authEmail().trim().toLowerCase(), pw=this.authPassword();
    const err=(a:string,e:string)=>this.authError.set(ar?a:e);
    this.authError.set('');
    const isStaffLogin=this.authMode()==='login'&&['mohamed','mohamed@hayat.app','doctor@hayat.app'].includes(email);
    if(!isStaffLogin&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err('اكتب إيميل صحيح','Enter a valid email');return;}
    if(this.authMode()==='register'&&['mohamed@hayat.app','doctor@hayat.app'].includes(email)){err('الإيميل ده محجوز','This email is reserved');return;}
    if(pw.length<8){err('الباسورد 8 حروف على الأقل','Password must be at least 8 characters');return;}
    if(this.turnstileKey){ if(!this.turnstileToken()){err('أكد إنك مش روبوت الأول','Please complete the human check first');return;} }
    else if(!this.humanChecked()||Number(this.mathAnswer())!==this.mathA()+this.mathB()){err('أكد إنك مش روبوت وحل السؤال الحسابي صح','Confirm you are human and solve the math question');this.newMath();this.mathAnswer.set('');return;}
    const users=this.authUsers(), existing=users.find(u=>u.email===email);
    this.authBusy.set(true);
    try{
      if(this.authMode()==='register'){
        const name=this.authName().trim(), age=Number(this.authAge()), phone=this.authPhone().trim();
        if(name.length<3){err('اكتب اسمك الكامل (3 حروف على الأقل)','Enter your full name (at least 3 characters)');return;}
        if(!Number.isInteger(age)||age<1||age>120){err('اكتب عمر صحيح','Enter a valid age');return;}
        if(!['ذكر','أنثى'].includes(this.authGender())){err('اختر النوع','Select gender');return;}
        if(!this.areas.includes(this.authArea())){err('اختر المنطقة','Select your area');return;}
        if(!/^01\d{9}$/.test(phone)){err('اكتب رقم موبايل صحيح 11 رقم يبدأ بـ01','Enter a valid 11-digit mobile starting 01');return;}
        if(pw!==this.authConfirm()){err('تأكيد الباسورد مش زي الباسورد','Password confirmation does not match');return;}
        if(existing){err('الإيميل ده مسجل قبل كده — سجل دخول بيه','This email is already registered — log in with it');return;}
        const salt=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
        const user={name,age,phone,gender:this.authGender(),area:this.authArea(),email,salt,hash:await this.hashPassword(pw,salt),created:new Date().toISOString()};
        localStorage.setItem('hayat-users',JSON.stringify([...users,user]));
        this.startSession(user);
      }else if(isStaffLogin){
        const staff=email==='doctor@hayat.app'
          ?{name:'د. أحمد محمد علي',email,role:'doctor',salt:'f524befbd0a9e1985a2336ff6a06cf38',hash:'9f641339578545cf7dae9ecdd5860ccf1b667ecbfc015418011d3f04a343be4d'}
          :{name:'Mohamed Reda',email:'mohamed@hayat.app',role:'admin',salt:'1b0342ff2d571b12833ebf94d2313e89',hash:'c3889e418308f2a6e5837aa2affc17d76df61a955a4c3fbb021b10e822d38008'};
        if(await this.hashPassword(pw,staff.salt)!==staff.hash){err('الباسورد غلط — جرّب تاني','Wrong password — try again');return;}
        this.startSession(staff);
      }else{
        if(!existing){err('مفيش حساب بالإيميل ده — اعمل حساب جديد','No account with this email — create one');return;}
        if(await this.hashPassword(pw,existing.salt)!==existing.hash){err('الباسورد غلط — جرّب تاني','Wrong password — try again');return;}
        this.startSession(existing);
      }
    }finally{this.authBusy.set(false);}
  }
  switchAuth(mode:'login'|'register'){ this.authMode.set(mode); this.authError.set(''); this.authPassword.set(''); this.authConfirm.set(''); this.humanChecked.set(false); this.mathAnswer.set(''); this.newMath(); setTimeout(()=>this.renderTurnstile(),60); }
  newMath(){ this.mathA.set(2+Math.floor(Math.random()*8)); this.mathB.set(1+Math.floor(Math.random()*9)); }
  renderTurnstile(){ if(!this.turnstileKey)return; const w=window as any;
    const draw=()=>{ const el=document.getElementById('turnstile-box'); if(el&&w.turnstile&&!el.hasChildNodes())
      w.turnstile.render(el,{sitekey:this.turnstileKey,callback:(tok:string)=>this.turnstileToken.set(tok),'expired-callback':()=>this.turnstileToken.set('')}); };
    if(w.turnstile){draw();return;}
    const sc=document.createElement('script'); sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.async=true; sc.onload=draw; document.head.appendChild(sc); }

  private saveDoctors(){ localStorage.setItem('hayat-doctors',JSON.stringify(this.allDoctors())); }
  setDoc(k:string,v:any){ this.docForm.update(f=>({...f,[k]:v})); }
  setJoin(k:string,v:any){ this.joinForm.update(f=>({...f,[k]:v})); }
  resetDocForm(){ this.editingId.set(null); this.docForm.set({name:'',specialty:'باطنة',area:'شبرا الخيمة',district:'',fee:'',exp:'',bio:'',phone:'',photo:''}); }
  editDoctor(d:any){ this.editingId.set(d.id); this.docForm.set({name:d.name,specialty:d.specialty,area:d.area,district:d.district||'',fee:d.fee,exp:d.exp||'',bio:d.bio||'',phone:d.phone||'',photo:d.photo||''}); document.getElementById('admin-doc-form')?.scrollIntoView({behavior:'smooth'}); }
  saveDoctor(){ const f=this.docForm(), ar=this.lang()==='ar';
    if(!this.areas.includes(f.area)){ this.showToast(ar?'اختار منطقة صح من القائمة':'Pick a valid area from the list'); return; }
    if(!f.name?.trim()||!(Number(f.fee)>0)){ this.showToast(ar?'اكتب اسم الدكتور وسعر الكشف':'Enter doctor name and fee'); return; }
    if(f.phone&&!/^01\d{9}$/.test(f.phone.trim())){ this.showToast(this.t('needPhone')); return; }
    const base:any={name:f.name.trim(),specialty:f.specialty,area:f.area,district:f.district?.trim()||f.area,fee:Number(f.fee),exp:f.exp?.trim()||(ar?'خبرة موثقة':'Verified experience'),bio:f.bio?.trim()||'',phone:f.phone?.trim()||'',photo:f.photo?.trim()||'doctors/doc1.svg',verified:true};
    if(this.editingId()){ this.allDoctors.update(ds=>ds.map(d=>d.id===this.editingId()?{...d,...base}:d)); this.showToast(ar?'اتعدل الدكتور':'Doctor updated'); }
    else{ const id=Math.max(0,...this.allDoctors().map(d=>d.id))+1;
      this.allDoctors.update(ds=>[{id,rating:5,reviews:0,wait:ar?'١٥ دقيقة':'15 min',slots:['النهاردة ٦:٠٠ م','بكرة ٥:٠٠ م'],...base},...ds]);
      this.showToast(ar?'اتضاف الدكتور وظهر في الموقع':'Doctor added and live on site'); }
    this.saveDoctors(); this.resetDocForm(); }
  deleteDoctor(d:any){ if(!confirm(this.lang()==='ar'?`حذف ${d.name} نهائيًا؟`:`Delete ${d.name}?`))return;
    this.allDoctors.update(ds=>ds.filter(x=>x.id!==d.id)); this.saveDoctors(); this.showToast(this.lang()==='ar'?'اتحذف الدكتور':'Doctor deleted'); }
  toggleHideDoctor(d:any){ this.allDoctors.update(ds=>ds.map(x=>x.id===d.id?{...x,hidden:!(x as any).hidden}:x)); this.saveDoctors(); }
  submitJoin(){ const f=this.joinForm(), ar=this.lang()==='ar';
    if(!this.areas.includes(f.area)){ this.showToast(ar?'اختار منطقة صح من القائمة':'Pick a valid area from the list'); return; }
    if(!f.name?.trim()){ this.showToast(ar?'اكتب اسمك':'Enter your name'); return; }
    if(!/^01\d{9}$/.test((f.phone||'').trim())){ this.showToast(this.t('needPhone')); return; }
    const req={id:Date.now(),...f,name:f.name.trim(),phone:f.phone.trim(),date:new Date().toISOString(),status:'pending'};
    this.joinRequests.update(r=>[req,...r]); localStorage.setItem('hayat-join-requests',JSON.stringify(this.joinRequests()));
    this.joinDone.set(true); this.showToast(ar?'وصل طلبك للأدمن — هيتواصل معاك للتوثيق':'Request sent to admin for verification'); }
  joinWhatsApp(){ const f=this.joinForm();
    const msg=this.lang()==='ar'?`أهلًا، أنا ${f.name||'دكتور'} — تخصص ${f.specialty} في ${f.area}. عاوز أنضم لمنصة حياة وأتوثق بكارنيه النقابة. رقمي ${f.phone||''}`:`Hello, I am ${f.name||'a doctor'} (${this.specName(f.specialty)}, ${this.areaName(f.area)}). I want to join Hayat and verify with my syndicate card. My number ${f.phone||''}`;
    return 'https://wa.me/201124074802?text='+encodeURIComponent(msg); }
  approveJoin(r:any){ const id=Math.max(0,...this.allDoctors().map(d=>d.id))+1;
    this.allDoctors.update(ds=>[{id,name:r.name.startsWith('د.')?r.name:'د. '+r.name,specialty:r.specialty,area:r.area,district:r.area,fee:250,rating:5,reviews:0,wait:'١٥ دقيقة',phone:r.phone,verified:true,photo:'doctors/doc1.svg',exp:'خبرة موثقة',slots:['النهاردة ٦:٠٠ م','بكرة ٥:٠٠ م'],bio:r.note||''},...ds]);
    this.saveDoctors(); this.joinRequests.update(rs=>rs.filter(x=>x.id!==r.id));
    localStorage.setItem('hayat-join-requests',JSON.stringify(this.joinRequests()));
    this.showToast(this.lang()==='ar'?'اتقبل الدكتور وظهر في الموقع — عدّل سعره وبياناته من القائمة':'Doctor approved and live — edit fee/details in the list'); }
  rejectJoin(r:any){ this.joinRequests.update(rs=>rs.filter(x=>x.id!==r.id));
    localStorage.setItem('hayat-join-requests',JSON.stringify(this.joinRequests())); }
  cancelBooking(code:string){ this.booked.update(b=>b.filter((x:any)=>x.code!==code)); localStorage.setItem('hayat-bookings',JSON.stringify(this.booked())); this.showToast(this.t('cancelled')); }
  setDonateAmount(v:any){const n=Number(v);this.donateAmount.set(isFinite(n)?Math.max(0,Math.round(n)):0);this.donateLocked.set(false);this.lastDonation.set(null);}
  setAnon(v:boolean){this.donorAnon.set(v);if(v)this.donorName.set('');}
  donate() { if(this.donateProcessing()||this.donateLocked())return;
    const amt=Number(this.donateAmount());
    if(!isFinite(amt)||amt<10){this.showToast(this.t('needAmount'));return;}
    if(!/^01\d{9}$/.test(this.donorPhone().trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.donorEmail().trim())){this.showToast(this.lang()==='ar'?'اكتب رقم موبايل أو إيميل صحيح عشان نبعتلك الإيصال':'Enter a valid mobile or email for your receipt');return;}
    if(this.donorPhone().trim() && !/^01\d{9}$/.test(this.donorPhone().trim())){this.showToast(this.t('needDonorPhone'));return;}
    this.donateProcessing.set(true);
    setTimeout(()=>{
      this.donateProcessing.set(false); this.heartBurst.set(true); setTimeout(()=>this.heartBurst.set(false),1200);
      const ref='HYT-DON-'+Date.now().toString(36).toUpperCase()+'-'+Math.floor(1000+Math.random()*9000);
      const rec={ref,amount:amt,method:this.donateMethod(),purpose:this.donatePurpose(),name:this.donorAnon()?'':this.donorName().trim(),phone:this.donorPhone().trim(),email:this.donorEmail().trim(),date:new Date().toISOString(),status:'pending_gateway'};
      this.donateLocked.set(true); this.lastDonation.set(rec); this.donations.update(d=>[rec,...d]); localStorage.setItem('hayat-donations',JSON.stringify(this.donations()));
      this.showToast(this.t('donateThanks'));
      setTimeout(()=>document.querySelector('.donate-receipt')?.scrollIntoView({behavior:'smooth',block:'center'}),80);
    },1100);
  }
  methodLabel(m:string){return ({instapay:'InstaPay',vodafone:'Vodafone Cash',fawry:'Fawry',card:'Paymob · Card'} as any)[m]||m;}
  purposeLabel(p:string){return this.t(p==='visit'?'purposeVisit':p==='platform'?'purposePlatform':'purposeVerify');}
  copyAccount(){navigator.clipboard?.writeText('01124074802'); this.showToast(this.t('accountCopied'));} copyRef(){const r=this.lastDonation()?.ref; if(r){navigator.clipboard?.writeText(r); this.showToast(this.t('copied'));}}
  downloadReceipt(){const r=this.lastDonation(); if(!r)return; const txt=`${this.lang()==='ar'?'Hayat | حياة':'Hayat'}\n${this.t('receipt')}\n${this.t('refNo')}: ${r.ref}\n${this.t('total')}: ${r.amount} EGP\n${this.t('donateMethod')}: ${this.methodLabel(r.method)}\n${this.t('purpose')}: ${this.purposeLabel(r.purpose)}\n${this.t('statusPending')}\n${new Date(r.date).toLocaleString(this.lang()==='ar'?'ar-EG':'en-GB')}`; const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'})); a.download=r.ref+'.txt'; a.click(); URL.revokeObjectURL(a.href);}
  newDonation(){this.donateLocked.set(false);this.lastDonation.set(null); window.scrollTo({top:0,behavior:'smooth'});}
  pickSpecialty(sp:string){ this.specialty.set(sp); document.getElementById('doctors')?.scrollIntoView({behavior:'smooth',block:'start'}); }
  @HostListener('window:scroll') onScroll(){ const h=document.documentElement; const max=h.scrollHeight-h.clientHeight; this.scrollPct.set(max>0?Math.min(100,h.scrollTop/max*100):0); }
  go(v: any) { if(((v==='patient'||v==='reports')&&!this.loggedIn())||(v==='admin'&&this.role()!=='admin')||(v==='doctor'&&!['doctor','admin'].includes(this.role()))){this.pendingView.set(v);v='auth';} this.view.set(v); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(()=>this.observeReveals(),60); }
  openAccount(){ this.go(this.loggedIn()?'patient':'auth'); }
  openAuth(mode:'login'|'register'){ this.switchAuth(mode); this.go('auth'); setTimeout(()=>this.renderTurnstile(),80); }
  logout(){ localStorage.removeItem('hayat-session'); sessionStorage.removeItem('hayat-session');
    this.loggedIn.set(false); this.booked.set([]); this.lastBooking.set(null); this.role.set('patient'); this.userEmail.set(''); this.userName.set(''); this.authPassword.set(''); this.go('home'); }
  ngAfterViewInit(){ addEventListener('online',()=>this.online.set(true)); addEventListener('offline',()=>this.online.set(false)); this.observeReveals(); this.animateCounters(); this.startRailTimer(); setTimeout(()=>this.skipIntro(),2200); }
  skipIntro(){this.showIntro.set(false);sessionStorage.setItem('hayat-splash-seen','1');}
  toggleIntroSound(){ this.soundOn.update(v=>!v); if(!this.soundOn()) return;
    try{ const ctx=new AudioContext(); const t0=ctx.currentTime;
      [0,.28].forEach((d,i)=>{ const o=ctx.createOscillator(),g=ctx.createGain(); o.type='sine'; o.frequency.value=i?55:65;
        g.gain.setValueAtTime(.0001,t0+d); g.gain.exponentialRampToValueAtTime(.22,t0+d+.03); g.gain.exponentialRampToValueAtTime(.0001,t0+d+.22);
        o.connect(g).connect(ctx.destination); o.start(t0+d); o.stop(t0+d+.25); });
      const o=ctx.createOscillator(),g=ctx.createGain(); o.type='sine'; o.frequency.value=880;
      g.gain.setValueAtTime(.0001,t0+.55); g.gain.exponentialRampToValueAtTime(.06,t0+.62); g.gain.exponentialRampToValueAtTime(.0001,t0+1.1);
      o.connect(g).connect(ctx.destination); o.start(t0+.55); o.stop(t0+1.15);
    }catch(e){} }
  private revealIo?: IntersectionObserver;
  observeReveals(){
    if(!this.revealIo){
      this.revealIo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');this.revealIo?.unobserve(e.target);}}),{threshold:.06,rootMargin:'0px 0px 40px 0px'});
      // Any reveal element added later (search/filter/view change) gets observed automatically
      new MutationObserver(()=>this.tagReveals())
        .observe(document.body,{childList:true,subtree:true});
    }
    this.tagReveals();
  }
  // Site has a soul: every page/section/card/heading gathers in on scroll,
  // alternating right/left/top/zoom with a gentle stagger — premium, not chaotic.
  private tagReveals(){
    const dirs=['reveal-start','reveal-end','reveal-up','reveal-top','reveal-zoom'];
    const sel='.main h1,.main h2,.main h3,.main h4,.main p,.main button,.main input,.main select,.main textarea,.main label,.main img,.main a,.main li,.hero-copy,.hero-visual,.trust-strip,.lux-panel,.sec-head,.spec-tile,.row,.snap-wrap,.how,.step,.join-doc,.faq,.faq-item,.donate-banner,.rich-footer,.triage-hero,.triage-alert,.sym-card,.triage-result,.report,.pdf-card,.dash-card,.patient-head,.patient-stats>div,.settings-panel,.admin-row,.donate-card,.auth-shell,.success-card,.empty,.sub-h,.chip,.badge,.stat,.card,.lux-card';
    let i=0;
    document.querySelectorAll(sel).forEach(el=>{
      if(el.classList.contains('reveal')||el.closest('.modal,.sheet,.toast,.intro,.snap-rail,.top'))return;
      el.classList.add('reveal',dirs[i%dirs.length]);
      const sib=el.parentElement?Array.from(el.parentElement.children).indexOf(el):0;
      (el as HTMLElement).style.setProperty('--d',`${Math.min(sib,6)*110}ms`); i++;
    });
    document.querySelectorAll('.reveal:not(.in)').forEach(el=>this.revealIo?.observe(el));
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
