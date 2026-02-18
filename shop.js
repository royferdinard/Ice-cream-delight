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



//code for Sundaes cards

const Sundaes =[
   {
     productName:"Sundaes 1",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice1.jfif"
   },
   {
     productName:"Sundaes 2",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice3.jfif"
   },
   {
     productName:"Sundaes 3",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice4.jfif"
   },
   {
     productName:"Sundaes 4",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice12.jfif"
   },
   {
     productName:"Sundaes 5",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice19.jfif"
   },
   {
     productName:"Sundaes 6",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice43.jfif"
   },
    {
     productName:"Sundaes 7",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice44.jfif"
   },
    {
     productName:"Sundaes 8",productDescription:"Tasty sundaes ice cream for activating your feelings",productprice:"$3",productImage:"images/ice45.jfif"
   },
];

const sundaesgrids=document.querySelector(".shoping-cards");

function rendersandaes(){
    Sundaes.forEach(Sundaes=>{
        const sundaesCards = document.createElement("div");
        sundaesCards.className="sundaesCards";

        sundaesCards.innerHTML = `
        <div class="sandaes-image">
        <img src="${Sundaes.productImage}" alt="${Sundaes.productName}">
        </div>
        <h3>${Sundaes.productName}</h3>
        <p>${Sundaes.productDescription}</p>
        <div class="price-cart">
        <span>${Sundaes.productprice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
        `;

        sundaesgrids.appendChild(sundaesCards);

    });
}
rendersandaes();


const cones =[
    {
        coneName:"Ice cream cone1",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice9.jfif"
    },
     {
        coneName:"Ice cream cone2",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice21.jfif"
    },
     {
        coneName:"Ice cream cone3",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice25.jfif"
    },
     {
        coneName:"Ice cream cone4",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice26.jfif"
    },
     {
        coneName:"Ice cream cone5",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice27.jfif"
    },
     {
        coneName:"Ice cream cone6",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice30.jfif"
    },
     {
        coneName:"Ice cream cone7",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice33.jfif"
    },
     {
        coneName:"Ice cream cone8",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice35.jfif"
    },
     {
        coneName:"Ice cream cone8",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice37.jfif"
    },
     {
        coneName:"Ice cream cone8",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice38.jfif"
    },
     {
        coneName:"Ice cream cone8",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice39.jfif"
    },
     {
        coneName:"Ice cream cone8",coneDescription:"Tasty ice cream in cone to satify your tasty",conePrice:"$1.5",coneImage:"images/ice41.jfif"
    },
    
];


const coneGrid = document.querySelector(".ice-conesGrid");

function renderCones(){
    cones.forEach(cones=>{
        const coneCard=document.createElement("div");
        coneCard.className = "coneCard";
        coneCard.innerHTML = `
         <div class="sandaes-image">
        <img src="${cones.coneImage}" alt="${cones.coneName}">
        </div>
        <h3>${cones.coneName}</h3>
        <p>${cones.coneDescription}</p>
        <div class="price-cart">
        <span>${cones.conePrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
        `;
        coneGrid.appendChild(coneCard);
    });
}
renderCones();



const milkIce=[
   {
     milkName:"Milk blend ice cream 1",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/milksahke.jfif"
   },
     {
     milkName:"Milk blend ice cream 2",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice5.jfif"
   },
     {
     milkName:"Milk blend ice cream 3",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice7.jfif"
   },
     {
     milkName:"Milk blend ice cream 4",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice8.jfif"
   },
     {
     milkName:"Milk blend ice cream 5",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice14.jfif"
   },
     {
     milkName:"Milk blend ice cream 6",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice23.jfif"
   },
     {
     milkName:"Milk blend ice cream 7",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice10.jfif"
   },
     {
     milkName:"Milk blend ice cream 8",milkDescription:"Ice cream with milk content suitable for heathy life",milkPrice:"$3",milkImage:"images/ice6.jfif"
   },
];

const milkGrid=document.querySelector(".milk-shake");


function renderMilk(){
    milkIce.forEach(milkIce=>{
        const milkCard= document.createElement("div");
        milkCard.className= "milk-card";
        milkCard.innerHTML=`
         <div class="sandaes-image">
        <img src="${milkIce.milkImage}" alt="${milkIce.milkName}">
        </div>
        <h3>${milkIce.milkName}</h3>
        <p>${milkIce.milkDescription}</p>
        <div class="price-cart">
        <span>${milkIce.milkPrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
        `;
        milkGrid.appendChild(milkCard);
    });
}
renderMilk();


const SeasonalFlavour=[
   {
     seasonalName:"Seasonal flavour 1", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice4.jfif"
   },
    {
     seasonalName:"Seasonal flavour 2", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice3.jfif"
   },
    {
     seasonalName:"Seasonal flavour 3", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice10.jfif"
   },
    {
     seasonalName:"Seasonal flavour 4", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice12.jfif"
   },
    {
     seasonalName:"Seasonal flavour 5", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice11.jfif"
   },
    {
     seasonalName:"Seasonal flavour 6", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice20.jfif"
   },
    {
     seasonalName:"Seasonal flavour 7", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice22.jfif"
   },
    {
     seasonalName:"Seasonal flavour 8", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice28.jfif"
   },

    {
     seasonalName:"Seasonal flavour 9", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice18.jfif"
   },
    {
     seasonalName:"Seasonal flavour 10", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice34.jfif"
   },
    {
     seasonalName:"Seasonal flavour 11", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice40.jfif"
   },
    {
     seasonalName:"Seasonal flavour 12", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice44.jfif"
   },

   {
     seasonalName:"Seasonal flavour 13", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice53.jfif"
   },
    {
     seasonalName:"Seasonal flavour 14", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice55.jfif"
   },
    {
     seasonalName:"Seasonal flavour 15", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice56.jfif"
   },
    {
     seasonalName:"Seasonal flavour 16", seasonalDescription:"Best ice cream for season ceremonies for families", seasonalPrice:"$5", seasonalImage:"images/ice58.jfif"
   },
];

const seasonalGrid= document.querySelector(".Seasonal-flavour");

function renderSeasonal(){
    SeasonalFlavour.forEach(SeasonalFlavour=>{
        const seasonalCards = document.createElement("div");
        seasonalCards.className= "seasonal-cards";
        seasonalCards.innerHTML =`
         <div class="sandaes-image">
        <img src="${SeasonalFlavour.seasonalImage}" alt="${SeasonalFlavour.seasonalName}">
        </div>
        <h3>${SeasonalFlavour.seasonalName}</h3>
        <p>${SeasonalFlavour.seasonalDescription}</p>
        <div class="price-cart">
        <span>${SeasonalFlavour.seasonalPrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
        `;

        seasonalGrid.appendChild(seasonalCards);

    });
}

renderSeasonal();


const saltedCaramel = [
{
saltedCaramelName:"salted Caramel 1",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice2.jfif",
},
{
saltedCaramelName:"salted Caramel 2",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice47.jfif",
},
{
saltedCaramelName:"salted Caramel 3",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice45.jfif",
},
{
saltedCaramelName:"salted Caramel 4",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice49.jfif",
},
{
saltedCaramelName:"salted Caramel 5",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice54.jfif",
},
{
saltedCaramelName:"salted Caramel 6",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice52.jfif",
},
{
saltedCaramelName:"salted Caramel 7",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice53.jfif",
},
{
saltedCaramelName:"salted Caramel 8",saltedCaramelDescription:"Nutriented and  blended ice cream with fruits and honey ",saltedCaramelPrice:"$5",saltedCaramelImage:"images/ice58.jfif",
},
];

const saltedCaramelGrid= document.querySelector(".Salted-caramel");

function renderSaltedCaramel(){
  saltedCaramel.forEach(saltedCaramel=>{
    const SaltedCards= document.createElement("div");
    SaltedCards.className = "Salted-caramel-card";
    SaltedCards.innerHTML= `
     <div class="sandaes-image">
        <img src="${saltedCaramel.saltedCaramelImage}" alt="${saltedCaramel.saltedCaramelName}">
        </div>
        <h3>${saltedCaramel.saltedCaramelName}</h3>
        <p>${saltedCaramel.saltedCaramelDescription}</p>
        <div class="price-cart">
        <span>${saltedCaramel.saltedCaramelPrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
    `;
    saltedCaramelGrid.appendChild(SaltedCards);

  });
}
renderSaltedCaramel();


const chocolate=[
  {
    chocolateName:"Chocolate ice cream 1", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice60.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 2", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice59.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 3", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice27.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 4", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice5.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 5", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice7.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 6", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice8.jfif",
  },
   {
    chocolateName:"Chocolate ice creamm 7", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/ice32.jfif",
  },
   {
    chocolateName:"Chocolate ice cream 8", chocolateDescription:"Chocolate colored ice cream for improving your taste, nutrition and living span", chocolatePrice:"$4.5", chocolateImage:"images/milksahke.jfif",
  },
];

const chocolateGrid = document.querySelector(".chocolate-ice");

function renderChocolate(){
  chocolate.forEach(chocolate=>{
    const chocolateCards= document.createElement("div");
    chocolateCards.className = "chocolate-card";
    chocolateCards.innerHTML = `
     <div class="sandaes-image">
        <img src="${chocolate.chocolateImage}" alt="${chocolate.chocolateName}">
        </div>
        <h3>${chocolate.chocolateName}</h3>
        <p>${chocolate.chocolateDescription}</p>
        <div class="price-cart">
        <span>${chocolate.chocolatePrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
    `;

    chocolateGrid.appendChild(chocolateCards);
  });
}
renderChocolate();

const parked = [
  {
    parkedName:"Wraped ice cream 1", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p1.jpg"
  },
  {
    parkedName:"Wraped ice cream 2", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p2.jfif"
  },
  {
    parkedName:"Wraped ice cream 3", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p3.jpeg"
  },
  {
    parkedName:"Wraped ice cream 4", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p4.jpg"
  },
  {
    parkedName:"Wraped ice cream 5", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p5.jfif"
  },
  {
    parkedName:"Wraped ice cream 6", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p6.jpg"
  },
  {
    parkedName:"Wraped ice cream 7", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p7.webp"
  },
  {
    parkedName:"Wraped ice cream 8", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p8.jfif"
  },
  {
    parkedName:"Wraped ice cream 9", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p9.jfif"
  },
  {
    parkedName:"Wraped ice cream 10", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p10.jfif"
  },
  {
    parkedName:"Wraped ice cream 11", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p11.jfif"
  },
  {
    parkedName:"Wraped ice cream 12", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p12.jpg"
  },
  {
    parkedName:"Wraped ice cream 13", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p13.jpeg"
  },
  {
    parkedName:"Wraped ice cream 14", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p14.jfif"
  },
  {
    parkedName:"Wraped ice cream 15", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p16.jfif"
  },
  {
    parkedName:"Wraped ice cream 16", parkedDescription:"Parked ice cream with curculate taste for changing your day's taste", parkedPrice:"$6", parkedImage:"images/p15.jfif"
  },
];

const parkedGrid = document.querySelector(".parked-box");

function renderParked(){
  parked.forEach(parked=>{
    const parkedCard = document.createElement("div");
    parkedCard.className = "parked-card";
    parkedCard.innerHTML = `
    <div class="sandaes-image">
        <img src="${parked.parkedImage}" alt="${parked.parkedName}">
        </div>
        <h3>${parked.parkedName}</h3>
        <p>${parked.parkedDescription}</p>
        <div class="price-cart">
        <span>${parked.parkedPrice}</span>
        <button><i class="fa-solid fa-shopping-cart"</button>
        </div>
    `;

    parkedGrid.appendChild(parkedCard);
  });
}

renderParked();

