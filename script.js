function buyNow(product) {
    let message = encodeURIComponent("Hi, I want to buy " + product);
    window.open("https://wa.me/919998484080?text=" + message);
}

function toggleMenu() {
    let menu = document.getElementById("navMenu");
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}