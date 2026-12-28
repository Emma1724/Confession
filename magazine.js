(function(){
function esc(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function data(card){if(!card)return null;var a=card.querySelector('.story-title a')||card.querySelector('a');var img=card.querySelector('img');var ex=card.querySelector('.story-excerpt');var cat=card.querySelector('.story-category');return{href:a?a.getAttribute('href'):'#',title:a?a.textContent.trim():'',img:img?img.getAttribute('src'):'daily-whisper-placeholder.svg',excerpt:ex?ex.textContent.trim():'',cat:cat?cat.textContent.trim():(card.getAttribute('data-category')||'Daily Whisper')};}
var cards=[].slice.call(document.querySelectorAll('.stories-list .main-story-card'));
if(!cards.length)return;
var cover=data(cards[0]);
var picks=cards.slice(1,4).map(data);
var pop=[].slice.call(document.querySelectorAll('.popular-post-item a')).slice(0,3).map(function(a){return{href:a.getAttribute('href'),title:a.textContent.trim()};});
if(pop.length<3)pop=cards.slice(4,7).map(function(c){var d=data(c);return{href:d.href,title:d.title,cat:d.cat};});
var header=document.querySelector('header');
var top=document.createElement('div');top.className='dw-topbar';
top.innerHTML='<div class="dw-topbar-in"><span class="dw-trending">🔥 Trending</span><span class="dw-top-sep">|</span><a href="quiz-and-zodiac.html">Quiz</a><span class="dw-top-spacer"></span><button type="button" class="dw-search-btn" aria-label="Search">⌕ Search</button></div>';
if(header&&header.parentNode)header.parentNode.insertBefore(top,header);
var brand=document.querySelector('header .brand');
if(brand&&!document.querySelector('.dw-diamond-rule')){var rule=document.createElement('div');rule.className='dw-diamond-rule';rule.innerHTML='<span>◆</span>';brand.parentNode.insertBefore(rule,brand.nextSibling);}
var tag=document.querySelector('header .tagline');if(tag)tag.innerHTML='❦&nbsp; Real Stories. Hidden Secrets. Honest Advice. &nbsp;❦';
var nav=document.querySelector('nav');
if(nav){nav.className='dw-nav';nav.dataset.dw='1';nav.innerHTML='<a href="index.html">Home</a><a href="family-confessions.html">Reddit Stories</a><a href="family-confessions.html">Family Confessions</a><a href="marriage-and-affairs.html">Marriage &amp; Affairs</a><a href="relationship-advice.html">Relationship Advice</a><span class="dw-drop"><a class="dw-more-label" style="color:#64101f!important;font-weight:700" href="celebrity-news.html">More Topics &#9662;</a><span class="dw-drop-menu"><a href="celebrity-news.html">Celebrity News</a><a href="royal-family.html">Royal Family</a><a href="quiz-and-zodiac.html">Quiz &amp; Zodiac</a><a href="fashion.html">Fashion</a><a href="celebrities-affair.html">Celebrities Affair</a><a href="aita-and-dilemmas.html">AITA &amp; Dilemmas</a><a href="neighbors-and-workplace.html">Neighbors &amp; Workplace</a><a href="secret-and-personal.html">Secret &amp; Personal</a><a href="relationship-confessions.html">Relationship Confessions</a></span></span><a href="about.html">About</a><a href="contact.html">Contact Us</a>';}
var main=document.querySelector('main.container')||document.querySelector('main');
var hero=document.querySelector('.hero');
var wrap=document.createElement('div');wrap.className='dw-magazine';
var most=pop.map(function(p,i){return '<a class="dw-most-item" href="'+p.href+'"><span class="dw-most-num">'+(i+1)+'</span><span><span class="dw-most-title">'+esc(p.title)+'</span><span class="dw-most-meta">'+esc(p.cat||'Trending')+' · '+(4+i)+' min read</span></span></a>';}).join('');
var pickHtml=picks.map(function(p){return '<article class="dw-pick"><a class="dw-pick-img" href="'+p.href+'"><img loading="lazy" src="'+p.img+'" alt="" onerror="this.src=\'daily-whisper-placeholder.svg\'"><span class="dw-pill">'+esc(p.cat)+'</span></a><h3><a href="'+p.href+'">'+esc(p.title)+'</a></h3><p>'+esc(p.excerpt)+'</p><a class="dw-read-link" href="'+p.href+'">Read Article →</a></article>';}).join('');
wrap.innerHTML=
'<section class="dw-hero-row"><article class="dw-cover"><img src="'+cover.img+'" alt="" onerror="this.src=\'daily-whisper-placeholder.svg\'"><div class="dw-cover-shade"></div><div class="dw-cover-text"><p class="dw-cover-kicker">TODAY\'S COVER STORY</p><h2><a href="'+cover.href+'">'+esc(cover.title)+'</a></h2><p>'+esc(cover.excerpt)+'</p><a class="dw-gold-btn" href="'+cover.href+'">Read the Full Story →</a></div></article>'+
'<aside class="dw-most"><div class="dw-most-crown">♛</div><h2>Most Read Today</h2><div class="dw-flourish">❦ ◆ ❦</div>'+most+'<a class="dw-most-all" href="index.html">View All Trending Stories →</a></aside></section>'+
'<section class="dw-picks"><h2 class="dw-picks-title"><span></span>Editor\'s Picks For You<span></span></h2><p class="dw-picks-sub">♥ Stories women can\'t stop talking about</p><div class="dw-picks-grid">'+pickHtml+'</div></section>'+
'<section class="dw-quiz"><div class="dw-quiz-head"><div class="dw-most-crown">♛</div><h2>Quiz &amp; Zodiac</h2><p>Discover what your heart already knows</p></div><div class="dw-quiz-grid"><div class="dw-wheel" aria-hidden="true">♈♉♊♋<br>♌ ☀ ♍<br>♎♏♐♑<br>♒♓ ✦</div>'+
'<article class="dw-quiz-card"><a href="does-he-love-me-quiz.html"><img loading="lazy" src="does-he-love-me-quiz.webp" alt="" onerror="this.src=\'daily-whisper-placeholder.svg\'"><span class="dw-pill">QUIZ • 2 MINUTES</span></a><h3>Does He Love Me?</h3><a class="dw-gold-pill" href="does-he-love-me-quiz.html">Take the Quiz →</a></article>'+
'<article class="dw-quiz-card"><a href="zodiac-signs-most-likely-to-cheat.html"><img loading="lazy" src="zodiac-signs-most-likely-to-cheat.webp" alt="" onerror="this.src=\'daily-whisper-placeholder.svg\'"><span class="dw-pill">ZODIAC • RANKING</span></a><h3>Zodiac Signs Most Likely to Cheat</h3><a class="dw-gold-pill" href="zodiac-signs-most-likely-to-cheat.html">See Your Sign →</a></article></div></section>';
if(main){if(hero&&hero.parentNode===main)main.insertBefore(wrap,hero);else main.insertBefore(wrap,main.firstChild);}
var searchBtn=document.querySelector('.dw-search-btn');
var searchInput=document.getElementById('search');
if(searchBtn&&searchInput){searchBtn.addEventListener('click',function(){searchInput.scrollIntoView({behavior:'smooth',block:'center'});searchInput.focus();});}
var footer=document.querySelector('footer');
if(footer&&!document.querySelector('.dw-footer-strip')){var strip=document.createElement('div');strip.className='dw-footer-strip';strip.textContent='DAILY WHISPER • REAL STORIES. HIDDEN SECRETS. HONEST ADVICE.';footer.appendChild(strip);}
})();
/* 2026-12-23 Muhammad: home pe bhi aise kar do — home ka pehla ad slot
   masthead se pehle, article jaisa. magazine.js sirf home par load
   hota hai, is liye home wala move yahan hai (site.js mein bhi hai;
   dono chal jayen to dw-ad-upar check duplicate rokta hai).
   Front banner (nav ke neeche), baqi home ads aur theme same. */
(function(){
function moveHomeTopAd(){
  var page=(location.pathname.split("/").pop()||"").toLowerCase();
  if(page!==""&&page!=="index.html")return;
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
var fixing=false;
function guard(){
  moveHomeTopAd();
  [500,1500,4000,8000].forEach(function(t){setTimeout(moveHomeTopAd,t);});
  if(window.MutationObserver&&document.body){
    var ob=new MutationObserver(function(){
      if(fixing)return;fixing=true;
      try{moveHomeTopAd();}catch(e){}
      fixing=false;
    });
    ob.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){ob.disconnect();},15000);
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",guard);
else guard();
})();
/* 2026-12-23 fix: home par masthead se pehle native header-ad visible
   nahi hua, filled front banner nav ke neeche tha. Muhammad ko home
   par bhi ad upar chahiye article jaisa, is liye filled front banner
   (.dw-home-top-ad) masthead/topbar se pehle move hota hai. Native
   header-ad jahan hai waisa hi rehta hai, duplicate nahi, theme aur
   baqi ads same. */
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
