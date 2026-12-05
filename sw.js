<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#6f4a9a">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<title>Sisterhood</title>
<style>
:root{--bg1:#faf7fd;--bg2:#fcecf0;--ink:#3d1f5e;--mute:#5f5875;--acc:#6f4a9a;--onacc:#fff;--card:rgba(255,255,255,.8);--line:#e3d9f0;--warn:#a8432f;--warnbg:#fbe7e2;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg1:#1a1325;--bg2:#241822;--ink:#efe8fa;--mute:#b9aed0;--acc:#b794e6;--onacc:#1a1325;--card:rgba(42,32,56,.85);--line:#3b2e50;--warn:#f2a893;--warnbg:#3b221c;color-scheme:dark}}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;min-height:100vh;background:linear-gradient(160deg,var(--bg1),var(--bg2)) fixed;color:var(--ink);font:17px/1.55 system-ui,-apple-system,"Segoe UI","Noto Sans Ethiopic","Nyala",sans-serif}
header{position:sticky;top:0;z-index:10;background:var(--card);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top,0px)}
.bar{max-width:1000px;margin:0 auto;padding:10px 18px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}
.logo{font:600 1.5rem Georgia,"Times New Roman",serif;color:var(--ink);text-decoration:none;margin-right:auto}
nav{display:flex;gap:4px;order:3;flex-basis:100%;overflow-x:auto}
nav a{padding:6px 14px;border-radius:99px;color:var(--mute);text-decoration:none;white-space:nowrap;font-size:.95rem}
nav a.on{background:var(--acc);color:var(--onacc)}
@media(min-width:760px){nav{order:0;flex-basis:auto}}
.tools{display:flex;gap:8px;align-items:center}
.lang{display:flex;border:1px solid var(--line);border-radius:99px;padding:3px}
.lang button{border:0;background:none;padding:4px 10px;border-radius:99px;color:var(--mute);font:inherit;font-size:.9rem;cursor:pointer}
.lang button.on{background:var(--ink);color:var(--bg1)}
.pill{border:1px solid var(--line);background:var(--card);color:var(--ink);padding:6px 14px;border-radius:99px;font:inherit;font-size:.9rem;cursor:pointer}
main{max-width:1000px;margin:0 auto;padding:44px 18px 80px}
.narrow{max-width:560px}
h1{font:400 clamp(2rem,6vw,3.6rem)/1.12 Georgia,"Times New Roman",serif;margin:18px 0;letter-spacing:-.01em}
h1 em{color:var(--acc)}
h2{font:400 1.9rem/1.2 Georgia,serif;margin:0 0 10px}
p{margin:0 0 14px}.mute{color:var(--mute)}
.eyebrow{display:inline-block;background:var(--line);color:var(--acc);padding:7px 16px;border-radius:99px;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin:26px 0 18px}
.btn{display:block;width:100%;text-align:left;padding:16px 18px;margin:0 0 12px;border-radius:18px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer;text-decoration:none}
.btn small{display:block;color:var(--mute);font-size:.88rem}
.btn.pri{background:var(--acc);color:var(--onacc);border-color:var(--acc)}.btn.pri small{color:inherit;opacity:.85}
.btn.warn{background:var(--warnbg);border-color:var(--warn);color:var(--warn)}
.btns .btn{width:auto;margin:0;border-radius:99px;padding:16px 30px;text-align:center}
.btn:focus-visible,.pill:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.num{display:flex;justify-content:space-between;padding:16px 18px;margin:0 0 12px;border-radius:18px;background:var(--card);border:1.5px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600}
.note{font-size:.85rem;color:var(--mute)}
.two{display:grid;gap:16px}@media(min-width:700px){.two{grid-template-columns:1fr 1fr}}
.box{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px}
.box ul{margin:8px 0 0;padding-left:20px}.box li{margin-bottom:6px}
#log{min-height:240px;max-height:52vh;overflow:auto;padding:4px 2px}
.b{max-width:86%;padding:10px 15px;border-radius:18px;margin:9px 0;white-space:pre-wrap}
.me{margin-left:auto;background:var(--acc);color:var(--onacc);border-bottom-right-radius:6px}
.bot{background:var(--card);border:1px solid var(--line);border-bottom-left-radius:6px}
.alert{background:var(--warnbg);border:1.5px solid var(--warn);color:var(--warn);border-radius:16px;padding:12px 14px;margin:9px 0}
.alert a{color:inherit;font-weight:700}
.chip{display:inline-block;margin:4px 6px 0 0;padding:6px 12px;border-radius:99px;border:1px solid var(--acc);color:var(--acc);text-decoration:none;font-size:.9rem}
form{display:flex;gap:10px;margin-top:12px}
input{flex:1;min-width:0;padding:14px 16px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
form .btn{width:auto;margin:0;border-radius:99px;padding:0 24px}
main,.bar{max-width:1100px}
@media (prefers-color-scheme:light){body{background:radial-gradient(900px 600px at 0% 8%,rgba(190,160,235,.28),transparent 60%),radial-gradient(900px 600px at 100% 100%,rgba(250,200,215,.4),transparent 60%),linear-gradient(160deg,var(--bg1),var(--bg2)) fixed}}
.logo{font-weight:500;font-size:1.65rem}
.hero{padding:48px 0 36px;min-height:60vh;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
.eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:.78rem;font-weight:600;letter-spacing:.18em;color:var(--acc);background:var(--line);padding:9px 18px}
.eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--acc)}
h1{font-size:clamp(2.4rem,7vw,4.6rem);line-height:1.08;max-width:13em}
h1 em{font-style:italic}
.btns .btn.pri{box-shadow:0 12px 26px rgba(111,74,154,.32)}
.btns .btn:not(.pri){background:var(--card)}
section{scroll-margin-top:120px}
.sec{padding:60px 0 0}
.cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));margin-top:22px}
.card{display:block;text-align:left;padding:22px;border-radius:22px;background:var(--card);border:1px solid var(--line);color:var(--ink);font:inherit;position:relative}
button.card{cursor:pointer}
.card .ico{font-size:1.6rem}
.card h3{font:400 1.25rem Georgia,serif;margin:10px 0 6px}
.card p{margin:0;color:var(--mute);font-size:.95rem}
.badge{position:absolute;top:16px;right:16px;font-size:.72rem;color:var(--acc);border:1px solid var(--line);border-radius:99px;padding:2px 10px}
.strip{margin-top:56px;padding:18px 20px;border-radius:18px;background:var(--warnbg);color:var(--warn)}
.strip a{color:inherit;font-weight:700}
.car{position:relative;overflow:hidden;border-radius:28px;background:var(--card);border:1px solid var(--line)}
.track{display:flex;transition:transform .6s ease}
.sl{min-width:100%;padding:26px 20px 60px;display:flex;flex-direction:column;justify-content:center}
.art{max-width:760px;margin:0 auto;width:100%}
.cap{font:400 clamp(1.4rem,4vw,2.1rem) Georgia,serif;text-align:center;margin:6px 0 4px}
.cap2{text-align:center;margin:0}
.chat2{max-width:520px;margin:0 auto;width:100%}
.chh{display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:6px}
.av{width:42px;height:42px;border-radius:50%;background:var(--line);color:var(--ink);display:grid;place-items:center;font:1.2rem Georgia,serif}
.cb{position:absolute;top:50%;left:10px;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:1.4rem;cursor:pointer}
.cb.r{left:auto;right:10px}
.dots{position:absolute;bottom:18px;left:0;right:0;display:flex;justify-content:center;gap:8px}
.dots button{width:10px;height:10px;padding:0;border-radius:50%;border:0;background:var(--line);cursor:pointer}
.dots button.on{background:var(--acc);width:26px;border-radius:99px}
@media (max-width:600px){.cb{display:none}}
@media (prefers-reduced-motion:reduce){.track{transition:none}}
.ticks{list-style:none;padding:0;margin:14px 0}
.ticks li{margin:8px 0}
.ticks li::before{content:'✓';color:var(--acc);font-weight:700;margin-right:10px}
textarea,select{width:100%;padding:14px 16px;border-radius:18px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
label{display:block;margin:14px 0 6px;font-size:.92rem;color:var(--mute)}
.fm{flex-direction:column;align-items:stretch;gap:0}
.fm input{flex:none;width:100%;border-radius:18px}
.fm .btn{width:100%;padding:16px;text-align:center}
.amt.on{background:var(--acc);color:var(--onacc);border-color:var(--acc)}
#sos{position:fixed;right:0;top:46%;z-index:35;border:0;background:#b3261e;color:#fff;padding:12px 14px;padding-right:calc(14px + env(safe-area-inset-right,0px));border-radius:16px 0 0 16px;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}
#drawer{position:fixed;top:0;right:0;bottom:0;width:min(92vw,400px);z-index:40;background:var(--bg1);border-left:1px solid var(--line);box-shadow:-10px 0 40px rgba(0,0,0,.2);transform:translateX(105%);transition:transform .3s,visibility 0s .3s;visibility:hidden;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 18px calc(env(safe-area-inset-bottom,0px) + 24px)}
#drawer.open{transform:none;visibility:visible;transition:transform .3s}
.dh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px}
#drawer h3{font:400 1.4rem Georgia,serif;margin:14px 0 8px}
#drawer ul{padding-left:20px;color:var(--mute);font-size:.95rem}
.rd{display:flex;align-items:center;gap:10px;margin:8px 0;color:var(--ink)}
input[type=radio],input[type=checkbox]{flex:none;width:20px;height:20px;padding:0;accent-color:var(--acc)}
#cover{position:fixed;inset:0;z-index:100;background:#000;display:flex;flex-direction:column;justify-content:flex-end;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#cover[hidden]{display:none}
.cc{width:100%;max-width:340px;margin:0 auto;padding:16px 16px calc(env(safe-area-inset-bottom,0px) + 16px)}
.cc .cd{color:#fff;text-align:right;font-size:2.6rem;padding:10px 6px 14px;min-height:80px}
.cc .ck{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.cc button{aspect-ratio:1;border-radius:50%;border:0;background:#333;color:#fff;font-size:1.4rem}
.cc button.o{background:#ff9f0a}
@media (prefers-reduced-motion:reduce){#drawer,#drawer.open{transition:none}}
#toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);transform:translateX(-50%);background:var(--ink);color:var(--bg1);padding:12px 18px;border-radius:14px;max-width:90vw;display:none;z-index:30}
</style>
</head>
<body>
<header><div class="bar">
<a class="logo" href="#home">Sisterhood.</a><nav id="nav"></nav>
<div class="tools"><div class="lang" id="lang"></div><button class="pill" id="inst" hidden></button><button class="pill" id="exit"></button></div>
</div></header>
<main id="app"></main>
<button id="sos" aria-expanded="false" aria-controls="drawer">🆘 Emergency</button>
<aside id="drawer" aria-hidden="true" aria-label="Emergency tools"><div class="dh"><strong>Emergency tools</strong><span><button class="pill" data-act="exit">✕ Exit</button> <button class="pill" id="dclose">Close</button></span></div><div id="dbody"></div></aside>
<div id="cover" hidden></div>
<button id="astop" hidden data-act="stopalarm">■ Stop alarm</button>
<div id="toast" role="status"></div>
<script>
var lang='en',hist=[],dp=null,API='';
var T={
en:{home:'Home',support:'Get support',helper:'Help someone',emergency:'Emergency',about:'About',features:'Features',app:'Get the app',privacy:'Privacy',install:'Install app',exit:'✕ Quick exit',
eyebrow:'A quiet place to begin',h1a:'Sometimes, all it takes is knowing ',h1b:'someone is there.',sub:'A space to find support, discover your options, and help someone feel less alone.',need:'I need support →',help:'I want to help someone',priv:'🔒 Private by design · No account needed to look around',
safeQ:'Are you safe right now?',safeSub:'There’s no wrong answer. We’ll go at your pace.',yes:'Yes, I’m safe',unsure:'I’m not sure',no:'No, I’m not safe',
emTitle:'Your safety comes first',emSub:'If you can, move somewhere safer. You don’t have to explain anything when you call.',police:'Police',amb:'Ambulance',demo:'Demo data. Replace with verified local numbers before launch.',cont:'Continue to support',
optTitle:'What would feel right today?',oTalk:'Talk to someone',oTalkS:'A gentle chat, any time',oEm:'Emergency numbers',oEmS:'Police, ambulance',oRep:'Report privately',oRepS:'You decide who sees it',oStor:'Stories',oStorS:'People who got through it',
chatTitle:'Talk to someone',ph:'Write here…',send:'Send',greet:'Hi. I’m here to listen and to show you your options. You don’t have to tell me what happened. Where would you like to start?',ai:'I’m an AI assistant, not a person. I can’t give legal or medical advice.',err:'I can’t reach the assistant right now. If you are in danger, call 991.',high:'If you are in danger right now, please call for help:',
hlpTitle:'Helping someone you care about',hlpSub:'You don’t need perfect words. Being steady and kind matters most.',doT:'Do',dontT:'Don’t',
d1:'Listen without judging',d2:'Say “I believe you” and “It’s not your fault”',d3:'Let her decide the pace and the next step',d4:'Ask what would feel safe for her',d5:'Keep what she tells you private',
n1:'Confront the abuser',n2:'Pressure her to leave or report',n3:'Post about it or share her story',n4:'Promise things you can’t keep',n5:'Ask “why didn’t you leave?”',
hlpEm:'If she is in immediate danger, call emergency services.',soon:'This page is next on the build list.',back:'← Back',ios:'On iPhone: tap Share, then “Add to Home Screen”.',draft:'Afaan Oromoo is a draft: shown in English until native speakers review it.'},
am:{home:'መነሻ',support:'ድጋፍ ያግኙ',helper:'ሰው ይርዱ',emergency:'ድንገተኛ',about:'ስለ እኛ',features:'ባህሪያት',app:'መተግበሪያ ያግኙ',privacy:'ግላዊነት',install:'መተግበሪያ ጫን',exit:'✕ ውጣ',
eyebrow:'ለመጀመር ጸጥ ያለ ቦታ',h1a:'አንዳንድ ጊዜ የሚያስፈልገው ',h1b:'አንድ ሰው እንዳለ ማወቅ ብቻ ነው።',sub:'ድጋፍ የሚያገኙበት፣ አማራጮችዎን የሚያውቁበት እና ሌላ ሰው ብቸኝነት እንዳይሰማው የሚረዱበት ቦታ።',need:'ድጋፍ እፈልጋለሁ →',help:'ሰው መርዳት እፈልጋለሁ',priv:'🔒 በንድፍ የግል ነው · ለማየት መለያ አያስፈልግም',
safeQ:'አሁን ደህና ቦታ ላይ ነዎት?',safeSub:'ትክክል ወይም ስህተት መልስ የለም። በእርስዎ ፍጥነት እንሄዳለን።',yes:'አዎ፣ ደህና ነኝ',unsure:'እርግጠኛ አይደለሁም',no:'አይደለሁም፣ አደጋ ላይ ነኝ',
emTitle:'ደህንነትዎ በመጀመሪያ ይቀድማል',emSub:'ከቻሉ ወደ ደህና ቦታ ይሂዱ። ለመደወል ምንም ማብራራት አያስፈልግዎትም።',police:'ፖሊስ',amb:'አምቡላንስ',cont:'ወደ እርዳታ ይቀጥሉ',
optTitle:'ዛሬ ምን ይሻልዎታል?',oTalk:'ከአንድ ሰው ጋር ይነጋገሩ',oTalkS:'ረጋ ያለ ውይይት፣ በማንኛውም ጊዜ',oEm:'የድንገተኛ ቁጥሮች',oEmS:'ፖሊስ፣ አምቡላንስ',oRep:'በሚስጥር ሪፖርት ያድርጉ',oRepS:'ማን እንዲያየው እርስዎ ይወስናሉ',oStor:'ታሪኮች',oStorS:'ችግሩን ያለፉ ሰዎች',
chatTitle:'ከአንድ ሰው ጋር ይነጋገሩ',ph:'እዚህ ይጻፉ…',send:'ላክ',greet:'ሰላም። እዚህ ያለሁት ለማዳመጥ እና አማራጮችዎን ለማሳየት ነው። ምን እንደተፈጠረ መንገር የለብዎትም። ከየት እንጀምር?',ai:'እኔ AI ረዳት ነኝ፣ ሰው አይደለሁም።',back:'← ተመለስ'}
};
function t(k){return (T[lang]&&T[lang][k])||T.en[k]}
var $=function(s){return document.querySelector(s)};
var app=$('#app');
function toast(m){var e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(function(){e.style.display='none'},4500)}
function go(h){return 'data-go="'+h+'"'}
function opt(h,s,a,b,pri){return '<button class="btn'+(pri?' pri':'')+'" '+go(h)+'>'+t(a)+(b?'<small>'+t(b)+'</small>':'')+'</button>'}
function soon(n){return '<div class="narrow"><button class="pill" '+go('options')+'>'+t('back')+'</button><h2 style="margin-top:18px">'+t(n)+'</h2><p class="mute">'+t('soon')+'</p></div>'}
var V={
home:function(){return '<span class="eyebrow">'+t('eyebrow')+'</span><h1>'+t('h1a')+'<em>'+t('h1b')+'</em></h1><p class="mute" style="max-width:560px">'+t('sub')+'</p><div class="btns"><button class="btn pri" '+go('support')+'>'+t('need')+'</button><button class="btn" '+go('helper')+'>'+t('help')+'</button></div><p class="note">'+t('priv')+'</p>'+(lang==='om'?'<p class="note">'+T.en.draft+'</p>':'')},
support:function(){return '<div class="narrow"><h2>'+t('safeQ')+'</h2><p class="mute">'+t('safeSub')+'</p><button class="btn pri" '+go('options')+'>'+t('yes')+'</button><button class="btn" '+go('emergency')+'>'+t('unsure')+'</button><button class="btn warn" '+go('emergency')+'>'+t('no')+'</button></div>'},
options:function(){return '<div class="narrow"><h2>'+t('optTitle')+'</h2>'+opt('chat',0,'oTalk','oTalkS',1)+opt('emergency',0,'oEm','oEmS')+opt('report',0,'oRep','oRepS')+opt('stories',0,'oStor','oStorS')+'</div>'},
emergency:function(){return '<div class="narrow"><h2>'+t('emTitle')+'</h2><p>'+t('emSub')+'</p><a class="num" href="tel:991"><span>'+t('police')+'</span><span>991</span></a><a class="num" href="tel:907"><span>'+t('amb')+'</span><span>907</span></a><button class="btn pri" '+go('options')+'>'+t('cont')+'</button><p class="note">'+t('demo')+'</p></div>'},
chat:function(){return '<div class="narrow"><h2>'+t('chatTitle')+'</h2><p class="note">'+t('ai')+'</p><div id="log" aria-live="polite"></div><form id="f"><input id="q" autocomplete="off" placeholder="'+t('ph')+'" aria-label="'+t('ph')+'"><button class="btn pri">'+t('send')+'</button></form></div>'},
know:function(){var d='',n='';for(var i=1;i<6;i++){d+='<li>'+t('d'+i)+'</li>';n+='<li>'+t('n'+i)+'</li>'}return '<button class="pill" '+go('helper')+'>'+t('back')+'</button><h2 style="margin-top:18px">'+t('hlpTitle')+'</h2><p class="mute">'+t('hlpSub')+'</p><div class="two"><div class="box"><strong>'+t('doT')+'</strong><ul>'+d+'</ul></div><div class="box"><strong>'+t('dontT')+'</strong><ul>'+n+'</ul></div></div><p style="margin-top:18px"><strong>'+t('hlpEm')+'</strong></p><a class="num" href="tel:991"><span>'+t('police')+'</span><span>991</span></a>'},
report:function(){return soon('oRep')},stories:function(){return soon('oStor')}
};
var LINKS=[['about',0],['features',0],['app',0],['privacy',0],['helper',1],['emergency',1]];
function goSec(id){var r=location.hash.slice(1)||'home';function sc(){var e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}if(r!=='home'){location.hash='home';setTimeout(sc,80)}else sc()}
var CAR_T=null,TESTI_REAL=false;
/* EDIT THIS LIST. Set TESTI_REAL=true ONLY when every message is real and shared with the person’s consent, with names and details removed. */
var TESTI=[['l','I didn’t know where to start. Having someone listen helped me take my first step.'],['r','I finally found a place where I could ask questions without feeling judged.'],['l','I thought I had to figure everything out alone. I don’t feel that way anymore.'],['r','Thank you for helping me understand the options available to me.']];
var HANDS='<svg viewBox="0 0 800 340" role="img" aria-label="Two hands reaching toward each other" style="width:100%;height:auto;display:block"><defs><radialGradient id="gl"><stop offset="0" stop-color="#cdb8f0" stop-opacity=".7"/><stop offset="1" stop-color="#cdb8f0" stop-opacity="0"/></radialGradient>'
+'<g id="arm" fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M0 138 L215 146 L215 228 L0 234 Z" fill="#51356a" stroke="none"/><path d="M205 150 C260 140 300 150 335 165 L350 205 C300 225 250 228 205 222 Z" stroke-width="2"/><path d="M335 168 L408 152" stroke-width="20" fill="none"/><path d="M340 186 L416 184" stroke-width="20" fill="none"/><path d="M338 203 L410 214" stroke-width="19" fill="none"/><path d="M300 152 L342 108" stroke-width="22" fill="none"/><g fill="#f4cbc6" stroke="none"><ellipse cx="410" cy="151" rx="9" ry="6"/><ellipse cx="418" cy="184" rx="9" ry="6"/><ellipse cx="412" cy="214" rx="9" ry="6"/><ellipse cx="344" cy="106" rx="8" ry="6"/></g></g></defs>'
+'<circle cx="400" cy="185" r="170" fill="url(#gl)"/><circle cx="400" cy="185" r="135" fill="none" stroke="#cdbbe6" stroke-dasharray="3 7"/><circle cx="400" cy="185" r="178" fill="none" stroke="#e5daf3"/>'
+'<use href="#arm" transform="translate(-55,0)" style="color:#b07a5e"/><use href="#arm" transform="translate(855,12) scale(-1,1)" style="color:#dcb595"/>'
+'<path d="M400 165 L406 180 L421 185 L406 190 L400 206 L394 190 L379 185 L394 180 Z" fill="#a98bd0"/><circle cx="150" cy="70" r="5" fill="#cdbbe6"/><circle cx="660" cy="80" r="8" fill="#cdbbe6"/><circle cx="210" cy="290" r="6" fill="#cdbbe6"/></svg>';
function carousel(){
  var s1='<div class="sl"><div class="art">'+HANDS+'</div><h3 class="cap">Reaching out is a quiet kind of courage.</h3><p class="mute cap2">And reaching back is how we carry each other.</p></div>';
  var bub=TESTI.map(function(m){return '<div class="b '+(m[0]==='l'?'bot':'me')+'">'+m[1]+'</div>'}).join('');
  var s2='<div class="sl"><div class="chat2"><div class="chh"><span class="av">S</span><div><strong>Sisterhood circle</strong><br><small class="mute">a private conversation</small></div></div>'+bub+'<p class="note" style="margin-top:14px">'+(TESTI_REAL?'Shared with permission. Names and details removed.':'Example messages, written to show what support can feel like. Real stories appear here only with the person’s consent.')+'</p></div></div>';
  return '<section class="sec" aria-roledescription="carousel" aria-label="Sisterhood"><div class="car" id="car"><div class="track" id="trk">'+s1+s2+'</div><button class="cb" data-dir="-1" aria-label="Previous">‹</button><button class="cb r" data-dir="1" aria-label="Next">›</button><div class="dots"><button data-slide="0" aria-label="Slide 1"></button><button data-slide="1" aria-label="Slide 2"></button></div></div></section>';
}
function initCar(){
  var car=document.getElementById('car');if(!car)return;
  var i=0,trk=document.getElementById('trk'),ds=car.querySelectorAll('.dots button');
  function show(n){i=(n+2)%2;trk.style.transform='translateX(-'+(i*100)+'%)';ds.forEach(function(d,k){d.className=k===i?'on':''})}
  function play(){clearInterval(CAR_T);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)CAR_T=setInterval(function(){show(i+1)},6500)}
  car.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.dir)show(i+Number(b.dataset.dir));else if(b.dataset.slide)show(Number(b.dataset.slide));play()};
  car.onmouseenter=function(){clearInterval(CAR_T)};car.onmouseleave=play;car.onfocusin=function(){clearInterval(CAR_T)};
  show(0);play();
}
function doInstall(){if(dp){dp.prompt();dp=null;$('#inst').hidden=true}else toast(/iphone|ipad/i.test(navigator.userAgent)?T.en.ios:'Open your browser menu (⋮, or the install icon in the address bar) and choose “Install app” or “Add to Home screen”.')}
function bk(to){return '<button class="pill" '+go(to)+'>'+t('back')+'</button>'}
V.helper=function(){return '<h2>How would you like to help?</h2><p class="mute" style="max-width:560px">There are two ways, and both matter.</p><div class="two"><button class="card" '+go('know')+'><span class="ico">🤝</span><h3>Someone I know needs help</h3><p>She is near me, or I know someone who is being hurt. Show me what to say, and what to avoid.</p></button><button class="card" '+go('community')+'><span class="ico">💜</span><h3>Help the community</h3><p>Support women I may never meet by sharing an opportunity or giving to the Care Fund.</p></button></div>'};
V.community=function(){return bk('helper')+'<h2 style="margin-top:18px">Help the community</h2><p class="mute">Choose how you would like to give.</p><div class="two"><button class="card" '+go('share')+'><span class="ico">💼</span><h3>Share an opportunity</h3><p>A job, training place, housing or a service you heard about, so a woman can find it here.</p></button><button class="card" '+go('donate')+'><span class="ico">💛</span><h3>Donate to the Care Fund</h3><p>Help pay for a clinic visit or transport for a woman who can’t afford it.</p></button></div>'};
V.share=function(){return bk('community')+'<div class="narrow"><h2 style="margin-top:18px">Share an opportunity</h2><p class="mute">A job, training place, housing or a service you heard about. We don’t ask for your name.</p><form class="fm" id="of"><label for="otype">What is it?</label><select id="otype"><option>Job</option><option>Training</option><option>Housing</option><option>Support service</option><option>Other</option></select><label for="otitle">Short title</label><input id="otitle" maxlength="80" required><label for="olink">Link or where to find it (optional)</label><input id="olink" maxlength="300"><label for="odet">Details (optional)</label><textarea id="odet" rows="4" maxlength="600"></textarea><button class="btn pri" style="margin-top:18px">Send for review</button><p id="omsg" class="note" role="status"></p></form><p class="note">Every opportunity is reviewed before anyone sees it, to protect women from fake offers.</p></div>'};
V.donate=function(){window.DON='';return bk('community')+'<div class="narrow"><h2 style="margin-top:18px">Donate to the Care Fund</h2><p class="mute">Your gift pays a verified clinic or transport provider directly, so a woman can get care she can’t afford. It never goes to anyone as cash, and payouts will be shown on an open ledger with no personal details.</p><p><strong>Choose an amount (birr)</strong></p><div class="btns" style="margin-top:8px">'+['100','250','500','1000'].map(function(a){return '<button class="pill amt" data-amt="'+a+'">'+a+'</button>'}).join('')+'</div><button class="btn pri" data-donate="1" style="margin-top:6px">Donate</button><p id="dmsg" class="note" role="status"></p><p class="note">Demo only: no real payment is taken yet.</p></div>'};
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-amt],[data-donate]');if(!b)return;
  if(b.dataset.amt){document.querySelectorAll('[data-amt]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');window.DON=b.dataset.amt}
  else{$('#dmsg').textContent=window.DON?'Thank you. This is a demo, so no money was taken. In the real app, '+window.DON+' birr would go to a verified clinic or transport provider.':'Please choose an amount first.'}
});
document.addEventListener('submit',function(e){
  if(e.target.id!=='of')return;e.preventDefault();
  var m=$('#omsg'),o={type:$('#otype').value,title:$('#otitle').value.trim(),link:$('#olink').value.trim(),details:$('#odet').value.trim()};
  if(!o.title){m.textContent='Please add a short title.';return}
  fetch(API+'/opportunities',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)})
  .then(function(r){if(!r.ok)throw 0;e.target.reset();m.textContent='Thank you. A moderator will review this before anyone sees it.'})
  .catch(function(){m.textContent='We couldn’t send it right now. Please try again.'});
});
function card(f){var i='<span class="ico">'+f[0]+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p>';return f[3]?'<button class="card" '+go(f[3])+'>'+i+'</button>':'<div class="card"><span class="badge">Coming soon</span>'+i+'</div>'}
V.home=function(){
  var F=[['💬','Talk to someone','A gentle chat that listens first and points you to real services, in your language.','chat'],['🔒','Report privately','Anonymous by default. You decide who sees it, or nobody.',0],['📍','Find real help','Clinics, legal aid and counselling you can reach, with hours and cost.','options'],['🤝','Help someone you care about','Learn what to say, and what not to say, kindly and safely.','helper'],['📖','Stories','Anonymous stories from people who found their way through.',0],['💜','Care Fund','Open, trackable support for care costs like a clinic visit or transport.',0]];
  var P=[['💜','Survivor-centred','You choose the pace, the language and what happens next.'],['🔒','Privacy and confidentiality','Anonymous by default, minimal data, quick exit and delete.'],['🛡️','Do no harm','A safety check comes first. Nothing public ever holds personal details.'],['🤖','Responsible AI','Clearly an AI. It points to real services and never gives legal or medical verdicts.'],['🌍','Accessibility and inclusion','Amharic and Afaan Oromoo, simple wording, and low-data use.']];
  return '<section class="hero"><span class="eyebrow"><i></i>'+t('eyebrow')+'</span><h1>'+t('h1a')+'<em>'+t('h1b')+'</em></h1><p class="mute" style="max-width:560px;font-size:1.15rem">'+t('sub')+'</p><div class="btns"><button class="btn pri" '+go('support')+'>'+t('need')+'</button><button class="btn" '+go('helper')+'>'+t('help')+'</button></div><p class="note">'+t('priv')+'</p>'+(lang==='om'?'<p class="note">'+T.en.draft+'</p>':'')+'</section>'
  +carousel()
  +'<section id="about" class="sec"><h2>About Sisterhood</h2><p class="mute" style="max-width:640px">Sisterhood is a private, friendly space for women who have experienced gender-based violence, and for the people who want to help them.</p><p class="mute" style="max-width:640px">We don’t ask you to fill in forms or prove anything. You choose what to share, who sees it and what happens next. Everything here is built to keep you safe first.</p></section>'
  +'<section id="features" class="sec"><h2>What you can do here</h2><div class="cards">'+F.map(card).join('')+'</div></section>'
  +'<section id="app" class="sec"><div class="box" style="padding:28px"><h2>Keep Sisterhood on your phone</h2><p class="mute" style="max-width:600px">It’s a small web app, not a store download. It installs straight from this page in a few seconds.</p><ul class="ticks"><li>No app store, no account, no sign-up</li><li>Installing never asks for your contacts, camera or location</li><li>Works offline, so help pages and emergency numbers load without internet</li><li>Remove it any time, like any other app</li></ul><div class="btns"><button class="btn pri" data-inst="1">⬇ Install Sisterhood</button></div><p class="note"><strong>iPhone:</strong> tap Share, then “Add to Home Screen”. <strong>Android:</strong> open the browser menu (⋮), then “Install app”.</p><p class="note">An installed app can still be seen on a shared phone. A neutral name and icon option is coming.</p></div></section>'
  +'<section id="privacy" class="sec"><h2>Private by design</h2><p class="mute" style="max-width:640px">Five principles shape every part of Sisterhood.</p><div class="cards">'+P.map(function(p){return '<div class="card"><span class="ico">'+p[0]+'</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div>'}).join('')+'</div></section>'
  +'<div class="strip"><strong>In danger right now?</strong> Call <a href="tel:991">Police 991</a> or <a href="tel:907">Ambulance 907</a>.<br><span class="note" style="color:inherit">Demo numbers. Our assistant is an AI and can’t replace professional help.</span></div>';
};
function render(){
  var r=location.hash.slice(1)||'home';if(!V[r])r='home';
  document.documentElement.lang=lang==='am'?'am':'en';
  $('#nav').innerHTML=LINKS.map(function(l){return l[1]?'<a href="#'+l[0]+'"'+(l[0]===r?' class="on"':'')+'>'+t(l[0])+'</a>':'<a href="#home" data-sec="'+l[0]+'">'+t(l[0])+'</a>'}).join('');
  $('#lang').innerHTML=[['en','EN'],['am','አማ'],['om','OR']].map(function(x){return '<button data-lang="'+x[0]+'"'+(x[0]===lang?' class="on"':'')+'>'+x[1]+'</button>'}).join('');
  $('#exit').textContent=t('exit');$('#sos').textContent='🆘 '+t('emergency');$('#inst').textContent='⬇ '+t('install');
  clearInterval(CAR_T);app.innerHTML=V[r]();if(r==='chat')initChat();if(r==='home')initCar();window.scrollTo(0,0);
}
function bubble(cls,txt){var d=document.createElement('div');d.className='b '+cls;d.textContent=txt;$('#log').appendChild(d);$('#log').scrollTop=1e6;return d}
function initChat(){
  bubble('bot',t('greet'));
  $('#f').onsubmit=function(e){e.preventDefault();var q=$('#q'),m=q.value.trim();if(!m)return;q.value='';send(m)};
  $('#q').focus();
}
function send(m){
  bubble('me',m);var w=bubble('bot','…');
  fetch(API+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:m,history:hist.slice(-8)})})
  .then(function(r){if(!r.ok)throw 0;return r.json()})
  .then(function(d){
    w.textContent=d.reply;hist.push({role:'user',content:m},{role:'assistant',content:d.reply});
    if(d.risk==='high'){var a=document.createElement('div');a.className='alert';a.innerHTML=t('high')+' <a href="tel:991">'+t('police')+' 991</a> · <a href="tel:907">'+t('amb')+' 907</a>';$('#log').appendChild(a)}
    (d.services||[]).forEach(function(s){var c=document.createElement(s.phone&&s.phone!=='TODO'?'a':'span');c.className='chip';c.textContent=s.name+(s.phone&&s.phone!=='TODO'?' · '+s.phone:'');if(c.tagName==='A')c.href='tel:'+s.phone;$('#log').appendChild(c)});
    $('#log').scrollTop=1e6;
  }).catch(function(){w.textContent=t('err')});
}
function quickExit(){hist=[];app.innerHTML='';location.replace('https://www.google.com')}
document.addEventListener('click',function(e){
  var el=e.target.closest('button,a');if(!el)return;
  if(el.dataset.sec){e.preventDefault();goSec(el.dataset.sec);return}
  if(el.id==='exit')quickExit();
  else if(el.id==='inst'||el.dataset.inst){doInstall()}
  else if(el.dataset.lang){lang=el.dataset.lang;render()}
  else if(el.dataset.go){location.hash=el.dataset.go}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')quickExit()});
/* ===== Emergency side box ===== */
var REC={},LOC='',HT=null,cc={c:'0',p:null,o:null,f:false};
var drawer=$('#drawer'),cover=$('#cover');
/* City numbers. The national numbers below are the ones most often listed for Ethiopia, but sources disagree and local numbers can differ by city.
   VERIFY them, then add local numbers per city, e.g. CITY_EXTRA['Dire Dawa']=[['Central police station','025 000 0000']]; */
var CITIES=['Addis Ababa','Dire Dawa','Hawassa','Bahir Dar','Mekelle','Adama','Gondar','Jimma','Harar','Dessie','Another city'];
var CITY_EXTRA={};
function numList(c){var h='';[['Police','991'],['Ambulance','907'],['Fire','939']].concat(CITY_EXTRA[c]||[]).forEach(function(n){h+='<a class="num" href="tel:'+n[1].replace(/\s/g,'')+'"><span>'+n[0]+'</span><span>'+n[1]+'</span></a>'});return h}
var BACK='<button class="pill" data-v="menu">← Back</button>';
var DV={
menu:function(){return '<p class="mute">Quick tools if you are in danger. Sisterhood does not receive or keep anything you do here.</p><button class="btn pri" data-v="rec">🎥 Record video<small>The screen is covered while it records</small></button><button class="btn" data-v="loc">📍 Share my location<small>Send it to people you trust, in one tap</small></button><button class="btn" data-v="alarm">🔊 Loud alarm<small>A siren and a call for help, only when you choose</small></button><button class="btn" data-v="chk">⏱ Safety timer<small>Alerts people you trust if you don’t check in</small></button><button class="btn" data-v="num">☎ Emergency numbers<small>For your city</small></button>'},
rec:function(){return BACK+'<h3>Record video</h3><p class="mute">The camera records while the screen shows something harmless.</p><label>Cover the screen with</label><label class="rd"><input type="radio" name="cv" value="black" checked> Black screen</label><label class="rd"><input type="radio" name="cv" value="calc"> Calculator</label><label>Camera</label><label class="rd"><input type="radio" name="cam" value="environment" checked> Back camera</label><label class="rd"><input type="radio" name="cam" value="user"> Front camera</label><ul><li>Nothing is uploaded. Sisterhood does not keep the video.</li><li>To stop: press and hold the screen for 2 seconds. Then you choose whether to save it on this phone.</li><li>Keep this page open and the screen on. Your phone may show a camera light, and we can’t hide that.</li></ul><button class="btn pri" data-act="rec">● Start recording</button><p id="rmsg" class="note" role="status"></p>'},
loc:function(){return BACK+'<h3>Share my location</h3><p class="mute">Your phone sends it straight to the app you choose. It doesn’t pass through Sisterhood.</p><button class="btn pri" data-act="loc">📍 Get my location</button><p id="lmsg" class="note" role="status"></p><div id="lout"></div><p class="note">Tip: put your trusted people in one WhatsApp or Telegram group, so one tap reaches all of them. Location works only on a secure (https) page, and only if you allow it.</p>'},
num:function(){return BACK+'<h3>Emergency numbers</h3><label for="dcity">Your city</label><select id="dcity">'+CITIES.map(function(c){return '<option>'+c+'</option>'}).join('')+'</select><div id="nlist" style="margin-top:14px">'+numList(CITIES[0])+'</div><p class="note">These are the numbers most often listed for Ethiopia. Local numbers can differ by city and we are still verifying them. If a call doesn’t connect, go to the nearest police station or hospital.</p>'},
saved:function(){return '<h3>Recording stopped</h3><p>It isn’t saved anywhere yet. Sisterhood never keeps it.</p><a class="btn pri" download="'+REC.name+'" href="'+REC.url+'">Save to this phone</a><button class="btn" data-act="discard">Discard it</button><p class="note">A saved video can be found in your phone’s downloads. Consider sending it to someone you trust, then deleting it.</p>'}
};
function dview(v){$('#dbody').innerHTML=DV[v]()}
function openD(v){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');$('#sos').setAttribute('aria-expanded','true');dview(v||'menu');$('#dclose').focus()}
function closeD(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');$('#sos').setAttribute('aria-expanded','false')}
function msgText(){return 'I may be in danger and need help. My location: '+LOC+' Please call me or get help.'}
function getLoc(){
  var m=$('#lmsg');m.textContent='Finding your location…';
  if(!navigator.geolocation){m.textContent='This browser can’t share location.';return}
  navigator.geolocation.getCurrentPosition(function(p){
    LOC='https://www.google.com/maps?q='+p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5);
    var x=encodeURIComponent(msgText()),h='<p class="note">Found, accurate to about '+Math.round(p.coords.accuracy)+' m. Choose where to send it:</p>';
    if(navigator.share)h+='<button class="btn pri" data-act="nshare">Share…</button>';
    h+='<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text='+x+'">WhatsApp</a><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url='+encodeURIComponent(LOC)+'&text='+encodeURIComponent('I may be in danger and need help. Please call me or get help.')+'">Telegram</a><a class="btn" href="sms:?&body='+x+'">Text message (SMS)</a><button class="btn" data-act="copy">Copy message</button>';
    m.textContent='';$('#lout').innerHTML=h;
  },function(){m.textContent='We couldn’t get your location. Check that location is allowed for this site and that the page is secure (https).'},{enableHighAccuracy:true,timeout:12000,maximumAge:0});
}
function calcHTML(){var ks=['7','8','9','÷','4','5','6','×','1','2','3','−','C','0','=','+'],h='';ks.forEach(function(k){h+='<button data-ck="'+k+'"'+(/[÷×−+]/.test(k)?' class="o"':'')+'>'+k+'</button>'});return '<div class="cc"><div class="cd" id="cdisp">0</div><div class="ck">'+h+'</div></div>'}
function ccalc(){var a=cc.p,b=parseFloat(cc.c),o=cc.o,r=o==='+'?a+b:o==='−'?a-b:o==='×'?a*b:(b?a/b:NaN);return isFinite(r)?String(parseFloat(r.toPrecision(10))):'Error'}
function ckey(k){
  if(/\d/.test(k)){if(cc.f||cc.c==='0'||cc.c==='Error'){cc.c=k;cc.f=false}else if(cc.c.length<10)cc.c+=k}
  else if(k==='C'){cc={c:'0',p:null,o:null,f:false}}
  else if(k==='='){if(cc.o!==null){cc.c=ccalc();cc.p=null;cc.o=null;cc.f=true}}
  else{if(cc.o!==null&&!cc.f)cc.c=ccalc();cc.p=parseFloat(cc.c);cc.o=k;cc.f=true}
  var d=document.getElementById('cdisp');if(d)d.textContent=cc.c;
}
function startRec(){
  var m=$('#rmsg'),cv=document.querySelector('input[name=cv]:checked').value,cam=document.querySelector('input[name=cam]:checked').value;
  if(!navigator.mediaDevices||!window.MediaRecorder){m.textContent='This browser can’t record video.';return}
  navigator.mediaDevices.getUserMedia({video:{facingMode:cam},audio:true}).then(function(s){
    var ty=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'].filter(function(x){return MediaRecorder.isTypeSupported(x)});
    REC.mime=ty[0]||'';REC.chunks=[];REC.stream=s;
    var mr=new MediaRecorder(s,REC.mime?{mimeType:REC.mime}:undefined);REC.mr=mr;
    mr.ondataavailable=function(e){if(e.data&&e.data.size)REC.chunks.push(e.data)};
    mr.onstop=onRecStop;mr.start(1000);
    cc={c:'0',p:null,o:null,f:false};cover.innerHTML=cv==='calc'?calcHTML():'';cover.hidden=false;closeD();
    if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){REC.wl=w}).catch(function(){});
  }).catch(function(){m.textContent='We couldn’t open the camera. Please allow camera and microphone for this site, or try the other camera.'});
}
function stopRec(){clearTimeout(HT);if(REC.mr&&REC.mr.state!=='inactive')REC.mr.stop()}
function onRecStop(){
  REC.stream.getTracks().forEach(function(x){x.stop()});
  if(REC.wl){try{REC.wl.release()}catch(e){}REC.wl=null}
  cover.hidden=true;cover.innerHTML='';
  var blob=new Blob(REC.chunks,{type:REC.mime||'video/webm'});
  REC.url=URL.createObjectURL(blob);REC.name='recording-'+Date.now()+(REC.mime.indexOf('mp4')>=0?'.mp4':'.webm');REC.chunks=[];
  openD('saved');
}
/* ===== Loud alarm (manual only) ===== */
var AL=null,SAFE=null;
function startAlarm(){
  var C=window.AudioContext||window.webkitAudioContext;if(!C){toast('This browser can’t play the alarm');return}
  var ctx=new C(),o=ctx.createOscillator(),g=ctx.createGain(),up=true;
  o.type='square';g.gain.value=1;o.connect(g);g.connect(ctx.destination);o.frequency.value=650;o.start();
  function say(){if(window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('Help! Emergency! Please call the police!');u.volume=1;speechSynthesis.speak(u)}}
  AL={ctx:ctx,o:o,tm:setInterval(function(){o.frequency.setValueAtTime(up?1100:650,ctx.currentTime);up=!up},450),sp:setInterval(say,7000)};
  say();
  if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){AL.wl=w}).catch(function(){});
  dview('alarm');
}
function stopAlarm(){
  if(!AL)return;clearInterval(AL.tm);clearInterval(AL.sp);
  try{AL.o.stop();AL.ctx.close()}catch(e){}
  if(AL.wl){try{AL.wl.release()}catch(e){}}
  if(window.speechSynthesis)speechSynthesis.cancel();
  AL=null;dview('alarm');
}
function okPhrase(){var i=$('#astopin');return !!i&&i.value.toLowerCase().replace(/[.!,\s]+/g,' ').trim()==='i am safe'}
function tryStop(){if(okPhrase())stopAlarm();else{var m=$('#amsg');if(m)m.textContent='Type “I am safe” to stop the alarm.'}}
document.addEventListener('input',function(e){if(e.target.id==='astopin'&&okPhrase())stopAlarm()});
/* ===== Safety timer: the SERVER holds the timer, so it still fires if the phone dies ===== */
function armSafety(){
  var m=$('#cmsg'),c=[$('#c1').value.trim(),$('#c2').value.trim()].filter(Boolean),min=Number($('#cmin').value),name=$('#cname').value.trim();
  if(!c.length){m.textContent='Please add at least one phone number.';return}
  function send(loc){
    fetch(API+'/safety/arm',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contacts:c,minutes:min,name:name,location:loc})})
    .then(function(r){if(!r.ok)throw 0;return r.json()})
    .then(function(d){SAFE={id:d.id,end:Date.now()+d.seconds*1000,state:'armed'};dview('chk');pollSafe()})
    .catch(function(){m.textContent='We couldn’t start the timer, so it is NOT active. Check your connection and try again.'});
  }
  if($('#cloc').checked&&navigator.geolocation){m.textContent='Getting your location…';navigator.geolocation.getCurrentPosition(function(p){send('https://www.google.com/maps?q='+p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5))},function(){send('')},{timeout:8000})}
  else send('');
}
function pollSafe(){
  clearInterval(SAFE.tm);var n=0;
  SAFE.tm=setInterval(function(){
    var left=Math.max(0,Math.round((SAFE.end-Date.now())/1000)),e=$('#cdown');
    if(e)e.textContent=Math.floor(left/60)+':'+('0'+(left%60)).slice(-2);
    if(++n%4===0||left===0)fetch(API+'/safety/status/'+SAFE.id).then(function(r){return r.json()}).then(function(d){
      if(d.state!=='armed'){clearInterval(SAFE.tm);SAFE.state=d.state;if(drawer.classList.contains('open'))dview('chk')}
    }).catch(function(){});
  },1000);
}
function cancelSafety(){
  fetch(API+'/safety/checkin/'+SAFE.id,{method:'POST'}).then(function(r){if(!r.ok)throw 0;clearInterval(SAFE.tm);SAFE.state='cancelled';dview('chk')})
  .catch(function(){toast('Couldn’t reach the server. The alert may still be sent.')});
}
DV.alarm=function(){return BACK+'<h3>Loud alarm</h3><p class="mute">A siren and a spoken call for help, to bring people nearby. You decide when to use it.</p>'+(AL?'<label for="astopin">To stop the alarm, type “I am safe”</label><input id="astopin" autocomplete="off" placeholder="I am safe"><button class="btn warn" data-act="astop" style="margin-top:12px">■ Stop alarm</button><p id="amsg" class="note" role="status"></p>':'<button class="btn pri" data-act="astart">🔊 Start loud alarm</button>')+'<ul><li>To switch it off you type “I am safe”, so a stray tap can’t stop it.</li><li>Turn your phone volume up. A web page can’t raise it for you.</li><li>It says “Help! Emergency! Please call the police!” in English.</li><li>A loud alarm can bring help, but it can also make an angry person more dangerous. Use it when you judge it is safer.</li></ul>'};
DV.chk=function(){
  if(SAFE&&SAFE.state==='armed')return BACK+'<h3>Timer is running</h3><p style="font-size:2.4rem;margin:6px 0" id="cdown">…</p><p class="mute">If you don’t tap “I’m OK” before it reaches zero, your trusted contacts are alerted. This works even if you close this page or your phone dies.</p><button class="btn pri" data-act="cok">I’m OK, cancel the alert</button>';
  if(SAFE&&SAFE.state==='sent')return BACK+'<h3>Alert sent</h3><p>Your trusted contacts were alerted.</p><button class="btn" data-act="reset">Set a new timer</button>';
  if(SAFE&&SAFE.state==='cancelled')return BACK+'<h3>You’re marked OK</h3><p>The alert was cancelled.</p><button class="btn" data-act="reset">Set a new timer</button>';
  return BACK+'<h3>Safety timer</h3><p class="mute">If you don’t tap “I’m OK” in time, we alert the people you trust.</p><label for="cname">Your first name (optional)</label><input id="cname" maxlength="30"><label for="c1">Trusted phone number (with country code)</label><input id="c1" type="tel" placeholder="+251…"><label for="c2">Second number (optional)</label><input id="c2" type="tel"><label for="cmin">Alert them after</label><select id="cmin"><option value="3">3 minutes</option><option value="5" selected>5 minutes</option><option value="10">10 minutes</option></select><label class="rd"><input type="checkbox" id="cloc"> Include my location in the alert</label><button class="btn pri" data-act="arm" style="margin-top:14px">Start safety timer</button><p id="cmsg" class="note" role="status"></p><p class="note">Numbers are kept in the server’s memory only until the timer ends, then forgotten. Demo: the SMS is simulated until an SMS provider is connected.</p>';
};
var ACT={rec:startRec,loc:getLoc,astart:startAlarm,astop:tryStop,arm:armSafety,cok:cancelSafety,reset:function(){SAFE=null;dview('chk')},exit:function(){quickExit()},
  copy:function(){try{navigator.clipboard.writeText(msgText()).then(function(){toast('Copied')})}catch(e){toast('Copy is not available here')}},
  nshare:function(){navigator.share({text:msgText()}).catch(function(){})},
  discard:function(){if(REC.url)URL.revokeObjectURL(REC.url);REC={};dview('menu')}};
cover.onpointerdown=function(){clearTimeout(HT);HT=setTimeout(stopRec,2000)};
['onpointerup','onpointerleave','onpointercancel'].forEach(function(n){cover[n]=function(){clearTimeout(HT)}});
cover.oncontextmenu=function(e){e.preventDefault()};
document.addEventListener('click',function(e){
  var b=e.target.closest('button,a');if(!b)return;
  if(b.id==='sos'){openD('menu')}
  else if(b.id==='dclose'){closeD()}
  else if(b.dataset.ck){ckey(b.dataset.ck)}
  else if(b.dataset.v){dview(b.dataset.v)}
  else if(b.dataset.act&&ACT[b.dataset.act]){ACT[b.dataset.act]()}
});
document.addEventListener('change',function(e){if(e.target.id==='dcity')$('#nlist').innerHTML=numList(e.target.value)});
window.addEventListener('hashchange',render);
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;$('#inst').hidden=false});
window.addEventListener('appinstalled',function(){$('#inst').hidden=true});
var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(!standalone&&/iphone|ipad/i.test(navigator.userAgent))$('#inst').hidden=false;
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js');
render();
</script>
</body>
</html>
