(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const placeholder = (title) => `
    <section class="panel empty-panel">
      <p class="kicker">Next build</p>
      <h1>${title}</h1>
      <p class="lede">This view is being wired in the next step. Today is ready now.</p>
      <a class="btn btn-secondary" href="#/today">Back to Today</a>
    </section>`;

  V.map = () => placeholder('Full Map');
  V.coverage = () => placeholder('Coverage');
  V.patternList = () => placeholder('Pattern Lab');
  V.patternDetail = () => placeholder('Pattern');
})(window);
