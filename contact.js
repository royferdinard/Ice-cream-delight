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



// Basic booking form validation + success state
(function(){
  const form = document.getElementById('booking-form');
  const success = document.getElementById('booking-success');

  function setError(input, message){
    const field = input.closest('.field');
    const small = field ? field.querySelector('small.error') : null;
    if(small){ small.textContent = message || ''; }
    if(message){ input.setAttribute('aria-invalid','true'); }
    else { input.removeAttribute('aria-invalid'); }
  }

  function validate(){
    let valid = true;

    const requiredIds = ['fullName','email','phone','category','quantity','date','address','city'];
    requiredIds.forEach(id => {
      const el = document.getElementById(id);
      if(!el) return;
      if(!el.value || (el.tagName === 'SELECT' && !el.value)){
        setError(el, 'This field is required');
        valid = false;
      } else {
        setError(el, '');
      }
    });

    const email = document.getElementById('email');
    if(email && email.value){
      const ok = /.+@.+\..+/.test(email.value);
      if(!ok){ setError(email, 'Enter a valid email'); valid=false; }
    }

    const phone = document.getElementById('phone');
    if(phone && phone.value){
      const ok = /[+\d][\d\s-]{7,}/.test(phone.value);
      if(!ok){ setError(phone, 'Enter a valid phone'); valid=false; }
    }

    const agree = document.getElementById('agree');
    if(agree && !agree.checked){
      const label = agree.closest('.terms');
      const small = label ? label.querySelector('small.error') : null;
      if(small){ small.textContent = 'You must accept terms to continue'; }
      valid = false;
    } else if(agree){
      const label = agree.closest('.terms');
      const small = label ? label.querySelector('small.error') : null;
      if(small){ small.textContent = ''; }
    }

    return valid;
  }

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!validate()) return;
      // Simulate submit
      success.classList.remove('hidden');
      form.scrollIntoView({behavior:'smooth', block:'start'});
      // Clear inputs
      form.reset();
    });
  }
})();


