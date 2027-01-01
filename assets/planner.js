/* Planner template: shared code for every friend's page.
   Each page sets window.PLANNER (see _template/index.html and README.md) and loads this file. */
(function () {
const C = Object.assign({respond: true, letGo: true, savings: true, verse: "kjv", verseHabit: null, photos: []}, window.PLANNER || {});
const e = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const root = document.documentElement.style;
Object.entries(C.colors || {}).forEach(([k, v]) => root.setProperty("--" + k, v));
const SCENES = {
  ocean: `    <rect width="1200" height="900" fill="#06050b"/>
    <rect y="210" width="1200" height="120" fill="#0b0716"/>
    <rect y="330" width="1200" height="90" fill="#120a21"/>
    <rect y="420" width="1200" height="60" fill="#1a0f2d"/>
    <rect y="480" width="1200" height="40" fill="#25153b"/>
    <g id="stars"></g>
    <g fill="#f1dc9c"><circle cx="700" cy="250" r="150" opacity=".035"/><circle cx="700" cy="250" r="108" opacity=".05"/><circle cx="700" cy="250" r="76" opacity=".07"/></g>
    <circle cx="700" cy="250" r="52" fill="#efd99a"/>
    <g fill="#c9a55a" opacity=".16"><circle cx="684" cy="238" r="9"/><circle cx="716" cy="266" r="6"/><circle cx="708" cy="232" r="4"/><circle cx="688" cy="270" r="4.5"/></g>
    <g fill="#9b7dbd" opacity=".3" filter="url(#soft)">
      <g class="drift s"><ellipse cx="540" cy="300" rx="140" ry="11"/><ellipse cx="600" cy="292" rx="70" ry="9"/></g>
      <g class="drift"><ellipse cx="830" cy="334" rx="110" ry="8"/><ellipse cx="790" cy="328" rx="50" ry="7"/></g>
      <g class="drift f"><ellipse cx="650" cy="358" rx="80" ry="6"/></g>
    </g>
    <path d="M0 512 C70 470 130 480 190 452 C250 424 300 440 350 470 C390 492 430 500 470 506 L520 512 L520 520 L0 520Z" fill="#120a1f"/>
    <path d="M0 520 C60 500 120 505 170 494 C230 480 280 496 330 510 L380 520Z" fill="#0d0817"/>
    <rect y="518" width="1200" height="262" fill="#120b1f"/><rect y="518" width="1200" height="84" fill="#24143c"/><rect y="602" width="1200" height="84" fill="#1a0f2d"/>
    <line x1="0" y1="518.5" x2="1200" y2="518.5" stroke="#f1dc9c" stroke-opacity=".28"/>
    <g id="refl" stroke="#f1dc9c" stroke-linecap="round" fill="none"></g>
    <g fill="none" stroke-linecap="round">
      <path class="drift" d="M-120 560 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" stroke="#d9b662" stroke-opacity=".28" stroke-width="1.4"/>
      <path class="drift s" d="M-120 605 q70 -14 140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0" stroke="#9a78cc" stroke-opacity=".32" stroke-width="1.6"/>
      <path class="drift f" d="M-120 660 q90 -18 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0" stroke="#d9b662" stroke-opacity=".26" stroke-width="1.8"/>
      <path class="drift s" d="M-120 720 q110 -22 220 0 t220 0 t220 0 t220 0 t220 0 t220 0 t220 0" stroke="#9a78cc" stroke-opacity=".28" stroke-width="2"/>
    </g>
    <path d="M0 790 C160 770 300 782 460 772 C620 762 760 780 900 770 C1020 762 1120 774 1200 768 L1200 900 L0 900Z" fill="#15101b"/>
    <path class="foam" d="M0 782 C160 764 300 776 460 766 C620 756 760 774 900 764 C1020 756 1120 768 1200 762" fill="none" stroke="#f4efe6" stroke-opacity=".5" stroke-width="2"/>
    <g fill="#07050b" transform="translate(-58 18) scale(1)">
      <path d="M820 900 C818 820 812 740 806 660 C802 610 800 570 806 524 L816 524 C812 570 814 612 818 660 C824 740 832 820 836 900Z"/>
      <g class="sway">
        <path d="M811 524 C770 500 730 502 690 528 C730 512 770 514 811 530Z"/>
        <path d="M811 524 C780 470 740 450 700 452 C742 464 776 488 807 530Z"/>
        <path d="M811 524 C820 470 850 440 892 432 C858 454 832 484 815 530Z"/>
        <path d="M811 524 C860 500 905 506 940 534 C900 518 860 518 814 532Z"/>
        <path d="M811 524 C840 540 866 572 876 612 C856 580 834 556 810 534Z"/>
        <path d="M811 524 C786 544 766 574 760 612 C776 580 794 558 812 534Z"/>
        <circle cx="806" cy="534" r="7"/><circle cx="817" cy="536" r="6"/>
      </g>
    </g>
`,
  fireworks: `    <rect width="1200" height="900" fill="#050807"/>
    <rect y="240" width="1200" height="120" fill="#07100d"/>
    <rect y="360" width="1200" height="90" fill="#0a1713"/>
    <rect y="450" width="1200" height="70" fill="#0e1f19"/>
    <g id="stars"></g>
    <g fill="#f3ece4"><circle cx="700" cy="250" r="70" opacity=".05"/><circle cx="700" cy="250" r="26" fill="#efe6da"/></g>
    ${[[540, 118, 58, "var(--accent)", 0], [600, 318, 50, "#8e2b45", 2.2], [745, 400, 40, "#2f9e73", 1.1], [1000, 190, 84, "#f5f3ef", 3.0], [880, 300, 56, "var(--accent)", 1.7]].map(([x, y, r, c, d]) => `<g class="fw" style="animation-delay:-${d}s;transform-origin:${x}px ${y}px" stroke="${c}" fill="${c}" stroke-linecap="round">${Array.from({length: 14}, (_, i) => { const t = i / 14 * Math.PI * 2; return `<line x1="${(x + Math.cos(t) * r * .32).toFixed(1)}" y1="${(y + Math.sin(t) * r * .32).toFixed(1)}" x2="${(x + Math.cos(t) * r * .86).toFixed(1)}" y2="${(y + Math.sin(t) * r * .86).toFixed(1)}" stroke-width="2.2"/><circle cx="${(x + Math.cos(t) * r).toFixed(1)}" cy="${(y + Math.sin(t) * r).toFixed(1)}" r="2.6" stroke="none"/>`; }).join("")}</g>`).join("")}
    <path d="M0 470 C120 430 220 440 330 462 C430 480 520 450 640 440 C760 430 860 462 980 470 C1080 476 1150 460 1200 456 L1200 520 L0 520Z" fill="#0c1a15"/>
    <path d="M0 500 C140 480 260 486 380 498 C520 510 640 488 780 486 C920 484 1040 500 1200 494 L1200 520 L0 520Z" fill="#08120f"/>
    <g fill="#050b09">${[[40, 470, 46], [78, 478, 34], [180, 452, 52], [222, 462, 38], [610, 446, 44], [650, 452, 56], [700, 462, 36], [1010, 470, 50], [1052, 476, 36], [1150, 460, 54]].map(([x, y, h]) => `<path d="M${x} ${y - h}l${h * .26} ${h * .42}h-${h * .1}l${h * .2} ${h * .34}h-${h * .12}l${h * .22} ${h * .3}H${x - h * .8 * .5}l${h * .22}-${h * .3}h-${h * .12}l${h * .2}-${h * .34}h-${h * .1}z" transform="translate(${-h * .0} 0)"/><rect x="${x - 2}" y="${y + h * .06}" width="4" height="${h * .16}"/>`).join("")}</g>
    <rect y="518" width="1200" height="262" fill="#07110e"/><rect y="518" width="1200" height="84" fill="#0c1d18"/><rect y="602" width="1200" height="84" fill="#091712"/>
    <line x1="0" y1="518.5" x2="1200" y2="518.5" stroke="#e2c2a4" stroke-opacity=".25"/>
    <g id="refl" stroke="#e2c2a4" stroke-linecap="round" fill="none" opacity=".8"></g>
    <g fill="none" stroke-linecap="round">
      <path class="drift" d="M-120 560 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" stroke="#2f9e73" stroke-opacity=".3" stroke-width="1.4"/>
      <path class="drift s" d="M-120 620 q70 -14 140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0 t140 0" stroke="#8e2b45" stroke-opacity=".35" stroke-width="1.6"/>
      <path class="drift f" d="M-120 690 q90 -18 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0" stroke="#e2c2a4" stroke-opacity=".25" stroke-width="1.8"/>
    </g>
    <path d="M0 790 C160 770 300 782 460 772 C620 762 760 780 900 770 C1020 762 1120 774 1200 768 L1200 900 L0 900Z" fill="#06100c"/>
    <g fill="#040907">${[[880, 800, 120], [960, 812, 86], [1100, 796, 140], [60, 806, 90]].map(([x, y, h]) => `<path d="M${x} ${y - h}l${h * .2} ${h * .45}h-${h * .08}l${h * .18} ${h * .35}h-${h * .1}l${h * .2} ${h * .3}h-${h * .8}l${h * .2}-${h * .3}h-${h * .1}l${h * .18}-${h * .35}h-${h * .08}z"/>`).join("")}</g>
`
};
const SCENE = SCENES[C.scene] || SCENES.ocean;
const TABICON = {
  today: '<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  savings: '<path d="M7 7h10l1.5 3v8a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-8z"/><path d="M8 4h8v3H8z"/><path d="M12 12v4"/>',
  vision: '<rect x="3" y="5" width="13" height="14" rx="1.5" transform="rotate(-6 9.5 12)"/><rect x="9" y="4" width="12" height="14" rx="1.5" transform="rotate(6 15 11)"/>'
};
const TABS = [["today", "Today"], ["progress", "Progress"]].concat(C.savings ? [["savings", "Savings"]] : [], [["vision", "Vision"]]);
const NAV = `<nav class="tabs" role="tablist" aria-label="Sections" style="grid-template-columns:repeat(${TABS.length},minmax(0,1fr))">
  <div class="brand"><b>2027</b><span>${e(C.name)}</span></div>
${TABS.map(([k, n]) => `  <button class="tab" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${k === "today"}" data-tab="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${TABICON[k]}</svg><span>${n}</span></button>`).join("\n")}
</nav>`;
document.getElementById("app").outerHTML = `<div class="app">
${NAV}
<div class="content">
<header class="hero">
  <svg class="scene" viewBox="0 0 1200 900" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
    <defs>
      <filter id="soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
${SCENE}  </svg>

  <div class="topbar">
    <span class="date" id="today"></span>
    <button class="sound" id="sound" aria-pressed="false" aria-label="Ocean sound">
      <svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>
      <svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>
      <span id="soundtx">Sound off</span>
    </button>
  </div>

  <div class="title">
    <h1 class="name"><span id="greet">Hello</span>, ${e(C.name)}</h1>
    <p class="peace">${e(C.word)}</p>
    <p class="sub">${e(C.wordSub || "Your word for 2027")}</p>
  </div>
</header>
<div class="stats">
      <div><b id="left">0</b><span>days left</span></div>
      <div><b id="streak">0</b><span>day streak</span></div>
      <div><b id="peacewk">–</b><span>calm this week</span></div>
    </div>

${C.countdown ? `<div class="count-card" id="countcard">
  <svg class="cc-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>
  <div class="cc-tx"><p class="cc-label">${e(C.countdown.label || "Counting down")}</p><p class="cc-date" id="ccdate"></p></div>
  <div class="cc-num"><b id="ccdays">0</b><span id="ccunit">days</span></div>
</div>` : ""}
<main>
<div class="panel" id="p-today" role="tabpanel" aria-label="Today">

${C.verse === "none" ? "" : `  <section class="sec" aria-label="Verse for today">
    <div class="card verse">
      <blockquote id="vtext"></blockquote>
      <div class="ref"><b id="vref"></b><span>${e(C.verseLabel || "Today's verse, King James Version")}</span></div>
      ${C.verseHabit == null ? "" : `<button class="readbtn" id="readv" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span id="readtx">I read it today</span></button>`}
    </div>
  </section>`}

  <section class="sec">
    <div class="head"><h2>How are you today?</h2></div>
    <div class="two">
      <div class="card" id="checkin">
        <p class="q">How calm did you feel today?</p>
        <div class="sea" id="sea"></div>
        <p class="q">What did you feel most?</p>
        <div class="chipset" id="feels"></div>
        ${C.respond ? `<p class="q">When something tested you, did you…</p>
        <div class="pair" id="resp"></div>` : ""}
        <p class="saved" id="cisaved" role="status"></p>
      </div>
${C.letGo ? `      <div class="card letgo" id="letgo">
        <p class="q" style="margin:0">Let it go</p>
        <p class="sm">Write down one thing you're ready to release: a worry, a grudge, a person's words. Tap the button and watch it drift out to sea. Nothing you write is kept.</p>
        <label for="lgtext">What you're letting go of</label>
        <textarea id="lgtext" placeholder="Today I'm letting go of…" maxlength="240"></textarea>
        <button class="btn" id="lgbtn">Let it drift away</button>
        <div class="tally"><b id="lgcount">0</b><span id="lgsub">things released this year</span></div>
      </div>
`: ""}    </div>
  </section>

  <section class="sec">
    <div class="head"><h2>Today</h2><small id="weekday"></small></div>
    <div class="two">
      <div class="card">
        <div class="ringwrap">
          <div class="pring">
            <svg viewBox="0 0 84 84"><circle class="t" cx="42" cy="42" r="36"/><circle class="f" id="ringf" cx="42" cy="42" r="36"  stroke-dasharray="226.2" stroke-dashoffset="226.2"/></svg>
            <b id="ringn">0</b>
          </div>
          <div><strong id="ringmsg">A fresh start</strong><p id="ringsub"></p></div>
        </div>
        <div class="habits" id="habits"></div>
        <div class="song" id="songbox">
          <div class="vinyl" aria-hidden="true"></div>
          <div style="flex:1"><label for="song">On repeat today</label><input type="text" id="song" placeholder="Tap to add today's song" autocomplete="off" enterkeyhint="done"></div>
        </div>
      </div>

      <div class="card calm">
        <div class="head" style="margin:0;justify-content:center"><h2 style="font-size:32px">Calm corner</h2></div>
        <p class="sm">Follow the moon. In for four, hold for four, out for four, hold for four.</p>
        <div class="orb" id="orb">
          <span class="halo"></span><span class="halo b"></span><span class="halo c"></span>
          <span class="moon"></span>
        </div>
        <p class="ph" id="phase">Ready when you are</p>
        <button class="btn" id="breathe"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span id="btx">Breathe for one minute</span></button>
        <p class="count" id="rounds"></p>
${C.sleep ? `        <div class="sleep" id="sleep">
          <h3>Sleep corner</h3>
          <p class="sm">Pick one or more sounds and a timer. They fade out gently when the timer ends.</p>
          <div class="chipset sl-snd" role="group" aria-label="Sleep sounds">
            <button class="ch" data-s="rain" aria-pressed="false">Soft rain</button><button class="ch" data-s="fire" aria-pressed="false">Crackling fire</button><button class="ch" data-s="tap" aria-pressed="false">Light tapping</button><button class="ch" data-s="brush" aria-pressed="false">Soft brushing</button><button class="ch" data-s="pages" aria-pressed="false">Pages turning</button><button class="ch" data-s="waves" aria-pressed="false">Ocean waves</button><button class="ch" data-s="crickets" aria-pressed="false">Night crickets</button><button class="ch" data-s="chimes" aria-pressed="false">Wind chimes</button>
          </div>
          <div class="chipset sl-tm" role="group" aria-label="Sleep timer">
            <button class="ch" data-m="15" aria-pressed="false">15 min</button><button class="ch" data-m="30" aria-pressed="true">30 min</button><button class="ch" data-m="60" aria-pressed="false">1 hour</button>
          </div>
          <button class="btn" id="slbtn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span id="sltx">Start sleep sounds</span></button>
          <p class="count" id="slnote" role="status"></p>
          ${C.sleep.whisper ? `<button class="btn ghost" id="whbtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg><span>${e(C.sleep.whisperLabel || "Goodnight whisper")}</span></button><audio id="whaud" src="${e(C.sleep.whisper)}" preload="none"></audio>` : ""}
        </div>` : ""}
      </div>
    </div>
  </section>

</div>
<div class="panel" id="p-progress" role="tabpanel" aria-label="Progress" hidden>
  <section class="sec">
    <div class="head" style="display:block"><h2>My 2027 goals</h2><p class="lead">${e(C.goalsLead || "These fill in as you check in each day.")}</p></div>
    <div class="goals" id="goals"></div>
    <p class="flabel" id="ratetitle">How did this month go?</p>
    <p class="lead" style="margin-top:4px">Rate the things that matter most to you this year. Change it any time this month.</p>
    <div class="rates" id="rates"></div>
  </section>



  <section class="sec">
    <div class="head"><h2>This month</h2><small>Habits, day by day</small></div>
      <div class="card">
        <div class="mhead">
          <button class="arrow" id="prev" aria-label="Previous month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>
          <h3 id="mname"></h3>
          <button class="arrow" id="next" aria-label="Next month"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>
        </div>
        <div class="cal" id="cal"></div>
        <div class="legend"><span>Fewer</span><i class="day l1" style="aspect-ratio:auto"></i><i class="day l2" style="aspect-ratio:auto"></i><i class="day l3" style="aspect-ratio:auto"></i><span>All habits done</span></div>
      </div>
  </section>

  <section class="sec">
    <div class="head"><h2>My week</h2><small>Last 7 days</small></div>
    <div class="two">
      <div class="card" id="week"></div>
      <div class="card">
        <p class="q" style="margin:0">My 2027 soundtrack</p>
        <div class="tally" style="margin-top:10px"><b id="sgcount">0</b><span>songs on repeat so far this year</span></div>
        <ul class="tracks" id="tracks"></ul>
      </div>
    </div>
  </section>

</div>
${C.savings ? `<div class="panel" id="p-savings" role="tabpanel" aria-label="Savings" hidden>
  <section class="sec">
    <div class="head" style="display:block"><h2>Savings</h2><p class="lead">Tick a week whenever you put something aside. The jar fills as the year goes on.</p></div>
    <div class="savewrap">
      <div class="card">
        <div class="head" style="margin-bottom:14px"><h2 style="font-size:32px">My jar</h2></div>
        <div class="jarrow">
          <svg class="jar" viewBox="0 0 96 120" aria-hidden="true">
            <defs><clipPath id="jc"><path d="M22 30h52c6 0 10 5 10 11v62c0 8-6 13-13 13H25c-7 0-13-5-13-13V41c0-6 4-11 10-11z"/></clipPath>
            </defs>
            <rect x="26" y="12" width="44" height="14" rx="4" fill="#2a1842" stroke="#7d6f90"/>
            <g clip-path="url(#jc)"><rect id="jfill" x="0" y="116" width="96" height="0" fill="#d9b662"/></g>
            <path d="M22 30h52c6 0 10 5 10 11v62c0 8-6 13-13 13H25c-7 0-13-5-13-13V41c0-6 4-11 10-11z" fill="none" stroke="#b3a9bf" stroke-width="1.6"/>
            <path d="M24 44v50" stroke="#fff" stroke-opacity=".12" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div><p class="big" id="wcount">0</p><p id="wsub">weeks with something put aside, out of 52</p></div>
        </div>
        <button class="btn savebtn" id="savewk" aria-pressed="false">I put something aside this week</button>
        <div class="weeks" id="weeks" aria-label="Weeks of 2027"></div>
        <p class="hint">One dot for each week of 2027. Amounts stay private, in your head.</p>
      </div>
    </div>
  </section>
${(C.pots || []).length ? `  <section class="sec">
    <div class="head" style="display:block"><h2>Savings pots</h2><p class="lead">Each pot works out how much to put in every two weeks to reach it on time. Amounts stay on this phone.</p></div>
    <div class="pots" id="pots"></div>
  </section>` : ""}
</div>` : ""}
<div class="panel" id="p-vision" role="tabpanel" aria-label="Vision" hidden>
  <section class="sec">
    <div class="head" style="display:block"><h2>Vision board</h2><p class="lead">What 2027 looks like for you. Add your own photos too; they stay on this phone.</p></div>
    <div class="board" id="board"></div>
    <input type="file" id="vpick" accept="image/*" hidden>
  </section>

  <section class="sec">
    <div class="head"><h2>Dates to look forward to</h2></div>
    <div class="card">
      <ul class="dates" id="dates"></ul>
      <div class="sheet" id="sheet">
        <form id="addf">
          <div class="f"><label for="dname">What is it?</label><input type="text" id="dname" placeholder="A trip, a concert, an exam" autocomplete="off"></div>
          <div class="f"><label for="ddate">When?</label><input type="date" id="ddate"></div>
          <button class="btn" type="submit" style="width:100%">Save this date</button>
        </form>
      </div>
      <div class="sheet" id="bsheet">
        <div class="f"><label for="bday">Your birthday</label><input type="date" id="bday"></div>
        <button class="btn" id="bsave" style="width:100%">Save my birthday</button>
      </div>
      <div class="actions">
        <button class="btn ghost" id="addbtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Add a date</button>
        <button class="btn" id="ics"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>Add to my calendar</button>
      </div>
      <p class="note" id="note" role="status"></p>
      <p class="hint">Your own dates stay on this phone. The calendar file adds each one with a reminder at 9 PM the evening before, plus a reminder to log your day every evening at 9 PM and a weekly one to back up.</p>
    </div>
  </section>

</div>
</main>

<footer>
  <div class="mydata" id="mydata">
    <p class="md-t">My data</p>
    <p class="md-s">Everything you tick or type lives only in this browser. Save a backup now and then, and use Restore if you switch phones or clear your browser.</p>
    <p class="md-n" id="bknote" role="status"></p>
    <div class="md-b"><button class="btn ghost" id="bkbtn">Back up</button><button class="btn ghost" id="rsbtn">Restore</button></div>
    <input type="file" id="rsfile" accept=".json,application/json" hidden>
  </div>
  <div class="orn"><i></i></div>
  <p class="serif">Made for you, with love</p>
  <p>Everything you tick or type here stays on this phone.<br>Add this page to your Home Screen to open it like an app.</p>
</footer>
</div>
</div>`;
const K = C.storageKey;
const load = (k, d) => { try { const v = localStorage.getItem(K + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");
const key = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const tk = key(today);
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const ICON = {
  pray: '<path d="M12 3c0 3-3 4-3 8v6l-3 3h12l-3-3v-6c0-4-3-5-3-8z"/><path d="M12 3v14"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
  coin: '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7"/><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M4 4l16 16"/>',
  wave: '<path d="M3 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
  run: '<circle cx="15" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v5M6 11l3-3 4 1 3 4 3 1"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5h6v2M3 13h18"/>',
  jar: '<path d="M8 3h8v3H8z"/><path d="M7 6h10l1 3v10a2 2 0 01-2 2H8a2 2 0 01-2-2V9z"/><path d="M9 14h6"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 014 18.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5a1.5 1.5 0 001.5-1.5z"/>',
  plane: '<path d="M10.5 13.5L3 11l1.5-1.5 7.5 1 4.5-4.5c.8-.8 2.2-.8 3 0s.8 2.2 0 3L15 13.5l1 7.5-1.5 1.5-2.5-7.5-3 3V20l-1.5 1-1-3-3-1 1-1.5h2z"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  cake: '<path d="M4 20h16v-7H4z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 4 0"/><path d="M12 13V9M12 6v.5"/>'
};
const A = window.anime && !matchMedia("(prefers-reduced-motion: reduce)").matches ? window.anime : null;
if (A) document.documentElement.classList.add("anim");
const pop = el => { if (A && el) A({targets: el, scale: [.86, 1], duration: 260, easing: "easeOutCubic"}); };
const burst = host => {
  if (!A || !host) return;
  const dots = [];
  for (let i = 0; i < 14; i++) { const d = document.createElement("span"); d.className = "burst"; host.appendChild(d); dots.push(d); }
  A({targets: dots, translateX: () => A.random(-56, 56), translateY: () => A.random(-56, 56), opacity: [1, 0], duration: 700, easing: "easeOutCubic", complete: () => dots.forEach(d => d.remove())});
};
const svg = (n, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.7}" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

/* ---------- sound (made in the browser, nothing recorded) ---------- */
let ac = null, master = null, ocean = null, soundOn = load("sound", false);
const ensure = () => {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    ac = new C(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
  }
  if (ac.state === "suspended") ac.resume();
  return ac;
};
const startOcean = () => {
  if (!ensure() || ocean) return;
  const len = ac.sampleRate * 4, buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.2; } }
  const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
  const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
  const g = ac.createGain(); g.gain.value = 0;
  const swell = ac.createGain(); swell.gain.value = .5;
  const lfo = ac.createOscillator(); lfo.frequency.value = .085;
  const lfoAmt = ac.createGain(); lfoAmt.gain.value = .42; lfo.connect(lfoAmt); lfoAmt.connect(swell.gain);
  const lfo2 = ac.createOscillator(); lfo2.frequency.value = .085;
  const lfo2Amt = ac.createGain(); lfo2Amt.gain.value = 380; lfo2.connect(lfo2Amt); lfo2Amt.connect(lp.frequency);
  src.connect(lp); lp.connect(swell); swell.connect(g); g.connect(master);
  src.start(); lfo.start(); lfo2.start();
  g.gain.linearRampToValueAtTime(.55, ac.currentTime + 3);
  ocean = {src, g, lfo, lfo2};
};
const stopOcean = () => {
  if (!ocean) return; const o = ocean; ocean = null;
  o.g.gain.cancelScheduledValues(ac.currentTime); o.g.gain.setValueAtTime(o.g.gain.value, ac.currentTime); o.g.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2);
  setTimeout(() => { try { o.src.stop(); o.lfo.stop(); o.lfo2.stop(); } catch (e) {} }, 1400);
};
const chime = (kind) => {
  if (!soundOn || !ensure()) return;
  const t = ac.currentTime, notes = kind === "done" ? [784, 988, 1175, 1568] : kind === "tick" ? [1047, 1568] : [392];
  notes.forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t + i * .07); g.gain.linearRampToValueAtTime(.16 / (i + 1), t + i * .07 + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + i * .07 + 1.6);
    o.connect(g); g.connect(master); o.start(t + i * .07); o.stop(t + i * .07 + 1.7);
  });
};
const breathTone = (phase) => {
  if (!soundOn || !ensure()) return;
  const t = ac.currentTime, base = phase === 0 ? 196 : phase === 2 ? 220 : 0;
  if (!base) return;
  [base, base * 1.5].forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(f, t);
    o.frequency.linearRampToValueAtTime(phase === 0 ? f * 1.12 : f * .9, t + 4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07 / (i + 1), t + 1.6); g.gain.linearRampToValueAtTime(0, t + 4);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 4.1);
  });
};
const drawSound = () => {
  $("sound").setAttribute("aria-pressed", soundOn);
  $("soundtx").textContent = soundOn ? "Sound on" : "Sound off";
};
drawSound();
$("sound").addEventListener("click", () => {
  soundOn = !soundOn; save("sound", soundOn); drawSound();
  if (soundOn) { startOcean(); chime("tick"); } else stopOcean();
});
if (soundOn) {
  const wake = () => { if (soundOn) startOcean(); removeEventListener("pointerdown", wake); };
  addEventListener("pointerdown", wake);
}

/* ---------- stars ---------- */
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let st = "";
for (let i = 0; i < 150; i++) {
  const x = rnd() * 1200, y = rnd() * 470, r = rnd() < .9 ? .6 + rnd() * 1 : 1.6 + rnd() * .8;
  const tw = rnd() < .35 ? ` class="tw" style="animation-delay:-${(rnd() * 4).toFixed(2)}s"` : ` opacity="${(.3 + rnd() * .6).toFixed(2)}"`;
  st += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#f4efe6"${tw}/>`;
}
$("stars").innerHTML = st;
let rf = "";
for (let i = 0; i < 46; i++) {
  const t = i / 45, y = 526 + t * 250, spread = 10 + t * 70, w = 8 + rnd() * (12 + t * 70);
  const x = 700 + (rnd() - .5) * spread - w / 2;
  rf += `<path class="shim" style="animation-delay:-${(rnd() * 3.5).toFixed(2)}s" d="M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}" stroke-width="${(1.4 + t * 2.2).toFixed(1)}" opacity="${(.9 - t * .55).toFixed(2)}"/>`;
}
$("refl").innerHTML = rf;

/* ---------- header ---------- */
$("today").textContent = today.toLocaleDateString(undefined, {weekday: "short", day: "numeric", month: "long"});
$("weekday").textContent = today.toLocaleDateString(undefined, {weekday: "long", day: "numeric", month: "long"});
$("left").textContent = Math.max(0, Math.round((new Date(2027, 11, 31) - today) / 864e5));

/* ---------- verse ---------- */
const KJV = [
 ["Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.","John 14:27"],
 ["Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.","Isaiah 26:3"],
 ["Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.","Philippians 4:6-7"],
 ["Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.","Psalm 46:10"],
 ["Come unto me, all ye that labour and are heavy laden, and I will give you rest.","Matthew 11:28"],
 ["I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.","Psalm 4:8"],
 ["He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.","Proverbs 16:32"],
 ["A fool uttereth all his mind: but a wise man keepeth it in till afterwards.","Proverbs 29:11"],
 ["Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath.","James 1:19"],
 ["For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.","2 Timothy 1:7"],
 ["And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.","Colossians 3:15"],
 ["Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.","Isaiah 41:10"],
 ["And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.","Romans 12:2"],
 ["Keep thy heart with all diligence; for out of it are the issues of life.","Proverbs 4:23"],
 ["Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.","Psalm 55:22"],
 ["Casting all your care upon him; for he careth for you.","1 Peter 5:7"],
 ["I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD, which made heaven and earth.","Psalm 121:1-2"],
 ["The LORD bless thee, and keep thee: the LORD make his face shine upon thee, and be gracious unto thee: the LORD lift up his countenance upon thee, and give thee peace.","Numbers 6:24-26"],
 ["Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.","Romans 15:13"],
 ["Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.","Proverbs 3:5-6"],
 ["For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.","Jeremiah 29:11"],
 ["It is of the LORD's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.","Lamentations 3:22-23"],
 ["To every thing there is a season, and a time to every purpose under the heaven.","Ecclesiastes 3:1"],
 ["So teach us to number our days, that we may apply our hearts unto wisdom.","Psalm 90:12"],
 ["Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.","Joshua 1:9"],
 ["But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.","Isaiah 40:31"],
 ["Now the Lord of peace himself give you peace always by all means. The Lord be with you all.","2 Thessalonians 3:16"],
 ["There is treasure to be desired and oil in the dwelling of the wise; but a foolish man spendeth it up.","Proverbs 21:20"],
 ["The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.","Psalm 23:1-2"]
];
const VERSES = Array.isArray(C.quotes) && C.quotes.length ? C.quotes : KJV;
const doy = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 864e5);
const v = VERSES[doy % VERSES.length];
if ($("vtext")) { $("vtext").textContent = v[0]; $("vref").textContent = v[1]; }

/* ---------- habits ---------- */
const HABITS = C.habits, N = HABITS.length;
let log = load("habits", {});
const streak = () => { let n = 0; const d = new Date(today); if (!(log[key(d)] || []).length) d.setDate(d.getDate() - 1); while ((log[key(d)] || []).length) { n++; d.setDate(d.getDate() - 1); } return n; };
const MSG = C.messages || HABITS.map((_, n) => n === 0 ? ["A fresh start", `${N} small habits today.`] : [`${n} done`, `${N - n} to go.`]).concat([["A complete day", `All done. Well done, ${C.name}.`]]);
const drawHabits = () => {
  const done = log[tk] || [];
  $("habits").innerHTML = HABITS.map((h, i) => `<button class="habit" data-i="${i}" aria-pressed="${done.includes(i)}"><span class="ic">${svg(h[2])}</span><span class="tx">${h[0]}<small>${h[1]}</small></span><span class="ck">${svg("check", 3)}</span></button>`).join("");
  const n = done.length;
  $("ringf").style.strokeDashoffset = 226.2 * (1 - n / N);
  $("ringn").textContent = n + "/" + N;
  $("ringmsg").textContent = MSG[n][0]; $("ringsub").textContent = MSG[n][1];
  $("streak").textContent = streak();

};
$("habits").addEventListener("click", e => {
  const b = e.target.closest(".habit"); if (!b) return;
  const i = +b.dataset.i, done = new Set(log[tk] || []);
  const adding = !done.has(i);
  adding ? done.add(i) : done.delete(i);
  log[tk] = [...done]; if (!log[tk].length) delete log[tk];
  save("habits", log); drawHabits(); drawCal(); drawWeek(); drawRead();
  chime(adding ? (done.size === N ? "done" : "tick") : "untick");
  if (adding) { const nb = document.querySelector(`.habit[data-i="${i}"]`); pop(nb && nb.querySelector(".ck")); }
  if (adding && done.size === N) burst(document.querySelector(".pring"));
});
const songs = load("songs", {});
$("song").value = songs[tk] || "";
const songState = () => $("songbox").classList.toggle("playing", !!$("song").value.trim());
songState();
$("song").addEventListener("input", e => { songs[tk] = e.target.value; save("songs", songs); songState(); if (window.drawTracksRef) window.drawTracksRef(); });

/* ---------- calm corner ---------- */
let timer = null, step = 0;
const PH = ["Breathe in", "Hold", "Breathe out", "Hold"];
const calm = load("calm", {});
const showRounds = () => { const n = calm[tk] || 0; $("rounds").textContent = n ? `${n} ${n === 1 ? "round" : "rounds"} of calm today` : "Four rounds take about a minute"; };
showRounds();
const stopBreath = (msg) => {
  if (A) A({targets: ".orb .halo", scale: 1, duration: 1200, easing: "easeOutSine"}); clearInterval(timer); timer = null; $("btx").textContent = "Breathe for one minute"; $("phase").textContent = msg || "Ready when you are"; $("orb").classList.remove("big"); };
const tick = () => {
  if (step >= 16) { calm[tk] = (calm[tk] || 0) + 1; save("calm", calm); showRounds(); stopBreath(C.calmDone || "Well done"); chime("done"); return; }
  const p = step % 4;
  $("phase").textContent = PH[p];
  if (p === 0) $("orb").classList.add("big");
  if (p === 2) $("orb").classList.remove("big");
  if (A && (p === 0 || p === 2)) A({targets: ".orb .halo", scale: p === 0 ? 1.12 : 1, duration: 4000, delay: A.stagger(180), easing: "easeInOutSine"});
  breathTone(p);
  if (p === 0 && step > 0) { calm[tk] = (calm[tk] || 0) + 1; save("calm", calm); showRounds(); }
  step++;
};
$("breathe").addEventListener("click", () => {
  if (timer) return stopBreath();
  ensure(); step = 0; $("btx").textContent = "Stop"; tick(); timer = setInterval(tick, 4000);
});

/* ---------- goals (filled in from check-ins) ---------- */
const curM = today.getFullYear() === 2027 ? today.getMonth() : -1;
const GOALS = C.goals;
const MON_LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const GOALS_DEFAULT_TITLE = {calm: "@@calm@@", letgo: "@@letgo@@", respond: "@@respond@@"};
const drawGoals = () => {
  const d30 = daysBack(30), d14 = daysBack(14);
  const scores = d30.map(d => (ci[key(d)] || {}).calm).filter(Boolean);
  const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : null;
  const calmDays = scores.filter(x => x >= 4).length;
  const pts = d14.map((d, i) => [i, (ci[key(d)] || {}).calm]).filter(p => p[1]);
  const W = 280, H = 56, X = i => 6 + i * (W - 12) / 13, Y = v => H - 6 - (v - 1) * (H - 12) / 4;
  const line = pts.length > 1 ? `<polyline points="${pts.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ")}" fill="none" stroke="#d9b662" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : "";
  const dots = pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.6" fill="#f1dc9c"/>`).join("");
  const g1 = `<div class="card goal"><span class="gi">${svg("wave")}</span><h3>@@calm@@</h3>
    ${avg ? `<div class="metric"><b>${avg}</b><span>average calm out of 5 over the last 30 days, with ${calmDays} calm or still days</span></div>
    <svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" y1="${Y(4)}" x2="${W}" y2="${Y(4)}" stroke="rgba(217,182,98,.2)" stroke-dasharray="3 4"/>${line}${dots}</svg><div class="keys"><span>2 weeks ago</span><span>Today</span></div>`
    : `<p class="empty">Answer "How calm did you feel today?" each evening. Your calm score and its line over time will show here.</p>`}</div>`;
  const byM = MON.map((m, mi) => Object.entries(lg).filter(([k]) => k.startsWith("2027-" + pad(mi + 1))).reduce((a, [, v]) => a + v, 0));
  const mx = Math.max(1, ...byM), tot = byM.reduce((a, b) => a + b, 0), thisM = curM >= 0 ? byM[curM] : 0;
  const g2 = `<div class="card goal"><span class="gi">${svg("leaf")}</span><h3>@@letgo@@</h3>
    ${tot ? `<div class="metric"><b>${thisM}</b><span>let go this month, and ${tot} this year</span></div>
    <div class="bars">${byM.map((v, i) => `<i class="${v ? "on" : ""}" style="height:${Math.max(5, v / mx * 100)}%" title="${MON[i]}"></i>`).join("")}</div><div class="keys"><span>Jan</span><span>Dec</span></div>`
    : `<p class="empty">Each time you use "Let it go", it counts here, month by month, so you can see yourself loosening your grip.</p>`}</div>`;
  const rs = d30.map(d => (ci[key(d)] || {}).resp).filter(Boolean);
  const resp = rs.filter(x => x === "responded").length, reac = rs.length - resp;
  const fc = {}; d30.forEach(d => { const f = (ci[key(d)] || {}).feel; if (f) fc[f] = (fc[f] || 0) + 1; });
  const top = Object.entries(fc).sort((a, b) => b[1] - a[1])[0];
  const g3 = `<div class="card goal"><span class="gi">${svg("heart")}</span><h3>@@respond@@</h3>
    ${rs.length ? `<div class="metric"><b>${Math.round(resp / rs.length * 100)}%</b><span>of tests you paused and responded, last 30 days</span></div>
    <div class="split"><i style="width:${resp / rs.length * 100}%;background:#d9b662"></i><i style="width:${reac / rs.length * 100}%;background:#7d6f90"></i></div>
    <div class="keys"><span>Responded ${resp}</span><span>Reacted ${reac}</span></div>${top ? `<p class="empty" style="margin-top:10px">Felt most often: <b style="color:var(--ink)">${top[0]}</b></p>` : ""}`
    : `<p class="empty">Say each day whether you paused or reacted. The share of times you stayed in control, and the feeling that came up most, will show here.</p>`}</div>`;
  const gm = load("goals", {});
  const months = (g, gi) => { const m = gm[gi] || []; const on = m.includes(curM); return `<div class="card goal"><span class="gi">${svg(g.icon)}</span><h3>${e(g.title)}</h3>
    <div class="metric"><b>${m.length}</b><span>of 12 months worked on so far</span></div>
    <div class="weeks" style="grid-template-columns:repeat(12,minmax(0,1fr))">${MON.map((x, mi) => `<i class="wk${m.includes(mi) ? " on" : ""}${mi === curM ? " now" : ""}" title="${x}"></i>`).join("")}</div>
    <div class="keys"><span>Jan</span><span>Dec</span></div>
    ${curM >= 0 ? `<button class="btn${on ? " ghost" : ""} monthbtn" data-g="${gi}" style="width:100%;margin-top:16px">${on ? "Worked on it this month. Tap to undo" : "I worked on this in " + MON_LONG[curM]}</button>` : ""}</div>`; };
  const T = {calm: g1, letgo: g2, respond: g3};
  $("goals").innerHTML = GOALS.map((g, gi) => g.track === "months" ? months(g, gi) : T[g.track].replace(GOALS_DEFAULT_TITLE[g.track], e(g.title))).join("");
};

$("goals").addEventListener("click", ev => {
  const b = ev.target.closest(".monthbtn"); if (!b) return;
  const gm = load("goals", {}), gi = b.dataset.g, s2 = new Set(gm[gi] || []); const adding = !s2.has(curM);
  adding ? s2.add(curM) : s2.delete(curM); gm[gi] = [...s2]; save("goals", gm); drawGoals(); chime(adding ? "tick" : "untick");
});

/* ---------- month ---------- */
let view = new Date(today.getFullYear(), today.getMonth(), 1);
const drawCal = () => {
  $("mname").textContent = view.toLocaleDateString(undefined, {month: "long", year: "numeric"});
  const first = (view.getDay() + 6) % 7, days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  let h = ["M","T","W","T","F","S","S"].map(d => `<span class="h">${d}</span>`).join("") + "<span></span>".repeat(first);
  for (let d = 1; d <= days; d++) {
    const dt = new Date(view.getFullYear(), view.getMonth(), d), n = (log[key(dt)] || []).length;
    const lv = n === 0 ? "" : n >= N ? " l3" : n >= N / 2 ? " l2" : " l1";
    h += `<span class="day${lv}${key(dt) === tk ? " today" : ""}">${d}</span>`;
  }
  $("cal").innerHTML = h;
};
$("prev").addEventListener("click", () => { view.setMonth(view.getMonth() - 1); drawCal(); });
$("next").addEventListener("click", () => { view.setMonth(view.getMonth() + 1); drawCal(); });

/* ---------- savings ---------- */
let wk = load("weeks", []);
const thisWeek = today.getFullYear() === 2027 ? Math.min(52, Math.floor((today - new Date(2027, 0, 1)) / 6048e5) + 1) : 0;
const drawWeeks = () => {
  if (!$("weeks")) return;
  let h = "";
  for (let w = 1; w <= 52; w++) h += `<i class="wk${wk.includes(w) ? " on" : ""}${w === thisWeek ? " now" : ""}" title="Week ${w}"></i>`;
  $("weeks").innerHTML = h;
  $("wcount").textContent = wk.length;
  $("wsub").textContent = (wk.length === 1 ? "week" : "weeks") + " with something put aside, out of 52";
  const on = wk.includes(thisWeek);
  $("savewk").setAttribute("aria-pressed", on);
  $("savewk").textContent = on ? "Saved this week. Tap to undo" : "I put something aside this week";
  $("savewk").classList.toggle("done", on);
  const f = Math.min(1, wk.length / 52), hgt = 86 * f;
  if (A && drawWeeks.ran) A({targets: "#jfill", y: 116 - hgt, height: hgt, duration: 400, easing: "easeOutCubic"});
  else { $("jfill").setAttribute("y", 116 - hgt); $("jfill").setAttribute("height", hgt); }
  drawWeeks.ran = true;
};
if ($("savewk")) $("savewk").addEventListener("click", () => {
  if (!thisWeek) return;
  const s2 = new Set(wk); const adding = !s2.has(thisWeek);
  adding ? s2.add(thisWeek) : s2.delete(thisWeek); wk = [...s2]; save("weeks", wk); drawWeeks(); chime(adding ? "tick" : "untick");
  if (adding) pop(document.querySelector(".wk.now"));
});

/* ---------- dates ---------- */
let dates = load("dates", []);
let bday = load("bday", "");
const FIXED = C.fixedDates || [];
const nextOf = (m, d) => { let n = new Date(today.getFullYear(), m, d); if (n < today) n.setFullYear(n.getFullYear() + 1); return n; };
const items = () => {
  const list = dates.map((d, i) => ({name: d.name, date: parse(d.date), i, kind: "mine"}));
  if (bday) { const b = parse(bday); list.push({name: "My birthday", date: nextOf(b.getMonth(), b.getDate()), i: -1, kind: "bday", yearly: true}); }
  FIXED.forEach(f => { const d = parse(f[1]); if (d >= today) list.push({name: f[0], date: d, i: -1, kind: "fixed"}); });
  return list.filter(x => x.date >= today).sort((a, b) => a.date - b.date);
};
const drawDates = () => {
  const list = items();
  let h = "";
  if (!bday) h += `<li class="dt bd"><span class="dd" style="color:var(--gold)">${svg("cake")}</span><span class="tx">Add your birthday<small>It stays on this phone only</small></span><button class="btn ghost" id="bopen" style="min-height:44px;padding:0 18px;font-size:15px">Add</button></li>`;
  h += list.map(it => {
    const n = Math.round((it.date - today) / 864e5);
    const lbl = n === 0 ? "<b>Today</b>" : n === 1 ? "<b>1</b>day" : `<b>${n}</b>days`;
    return `<li class="dt${it.kind === "mine" || it.kind === "bday" ? " mine" : ""}"><span class="dd"><b>${it.date.getDate()}</b><span>${MON[it.date.getMonth()]}</span></span><span class="tx">${esc(it.name)}<small>${it.date.toLocaleDateString(undefined, {weekday: "long"})}${it.kind === "bday" ? ", every year" : ""}</small></span><span class="n">${lbl}</span>${it.kind === "mine" ? `<button class="x" data-i="${it.i}" aria-label="Remove ${esc(it.name)}">${svg("x", 2)}</button>` : ""}</li>`;
  }).join("");
  $("dates").innerHTML = h;
  const bo = $("bopen"); if (bo) bo.addEventListener("click", () => { $("bsheet").classList.toggle("open"); $("sheet").classList.remove("open"); });
};
$("addbtn").addEventListener("click", () => { $("sheet").classList.toggle("open"); $("bsheet").classList.remove("open"); if ($("sheet").classList.contains("open")) $("dname").focus(); });
$("bday").value = bday;
$("bsave").addEventListener("click", () => { if (!$("bday").value) { $("note").textContent = "Pick the date first."; return; } bday = $("bday").value; save("bday", bday); $("bsheet").classList.remove("open"); $("note").textContent = "Birthday saved on this phone."; chime("done"); drawDates(); });
$("addf").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("dname").value.trim(), date = $("ddate").value;
  if (!name || !date) { $("note").textContent = "Add a name and a date first."; return; }
  if (parse(date) < today) { $("note").textContent = "Pick a date that's still to come."; return; }
  dates.push({name, date}); save("dates", dates);
  $("dname").value = ""; $("ddate").value = ""; $("sheet").classList.remove("open");
  $("note").textContent = "Saved. It's in your list."; chime("done"); drawDates();

});
$("dates").addEventListener("click", e => {
  const b = e.target.closest(".x"); if (!b) return;
  dates.splice(+b.dataset.i, 1); save("dates", dates); drawDates();
});

/* ---------- check-in ---------- */
const SEA = [["Stormy", "M2 14c3-6 5-6 7 0s4 6 6 0 4-6 7 0M2 20c3-6 5-6 7 0s4 6 6 0 4-6 7 0"], ["Choppy", "M2 12c2-4 4-4 5 0s3 4 5 0 3-4 5 0 3 4 5 0M2 18c2-4 4-4 5 0s3 4 5 0 3-4 5 0 3 4 5 0"], ["Steady", "M2 12c3-3 5-3 7 0s4 3 6 0 4-3 7 0M2 18c3-3 5-3 7 0s4 3 6 0 4-3 7 0"], ["Calm", "M2 13c3-1.5 5-1.5 7 0s4 1.5 6 0 4-1.5 7 0M2 18c3-1.5 5-1.5 7 0s4 1.5 6 0 4-1.5 7 0"], ["Still water", "M2 13h20M5 18h14"]];
const FEELS = C.feelings || ["Peaceful", "Happy", "Grateful", "Tired", "Stressed", "Anxious", "Angry", "Sad"];
let ci = load("checkin", {});
let lg = load("letgo", {});
const daysBack = n => { const a = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); a.push(d); } return a; };
const drawCheck = () => {
  const c = ci[tk] || {};
  $("sea").innerHTML = SEA.map((x, i) => `<button class="lv" data-v="${i + 1}" aria-pressed="${c.calm === i + 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="${x[1]}"/></svg>${x[0]}</button>`).join("");
  $("feels").innerHTML = FEELS.map(f => `<button class="ch" data-f="${f}" aria-pressed="${c.feel === f}">${f}</button>`).join("");
  if ($("resp")) $("resp").innerHTML = [["responded", "Paused, then responded"], ["reacted", "Reacted straight away"]].map(r => `<button class="ch" data-r="${r[0]}" aria-pressed="${c.resp === r[0]}">${r[1]}</button>`).join("");
  const need = C.respond ? 3 : 2, parts = [c.calm, c.feel, C.respond ? c.resp : 0].filter(Boolean).length;
  $("cisaved").textContent = parts === need ? "Today's check-in is saved. See you tomorrow." : parts ? "Saved so far. Finish the rest whenever you like." : "";
  const wk = daysBack(7).map(d => (ci[key(d)] || {}).calm).filter(Boolean);
  $("peacewk").textContent = wk.length ? (wk.reduce((a, b) => a + b, 0) / wk.length).toFixed(1) : "–";
};
$("checkin").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const c = ci[tk] || {};
  if (b.dataset.v) c.calm = +b.dataset.v;
  else if (b.dataset.f) c.feel = c.feel === b.dataset.f ? undefined : b.dataset.f;
  else if (b.dataset.r) c.resp = b.dataset.r;
  else return;
  ci[tk] = c; save("checkin", ci); drawCheck(); drawGoals(); drawWeek(); chime("tick");
  pop(document.querySelector(`#checkin [aria-pressed=true][data-${b.dataset.v ? "v" : b.dataset.f ? "f" : "r"}]`));
});
const lgTotal = () => Object.entries(lg).filter(([k]) => k.startsWith("2027")).reduce((a, [, v]) => a + v, 0);
const drawLG = () => { if (!$("lgcount")) return; const n = lgTotal(); $("lgcount").textContent = n; $("lgsub").textContent = n === 1 ? "thing released this year" : "things released this year"; };
if ($("lgbtn")) $("lgbtn").addEventListener("click", () => {
  const t = $("lgtext").value.trim();
  if (!t) { $("lgtext").focus(); return; }
  lg[tk] = (lg[tk] || 0) + 1; save("letgo", lg);
  const f = document.createElement("div"); f.className = "float"; f.textContent = t;
  const box = $("letgo"), ta = $("lgtext");
  f.style.top = ta.offsetTop + 20 + "px"; box.appendChild(f); ta.value = "";
  if (A) A({targets: f, translateY: -120, translateX: [0, 30], opacity: [1, 0], duration: 2200, easing: "easeInSine", complete: () => f.remove()});
  else setTimeout(() => f.remove(), 800);
  chime("done"); drawLG(); drawGoals(); drawWeek();
  pop($("lgcount"));
});

/* ---------- verse read ---------- */
const drawRead = () => { if (!$("readv")) return; const on = (log[tk] || []).includes(C.verseHabit); $("readv").setAttribute("aria-pressed", on); $("readtx").textContent = on ? "Read today" : "I read it today"; };
if ($("readv")) $("readv").addEventListener("click", () => {
  const done = new Set(log[tk] || []); const vh = C.verseHabit; const adding = !done.has(vh);
  adding ? done.add(vh) : done.delete(vh); log[tk] = [...done]; if (!log[tk].length) delete log[tk];
  save("habits", log); drawHabits(); drawCal(); drawWeek(); drawRead(); chime(adding ? "tick" : "untick");
});

/* ---------- monthly ratings ---------- */
const RATE = C.focus;
let rt = load("rates", {});
const mk = today.getFullYear() + "-" + pad(today.getMonth() + 1);
const starSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>';
const drawRates = () => {
  $("ratetitle").textContent = "How did " + today.toLocaleDateString(undefined, {month: "long"}) + " go?";
  const cur = rt[mk] || [];
  $("rates").innerHTML = RATE.map((r, ri) => `<div class="rate">${svg(r[1])}<span class="rn">${r[0]}</span><div class="stars">${[1,2,3,4,5].map(n => `<button class="star" data-r="${ri}" data-n="${n}" aria-pressed="${(cur[ri] || 0) >= n}" aria-label="${r[0]}, ${n} of 5">${starSvg}</button>`).join("")}</div><div class="yr" aria-label="${r[0]} by month">${MON.map((m, mi) => { const v = (rt["2027-" + pad(mi + 1)] || [])[ri] || 0; return `<i class="${v ? "on" : ""}" style="height:${v ? v * 20 : 8}%" title="${m}"></i>`; }).join("")}</div></div>`).join("");
};
$("rates").addEventListener("click", e => {
  const b = e.target.closest(".star"); if (!b) return;
  const cur = rt[mk] || RATE.map(() => 0); const ri = +b.dataset.r, n = +b.dataset.n;
  cur[ri] = cur[ri] === n ? 0 : n; rt[mk] = cur; save("rates", rt); drawRates(); chime("tick");
  pop(document.querySelector(`.star[data-r="${ri}"][data-n="${n}"]`));
});

/* ---------- my week ---------- */
const drawWeek = () => {
  const days = daysBack(7), prev = daysBack(14).slice(0, 7);
  const pct = ds => Math.round(ds.reduce((a, d) => a + (log[key(d)] || []).length, 0) / (ds.length * N) * 100);
  const p1 = pct(days), p0 = pct(prev);
  const calmMin = days.reduce((a, d) => a + (calm[key(d)] || 0), 0);
  const rel = days.reduce((a, d) => a + (lg[key(d)] || 0), 0);
  const diff = p1 - p0;
  const trend = p1 === 0 && p0 === 0 ? "Your first week starts today." : diff > 0 ? `<b>Up ${diff} points</b> on the week before.` : diff < 0 ? `Down ${-diff} points on the week before. Tomorrow is a new tide.` : "The same as the week before.";
  let h = `<div class="big3"><div><b>${p1}%</b><span>habits done</span></div><div><b>${calmMin}</b><span>minutes of calm breathing</span></div>${C.letGo ? `<div><b>${rel}</b><span>things let go</span></div>` : `<div><b>${days.filter(d => (ci[key(d)] || {}).calm).length}</b><span>check-ins</span></div>`}</div><p class="trend">${trend}</p>`;
  h += `<div class="dlab">${days.map(d => `<span>${"SMTWTFS"[d.getDay()]}</span>`).join("")}</div>`;
  h += HABITS.map((hb, i) => { const n = days.filter(d => (log[key(d)] || []).includes(i)).length; return `<div class="wkrow"><span class="nm">${hb[0]}<small>${n} of 7 days</small></span><span class="dots7">${days.map(d => `<i class="${(log[key(d)] || []).includes(i) ? "on" : ""}"></i>`).join("")}</span></div>`; }).join("");
  const cal = days.filter(d => (ci[key(d)] || {}).calm);
  h += `<div class="wkrow"><span class="nm">Daily check-in<small>${cal.length} of 7 days</small></span><span class="dots7">${days.map(d => `<i class="${(ci[key(d)] || {}).calm ? "on" : ""}"></i>`).join("")}</span></div>`;
  $("week").innerHTML = h;
};

/* ---------- soundtrack ---------- */
const drawTracks = () => {
  const all = Object.entries(songs).filter(([k, v]) => k.startsWith("2027") && v && v.trim()).sort((a, b) => b[0].localeCompare(a[0]));
  $("sgcount").textContent = all.length;
  $("tracks").innerHTML = all.length ? all.slice(0, 6).map(([k, v]) => `<li><span>${parse(k).getDate()} ${MON[parse(k).getMonth()]}</span><b>${esc(v)}</b></li>`).join("") : `<li class="empty">Add a song in Today, and each day's song collects here into your 2027 soundtrack.</li>`;
};

/* ---------- calendar file ---------- */
let dlcap = null;
if (window.claude?.use) window.claude.use("downloads").then(d => { dlcap = d; }).catch(() => {});
const icsDate = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
const icsText = s => String(s).replace(/\\/g, "\\\\").replace(/[,;]/g, m => "\\" + m).replace(/\n/g, "\\n");
$("ics").addEventListener("click", async () => {
  const list = items();
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ev = list.map((it, n) => {
    const e2 = new Date(it.date); e2.setDate(e2.getDate() + 1);
    return ["BEGIN:VEVENT", "UID:" + C.slug + "2027-" + icsDate(it.date) + "-" + n + "@planner", "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + icsDate(it.date), "DTEND;VALUE=DATE:" + icsDate(e2), "SUMMARY:" + icsText(it.name),
      it.yearly ? "RRULE:FREQ=YEARLY" : "",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsText(it.name) + " is tomorrow", "TRIGGER:-PT3H", "END:VALARM",
      "END:VEVENT"].filter(Boolean).join("\r\n");
  });
  { const d0 = new Date(); d0.setHours(0, 0, 0, 0); if (d0.getFullYear() < 2027) d0.setFullYear(2027, 0, 1);
    ev.push(["BEGIN:VEVENT", "UID:" + C.slug + "2027-logday@planner", "DTSTAMP:" + stamp,
      "DTSTART:" + icsDate(d0) + "T210000", "DTEND:" + icsDate(d0) + "T211000", "SUMMARY:Log your day",
      "DESCRIPTION:Tick your habits and do your check-in on your 2027 page.", "RRULE:FREQ=DAILY;UNTIL=20271231T235900",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Log your day", "TRIGGER:PT0M", "END:VALARM",
      "END:VEVENT"].join("\r\n")); }
  { const bd = {SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6}[(C.backupReminder || {}).day || "SU"] ?? 0; const d1 = new Date(); d1.setHours(0, 0, 0, 0); if (d1.getFullYear() < 2027) d1.setFullYear(2027, 0, 1); while (d1.getDay() !== bd) d1.setDate(d1.getDate() + 1);
    const hm = ((C.backupReminder || {}).time || "20:00").slice(0, 2) + ((C.backupReminder || {}).time || "20:00").slice(3, 5);
    ev.push(["BEGIN:VEVENT", "UID:" + C.slug + "2027-backup@planner", "DTSTAMP:" + stamp,
      "DTSTART:" + icsDate(d1) + "T" + hm + "00", "DTEND:" + icsDate(d1) + "T" + hm.slice(0, 2) + "1000", "SUMMARY:Back up your planner",
      "DESCRIPTION:Open your 2027 page and tap Back up at the bottom.", "RRULE:FREQ=WEEKLY;BYDAY=" + (C.backupReminder || {}).day || "SU" + ";UNTIL=20271231T235900",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Back up your planner", "TRIGGER:PT0M", "END:VALARM",
      "END:VEVENT"].join("\r\n")); }
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + C.name + " 2027//Planner//EN", "CALSCALE:GREGORIAN", ...ev, "END:VCALENDAR"].join("\r\n");
  const done = "Open the file and choose Add All to put " + list.length + (list.length === 1 ? " date" : " dates") + ", a daily 9 PM reminder to log your day and a weekly reminder to back up in your calendar.";
  if (dlcap) {
    try { await dlcap.save({filename: C.slug + "-2027-dates.ics", data: body}); $("note").textContent = done; }
    catch (e) { $("note").textContent = "The calendar file wasn't saved. Try again."; }
    return;
  }
  try {
    const url = URL.createObjectURL(new Blob([body], {type: "text/calendar"}));
    const a = document.createElement("a"); a.href = url; a.download = C.slug + "-2027-dates.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $("note").textContent = done;
  } catch (e) { $("note").textContent = "Your browser blocked the calendar file. Try again in Safari or Chrome."; }
});

/* ---------- arrival ---------- */
/* ---------- countdown ---------- */
if (C.countdown && $("countcard")) {
  const [cy, cm, cd] = C.countdown.date.split("-").map(Number);
  const target = new Date(cy, cm - 1, cd);
  $("ccdate").textContent = target.toLocaleDateString(undefined, {weekday: "long", day: "numeric", month: "long"});
  const tick = () => {
    const now = new Date(), ms = target - now;
    const card = $("countcard");
    if (ms <= 0) {
      const sameDay = now.toDateString() === target.toDateString();
      card.classList.toggle("here", sameDay);
      $("ccdays").textContent = sameDay ? "♥" : "";
      $("ccunit").textContent = sameDay ? "today" : "";
      card.querySelector(".cc-label").textContent = sameDay ? (C.countdown.arrived || "Today's the day") : (C.countdown.after || "Hope it was lovely");
      if (!sameDay) $("ccdate").textContent = "";
      return;
    }
    const days = Math.floor(ms / 864e5), hrs = Math.floor(ms % 864e5 / 36e5);
    $("ccdays").textContent = days > 0 ? days : hrs;
    $("ccunit").textContent = days > 0 ? (days === 1 ? "day" : "days") + (hrs ? " " + hrs + " h" : "") : (hrs === 1 ? "hour" : "hours");
  };
  tick(); setInterval(tick, 60000);
}

/* ---------- sleep corner: gentle loops made in the browser, with a fade-out timer ---------- */
if (C.sleep && $("sleep")) {
  let sl = Object.assign({snd: ["rain"], min: 30}, load("sleep", {}));
  let play = null, endT = null, tickT = null;
  const bufs = {};
  const make = kind => {
    if (bufs[kind]) return bufs[kind];
    const sr = ac.sampleRate, len = sr * ({tap: 9, waves: 16, chimes: 12, pages: 10, crickets: 8, brush: 8}[kind] || 6), b = ac.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let br = 0, p1 = 0, p2 = 0;
      if (kind === "rain") { for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; p1 = .97 * p1 + .03 * w; p2 = .6 * p2 + .4 * w; d[i] = (p2 - p1) * .9 + (Math.random() < .0009 ? (Math.random() - .5) * .6 : 0); } }
      if (kind === "fire") { for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; br = (br + .02 * w) / 1.02; d[i] = br * 2.2; }
        let t = 0; while (t < len) { t += Math.floor(sr * (.03 + Math.random() * .35)); const n = Math.floor(sr * (.002 + Math.random() * .01)), a = .25 + Math.random() * .6; for (let k = 0; k < n && t + k < len; k++) d[t + k] += (Math.random() * 2 - 1) * a * Math.exp(-k / (n / 4)); } }
      if (kind === "brush") { let t = 0; while (t < len) { const n = Math.floor(sr * (.35 + Math.random() * .4)), a = .35 + Math.random() * .25; let lp = 0; for (let k = 0; k < n && t + k < len; k++) { const env = Math.sin(Math.PI * k / n) ** 2; lp = .82 * lp + .18 * (Math.random() * 2 - 1); d[t + k] += lp * a * env * 2; } t += n + Math.floor(sr * (.05 + Math.random() * .25)); } }
      if (kind === "pages") { let t = Math.floor(sr * Math.random()); while (t < len) { const n = Math.floor(sr * (.5 + Math.random() * .3)), a = .3 + Math.random() * .2; let hp = 0, prev = 0; for (let k = 0; k < n && t + k < len; k++) { const x = k / n, env = x < .15 ? x / .15 : Math.exp(-(x - .15) * 4), w = Math.random() * 2 - 1; hp = .6 * (hp + w - prev); prev = w; d[t + k] += hp * a * env * (.6 + .4 * Math.sin(k / sr * 90)); } t += Math.floor(sr * (2.8 + Math.random() * 3)); } }
      if (kind === "waves") { let br = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; br = (br + .02 * w) / 1.02; const ph = (i / len) * 2 * Math.PI * 2 + ch * .4, sw = .18 + .82 * Math.pow(.5 + .5 * Math.sin(ph - Math.PI / 2), 2); d[i] = br * 3.4 * sw; } }
      if (kind === "crickets") { const f = 4200 + ch * 160 + Math.random() * 200; let t = Math.floor(sr * Math.random() * .5); while (t < len) { const pulses = 3 + Math.floor(Math.random() * 3); for (let p = 0; p < pulses; p++) { const st = t + Math.floor(p * sr * .045), n = Math.floor(sr * .028); for (let k = 0; k < n && st + k < len; k++) d[st + k] += Math.sin(2 * Math.PI * f * k / sr) * .09 * Math.sin(Math.PI * k / n); } t += Math.floor(sr * (.55 + Math.random() * .5)); } }
      if (kind === "chimes") { const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]; let t = Math.floor(sr * Math.random() * .6); while (t < len) { const f = notes[Math.floor(Math.random() * notes.length)], a = .07 + Math.random() * .06, n = Math.floor(sr * 3.5); for (let k = 0; k < n; k++) { const i2 = (t + k) % len, env = Math.exp(-k / (sr * .9)); d[i2] += (Math.sin(2 * Math.PI * f * k / sr) + .35 * Math.sin(2 * Math.PI * f * 2.76 * k / sr) * Math.exp(-k / (sr * .25))) * a * env; } t += Math.floor(sr * (.9 + Math.random() * 2.2)); } }
      if (kind === "tap") { let t = Math.floor(sr * .2 * Math.random()); while (t < len) { const n = Math.floor(sr * .06), a = .25 + Math.random() * .35, f = 1400 + Math.random() * 900; for (let k = 0; k < n && t + k < len; k++) d[t + k] += Math.sin(2 * Math.PI * f * k / sr) * a * Math.exp(-k / (sr * .008)) + (Math.random() * 2 - 1) * a * .3 * Math.exp(-k / (sr * .003)); t += Math.floor(sr * (.18 + Math.random() * (Math.random() < .15 ? .9 : .32))); } }
    }
    return (bufs[kind] = b);
  };
  const GAIN = {rain: .32, fire: .5, tap: .45, brush: .5, pages: 1.2, waves: .55, crickets: 1.4, chimes: 1};
  const drawUI = () => {
    document.querySelectorAll(".sl-snd .ch").forEach(b => b.setAttribute("aria-pressed", sl.snd.includes(b.dataset.s)));
    document.querySelectorAll(".sl-tm .ch").forEach(b => b.setAttribute("aria-pressed", +b.dataset.m === sl.min));
    $("sltx").textContent = play ? "Stop sleep sounds" : "Start sleep sounds";
    $("slbtn").querySelector("path").setAttribute("d", play ? "M7 7h10v10H7z" : "M8 5v14l11-7z");
  };
  const left = () => { if (!endT) return ""; const m = Math.max(0, Math.ceil((endT - Date.now()) / 6e4)); return m + (m === 1 ? " minute" : " minutes") + " left, then a gentle fade."; };
  const stop = (soft) => {
    if (!play) return; const p = play; play = null; endT = null; clearInterval(tickT);
    p.g.gain.cancelScheduledValues(ac.currentTime); p.g.gain.setValueAtTime(p.g.gain.value, ac.currentTime); p.g.gain.linearRampToValueAtTime(0, ac.currentTime + (soft ? 60 : 1.2));
    setTimeout(() => p.srcs.forEach(x => { try { x.stop(); } catch (err) {} }), (soft ? 61 : 1.4) * 1000);
    $("slnote").textContent = soft ? "Fading out. Sleep well." : ""; drawUI();
  };
  const start = () => {
    if (!ensure() || !sl.snd.length) { $("slnote").textContent = "Pick at least one sound first."; return; }
    const g = ac.createGain(); g.gain.value = 0; g.connect(master);
    const srcs = sl.snd.map(k => { const s2 = ac.createBufferSource(); s2.buffer = make(k); s2.loop = true; const kg = ac.createGain(); kg.gain.value = GAIN[k];
      if (k === "rain") { const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 300; const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200; s2.connect(hp); hp.connect(lp); lp.connect(kg); }
      else if (k === "fire") { const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200; s2.connect(lp); lp.connect(kg); }
      else if (k === "tap") { const bp = ac.createBiquadFilter(); bp.type = "lowpass"; bp.frequency.value = 2600; s2.connect(bp); bp.connect(kg); }
      else if (k === "waves") { const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; s2.connect(lp); lp.connect(kg); }
      else if (k === "brush" || k === "pages") { const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = k === "brush" ? 4500 : 7000; s2.connect(lp); lp.connect(kg); }
      else s2.connect(kg);
      kg.connect(g); s2.start(0, Math.random() * 4); return s2; });
    g.gain.linearRampToValueAtTime(.9, ac.currentTime + 4);
    play = {g, srcs}; endT = Date.now() + sl.min * 6e4;
    tickT = setInterval(() => { if (endT && Date.now() >= endT - 6e4) { stop(true); } else $("slnote").textContent = left(); }, 15000);
    $("slnote").textContent = left(); drawUI();
  };
  $("sleep").addEventListener("click", ev => {
    const sb = ev.target.closest(".sl-snd .ch"), tb = ev.target.closest(".sl-tm .ch");
    if (sb) { const k = sb.dataset.s; sl.snd = sl.snd.includes(k) ? sl.snd.filter(x => x !== k) : sl.snd.concat(k); save("sleep", sl); if (play) { stop(false); setTimeout(start, 50); } drawUI(); return; }
    if (tb) { sl.min = +tb.dataset.m; save("sleep", sl); if (play) endT = Date.now() + sl.min * 6e4, $("slnote").textContent = left(); drawUI(); return; }
    if (ev.target.closest("#slbtn")) { play ? stop(false) : start(); return; }
    if (ev.target.closest("#whbtn")) { const au = $("whaud"); try { au.pause(); au.currentTime = 0; } catch (err) {} if (play) play.g.gain.setTargetAtTime(.25, ac.currentTime, .3); au.play().catch(() => {}); au.onended = () => { if (play) play.g.gain.setTargetAtTime(.9, ac.currentTime, .8); }; }
  });
  drawUI();
}

/* ---------- savings pots: goal, amount per two weeks, contributions ---------- */
if ((C.pots || []).length && $("pots")) {
  const CUR = C.currency || "₦", LOC = C.locale || "en-NG";
  const money = n => CUR + Math.round(n).toLocaleString(LOC);
  let pots = load("pots", {});
  const st = p => Object.assign({target: p.target || 0, due: p.due || "", log: []}, pots[p.id] || {});
  const dayMs = 864e5;
  const plan = (p, o) => {
    const saved = o.log.reduce((a, c) => a + c.amt, 0);
    if (!o.target || !o.due) return {saved};
    const [y, m, d] = o.due.split("-").map(Number); const due = new Date(y, m - 1, d);
    const left = Math.max(0, o.target - saved), days = Math.ceil((due - today) / dayMs);
    const fns = Math.max(1, Math.ceil(days / 14));
    const per = left <= 0 ? 0 : Math.ceil(left / fns / 100) * 100;
    const last = o.log.length ? new Date(o.log[o.log.length - 1].t) : null;
    const next = last ? new Date(last.getFullYear(), last.getMonth(), last.getDate() + 14) : new Date(today);
    return {saved, left, fns, per, due, days, next, pct: Math.min(100, saved / o.target * 100)};
  };
  const fmtD = d => d.toLocaleDateString(undefined, {weekday: "short", day: "numeric", month: "short"});
  const draw = () => {
    $("pots").innerHTML = C.pots.map(p => {
      const o = st(p), r = plan(p, o), setup = !o.target || !o.due;
      const recent = o.log.slice(-3).reverse().map(c => `<li><span>${fmtD(new Date(c.t))}</span><b>${money(c.amt)}</b></li>`).join("");
      return `<div class="card pot" data-id="${e(p.id)}">
        <div class="pot-h"><span class="gi">${svg(p.icon || "jar")}</span><div><h3>${e(p.name)}</h3><p class="pot-sub">${setup ? "Set the amount and date to get your plan" : `${money(o.target)} by ${r.due.toLocaleDateString(undefined, {day: "numeric", month: "long", year: "numeric"})}`}</p></div></div>
        ${setup ? "" : `<div class="pot-bar"><i style="width:${r.pct.toFixed(1)}%"></i></div>
        <div class="pot-nums"><span><b>${money(r.saved)}</b> saved</span><span>${r.left > 0 ? money(r.left) + " to go" : "Reached"}</span></div>
        ${r.left > 0 ? `<div class="pot-plan"><b>${money(r.per)}</b><span>every two weeks, for the ${r.fns} ${r.fns === 1 ? "fortnight" : "fortnights"} left${r.next > today ? `. Next one: ${fmtD(r.next)}` : ". One is due now"}</span></div>` : `<p class="pot-done">You reached this goal. Well done.</p>`}`}
        <form class="pot-add" ${setup ? "hidden" : ""}><label class="vh" for="amt-${e(p.id)}">Amount to add</label><input id="amt-${e(p.id)}" type="number" inputmode="numeric" min="1" step="1" placeholder="${setup ? "" : r.per ? String(r.per) : "Amount"}"><button class="btn" type="submit">Add</button></form>
        ${recent ? `<ul class="pot-log">${recent}</ul>` : ""}
        <button class="pot-edit" type="button">${setup ? "Set up this pot" : "Change amount or date"}</button>
        <div class="pot-set" ${setup ? "" : "hidden"}>
          <label>Goal amount (${CUR})<input class="pt" type="number" inputmode="numeric" min="1" step="1" value="${o.target || ""}"></label>
          <label>Reach it by<input class="pd" type="date" value="${e(o.due)}"></label>
          <label>Already saved (${CUR})<input class="ps" type="number" inputmode="numeric" min="0" step="1" value="" placeholder="${r.saved ? "Leave blank to keep " + money(r.saved) : "0"}"></label>
          <button class="btn" type="button">Save</button>
        </div>
      </div>`;
    }).join("");
  };
  $("pots").addEventListener("submit", ev => {
    ev.preventDefault(); const card = ev.target.closest(".pot"), id = card.dataset.id, p = C.pots.find(x => x.id === id);
    const v = Math.round(+card.querySelector(".pot-add input").value); if (!(v > 0)) return;
    const o = st(p); o.log.push({t: Date.now(), amt: v}); pots[id] = o; save("pots", pots); chime("tick"); draw(); pop(document.querySelector(`.pot[data-id="${id}"] .pot-bar`));
  });
  $("pots").addEventListener("click", ev => {
    const card = ev.target.closest(".pot"); if (!card) return;
    if (ev.target.closest(".pot-edit")) { const s2 = card.querySelector(".pot-set"); s2.hidden = !s2.hidden; return; }
    if (ev.target.closest(".pot-set .btn")) {
      const id = card.dataset.id, p = C.pots.find(x => x.id === id), o = st(p);
      const t = Math.round(+card.querySelector(".pt").value), d = card.querySelector(".pd").value, sv = card.querySelector(".ps").value;
      if (t > 0) o.target = t; if (d) o.due = d;
      if (sv !== "") { const n = Math.max(0, Math.round(+sv)); o.log = n ? [{t: Date.now(), amt: n, start: true}] : []; }
      pots[id] = o; save("pots", pots); draw();
    }
  });
  draw();
}

/* ---------- my data: back up and restore ---------- */
{
  const VDB = K.replace(/:$/, "") + "-vision";
  const openDB = () => new Promise(res => { try { const r = indexedDB.open(VDB, 1); r.onupgradeneeded = () => r.result.createObjectStore("photos", {keyPath: "id"}); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (err) { res(null); } });
  const toURL = b => new Promise(res => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = () => res(null); f.readAsDataURL(b); });
  const ago = t => { const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; };
  const showNote = () => {
    let t = 0; try { t = +localStorage.getItem(K + "lastbackup") || 0; } catch (err) {}
    const n = $("bknote"); const due = !t || Date.now() - t > 7 * 864e5;
    n.classList.toggle("due", due);
    n.textContent = !t ? "You haven't saved a backup yet." : due ? "Your last backup was " + ago(t) + ". Time for a fresh one." : "Last backup: " + ago(t) + ".";
  };
  $("bkbtn").addEventListener("click", async () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(K) && k !== K + "lastbackup") data[k.slice(K.length)] = localStorage.getItem(k); }
    const photos = [];
    const d = await openDB();
    if (d) { const all = await new Promise(res => { const rq = d.transaction("photos").objectStore("photos").getAll(); rq.onsuccess = () => res(rq.result || []); rq.onerror = () => res([]); }); for (const p of all) { const u = await toURL(p.blob); if (u) photos.push({id: p.id, url: u}); } }
    const stamp = new Date();
    const body = JSON.stringify({planner: K, title: C.name + "'s 2027", saved: stamp.toISOString(), data, photos});
    const name = C.slug + "-backup-" + stamp.toISOString().slice(0, 10) + ".json";
    let ok = false;
    try {
      if (typeof dlcap !== "undefined" && dlcap) { await dlcap.save({filename: name, data: body}); ok = true; }
      else {
        const file = new File([body], name, {type: "application/json"});
        if (navigator.canShare && navigator.canShare({files: [file]}) && /iPhone|iPad|Android/i.test(navigator.userAgent)) { await navigator.share({files: [file], title: name}); ok = true; }
        else { const url = URL.createObjectURL(file); const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); ok = true; }
      }
    } catch (err) { if (err && err.name === "AbortError") { showNote(); return; } }
    if (ok) { try { localStorage.setItem(K + "lastbackup", String(Date.now())); } catch (err) {} showNote(); $("bknote").textContent = "Backup saved as " + name + ". Keep it somewhere safe, like Files or your email."; }
    else $("bknote").textContent = "Your browser blocked the backup. Try again in Safari or Chrome.";
  });
  $("rsbtn").addEventListener("click", () => $("rsfile").click());
  $("rsfile").addEventListener("change", async () => {
    const f = $("rsfile").files[0]; $("rsfile").value = ""; if (!f) return;
    let b; try { b = JSON.parse(await f.text()); } catch (err) { $("bknote").textContent = "That file isn't a planner backup."; return; }
    if (!b || typeof b.data !== "object" || b.planner !== K) { $("bknote").textContent = "That backup is for a different planner page, so nothing was changed."; return; }
    const when = b.saved ? new Date(b.saved).toLocaleDateString(undefined, {day: "numeric", month: "long", year: "numeric"}) : "an earlier date";
    if (!confirm("Restore the backup from " + when + "? It replaces everything on this page on this phone, including today's ticks.")) return;
    const drop = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(K) && k !== K + "lastbackup") drop.push(k); }
    drop.forEach(k => localStorage.removeItem(k));
    Object.entries(b.data).forEach(([k, v]) => { if (typeof v === "string") localStorage.setItem(K + k, v); });
    const d = await openDB();
    if (d && Array.isArray(b.photos)) {
      const blobs = await Promise.all(b.photos.filter(p => typeof p.url === "string" && p.url.startsWith("data:image/")).map(async p => ({id: p.id, blob: await (await fetch(p.url)).blob()})));
      await new Promise(res => { const t = d.transaction("photos", "readwrite"); const st = t.objectStore("photos"); st.clear(); blobs.forEach(p => st.put(p)); t.oncomplete = res; t.onerror = res; });
    }
    location.reload();
  });
  showNote();
}

/* ---------- tabs ---------- */
{
  const tabs = [...document.querySelectorAll(".tab")];
  const show = (k, focus) => {
    tabs.forEach(t => { const on = t.dataset.tab === k; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; $("p-" + t.dataset.tab).hidden = !on; if (on && focus) t.focus(); });
    try { localStorage.setItem(K + "tab", k); } catch (err) {}
    if (A) A({targets: "#p-" + k + " .sec", opacity: [0, 1], translateY: [8, 0], duration: 260, delay: A.stagger(60), easing: "easeOutCubic"});
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { show(t.dataset.tab); if (matchMedia("(max-width: 959px)").matches) document.querySelector("main").scrollIntoView({block: "start"}); });
    t.addEventListener("keydown", ev => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[ev.key]; if (d) { ev.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); } });
  });
  let last = null; try { last = localStorage.getItem(K + "tab"); } catch (err) {}
  tabs.forEach(t => { t.tabIndex = t.getAttribute("aria-selected") === "true" ? 0 : -1; });
  if (last && $("p-" + last) && last !== "today") show(last);
}

/* ---------- greeting ---------- */
{ const h = new Date().getHours(); $("greet").textContent = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 22 ? "Good evening" : "Good night"; }

/* ---------- vision board: their word, goals and focus areas as polaroids, plus their own photos ---------- */
{
  const art = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="var(--surface)"/><circle cx="50" cy="48" r="30" fill="var(--accent)" opacity=".1"/><g transform="translate(26 24) scale(2)" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICON[n] || ICON.spark}</g></svg>`;
  const CARDS = [["moon", C.word + ", all year"]].concat(C.visionCards || [], (C.goals || []).map(g => [g.icon, g.title || GOALS_DEFAULT_TITLE[g.track] || ""]), (C.focus || []).map(f => [f[1], f[0]]));
  const tilt = i => [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2][i % 8] + "deg";
  let photos = [];
  const db = new Promise(res => { try { const r = indexedDB.open(K.replace(/:$/, "") + "-vision", 1); r.onupgradeneeded = () => r.result.createObjectStore("photos", {keyPath: "id"}); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (err) { res(null); } });
  const tx = async (mode, fn) => { const d = await db; if (!d) return null; return new Promise(res => { const t = d.transaction("photos", mode); const out = fn(t.objectStore("photos")); t.oncomplete = () => res(out && out.result); t.onerror = () => res(null); }); };
  const draw = () => {
    let n = 0, h = "";
    h += (C.photos || []).map(p => `<figure class="pol" style="--r:${tilt(n++)}"><div class="ph2"><img src="${e(p.src)}" alt="${e(p.alt || "")}" loading="lazy"></div><p>${e(p.caption || "")}&nbsp;</p></figure>`).join("");
    h += CARDS.map(c => `<figure class="pol" style="--r:${tilt(n++)}"><div class="ph2">${art(c[0])}</div><p>${e(c[1])}</p></figure>`).join("");
    h += photos.map(ph => `<figure class="pol" style="--r:${tilt(n++)}"><div class="ph2"><img src="${ph.url}" alt="A photo you added"></div><p>&nbsp;</p><button class="rm" data-id="${ph.id}" aria-label="Remove this photo"><i>&times;</i></button></figure>`).join("");
    h += `<button class="pol add" id="vadd"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Add a photo</button>`;
    $("board").innerHTML = h;
  };
  const loadPhotos = async () => {
    const all = await tx("readonly", st => st.getAll()) || [];
    photos.forEach(p => URL.revokeObjectURL(p.url));
    photos = all.sort((a, b) => a.id - b.id).map(p => ({id: p.id, url: URL.createObjectURL(p.blob)}));
    draw();
  };
  const shrink = file => new Promise(res => { const img = new Image(), u = URL.createObjectURL(file); img.onload = () => { const m = 900, sc = Math.min(1, m / Math.max(img.width, img.height)); const c = document.createElement("canvas"); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => res(b), "image/jpeg", .82); }; img.onerror = () => { URL.revokeObjectURL(u); res(null); }; img.src = u; });
  $("board").addEventListener("click", async ev => {
    const rm = ev.target.closest(".rm"); if (rm) { await tx("readwrite", st => st.delete(+rm.dataset.id)); loadPhotos(); return; }
    if (ev.target.closest("#vadd")) $("vpick").click();
  });
  $("vpick").addEventListener("change", async () => { const f = $("vpick").files[0]; $("vpick").value = ""; if (!f) return; const b = await shrink(f); if (b) { await tx("readwrite", st => st.put({id: Date.now(), blob: b})); loadPhotos(); } });
  draw(); loadPhotos();
}

if (A) {
  A.timeline({easing: "easeOutCubic", duration: 380})
    .add({targets: ".name, .peace, .sub", opacity: [0, 1], translateY: [12, 0], delay: A.stagger(90)})
    .add({targets: ".stats", opacity: [0, 1], translateY: [12, 0]}, 240);
}

window.drawTracksRef = drawTracks;
drawHabits(); drawCheck(); drawLG(); drawRead(); drawGoals(); drawRates(); drawCal(); drawWeeks(); drawWeek(); drawTracks(); drawDates();
})();
