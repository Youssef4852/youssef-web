// Header On Scroll
let headerScroll = document.querySelector("header");

document.addEventListener("scroll", () => {
  if (scrollY > 60) {
    headerScroll.style.boxShadow = `0 10px 10px rgb(0 0 0 / 4%)`;
    headerScroll.style.background = "#fff";
  } else {
    headerScroll.style.boxShadow = `none`;
    headerScroll.style.background = "#fcfcfc";
  }
});

// Notification
let notification = document.querySelector(".notification");
let notificationClose = document.querySelector(".notification i");
let header = document.querySelector("header");

window.onload = () => {
  notification.style.display = "flex";
  // header.classList.add("notification-showed");
  notificationClose.addEventListener("click", () => {
    notification.style.display = "none";
    header.classList.remove("notification-showed");
  });
};

// On Section Scroll

let sections = document.querySelectorAll("section");
let links = document.querySelectorAll("header nav a");

document.addEventListener("scroll", () => {
  sections.forEach((section) => {
    let top = section.offsetTop
    let bottom = top + section.offsetHeight
    let scrollPos = scrollY + 100
    if (scrollPos >= top && scrollPos < bottom) {
      links.forEach((link) => {
        link.classList.remove("active")
      })
      let active = document.querySelector(`header nav a[href='#${section.id}']`)
      if (active) active.classList.add("active")
    } 
  });
});

// On Hover About Text
let aboutTexts = document.querySelectorAll(".about .container .text p");
aboutTexts.forEach((aboutText) => {
  aboutText.onmouseenter = () => {
    aboutTexts.forEach((aboutTextRemoveActiveClass) =>
      aboutTextRemoveActiveClass.classList.remove("active")
    );
    aboutText.classList.add("active");
  };
});

// On Contact Inputs Foucs
let contactInputs = document.querySelectorAll(
  ".contact form .input-field input, .contact form .input-field textarea"
);

contactInputs.forEach((input) => {
  let label = input.previousElementSibling;

  input.addEventListener("focus", () => {
    label.style.top = "-8px";
  });

  input.addEventListener("blur", () => {
    if (input.value === "") {
      label.style.top = "18px";
    } else {
      label.style.top = "-8px";
    }
  });

  input.addEventListener("input", () => {
    if (input.checkValidity()) {
      label.classList.add("valid");
    } else {
      label.classList.remove("valid");
    }
  });
});

// Footer Set Year Date Now
let yearNow = document.querySelector("footer p .fullYear")
let DateYearNow = new Date()

yearNow.textContent = DateYearNow.getFullYear()