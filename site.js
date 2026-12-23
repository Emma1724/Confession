document.addEventListener("DOMContentLoaded",()=>{const h=document.querySelector("header h1,header .brand");if(h){const b=document.createElement("div");b.className="brand";b.innerHTML='Daily <span>Whisper</span>';h.replaceWith(b);if(!document.querySelector("header .tagline"))b.insertAdjacentHTML("afterend",'<div class="tagline">Real Life Stories & Secrets</div>')}
const cats=[["Family","family-confessions.html"],["Marriage & Affairs","marriage-and-affairs.html"],["Relationship","relationship-confessions.html"],["AITA & Dilemmas","aita-and-dilemmas.html"],["Neighbors & Workplace","neighbors-and-workplace.html"],["Secret & Personal","secret-and-personal.html"]];
const nav=document.querySelector("nav");if(nav&&!nav.dataset.dw){nav.innerHTML=`<a href="index.html">Home</a><span class="dw-drop"><a href="family-confessions.html">Reddit Story ▾</a><span class="dw-drop-menu"><a href="family-confessions.html">Family Confessions</a><a href="marriage-and-affairs.html">Marriage &amp; Affairs</a><a href="relationship-confessions.html">Relationship Confessions</a><a href="aita-and-dilemmas.html">AITA &amp; Dilemmas</a><a href="neighbors-and-workplace.html">Neighbors &amp; Workplace</a><a href="secret-and-personal.html">Secret &amp; Personal</a></span></span><span class="dw-drop"><a href="relationship-advice.html">Relationship Advice ▾</a><span class="dw-drop-menu"><a href="relationship-advice.html#cheating-signs">Cheating Signs</a><a href="relationship-advice.html#trust-healing">Trust &amp; Healing</a><a href="relationship-advice.html#toxic-relationships">Toxic Relationships</a><a href="relationship-advice.html#marriage-advice">Marriage Advice</a></span></span><span class="dw-drop"><a href="quiz-and-zodiac.html">Quiz &amp; Zodiac ▾</a><span class="dw-drop-menu"><a href="quiz-and-zodiac.html#love-quizzes">Love Quizzes</a><a href="quiz-and-zodiac.html#personality-quizzes">Personality Quizzes</a><a href="quiz-and-zodiac.html#zodiac-love">Zodiac Love</a><a href="quiz-and-zodiac.html#zodiac-traits">Zodiac Traits</a></span></span><a href="about.html">About</a><a href="contact.html">Contact Us</a>`}
const f=document.querySelector("footer");if(f&&!f.dataset.dw){f.innerHTML='<p><strong>Daily Whisper</strong> — Real life stories & secrets.</p><p><a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a></p><p>© Daily Whisper. All rights reserved.</p>'}});
/* 2026-12-23 Muhammad: har article ke ads upar, pehle jaisay.
   Pehla ad slot category/title se pehle le jata hai: pehle woh slot jo
   hero/title ke foran baad (story-text se pehle) ho, warna top native
   wrapper (body>div container- wala) jo screenshot mein hero ke baad
   aa raha tha. Agar ad pehle se category/title se upar hai to move/
   duplicate nahi. Middle/end/sidebar ads, theme, home bilkul same. */
(function(){
var HUBS=["","index.html","family-confessions.html","marriage-and-affairs.html","relationship-confessions.html","aita-and-dilemmas.html","neighbors-and-workplace.html","secret-and-personal.html","relationship-advice.html","quiz-and-zodiac.html","celebrities-affair.html","about.html","contact.html","privacy-policy.html","terms.html"];
function isAd(el){return el&&(el.classList.contains("dw-ad-upar")||el.classList.contains("ad-container")||el.classList.contains("ad-box")||(el.querySelector&&el.querySelector('div[id^="container-"],iframe')));}
function moveTopAd(){
  var page=(location.pathname.split("/").pop()||"").toLowerCase();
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
