var input = document.getElementById("input");
var select = document.getElementById("selection");
var sbtn = document.getElementById("sbtn");
var cbtn = document.getElementById("cbtn");
var show = document.getElementById("show");

const API_KEY = "fe6d9975";


sbtn.addEventListener("click", async () => {
  const text = input.value.trim();
  let category = select.value;
  const lan=document.getElementById("selection1")
lanvalue=lan.value;

  if (text === "") {
    alert("Please search any movie!");
    return;
  }

  show.innerHTML = "<p style='color:white;'>Loading...</p>";

  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=156b0a376d99c64d25571051c90efef1&query=${encodeURIComponent(
      text
    )}&region=IN&include_adult=false&language=en-IN`
  );
  const data = await res.json();
  console.log(data.results);

  let movies = [];

const languageMap = {
  en: "English",
  ta: "Tamil",
  hi: "Hindi",
  te: "Telugu",
  ml: "Malayalam",
  kn: "Kannada",
  mr: "Marathi",
  bn: "Bengali",
  pa: "Punjabi",
  gu: "Gujarati",
  or: "Odia",
  ur: "Urdu",
  zh: "Chinese",
  cn: "Chinese",
  ja: "Japanese",
  ko: "Korean",
  fr: "French",
  es: "Spanish",
  ru: "Russian",
  de: "German",
  hr: "Croatian",
  sr: "Serbian",
  fi: "Finnish"
};


  if (data.results && data.results.length > 0) {
    movies = data.results.map((m) => ({
      Title: m.title,
      Year: m.release_date ? m.release_date.slice(0, 4) : "N/A",
      Genre: "TMDB Rating: " + (m.vote_average || "N/A"),
      Poster: m.poster_path
        ? "https://image.tmdb.org/t/p/w500" + m.poster_path
        : "https://via.placeholder.com/150",
      imdbID: m.id, 
      Language: languageMap[m.original_language] || m.original_language.toUpperCase(),

    }));
  } else {
    show.innerHTML = `<p style="color:white;">❌ No Indian movies found!</p>`;
    return;
  }

   if (lanvalue !== "All Languages") {
    movies = movies.filter((m) =>
      m.Language.toLowerCase().includes(lanvalue.toLowerCase())
    );
  }

  if (category !== "All Movies") {
    movies = movies.filter(
      (p) =>
        p.Genre &&
        p.Genre.toLowerCase().includes(category.toLowerCase())
    );
  }

  if (movies.length === 0) {
    show.innerHTML = `<p style="color:white;">No movies found for that category 😢</p>`;
  } else {
    show.innerHTML = "";
    display(movies);
  }

  localStorage.setItem("movies", JSON.stringify(movies));
});


cbtn.addEventListener("click", () => {
  input.value = "";
  show.innerHTML = "";
});

function display(movies) {
  show.innerHTML = ""; 

  movies.forEach((m, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    

    const imgDiv = document.createElement("div");
    imgDiv.classList.add("card__image");
    imgDiv.style.backgroundImage = `url(${m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/150"})`;
    imgDiv.style.backgroundSize = "cover";
    imgDiv.style.backgroundPosition = "center";

    const content = document.createElement("div");
    content.classList.add("card__content");

    const title = document.createElement("span");
    title.classList.add("title");
    title.innerHTML = `<h2>${m.Title}</h2>`;

    const year = document.createElement("p");
    year.textContent = `Year: ${m.Year}`;

    const type = document.createElement("p");
    type.innerHTML = `<h3>${m.Language}</h3>
      <button class="favbtn">Add to Fav</button>`;
    type.style.color = "#d6ba55";
    type.style.display = "flex";
    type.style.alignItems = "center";
    type.style.justifyContent = "space-between";

    content.appendChild(title);
    content.appendChild(year);
    content.appendChild(type);

    card.appendChild(imgDiv);
    card.appendChild(content);
    show.appendChild(card);


  });

  const favbtn = document.querySelectorAll(".favbtn");
  favbtn.forEach((p, index) => {
    p.addEventListener("click", () => {
      const favmovies = JSON.parse(localStorage.getItem("favmovies")) || [];
      const movies = JSON.parse(localStorage.getItem("movies"));
      const selected = movies[index];
      favmovies.push(selected)
      localStorage.setItem("favmovies", JSON.stringify(favmovies))

    });
  });
}

show.style.display = "flex";
show.style.flexWrap = "wrap";
show.style.justifyContent = "center";
show.style.gap = "25px";
show.style.padding = "20px";

const icon = document.getElementById("icon");
icon.style.fontSize = "80px";
icon.style.color = "yellow";

let a=1;
var innerfolder = document.getElementById("innerfolder");

icon.addEventListener("click", () => {

  show.innerHTML=""
  if(a===1){
  const favmovies = JSON.parse(localStorage.getItem("favmovies")) || [];

  if (favmovies.length === 0) {
    innerfolder.innerHTML = `<p style="color:white;">No Favorite Movies Found 😢</p>`;
  } else {
    favmovies.forEach((m) => {
      const card = document.createElement("div");
      card.classList.add("card");
    

      const imgDiv = document.createElement("div");
      imgDiv.classList.add("card__image");
      imgDiv.style.backgroundImage = `url(${m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/150"})`;
      imgDiv.style.backgroundSize = "cover";
      imgDiv.style.backgroundPosition = "center";

      const content = document.createElement("div");
      content.classList.add("card__content");

      const title = document.createElement("span");
      title.classList.add("title");
      title.innerHTML = `<h2>${m.Title}</h2>`;

      const year = document.createElement("p");
      year.textContent = `Year: ${m.Year}`;

      const type = document.createElement("p");
      type.innerHTML = `<h4>${m.Language}</h4>
      <button class="rembtn">Remove Fav </button>`;
      type.style.color = "#d6ba55";
      type.style.display = "flex";
      type.style.alignItems = "center";
      type.style.justifyContent = "space-between";
      content.appendChild(title);
      content.appendChild(year);
      content.appendChild(type);
      card.appendChild(imgDiv);
      card.appendChild(content);
      show.appendChild(card);
    })
     a=2;
  }
  }
  else{
    return;
  }
  var rembtn = document.querySelectorAll(".rembtn");  
  rembtn.forEach((p,index) => {
    p.addEventListener("click",(e)=>{
          e.preventDefault();
           let favmovies = JSON.parse(localStorage.getItem("favmovies")) || [];
           const selected=favmovies[index]
           console.log(selected)
           favmovies=favmovies.filter((p)=>p.imdbID!==selected.imdbID)
           localStorage.setItem("favmovies",JSON.stringify(favmovies))
           console.log(favmovies)

           p.closest(".card").remove();
    })
  })
});

var cardcontainer=document.getElementById("card-containers")
cardcontainer.style.display="flex"
cardcontainer.style.alignContent="center"
cardcontainer.style.justifyContent="space-evenly"
cardcontainer.style.margin="10px"
cardcontainer.style.flexWrap="wrap"

 

const card1=document.getElementById("card1")
card1.innerHTML=`
    <div class="top">
    <h2>Kantara Chapter 1</h2>
    <h3>Year : 2025</h3>
    <h4>Languages:Tamil,Hindi,Telugu</h4>
    <img src="https://knowlepedia.org/images/thumb/6/63/Kantara_2_poster.jpg/250px-Kantara_2_poster.jpg">
    </div>
`
const card2=document.getElementById("card2")
card2.innerHTML=`
    <div class="top">
    <h2>Dude</h2>
    <h3>Year : 2025</h3>
    <h4>Languages:Tamil,Hindi,Telugu</h4>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv5w1CdhE93u2Ikc21-5eAMAyR7fWcjfmzge0qv8PISD5f8NcggW8t4ma28_uKV79J6pA&usqp=CAU">
    </div>
`
const card3=document.getElementById("card3")
card3.innerHTML=`
    <div class="top">
    <h2>Conjuring The Last Rise</h2>
    <h3>Year : 2025</h3>
    <h4>Languages:Tamil,Hindi,Telugu</h4>
    <img src="https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_FMjpg_UX1000_.jpg">
    </div>
`
card1.style.justifyContent="space-evenly"
img=document.querySelectorAll("img")
img.forEach((p)=>{
p.style.height="300px"
p.style.width="90%"
p.style.margin="10px"
p.style.borderRadius="10px"
p.style.boxShadow = "0px 0px 20px blue";

p.addEventListener("mouseover",()=>{
  p.style.transition="0.6s"
  p.style.transform="scale(1.1)"
  p.style.transform="translateX(10px)"
    p.style.filter = "brightness(1.2)";
})

p.addEventListener("mouseout", () => {
  p.style.transform = "scale(1)";
    p.style.filter = "brightness(1.0)";
});
})


h2=document.querySelectorAll("h2")
h2.forEach((p)=>{
p.style.margin="5px"
p.style.color="blue"
})

// 🎞 Hover blur effect between cards
const cards = document.querySelectorAll("#card1, #card2, #card3");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    cards.forEach((other) => {
      if (other !== card) {
        other.style.filter = "blur(2px)";
        other.style.transition = "0.3s";
        
      }
    });
  });

  card.addEventListener("mouseleave", () => {
    cards.forEach((other) => {
      other.style.filter = "blur(0)";
    });
  });
});

var fr=document.querySelector(".fr")

fr.style.display="flex"
fr.style.alignItems="center"
fr.style.justifyContent="space-evenly"

var overall=document.querySelector(".overall")
overall.style.display="flex"
overall.style.alignContent="center"
overall.style.justifyContent="space-evenly"
overall.style.width="75%"
overall.style.marginTop="20px"
overall.style.padding="20px"


var movie=document.querySelector(".movie");
movie.style.textAlign="center"
movie.style.color="white"
movie.style.letterSpacing="2px"

var container=document.querySelector(".container");
container.style.width="98%"
container.style.height="auto"
container.style.margin="5px"
container.style.border="8px solid blue"
container.style.padding="6px"
container.style.background="black"
container.style.backgroundSize="50px 50px"

var selection=document.getElementById("selection")
selection.style.padding="8px"
selection.style.transition="0.5s"
selection.style.width="18%"
selection.style.height="48px"

var selection1=document.getElementById("selection1")
selection1.style.padding="8px"
selection1.style.transition="0.5s"
selection1.style.width="15%"
selection1.style.height="48px"

var txt=document.querySelector(".txt")
txt.style.color="white"
txt.style.textAlign="center"
txt.style.fontSize="28px"
txt.style.letterSpacing="2px"

var selectopt = document.querySelectorAll("select option");
selectopt.forEach((opt) => {
  opt.style.color = "blue";
  opt.style.border = "2px solid red";
});
