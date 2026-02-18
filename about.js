//hero image slide show
const imageSlide = document.querySelectorAll(".image");
let currentSlide = 0;
const delay = 4000;

function showNextSlide(){
    imageSlide[currentSlide].classList.remove("active");
    currentSlide=(currentSlide + 1)%imageSlide.length;
    imageSlide[currentSlide].classList.add("active");
}

setInterval(showNextSlide, delay);



//weblink script
function displaylinks(){
    document.querySelector(".links").classList.toggle("show");
    if( document.querySelector(".links").classList.contains("show")){
        document.querySelector("#link-button").innerHTML= `<i class="fa-solid fa-x"></i>`;
         document.querySelector("#link-button").style.color = "black";
    }else{
 document.querySelector("#link-button").innerHTML= `<i class="fa-solid fa-bars"></i>`;
  document.querySelector("#link-button").style.color = "rgb(225, 82, 110)";
    }
}
document.querySelector("#link-button").addEventListener("click",displaylinks);

//search button script
function displaysearch(){
    document.querySelector(".search").classList.toggle("show");
   
}
document.querySelector("#search-button").addEventListener("click",displaysearch);

//account script
function displayaccount(){
    document.querySelector(".login-signup").classList.toggle("show");
   
}
document.querySelector("#account-btn").addEventListener("click",displayaccount);

