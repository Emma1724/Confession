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
