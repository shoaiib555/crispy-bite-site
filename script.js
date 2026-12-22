//-------- Mobile Menu ---------//
if (document.querySelector(".mySwiper")) {
  var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
      nextEl: ".fa-angle-left",
      prevEl: ".fa-angle-right",
    },
  });
}
//------ mobile menu -----------//
const navAction = document.querySelector(".dekstop-action");
const mobMenu = document.querySelector(".mobile-menu");
if (navAction) {
  const mobMenuBtn = navAction.querySelector(".hambg");
  mobMenuBtn.addEventListener("click", () => {
    mobMenu.classList.toggle("hidden");
  });
}

//------ home page menu-sec -------//
const container = document.getElementById("card-container");
if (container) {
  const filterItems = menuItems.slice(0, 8);
  filterItems.forEach((item) => {
    container.innerHTML += ` 
      <div class="menu-card">
        <img src=${item.image} alt="${item.name}" />
        <div class="text">
        <h4>${item.name}</h4>
        <p> RS ${item.price}</p>
        </div>
         <a class="card-btn btn" href="call-us.html">Order Now</a>
      </div>
      `;
  });
}
//------ Menu Page ------//
const menuContainer = document.getElementById("menu-card-container");
if (menuContainer) {
  menuItems.forEach((item) => {
    menuContainer.innerHTML += ` 
      <div class="menu-card">
        <img src=${item.image} alt="" />
        <div class="text">
        <h4>${item.name}</h4>
        <p> RS ${item.price}</p>
        </div>
         <a class="card-btn btn" href="call-us.html">Order Now</a>
      </div>
      `;
  });
}
//------ newletter section ------//
const newsletterSec = document.querySelector(".news-letter");
if (newsletterSec) {
  const newsInput = newsletterSec.querySelector(".input1");
  const newsBtn = newsletterSec.querySelector(".btn");

  newsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (newsInput.value.trim() !== "") {
      alert("Subscribed! Thank You", newsInput.value);
    }
    newsInput.value = "";
  });
}
//------ contact us form ------//
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const nameInput = contactForm.querySelector(".nameInput");
  const emailInput = contactForm.querySelector(".emailInput");
  const messageInput = contactForm.querySelector(".messageInput");
  const errorMsg = contactForm.querySelector(".form-error");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();
    if (nameVal && emailVal && messageVal) {
      alert(
        `Thank You Dear User :\n Name: ${nameVal}!\nEmail: ${emailVal}\nMessage: ${messageVal}`,
      );
      contactForm.reset();
    } else {
      errorMsg.textContent = "Please fill in all fields ";
    }
  });
}
