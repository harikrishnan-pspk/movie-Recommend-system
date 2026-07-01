const movies = [
{
name:"Interstellar",
genre:"Sci-Fi",
year:2014,
rating:"8.7",
image:"https://m.media-amazon.com/images/I/71n58D6AR8L._AC_UF1000,1000_QL80_.jpg"
},
{
name:"Inception",
genre:"Sci-Fi",
year:2010,
rating:"8.8",
image:"https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg"
},
{
name:"Avengers: Endgame",
genre:"Action",
year:2019,
rating:"8.4",
image:"https://m.media-amazon.com/images/I/81ExhpBEbHL.jpg"
},
{
name:"John Wick",
genre:"Action",
year:2014,
rating:"7.4",
image:"https://m.media-amazon.com/images/I/81zN7udGRUL.jpg"
},
{
name:"The Dark Knight",
genre:"Action",
year:2008,
rating:"9.0",
image:"https://m.media-amazon.com/images/I/71pox6xW2PL.jpg"
},
{
name:"3 Idiots",
genre:"Comedy",
year:2009,
rating:"8.4",
image:"https://m.media-amazon.com/images/I/81vpsIs58WL.jpg"
},
{
name:"The Hangover",
genre:"Comedy",
year:2009,
rating:"7.7",
image:"https://m.media-amazon.com/images/I/81lQJbVf5KL.jpg"
},
{
name:"Forrest Gump",
genre:"Drama",
year:1994,
rating:"8.8",
image:"https://m.media-amazon.com/images/I/61+L4ZksQEL.jpg"
},
{
name:"The Pursuit of Happyness",
genre:"Drama",
year:2006,
rating:"8.0",
image:"https://m.media-amazon.com/images/I/81P0gJ6Q7KL.jpg"
},
{
name:"The Conjuring",
genre:"Horror",
year:2013,
rating:"7.5",
image:"https://m.media-amazon.com/images/I/81gS4hG2QTL.jpg"
},
{
name:"Annabelle",
genre:"Horror",
year:2014,
rating:"5.9",
image:"https://m.media-amazon.com/images/I/71hV5M9NQ-L.jpg"
},
{
name:"Titanic",
genre:"Romance",
year:1997,
rating:"7.9",
image:"https://m.media-amazon.com/images/I/71lV6D8A1AL.jpg"
}
];

const movieContainer = document.getElementById("movieContainer");

function displayMovies(movieList){

movieContainer.innerHTML="";

if(movieList.length===0){
movieContainer.innerHTML="<h2 class='no-result'>No Movies Found</h2>";
return;
}

movieList.forEach(movie=>{

movieContainer.innerHTML+=`

<div class="movie-card">

<img src="${movie.image}" alt="${movie.name}">

<div class="movie-details">

<h2>${movie.name}</h2>

<p class="genre">🎭 ${movie.genre}</p>

<p class="year">📅 ${movie.year}</p>

<p class="rating">⭐ IMDb ${movie.rating}</p>

<button onclick="recommendMovie('${movie.name}')">
Recommend
</button>

</div>

</div>

`;

});

}

displayMovies(movies);

function searchMovie(){

const value=document.getElementById("searchBox").value.toLowerCase();

const filtered=movies.filter(movie=>

movie.name.toLowerCase().includes(value)

);

displayMovies(filtered);

}

function filterMovies(){

const genre=document.getElementById("genreFilter").value;

if(genre==="All"){

displayMovies(movies);

return;

}

const filtered=movies.filter(movie=>movie.genre===genre);

displayMovies(filtered);

}

function recommendMovie(movie){

alert("🎬 We recommend you to watch\n\n"+movie+"\n\nEnjoy your movie!");

}