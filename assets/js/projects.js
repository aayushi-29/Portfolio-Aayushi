// Pulls the latest repos live from the GitHub REST API (public, no auth needed)
// so the Projects page always reflects what's actually on github.com/aayushi-29.
(function () {
  var grid = document.getElementById('ghProjectsGrid');
  if (!grid) return;

  var LANG_COLORS = {
    'Python': '#3572A5',
    'TypeScript': '#3178c6',
    'JavaScript': '#f1e05a',
    'HTML': '#e34c26',
    'CSS': '#563d7c',
    'Jupyter Notebook': '#DA5B0B',
    'Java': '#b07219',
    'C++': '#f34b7d',
    'Shell': '#89e051'
  };

  function viewIcon() {
    return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';
  }
  function starIcon() {
    return '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01z"/></svg>';
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function renderRepos(repos) {
    grid.innerHTML = '';
    repos.forEach(function (repo) {
      var color = LANG_COLORS[repo.language] || '#8b8f99';
      var card = document.createElement('a');
      card.className = 'project-card glass reveal in';
      card.href = repo.html_url;
      card.target = '_blank';
      card.rel = 'noopener';

      var descHtml = repo.description
        ? '<p class="project-desc" style="font-size:13px;">' + escapeHtml(repo.description) + '</p>'
        : '<p class="project-desc" style="font-size:13px;color:var(--text-2);">No description provided.</p>';

      card.innerHTML =
        '<div class="project-top">' +
          '<h3>' + escapeHtml(repo.name) + '</h3>' +
          '<span class="project-badge">' + starIcon() + ' ' + repo.stargazers_count + '</span>' +
        '</div>' +
        descHtml +
        '<div class="project-lang"><span class="dot2" style="background:' + color + ';"></span>' + escapeHtml(repo.language || 'Code') + '</div>' +
        '<div class="project-foot">' +
          '<span class="project-updated">Updated ' + formatDate(repo.pushed_at) + '</span>' +
          '<span class="project-view">View repo ' + viewIcon() + '</span>' +
        '</div>';

      grid.appendChild(card);
    });

    // Fade the freshly-added cards in, then re-bind the tilt effect
    requestAnimationFrame(function () {
      grid.querySelectorAll('.project-card').forEach(function (c) { c.classList.add('in'); });
      if (window.initTilt) window.initTilt('.project-card');
    });
  }

  function renderError() {
    grid.innerHTML =
      '<p style="grid-column:1/-1;color:var(--text-2);font-size:14px;text-align:center;padding:20px 0;">' +
      'Couldn\'t load live data from GitHub right now — ' +
      '<a href="https://github.com/aayushi-29?tab=repositories" target="_blank" rel="noopener" style="color:var(--accent);">browse the repositories directly</a>.' +
      '</p>';
  }

  fetch('https://api.github.com/users/aayushi-29/repos?sort=pushed&direction=desc&per_page=6')
    .then(function (res) {
      if (!res.ok) throw new Error('GitHub API error ' + res.status);
      return res.json();
    })
    .then(function (repos) {
      if (!Array.isArray(repos) || repos.length === 0) throw new Error('empty');
      renderRepos(repos);
    })
    .catch(renderError);
})();
