"use client"; // if using Next.js

import { useEffect } from "react";
import { Footer } from "../components/Footer";

const Gallery = () => {
  //   useEffect(() => {
  //     // Google Analytics
  //     const script = document.createElement("script");
  //     script.async = true;
  //     script.src = "https://www.googletagmanager.com/gtag/js?id=G-Q23H8B6E32";
  //     document.head.appendChild(script);

  // //     window.dataLayer = window.dataLayer || [];
  // //     function gtag(...args: any[]) {
  // //       window.dataLayer.push(args);
  // //     }
  // //     gtag("js", new Date());
  // //     gtag("config", "G-Q23H8B6E32");

  // //     // Optional: load your existing JS file (DragonDanceWebsite.js)
  // //     const jsScript = document.createElement("script");
  // //     jsScript.src = "/DragonDanceWebsite.js";
  // //     document.body.appendChild(jsScript);

  // //     return () => {
  // //       document.head.removeChild(script);
  // //       document.body.removeChild(jsScript);
  // //     };
  // //   }, []);

  // //   const openNav = () => {
  // //     const nav = document.getElementById("myNav");
  // //     if (nav) nav.style.width = "100%";
  // //   };

  // //   const closeNav = () => {
  // //     const nav = document.getElementById("myNav");
  // //     if (nav) nav.style.width = "0%";
  // //   };

  return (
    <main id="main">
      {/* Black gradient from top */}
      <div className="input-color">
        <div
          className="color-box"
          style={{
            backgroundImage: "linear-gradient(black, hsla(0, 0%, 0%, 0))",
          }}
        ></div>
      </div>

      {/* Top Bar */}
      <div className="top-bar" id="top-bar">
        <a href="index.html">
          <div className="logo-top-left">
            <div className="small-logo">
              <img
                src="IconsLogos/Dragon Dance Logo with Drop Shadow.png"
                width={150}
                height={150}
                alt="Logo of the Northeastern University Dragon and Lion Dance Troupe"
              />
            </div>
            <div className="logo-top-left-text">
              <h3 className="neu-logo-text">NORTHEASTERN UNIVERSITY</h3>
              <h3 className="dd-logo-text">Dragon &#38; Lion Dance Troupe</h3>
              <h3 className="chinese-logo-text">東北大學舞龍舞獅團</h3>
            </div>
          </div>
        </a>

        {/* Top Navigation */}
        <div className="topnav">
          <a href="https://neudragonliondance.org/index.html#book-a-show-header">
            Get in Touch
          </a>
          <a href="https://neudragonliondance.org/JoinUs.html#join-us-header">
            Join Us
          </a>
          <a href="JoinUs.html">Our Team</a>
          <a href="Gallery.html" style={{ color: "#FAAE58" }}>
            Gallery
          </a>
          <a href="https://neudragonliondance.org/index.html#about-us-header">
            About
          </a>
          <a href="index.html">Home</a>
          {/* <span onClick={openNav}>
            <a href="javascript:void(0);" className="icon">
              <i className="fa fa-bars"></i>
            </a>
          </span> */}
        </div>

        {/* Overlay Menu */}
        <div id="myNav" className="overlay">
          {/* <a href="javascript:void(0)" className="closebtn" onClick={closeNav}>
            &times;
          </a> */}
          <div className="overlay-content">
            <a href="index.html">Home</a>
            <a href="index.html">About</a>
            <a href="Gallery.html" style={{ color: "#FAAE58" }}>
              Gallery
            </a>
            <a href="JoinUs.html">Our Team</a>
            <a href="https://neudragonliondance.org/JoinUs.html#join-us-header">
              Join Us
            </a>
            <a href="https://neudragonliondance.org/index.html#book-a-show-header">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Gallery Header */}
        <h2 className="header fade-in" id="gallery-header">
          Gallery
        </h2>
        <p className="gallery-text fade-in">
          Since our founding in 2015, we have grown to perform all over the
          Boston area, such as at different schools, companies and businesses,
          and cultural events, including opening for the 2022 and 2023 Asian
          American Festival at Boston Common.
          <br />
          <br />
          Check out our YouTube channel to watch some of our past performances!
        </p>

        <div className="get-in-touch fade-in">
          <a
            target="_blank"
            rel="noreferrer noopener"
            href="https://www.youtube.com/@neudragonliondance"
            className="center icon-link-color"
          >
            <button
              type="button"
              className="button-style-long"
              style={{ display: "block", margin: "0 auto" }}
            >
              Watch Performances
            </button>
          </a>
          <br />
          <div className="center">
            <a href="#2023-24-performances">
              <img
                className="arrow"
                id="arrow"
                src="IconsLogos/White Downward Arrow.png"
                width={115}
                alt="white down arrow"
              />
            </a>
          </div>
          <br />
          <br />
          <div className="big-team-pic-section center">
            <img
              src="GalleryPics/OtherPics/Walking-Full-Width.webp"
              alt="A team picture of Northeastern University Dragon and Lion Dance Troupe"
              className="big-full-width-pic"
            />
          </div>
          <br />
          <br />
          <br />
          <br />
        </div>

        {/* You can now continue converting the gallery images dynamically, e.g., mapping through an array */}
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        <div className="flex-container-2">
          <div className="join-our-team-section flex-child">
            <a
              href="https://neudragonliondance.org/JoinUs.html#join-us-header"
              className="link-color"
            >
              <h3 className="italic-header">JOIN OUR TEAM!</h3>
            </a>
            <p className="bottom-section-text">
              Northeastern University students are welcome to join, no
              experience necessary!
            </p>
          </div>

          <div className="flex-child">
            <div className="icon-div">
              <a
                target="_blank"
                rel="noreferrer"
                className="icon icon-link-color"
                href="https://www.instagram.com/neudragonliondance/"
              >
                <img
                  src="IconsLogos/instagram-icon.png"
                  width={60}
                  alt="Instagram Icon"
                />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                className="icon icon-link-color"
                href="https://www.facebook.com/NEUDragonLionDance"
              >
                <img
                  src="IconsLogos/facebook-icon.png"
                  width={63}
                  alt="Facebook Icon"
                />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                className="icon icon-link-color"
                href="https://www.youtube.com/@neudragonliondance"
              >
                <img
                  src="IconsLogos/youtube-icon.png"
                  width={66}
                  alt="Youtube Icon"
                />
              </a>
              <a
                target="_blank"
                rel="noreferrer"
                className="icon icon-link-color"
                href="mailto:neu.dragondance@gmail.com"
              >
                <img
                  src="IconsLogos/mail-icon.png"
                  width={66}
                  alt="Email Icon"
                />
              </a>
            </div>
            <div className="email">
              <p className="hover-orange">
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-color"
                  href="mailto:neu.dragondance@gmail.com"
                >
                  neu.dragondance@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
};

export default Gallery;
