/* Retrovo Studio (Heliopolis) - demo content. English opens first.
   Photos: Retrovo's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const ROOMS = [{ id: 'white', ar: 'الأوضة البيضا', en: 'White Room' }, { id: 'retro', ar: 'الأوضة الريترو', en: 'Retro Room' }, { id: 'green', ar: 'أوضة النباتات', en: 'Garden Room' }, { id: 'hall', ar: 'قاعة الورش', en: 'Workshop Hall' }];
const C = {
 key: 'rv', lang: 'en',
 name: { ar: 'ريتروفو ستوديو', en: 'Retrovo Studio' }, sub: { ar: 'ستوديو تصوير ومساحة إبداعية', en: 'Photo studio & creative space' },
 title: { ar: 'ريتروفو ستوديو | تأجير ستوديو تصوير في مصر الجديدة', en: 'Retrovo Studio | Photo studio rental in Heliopolis' },
 phone: '01221358881', phoneShow: '012 2135 8881', wa: '201221358881',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Retrovo+Studio+Heliopolis']],
 rating: '4.7', ratingTxt: { ar: '53 تقييمًا على جوجل', en: '53 Google reviews' },
 stats: [{ v: '4.7', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '4', ar: 'مساحات مختلفة', en: 'different spaces' }, { v: '9–12', ar: 'كل يوم', en: 'every day' }, { v: '1h+', ar: 'احجز بالساعة', en: 'book by the hour' }],
 marquee: { ar: ['جلسات تصوير', 'صناعة محتوى', 'ريلز', 'تصوير منتجات', 'ورش', 'بودكاست', 'صديق للحيوانات', 'مطبخ مفتوح'], en: ['Photo shoots', 'Content days', 'Reels', 'Product shoots', 'Workshops', 'Podcasts', 'Pet friendly', 'Help-yourself kitchen'] },
 hero: { mode: 'cine', wide: 'model-w', v: ['photog', 'lights', 'pose'] },
 cats: [{ id: 'shoot', ar: 'التصوير', en: 'Shoots' }, { id: 'create', ar: 'المحتوى والورش', en: 'Content & workshops' }],
 services: [
  { id: 'photo', cat: 'shoot', v: 'model', ar: 'جلسة تصوير بالساعة', en: 'Photo shoot by the hour', dAr: 'أوضة متجهزة بديكور وإضاءة، تيجي بالكاميرا بتاعتك وتبدأ على طول.', dEn: 'A styled room with light, ready the minute you walk in with your camera.', meta: [{ ar: 'من ساعة', en: 'From 1 hour' }], incAr: ['أوضة بديكور مختلف', 'إضاءة طبيعية وستوديو', 'مكان تغيير هدوم'], incEn: ['A uniquely styled room', 'Natural and studio light', 'Changing area'] },
  { id: 'product', cat: 'shoot', v: 'lights', ar: 'تصوير منتجات', en: 'Product shoots', dAr: 'خلفيات وترابيزات وإضاءة لتصوير منتجات البراند بتاعك.', dEn: 'Backdrops, tables and light for your brand\'s product photos.', meta: [{ ar: 'للبراندات', en: 'For brands' }], incAr: ['خلفيات بألوان', 'ترابيزة تصوير', 'إضاءة'], incEn: ['Coloured backdrops', 'Shooting table', 'Lighting'] },
  { id: 'family', cat: 'shoot', v: 'baby', ar: 'عائلة ونيوبورن', en: 'Family & newborn', dAr: 'مكان هادي ودافي لجلسات العيلة والبيبي.', dEn: 'A calm, warm space for family and baby sessions.', meta: [{ ar: 'هادي ونظيف', en: 'Calm and clean' }], incAr: ['أوضة دافية', 'ركن للأم والبيبي', 'مطبخ للمشروبات'], incEn: ['Warm room', 'Corner for mum and baby', 'Kitchen for drinks'] },
  { id: 'content', cat: 'create', v: 'camera', ar: 'يوم صناعة محتوى', en: 'Content creator day', dAr: 'صوّر ريلز وفيديوهات في كذا ديكور في نفس اليوم.', dEn: 'Film reels and videos in several sets on the same day.', meta: [{ ar: 'كذا أوضة', en: 'Several sets' }], incAr: ['تنقل بين الأوض', 'واي فاي', 'كوفي من المطبخ'], incEn: ['Move between rooms', 'Wi-Fi', 'Coffee from the kitchen'] },
  { id: 'workshop', cat: 'create', v: 'booth', ar: 'ورش وتجمعات صغيرة', en: 'Workshops & small events', dAr: 'قاعة لورش الرسم والكتابة والتدريب والجلسات الصغيرة.', dEn: 'A hall for art, writing and training workshops and small gatherings.', meta: [{ ar: 'حتى 20 شخص', en: 'Up to 20 people' }], incAr: ['كراسي وترابيزات', 'شاشة', 'مطبخ وأكل بالطلب'], incEn: ['Chairs and tables', 'Screen', 'Kitchen, food on order'] },
  { id: 'podcast', cat: 'create', v: 'vintage', ar: 'بودكاست ومقابلات', en: 'Podcasts & interviews', dAr: 'ركن هادي بديكور ريترو لتصوير بودكاست أو مقابلة.', dEn: 'A quiet retro corner to film a podcast or an interview.', meta: [{ ar: 'هادي', en: 'Quiet' }], incAr: ['ديكور ريترو', 'كراسي مريحة', 'إضاءة'], incEn: ['Retro set', 'Comfy chairs', 'Lighting'] }
 ],
 works: [
  { v: 'photog', ar: 'المصورين', en: 'Photographers', sAr: 'كل حاجة جاهزة', sEn: 'Everything ready' },
  { v: 'shoot', ar: 'الجلسة', en: 'The session', sAr: 'إضاءة مظبوطة', sEn: 'Light done right' },
  { v: 'pose', ar: 'الموديل', en: 'On set', sAr: 'ديكورات مختلفة', sEn: 'Different sets' },
  { v: 'camera', ar: 'المحتوى', en: 'Content', sAr: 'ريلز في يوم', sEn: 'Reels in a day' },
  { v: 'lights', ar: 'الإضاءة', en: 'Lighting', sAr: 'ستوديو كامل', sEn: 'Full studio' },
  { v: 'vintage', ar: 'الريترو', en: 'Retro', sAr: 'روح المكان', sEn: 'The soul of the place' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'ريتروفو', en: 'Retrovo' }, { img: 'media/g1.jpg' }, { img: 'media/g2.jpg', ar: 'الأوض', en: 'The rooms' }, { img: 'media/g3.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g5.jpg', ar: 'تفاصيل', en: 'Details' }, { img: 'media/g6.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'كذا أوضة بكذا ستايل', en: 'Many rooms, many styles', dAr: 'زوارنا بيقولوا: أوض كتير لاستخدامات مختلفة وكلها متزينة حلو.', dEn: 'Guests say it: many rooms for different uses, all beautifully decorated.' },
  { ar: 'هادي ومريح', en: 'Calm and comfortable', dAr: 'مكان هادي يساعدك تركز وتبدع، مهما كان شغلك.', dEn: 'A quiet place that helps you focus and create, whatever you do.' },
  { ar: 'مطبخ مفتوح', en: 'Help-yourself kitchen', dAr: 'مشروبات من المطبخ بنفسك، وأكل بالطلب لو جعت.', dEn: 'Grab a drink from the kitchen, or order food if you get hungry.' },
  { ar: 'صديق للحيوانات', en: 'Pet friendly', dAr: 'هات كلبك معاك، وهيلاقي صاحب جديد: ريفو.', dEn: 'Bring your dog. He will make a new friend: Revo.' }
 ],
 reviews: [
  { n: 'Omar Hamed', native: true, en: 'Upon entering the space, you are greeted with a warm and inviting atmosphere. Whether you are a photographer, painter, writer or entrepreneur, this studio provides the ideal setting to bring your vision to life.', ar: 'أول ما تدخل المكان تحس بجو دافي ومرحب. سواء مصور أو رسام أو كاتب أو صاحب بيزنس، الستوديو ده هو المكان المثالي إنك تحقق فكرتك.' },
  { n: 'Merna Nagy', native: true, en: 'A charming, calm place with many rooms for different functions. All of them are well decorated. Nice people. There is a kitchen with a help-yourself service. Recommend.', ar: 'مكان لطيف وهادي فيه أوض كتير لاستخدامات مختلفة وكلها متزينة حلو. ناس لطاف، وفيه مطبخ تخدم نفسك فيه. أنصح بيه.' },
  { n: 'Slma Saeed', native: true, en: 'The place is very nice, quiet and comfortable. The staff is nice. There is also a cute dog called Revo. I highly recommend visiting this place.', ar: 'المكان حلو جدًا وهادي ومريح، والناس لطاف. وفيه كلب جميل اسمه ريفو. أنصح جدًا بزيارته.' },
  { n: 'Mariam Hamdi', native: true, en: 'Amazing place, very chill vibes, pet friendly. My dog made a friend and we will be visiting again.', ar: 'مكان رائع وجوه هادي جدًا ومرحب بالحيوانات. كلبي عمل صاحب جديد وهنرجع تاني.' }
 ],
 visit: { addr: { ar: '8 شارع عثمان بن عفان، ميدان صلاح الدين، مصر الجديدة', en: '8 Othman Ebn Affan St, Salah El Din Sq, Heliopolis, Cairo' }, hours: { ar: 'كل يوم من 9 الصبح لـ 12 بالليل', en: 'Every day, 9 AM to midnight' }, map: 'https://www.google.com/maps/search/?api=1&query=Retrovo+Studio+Heliopolis', q: '30.0945887,31.3279771' },
 form: {
  svcLabel: { ar: 'هتعمل إيه؟', en: 'What are you planning?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'], ar: 'من الساعة', en: 'Start time' },
   { k: 'hours', type: 'number', min: 1, def: 2, ar: 'عدد الساعات', en: 'Hours' },
   { k: 'room', type: 'select', ar: 'الأوضة', en: 'Room', opts: [{ v: 'any', ar: 'ساعدني أختار', en: 'Help me choose' }, ...ROOMS.map(r => ({ v: r.id, ar: r.ar, en: r.en }))] }
  ]
 },
 T: {
  ar: {
   slogan: 'مساحة إبداعية هادية في مصر الجديدة', navFeat: 'الأوض المتاحة', navBook: 'احجز أوضة',
   heroKick: 'ستوديو تصوير · مصر الجديدة', heroTitle: 'أوض بتحكي حكاية، <em>وإنت تصوّرها.</em>', heroSub: 'أوض بديكورات مختلفة وإضاءة ومطبخ مفتوح، للتصوير وصناعة المحتوى والورش. شوف الأوضة فاضية إمتى واحجزها بالساعة.',
   heroCta: 'شوف المتاح', heroCta2: 'المساحات',
   svKick: 'المساحات', svTitle: 'مكان لكل <em>فكرة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في الستوديو', wkTitle: 'اعمل شغلك، <em>والجو علينا.</em>',
   glKick: 'من ريتروفو', glTitle: 'صور حقيقية <em>من المكان.</em>',
   whyKick: 'ليه ريتروفو', whyTitle: 'هادي، متزين، <em>ومرحب بالكل.</em>',
   rvKick: 'آراء الزوار', rvTitle: '4.7 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'قولنا هتصور إيه، <em>ونجهزلك الأوضة.</em>', bkSub: 'ابعت الطلب ونأكدلك على واتساب.',
   st1: 'اختار اليوم والساعات', st2: 'يوصلك تأكيد على واتساب', st3: 'تعال، الأوضة جاهزة',
   fNotesPh: 'عدد الأشخاص، أو محتاج إضاءة معينة',
   viKick: 'العنوان', viTitle: 'جنب ميدان <em>صلاح الدين.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة ريتروفو ستوديو على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، وأسماء الأوض للعرض، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'A calm creative space in Heliopolis', navFeat: 'Free rooms', navBook: 'Book a room',
   heroKick: 'Photo studio · Heliopolis', heroTitle: 'Rooms with a story. <em>You shoot it.</em>', heroSub: 'Styled rooms, studio light and a help-yourself kitchen, for shoots, content and workshops. See when a room is free and book it by the hour.',
   heroCta: 'See free rooms', heroCta2: 'The spaces',
   svKick: 'Spaces', svTitle: 'A room for <em>every idea.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In the studio', wkTitle: 'You create, <em>we set the mood.</em>',
   glKick: 'From Retrovo', glTitle: 'Real photos <em>of the place.</em>',
   whyKick: 'Why Retrovo', whyTitle: 'Calm, styled, <em>and everyone is welcome.</em>',
   rvKick: 'Reviews', rvTitle: '4.7 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'Tell us what you shoot, <em>we prepare the room.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick the day and hours', st2: 'Get a WhatsApp confirmation', st3: 'Come in, the room is ready',
   fNotesPh: 'Number of people, or any lighting you need',
   viKick: 'Address', viTitle: 'Next to <em>Salah El Din Square.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Retrovo Studio\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, room names are examples, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'RV', start: 500, money: true,
  item: { ar: 'حجز', en: 'booking' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'confirmed', ar: 'مؤكد', en: 'Confirmed' }, { id: 'in', ar: 'في الستوديو', en: 'In the studio' }, { id: 'done', ar: 'خلص', en: 'Done' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'confirmed', 'in'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'ساعات محجوزة النهارده' : 'Hours booked today', I.filter(j => j.date === DB.off(0) && j.status !== 'cancel').reduce((a, j) => a + (+j.hours || 0), 0)]],
  sources: ['website', 'whatsapp', 'instagram', 'facebook', 'google', 'referral', 'repeat'],
  fields: [
   { k: 'room', type: 'select', ar: 'الأوضة', en: 'Room', card: true, opts: [{ v: 'any', ar: 'لسه', en: 'Not set' }, ...ROOMS.map(r => ({ v: r.id, ar: r.ar, en: r.en }))] },
   { k: 'hours', type: 'number', ar: 'الساعات', en: 'Hours', card: true },
   { k: 'people', type: 'number', ar: 'عدد الأشخاص', en: 'People' },
   { k: 'brand', grp: 'cust', ar: 'براند / مصور', en: 'Brand / photographer' }
  ],
  blank: { room: 'white', hours: 2, source: 'whatsapp' },
  custCol: 'brand',
  line: (j, h) => h.svN(j) + (j.room && j.room !== 'any' ? ' · ' + h.fv(j, 'room') : '') + (j.hours ? ' · ' + j.hours + 'h' : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الحجز', en: 'Confirm', text: `أهلًا ${j.name}، حجزك في ريتروفو ستوديو اتأكد: ${h.fv(j, 'room')} ${h.fmtD(j.date)} من ${j.time || ''} لمدة ${j.hours || 1} ساعات. العنوان: 8 عثمان بن عفان، ميدان صلاح الدين.` },
   { ar: 'تذكير', en: 'Reminder', text: `أهلًا ${j.name}، تذكير بحجزك بكرة في ريتروفو الساعة ${j.time || ''}. الأوضة هتكون جاهزة.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hi ${j.name}, your Retrovo Studio booking is confirmed: ${h.fv(j, 'room')}, ${h.fmtD(j.date)} from ${j.time || ''} for ${j.hours || 1} hours. Address: 8 Othman Ebn Affan St, Salah El Din Sq.` },
   { ar: 'تذكير', en: 'Reminder', text: `Hi ${j.name}, a reminder of your Retrovo booking tomorrow at ${j.time || ''}. The room will be ready.` }
  ],
  follow: { days: 3, ar: 'شكر وطلب تقييم', en: 'Thanks + review', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, thank you for shooting at Retrovo! We would love to see the results, and a quick Google review helps us a lot.` : `أهلًا ${j.name}، شكرًا إنك صورت في ريتروفو! نحب نشوف الصور، وتقييم صغير على جوجل بيفرق معانا جدًا.` },
  print: { ar: 'إيصال الحجز', en: 'Booking slip' },
  T: {
   ar: { newItem: '+ حجز جديد', v_board: 'الحجوزات', s_board: 'من الطلب لحد ما يخلص', v_agenda: 'جدول الأوض', s_agenda: 'الحجوزات بالساعة', bySvc: 'أكثر استخدام', d_info: 'الحجز' },
   en: { newItem: '+ New booking', v_board: 'Bookings', s_board: 'From request to done', v_agenda: 'Room schedule', s_agenda: 'Bookings by time', d_info: 'Booking' }
  },
  seed: [
   { name: 'Mirna Labib', phone: '01011223344', services: ['photo'], d: 0, time: '11:00', hours: 3, room: 'white', people: 3, status: 'in', source: 'repeat', brand: 'Merna Photography', total: 1800, paid: 1800 },
   { name: 'Omar Hany', phone: '01122334455', services: ['content'], d: 0, time: '15:00', hours: 4, room: 'retro', people: 2, status: 'confirmed', source: 'instagram', brand: 'Omar Creates', total: 2400, paid: 1000 },
   { name: 'Salma Reda', phone: '01233445566', services: ['workshop'], d: 0, time: '18:00', hours: 3, room: 'hall', people: 14, status: 'confirmed', source: 'google', total: 2700, paid: 1500, notes: 'Painting workshop' },
   { name: 'Nour Beauty', phone: '01544556677', services: ['product'], d: 1, time: '10:00', hours: 2, room: 'white', people: 2, status: 'new', source: 'website', brand: 'Nour Skincare', total: 1200, paid: 0 },
   { name: 'Mariam Fawzy', phone: '01066778899', services: ['family'], d: 1, time: '13:00', hours: 2, room: 'green', people: 4, status: 'confirmed', source: 'facebook', total: 1200, paid: 600 },
   { name: 'Karim Podcast', phone: '01277889900', services: ['podcast'], d: 2, time: '19:00', hours: 2, room: 'retro', people: 3, status: 'new', source: 'whatsapp', brand: 'Ahwa Talks' },
   { name: 'Hana Adel', phone: '01188990011', services: ['photo'], d: -4, time: '12:00', hours: 2, room: 'green', status: 'done', source: 'instagram', total: 1200, paid: 1200 },
   { name: 'Youssef Lens', phone: '01099001122', services: ['photo', 'product'], d: -2, time: '16:00', hours: 3, room: 'white', status: 'done', source: 'repeat', brand: 'YL Studio', total: 1800, paid: 1800 },
   { name: 'Dina Saleh', phone: '01200112233', services: ['content'], d: -1, time: '14:00', hours: 2, room: 'retro', status: 'cancel', source: 'website' }
  ]
 }
};
