// Import CSS styles
import './DragonDanceWebsite.css';
import 'https://fonts.googleapis.com/css2?family=Raleway&display=swap';
import 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css';


// Open the overlay navigation (for small screens)
function openNav() {
  document.getElementById("myNav").style.width = "100%";
}

// Close the overlay navigation
function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}

// Toggle responsive class for the topnav (hamburger menu)
function myFunction() {
  const topBar = document.getElementById("top-bar");
  const topnav = topBar.querySelector(".topnav");

  if (topnav.className === "topnav") {
    topnav.className += " responsive";
  } else {
    topnav.className = "topnav";
  }
}
