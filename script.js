// Smooth Scroll
document.querySelectorAll('nav a').forEach(link=>{
link.addEventListener('click',function(e){
e.preventDefault();
const id=this.getAttribute('href');
document.querySelector(id).scrollIntoView({
behavior:'smooth'
});
});
});

// Header Shadow on Scroll
window.addEventListener('scroll',()=>{
const header=document.querySelector('header');

if(window.scrollY>50){
header.style.boxShadow="0 5px 20px rgba(0,0,0,0.3)";
}else{
header.style.boxShadow="0 2px 10px rgba(0,0,0,0.2)";
}
});

// Card Animation
const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".6s";

});