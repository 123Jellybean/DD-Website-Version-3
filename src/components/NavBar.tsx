import React from "react";

const NavBar: React.FC = () => {
  const handleMenuClick = () => {
    // your menu toggle logic
  };

  const handleCloseNav = () => {
    // your overlay close logic
  };

  return (
    <div className="nav-bar" id="nav-bar">
      <a href="index.html">
        <div className="logo-top-left">
          <div className="small-logo">
            <img
              src="/IconsLogos/Dragon Dance Logo with Drop Shadow.png"
              width={150}
              height={150}
              alt="Logo of the Northeastern University Dragon and Lion Dance Troupe"
            />
          </div>
          <div className="logo-top-left-text">
            <h3 className="neu-logo-text">NORTHEASTERN UNIVERSITY</h3>
            <h3 className="dd-logo-text">Dragon & Lion Dance Troupe</h3>
            <h3 className="chinese-logo-text">東北大學舞龍舞獅團</h3>
          </div>
        </div>
      </a>

      {/* Horizontal navigation bar */}
      <div className="navBar" id="navBar">
        <a href="#book-a-show-header">Get in Touch</a>
        <a href="https://neudragonliondance.org/JoinUs.html#join-us-header">
          Join Us
        </a>
        <a href="JoinUs.html">Our Team</a>
        <a href="Gallery.html">Gallery</a>
        <a href="#about-us-header">About</a>
        <a href="index.html" style={{ color: "#FAAE58" }}>
          Home
        </a>
        <a href="#" className="icon" onClick={handleMenuClick}>
          <i className="fa fa-bars"></i>
        </a>
      </div>

      {/* Overlay navigation for mobile */}
      <div id="myNav" className="overlay">
        <a href="#" className="closebtn" onClick={handleCloseNav}>
          &times;
        </a>
        <div className="overlay-content">
          <a href="index.html" style={{ color: "#FAAE58" }}>
            Home
          </a>
          <a href="#about-us-header">About</a>
          <a href="Gallery.html">Gallery</a>
          <a href="JoinUs.html">Our Team</a>
          <a href="https://neudragonliondance.org/JoinUs.html#join-us-header">
            Join Us
          </a>
          <a href="#book-a-show-header">Get in Touch</a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
