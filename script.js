// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({

            behavior:"smooth"

        });

    });

});


// Scroll animation

const sections = document.querySelectorAll("section");


const observer = new IntersectionObserver(entries => {


    entries.forEach(entry => {


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


});


sections.forEach(section => {

    section.classList.add("fade-in");

    observer.observe(section);

});



// Back to top button

const topButton = document.getElementById("topBtn");


window.addEventListener("scroll", function(){


    if(window.scrollY > 300){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }


});


if(topButton){

    topButton.addEventListener("click", function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}






// Photo lightbox

const images = document.querySelectorAll(".gallery-card img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-img");

const closeButton = document.getElementById("close");



images.forEach(image => {


    image.addEventListener("click", function(){


        lightbox.style.display="flex";

        lightboxImage.src=this.src;


    });


});



if(closeButton){

    closeButton.addEventListener("click", function(){

        lightbox.style.display="none";

    });

}


// Close lightbox when clicking outside image

if(lightbox){

    lightbox.addEventListener("click", function(e){

        if(e.target !== lightboxImage){

            lightbox.style.display="none";

        }

    });

}






// Welcome screen

window.addEventListener("load", function(){


    setTimeout(function(){


        document.getElementById("welcome").style.opacity="0";


        setTimeout(function(){


            document.getElementById("welcome").style.display="none";


        },1000);


    },3000);


});