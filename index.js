const input = document.querySelector(".search-box input");
const cards = document.querySelectorAll(".card");
const menutoggle = document.querySelector(".menutoggle");
const navlinks = document.querySelector("nav ul");

input.addEventListener("keyup",function () {
    const value = input.value.toLowerCase();
    cards.forEach(function (card) {
        const name = card.getAttribute("data-name").toLowerCase();
        if (name.includes(value)) {
            card.style.display = "block";
            
        } else {
            card.style.display = "none";
        }
    })
})
menutoggle.addEventListener("click", function () {
    navlinks.classList.toggle("active")
    
})