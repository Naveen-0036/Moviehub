const movies=[

{
title:"Dark Knight",
genre:"Action",
release:"2019",
rating:"8.4",
poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
description:"The Avengers assemble once more to reverse Thanos actions and restore balance."
},

{
title:"Joker",
genre:"Drama",
release:"2019",
rating:"8.5",
poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
description:"A struggling comedian descends into madness and becomes the Joker."
},

{
title:"Interstellar",
genre:"Drama",
release:"2014",
rating:"8.6",
poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
description:"Explorers travel through a wormhole to save humanity."
},

{
title:"Thor Ragnarok",
genre:"Comedy",
release:"2017",
rating:"7.9",
poster:"https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg",
description:"Thor must save Asgard from destruction."
},

{
title:"Guardians of the Galaxy",
genre:"Comedy",
release:"2014",
rating:"8.0",
poster:"https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
description:"A group of space criminals save the universe."
},

{
title:"Doctor Strange",
genre:"Action",
release:"2016",
rating:"7.5",
poster:"https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
description:"A surgeon learns mystic arts."
},
{
title:"Mr. Bean's Holiday",
genre:"Comedy",
release:"2007",
rating:"6.4",
poster:"https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
description:"Mr. Bean travels to France for a chaotic vacation filled with funny mishaps."
},

{
title:"The Hangover",
genre:"Comedy",
release:"2009",
rating:"7.7",
poster:"https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
description:"Three friends retrace their wild Las Vegas night to find their missing groom."
},

{
title:"Home Alone",
genre:"Comedy",
release:"1990",
rating:"7.7",
poster:"https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg",
description:"A young boy defends his home from burglars after his family accidentally leaves him behind."
},


{
title:"Deadpool",
genre:"Comedy",
release:"2016",
rating:"8.0",
poster:"https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
description:"A wisecracking mercenary with accelerated healing powers."
}

]


function displayMovies(list){

const container=document.getElementById("movies")

container.innerHTML=""

list.forEach(movie=>{

const card=document.createElement("div")

card.classList.add("movie-card")

card.innerHTML=`

<img src="${movie.poster}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>Genre: ${movie.genre}</p>

<p>Release: ${movie.release}</p>

<p>⭐ ${movie.rating}</p>

<button onclick="showDetails('${movie.title}')">
View Details
</button>

</div>

`

container.appendChild(card)

})

}

displayMovies(movies)



function filterMovies(category){

if(category==="All"){
displayMovies(movies)
return
}

const filtered=movies.filter(m=>m.genre===category)

displayMovies(filtered)

}



function postReview(){

const text=document.getElementById("reviewInput").value

if(text==="") return

const review=document.createElement("div")

review.classList.add("review")

review.innerText=text

document.getElementById("reviews").appendChild(review)

document.getElementById("reviewInput").value=""

}



function showDetails(title){

const movie=movies.find(m=>m.title===title)

document.getElementById("modalTitle").innerText=movie.title

document.getElementById("modalPoster").src=movie.poster

document.getElementById("modalDescription").innerText=movie.description

document.getElementById("modalRating").innerText="Rating: "+movie.rating

document.getElementById("modalRelease").innerText="Release: "+movie.release

document.getElementById("movieModal").style.display="flex"

}



function closeModal(){

document.getElementById("movieModal").style.display="none"

}