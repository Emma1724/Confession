document.addEventListener("DOMContentLoaded",()=>{const h=document.querySelector("header h1,header .brand");if(h){const b=document.createElement("div");b.className="brand";b.innerHTML='Daily <span>Whisper</span>';h.replaceWith(b);if(!document.querySelector("header .tagline"))b.insertAdjacentHTML("afterend",'<div class="tagline">Real Life Stories & Secrets</div>')}
const cats=[["Family","family-confessions.html"],["Marriage & Affairs","marriage-and-affairs.html"],["Relationship","relationship-confessions.html"],["AITA & Dilemmas","aita-and-dilemmas.html"],["Neighbors & Workplace","neighbors-and-workplace.html"],["Secret & Personal","secret-and-personal.html"]];
const nav=document.querySelector("nav");if(nav&&!nav.dataset.dw){nav.dataset.dw="1";nav.innerHTML=`<a href="index.html">Home</a><a href="family-confessions.html">Reddit Stories</a><a href="family-confessions.html">Family Confessions</a><a href="marriage-and-affairs.html">Marriage &amp; Affairs</a><a href="relationship-advice.html">Relationship Advice</a><span class="dw-drop"><a class="dw-more-label" style="color:#64101f!important;font-weight:700" href="celebrity-news.html">More Topics &#9662;</a><span class="dw-drop-menu"><a href="celebrity-news.html">Celebrity News</a><a href="royal-family.html">Royal Family</a><a href="quiz-and-zodiac.html">Quiz &amp; Zodiac</a><a href="fashion.html">Fashion</a><a href="celebrities-affair.html">Celebrities Affair</a><a href="aita-and-dilemmas.html">AITA &amp; Dilemmas</a><a href="neighbors-and-workplace.html">Neighbors &amp; Workplace</a><a href="secret-and-personal.html">Secret &amp; Personal</a><a href="relationship-confessions.html">Relationship Confessions</a></span></span><a href="about.html">About</a><a href="contact.html">Contact Us</a>`}
const f=document.querySelector("footer");if(f&&!f.dataset.dw){f.innerHTML='<p><strong>Daily Whisper</strong> — Real life stories & secrets.</p><p><a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a></p><p>© Daily Whisper. All rights reserved.</p>'}});
/* 2026-12-23 Muhammad: har article ke ads upar, pehle jaisay.
   Pehla ad slot category/title se pehle le jata hai: pehle woh slot jo
   hero/title ke foran baad (story-text se pehle) ho, warna top native
   wrapper (body>div container- wala) jo screenshot mein hero ke baad
   aa raha tha. Agar ad pehle se category/title se upar hai to move/
   duplicate nahi. Middle/end/sidebar ads, theme, home bilkul same. */
(function(){
var HUBS=["family-confessions.html","marriage-and-affairs.html","relationship-confessions.html","aita-and-dilemmas.html","neighbors-and-workplace.html","secret-and-personal.html","relationship-advice.html","quiz-and-zodiac.html","celebrities-affair.html","about.html","contact.html","privacy-policy.html","terms.html"];
function isAd(el){return el&&(el.classList.contains("dw-ad-upar")||el.classList.contains("ad-container")||el.classList.contains("ad-box")||(el.querySelector&&el.querySelector('div[id^="container-"],iframe')));}
function moveHomeTopAd(){
  /* 2026-12-23 Muhammad: home pe bhi aise kar do — pehla ad slot
     masthead se pehle, article jaisa. Sirf home, hubs nahi.
     Home par site.js load nahi hota (magazine.js chalta hai), is liye
     yehi logic magazine.js mein bhi append hai; dono chal jayen to
     dw-ad-upar check duplicate rokta hai. */
  var header=document.querySelector("body>header,header");
  if(!header)return;
  var cand=document.querySelector("body>.header-ad");
  if(!cand){
    var tops=document.querySelectorAll("body>div");
    for(var i=0;i<tops.length;i++){
      if(tops[i].classList.contains("container"))continue;
      if(tops[i].querySelector(':scope>div[id^="container-"]')){cand=tops[i];break;}
    }
  }
  if(!cand)return;
  var topbar=document.querySelector("body>.dw-topbar");
  var anchor=(topbar&&topbar.parentNode===document.body)?topbar:header;
  if(cand.classList.contains("dw-ad-upar")&&cand.nextElementSibling===anchor)return;
  cand.classList.add("dw-ad-upar");
  /* site.css body flex order header-ad ko order:3 (nav ke baad) deta
     hai, is liye DOM move ke saath order:-1 lazmi hai warna ad
     visually phir nav ke neeche dikhega */
  cand.style.order="-1";
  cand.style.margin="0 auto 4px";
  cand.style.maxWidth="100%";
  cand.style.overflow="hidden";
  anchor.parentNode.insertBefore(cand,anchor);
}
function moveTopAd(){
  var page=(location.pathname.split("/").pop()||"").toLowerCase();
  if(page===""||page==="index.html"){moveHomeTopAd();return;}
  if(HUBS.indexOf(page)>-1)return;
  var card=document.querySelector(".story-content-card");
  if(!card||!card.querySelector(".story-text"))return;
  var anchor=card.querySelector(".story-category")||card.querySelector("h1.story-title,h1");
  if(!anchor)return;
  if(isAd(anchor.previousElementSibling))return; /* ad pehle se upar hai */
  var storyText=card.querySelector(".story-text"),cand=null,slots,i,s;
  slots=card.querySelectorAll(".ad-container,.ad-box,.ad-responsive-wrapper,.dw-top-ad");
  for(i=0;i<slots.length;i++){s=slots[i];
    /* sirf hero/title ke foran baad wala slot, story-text ke andar
       wala middle ad nahi chhedna */
    if(s.parentNode===card&&(anchor.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING)){cand=s;break;}
  }
  if(!cand){
    var tops=document.querySelectorAll("body>div");
    for(i=0;i<tops.length;i++){s=tops[i];
      if(s.classList.contains("container"))continue;
      if(s.querySelector(':scope>div[id^="container-"]')){cand=s;break;}
    }
  }
  if(!cand)return;
  cand.classList.add("dw-ad-upar");
  cand.style.margin="0 0 18px";
  cand.style.maxWidth="100%";
  cand.style.overflow="hidden";
  anchor.parentNode.insertBefore(cand,anchor);
}
var fixing=false;
function guard(){
  moveTopAd();
  [500,1500,4000,8000].forEach(function(t){setTimeout(moveTopAd,t);});
  if(window.MutationObserver&&document.body){
    var ob=new MutationObserver(function(){
      if(fixing)return;fixing=true;
      try{moveTopAd();}catch(e){}
      fixing=false;
    });
    ob.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){ob.disconnect();},15000);
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",guard);
else guard();
})();
/* 2026-12-23 fix: home filled front banner masthead/topbar se pehle
   (magazine.js wala hi block; home asal mein magazine.js load karta
   hai, dono chal jayen to dw-front-upar check duplicate rokta hai).
   Native header-ad jahan hai waisa, article logic same. */
(function(){
function moveHomeFrontBanner(){
  var page=(location.pathname.split("/").pop()||"").toLowerCase();
  if(page!==""&&page!=="index.html")return;
  var header=document.querySelector("body>header,header");
  if(!header)return;
  var banner=document.querySelector(".dw-home-top-ad");
  if(!banner)return;
  /* Banner DOM mein pehle tha lekin body flex order usay visually
     nav ke neeche dikha raha tha: flex container ke andar anchor se
     pehle rakhna kaafi nahi. Banner ko body ke bilkul start par le
     jao aur order/position/width/display inline !important set karo
     taake koi CSS flex order override na kare. Header fixed ho tab
     bhi body start wala banner sab se upar rahega. */
  if(banner.classList.contains("dw-front-upar")&&banner.parentNode===document.body&&banner===document.body.firstElementChild&&banner.style.getPropertyPriority("order")==="important")return;
  banner.classList.add("dw-front-upar");
  banner.style.setProperty("order","-1","important");
  banner.style.setProperty("position","static","important");
  banner.style.setProperty("width","100%","important");
  banner.style.setProperty("max-width","100%","important");
  banner.style.setProperty("display","block","important");
  banner.style.setProperty("margin","0 auto 4px","important");
  banner.style.setProperty("text-align","center","important");
  banner.style.setProperty("overflow","hidden","important");
  document.body.insertBefore(banner,document.body.firstChild);
}
var fixing=false;
function guard(){
  moveHomeFrontBanner();
  [500,1500,4000,8000].forEach(function(t){setTimeout(moveHomeFrontBanner,t);});
  if(window.MutationObserver&&document.body){
    var ob=new MutationObserver(function(){
      if(fixing)return;fixing=true;
      try{moveHomeFrontBanner();}catch(e){}
      fixing=false;
    });
    ob.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){ob.disconnect();},15000);
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",guard);
else guard();
})();

/* Daily Whisper branding guard (Dec 28 SEO): purani Confession Hub branding visible footer/title mein Daily Whisper */
(function(){function fix(){try{document.querySelectorAll('footer p,footer').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('Confession Hub')>-1)el.textContent=el.textContent.replace(/Confession Hub/g,'Daily Whisper');});if(document.title.indexOf(' - Confessions')>-1)document.title=document.title.replace(' - Confessions',' | Daily Whisper');}catch(e){}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();})();

/* Dec 28 SEO rest: bulk branding (283 pages) + BreadcrumbList schema, ads/design untouched */
(function(){function run(){try{
 document.title=document.title.replace(/Confession Hub/g,'Daily Whisper').replace(/\s*[-|]\s*Confessions\s*$/,' | Daily Whisper');
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;
 while(n=walker.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf('Confession Hub')>-1)n.nodeValue=n.nodeValue.replace(/Confession Hub/g,'Daily Whisper');}
 if(!document.querySelector('script[data-dw-breadcrumb]')&&![].some.call(document.querySelectorAll('script[type="application/ld+json"]'),function(x){return x.textContent.indexOf('BreadcrumbList')>-1})){
  var path=location.pathname.replace(/^\//,'');var h1=document.querySelector('h1');
  var name=h1?h1.textContent.trim():document.title.replace(/\s*\|\s*Daily Whisper\s*$/,'');
  var items=[{"@type":"ListItem","position":1,"name":"Home","item":"https://dailywhisper.site/"}];
  if(path&&path!=='index.html'){items.push({"@type":"ListItem","position":2,"name":name,"item":"https://dailywhisper.site/"+path});}
  var s=document.createElement('script');s.type='application/ld+json';s.setAttribute('data-dw-breadcrumb','1');
  s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items});
  document.head.appendChild(s);}
}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();


/* Dec 28 not-indexed fix: hub pages se discovered/crawled pages ko internal links, ads/design untouched */
(function(){function run(){try{
 var hubs=['family-confessions.html','marriage-and-affairs.html','relationship-confessions.html','aita-and-dilemmas.html','neighbors-and-workplace.html','secret-and-personal.html','relationship-advice.html','quiz-and-zodiac.html','royal-family.html','celebrity-news.html','celebrities-affair.html','fashion.html'];
 var path=location.pathname.replace(/^\//,'');
 if(hubs.indexOf(path)===-1||document.querySelector('[data-dw-hub-links]'))return;
 var links=[{"href": "sleeping-with-sisters-husband-confession.html", "title": "Sleeping With Sisters Husband Confession"}, {"href": "wife-affair-dad-confession.html", "title": "Wife Affair Dad Confession"}, {"href": "unexpected-family-gathering-confession.html", "title": "Unexpected Family Gathering Confession"}, {"href": "unforgettable-family-visit-confession.html", "title": "Unforgettable Family Visit Confession"}, {"href": "uncovering-the-unthinkable-confession.html", "title": "Uncovering The Unthinkable Confession"}, {"href": "the-shadow-of-the-past-confession.html", "title": "The Shadow Of The Past Confession"}, {"href": "the-unwanted-crush-household-confession.html", "title": "The Unwanted Crush Household Confession"}, {"href": "navigating-household-boundaries-confession.html", "title": "Navigating Household Boundaries Confession"}, {"href": "the-ultimate-boundary-violation-confession.html", "title": "The Ultimate Boundary Violation Confession"}, {"href": "she-said-she-loved-me-but-just-cant.html", "title": "She Said She Loved Me But Just Cant"}, {"href": "wife-cheating-update-story.html", "title": "I Recorded My Wife Cheating on Me (Update)"}, {"href": "my-daughter-found-out-about-my-affair.html", "title": "My Daughter Found Out About My Affair"}, {"href": "sister-dropped-kids-after-my-night-shift-door-code.html", "title": "Sister Dropped Kids After My Night Shift Door Code"}, {"href": "husband-always-on-his-phone-ignoring-me.html", "title": "Husband Always On His Phone Ignoring Me"}, {"href": "signs-your-husband-is-emotionally-unavailable.html", "title": "Signs Your Husband Is Emotionally Unavailable"}, {"href": "signs-your-wife-is-unhappy-in-marriage.html", "title": "Signs Your Wife Is Unhappy In Marriage"}, {"href": "signs-your-husband-is-lying-to-you.html", "title": "Signs Your Husband Is Lying To You"}, {"href": "husband-doesnt-help-with-kids-what-to-do.html", "title": "Husband Doesnt Help With Kids What To Do"}, {"href": "most-loyal-zodiac-signs-in-love.html", "title": "Most Loyal Zodiac Signs In Love"}];
 var sec=document.createElement('section');sec.setAttribute('data-dw-hub-links','1');
 sec.style.cssText='max-width:900px;margin:28px auto;padding:20px;background:#fff8ec;border:1px solid #e4d3ae;border-radius:10px';
 var h=document.createElement('h2');h.textContent='More Stories Readers Are Reading';h.style.cssText='color:#64101f;margin:0 0 12px';sec.appendChild(h);
 var ul=document.createElement('ul');ul.style.cssText='margin:0;padding-left:20px;line-height:1.9';
 links.forEach(function(l){var li=document.createElement('li');var a=document.createElement('a');a.href=l.href;a.textContent=l.title;a.style.color='#12263f';li.appendChild(a);ul.appendChild(li);});
 sec.appendChild(ul);
 var footer=document.querySelector('footer');
 if(footer&&footer.parentNode)footer.parentNode.insertBefore(sec,footer);else document.body.appendChild(sec);
}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
