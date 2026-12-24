/* ---------- theme: runs immediately, before first paint ---------- */
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)').matches;
root.dataset.bsTheme = localStorage.getItem('theme') ?? (systemDark ? 'dark' : 'light');

/* ---------- journal structure: the only part you edit as you go ---------- */
const SEASONS = [
  { id: 'spring', name: 'Spring', written: 5 },   // bump this when you add a week
  { id: 'summer', name: 'Summer', written: 0 },
  { id: 'autumn', name: 'Autumn', written: 0 },
  { id: 'winter', name: 'Winter', written: 0 },
];
const WEEKS_PER_SEASON = 13;

const pad = n => String(n).padStart(2, '0');
const pageFor = (s, w) => `${s.id}-${pad(w)}.html`;       // spring-01.html
const label = w => `${w.season.name}, Week ${w.week}`;
const allWeeks = SEASONS.flatMap(season =>
  Array.from({ length: WEEKS_PER_SEASON }, (_, i) => ({ season, week: i + 1 })));
const isWritten = w => w.week <= w.season.written;

/* ---------- builders: each does nothing if its page element is missing ---------- */
function buildRibbons() {
  const nav = document.querySelector('.ribbons');
  if (!nav) return;
  nav.classList.add('d-none', 'd-lg-flex');
  const current = root.dataset.season;
  nav.innerHTML = SEASONS.map(s => {
    const href = s.written ? pageFor(s, 1) : `index.html#${s.id}`;
    const here = s.id === current ? ' aria-current="page"' : '';
    return `<a class="ribbon" data-season="${s.id}" href="${href}"${here}>${s.name}</a>`;
  }).join('');
}

function buildPager() {
  const el = document.querySelector('.journal-pager');
  const season = SEASONS.find(s => s.id === root.dataset.season);
  const week = Number(root.dataset.week);
  if (!el || !season || !week) return;

  const i = allWeeks.findIndex(w => w.season === season && w.week === week);
  const arrow = (target, dir) => {
    if (!target) return '<span></span>';
    const text = dir === 'prev' ? `← ${label(target)}` : `${label(target)} →`;
    return isWritten(target)
      ? `<a href="${pageFor(target.season, target.week)}" rel="${dir}">${text}</a>`
      : `<span class="pager-off">${text}</span>`;
  };
  el.innerHTML = `${arrow(allWeeks[i - 1], 'prev')}
                  <a href="index.html">Index</a>
                  ${arrow(allWeeks[i + 1], 'next')}`;
}

function buildIndex() {
  const el = document.querySelector('#journal-index');
  if (!el) return;
  el.innerHTML = SEASONS.map(s => `
    <section id="${s.id}" data-season="${s.id}" class="index-season mb-4">
      <h2>${s.name}</h2>
      <ol class="index-weeks d-flex flex-wrap gap-2 list-unstyled">
        ${Array.from({ length: WEEKS_PER_SEASON }, (_, i) => i + 1).map(w =>
          w <= s.written
            ? `<li><a href="${pageFor(s, w)}">${w}</a></li>`
            : `<li><span class="pager-off">${w}</span></li>`).join('')}
      </ol>
    </section>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('#theme-toggle')?.addEventListener('click', () => {
    const next = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    root.dataset.bsTheme = next;
    localStorage.setItem('theme', next);
  });
  buildRibbons();
  buildPager();
  buildIndex();
});
