function displayMovies(movies) {
    if (movies.length === 0) {
    document.querySelector("#moviesGrid").textContent = "No movies found";
    return;
  }
  const movieResults = movies.map((movie) => {
    return `
      <div class="movie-card">
        <img class="movie-card__img" src="${movie.Poster === 'N/A' ? 'assets/bg-movie-blur.png' : movie.Poster}" onerror="this.onerror=null; this.src='./assets/bg-movie-blur.png';">
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>
    `;
  }).join("");

  document.querySelector("#moviesGrid").innerHTML = movieResults;
}

async function main(search = "marvel") {
  document.querySelector("#moviesGrid").innerHTML = "Loading...";
  try{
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
    } else if (event.target.value === "z-a") {
      displayMovies([...movies].sort((a, b) => b.Title.localeCompare(a.Title)));
    } else if (event.target.value === "newest") {
      displayMovies(
        [...movies].sort((a, b) => parseInt(b.Year) - parseInt(a.Year)),
      );
    } else if (event.target.value === "oldest") {
      displayMovies(
        [...movies].sort((a, b) => parseInt(a.Year) - parseInt(b.Year)),
      );
} else if (event.target.value === "after-2010") {
  const filteredMovies = movies.filter(movie => parseInt(movie.Year) > 2010);
  displayMovies(filteredMovies);
} else {
  displayMovies(movies);
}
  };
  document.querySelector("#resultsInfo").textContent = `Showing: ${search}`;
} catch (error) {
  console.error("Error fetching movies:", error);
}
}

main();
 
document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const search = document.querySelector("#searchInput").value;

  main(search);
});
