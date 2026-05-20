const button = document.getElementById("hoverBtn");

button.addEventListener("mouseover", function () {
    button.style.backgroundColor = "green";
});

button.addEventListener("mouseout", function () {
    button.style.backgroundColor = "blue";
});