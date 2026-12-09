(() => {
  'use strict';

  const worldRevision = window.OutliersWorldRevision;
  if (!worldRevision || typeof worldRevision.mount !== 'function') return;
  const mountRevision = worldRevision.mount.bind(worldRevision);

  // This layer applies only to Specter's private fallback. Do not intercept or edit
  // the separately supplied Muse module when the shell gives it priority.
  worldRevision.mount = (root, options) => {
    if (mountRevision(root, options) === false) return false;

    // Keep the First Day frames, captions and jump target intact. The aside is
    // a separate teaser now covered by Studio rather than part of the sequence.
    root.querySelector('.ow-story__future')?.remove();

    const atlas = root.querySelector('.ow-atlas');
    const atlasHead = atlas?.querySelector('.ow-atlas-head');
    if (atlasHead) {
      const title = atlasHead.querySelector('h1');
      if (title) {
        const heading = title.ownerDocument.createElement('h2');
        heading.textContent = 'Across the ravine';
        title.replaceWith(heading);
      }
      const summary = atlasHead.querySelector('div');
      const jump = summary?.querySelector('[data-story-jump]');
      if (summary && jump) summary.replaceChildren(jump);
    }

    const intro = root.ownerDocument.createElement('section');
    intro.className = 'portfolio-world-intro';
    intro.setAttribute('aria-labelledby', 'portfolio-world-intro-title');
    intro.innerHTML = `<div class="portfolio-world-intro__copy">
      <p class="portfolio-world-intro__label">The world of Outliers</p>
      <h1 id="portfolio-world-intro-title">Extraordinary people<span>Real responsibilities</span></h1>
      <p>Workplace comedy-drama meets action at a private metahuman company, where people with powers work, train, and respond to emergencies.</p>
    </div>
    <figure class="portfolio-world-intro__art">
      <img src="assets/studio-final/institution.webp" alt="Illustrated Outliers workplace concept" decoding="async">
      <figcaption>Outliers campus · AI-assisted concept art</figcaption>
    </figure>`;
    const image = intro.querySelector('img');
    image.addEventListener('error', () => { image.src = 'assets/campus-concept.webp'; }, {once:true});
    root.prepend(intro);
    return true;
  };
})();
