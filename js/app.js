/* =====================================================================
   EDIT ONLY THIS SECTION to customize your website.
   Keep images/ music/ and video/ folders beside this HTML file.
   ===================================================================== */
const SITE = {
  password: "66",
  birthday: "2026-12-26T00:00:00+02:00", // midnight 26 Dec, Egypt time (UTC+2)
  previewMode: true,
  // true bypasses the birthday wait; keep false for the real release
  // DEBUG: open this file as yourfile.html?page=story (or about / gallery / surprise / home)
  // and the gate + cover + countdown are skipped so you land straight on that page,
  // on every refresh, while you edit it. Remove the ?page=... from the URL for the real link,
  // and open yourfile.html?page=reset once if a device got stuck on a debug page.
  gateTitle: "Hello, Aya ♥",
  gateSub: "This place was made only for you. Type our secret word to come in.",
  wrongPassword: "Not quite, my love. Think about the first thing we said to each other.",
  wrongMessages: [
    "Oops, my love! Even your mistakes are cute ♥",
    "Hmm… one more try, beautiful Aya ♥",
    "The secret is hiding from you, my love!"
  ],
  wrongSound: "music/wrong.mp3", // plays on every wrong password. Put your mp3 here (change the name if needed)
  wrongSoundVolume: 1,           // 0 to 1
  passwordGif: "images/sssss/giphy.gif",
  hintImage: "images/secret-hint.jpg", // use "" for a text-only hint. It now sharpens slowly into focus once the hint opens.
  hintTitle: "A little clue for my girl ♥",
  hintText: "Think about our special memory... the day everything began.",
  hintButton: "Need a hint, my love? ♥",
  hintClose: "I'll try again ♥",
  waitTitle: "Shhh… patience, my love",
  waitText: "You found the right word, but your gift is still wrapped. It will open by itself at midnight on 26 December, the day the world got you.",
  waitReadyBtn: "Open your gift",
  wakeTitle: "Happy Birthday, Aya! ♥",
  wakeText: "It is midnight. Your gift is opening now…",
  coverTitle: "Happy Birthday, <em>Aya</em>",
  coverSub: "Every day since December, I kept a little piece of us here. Turn your sound on and come with me.",
  names: "For Aya, from HOOOUDAAA",
  heroTitle: "Every moment with you is my favourite",
  heroText: "حبيبي وصاحبتي وبنتي وكل حاجه لسا فاضل العمر كله سوا يا حبيبتي",
  togetherSince: "2025-11-30",
  video: { src: "video/for-aya.mp4", poster: "images/video-cover.jpg", caption: "A little film I made for you" },
  // Plays inside the heart-shaped reveal every time you switch pages (Home/About/Story/Gallery/Surprise).
  // Put a short (1-3s) muted-friendly clip here. Leave "" to fall back to the plain heart wipe.
  transitionVideo: "video/transition.mp4",
  finaleTitle: "One last thing, Aya…",
  cardTo: "My dearest Aya,",
  letter: `حم احم 🎤🎤
اي حاجه هتتقال دلوقتي معتقدتش أنها ممكن تعبر عن واحد في الميه من اللي جوايا ليكي .
كل سنة وانتي نور عيني اللي عايز اشوف بيه حياتي اللي جاية 🫂👀، كل سنة وانتي بنتي وحبيبتي واختي وصاحبتي🫂🫂👩‍❤️‍💋‍👨 ، كل سنة وانتي الحاجه اللي عرفت تطلع مني كل الحب ده .
كل سنة وانتي طيبة يا حبيبتي و يارب دايما محققه كل اللي نفسك فيه وكل حاجه نفسنا فيها سوا مع بعض .
بجد مفيش في حياتي واحده عرفت تسيطر علي قلبي بالطريقه دي بس انتي سيطرتي علي كل حاجه عقلي قبل قلبي مش هقدر اقول غير أما بحس اني عايز احس اني افك أو ابقي مبسوط انتي اول حاجه بفكر فيها واول واحده يومي مينفعش يكمل يومي غير بيها مش عارف اوصفلك احساسي وإحساس اني في حته منك بعيده عنك زي ما انتي سافرتي بس دايما الاسبوع ده كنت حاسس ان كان في حاجه في حياتي مش كامله. وعمري ما ف يوم من الايام زعلي منك في حاجه عمره ما خلاني افكر أننا ممكن منكملش ، كان دايما اي حاجه عشان تبقي حياتنا سوا حياه جميلة شبه ال ٣٩١ يوم اللي احنا سوا فيهم ولسا مستني العمر كله سوا واحنا معانا احلي اطفال واحلي عيلة معنديش شك فيكي واحد ف الميه انك مش انتي الزوجه اللي كنت أتمناها بالعكس مع مرور الوقت انتي غيرتي فيا وجه نظر في كل حاجه ليها علاقه باللي كنت عايزه بس انتي طلعتي احلي من اللي كان في دماغي .
انتي اه عليكي طلعات اجارك الله بس هاخد مناعه منها .`,
  signature: "Forever yours, HOOOUDAAA",
  footer: "Made with love, just for Aya",

  // --- NEW: creative extras ---
  teaserOnFocus: false, // plays a few quiet seconds of your first chapter's song the moment she taps the password field
  teaserVolume: 0.22,
  teaserSeconds: 4000,
  letterMusic: "music/letter-instrumental.mp3", // a quiet track that plays softly while the birthday letter is open. Leave "" to skip.
  letterMusicVolume: 0.3,
  onThisDayLead: "On this day, last year…", // shown on Home when today's month matches a chapter from exactly one year ago
  toBeContinuedText: "To be continued… there are so many more chapters we haven't written yet ♥"
};

const CHAPTERS = [
  {
    date: "December 2025",
    title: "كل حاجه ابتدت هنا ♥",
    text: "هنا ابتدت لعنة فوادفون  و اول رجوع كلام مابينا تاني بعد فترة كبيرة والاستوري واه من الاستوري",
    photos: [
      { src: "images/Dec-25/paintingDEc-25.jpg", caption: "دي كانت اول لوحة هي اللي جابتني" },
      { src: "images/Dec-25/dec1.jpg", caption: "دي اول صورة انا وانتي" },
      { src: "images/Dec-25/chrismas.jpg", caption: "لا بموت في الصورة مش أكتر" }
    ],
    music: { src: "music/enkontghaly.mp3", title: "Our first song" }
  },
  {
    date: "January 2026",
    title: "الشهر اللي اتقال فيه اول كلمة بحبك ♥ ♥",
    text: " شهر كله كان تلميحات من يوم السينما لحد ما طلعت كلمة بحبك  هي متجيش حاجه جنب احساسي حاليا",
    photos: [
      { src: "images/Jan-26/cinema1st.jpg", caption: "مش محتاجة الحاجه الوحيدة العدلة في اليوم هو انتي وطبعا فنفس اليوم اخدنا بالنا من القرب" },
      { src: "images/Jan-26/eyes.jpg", caption: "يبوي ع الحلاوة" },
      { src: "images/Jan-26/flowerweb.jpg", caption: "أول صورة بوكيه ابعته شات وكان عاجبني شكله" }
    ],
    music: { src: "music/60.Kont_Feen.mp3", title: "أول تلميح منك كان بأغنية دي" }
  },
  {
    date: "February 2026", title: "الشهر اللي مشاعرنا زادت فيه", text: "يوم الفلانتين من احلي ايامي معاكي وطبعا يوم الفان داي ده كان اليوم اللي كان نفسي ابقي حنبك فيه",
    photos: [
      {src:"images/Feb-26/V1.jpg",caption:"اول سينما حبيتها معاكي "},
      {src:"images/Feb-26/funday.jpg",caption:"اليوم اللي كنت كاره في حياتي عشان كنتي نفسي ابقي معاكي"},
      {src:"images/Feb-26/اا.jpg",caption:"بحب اليوم ده مش اكتر "},
      {src:"images/Feb-26/wedding.jpg",caption:"ولا ولا اي الحلاوة مع ان الفرح كان تقيل علي قلبي"},
      {src:"images/Feb-26/sanda.jpg",caption:"أول سندة منك وبحس بكل سندة منك"}
    ],
    music: {src:"music/medhat.mp3",title:"يا أجمل حب في حياتيييي"}
  },
  {
    date: "March 2026", title: "رمضان كريم", text: "الصراحة شهر مكنش في تفاصيل كتير  بس المميز فيه هو انتي",
    photos: [
      {src:"images/March-26/1.jpg",caption:"الماتشنج مود أون"},
    
      {src:"images/March-26/hand.jpg",caption:"الإيد الشقيانة كسبانة"},
        {src:"images/March-26/2.jpg",caption:"بحبك"}
    ],
    music: {src:"music/ش.mp3",title:"بحبك"}
  },
  {
    date: "April 2026", title: "شهر الأفلمنات كلها والعوائق حرفيا", text: "يمكن ده من اصعب الفترات اللي عدت عليا واكتر فتره كنت مكتئب فيها بس مفيش حاجه كانت بتهديني غير وجودك فيها كل يوم فيها ",
    photos: [
      {src:"images/April-26/cin.jpg",caption:"من أحلي الايام معاكى بعيدا عن أنها قبل الكسر بيوم  بس بحبه"},
      {src:"images/April-26/Sushi.jpg",caption:"الاكل الحرام طعمه احلي من الشئ ده"},
      {src:"images/April-26/tnmr.jpg",caption:"متنمره بس بحبك بعيدا بس كنت مبسوط انك كنتي موجوده"}

    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"The song of that day"}
  },
    {
    date: "May 2026", title: "شهر الانتظار", text: "من هنا معتبر نفسي علاقتنا طلعت رسمي فهمي نظمي للعيلة بعد مقابلات وانتظار كتير في فتره الجبس",
    photos: [
      {src:"images/May-26/best.jpg",caption:"انا فاكر الصوره دي دي نفس الوقت كنت ببحاول اشوف حد يفكلي الجبس"},
      {src:"images/May-26/best2.jpg",caption:"انا اول مره اشوف القمر في صوره من غير ما عيني توجعني"}
    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"انتي حلوة "}
  },
    {
    date: "Jun 2026", title: "اهااااااا هنا سأسكت طويلا , احتراما وتقديرا لهذا الجمال", text: "شهر لا كلام يقدر يعبر عن احساسي فيه كان عامل ازاي بس اللي عارفه اني حسيت اني مقرب من حلمي ",
    photos: [
      {src:"images/Jun-26/engage.jpg",caption : "اللحظه اللي ادركت بعديها ان انا عديت معاكي  بخطوات عمري لو تخيلت انها كانت بتحصل بالسرعه دي والتغيير المفاجأ اللي حسيت بيه بعديها مفيش احساس يوصف احساسي بيكي بعديها"},
      {src:"images/Jun-26/gamil.jpg",caption:"مش مبالغة والله بس ده من احلي ايام حياتي "},
      {src:"images/Jun-26/katb.jpg",caption:"كان تارجتي في الحياه واحنا كما علي وشك الخدوبة ان اعمل خطوبتي قبل كتب كتاب البني ادميت دول وكان الحمد لله "},
     {src:"images/Jun-26/discuss.jpg",caption:"البني ادم بطبيعته اكتر حاجه بيبقي فرحان بيها يبقي فرحان لنجاحه بس بجد انا كان عندي كمية فرحة بيكي وبشغلك كأن انا اللي كان مشروعي عمري ما تخيلت اني افرح لحد غير يكده ساعتها عرفت انك انتي نفسي وروحي" }
    ],
    music: {src:"music/sawa.mp3",title:"سوا سوا العمر كله"}
  },
    {
    date: "Jul 2026", title: "بحبك", text: "الشهر اللي بعد الخطوبة ده احلي احساس كأني ملكت كل حاجه مع حبيبي اللي عايز اكمل معاه",
    photos: [
      {src:"images/Jul-26/book.jpg",caption:"من احلي الصور اللي بحبها"},
      {src:"images/Jul-26/she.jpg",caption:"ده الوش االوحيد اللي ليه الحق انه يخش في حياتي"},
      {src:"images/Jul-26/shehab.jpg",caption:"اول احساس احسه ان بقي في شخص يهمني وحابب اخده معايا"},
      {src:"images/Jul-26/qla3a.jpg",caption:"من الايام اللي حسيت فيها بإنبساطك باليوم"}

    ],
    music: {src:"music/maak.mp3",title:"انا معاك من الليلة اول مره نسممعها سوا في مشروع كفر الدوار بعد يوم القلعه"}
  },
      {
    date: "Aug 2026", title: "شهر الخروجات اعتقد", text: "بقولك اي انا بجد بحبك ونفسي العمر كله سوا ومشوفش فيكي اي حاجه وحشه طول عمري اتمني اني يوم ما تجوز اتجوز حد بحبها وتحبني بس متخيلتش اني لو هحب هحبك كده انتي بنوتي الحلوة و صاحبتي وحبيبتي  وزوجتي اللي اتمني اعيش معاها العمر كله",
    photos: [
      {src:"images/Aug/ayaaa.jpg",caption:"تحففففففففففففففففففه"},
      {src:"images/Aug/sea.jpg",caption:"معتقدتش اني في حاجه ممكن تبسطي غير وجودك جنبي بأبسط الاشياء"},
      {src:"images/Aug/falki.jpg",caption:"مع كل سنده بحس بيها وبتبسط بده جدا بحس قد اي اللي معايا مش خايف مني افهمه غلط وده فعلا بحب وجودك جمبي وسندتك عليا"},
      {src:"images/Aug/sea2.jpg",caption:"الصورة غريبة بس بحبها اوي"},
   {src:"images/Aug/sanda.jpg",caption:"انا بحبك اوي يا حبيبي "},
    ],
    music: {src:"music/mofadel.mp3",title:"هتفضلي المفضل لقلبي"}
  },
      {
    date: "sep 2026", title: "من احلي الشهور سوا", text: "من تخرجك للقاهرة لعيد ميلادي انتي كل الايام معاكي احلي ايام بعيشها اتمني فيوم من الايام متجيش علي احساسي عشان بجد انا بموت فيكي ",
    photos: [
      {src:"images/Sep/dress.jpg",caption:"والله زي القمر "},
      {src:"images/Sep/flowers.jpg",caption:"ده بجد"},
      {src:"images/Sep/grad.jpg",caption:"من الايام اللي حسستني انك مش حبيبي بس انتي كل حاجه بالنسبالي قد حسيت اني مبسوط كأن تخرجي بحبك"},
      {src:"images/Sep/cairo.jpg",caption:"احساسي اليوم ده بيكي كان عالي اوي"},
      {src:"images/Sep/eyes.jpg",caption:"العيون الوحيده اللي سامح انها تبص في حياتي"},
  {src:"images/Sep/birth.jpg",caption:"شكرا علي حاجه في اليوم ده ومتضايقيش لحظه اني اعمل في احساس وحش ليكي اكيد مكنتش اقصد اذيكي بس انا فعلا بحبك اوي"}

    ],
    music: {src:"music/makany.mp3",title:"المكان اللي اتمني ارجعله طول عمري "}
  },
      {
    date: "Oct 2026", title: "من اغرب الشهور اللي عدت عليا لان كان فيه اسبوع من اسوا الاسابيع لان حته مني مكنتش معايا هنا ادركت اني بحبك اوي بجد ", text: "",
    photos: [
      {src:"images/Oct-26/SEA2.jpg",caption:"من احلي الايام اللي بحبها"},
      {src:"images/Oct-26/cinema.jpg",caption:"كل يوم معاكي بيبقي احلي من اللي قبله"},
      {src:"images/Oct-26/Aswan.jpg",caption:"هنا بنتي وحبيبتي كانت مسافره وبعيده عن قلبي"},
      {src:"images/Oct-26/falki.jpg",caption:"العوده من بعد الغياب"}

    ],
    music: {src:"music/awadek.mp3",title:"اوعدك وانت بعيد تفضل حبيبي تفضل حبييي اه "}
  },
      {
    date: "Nov 2026", title: "نور عيني", text: "الفتره دي انتي تعبتي فيها قد اي كنت خايف عليكي وحاسس اني حته جوايا تعبان فيها بس يا حبييي اتمني تاخدي بالك علي نفسك ياريت عشان انا بخاف عليكي اوي ",
    photos: [
      {src:"images/Nov-26/green.jpg",caption:"من احلي الصور اللي بحبها"},
      {src:"images/Nov-26/ayaaa.jpg",caption:"تحققفففففففففففففففه"},
      {src:"images/Nov-26/green2.jpg",caption:"لا بحبك  "}

    ],
    music: {src:"music/bet.mp3",title:"بتوحشيني"}
  },
        {
    date: "Dec 2026", title: "شهر حلو اوي بالنسبالي ", text: "الشهر ده اللي جبت فيه الشقه من بدايته حلو ونهايته اكيد حلو لان يوم  26 ديسمبر الساعه 10 بليل اتولد قلبي وروحي ونور عيني القلب اللي عمري محطيت توقعات ان يبقي في حاجه ما بينا بس بجد انتي احلي صدفه عشان عرفت علي ايدك الحب ",
    photos: [
      {src:"images/Dec-26/key.jpg",caption:"احلي احساس حسيته كأني عملت حاجه صح في حياتي"},
      {src:"images/Dec-26/cinema.jpg",caption:"بحب اشوفك يا حبيبي"},
      {src:"images/Dec-26/doctor.jpg",caption:"بحبك اوي يا حبيبي"},
      {src:"images/Dec-26/hob.jpg",caption:"من احلي الاوقات اللي قضيتها معاكي يا حبيبي"}


    ],
    music: {src:"music/gnat.mp3",title:"بحبك يا حياتي"}
  }
];
SITE.pages = {
  about: {title:"About Aya",sub:"The girl who changed everything"},
  reasons: "Things I love about you",
  story: {title:"Our Story",sub:"From December 2025 until today هو حرفيا من يوم 30 نوفمبر عشان المصداقية بس "},
  gallery: {title:"Gallery",sub:"Every picture, one place"}
};
const ABOUT = {
  photo:"images/sssss/Aya.jpg",
  intro:"حياتي كلها اللي جايه ربنا اللي عالم نفسي ابسطك ازاي عشان انتي روح قلبي اللي مقدرش استغني عنها",
  facts:[["Birthday","26 December"],["Favourite colour","أبيض علي الأبيض"],["Favourite song","الصراحة اي أغنية بتحبيها"],["Her superpower","تلقائية وطيبة قلبها"],["Her smile","بتخلي كل حاجة حلوة"],["Her laugh","بتخلي كل حاجة مضحكة"]],
  reasons:[
    {title:"Your smile",text:"عليكي ابتسامة بجد بحبها اوي فيكي"},
    {title:"Your heart",text:"عشان صافي كده واللي علي قلبك ع لسانك"},
    {title:"Your laugh",text:"عليكي ضحكة بتبقي ف الافلب بتبقي مهيسة حبه بس بحبها اوي وبتخطفني"}
  ]
};
/* ============================ END OF EDIT ZONE ============================ */

const $ = id => document.getElementById(id);
$('coverTitle').innerHTML = SITE.coverTitle; // intentional: allows <em>Aya</em>
$('coverSub').textContent = SITE.coverSub;
$('names').textContent = SITE.names;
$('heroTitle').textContent = SITE.heroTitle;
$('heroText').textContent = SITE.heroText;
$('finaleTitle').textContent = SITE.finaleTitle;
$('footer').textContent = SITE.footer + " ♥";
// Card photo and the handwritten dates behind the text (change them here)
const CARD_PHOTO = 'images/Dec-25/dec1.jpg';
const CARD_DATES = ['30 . 11 . 2025', '13 . 1 . 2026', '18 . 5 . 2026','4 . 6 . 2026','6 . 6 . 2026','4 . 12 . 2026', '26 . 12 . 2026'];
$('letter').innerHTML = '<div class="card-dates" aria-hidden="true"></div><figure class="card-photo"><img alt="" loading="lazy"></figure><span class="to"></span><span class="body" dir="auto"></span><span class="sign"></span>';
$('letter').querySelector('.card-photo img').src = CARD_PHOTO;
CARD_DATES.forEach(d => { const s = document.createElement('span'); s.textContent = d; $('letter').querySelector('.card-dates').appendChild(s); });
$('letter').querySelector('.to').textContent = SITE.cardTo;
$('letter').querySelector('.sign').textContent = SITE.signature;
document.title = SITE.names;
$('aboutTitle').textContent = SITE.pages.about.title; $('aboutSub').textContent = SITE.pages.about.sub;
$('reasonsTitle').textContent = SITE.pages.reasons;
$('storyTitle').textContent = SITE.pages.story.title; $('storySub').textContent = SITE.pages.story.sub;
$('galleryTitle').textContent = SITE.pages.gallery.title; $('gallerySub').textContent = SITE.pages.gallery.sub;
$('aboutIntro').textContent = ABOUT.intro;
(function(){
  const im = new Image(); im.src = ABOUT.photo; im.alt = 'Aya';
  im.onerror = () => { im.remove(); if (!$('portrait').querySelector('img')) $('portrait').textContent = '♥'; };
  $('portrait').textContent = ''; $('portrait').appendChild(im);
  ABOUT.facts.forEach(([k,v]) => {const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;$('facts').append(dt,dd);});
  ABOUT.reasons.forEach(r=>{const d=document.createElement('div');d.className='reason';const h=document.createElement('h4'),p=document.createElement('p');h.textContent=r.title;p.textContent=r.text;d.append(h,p);$('reasons').appendChild(d);});
})();

/* Together counter (counts UP since togetherSince) */
function tick(){
  const start = new Date(SITE.togetherSince + 'T00:00:00');
  const elapsed = Math.max(0, Date.now() - start);
  const days=Math.floor(elapsed/864e5),h=Math.floor(elapsed/36e5)%24,m=Math.floor(elapsed/6e4)%60,s=Math.floor(elapsed/1e3)%60;
  $('counter').innerHTML=[[days,'days'],[h,'hours'],[m,'minutes'],[s,'seconds']].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('');
}
tick(); setInterval(tick,1000);

/* NEW: "On this day, last year" callout on Home.
   Matches today's month against a chapter dated the same month, one year earlier. */
(function(){
  const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const now=new Date();
  const curMonth=months[now.getMonth()];
  const curYear=now.getFullYear();
  const match=CHAPTERS.find(c=>{
    const m=c.date.match(/([A-Za-z]+)\s+(\d{4})/);
    if(!m)return false;
    return m[1]===curMonth && parseInt(m[2],10)===curYear-1;
  });
  if(match){
    $('todayLeadText').textContent=SITE.onThisDayLead;
    $('todayChapterTitle').textContent=match.title;
    $('todayCard').hidden=false;
    $('todayLink').addEventListener('click',e=>{
      e.preventDefault();
      go('story',e);
      setTimeout(()=>{
        const idx=CHAPTERS.indexOf(match);
        const target=document.querySelectorAll('#timeline .chapter')[idx];
        if(target)target.scrollIntoView({behavior:'smooth',block:'center'});
      },950);
    });
  }
})();

/* Photos, timeline and music */
let lbList=[],lbIndex=0,current=null;const audios=[];
const fmt=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
const isVideoSrc=src=>/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(src||'');
function openLB(list,i){if(!list.length)return;lbList=list;lbIndex=i;showLB();$('lightbox').classList.add('open');$('lbClose').focus();}
function showLB(){
  const p=lbList[lbIndex];if(!p)return;
  const lbImg=$('lbImg'),lbVideo=$('lbVideo');
  lbVideo.pause();
  if(isVideoSrc(p.src)){
    lbImg.hidden=true;lbImg.src='';
    lbVideo.hidden=false;lbVideo.src=p.src;lbVideo.currentTime=0;lbVideo.play().catch(()=>{});
  }else{
    lbVideo.hidden=true;lbVideo.src='';
    lbImg.hidden=false;lbImg.src=p.src;lbImg.alt=p.caption||'';
  }
  $('lbCap').textContent=p.caption||'';
}
function stepLB(d){if(!lbList.length)return;lbIndex=(lbIndex+d+lbList.length)%lbList.length;showLB();}
function makePhotoButton(ph,list,index){
  // Videos play directly inside their gallery tile with native browser controls.
  // Use a DIV for video cards: interactive video controls should not be nested in a BUTTON.
  if(isVideoSrc(ph.src)){
    const card=document.createElement('div');
    card.className='photo video-card';
    const vid=document.createElement('video');
    vid.src=ph.src;
    vid.controls=true;
    vid.playsInline=true;
    vid.preload='metadata';
    vid.loop=false;
    vid.muted=false;
    vid.setAttribute('aria-label',ph.caption||'Video');

    // Keep only one video playing at a time and pause background music.
    vid.addEventListener('play',()=>{
      document.querySelectorAll('video').forEach(other=>{
        if(other!==vid) other.pause();
      });
      audios.forEach(a=>a.pause());
    });

    vid.addEventListener('error',()=>{
      card.className='photo empty';
      card.textContent='Video could not be loaded ♥';
    });

    card.appendChild(vid);
    if(ph.caption){
      const cap=document.createElement('span');
      cap.className='cap';
      cap.textContent=ph.caption;
      card.appendChild(cap);
    }
    return card;
  }

  // Images remain clickable and open in the existing lightbox.
  const b=document.createElement('button');
  b.className='photo';
  b.type='button';
  b.setAttribute('aria-label',ph.caption||'Open photo');
  const imgWrap=document.createElement('span');
  imgWrap.className='photo-img';
  const img=new Image();
  img.alt=ph.caption||'Photo';
  img.loading='lazy';
  img.decoding='async';
  img.src=ph.src;
  img.onerror=()=>{
    b.className='photo empty';
    b.textContent='♥';
    b.disabled=true;
  };
  imgWrap.appendChild(img);
  b.appendChild(imgWrap);

  if(ph.caption){
    const cap=document.createElement('span');
    cap.className='cap';
    cap.textContent=ph.caption;
    b.appendChild(cap);
  }

  b.addEventListener('click',()=>openLB(list,index));
  return b;
}

/* NEW: swipeable, gesture-driven carousel used for each month's photos on the Story page.
   Drag or swipe left/right (touch, mouse, or trackpad), use the arrow buttons, the dots,
   or the left/right arrow keys. A single global resize listener (debounced with
   requestAnimationFrame) keeps every open carousel correctly measured without attaching
   a resize observer per chapter. */
function initCarousel(root){
  const track=root.querySelector('.carousel-track');
  const slides=[...track.children];
  if(!slides.length)return;
  const viewport=root.querySelector('.carousel-viewport');
  const dotsWrap=root.querySelector('.car-dots');
  const prevBtn=root.querySelector('.car-prev');
  const nextBtn=root.querySelector('.car-next');
  const curEl=root.querySelector('.car-cur');

  slides.forEach((_,i)=>{
    const dot=document.createElement('button');
    dot.type='button';dot.className='car-dot';
    dot.setAttribute('aria-label','Go to photo '+(i+1));
    dot.addEventListener('click',()=>goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots=[...dotsWrap.children];

  let index=0,dragging=false,dragged=false,startX=0,startY=0,axisLocked=null,pointerId=null;
  let slideW=0,slideStep=0;

  function measure(){
    const r=slides[0].getBoundingClientRect();
    slideW=r.width;
    const gap=parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap)||0;
    slideStep=slideW+gap;
  }
  function render(animate,dragDx){
    track.style.transition=animate?'transform .45s cubic-bezier(.22,.9,.3,1)':'none';
    const vw=viewport.getBoundingClientRect().width;
    const centerOffset=(vw-slideW)/2;
    track.style.transform=`translate3d(${centerOffset-index*slideStep+(dragDx||0)}px,0,0)`;
    slides.forEach((s,i)=>{
      const d=Math.abs(i-index);
      s.style.opacity=d===0?'1':d===1?'.55':'.32';
      s.style.transform=d===0?'scale(1)':'scale(.9)';
    });
    dots.forEach((d,i)=>d.classList.toggle('on',i===index));
    if(curEl)curEl.textContent=index+1;
    if(prevBtn)prevBtn.disabled=index<=0;
    if(nextBtn)nextBtn.disabled=index>=slides.length-1;
  }
  function goTo(i){index=Math.max(0,Math.min(slides.length-1,i));render(true);}

  if(prevBtn)prevBtn.addEventListener('click',()=>goTo(index-1));
  if(nextBtn)nextBtn.addEventListener('click',()=>goTo(index+1));

  viewport.addEventListener('pointerdown',e=>{
    if(e.target.closest('video')||e.button===2)return;
    dragging=true;dragged=false;axisLocked=null;
    startX=e.clientX;startY=e.clientY;pointerId=e.pointerId;
    measure();
  });
  viewport.addEventListener('pointermove',e=>{
    if(!dragging||e.pointerId!==pointerId)return;
    const dx=e.clientX-startX,dy=e.clientY-startY;
    if(axisLocked===null&&(Math.abs(dx)>6||Math.abs(dy)>6)){axisLocked=Math.abs(dx)>Math.abs(dy)?'x':'y';}
    if(axisLocked!=='x')return;
    if(Math.abs(dx)>4)dragged=true;
    e.preventDefault();
    try{viewport.setPointerCapture(pointerId);}catch(_){}
    render(false,dx);
  },{passive:false});
  function endDrag(e){
    if(!dragging)return;dragging=false;
    if(axisLocked==='x'){
      const dx=(e.clientX??startX)-startX;
      if(Math.abs(dx)>slideStep*0.18)index=dx<0?Math.min(slides.length-1,index+1):Math.max(0,index-1);
    }
    render(true);
    setTimeout(()=>{dragged=false;},30);
  }
  viewport.addEventListener('pointerup',endDrag);
  viewport.addEventListener('pointercancel',endDrag);
  // Swallow the click that follows a drag so it doesn't also open the lightbox.
  viewport.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopPropagation();}},true);

  viewport.tabIndex=0;
  viewport.setAttribute('role','region');
  viewport.setAttribute('aria-roledescription','carousel');
  viewport.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();goTo(index-1);}
    else if(e.key==='ArrowRight'){e.preventDefault();goTo(index+1);}
  });

  // Re-measure only when this carousel's width changes (also when its page becomes visible).
  let lastWidth=0;
  new ResizeObserver(([entry])=>{
    const w=entry.contentRect.width;
    if(!w||w===lastWidth)return;
    lastWidth=w;measure();render(false);
  }).observe(viewport);
}

const monthTabs=$('monthTabs'),tabButtons=[];
CHAPTERS.forEach((c,ci)=>{
  const sec=document.createElement('article');sec.className='chapter';sec.dataset.idx=ci;
  sec.innerHTML='<div class="date"><time></time><br><h3></h3></div><p class="story"></p><div class="carousel"><div class="carousel-viewport"><div class="carousel-track"></div></div><button type="button" class="icon-btn car-nav car-prev" aria-label="Previous photo">‹</button><button type="button" class="icon-btn car-nav car-next" aria-label="Next photo">›</button><div class="car-dots"></div><div class="car-count"><span class="car-cur">1</span> / <span class="car-total"></span></div></div><div class="player"><button class="icon-btn" aria-label="Play song">▶</button><div class="meta"><strong></strong><div class="bar" role="slider" aria-label="Song progress" tabindex="0"><i></i></div></div><span class="time" style="font-size:.8rem;color:var(--muted)">0:00</span></div>';
  sec.querySelector('time').textContent=c.date;sec.querySelector('h3').textContent=c.title;sec.querySelector('.story').textContent=c.text;
  const track=sec.querySelector('.carousel-track'),list=c.photos||[];
  list.forEach((ph,pi)=>{const el=makePhotoButton(ph,list,pi);el.classList.add('slide');track.appendChild(el);});
  const carousel=sec.querySelector('.carousel');
  carousel.querySelector('.car-total').textContent=list.length;
  if(list.length<=1)carousel.classList.add('single');
  if(list.length)initCarousel(carousel);else carousel.remove();
  const player=sec.querySelector('.player');
  if(c.music&&c.music.src){
    const a=new Audio(c.music.src);a.preload='none';a.loop=true;audios.push(a);sec._audio=a;
    const btn=player.querySelector('button'),bar=player.querySelector('.bar'),fill=bar.querySelector('i'),tm=player.querySelector('.time');player.querySelector('strong').textContent=c.music.title||'Our song';
    btn.onclick=()=>{if(a.paused){audios.forEach(o=>{if(o!==a)o.pause();});a.play().catch(()=>{player.querySelector('strong').textContent='Audio blocked or file missing — check music/ filename';});}else a.pause();};
    a.onplay=()=>{btn.textContent='❚❚';btn.setAttribute('aria-label','Pause song');current=a;};a.onpause=()=>{btn.textContent='▶';btn.setAttribute('aria-label','Play song');};
    a.ontimeupdate=()=>{fill.style.width=(a.currentTime/a.duration*100||0)+'%';tm.textContent=fmt(a.currentTime);};
    bar.onclick=e=>{const r=bar.getBoundingClientRect();if(a.duration)a.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*a.duration;};
    bar.onkeydown=e=>{if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&a.duration){e.preventDefault();a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+(e.key==='ArrowRight'?5:-5)));}};
  }else player.remove();
  $('timeline').appendChild(sec);

  if(monthTabs){
    const tab=document.createElement('button');
    tab.type='button';tab.className='month-tab'+(ci===0?' on':'');
    tab.textContent=c.date;
    tab.addEventListener('click',()=>sec.scrollIntoView({behavior:'smooth',block:'start'}));
    monthTabs.appendChild(tab);
    tabButtons.push(tab);
  }
});

/* NEW: closing "to be continued" card, right after the last real chapter */
(function(){
  const cont=document.createElement('article');
  cont.className='chapter continued';
  cont.innerHTML='<span class="cont-heart">♥</span><p></p>';
  cont.querySelector('p').textContent=SITE.toBeContinuedText;
  $('timeline').appendChild(cont);
})();

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.15});document.querySelectorAll('.chapter').forEach(el=>observer.observe(el));

/* NEW: keeps the month-tabs bar in sync with whichever chapter is centred in view,
   independent of the fade-in observer above (different threshold/rootMargin so the
   "current month" highlight tracks the middle of the viewport rather than first touch). */
if(monthTabs&&tabButtons.length){
  const tabObserver=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const idx=e.target.dataset.idx;
      if(idx===undefined)return;
      tabButtons.forEach((t,i)=>t.classList.toggle('on',String(i)===idx));
    });
  },{rootMargin:'-45% 0px -45% 0px',threshold:0});
  document.querySelectorAll('#timeline .chapter[data-idx]').forEach(el=>tabObserver.observe(el));
}

/* Chapter music plays only after the visitor presses its play button. */

/* All-photos gallery and filters */
const flat=[];CHAPTERS.forEach(c=>(c.photos||[]).forEach(ph=>flat.push({src:ph.src,caption:ph.caption,ch:c.title})));
function drawGallery(filter){const m=$('mosaic');m.innerHTML='';const list=flat.filter(ph=>filter==='all'||ph.ch===filter);list.forEach((ph,i)=>m.appendChild(makePhotoButton(ph,list,i)));}
['all',...CHAPTERS.map(c=>c.title)].forEach(f=>{const b=document.createElement('button');b.className='btn chip'+(f==='all'?' on':'');b.textContent=f==='all'?'All photos':f;b.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');drawGallery(f);};$('chips').appendChild(b);});drawGallery('all');

/* Menu and page transition (video plays inside the heart-shaped reveal) */
let view='home',busy=false;
const curtainVideo=$('curtain').querySelector('#curtainVideo'),curtainHeart=$('curtainHeart');
let curtainVideoOK=false;
if(SITE.transitionVideo){
  curtainVideo.preload='none';
  curtainVideo.oncanplay=()=>{curtainVideoOK=true;};
  curtainVideo.onerror=()=>{curtainVideoOK=false;curtainVideo.hidden=true;};
}
function go(name,ev){
  if(busy||name===view){$('navList').classList.remove('open');$('burger').setAttribute('aria-expanded','false');return;}
  busy=true;
  const c=$('curtain');
  c.style.setProperty('--x',(ev&&Number.isFinite(ev.clientX)?ev.clientX:innerWidth/2)+'px');
  c.style.setProperty('--y',(ev&&Number.isFinite(ev.clientY)?ev.clientY:innerHeight/2)+'px');
  if(SITE.transitionVideo&&!curtainVideo.src){curtainVideo.src=SITE.transitionVideo;curtainVideo.load();}
  const useVideo=SITE.transitionVideo&&curtainVideo.readyState>=2;
  curtainVideo.hidden=!useVideo;curtainHeart.style.display=useVideo?'none':'';
  if(useVideo){curtainVideo.currentTime=0;curtainVideo.play().catch(()=>{});}
  c.classList.add('on');
  setTimeout(()=>{
    document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));
    document.querySelectorAll('#navList [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===name));
    view=name;scrollTo(0,0);$('navList').classList.remove('open');$('burger').setAttribute('aria-expanded','false');
    if(sessionStorage.getItem('_debugPage'))sessionStorage.setItem('_debugPage',name);
    c.style.setProperty('--x','50%');c.style.setProperty('--y','50%');c.classList.remove('on');
    setTimeout(()=>{busy=false;if(useVideo)curtainVideo.pause();},800);
  },850);
}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',e=>go(b.dataset.go,e)));
$('burger').onclick=()=>{const open=$('navList').classList.toggle('open');$('burger').setAttribute('aria-expanded',String(open));};
function closeLB(){$('lightbox').classList.remove('open');$('lbVideo').pause();}
$('lbClose').onclick=closeLB;$('lbPrev').onclick=()=>stepLB(-1);$('lbNext').onclick=()=>stepLB(1);$('lightbox').onclick=e=>{if(e.target.id==='lightbox')closeLB();};
document.addEventListener('keydown',e=>{if(!$('lightbox').classList.contains('open'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')stepLB(-1);if(e.key==='ArrowRight')stepLB(1);});

/* Cover and music */
$('startBtn').onclick=()=>{$('cover').classList.add('hide');document.body.classList.remove('locked');$('muteBtn').hidden=false;$('nav').hidden=false;const first=audios[0];if(first)first.play().catch(()=>{});burst(innerWidth/2,innerHeight/2,40);};
$('muteBtn').onclick=()=>{const playing=audios.find(a=>!a.paused);if(playing){playing.pause();$('muteBtn').textContent='✕';$('muteBtn').setAttribute('aria-label','Play music');}else{(current||audios[0])?.play().catch(()=>{});$('muteBtn').textContent='♪';$('muteBtn').setAttribute('aria-label','Pause music');}};

/* Birthday card, now with a quiet synced instrumental while it's open */
const letterAudio = SITE.letterMusic ? new Audio(SITE.letterMusic) : null;
if(letterAudio){letterAudio.loop=true;letterAudio.preload='none';letterAudio.volume=SITE.letterMusicVolume??0.3;}
let typed=false;
$('letterBtn').onclick=e=>{
  $('letter').classList.toggle('open');
  const open=$('letter').classList.contains('open');
  e.currentTarget.textContent=open?'Close the card':'Open your birthday card';
  if(open){
    const r=e.currentTarget.getBoundingClientRect();
    burst(r.left+r.width/2,r.top,60);
    typeCard();
    if(letterAudio){
      audios.forEach(a=>a.pause());
      letterAudio.currentTime=0;
      letterAudio.play().catch(()=>{});
    }
  }else if(letterAudio){
    letterAudio.pause();
  }
};
function typeCard(){if(typed)return;typed=true;const el=$('letter').querySelector('.body');let i=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=SITE.letter;return;} (function next(){const chars=Array.from(SITE.letter);el.textContent=chars.slice(0,++i).join('');if(i<chars.length)setTimeout(next,32);})();}

/* Video */
if(SITE.video&&SITE.video.src){const v=$('finalVideo');v.src=SITE.video.src;if(SITE.video.poster)v.poster=SITE.video.poster;$('videoCap').textContent=SITE.video.caption||'';$('videoBox').hidden=false;v.onerror=()=>{$('videoBox').hidden=true;};let resume=null;v.onplay=()=>{resume=audios.find(a=>!a.paused)||null;document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();});audios.forEach(a=>a.pause());};v.onpause=()=>{if(resume&&!v.seeking){resume.play().catch(()=>{});resume=null;}};}else $('videoBox').hidden=true;

/* Password gate */
const hintOverlay=$('hintOverlay');
$('gateTitle').textContent=SITE.gateTitle;$('gateSub').textContent=SITE.gateSub;$('waitTitle').textContent=SITE.waitTitle;$('waitText').textContent=SITE.waitText;$('waitOpen').textContent=SITE.waitReadyBtn;
$('passwordGif').src=SITE.passwordGif;$('hintImage').src=SITE.hintImage||'';$('hintBtn').textContent=SITE.hintButton;$('hintDone').textContent=SITE.hintClose;
$('hintTitle').textContent=SITE.hintTitle;$('hintText').textContent=SITE.hintText;
$('hintImage').hidden=!SITE.hintImage;
$('hintImage').onerror=()=>{$('hintImage').hidden=true;};
$('passwordGif').onerror=()=>{$('passwordGif').hidden=true;};

/* NEW: a few quiet seconds of your song the first time she taps the password field */
let teaserPlayed=false;
$('pw').addEventListener('focus',()=>{
  if(!SITE.teaserOnFocus||teaserPlayed||!audios.length)return;
  teaserPlayed=true;
  const a=audios[0];
  const originalVolume=a.volume;
  a.volume=SITE.teaserVolume??0.22;
  a.currentTime=0;
  a.play().catch(()=>{teaserPlayed=false;});
  setTimeout(()=>{
    a.pause();
    a.currentTime=0;
    a.volume=originalVolume;
  },SITE.teaserSeconds??4000);
});

/* Wrong-password sound */
const wrongAudio=SITE.wrongSound?new Audio(SITE.wrongSound):null;
if(wrongAudio){wrongAudio.preload='auto';wrongAudio.volume=Math.max(0,Math.min(1,SITE.wrongSoundVolume??1));}
function playWrongSound(){if(!wrongAudio)return;try{wrongAudio.pause();wrongAudio.currentTime=0;wrongAudio.play().catch(()=>{});}catch(_){}}

const birthday=new Date(SITE.birthday);const isOpen=()=>SITE.previewMode||Date.now()>=birthday.getTime();
function unlockPage(){$('gate').classList.add('hide');document.body.classList.remove('locked');burst(innerWidth/2,innerHeight/2,30);}
let waitTimer=null,wrongAttempts=0;
function waitTick(){
  const diff=Math.max(0,birthday.getTime()-Date.now());
  const total=Math.floor(diff/1000);
  const days=Math.floor(total/86400),h=Math.floor((total%86400)/3600),m=Math.floor((total%3600)/60),s=total%60;
  $('waitCounter').innerHTML=[[days,'days'],[h,'hours'],[m,'minutes'],[s,'seconds']].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('');
  if(diff===0){clearInterval(waitTimer);waitTimer=null;$('waitTitle').textContent=SITE.wakeTitle;$('waitText').textContent=SITE.wakeText;$('waitCounter').hidden=true;burst(innerWidth/2,innerHeight/2,60);setTimeout(unlockPage,3500);$('waitOpen').hidden=false;}
}
function makeLoveBubbles(count=10){const scene=$('bubbleScene');for(let i=0;i<count;i++){const b=document.createElement('span');b.className='love-bubble';const gif=document.createElement('img');gif.src=SITE.passwordGif;gif.alt='';gif.loading='lazy';gif.decoding='async';gif.draggable=false;b.appendChild(gif);const size=34+Math.random()*58;b.style.width=size+'px';b.style.height=size+'px';b.style.left=Math.random()*94+'%';b.style.setProperty('--duration',(5+Math.random()*7)+'s');b.style.setProperty('--drift',(Math.random()*140-70)+'px');b.style.animationDelay=(Math.random()*1.1)+'s';scene.appendChild(b);b.addEventListener('animationend',()=>b.remove());}}
function showWrongPassword(){
  wrongAttempts++;playWrongSound();
  const messages=SITE.wrongMessages||[];
  $('gateErr').textContent=SITE.wrongPassword||'';
  $('wrongLoveText').textContent=messages.length?messages[Math.min(wrongAttempts-1,messages.length-1)]:SITE.wrongPassword;
  $('wrongLove').hidden=false;$('passwordGif').hidden=false;
  $('wrongLove').style.animation='none';void $('wrongLove').offsetWidth;$('wrongLove').style.animation='';
  makeLoveBubbles(wrongAttempts>=2?12:8);
  const form=$('gateForm');form.classList.remove('shake');void form.offsetWidth;form.classList.add('shake');
  if(wrongAttempts>=2)$('hintBtn').hidden=false;
  $('pw').value='';$('pw').focus({preventScroll:true});
}
function showHint(){
  hintOverlay.hidden=false;
  $('hintClose').focus();
  const img=$('hintImage');
  if(!img.hidden){
    img.classList.remove('clear');
    void img.offsetWidth;
    requestAnimationFrame(()=>img.classList.add('clear'));
  }
}
function closeHint(){hintOverlay.hidden=true;$('hintImage').classList.remove('clear');$('hintBtn').focus();}
$('hintBtn').addEventListener('click',showHint);$('hintClose').addEventListener('click',closeHint);$('hintDone').addEventListener('click',closeHint);$('hintOverlay').addEventListener('click',e=>{if(e.target===$('hintOverlay'))closeHint();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!hintOverlay.hidden)closeHint();});
$('waitOpen').onclick=unlockPage;
$('gateForm').onsubmit=e=>{
  e.preventDefault();
  const typedPw=$('pw').value.trim().toLowerCase();
  if(typedPw!==SITE.password.toLowerCase()){showWrongPassword();return;}
  $('gateErr').textContent='';
  if(isOpen()){unlockPage();return;}
  $('gateForm').hidden=true;$('gateSub').hidden=true;$('wrongLove').hidden=true;$('hintBtn').hidden=true;$('wait').hidden=false;
  waitTick();if(!waitTimer)waitTimer=setInterval(waitTick,1000);
};

/* Debug page jump: ?page=home|about|story|gallery|surprise skips gate + cover + countdown.
   Remembered in localStorage too, because a live-reload refresh often drops the ?page=...
   from the URL — without this, every auto-refresh would bounce you back to the gate/home.
   Use ?page=reset once to forget it and go back to the normal gate+cover flow. */
(function(){
  const DEBUG_KEY='_debugPage';
  const valid=['home','about','story','gallery','surprise'];
  // One-time cleanup: forget any debug flag an earlier version of this file left in
  // localStorage, so a stale value from a past test can never silently skip the gate
  // or countdown again. Debug mode now only lives in sessionStorage (this browser tab),
  // so closing the tab or opening the link fresh always shows the real site.
  localStorage.removeItem(DEBUG_KEY);
  const urlPage=new URLSearchParams(location.search).get('page');
  if(urlPage==='reset'){sessionStorage.removeItem(DEBUG_KEY);return;}
  if(urlPage&&valid.includes(urlPage))sessionStorage.setItem(DEBUG_KEY,urlPage);
  const target=sessionStorage.getItem(DEBUG_KEY);
  if(!target||!valid.includes(target))return;
  if(waitTimer){clearInterval(waitTimer);waitTimer=null;}
  $('gate').classList.add('hide');$('cover').classList.add('hide');
  document.body.classList.remove('locked');
  $('muteBtn').hidden=false;$('nav').hidden=false;
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+target));
  document.querySelectorAll('#navList [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===target));
  view=target;
  // Visible banner: a debug view is now impossible to mistake for the real (broken) site.
  const banner=document.createElement('div');
  banner.textContent='⚠ Debug view: "'+target+'" — tap to exit and see the real site';
  banner.style.cssText='position:fixed;top:0;left:0;right:0;z-index:999;background:#dcb98a;color:#1b1020;font:600 13px/1.4 system-ui,sans-serif;text-align:center;padding:.5rem;cursor:pointer';
  banner.onclick=()=>{sessionStorage.removeItem(DEBUG_KEY);location.href=location.pathname;};
  document.body.appendChild(banner);
})();

/* Floating hearts and heart bursts */
const cv=$('hearts'),cx=cv.getContext('2d');let W,H,parts=[];const resize=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;};resize();addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>150)resize();});const colors=['#e9b7bd','#c9737f','#dcb98a'];
function spawn(x,y,burstMode){parts.push({x,y,s:8+Math.random()*14,vx:burstMode?(Math.random()-.5)*7:(Math.random()-.5)*.3,vy:burstMode?-Math.random()*7-1:-(.3+Math.random()*.6),a:burstMode?1:.15+Math.random()*.25,life:burstMode?120:Infinity,burst:burstMode,c:colors[Math.floor(Math.random()*colors.length)]});}
function burst(x,y,n){for(let i=0;i<n;i++)spawn(x,y,true);}
function heart(p){cx.save();cx.translate(p.x,p.y);cx.scale(p.s/20,p.s/20);cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.beginPath();cx.moveTo(0,6);cx.bezierCurveTo(-14,-4,-8,-16,0,-8);cx.bezierCurveTo(8,-16,14,-4,0,6);cx.fill();cx.restore();}
const maxAmbientHearts=matchMedia('(max-width:640px)').matches?14:22;
let heartsRAF=null;
function loop(){cx.clearRect(0,0,W,H);
  // No floating hearts on the photo-heavy pages, so scrolling stays smooth.
  if((view==='story'||view==='gallery')&&!parts.some(p=>p.burst)){parts=[];heartsRAF=requestAnimationFrame(loop);return;}if(parts.length<maxAmbientHearts&&Math.random()<.03)spawn(Math.random()*W,H+20,false);parts=parts.filter(p=>p.y>-30&&p.life>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.burst){p.vy+=.15;p.life--;p.a=Math.max(0,p.life/120);}heart(p);});heartsRAF=requestAnimationFrame(loop);}
const heartsReduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!heartsReduceMotion)heartsRAF=requestAnimationFrame(loop);
// Pause the canvas animation while the tab is hidden — nothing is visibly lost, and it
// stops burning CPU/battery in a background tab, which was the biggest ongoing cost on the page.
document.addEventListener('visibilitychange',()=>{
  if(heartsReduceMotion)return;
  if(document.hidden){if(heartsRAF){cancelAnimationFrame(heartsRAF);heartsRAF=null;}}
  else if(!heartsRAF){heartsRAF=requestAnimationFrame(loop);}
});
