//target our Hamburger HTML element
const menuToggle = document.getElementById("menuToggle");
const menu = document.querySelector(".nav-links");

//add a click event handler
menuToggle.addEventListener("click", function(){
	
	menu.classList.toggle("active");
	
});