import loadHomePage from "./home.js";
import loadMenuPage from "./menu.js";
import loadContactPage from "./contact.js";

const reset = () => {
    const content = document.getElementById("content");
    content.innerHTML = "";
};

loadHomePage();

const buttons = document.querySelectorAll("nav button");

buttons[0].addEventListener("click", () => {
    reset();
    loadHomePage();
});

buttons[1].addEventListener("click", () => {
    reset();
    loadMenuPage();
});

buttons[2].addEventListener("click", () => {
    reset();
    loadContactPage();
});