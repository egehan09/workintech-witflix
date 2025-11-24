let seriesData = [
  {
    seriesName: "house",
    imgPath: "/images/house-md.jpg",
    userRating: 3,
    imdbRating: 6,
    maturityRating: 13,
    duration: "48 min",
    seriesURL: "https://yabancidizi.so/dizi/house-izle",
    starring: "Hugh Laurie,Robert Sean Leonard,Jennifer Morrison",
    genre: "Drama, comedy",
    description:
      "House M.D. is a medical drama centered on Dr. Gregory House, a brilliant but unconventional diagnostician known for his sharp intellect, biting sarcasm, and disregard for hospital rules. Leading a team of specialists at the fictional Princeton-Plainsboro Teaching Hospital, House tackles complex and mysterious medical cases that other doctors fail to solve.",
  },
  {
    seriesName: "supernatural",
    imgPath: "/images/spn.jpg",
    userRating: 4.3,
    imdbRating: 8,
    maturityRating: 16,
    duration: "1h 3 min",
    seriesURL: "https://www.dizibox.live/diziler/supernatural-izle-2/",
    starring: "Jensen Ackles, Jared Padalecki",
    genre: "Fantastic, drama",
    description:
      "Supernatural is an American dark fantasy drama that follows the epic journey of two brothers, Sam and Dean Winchester, as they travel across the country hunting demons, ghosts, monsters, and other supernatural beings. Armed with their iconic ’67 Chevy Impala, a collection of weapons, and an unbreakable family bond, the brothers uncover hidden secrets about their family’s past and their destiny.",
  },
  {
    seriesName: "fringe",
    imgPath: "/images/main-bg3.jpg",
    userRating: 4.8,
    imdbRating: 9,
    maturityRating: 18,
    duration: "58 min",
    seriesURL: "https://www.dizibox.live/diziler/fringe-izle/",
    starring: "Anna Torv,Joshua Jackson, John Noble",
    genre: "Fantastic, Science-fiction",
    description:
      "At the center of the story is Olivia Dunham, a determined FBI agent who partners with the brilliant but unstable scientist Dr. Walter Bishop and his estranged, quick-witted son Peter Bishop. Together, they uncover a vast conspiracy involving experimental science, secret government projects, and a looming inter-dimensional conflict that threatens the fabric of reality.",
  },
];

let seriesNumber = 0;
function carousel(data) {
  let imdbRatingStarCount = "";
  for (let i = 0; i < data.imdbRating; i++) {
    imdbRatingStarCount += `<i class="fa-sharp fa-solid fa-star"></i>`;
  }

  document.getElementById(
    "idMain"
  ).style.backgroundImage = `url(${data.imgPath})`;
  return `
  <button onClick="carouselBtnClick(seriesData)" id="next">></button>
  <div class="hero-content">
        <h1>${data.seriesName.toUpperCase()}</h1>
        <div class="movie-info">
            <div class="user-ratings">
                <span class="user-rating">${imdbRatingStarCount}</span>
                <span class="imdb-rating">${data.imdbRating} <i>IMDB</i></span>
            
            </div>
            <span class="maturity-rating">${data.maturityRating}+</span>
            <span class="duration">${data.duration}</span>
        </div>
        <p>${data.description}</p>
        <ul class="movie-details">
            <li>Starring:<span> ${data.starring}</span></li>
            <li>Genre:<span> ${data.genre}</span></li>
            <li>Tags:<span> Lorem ipsum</span></li>
        </ul>
        <div class="btn-div"><i class="fa-solid fa-play"></i><a target="_blank" href=${
          data.seriesURL
        }><button  class="btn">Play Now</button></a></div>
    </div>
  `;
}

const carouselBtnClick = (data) => {
  seriesNumber + 1 < data.length
    ? (seriesNumber = seriesNumber + 1)
    : (seriesNumber = 0);
  document.getElementById("idMain").innerHTML = carousel(
    seriesData[seriesNumber]
  );
};

document.getElementById("idMain").innerHTML = carousel(
  seriesData[seriesNumber]
);
