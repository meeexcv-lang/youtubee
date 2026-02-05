let secondPage = document.querySelector(".music");
let firstPage = document.querySelector(".first");
let img1 = document.querySelector(".img1");
let img2 = document.querySelector(".img2");
let img3 = document.querySelector(".img3");
let img4 = document.querySelector(".img4");
let img5 = document.querySelector(".img5");
let img6 = document.querySelector(".img6");
secondPage.addEventListener("click", function () {
  img1.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.48.png");
  img2.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.40.png");
  img3.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.15.png");
  img4.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.55.png");
  img5.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.01.png");
  img6.setAttribute("src", "img/Screenshot 2026-02-05 at 08.37.26.png");
});
firstPage.addEventListener("click", function () {
  location.reload();
});
let btn = document.querySelector('.btn')
let page = document.querySelector('.leftt')
btn.addEventListener('click', function(){
  page.classList.toggle('hidden')
})
