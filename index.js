function displayMovies(movies) {
  const movieResults = movies.map((movie) => {
    return `
      <div class="movie-card">
        <img class="movie-card__img" src="${movie.Poster}">
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>
    `;
  }).join("");

  document.querySelector("#moviesGrid").innerHTML = movieResults;
}

async function main(search = "marvel") {
  const response = await fetch(`https://www.omdbapi.com/?apikey=906ef40c&s=${encodeURIComponent(search)}`);
  const data = await response.json();
  console.log(data);
  const movies = data.Search || [];
  displayMovies(movies);
  document.querySelector("#sortSelect").onchange = (event) => {
    if (event.target.value === "a-z") {
      const sortedMovies = [...movies].sort((a, b) =>
        a.Title.localeCompare(b.Title),
      );
      displayMovies(sortedMovies);
    } else {
      displayMovies(movies);
    }
  };
  document.querySelector("#resultsInfo").textContent = `Showing: ${search}`;
}

main();
 
document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const search = document.querySelector("#searchInput").value;

  main(search);
});