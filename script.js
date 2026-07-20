/* =====================================
   PREMIUM HERO SLIDER
===================================== */

const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

next.addEventListener("click",()=>{

    current++;

    if(current >= slides.length){

        current = 0;
    }

    showSlide(current);

});

prev.addEventListener("click",()=>{

    current--;

    if(current < 0){

        current = slides.length-1;
    }

    showSlide(current);

});

/* Auto Slider */

setInterval(()=>{

    current++;

    if(current >= slides.length){

        current = 0;
    }

    showSlide(current);

},5000);



/* =====================================
   SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});



/* =====================================
   ACTIVE MENU
===================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

    let currentSection="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        if(pageYOffset>=sectionTop){

            currentSection=section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+currentSection){

            link.classList.add("active");

        }

    });

});