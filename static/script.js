const searchInput   = document.getElementById('movieSearch');
const suggestionsEl = document.getElementById('suggestions');
const loadingEl     = document.getElementById('loading');
const resultsEl     = document.getElementById('results');
const resultsTitle  = document.getElementById('results-title');
const movieGrid     = document.getElementById('movie-grid');

function normalize(value) {
  return value.trim().toLowerCase();
}

function updateSuggestions() {
  const query = normalize(searchInput.value);

  if (!query) {
    suggestionsEl.innerHTML = '';
    suggestionsEl.style.display = 'none';
    return;
  }

  const matches = movieTitles
    .filter(title => normalize(title).includes(query))
    .slice(0, 8);

  if (!matches.length) {
    suggestionsEl.innerHTML = '<li class="suggestion-item empty">No matching movies found</li>';
    suggestionsEl.style.display = 'block';
    return;
  }

  suggestionsEl.innerHTML = matches
    .map(title => `<li class="suggestion-item" onclick="selectSuggestion('${title.replace(/'/g, "\\'")}')">${title}</li>`)
    .join('');
  suggestionsEl.style.display = 'block';
}

function selectSuggestion(title) {
  searchInput.value = title;
  suggestionsEl.innerHTML = '';
  suggestionsEl.style.display = 'none';
  searchInput.focus();
}

searchInput.addEventListener('input', updateSuggestions);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    getRecommendations();
  }
});

document.addEventListener('click', event => {
  if (!event.target.closest('.search-input-group')) {
    suggestionsEl.innerHTML = '';
    suggestionsEl.style.display = 'none';
  }
});

async function getRecommendations() {
  const title = searchInput.value.trim();

  if (!title) {
    alert('Please type a movie title or choose one from suggestions.');
    return;
  }

  if (!movieTitles.some(item => normalize(item) === normalize(title))) {
    alert('Movie not found. Please select a title from the suggestions list.');
    return;
  }

  loadingEl.style.display = 'flex';
  resultsEl.style.display = 'none';

  try {
    const response = await fetch('/recommend', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ title })
    });

    const data = await response.json();
    displayResults(title, data.recommendations);

  } catch (error) {
    alert('Something went wrong while fetching recommendations.');
  } finally {
    loadingEl.style.display = 'none';
  }
}

function displayResults(title, recommendations) {
  const gradientColors = ['📽️','🎞️','🍿','🎬','🎦'];
  resultsTitle.textContent = `Because you picked “${title}”`;
  movieGrid.innerHTML = '';

  if (!recommendations.length) {
    movieGrid.innerHTML = '<p class="empty-state">No recommendations found for that movie.</p>';
  } else {
    recommendations.forEach((movie, index) => {
      movieGrid.innerHTML += `
        <article class="movie-card">
          <div class="movie-poster">${gradientColors[index % gradientColors.length]}</div>
          <div class="movie-details">
            <p class="movie-title">${movie.title}</p>
            <p class="movie-meta">Rating: <span>${movie.rating}/10</span></p>
            <p class="movie-meta">Match: <span>${Math.round(movie.score * 100)}%</span></p>
          </div>
        </article>`;
    });
  }

  resultsEl.style.display = 'block';
}
