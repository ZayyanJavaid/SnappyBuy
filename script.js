// AOS Animation library work start 
AOS.init();
// AOS Animation library work end


const bars = document.querySelector('.bars');
const xmark = document.querySelector('.xmark');
const responsive = document.querySelector('ul');

bars.addEventListener('click', () => {
   bars.style.display = 'none';
   xmark.style.display = 'inline-block';
   responsive.classList.toggle('resp')
})

xmark.addEventListener('click', () => {
   bars.style.display = 'inline-block';
   xmark.style.display = 'none';
   responsive.classList.toggle('resp')
})

function touch() {
   responsive.classList.toggle('resp');
   xmark.style.display = 'none';
   bars.style.display = 'inline-block';
};



const navLinks = document.querySelectorAll(".resp a");

navLinks.forEach(link => {
   link.addEventListener("click", function () {
      // pehle sab se active class hatao
      navLinks.forEach(l => l.classList.remove("active"));
      // jis link pr click hua usme active class lagao
      this.classList.add("active");
   });
});


const heart = document.querySelector('.heartIcon');
const heartTwo = document.querySelector('.heartIconTwo');
const heartThree = document.querySelector('.heartIconThree');
const heartFour = document.querySelector('.heartIconFour');
const heartFive = document.querySelector('.heartIconFive');
const heartSix = document.querySelector('.heartIconSix');

 
   heart.addEventListener('click' , () => {
      heart.classList.toggle('red');
   });

   heartTwo.addEventListener('click' , () => {
      heartTwo.classList.toggle('red');
   });

   heartThree.addEventListener('click' , () => {
      heartThree.classList.toggle('red');
   });

   heartFour.addEventListener('click' , () => {
      heartFour.classList.toggle('red');
   });

   heartFive.addEventListener('click' , () => {
      heartFive.classList.toggle('red');
   });

   heartSix.addEventListener('click' , () => {
      heartSix.classList.toggle('red');
   });
 

 

 
