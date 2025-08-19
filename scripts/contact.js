// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

document.addEventListener("DOMContentLoaded", () => {
  const submitBtn = document.getElementById("submit-button");
  const contactSection = document.querySelector(".contact");

  if (!submitBtn || !contactSection) return;

  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();

    contactSection.innerHTML = "";

    const msg = document.createElement("p");
    msg.textContent = "Thank you for your message";
    msg.classList.add("large-text");

    contactSection.appendChild(msg);
  });
});