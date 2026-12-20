/* ================= NAVIGATION ================= */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

function setMenu(open) {
  navMenu.classList.toggle("active", open);
  hamburger.setAttribute("aria-expanded", open);
}

hamburger.addEventListener("click", () => {
  setMenu(!navMenu.classList.contains("active"));
});

// Close the menu after choosing a link
navMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

/* ================= COLOR PICKER ================= */
// Same order as the images in .bike-track and the dots
const bikes = [
  { name: "Race Blue", img: "images/bike-blue.webp" },
  { name: "Glaze Blue", img: "images/bike-gray.webp" },
  { name: "Yamaha Black", img: "images/bike-black.webp" }
];

const track = document.querySelector(".bike-track");
const dots = document.querySelectorAll(".dot");
const colorName = document.getElementById("color-name");
const leftBike = document.getElementById("leftBike");
const rightBike = document.getElementById("rightBike");
const closingImage = document.getElementById("closingImage");
const closingColor = document.getElementById("closingColor");
let currentBike = 0;

function setSideBike(button, bike) {
  button.querySelector("img").src = bike.img;
  button.setAttribute("aria-label", "Show " + bike.name);
}

function showBike(index) {
  currentBike = (index + bikes.length) % bikes.length;
  track.style.transform = `translateX(-${currentBike * 100}%)`;
  colorName.textContent = bikes[currentBike].name.toUpperCase();

  // Closing section shows the chosen bike too
  closingImage.src = bikes[currentBike].img;
  closingColor.textContent = bikes[currentBike].name;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentBike);
    dot.setAttribute("aria-pressed", i === currentBike);
  });

  setSideBike(leftBike, bikes[(currentBike + bikes.length - 1) % bikes.length]);
  setSideBike(rightBike, bikes[(currentBike + 1) % bikes.length]);
}

dots.forEach((dot, i) => dot.addEventListener("click", () => showBike(i)));
leftBike.addEventListener("click", () => showBike(currentBike - 1));
rightBike.addEventListener("click", () => showBike(currentBike + 1));
showBike(0);

/* ================= FEATURE POPUP ================= */
const features = document.querySelectorAll(".feature-item");
const popup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupDesc = document.getElementById("popupDesc");
let currentFeature = 0;

function showFeature(index) {
  currentFeature = (index + features.length) % features.length;
  const item = features[currentFeature];
  popupImage.src = item.querySelector("img").src;
  popupTitle.textContent = item.querySelector("span").textContent;
  popupDesc.textContent = item.dataset.desc;
}

features.forEach((item, i) => {
  item.addEventListener("click", () => {
    showFeature(i);
    popup.showModal(); // the browser handles Esc and keyboard focus
  });
});

document.getElementById("prevFeature").addEventListener("click", () => showFeature(currentFeature - 1));
document.getElementById("nextFeature").addEventListener("click", () => showFeature(currentFeature + 1));
document.getElementById("closePopup").addEventListener("click", () => popup.close());

popup.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showFeature(currentFeature - 1);
  if (e.key === "ArrowRight") showFeature(currentFeature + 1);
});

// Close when clicking the dark area outside the popup
popup.addEventListener("click", (e) => {
  const box = popup.getBoundingClientRect();
  const inside = e.clientX >= box.left && e.clientX <= box.right &&
                 e.clientY >= box.top && e.clientY <= box.bottom;
  // Keyboard "clicks" on the buttons have no position, so only check the dialog itself
  if (e.target === popup && !inside) popup.close();
});
