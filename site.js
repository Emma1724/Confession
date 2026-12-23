document.addEventListener("DOMContentLoaded",()=>{const h=document.querySelector("header h1,header .brand");if(h){const b=document.createElement("div");b.className="brand";b.innerHTML='Daily <span>Whisper</span>';h.replaceWith(b);if(!document.querySelector("header .tagline"))b.insertAdjacentHTML("afterend",'<div class="tagline">Real Life Stories & Secrets</div>')}
const cats=[["Family","family-confessions.html"],["Marriage & Affairs","marriage-and-affairs.html"],["Relationship","relationship-confessions.html"],["AITA & Dilemmas","aita-and-dilemmas.html"],["Neighbors & Workplace","neighbors-and-workplace.html"],["Secret & Personal","secret-and-personal.html"]];
const nav=document.querySelector("nav");if(nav&&!nav.dataset.dw){nav.innerHTML=`<a href="index.html">Home</a><span class="dw-drop"><a href="family-confessions.html">Reddit Story ▾</a><span class="dw-drop-menu"><a href="family-confessions.html">Family Confessions</a><a href="marriage-and-affairs.html">Marriage &amp; Affairs</a><a href="relationship-confessions.html">Relationship Confessions</a><a href="aita-and-dilemmas.html">AITA &amp; Dilemmas</a><a href="neighbors-and-workplace.html">Neighbors &amp; Workplace</a><a href="secret-and-personal.html">Secret &amp; Personal</a></span></span><span class="dw-drop"><a href="relationship-advice.html">Relationship Advice ▾</a><span class="dw-drop-menu"><a href="relationship-advice.html#cheating-signs">Cheating Signs</a><a href="relationship-advice.html#trust-healing">Trust &amp; Healing</a><a href="relationship-advice.html#toxic-relationships">Toxic Relationships</a><a href="relationship-advice.html#marriage-advice">Marriage Advice</a></span></span><span class="dw-drop"><a href="quiz-and-zodiac.html">Quiz &amp; Zodiac ▾</a><span class="dw-drop-menu"><a href="quiz-and-zodiac.html#love-quizzes">Love Quizzes</a><a href="quiz-and-zodiac.html#personality-quizzes">Personality Quizzes</a><a href="quiz-and-zodiac.html#zodiac-love">Zodiac Love</a><a href="quiz-and-zodiac.html#zodiac-traits">Zodiac Traits</a></span></span><a href="about.html">About</a><a href="contact.html">Contact Us</a>`}
const f=document.querySelector("footer");if(f&&!f.dataset.dw){f.innerHTML='<p><strong>Daily Whisper</strong> — Real life stories & secrets.</p><p><a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a></p><p>© Daily Whisper. All rights reserved.</p>'}});
/* Social bar: inject once only if not already on page */
(function(){var src='https://advancementpubertydied.com/5e/39/46/5e394626c5452722e980a94f8be6f88d.js';if(document.querySelector('script[src="'+src+'"]'))return;var s=document.createElement('script');s.src=src;s.async=true;document.body.appendChild(s);})();

/* Top native DOM move (2026-12-23 deviation fix): CSS order par bharosa kaafi nahi —
   cache ya injected div se selector toot sakta hai. Top native div ko nav ke baad
   move karke class lagao, taake har article mein masthead/nav pehle dikhe. */
(function(){
  function fixTop(){
    var nav=document.querySelector('body>nav');
    var header=document.querySelector('body>header');
    var divs=document.querySelectorAll('body>div');
    for(var i=0;i<divs.length;i++){
      var d=divs[i];
      if(d.classList.contains('container')||d.classList.contains('header-ad')||d.classList.contains('dw-top-ad')||d.classList.contains('dw-topbar'))continue;
      if(d.querySelector(':scope>div[id^="container-"]')){
        d.classList.add('dw-top-native');
        var anchor=nav||header;
        if(anchor&&d.compareDocumentPosition(anchor)&Node.DOCUMENT_POSITION_FOLLOWING){
          anchor.parentNode.insertBefore(d,anchor.nextSibling);
        }
        break;
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixTop);
  else fixTop();
})();

/* In-story / between-cards ad slots (2026-12-23): only where a middle ad is missing.
   Existing ads are never removed or duplicated; slots load one at a time so the
   shared atOptions global cannot clash between injected units. */
(function(){
  var KEY='6952388a1eb0b98abb81566055d95b51';
  var slots=[];
  function makeSlot(cls){
    var d=document.createElement('div');
    d.className=cls;
    d.setAttribute('aria-label','Advertisement');
    slots.push(d);
    return d;
  }
  function loadSlots(){
    var i=0;
    function next(){
      if(i>=slots.length)return;
      var slot=slots[i++];
      window.atOptions={'key':KEY,'format':'iframe','height':90,'width':728,'params':{}};
      var s=document.createElement('script');
      s.src='https://advancementpubertydied.com/'+KEY+'/invoke.js';
      var done=false;
      function finish(){if(done)return;done=true;next();}
      s.onload=finish;s.onerror=finish;
      setTimeout(finish,4000);
      slot.appendChild(s);
    }
    next();
  }
  function isAd(el){
    return el.matches&&el.matches('.ad-container,.ad-box,.ad-responsive-wrapper,.dw-sidebar-ad,.dw-top-ad,.dw-home-bottom-ad,div[id^="container-"]');
  }
  function run(){
    /* --- Article pages: early slot after 3-4 paragraphs, then existing middle/end.
       Muhammad 2026-12-23: zyada scroll ke baad nahi, early + end ke qareeb;
       beech mein bohat slots nahi, chipka duplicate nahi (min 3-paragraph gap). --- */
    var content=document.querySelector('.story-text,article,.story-content,.story-content-card,.article-content,.post-content,main .content,main');
    var cards=document.querySelectorAll('.stories-list>* ,.story-grid>*,.cards-grid>*');
    var isListing=cards.length>=7;
    if(content&&!isListing){
      var paras=Array.prototype.filter.call(content.querySelectorAll('p'),function(p){
        return p.textContent.trim().length>40&&!p.closest('aside,.sidebar,footer,nav,.related,.related-stories,.faq-section');
      });
      if(paras.length>=8){
        var ads=Array.prototype.filter.call(content.querySelectorAll('.ad-container,.ad-box,.ad-responsive-wrapper,div[id^="container-"]'),function(a){
          return !a.closest('aside,.sidebar');
        });
        /* ad position = kitne paragraphs us se pehle hain */
        var adPos=ads.map(function(a){
          return paras.filter(function(p){return p.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING;}).length;
        });
        function gapOk(pos,minGap){
          return adPos.every(function(ap){return Math.abs(pos-ap)>=minGap;});
        }
        function insertAfterPara(idx,cls){
          var anchor=paras[idx];
          if(anchor.nextElementSibling&&/^H[1-6]$/.test(anchor.nextElementSibling.tagName)&&idx>2)anchor=paras[idx-1];
          anchor.parentNode.insertBefore(makeSlot(cls),anchor.nextSibling);
          return idx+1;
        }
        /* Final rule (Muhammad 2026-12-23): early kuch paragraphs baad,
           bara/lamba article ho to beech mein bhi ek, phir end par ek bas.
           Chhota article: early + end kaafi. Max injected 3, gap lazmi,
           existing koi ad remove/duplicate nahi. */
        var injected=[];
        function injectedGapOk(pos,minGap){
          return injected.every(function(ip){return Math.abs(pos-ip)>=minGap;});
        }
        /* Early: 4th paragraph ke baad (title/content pehle dikhe), agar aas paas
           3 paragraphs ke andar pehle se ad hai to skip — duplicate chipka nahi. */
        if(gapOk(4,3))injected.push(insertAfterPara(3,'dw-early-ad dw-instory-ad'));
        /* Middle: sirf lambe article (16+ paragraphs) mein, agar beech
           (35-65%) mein pehle se ad na ho to ~50% par ek slot. */
        if(paras.length>=16){
          var midPos=Math.round(paras.length/2);
          var hasMiddle=adPos.some(function(ap){var r=ap/paras.length;return r>=0.35&&r<=0.65;});
          if(!hasMiddle){
            var tries=[midPos,midPos-2,midPos+2,midPos-3,midPos+3];
            for(var t=0;t<tries.length;t++){
              var tp=tries[t];
              if(tp>=6&&tp<=paras.length-4&&gapOk(tp,3)&&injectedGapOk(tp,5)){
                injected.push(insertAfterPara(tp-1,'dw-instory-ad'));break;
              }
            }
          }
        }
        /* End: ek hi ad. Agar end ke qareeb (aakhri 4 paragraphs mein)
           pehle se ad hai to kuch inject nahi; warna aakhri paragraph
           ke baad ek slot, injected slots se 6+ paragraphs gap. */
        var endPos=paras.length;
        var hasEnd=adPos.some(function(ap){return ap>=paras.length-4;});
        if(!hasEnd&&injected.length<3&&injectedGapOk(endPos,6)){
          injected.push(insertAfterPara(paras.length-1,'dw-instory-ad dw-end-ad'));
        }
      }
    }
    /* --- Listing pages: one slot after every 6 cards, max 2, grid-safe --- */
    if(isListing){
      var list=cards[0].parentNode;
      var existing=list.querySelector('.ad-container,.ad-box,.dw-card-ad');
      if(!existing){
        var inserted=0;
        for(var n=6;n<cards.length&&inserted<2;n+=6){
          var ref=cards[n-1];
          var slot=makeSlot('dw-card-ad');
          ref.parentNode.insertBefore(slot,ref.nextSibling);
          inserted++;
        }
      }
    }
    if(slots.length)loadSlots();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
  else run();
})();

/* Deep fix 2026-12-23: top native title/hero ke BAAD + hard clamp + middle/end lazmi.
   Live verify fail tha: top native nav ke baad title se pehle bara 4-tile, height
   limit nahi, middle slot nahi, social render nahi. Ye block purane fix ke baad
   chalta hai aur teeno ko DOM mein assert-able banata hai. */
(function(){
  function clamp(el){
    if(!el||!el.style)return;
    var mob=window.innerWidth<=768;
    el.style.setProperty('max-height',mob?'240px':'300px','important');
    el.style.setProperty('overflow','hidden','important');
    var kids=el.querySelectorAll('div,iframe,img,ins,video');
    for(var i=0;i<kids.length;i++){
      kids[i].style.setProperty('max-height',mob?'200px':'260px','important');
      kids[i].style.setProperty('overflow','hidden','important');
      if(/IFRAME|IMG|VIDEO/.test(kids[i].tagName))kids[i].style.setProperty('height','auto','important');
    }
  }
  function findTop(){
    var t=document.querySelector('.dw-top-native');
    if(t)return t;
    var divs=document.querySelectorAll('body>div');
    for(var i=0;i<divs.length;i++){
      var d=divs[i];
      if(d.classList.contains('container')||d.classList.contains('header-ad')||d.classList.contains('dw-top-ad')||d.classList.contains('dw-topbar'))continue;
      if(d.querySelector(':scope>div[id^="container-"]')){d.classList.add('dw-top-native');return d;}
    }
    return null;
  }
  function moveTop(){
    var top=findTop(); if(!top)return;
    var hero=document.querySelector('.story-img-wrapper,.story-img,.hero,article img');
    var h1=document.querySelector('h1.story-title,h1');
    var anchor=hero||h1;
    if(anchor&&anchor.parentNode){
      var ref=anchor;
      /* hero wrapper ke baad; agar anchor img hai to uske wrapper ke baad */
      if(ref.tagName==='IMG'&&ref.parentNode&&ref.parentNode!==document.body)ref=ref.parentNode;
      if(top.compareDocumentPosition(ref)&Node.DOCUMENT_POSITION_FOLLOWING||top.parentNode!==ref.parentNode){
        ref.parentNode.insertBefore(top,ref.nextSibling);
      }
    }
    clamp(top);
    if(window.MutationObserver&&!top.dataset.dwClamped){
      top.dataset.dwClamped='1';
      new MutationObserver(function(){clamp(top);}).observe(top,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
    }
  }
  function ensureSlots(){
    var content=document.querySelector('.story-text,article,.story-content,.article-content,.post-content');
    if(!content)return;
    var paras=Array.prototype.filter.call(content.querySelectorAll('p'),function(p){
      return p.textContent.trim().length>40&&!p.closest('aside,.sidebar,footer,nav,.related,.related-stories,.faq-section');
    });
    if(paras.length<6)return;
    var KEY='6952388a1eb0b98abb81566055d95b51';
    function make(cls){
      var d=document.createElement('div');d.className=cls;d.setAttribute('aria-label','Advertisement');
      var s=document.createElement('script');s.async=true;
      window.atOptions={'key':KEY,'format':'iframe','height':90,'width':728,'params':{}};
      s.src='https://advancementpubertydied.com/'+KEY+'/invoke.js';
      d.appendChild(s);return d;
    }
    function adPositions(){
      var ads=Array.prototype.filter.call(content.querySelectorAll('.ad-container,.ad-box,.dw-early-ad,.dw-middle-ad,.dw-end-ad,div[id^="container-"]'),function(a){return !a.closest('aside,.sidebar');});
      return ads.map(function(a){return paras.filter(function(p){return p.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING;}).length;});
    }
    function insertAt(pos,cls){
      var idx=Math.max(0,Math.min(paras.length-1,pos-1));
      paras[idx].parentNode.insertBefore(make(cls),paras[idx].nextSibling);
    }
    /* Early: chhote purane article (6-7 paras) par purana logic >=8 ki wajah
       se slot miss karta tha — yahan lazmi ensure karo, gap ke saath. */
    if(!content.querySelector('.dw-early-ad')){
      var epos=adPositions();
      if(epos.every(function(ap){return Math.abs(4-ap)>=2;}))insertAt(4,'dw-early-ad dw-instory-ad');
    }
    /* Middle: lambe article (16+ paras) mein lazmi, existing ad se 3+ para gap
       wali qareebi jagah chun kar — chipka duplicate nahi. */
    if(paras.length>=16&&!content.querySelector('.dw-middle-ad')){
      var mid=Math.round(paras.length/2),pos=adPositions(),placed=false;
      var tries=[mid,mid-3,mid+3,mid-5,mid+5,mid-7,mid+7];
      for(var t=0;t<tries.length&&!placed;t++){
        var tp=tries[t];
        if(tp>=6&&tp<=paras.length-4&&pos.every(function(ap){return Math.abs(tp-ap)>=3;})){insertAt(tp,'dw-middle-ad dw-instory-ad');placed=true;}
      }
      if(!placed)insertAt(mid,'dw-middle-ad dw-instory-ad');
    }
    /* End: ek slot aakhri paragraph ke baad, agar dw-end-ad pehle se nahi. */
    if(!content.querySelector('.dw-end-ad')){
      var generic=content.querySelectorAll('.dw-instory-ad:not(.dw-early-ad):not(.dw-middle-ad)');
      if(generic.length){generic[generic.length-1].classList.add('dw-end-ad');}
      else insertAt(paras.length,'dw-end-ad dw-instory-ad');
    }
  }
  function ensureSocial(){
    var src='https://advancementpubertydied.com/5e/39/46/5e394626c5452722e980a94f8be6f88d.js';
    var existing=document.querySelectorAll('script[src="'+src+'"]');
    if(existing.length===1){existing[0].dataset.dwSocial='present';return;}
    if(existing.length>1){for(var i=1;i<existing.length;i++)existing[i].remove();return;}
    var s=document.createElement('script');s.src=src;s.async=true;s.dataset.dwSocial='injected';
    s.onload=function(){s.dataset.dwSocial='loaded';};
    s.onerror=function(){s.dataset.dwSocial='error';};
    document.body.appendChild(s);
  }
  function run(){try{moveTop();}catch(e){} try{ensureSlots();}catch(e){} try{ensureSocial();}catch(e){}
    /* Native script der se fill/move kare to dobara clamp+position check */
    setTimeout(function(){try{moveTop();}catch(e){}},1500);
    setTimeout(function(){try{moveTop();}catch(e){}},4000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);
  else run();
})();

/* Fix v3 2026-12-23: live phir fail — top native masthead/nav ke baad lekin
   title/hero se pehle tha, title fold ke neeche. Wajah: native script der se
   naya wrapper div body ke start mein dobara insert/move karta hai; purana
   .dw-top-native mil jaye to naya wala ignore ho jata tha, aur 1.5s/4s
   re-check ke baad koi guard nahi tha. Ab 15 second tak MutationObserver
   har top native (purana ya naya reinserted) ko hero/title ke BAAD rakhta
   hai, height clamp same (300/260). Social bar ko nahi chheda. */
(function(){
  if(window.__dwTopGuard)return; window.__dwTopGuard=1;
  var STOP=Date.now()+15000, observer=null, fixing=false;
  function clamp(el){
    if(!el||!el.style)return;
    var mob=window.innerWidth<=768,cap=mob?'240px':'300px',icap=mob?'200px':'260px';
    if(el.style.getPropertyValue('max-height')!==cap)el.style.setProperty('max-height',cap,'important');
    if(el.style.getPropertyValue('overflow')!=='hidden')el.style.setProperty('overflow','hidden','important');
    var kids=el.querySelectorAll('div,iframe,img,ins,video');
    for(var i=0;i<kids.length;i++){
      if(kids[i].style.getPropertyValue('max-height')!==icap)kids[i].style.setProperty('max-height',icap,'important');
      if(kids[i].style.getPropertyValue('overflow')!=='hidden')kids[i].style.setProperty('overflow','hidden','important');
      if(/IFRAME|IMG|VIDEO/.test(kids[i].tagName)&&kids[i].style.getPropertyValue('height')!=='auto')kids[i].style.setProperty('height','auto','important');
    }
  }
  function findTops(){
    var out=[],seen=[];
    function add(d){if(d&&seen.indexOf(d)<0){seen.push(d);out.push(d);}}
    var marked=document.querySelectorAll('.dw-top-native');
    for(var i=0;i<marked.length;i++)add(marked[i]);
    var divs=document.querySelectorAll('body>div');
    for(var j=0;j<divs.length;j++){
      var d=divs[j];
      if(d.classList.contains('container')||d.classList.contains('header-ad')||d.classList.contains('dw-top-ad')||d.classList.contains('dw-topbar'))continue;
      if(d.querySelector(':scope>div[id^="container-"]')){d.classList.add('dw-top-native');add(d);}
    }
    return out;
  }
  function anchorEl(){
    var hero=document.querySelector('.story-img-wrapper,.story-img,.hero,article img');
    var h1=document.querySelector('h1.story-title,h1');
    var ref=hero||h1;
    if(ref&&ref.tagName==='IMG'&&ref.parentNode&&ref.parentNode!==document.body)ref=ref.parentNode;
    return ref;
  }
  function fix(){
    if(fixing)return;
    var ref=anchorEl(); if(!ref||!ref.parentNode)return;
    var tops=findTops(); if(!tops.length)return;
    fixing=true;
    if(observer)observer.disconnect();
    try{
      for(var i=0;i<tops.length;i++){
        var top=tops[i];
        var beforeRef=!!(top.compareDocumentPosition(ref)&Node.DOCUMENT_POSITION_FOLLOWING);
        if(beforeRef||top.parentNode!==ref.parentNode){
          ref.parentNode.insertBefore(top,ref.nextSibling);
        }
        clamp(top);
      }
    }catch(e){}
    fixing=false;
    if(observer&&Date.now()<STOP)observer.observe(document.body,{childList:true,subtree:true});
  }
  function start(){
    fix();
    if(window.MutationObserver&&document.body){
      observer=new MutationObserver(function(){if(Date.now()<=STOP)fix();});
      observer.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){fix();if(observer)observer.disconnect();},15000);
    }
    [500,1500,4000,8000].forEach(function(ms){setTimeout(fix,ms);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
