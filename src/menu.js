const loadMenuPage = () => {
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Menu"

    const item1 = document.createElement("p");
    item1.textContent = "Pasta – $12";

    const item2 = document.createElement("p");
    item2.textContent = "Grilled Chicken – $15";

    const item3 = document.createElement("p");
    item3.textContent = "Caesar Salad – $9";

    content.appendChild(heading);
    content.appendChild(item1);
    content.appendChild(item2);
    content.appendChild(item3);
};

export default loadMenuPage;