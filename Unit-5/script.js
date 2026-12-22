// Show a greeting when the visitor clicks the button.
const messageButton = document.getElementById("messageButton");

messageButton.addEventListener("click", function () {
    document.getElementById("message").textContent =
        "Thank you for visiting my portfolio!";
});
