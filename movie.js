// ================= movie.js =================
const API_KEY = "31ec6588";

async function searchMovie(){
  const q = searchInput.value.trim();
  if(!q) return;
  movies.innerHTML = "Loading...";
  const res = await fetch(`https://www.omdbapi.com/?s=${q}&apikey=${API_KEY}`);
  const data = await res.json();
  movies.innerHTML = "";
  if(data.Response === "True"){
    data.Search.forEach(m=>{
      movies.innerHTML += `
        <div class="card" onclick="playTrailer('${m.Title}')">
          <img src="${m.Poster!=='N/A'?m.Poster:'https://via.placeholder.com/300'}">
          <h4>${m.Title}</h4>
          <p>${m.Year}</p>
        </div>`;
    });
  } else movies.innerHTML = "No movie found";
}

function playTrailer(title){
  const q = encodeURIComponent(title + " official trailer");
  trailerFrame.src = `https://www.youtube.com/embed?listType=search&list=${q}`;
  trailerModal.style.display = "block";
}
function closeTrailer(){
  trailerFrame.src = "";
  trailerModal.style.display = "none";
}
