// Working video links
const videoLinks = {
  "Short Edit Sample": "https://www.youtube.com/embed/ScMzIvxBSi4",
  "Long Video Edit": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "Gaming Montage": "https://www.youtube.com/embed/kXYi_U_JCYtU",
  "Football Highlight": "https://www.youtube.com/embed/7QUtEmBT_-w",
  "E-commerce Ad": "https://www.youtube.com/embed/9bZkp7q19f0",
  "Documentary Style": "https://www.youtube.com/embed/2vjPBrBU-TM",
  "Color Grading Reel": "https://www.youtube.com/embed/oHg5SJYRHA0",
  "Anime Edit": "https://www.youtube.com/embed/3JZ_D3ELwOQ",
};


const buttons = document.querySelectorAll(".filter-buttons button");
const cards = document.querySelectorAll(".video-card");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;

    cards.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});


const lightbox = document.getElementById("lightbox");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxTitle = document.getElementById("lightboxTitle");
const closeBtn = document.getElementById("closeLightbox");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").innerText;
    lightboxTitle.innerText = title;
    lightboxVideo.src = videoLinks[title]; 
    lightbox.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.classList.add("hidden");
  lightboxVideo.src = ""; 
});
