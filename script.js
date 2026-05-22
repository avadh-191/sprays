      /*overlay*/
const overlay = document.getElementById("overlay");
const clseBtn = document.getElementById("closeBtn");

// Close when clicking ❌
if(overlay && clseBtn){
clseBtn.addEventListener("click",() => {
  overlay.style.display = "none";
});

// OPTIONAL: Close after submit
 const submitBtn = document.querySelector(".input-box button");
 if(submitBtn){
  submitBtn.addEventListener("click", () => {
  overlay.style.display = "none";});
}}
    
      /*header*/ 
const dropdowns = document.querySelectorAll(".dropdown-wrapper");

dropdowns.forEach(dropdown => {
  const button = dropdown.querySelector(".dropdown-btn");
  const items = dropdown.querySelectorAll(".dropdown-item");
  const selectedText = dropdown.querySelector(".selected-text");

  button.addEventListener("click", function (e) {
    e.stopPropagation();

    dropdowns.forEach(d => {
      if (d !== dropdown) {
        d.classList.remove("active");
      }
    });

    dropdown.classList.toggle("active");
  });

  items.forEach(item => {
    item.addEventListener("click", function () {
      selectedText.textContent = this.dataset.value;
      dropdown.classList.remove("active");
    });
  });
});

document.addEventListener("click", function () {
  dropdowns.forEach(dropdown => {
    dropdown.classList.remove("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const profile = document.querySelector(".profile");

  profile.addEventListener("click", (e) => {
    e.stopPropagation();
    profile.classList.toggle("active");
  });

  // click outside → close
  document.addEventListener("click", () => {
    profile.classList.remove("active");
  });
});


// MOBILE MENU
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// DROPDOWN TOGGLE MOBILE
const dropDowns = document.querySelectorAll(
".dropdown, .mega-wrapper"
);

dropDowns.forEach(drop => {
  const btn = drop.querySelector("span");

  btn.addEventListener("click", () => {

    drop.classList.toggle("active");

  });

});

/*main content section*/

// Play video functionality
// Video Elements
const modal = document.querySelector(".video-modal");
if(modal){
const playButtons = document.querySelectorAll(".play-btn");
const closeBtn = document.querySelector(".close-video");
const video = modal.querySelector("video");
const source = video.querySelector("source");

// Open modal
playButtons.forEach(button => {
  button.addEventListener("click", () => {
    source.src = "C:\\Users\\avadh\\Videos\\Screen Recordings\\Screen Recording 2026-02-27 162034.mp4";   // change video
    video.load();            // reload video
    modal.style.display = "flex";
    video.play();
  });
});

// Close modal
if(closeBtn){
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  video.pause();
  video.currentTime = 0;
});

// Close when clicking outside
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
  }
});}}

/*product card functinality */
const cards = document.querySelectorAll(".product-card-main");
const numbers = document.querySelectorAll(".side-numbers li");

if(cards.length && numbers.length){
let currentIndex = 0;

function showCard(index) {
  cards.forEach(card => card.classList.remove("active"));
  numbers.forEach(num => num.classList.remove("active"));

  cards[index].classList.add("active");
  numbers[index].classList.add("active");
}}

numbers.forEach((num, index) => {
  num.addEventListener("click", () => {
    currentIndex = index;
    showCard(currentIndex);
  });
});

const upBtn = document.querySelector(".up");
const downBtn = document.querySelector(".down");

if(upBtn){
upBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = cards.length - 1;
  }
  showCard(currentIndex);
});}

if(downBtn){
downBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= cards.length) {
    currentIndex = 0;
  }
  showCard(currentIndex);
});}



/*matery card*/
document.querySelectorAll(".slider").forEach((slider) => {
const track = slider.querySelector(".slider-wrapper");
const nextBtn = slider.querySelector(".next");
const prevBtn = slider.querySelector(".prev");
const card = slider.querySelector(".mycard");


  function getScrollAmount() {
    const cardWidth = card.offsetWidth;
    const gap = 10; // same as CSS gap
    return cardWidth + gap;
  } 

    function getMaxScroll() {
    return track.scrollWidth - track.clientWidth;
  }

nextBtn.addEventListener("click", () => {
    const maxScroll = getMaxScroll();

    // If at end → jump to start
    if (Math.ceil(track.scrollLeft) >= maxScroll) {
      track.scrollTo({
        left: 0,
        behavior: "auto" // instant jump
      });
    } else {
      track.scrollBy({
        left: getScrollAmount(),
        behavior: "smooth"
      });
    }
  });

  


 prevBtn.addEventListener("click", () => {
    const maxScroll = getMaxScroll();

    // If at start → jump to end
    if (track.scrollLeft <= 0) {
      track.scrollTo({
        left: maxScroll,
        behavior: "auto"
      });
    } else {
      track.scrollBy({
        left: -getScrollAmount(),
        behavior: "smooth"
      });
    }
  });
});



/*veasatality of sprays*/ 
if(document.querySelector(".versatility")){
const fragrance = document.querySelector(".fragrance-btn");
const unisex = document.querySelector(".unisex-btn");
const solid = document.querySelector(".solid-btn");

const fragranceCard = document.querySelector(".fragrance-card");
const unisexCard = document.querySelector(".unisex-card");
const solidCard = document.querySelector(".solid-card");

  unisexCard.style.display = "none";
  solidCard.style.display = "none";

fragrance.addEventListener("click", () => {
  fragrance.style.transform = "scale(1.1)";
  unisex.style.transform = "scale(1)";
  solid.style.transform = "scale(1)";

  fragranceCard.style.display = "block";
  unisexCard.style.display = "none";
  solidCard.style.display = "none";
});

unisex.addEventListener("click", () => {
  unisex.style.transform = "scale(1.1)";
  fragrance.style.transform = "scale(1)";
  solid.style.transform = "scale(1)";

  fragranceCard.style.display = "none";
  unisexCard.style.display = "block";
  solidCard.style.display = "none";
});

solid.addEventListener("click", () => {
  solid.style.transform = "scale(1.1)";
  fragrance.style.transform = "scale(1)";
  unisex.style.transform = "scale(1)";

  fragranceCard.style.display = "none";
  unisexCard.style.display = "none";
  solidCard.style.display = "block";
});

}


/*faq card*/
document.addEventListener("DOMContentLoaded", () => {
  const faqCards = document.querySelectorAll(".faq-card");

  faqCards.forEach(card => {
    const header = card.querySelector(".faq-header");

    header.addEventListener("click", (e) => {
      e.stopPropagation();

      // 🔥 Close all other cards
      faqCards.forEach(c => {
        if (c !== card) {
          c.classList.remove("active");
        }
      });

      // 🔥 Toggle current card
      card.classList.add("active");

    });
  });
// 🔥 Click outside → close all cards
  document.addEventListener("click", () => {
    faqCards.forEach(card => {
      card.classList.remove("active");
    });
  });
});




const cartItem =JSON.parse(localStorage.getItem("cart")) || [];

document.addEventListener("DOMContentLoaded", () => {
  cartRender();
  billRender();
  updateHeaderTotal();
  checkoutRender();
});
const cart = document.querySelectorAll(".cart-btn");

cart.forEach(cartbtn =>{
cartbtn.addEventListener("click", () =>{

  const productCard = cartbtn.closest(".product-card");

  const productDetail = {
    image:productCard.querySelector("img").src,
    company:productCard.querySelector("h5").textContent,
    name:productCard.querySelector("h3").textContent,
    price:productCard.querySelector(".price .new").textContent,
    weight:productCard.querySelector("select").value,
    quantity:1
  };
  
  const exist = cartItem.find(item => item.name === productDetail.name && item.weight==productDetail.weight);
  if(exist){
    exist.quantity++;
  }else
  {
     cartItem.push(productDetail);
     console.log(cartItem);
  }
  localStorage.setItem("cart", JSON.stringify(cartItem)); //  save
  cartRender();
  billRender();
  updateHeaderTotal();
});
});

const cartCardWrapper = document.querySelector(".cartcards");
const billItem =document.querySelector(".bill-items");

function cartRender() {

  if(!cartCardWrapper) return;
  cartCardWrapper.innerHTML = "";

  cartItem.forEach((items,index) =>{
  
    const div = document.createElement("div");
    div.classList.add("cart-card");
    div.innerHTML =` 
   
  <!-- Product Row -->
  <div class="cart-card-item">

    <!-- Image -->
    <div class="product-img">
      <img src="${items.image}" alt="">
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <h3>${items.company}</h3>
      <p>${items.name}</p>
      <p>Weight:${items.weight}</p>
    </div>

    <!-- Price -->
    <div class="price">${items.price}</div>

    <!-- Quantity -->
    <div class="quantity">
      <button class="left" onclick="decreaseQty(${index})">-</button>
      <span>${items.quantity}</span>
      <button class="right" onclick="increaseQty(${index})">+</button>
    </div>

    <!-- Total -->
    <div class="total">
      $${Number(items.price.replace("$",""))*items.quantity}
      <i class="fa-solid fa-trash-can" onclick="removeItem(${index})"></i>
    </div>

  </div>`;

  cartCardWrapper.appendChild(div);



       });             
  // ✅ save after render
  localStorage.setItem("cart", JSON.stringify(cartItem));
  
 
}


function billRender() {
  if(!billItem) return;

  billItem.innerHTML = "";

  cartItem.forEach(item => {
    const billDiv = document.createElement("div");
    billDiv.classList.add("bill-uni");

    billDiv.innerHTML = `
      <p>${item.name}</p>
      <p>${item.weight}</p>
      <h5>$${Number(item.price.replace("$","")) * item.quantity}</h5>
    `;

    billItem.appendChild(billDiv);
  });

  const total = getTotalPrice();
  localStorage.setItem("cartTotal", total); 
  document.querySelector(".bill-total").innerHTML =
    `<h3>SUBTOTAL: ${total}</h3>`;
}

function decreaseQty(index) {
  
  if (cartItem[index].quantity > 1) {
    cartItem[index].quantity--;
  } 
  cartRender(); 
  billRender();
  updateHeaderTotal();
  checkoutRender();
}

function increaseQty(index) {
  cartItem[index].quantity++;
  cartRender();
  billRender();
  updateHeaderTotal();
  checkoutRender();
}

function removeItem(index) {
  cartItem.splice(index, 1);
  cartRender();
  billRender()
  updateHeaderTotal();
  checkoutRender();
}

function getTotalPrice() {
  return cartItem.reduce((total, item) => {
    const price = parseFloat(item.price.replace("$", ""));
    return total + price * item.quantity;
  }, 0);
}

function updateHeaderTotal() {
  const total = localStorage.getItem("cartTotal") || 0;

  const elements = document.querySelectorAll(".nav-icons .cart span");

  elements.forEach(el => {
    el.textContent = "$" + total;
  });
}


const checkoutItem = document.querySelector(".checkout-product");

const checkoutRender = () => {
  if (!checkoutItem) return;

  checkoutItem.innerHTML = "";

  cartItem.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("product");

    const price = Number(item.price.replace("$", ""));

    div.innerHTML = `
      <img src="${item.image}" alt="">
      <div>
        <p>${item.name} - ${item.weight} </p>
        <p>$${price * item.quantity}</p>
      </div>
      
    `;

    checkoutItem.appendChild(div);
    document.querySelector(".summary .subtotal  ").innerHTML = `$${getTotalPrice()}`;
    document.querySelector(".summary .total-price").textContent =`$${getTotalPrice()+ 3.60}`;
    
  });
};
