const about = document.querySelector(".about");

window.addEventListener("scroll",()=>{

    const trigger = window.innerHeight * 0.8;

    const top = about.getBoundingClientRect().top;

    if(top < trigger){

        about.classList.add("show");

    }

});
const slider = document.querySelector(".slider");
const cards = document.querySelectorAll(".card");
const nextBtn = document.querySelector(".right");
const prevBtn = document.querySelector(".left");

let currentIndex = 0;

const cardWidth = 380; // 350 + 30 gap

function updateSlider() {

    slider.style.transform =
        `translateX(-${currentIndex * cardWidth}px)`;

    // Left Arrow
    if(currentIndex === 0){
        prevBtn.style.opacity = "0.4";
        prevBtn.style.pointerEvents = "none";
    }else{
        prevBtn.style.opacity = "1";
        prevBtn.style.pointerEvents = "auto";
    }

    // Right Arrow
    if(currentIndex >= cards.length - 3){
        nextBtn.style.opacity = "0.4";
        nextBtn.style.pointerEvents = "none";
    }else{
        nextBtn.style.opacity = "1";
        nextBtn.style.pointerEvents = "auto";
    }

}

nextBtn.onclick = () => {

    if(currentIndex < cards.length - 3){

        currentIndex++;

        updateSlider();

    }

};

prevBtn.onclick = () => {

    if(currentIndex > 0){

        currentIndex--;

        updateSlider();

    }

};

updateSlider();
function openCertificate(image){

    document.getElementById("certificateModal").style.display="flex";

    document.getElementById("certificateImg").src=image;

}

document.querySelector(".close").onclick=function(){

    document.getElementById("certificateModal").style.display="none";

}

window.onclick=function(e){

    if(e.target==document.getElementById("certificateModal")){

        document.getElementById("certificateModal").style.display="none";

    }

}
function openCertificate(image){

    document.getElementById("certificateModal").style.display = "flex";

    document.getElementById("certificateImg").src = image;

}

function closeCertificate(){

    document.getElementById("certificateModal").style.display = "none";

}
