// Special Name Lists
const boySpecial = ["surya", "surjo", "suryadeep", "surya deep", "surya deep roy", "suryadeep roy", "onlysurya"];
const girlSpecial = ["anu", "ananya", "ananya maji", "anu maji", "miss nova"];

function calculateLove() {
  let boy = document.getElementById("boy").value.trim().toLowerCase();
  let girl = document.getElementById("girl").value.trim().toLowerCase();

  const imgContainer = document.querySelector(".special-images");

  if (boySpecial.includes(boy) && girlSpecial.includes(girl)) {
    imgContainer.classList.remove("hidden");

    const imgs = imgContainer.querySelectorAll("img");

    imgs.forEach((img) => {
      // Remove previous classes
      img.classList.remove("pop-in");
      img.classList.remove("float-continuous");

      // Trigger pop-in animation
      void img.offsetWidth; // reset animation
      img.classList.add("pop-in");

      // After pop-in ends, add continuous float
      img.addEventListener('animationend', function handler() {
        img.classList.add("float-continuous");
        img.removeEventListener('animationend', handler);
      });
    });

    animateRing(100);
    return;
  } else {
    imgContainer.classList.add("hidden");
  }

  // Normal love calculation
  let mix = boy + girl;
  let hash = 0;
  for (let i = 0; i < mix.length; i++) {
    hash += mix.charCodeAt(i) * (i + 5);
  }
  let percent = hash % 101;
  animateRing(percent);
}

// Animate Ring
function animateRing(percent) {
  const ring = document.querySelector(".ring");
  const percentEl = document.querySelector(".percent-num");
  ring.style.background = `conic-gradient(#ff2c7d ${percent}%, rgba(0,0,0,0.1) ${percent}% 100%)`;
  percentEl.textContent = percent + "%";
  percentEl.style.animation = "popIn 0.6s ease";
}

// Heart Rain Generator
function generateHeartRain() {
  const container = document.querySelector('.heart-rain');
  setInterval(()=>{
    const heart = document.createElement('span');
    heart.textContent="💖";
    heart.style.left = Math.random()*100 + "%";
    heart.style.animationDuration = (Math.random()*3 +2) + "s";
    container.appendChild(heart);
    setTimeout(()=>{heart.remove()},5000);
  },200);
}
generateHeartRain();
