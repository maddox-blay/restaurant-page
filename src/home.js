const loadHomePage = () => {
    const content = document.getElementById("content");

    const heading = document.createElement("h1");
    heading.textContent = "Welcome to Maddox's kitchen.";

    const description = document.createElement("p");
    description.textContent = "A cozy place for homemade meals made with lots of love";

    const hours = document.createElement("p");
    hours.textContent = "Open Monday – Saturday, 9am to 10pm."

    content.appendChild(heading);
    content.appendChild(description);
    content.appendChild(hours);
};

export default loadHomePage;