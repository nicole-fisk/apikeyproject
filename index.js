function displayMovies (movies) {
  const movieResults = movies.map((movie) => {
    const poster = movie.Poster !== 'N/A' ? movie.Poster ; '';

    return '
    <div class="movie-card">
    ${poster ?' <img class="movie-card__img" src="${poster}" alt="${movie.Title}"> : '<div class="movie-card__poster-"
      <h2 class="movie-card__title">${movie.Title}</h2>
      <p class="movie-card__year">${movie.Year}</p>
      ';
  }).join('');}

const UserListEl = document.querySelector('.user-list');

async function main() {
    const users = await fetch("https://www.omdbapi.com/?apikey=906ef40c&s=marvel");
    const usersData = await users.json();
    console.log(usersData);
    userListEl.innerHTML = usersData.map((user) => userHTML(user)).join("");
    
    main();

    function userHTML(user) {
      return
        // insert html here //
      // $(elementName within the html)//
      // for website https://$(websit element name)//
    }
  }
  