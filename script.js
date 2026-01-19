const featureBtn = document.querySelector(".feat");
const dropDownM1 = document.querySelector(".dropdown-1");

featureBtn.addEventListener("click", () => {
  dropDownM1.classList.toggle("show");
});
document.addEventListener("click", (e) => {
  if (!featureBtn.contains(e.target)) {
    dropDownM1.classList.remove("show");
  }
});

const companyBtn = document.querySelector(".comp");
const dropDownM2 = document.querySelector(".dropdown-2");

companyBtn.addEventListener("click", () => {
  dropDownM2.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!companyBtn.contains(e.target)) {
    dropDownM2.classList.remove("show");
  }
});
// !mobile js

const mfeatureBtn = document.querySelector(".mfeat");
const mdropDownM1 = document.querySelector(".mdropdown-1");

mfeatureBtn.addEventListener("click", () => {
  mdropDownM1.classList.toggle("show");
});

const mcompanyBtn = document.querySelector(".mcomp");
const mdropDownM2 = document.querySelector(".mdropdown-2");

mcompanyBtn.addEventListener("click", () => {
  mdropDownM2.classList.toggle("show");
});

const menuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const overlay = document.querySelector('.overlay')

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('show')
})
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("hide");
});

menuBtn.addEventListener('click', () => {
  overlay.classList.toggle('show')
})



