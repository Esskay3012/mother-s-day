const messageBtn = document.getElementById("messageBtn");
const bgMusic = document.getElementById("bgMusic");
const messageCard = document.querySelector(".message-card");

/* =========================
   BUTTON CLICK
========================= */

messageBtn.addEventListener("click", () => {

  /* unmute music */
  bgMusic.muted = false;
  bgMusic.play();
  
  /* show message text */
  const messageSection = document.querySelector(".message-section");
  messageSection.style.display ="flex";
  
  /* smooth scroll */
  document.querySelector(".message-section").scrollIntoView({
    behavior: "smooth"
  });

  /* card animation */
  messageCard.style.transform = "scale(1.02)";

  setTimeout(() => {
    messageCard.style.transform = "scale(1)";
  }, 300);

});


/* =========================
   FLOATING HEARTS
========================= */

function createHeart(){

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤️";

  document.body.appendChild(heart);

  /* random horizontal position */
  heart.style.left = Math.random() * 100 + "vw";

  /* smaller heart sizes */
  const size = Math.random() * 12 + 10;

  heart.style.fontSize = size + "px";

  /* random opacity */
  heart.style.opacity = Math.random() * 0.5 + 0.2;

  /* random animation duration */
  const duration = Math.random() * 3 + 4;

  heart.style.animationDuration = duration + "s";

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);

}

/* create hearts continuously */
setInterval(createHeart, 600);


/* =========================
   FADE-IN ON SCROLL
========================= */

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

}, {
  threshold: 0.2
});

observer.observe(messageCard);


/* =========================
   BUTTON GLOW EFFECT
========================= */

setInterval(() => {

  messageBtn.classList.toggle("glow");

}, 1500);