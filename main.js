let liElements = document.querySelectorAll(".filter li");
let divs = document.querySelectorAll(".container div");

for (let index = 0; index < liElements.length; index++) {
  liElements[index].addEventListener("click", function () {
    for (let index = 0; index < liElements.length; index++) {
      liElements[index].classList.remove("active");
    }
    liElements[index].classList.add("active");

    for (let index = 0; index < divs.length; index++) {
      divs[index].style.display = "none";
    }
    let cards = document.querySelectorAll(this.dataset.contnet);
    for (let index = 0; index < cards.length; index++) {
      cards[index].style.display = "flex";
    }
  });
}
