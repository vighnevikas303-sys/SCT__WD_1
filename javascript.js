const smallnav=document.querySelector(".smallnav");
const navliks=document.querySelector(".nav-links");
const links=document.querySelector(".nav-links li");

smallnav.addEventListener("click",() =>
{
    navliks.classList.toggle("open")
})