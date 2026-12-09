(() => {
  'use strict';
  // Frame staging is editorial concept art, not an expansion of the Issue 1 story.
  const art = {
    lobby: '<path d="M8 144V46l72-19 0 117m0-99 139 13v86M17 55l52-13v74H17zm77 9 110 8v50H94zm21 1v56m43-53v53m24-51v51M0 144h240" />',
    office: '<path d="M6 142V34h185v108M36 44h129v67H36zm27 0v67m79-67v67M0 142h240M44 142l12-34 114 4 25 30zM92 116l26 1 18 10-33-1z" />',
    orientation: '<path d="M0 144l53-46V43l68-19 68 19v55l51 46M53 98h136m-68-74v120M25 144l50-39m140 39-50-39m-64-5V55l-29 6v39zm38 0V55l29 6v39z" />',
    training: '<path d="M20 141V62l31-41h138l31 41v79M34 141V68l27-36h118l27 36v73M60 140V64h120v76M82 140V73h76v67m-99-18h120M0 141h240m-217-38h24m146 0h24" />'
  };
  const beats = [
    {key:'lobby', step:'01', title:'Kika applies', scene:'The campus', cast:['kika'], copy:'Kika arrives at OUTLIERS for a job interview. On the other side of the glass is a workplace built around people with powers.'},
    {key:'office', step:'02', title:'From applicant to employee', scene:'Hiring and intake', cast:['kika'], copy:'Kika sits down as an applicant. By the time the interview is over, she’s an employee.'},
    {key:'orientation', step:'03', title:'Orientation with Rig', scene:'Onboarding', cast:['kika','rig'], copy:'At orientation, Kika meets Rig. They start as peers, even if their work will take them in different directions.'},
    {key:'training', step:'04', title:'An introduction to training', scene:'Simulation and qualification', cast:['protocol-support','kika'], copy:'Protocol, in the Support Frame, is one of Kika’s new colleagues. Her first day gives her a glimpse of what lies ahead: simulation and, later, qualification.'}
  ];
  const imageAlt = {
    lobby:'Kika arrives for the OUTLIERS hiring process.',
    office:'Kika attends the OUTLIERS interview and hiring session.',
    orientation:'Kika and Rig share their orientation at OUTLIERS.',
    training:'Protocol Support meets Kika during onboarding and training.'
  };
  // Stage existing reference artwork under the primary illustrations. A missing local
  // image must not interrupt the visual sequence or leave a broken image placeholder.
  if (typeof document!=='undefined') document.addEventListener('error', event=>{
    if(event.target?.classList?.contains('ow-story__scene')) event.target.hidden=true;
  },true);
  const figure = b => `<figure class="ow-story__art ow-story__art--${b.key}">
    <svg aria-hidden="true" viewBox="0 0 240 148" preserveAspectRatio="xMidYMid slice"><g>${art[b.key]}</g></svg>
    <div class="ow-story__cast">${b.cast.map(c=>`<img src="assets/${c}.webp" alt="" decoding="async">`).join('')}</div>
    <img class="ow-story__scene" src="assets/first-day/${b.key}.webp" alt="${imageAlt[b.key]}" decoding="async">
    <span class="ow-story__stamp" aria-hidden="true">${b.step} / ${b.scene}</span>
  </figure>`;
  window.OutliersStory = () => `<section class="ow-story" id="first-day" aria-labelledby="ow-story-title">
    <header class="ow-story__intro"><div><p class="ow-story__overline">The story / Season 1 · Issue 1</p><h2 id="ow-story-title">First Day</h2></div>
    <p>Start with Kika’s first day at OUTLIERS. An illustrated preview based on the working issue brief.</p></header>
    <ol class="ow-story__sequence">${beats.map((b,i)=>`<li class="ow-story__beat">
      <article>${figure(b)}<div class="ow-story__caption"><span class="ow-story__index" aria-hidden="true">${b.step}</span><div><h3>${b.title}</h3><p>${b.copy}</p></div></div></article>
      ${i<beats.length-1?'<span class="ow-story__lead" aria-hidden="true"></span>':''}
    </li>`).join('')}</ol>
    <p class="ow-story__credit">AI-assisted story concept illustrations based on existing character references and the working issue brief. The staging doesn’t establish new canon.</p>
    <aside class="ow-story__future" aria-labelledby="ow-story-future"><header><p class="ow-story__overline">Unrevealed story concepts</p><h3 id="ow-story-future">Beyond First Day</h3><p>Future possibilities. No outcomes or chronology confirmed.</p></header>
    <ul><li><span aria-hidden="true"></span>United Villains</li><li><span aria-hidden="true"></span>Robot Takeover</li></ul></aside>
  </section>`;
})();
