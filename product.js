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

const home = document.getElementById('home');
const prod = document.getElementById('prod');
const productLinks = document.querySelector('.productLinks');
const productcard = document.querySelector('.productBox');
const classHome = document.querySelector('.home')
const classProd = document.querySelector('.prod')

prod.addEventListener('click', () => {
   productLinks.style.display = 'none';
   productcard.classList.add('box');
   classProd.style.color = 'black';
   classProd.style.borderbottom = '5px solid black';
   classHome.style.color = 'white';
   classHome.style.borderbottom = 'none';
})

home.addEventListener('click', () => {
   productLinks.style.display = 'flex';
   productcard.classList.remove('box');
   classHome.style.color = 'black';
   classHome.style.borderbottom = '5px solid black';
   classProd.style.color = 'white';
   classProd.style.borderbottom = 'none';
})

// const product = document.getElementById('product');
// const trending = document.getElementById('trending');
// const AllProduct = document.querySelector('.product');
// const TrendingProduct = document.querySelector('.trending');


// product.addEventListener('click', () => {
//    AllProduct.style.display = 'flex';
//    TrendingProduct.style.display = 'none';
//    product.style.background = 'palevioletred';
//    product.style.color = 'white';
//    trending.style.background = 'white';
//    trending.style.color = 'black';
// })

// trending.addEventListener('click', () => {
//    AllProduct.style.display = 'none';
//    TrendingProduct.style.display = 'flex';
//    product.style.background = 'white';
//    product.style.color = 'black';
//    trending.style.background = 'palevioletred';
//    trending.style.color = 'white';
// })

//  cards portion start

const allProduct = document.getElementById('allProduct');
const beggyJeans = document.getElementById('beggyJeans');
const Jackets = document.getElementById('Jackets');
const Jeans = document.getElementById('Jeans');
const planeShirt = document.getElementById('planeShirt');
const tShirt = document.getElementById('tShirt');
const checkShirt = document.getElementById('checkShirt');
const Shoes = document.getElementById('Shoes');
const shawls = document.getElementById('shawls');
const accessories = document.getElementById('accessories');
const caps = document.getElementById('caps');

const BeggyJeans = document.querySelector('.BeggyJeans');
const PlaneShirt = document.querySelector('.PlaneShirt');
const Shawls = document.querySelector('.Shawls');
const TShirt = document.querySelector('.TShirt');
const shoes = document.querySelector('.shoes');
const Jacket = document.querySelector('.Jacket');
const Caps = document.querySelector('.Caps');
const Accessories = document.querySelector('.Accessories');
const CheckShirt = document.querySelector('.CheckShirt');
const Jean = document.querySelector('.Jeans');
const AlProduct = document.querySelector('.AlProduct');

const begyJean = document.getElementById('begyJeans');
const jack = document.getElementById('jack');
const jea = document.getElementById('jea');
const tShirtt = document.getElementById('t-shirtt');
const accessorie = document.getElementById('accessorie');
const shall = document.getElementById('shall');
const shoe = document.getElementById('shoe');
const cap = document.getElementById('cap');

begyJean.addEventListener('click', () => {
   beggyJeans.style.display = 'grid';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   Jeans.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'red';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'palevioletred'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})


jack.addEventListener('click', () => {
   Jackets.style.display = 'grid';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jeans.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'red';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'palevioletred'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})


jea.addEventListener('click', () => {
   Jeans.style.display = 'grid';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'red';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'palevioletred'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})

tShirtt.addEventListener('click', () => {
   tShirt.style.display = 'grid';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'red';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'palevioletred'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})


accessorie.addEventListener('click', () => {
   accessories.style.display = 'grid';
   shawls.style.display = 'none';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'red';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'palevioletred'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})


shall.addEventListener('click', () => {
   shawls.style.display = 'grid';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'red';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'palevioletred'
   shoe.style.color = 'black'
   cap.style.color = 'black'
})


shoe.addEventListener('click', () => {
   Shoes.style.display = 'grid';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'red';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'palevioletred'
   cap.style.color = 'black'
})


cap.addEventListener('click', () => {
   caps.style.display = 'grid';
   shawls.style.display = 'none';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   accessories.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'red';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'palevioletred'
})

AlProduct.addEventListener('click', () => {
   allProduct.style.display = 'grid';
   beggyJeans.style.display = 'none';
   Jackets.style.display = 'none';
   Jeans.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   AlProduct.style.color = 'red';
   BeggyJeans.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


BeggyJeans.addEventListener('click', () => {
   beggyJeans.style.display = 'grid';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   Jeans.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'red';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'palevioletred'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


PlaneShirt.addEventListener('click', () => {
   planeShirt.style.display = 'grid';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'red';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


Shawls.addEventListener('click', () => {
   shawls.style.display = 'grid';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'red';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'palevioletred'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


TShirt.addEventListener('click', () => {
   tShirt.style.display = 'grid';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'red';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'palevioletred'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


shoes.addEventListener('click', () => {
   Shoes.style.display = 'grid';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'red';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'palevioletred'
   cap.style.color = 'black'
});


Jacket.addEventListener('click', () => {
   Jackets.style.display = 'grid';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jeans.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'red';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'palevioletred'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


Caps.addEventListener('click', () => {
   caps.style.display = 'grid';
   shawls.style.display = 'none';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   accessories.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'red';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'palevioletred'
});


Accessories.addEventListener('click', () => {
   accessories.style.display = 'grid';
   shawls.style.display = 'none';
   Shoes.style.display = 'none';
   checkShirt.style.display = 'none';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'red';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'palevioletred'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


CheckShirt.addEventListener('click', () => {
   checkShirt.style.display = 'grid';
   tShirt.style.display = 'none';
   planeShirt.style.display = 'none';
   Jeans.style.display = 'none';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'red';
   Jean.style.color = 'black';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'black'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


Jean.addEventListener('click', () => {
   Jeans.style.display = 'grid';
   beggyJeans.style.display = 'none';
   allProduct.style.display = 'none';
   Jackets.style.display = 'none';
   planeShirt.style.display = 'none';
   tShirt.style.display = 'none';
   checkShirt.style.display = 'none';
   Shoes.style.display = 'none';
   shawls.style.display = 'none';
   accessories.style.display = 'none';
   caps.style.display = 'none';
   BeggyJeans.style.color = 'black';
   AlProduct.style.color = 'black';
   PlaneShirt.style.color = 'black';
   Shawls.style.color = 'black';
   TShirt.style.color = 'black';
   shoes.style.color = 'black';
   Jacket.style.color = 'black';
   Caps.style.color = 'black';
   Accessories.style.color = 'black';
   CheckShirt.style.color = 'black';
   Jean.style.color = 'red';
   begyJean.style.color = 'black'
   jack.style.color = 'black'
   jea.style.color = 'palevioletred'
   tShirtt.style.color = 'black'
   accessorie.style.color = 'black'
   shall.style.color = 'black'
   shoe.style.color = 'black'
   cap.style.color = 'black'
});


// display grid and none of product pages start

async function sareProduct() {
   let Allresponse = await fetch("allProduct.json");
   let AllProductData = await Allresponse.json();

   for (let allItems of AllProductData) {
      document.getElementById('allProduct').innerHTML += `
      <div class="productDetails">
        <img src="${allItems.img}" alt="">
        <h4 class="sideMargin">${allItems.name}</h4>
        <p class="sideMargin perasize">${allItems.intro}</p>
        <p class="sideMargin">Rs. ${allItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

sareProduct();


async function baggy() {
   let response = await fetch("baggyJeans.json");
   let baggyData = await response.json();

   for (let item of baggyData) {
      document.getElementById('beggyJeans').innerHTML += `
      <div class="productDetails">
        <img src="${item.img}" alt="">
        <h4 class="sideMargin">${item.name}</h4>
        <p class="sideMargin perasize">${item.intro}</p>
        <p class="sideMargin">Rs. ${item.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

baggy();


async function Allshoes() {
   let Shoesresponse = await fetch("shoes.json");
   let ShoesData = await Shoesresponse.json();

   for (let shoesItems of ShoesData) {
      document.getElementById('Shoes').innerHTML += `
      <div class="productDetails">
        <img src="${shoesItems.img}" alt="">
        <h4 class="sideMargin">${shoesItems.name}</h4>
        <p class="sideMargin perasize">${shoesItems.intro}</p>
        <p class="sideMargin">Rs. ${shoesItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

Allshoes();


async function Allshawls() {
   let Shawlsresponse = await fetch("shawls.json");
   let ShawlsData = await Shawlsresponse.json();

   for (let shawlsItems of ShawlsData) {
      document.getElementById('shawls').innerHTML += `
      <div class="productDetails">
        <img src="${shawlsItems.img}" alt="">
        <h4 class="sideMargin">${shawlsItems.name}</h4>
        <p class="sideMargin perasize">${shawlsItems.intro}</p>
        <p class="sideMargin">Rs. ${shawlsItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

Allshawls();


async function AllAccessories() {
   let Accessoriesresponse = await fetch("accessories.json");
   let AcceessoriesData = await Accessoriesresponse.json();

   for (let AccessoriesItems of AcceessoriesData) {
      document.getElementById('accessories').innerHTML += `
      <div class="productDetails">
        <img src="${AccessoriesItems.img}" alt="">
        <h4 class="sideMargin">${AccessoriesItems.name}</h4>
        <p class="sideMargin perasize">${AccessoriesItems.intro}</p>
        <p class="sideMargin">Rs. ${AccessoriesItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

AllAccessories();


async function AllCaps() {
   let Capsresponse = await fetch("caps.json");
   let CapsData = await Capsresponse.json();

   for (let CapsItems of CapsData) {
      document.getElementById('caps').innerHTML += `
      <div class="productDetails">
        <img src="${CapsItems.img}" alt="">
        <h4 class="sideMargin">${CapsItems.name}</h4>
        <p class="sideMargin perasize">${CapsItems.intro}</p>
        <p class="sideMargin">Rs. ${CapsItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

AllCaps();


async function AllJeans() {
   let Jeansresponse = await fetch("jeans.json");
   let JeansData = await Jeansresponse.json();

   for (let JeansItems of JeansData) {
      document.getElementById('Jeans').innerHTML += `
      <div class="productDetails">
        <img src="${JeansItems.img}" alt="">
        <h4 class="sideMargin">${JeansItems.name}</h4>
        <p class="sideMargin perasize">${JeansItems.intro}</p>
        <p class="sideMargin">Rs. ${JeansItems.price}</p>
        <button class="sideMargin AddToCard">Add to Cart</button>
      </div>
    `;
   }
}

AllJeans();


async function AllJacket() {
   let Jacketresponse = await fetch("jackets.json");
   let JacketData = await Jacketresponse.json();

   for (let JacketItems of JacketData) {
      document.getElementById('Jackets').innerHTML += `
               <div class="productDetails">
                    <img src="${JacketItems.img}" alt="">
                    <h3 class="sideMargin">${JacketItems.name}</h3>
                    <p class="sideMargin">${JacketItems.intro}</p>
                    <p class="sideMargin">Rs. ${JacketItems.price}</p>
                    <button class="sideMargin AddToCard">Add to Card</button>
                </div>
    `;
   }
}

AllJacket()


async function AllPlaneShirt() {
   let PlaneShirtresponse = await fetch("planeShirt.json");
   let PlaneShirtData = await PlaneShirtresponse.json();

   for (let PlaneShirtItems of PlaneShirtData) {
      document.getElementById('planeShirt').innerHTML += `
               <div class="productDetails">
                    <img src="${PlaneShirtItems.img}" alt="">
                    <h3 class="sideMargin">${PlaneShirtItems.name}</h3>
                    <p class="sideMargin">${PlaneShirtItems.intro}</p>
                    <p class="sideMargin">Rs. ${PlaneShirtItems.price}</p>
                    <button class="sideMargin AddToCard">Add to Card</button>
                </div>
    `;
   }
}

AllPlaneShirt()


async function AllCheckShirt() {
   let CheckShirtresponse = await fetch("checkShirt.json");
   let CheckShirtData = await CheckShirtresponse.json();

   for (let CheckShirtItems of CheckShirtData) {
      document.getElementById('checkShirt').innerHTML += `
               <div class="productDetails">
                    <img src="${CheckShirtItems.img}" alt="">
                    <h3 class="sideMargin">${CheckShirtItems.name}</h3>
                    <p class="sideMargin">${CheckShirtItems.intro}</p>
                    <p class="sideMargin">Rs. ${CheckShirtItems.price}</p>
                    <button class="sideMargin AddToCard">Add to Card</button>
                </div>
    `;
   }
}

AllCheckShirt()


async function AllTShirt() {
   let TShirtresponse = await fetch("T-Shirt.json");
   let TShirtData = await TShirtresponse.json();

   for (let TShirtItems of TShirtData) {
      document.getElementById('tShirt').innerHTML += `
               <div class="productDetails">
                    <img src="${TShirtItems.img}" alt="">
                    <h3 class="sideMargin">${TShirtItems.name}</h3>
                    <p class="sideMargin">${TShirtItems.intro}</p>
                    <p class="sideMargin">Rs. ${TShirtItems.price}</p>
                    <button class="sideMargin AddToCard">Add to Card</button>
                </div>
    `;
   } 
}

AllTShirt()


// display grid and none of product pages end



// const AddToCard = document.querySelectorAll('.AddToCard'); 
// const AddToCardBox = document.querySelector('.AddToCardBox');
const AddBtn = document.querySelector('.add');
const CancelBtn = document.querySelector('.cancle');
// const AddToCard = document.querySelectorAll('.productDetails button');
const AddToCardBox = document.querySelector('.AddToCardBox');


 


AddBtn.addEventListener('click', () => {
   alert('Your Item Successfully Add to Card');
   document.querySelector(".AddToCardBox").style.display = "none";
});


CancelBtn.addEventListener('click', () => {
   AddToCardBox.style.display = 'none';
});


document.addEventListener("click", (e) => {
  if (e.target.classList.contains("AddToCard")) {
    document.querySelector(".AddToCardBox").style.display = "inline-block";
  }
});


 
