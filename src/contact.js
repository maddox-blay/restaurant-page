const loadContactPage = () => {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const address = document.createElement("p");
  address.textContent = "123 Main Street, Accra, Ghana";

  const phone = document.createElement("p");
  phone.textContent = "Phone: +233 20 000 0000";

  const email = document.createElement("p");
  email.textContent = "Email: hello@bellaskitchen.com";

  content.appendChild(heading);
  content.appendChild(address);
  content.appendChild(phone);
  content.appendChild(email);
};

export default loadContactPage;