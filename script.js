const searchBtn = document.getElementById('search-btn');
const input = document.getElementById('search-input');
const movieContainer = document.getElementById('movie-container');

const API_KEY = '755b174d'; // Replace this with your OMDb API key

// Event listener for search button
searchBtn.addEventListener('click', () => {
  const searchTerm = input.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

// Fetch movies from OMDb API based on search query
async function fetchMovies(query) {
  movieContainer.innerHTML = "<p>Searching...</p>";

  try {
    const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
      displayMovies(data.Search);
    } else {
      movieContainer.innerHTML = `<p>No results found for "<strong>${query}</strong>".</p>`;
    }
  } catch (error) {
    movieContainer.innerHTML = `<p>Error fetching data. Please try again later.</p>`;
    console.error("Fetch error:", error);
  }
}

// Display movie cards in the container
function displayMovies(movies) {
  movieContainer.innerHTML = movies.map(movie => `
    <div class="movie-card" onclick="getMovieDetails('${movie.imdbID}')">
      <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${movie.Title} Poster" />
      <div class="movie-title">${movie.Title}</div>
      <div class="movie-year">${movie.Year}</div>
    </div>
  `).join('');
}

// Fetch and display details of selected movie
async function getMovieDetails(id) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
    const data = await res.json();

    movieContainer.innerHTML = `
      <div class="movie-detail">
        <img src="${data.Poster !== "N/A" ? data.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${data.Title} Poster" />
        <div class="info">
          <h2>${data.Title} (${data.Year})</h2>
          <p><strong>Genre:</strong> ${data.Genre}</p>
          <p><strong>Plot:</strong> ${data.Plot}</p>
          <p><strong>Rating:</strong> ${data.imdbRating} ⭐</p>
          <button onclick="window.location.reload()">🔙 Back to Results</button>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Detail fetch error:", error);
    movieContainer.innerHTML = `<p>Unable to load movie details.</p>`;
  }
}

