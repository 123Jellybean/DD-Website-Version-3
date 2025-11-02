import React, { useState } from "react";
import "./DragonDanceWebsiteStyles.css"; // Import your CSS
import { Footer } from "../components/Footer";

const OurTeam: React.FC = () => {
  const [navOpen, setNavOpen] = useState(false);

  const toggleNav = () => setNavOpen(!navOpen);
  const closeNav = () => setNavOpen(false);

  return (
    <main id="main">
      {/* Color overlay */}
      <div className="input-color">
        <div
          className="color-box"
          style={{
            backgroundImage: "linear-gradient(black, hsla(0, 0%, 0%, 0))",
          }}
        ></div>
      </div>

      {/* Top Bar / Navbar */}
      <div className="top-bar" id="top-bar">
        <a href="/">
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

        {/* Horizontal navbar */}
        <div className="topnav">
          <a href="https://neudragonliondance.org/index.html#book-a-show-header">
            Get in Touch
          </a>
          <a href="#join-us-header">Join Us</a>
          <a href="/our-team" style={{ color: "#FAAE58" }}>
            Our Team
          </a>
          <a href="/gallery">Gallery</a>
          <a href="https://neudragonliondance.org/index.html#about-us-header">
            About
          </a>
          <a href="/">Home</a>
          <span>
            <a href="#" className="icon" onClick={toggleNav}>
              <i className="fa fa-bars"></i>
            </a>
          </span>
        </div>

        {/* Overlay menu */}
        {navOpen && (
          <div id="myNav" className="overlay">
            <a href="#" className="closebtn" onClick={closeNav}>
              &times;
            </a>
            <div className="overlay-content">
              <a href="/">Home</a>
              <a href="/">About</a>
              <a href="/gallery">Gallery</a>
              <a href="#our-team-header" style={{ color: "#FAAE58" }}>
                Our Team
              </a>
              <a href="#join-us-header">Join Us</a>
              <a href="https://neudragonliondance.org/index.html#book-a-show-header">
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Our Team Section */}
      <h2 className="header fade-in" id="our-team-header">
        Our Team
      </h2>
      <p className="book-a-show-text fade-in">
        We are a Boston-based non-profit student performance group spreading
        Chinese culture through artful performances of traditional Chinese
        Dragon Dance and Lion Dance.
        <br />
        <br />
        We value teamwork and giving unique learning opportunities for Chinese
        traditions. We also strive to give back to the community through our
        performances for notable causes and events!
      </p>

      <a
        rel="noreferrer noopener"
        href="#join-us-header"
        className="center icon-link-color"
      >
        <button
          type="button"
          className="button-style-long fade-in"
          style={{ display: "block", margin: "0 auto" }}
        >
          Join the Team!
        </button>
      </a>

      <div className="big-team-pic-section center fade-in">
        <img
          src="GalleryPics/OtherPics/2023-24-Team-Pic.jpg"
          alt="A team picture of Northeastern University Dragon and Lion Dance Troupe"
          className="big-team-pic"
        />
      </div>

      <h1 className="fade-in">Executive Board</h1>
      <div className="more-space-on-sides fade-in-2">
        {/* Example Member */}
        <div className="responsive-team-pic">
          <div className="team-gallery">
            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://www.linkedin.com/in/liangva/"
            >
              <img
                src="MemberPics/2024-25/webp/2024-25-Vanessa-Liang.webp"
                width={600}
                height={400}
                className="team-pic"
                alt="Vanessa Liang, President of Northeastern University Dragon and Lion Dance Troupe"
              />
            </a>
            <div className="desc">
              <p className="position">President</p>
              <p className="name">
                Vanessa Liang
                <br />
                梁绮錡
              </p>
            </div>
          </div>
        </div>

        {/* Add the rest of members here using the same pattern */}
      </div>

      {/* Join Us Section */}
      <h2 className="header fade-in" id="join-us-header">
        Join Us
      </h2>
      <div
        className="flex-container-no-background fade-in"
        id="join-us-section"
      >
        <div className="join-us-pics flex-child">
          <br />
          <br />
          <br />
          <img
            className="about-us-pic"
            src="GalleryPics/2021-2/Final Pose Practice in Cabot.jpg"
            width="90%"
            alt="Dragon dance practice at Cabot Physical Education Center at Northeastern University"
          />
          <img
            className="about-us-pic"
            src="GalleryPics/2021-2/MIT Lion Dance Practice 2022.jpeg"
            width="90%"
            alt="Joint lion dance practice with Northeastern University and MIT Lion Dance"
          />
        </div>
        <div className="about-us-text flex-child">
          <p>
            Interested in joining? All Northeastern Students are welcome!
            <br />
            Members may participate in any combination of Dragon Dance, Lion
            Dance, and Instruments (e.g. drum, gong, cymbals).
            <br />
            <br />• No experience necessary (we teach starting at basics)
            <br />• Weekly practices for Dragon Dance and Lion Dance
            <br />• Cool performance opportunities!
            <br />• Very fun people and social outings :)
          </p>
          <p>_________</p>
          <p className="lightweight-font orange">
            <b>
              Summer practices are scheduled based on performance requests and
              member availability. Weekly practices will resume as usual in the
              fall.
              <br />
              <br />
              Typically, Dragon Dance practices are held on Sunday nights and
              Lion Dance practices on Saturday nights on campus.
            </b>
          </p>
          <p>
            <i>
              Fill out the interest form for email updates on future practices
              and interest meetings and let us know if you have any questions!
            </i>
          </p>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://forms.gle/7nPhgKErYHJ48sDY6"
          >
            <button type="button" className="button-style-long">
              2024-25 Interest Form
            </button>
          </a>
        </div>
      </div>

      {/* Google Calendar */}
      <h1 className="fade-in">Our Calendar</h1>
      <div className="calendar fade-in">
        <iframe
          src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&bgcolor=%23be1e2e&showPrint=0&showTabs=0&showCalendars=0&title=Northeastern%20University%20Dragon%20%26%20Lion%20Dance%20Troupe&showTitle=0&src=NGlrNWZ1MTNhYmdjazhiaDM4bHZlbzRobGNAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ&color=%23F4511E"
          style={{ borderWidth: 0 }}
          width={800}
          height={600}
          frameBorder={0}
          scrolling="no"
          title="NEU Dragon & Lion Dance Troupe Calendar"
        ></iframe>
      </div>

      {/* Footer */}
      <div>
        <Footer />
      </div>
    </main>
  );
};

export default OurTeam;