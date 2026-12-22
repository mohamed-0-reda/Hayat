// Demo data layer — structured 1:1 with supabase/migrations schema.
// Swap these arrays for Supabase queries (doctors/appointments/reports tables)
// when the Hayat Supabase project is created. Demo doctors are labelled in UI.
export interface Doctor{id:number;name:string;specialty:string;area:string;district:string;fee:number;rating:number;reviews:number;wait:string;phone:string;verified:boolean;photo:string;exp:string;slots:string[];bio:string;hidden?:boolean}
export const AREAS=['شبرا الخيمة','القاهرة','بنها','قليوب'];
export const SPEC_IMG:Record<string,string>={'قلب':'specialties/heart.svg','باطنة':'specialties/internal.svg','أطفال':'specialties/kids.svg','أسنان':'specialties/teeth.svg','عظام':'specialties/bones.svg','جلدية':'specialties/skin.svg','نساء وتوليد':'specialties/women.svg','عيون':'specialties/eyes.svg','أنف وأذن':'specialties/ent.svg'};
export const SPECIALTIES=['الكل','قلب','باطنة','أطفال','أسنان','عظام','جلدية','نساء وتوليد','عيون','أنف وأذن'];
export const DOCTORS:Doctor[]=[
{id:1,name:'د. أحمد سامي',specialty:'باطنة',area:'شبرا الخيمة',district:'بهتيم',fee:250,rating:4.8,reviews:214,wait:'٢٠ دقيقة',phone:'01000000001',verified:true,photo:'doctors/doc5.svg',exp:'9 سنة خبرة',slots:['النهاردة ٦:٠٠ م','النهاردة ٧:٣٠ م','بكرة ٥:٠٠ م'],bio:'استشاري باطنة وجهاز هضمي'},
{id:2,name:'د. مريم خالد',specialty:'أطفال',area:'شبرا الخيمة',district:'مسطرد',fee:200,rating:4.9,reviews:327,wait:'١٠ دقائق',phone:'01000000002',verified:true,photo:'doctors/doc6.svg',exp:'10 سنة خبرة',slots:['النهاردة ٥:٣٠ م','بكرة ٤:٠٠ م','بكرة ٦:٠٠ م'],bio:'أخصائية طب الأطفال وحديثي الولادة'},
{id:3,name:'د. كريم عادل',specialty:'أسنان',area:'شبرا الخيمة',district:'الشارع الجديد',fee:300,rating:4.7,reviews:156,wait:'١٥ دقيقة',phone:'01000000003',verified:true,photo:'doctors/doc7.svg',exp:'11 سنة خبرة',slots:['النهاردة ٨:٠٠ م','بكرة ٧:٠٠ م'],bio:'زراعة وتجميل الأسنان'},
{id:4,name:'د. سارة محمود',specialty:'جلدية',area:'شبرا الخيمة',district:'بهتيم',fee:280,rating:4.8,reviews:189,wait:'٢٥ دقيقة',phone:'01000000004',verified:true,photo:'doctors/doc8.svg',exp:'12 سنة خبرة',slots:['بكرة ٣:٠٠ م','بكرة ٥:٣٠ م'],bio:'جلدية وتجميل وليزر'},
{id:5,name:'د. عمر فاروق',specialty:'عظام',area:'شبرا الخيمة',district:'مسطرد',fee:350,rating:4.6,reviews:98,wait:'٣٠ دقيقة',phone:'01000000005',verified:true,photo:'doctors/doc2.svg',exp:'13 سنة خبرة',slots:['النهاردة ٧:٠٠ م','بكرة ٨:٠٠ م'],bio:'جراحة عظام ومفاصل'},
{id:6,name:'د. هبة ناصر',specialty:'نساء وتوليد',area:'شبرا الخيمة',district:'الشارع الجديد',fee:320,rating:4.9,reviews:402,wait:'٢٠ دقيقة',phone:'01000000006',verified:true,photo:'doctors/doc3.svg',exp:'14 سنة خبرة',slots:['النهاردة ٤:٣٠ م','بكرة ٤:٣٠ م'],bio:'متابعة حمل وولادة'},
{id:7,name:'د. يوسف حاتم',specialty:'عيون',area:'القاهرة',district:'مدينة نصر',fee:400,rating:4.8,reviews:260,wait:'١٥ دقيقة',phone:'01000000007',verified:true,photo:'doctors/doc4.svg',exp:'15 سنة خبرة',slots:['بكرة ٦:٠٠ م'],bio:'ليزك ومياه بيضاء'},
{id:8,name:'د. نورهان علي',specialty:'أنف وأذن',area:'بنها',district:'وسط البلد',fee:220,rating:4.5,reviews:76,wait:'١٠ دقائق',phone:'01000000008',verified:false,photo:'doctors/doc1.svg',exp:'16 سنة خبرة',slots:['بكرة ٥:٠٠ م'],bio:'أنف وأذن وحنجرة'},
{id:9,name:'د. أحمد محمد علي',specialty:'قلب',area:'شبرا الخيمة',district:'المنشية',fee:350,rating:4.9,reviews:12500,wait:'١٥ دقيقة',phone:'01000000009',verified:true,photo:'doctors/hero-doctor.svg',exp:'٢٠ سنة خبرة',slots:['٠٩:٠٠ ص','١٠:٠٠ ص','١٠:٠٠ م'],bio:'استشاري أمراض القلب والضغط، خبرة أكثر من ٢٠ سنة في تشخيص وعلاج أمراض القلب'},
];
export const TRIAGE:{symptom:string;specialty:string;note:string}[]=[
{symptom:'خفقان / نهجان مع المجهود',specialty:'قلب',note:'خد رسم قلب أو إيكو قديم لو موجود'},
{symptom:'وجع بطن / حموضة / إسهال',specialty:'باطنة',note:'جهّز قائمة بالأدوية اللي بتاخدها'},
{symptom:'طفل سخن / كحة / رضاعة',specialty:'أطفال',note:'خد دفتر تطعيمات الطفل معاك'},
{symptom:'وجع سنان / لثة',specialty:'أسنان',note:'متاخدش مسكنات قوية قبل الكشف بساعتين'},
{symptom:'وجع ضهر / ركبة / مفاصل',specialty:'عظام',note:'خد أي أشعة قديمة معاك'},
{symptom:'حبوب / حساسية / شعر',specialty:'جلدية',note:'متحطش كريمات قبل الكشف'},
{symptom:'حمل / متابعة نساء',specialty:'نساء وتوليد',note:'خد تحاليل الحمل السابقة'},
{symptom:'ضعف نظر / وجع عين',specialty:'عيون',note:'خد نضارتك الحالية معاك'},
{symptom:'ودن / مناخير / زور',specialty:'أنف وأذن',note:'اكتب من إمتى الأعراض بدأت'},
];
export const REPORTS=[
{date:'١٥ ديسمبر ٢٠٢٦',doctor:'د. أحمد سامي — باطنة',title:'تقرير كشف ومتابعة',body:'الضغط مستقر. استمر على العلاج الحالي، وقلل الملح. متابعة بعد أسبوعين مع تحليل وظائف كلى.',rx:'كونكور ٥ مجم — قرص صباحًا · أوميز ٢٠ — قبل الفطار'},
{date:'٢٨ نوفمبر ٢٠٢٦',doctor:'د. مريم خالد — أطفال',title:'تقرير متابعة طفل',body:'النمو طبيعي والوزن في المعدل. التطعيم الجاي بعد شهر.',rx:'فيتامين د — ٤ نقط يوميًا'},
];
