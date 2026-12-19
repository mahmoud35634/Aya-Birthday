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
  letter: "Type what is in your heart here.\n\nYou can write many paragraphs. Leave an empty line between them.",
  signature: "Forever yours, Your Name",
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
      {src:"images/April-26/Cin.jpg",caption:"من أحلي الايام معاكى بعيدا عن أنها قبل الكسر بيوم  بس بحبه"},
      {src:"images/April-26/Sushi.jpg",caption:"الاكل الحرام طعمه احلي من الشئ ده"},
      {src:"images/April-26/tnmr.jpg",caption:"متنمره بس بحبك بعيدا بس كنت مبسوط انك كنتي موجوده"}

    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"The song of that day"}
  },
    {
    date: "May 2026", title: "شهر الانتظار", text: "من هنا معتبر نفسي علاقتنا طلعت رسمي فهمي نظمي للعيلة بعد مقابلات وانتظار كتير في فتره الجبس",
    photos: [
      {src:"images/April-26/Cin.jpg",caption:"من أحلي الايام معاكى بعيدا عن أنها قبل الكسر بيوم  بس بحبه"},
      {src:"images/April-26/Sushi.jpg",caption:"الاكل الحرام طعمه احلي من الشئ ده"},
      {src:"images/April-26/tnmr.jpg",caption:"متنمره بس بحبك بعيدا بس كنت مبسوط انك كنتي موجوده"}

    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"The song of that day"}
  },
    {
    date: "Jun 2026", title: "اهااااااا هنا سأسكت طويلا , احتراما وتقديرا لهذا الجمال", text: "Write the story of April here.",
    photos: [
      {src:"video/Jun-26/dbla.mp4",caption:"من أحلي الايام معاكى بعيدا عن أنها قبل الكسر بيوم  بس بحبه"},
      {src:"images/April-26/Sushi.jpg",caption:"الاكل الحرام طعمه احلي من الشئ ده"},
      {src:"images/April-26/tnmr.jpg",caption:"متنمره بس بحبك بعيدا بس كنت مبسوط انك كنتي موجوده"}

    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"The song of that day"}
  },
    {
    date: "April 2026", title: "شهر الأفلمنات كلها والعوائق حرفيا", text: "Write the story of April here.",
    photos: [
      {src:"images/April-26/Cin.jpg",caption:"من أحلي الايام معاكى بعيدا عن أنها قبل الكسر بيوم  بس بحبه"},
      {src:"images/April-26/Sushi.jpg",caption:"الاكل الحرام طعمه احلي من الشئ ده"},
      {src:"images/April-26/tnmr.jpg",caption:"متنمره بس بحبك بعيدا بس كنت مبسوط انك كنتي موجوده"}

    ],
    music: {src:"music/اغنية وجع الهوي.mp3",title:"The song of that day"}
  },
  {
    date: "26 December 2026", title: "Today, your day", text: "Write about today here.",
    photos: [{src:"images/3-a.jpg",caption:""},{src:"images/3-b.jpg",caption:""}],
    music: {src:"music/song3.mp3",title:"Happy birthday, my love"}
  }
];
SITE.pages = {
  about: {title:"About Aya",sub:"The girl who changed everything"},
  reasons: "Things I love about you",
  story: {title:"Our Story",sub:"From December 2025 until today هو حرفيا من يوم 30 نوفمبر عشان المصداقية بس "},
  gallery: {title:"Gallery",sub:"Every picture, one place"}
};
const ABOUT = {
  photo:"images/sssss/aya.jpg",
  intro:"Write about Aya here. Who she is, what makes her special, and what she means to you.\n\nYou can write more than one paragraph.",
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
$('letter').innerHTML = '<span class="to"></span><span class="body"></span><span class="sign"></span>';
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
  img.fetchPriority='low';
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
CHAPTERS.forEach(c=>{
  const sec=document.createElement('article');sec.className='chapter';
  sec.innerHTML='<div class="date"><time></time><br><h3></h3></div><p class="story"></p><div class="gallery"></div><div class="player"><button class="icon-btn" aria-label="Play song">▶</button><div class="meta"><strong></strong><div class="bar" role="slider" aria-label="Song progress" tabindex="0"><i></i></div></div><span class="time" style="font-size:.8rem;color:var(--muted)">0:00</span></div>';
  sec.querySelector('time').textContent=c.date;sec.querySelector('h3').textContent=c.title;sec.querySelector('.story').textContent=c.text;
  const gal=sec.querySelector('.gallery'),list=c.photos||[];list.forEach((ph,pi)=>gal.appendChild(makePhotoButton(ph,list,pi)));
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
function typeCard(){if(typed)return;typed=true;const el=$('letter').querySelector('.body');let i=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=SITE.letter;return;} (function next(){el.textContent=SITE.letter.slice(0,++i);if(i<SITE.letter.length)setTimeout(next,32);})();}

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
const cv=$('hearts'),cx=cv.getContext('2d');let W,H,parts=[];const resize=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;};resize();addEventListener('resize',resize);const colors=['#e9b7bd','#c9737f','#dcb98a'];
function spawn(x,y,burstMode){parts.push({x,y,s:8+Math.random()*14,vx:burstMode?(Math.random()-.5)*7:(Math.random()-.5)*.3,vy:burstMode?-Math.random()*7-1:-(.3+Math.random()*.6),a:burstMode?1:.15+Math.random()*.25,life:burstMode?120:Infinity,burst:burstMode,c:colors[Math.floor(Math.random()*colors.length)]});}
function burst(x,y,n){for(let i=0;i<n;i++)spawn(x,y,true);}
function heart(p){cx.save();cx.translate(p.x,p.y);cx.scale(p.s/20,p.s/20);cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.beginPath();cx.moveTo(0,6);cx.bezierCurveTo(-14,-4,-8,-16,0,-8);cx.bezierCurveTo(8,-16,14,-4,0,6);cx.fill();cx.restore();}
function loop(){cx.clearRect(0,0,W,H);if(parts.length<22&&Math.random()<.03)spawn(Math.random()*W,H+20,false);parts=parts.filter(p=>p.y>-30&&p.life>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.burst){p.vy+=.15;p.life--;p.a=Math.max(0,p.life/120);}heart(p);});requestAnimationFrame(loop);}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)loop();
