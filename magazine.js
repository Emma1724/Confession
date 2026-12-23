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
if(nav){nav.className='dw-nav';nav.innerHTML='<a href="family-confessions.html">Reddit Stories</a><a href="relationship-advice.html">Relationship Advice</a><a href="quiz-and-zodiac.html">Quiz &amp; Zodiac</a><a href="celebrities-affair.html">Celebrities Affair</a><a href="family-confessions.html">Family</a><a href="marriage-and-affairs.html">Marriage &amp; Affairs</a><a href="aita-and-dilemmas.html">AITA</a>';}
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
var extraAd=document.querySelector('main .dw-home-bottom-ad');var quiz=document.querySelector('.dw-quiz');if(extraAd&&quiz)quiz.parentNode.insertBefore(extraAd,quiz);var footer=document.querySelector('footer');
if(footer&&!document.querySelector('.dw-footer-strip')){var strip=document.createElement('div');strip.className='dw-footer-strip';strip.textContent='DAILY WHISPER • REAL STORIES. HIDDEN SECRETS. HONEST ADVICE.';footer.appendChild(strip);}
})();
