const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", function(){
    nav.classList.toggle("active");

    const otvoreno = nav.classList.contains("active");
    menu.setAttribute("aria-expanded", otvoreno);
});