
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


 const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;
  const delay = 4000; 

  function showNextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  setInterval(showNextSlide, delay);


  //categories for ice cream script

  const Items = [
  { category: "Sundaes", image: "images/ice43.jfif",price:"$7" },
  { category: "Ice cream cone", image: "images/ice25.jfif",price:"$3"  },
  { category: "Milk shake", image: "images/milksahke.jfif",price:"$4.3"  },
  { category: "Seasonal flavour", image: "images/ice2.jfif",price:"$3"  },
  { category: "Salted caramel", image: "images/ice10.jfif",price:"$3"  },
  { category: "Cappuccino", image: "images/ice56.jfif",price:"$3.2"  },
  { category: "Mixed berry", image: "images/ice24.jfif",price:"$2.9"  },
  { category: "Chocolate ice", image: "images/ice59.jfif",price:"$8"  },
  { category: "Creamy vanilla", image: "images/ice60.jfif",price:"$3.5"  },
  { category: "Vegan delight", image: "images/ice53.jfif",price:"$5.4"  },
  { category: "Chocolate supreme", image: "images/ice27.jfif",price:"$7"  },
  { category: "Mango", image: "images/ice50.jfif",price:"$5"  },
 
];

const cardsGrid = document.querySelector(".ice-categories");

function renderCategory() {
  cardsGrid.innerHTML = ""; 

  Items.forEach(item => {
    const card = document.createElement("div");
    card.className = "category-cards";

    card.innerHTML = `
      <div class="category-image">
        <img src="${item.image}" alt="${item.category}">
      </div>
      <h3>${item.category}</h3>
      <div class="rate">
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      </div>
      <span>${item.price}</span>

      <div class="cart-view">
      <a href="">View more</a>
      <button><i class="fa-solid fa-shopping-cart"></i>
      </div>
    `;

    cardsGrid.appendChild(card);
  });
}

renderCategory();

//hot categories script

const hotCategory= [
    {
        categoryName:"Strawberry ice cream",
        categoryImage:"images/p5.jfif",
        categoryPrice:"$2"
    },
     {
        categoryName:"Lingoberry ice cream",
        categoryImage:"images/p6.jpg",
        categoryPrice:"$2"
    },
     {
        categoryName:"Strawberry ice cream",
        categoryImage:"images/p12.jpg",
        categoryPrice:"$2"
    },
     {
        categoryName:"Blend ice cream",
        categoryImage:"images/p10.jfif",
        categoryPrice:"$2"
    },
     {
        categoryName:"Chocolate ice cream",
        categoryImage:"images/p4.jpg",
        categoryPrice:"$2"
    },
     {
        categoryName:"Mega ice cream",
        categoryImage:"images/p16.jfif",
        categoryPrice:"$2",
    },
];

const hotCategorygrid= document.querySelector(".hot-category");

function renderhotCategory(){
    hotCategory.forEach(hotCategory=>{
        hotCategoryCard = document.createElement("div");
        hotCategoryCard.className= "hot-cards";
        hotCategoryCard.innerHTML=`
        <div class="hotImage">
        <img src="${hotCategory.categoryImage}" alt="${hotCategory.categoryName}">
        </div>
        <h3>${hotCategory.categoryName}</h3>
         <div class="rate">
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      <i class="fa-solid fa-star"></i>
      </div>
      <span>${hotCategory.categoryPrice}</span>
        <div class="hot-category-links">
      <a href="">View more</a>
      <button><i class="fa-solid fa-shopping-cart"></i></button>
      </div>

        `;

        hotCategorygrid.appendChild(hotCategoryCard);
    });
}
renderhotCategory();


//gradient scripts

const ingredients= [
{ ingridientImage:"images/vanilla.webp", ingredientName:"Vanilla" , description:"We use vanilla imported form Madagascar to add taste to our ice cream"},
{ ingridientImage:"images/chocolate.jpg", ingredientName:"Chocolate",description:"Our chocolate technology add a unique, attractive color to our ice cream"},
{ ingridientImage:"images/milk.jfif", ingredientName:"Milk",description:"Milk adds nutrient and salivary taste to ice cream. this make them healthy for each age"},
];

const ingredientGrid= document.querySelector(".gradient");

function renderIngredient(){
    ingredients.forEach(ingredients=>{
        const ingredientCard=document.createElement("div");
        ingredientCard.className="ingredient-card";

        ingredientCard.innerHTML= `
        <div class="ingredient-image">
        <img src="${ingredients.ingridientImage}" alt= "${ingredients.ingredientName}">
        </div>
        <h3>${ingredients.ingredientName}</h3>
        <p>${ingredients.description}</p>
        `;

        ingredientGrid.appendChild(ingredientCard);
    });
}

renderIngredient();
