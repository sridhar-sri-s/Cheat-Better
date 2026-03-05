// simple scroll animation

window.addEventListener("scroll", function(){

let cards = document.querySelectorAll(".card");

cards.forEach((card)=>{

let position = card.getBoundingClientRect().top;
let screen = window.innerHeight;

if(position < screen - 100){

card.style.transform = "translateY(0)";
card.style.opacity = "1";

}

})

})

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const target = document.querySelector(this.getAttribute('href'));
if (target) {
target.scrollIntoView({
behavior: 'smooth'
});
}
});
});