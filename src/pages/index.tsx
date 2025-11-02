import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import App from "../App";
import { Footer } from "../components/Footer";
import "./DragonDanceWebsite.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const HomePage: React.FC = () => {
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    // load Google Analytics
    const gtagScript = document.createElement("script");
    gtagScript.async = true;
    gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-Q23H8B6E32";
    document.head.appendChild(gtagScript);

    const gtagInline = document.createElement("script");
    gtagInline.innerHTML = `
			window.dataLayer = window.dataLayer || [];
			function gtag(){dataLayer.push(arguments);}
			gtag('js', new Date());
			gtag('config', 'G-Q23H8B6E32');
		`;
    document.head.appendChild(gtagInline);

    // load external site script (if you still need it)
    const ext = document.createElement("script");
    ext.src = "/DragonDanceWebsite.js";
    document.body.appendChild(ext);

    return () => {
      document.head.removeChild(gtagScript);
      document.head.removeChild(gtagInline);
      document.body.removeChild(ext);
    };
  }, []);

  return (
    <main id="main">
      <div className="input-color">
        <div
          className="color-box"
          style={{
            backgroundImage: "linear-gradient(Black, hsla(0, 0%, 0%, 0))",
          }}
        />
      </div>

      {/* TOP BAR */}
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
          </div>
        </a>

        <div className="logo-top-left-text">
          <h3 className="neu-logo-text">NORTHEASTERN UNIVERSITY</h3>
          <h3 className="dd-logo-text">Dragon &amp; Lion Dance Troupe</h3>
          <h3 className="chinese-logo-text">東北大學舞龍舞獅團</h3>
        </div>

        <div className="topnav">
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
          <span onClick={() => setOverlayOpen(true)}>
            <a href="#" className="icon" onClick={(e) => e.preventDefault()}>
              <i className="fa fa-bars" />
            </a>
          </span>
        </div>

        <div id="myNav" className={`overlay ${overlayOpen ? "open" : ""}`}>
          <a
            href="#"
            className="closebtn"
            onClick={(e) => {
              e.preventDefault();
              setOverlayOpen(false);
            }}
          >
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

      {/* TOP SECTION */}
      <div className="top-section" id="top-section">
        <div className="main-pic">
          <picture>
            <source
              srcSet="NEU Dragon Dance Performance.jpeg"
              type="image/webp"
              width="100%"
              // alt not valid on <source>
            />
            <img
              src="Dragon and Lion Dance Thumbnail Image.webp"
              width="100%"
              alt="A picture of a dragon dance performance by Northeastern University Dragon and Lion Dance Troupe"
            />
          </picture>
        </div>

        <div className="spacing-pic" />

        <div className="input-color">
          <div
            className="red-gradient"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(190,30,46,1) 0%, rgba(190,30,46,1) 24%, rgba(190,30,46,0.8744091386554622) 42%, rgba(190,30,46,0.6503195028011204) 60%, rgba(0,0,0,0) 100%)",
            }}
          >
            <div className="big-logo-text fade-in">
              <h2 className="big-neu-logo-text-mobile">
                NORTHEASTERN UNIVERSITY
              </h2>
              <h2 className="big-dd-logo-text-mobile">
                Dragon &amp; Lion Dance Troupe
              </h2>
              <h2 className="big-neu-logo-text">NORTHEASTERN UNIVERSITY</h2>
              <h2 className="big-dd-logo-text">
                Dragon &amp; Lion Dance Troupe
              </h2>
            </div>
          </div>

          <div className="midsize-screen-red-background" />
        </div>
      </div>

      {/* MAIN SECTION */}
      <div className="main-section">
        <div className="center">
          <a href="#about-us-header">
            <img
              className="arrow"
              id="arrow"
              src="IconsLogos/White Downward Arrow.png"
              width="115"
              alt="white down arrow"
            />
          </a>
        </div>

        <h2 className="header fade-in" id="about-us-header">
          About Us
        </h2>

        <div className="flex-container" id="about-us-section">
          <div className="about-us-pics flex-child">
            <br />
            <br />
            <img
              className="about-us-pic fade-in"
              src="zipzopzip.jpg"
              width="80%"
              alt="A picture of Northeastern Dragon Dance in a circle pose"
            />
            <img
              className="about-us-pic fade-in"
              src="GalleryPics/2023-4/webp/Mathworks.webp"
              width="80%"
              alt="Chinese Lion Dance performance by Northeastern University Dragon and Lion Dance Troupe"
            />
          </div>

          <div className="about-us-text flex-child fade-in">
            <p>
              We are a group of driven college students who spread Chinese
              culture through artful performances of traditonal Chinese Dragon
              Dance and Lion Dance.
              <br />
              <br />
              The Northeastern University Dragon and Lion Dance Troupe was
              founded in 2015 with the goal to spread Chinese culture and give
              the opportunity to learn, practice, and be apart of these
              traditions. Initially starting as solely a Dragon Dance troupe, we
              expanded to Lion Dance in 2021.
              <br />
              <br />
              Since then, we have grown to perform all over the Boston area,
              such as at different schools, companies and businesses, and
              cultural events, such as the 2022 and 2023 Asian American
              Festivals at Boston Common.
            </p>

            <p className="orange-text">
              <b>
                <i>
                  Thank you to{" "}
                  <a
                    className="orange-text white-hover"
                    target="_blank"
                    rel="noreferrer noopener"
                    href="https://www.yelp.com/biz/teriyaki-house-boston?utm_campaign=www_business_share_popup&utm_medium=copy_link&utm_source=(direct)"
                  >
                    Teriyaki House
                  </a>{" "}
                  for sponsoring us!
                  <br />
                  Check out their restaurant at 32 W Broadway, Boston MA.
                </i>
              </b>
            </p>

            <br />
            <a href="JoinUs.html">
              <button type="button" className="button-style fade-in">
                Our Team
              </button>
            </a>
          </div>
        </div>

        <div style={{ margin: -40 }} />

        {/* BOOK A SHOW */}
        <div className="book-a-show-section">
          <h2 className="header fade-in" id="book-a-show-header">
            Book a Performance
          </h2>
          <p className="book-a-show-text fade-in">
            If you are looking to book us,{" "}
            <strong className="orange">
              please fill out the performance request form linked below.
            </strong>{" "}
            After reviewing your request, we will get back to you with our
            availability and discuss additional details and logistics (e.g.
            performance area / stage size, transportation, honorarium).
            <br />
            <br />
            Please don't hesitate to email us if you have any trouble accessing
            the form or have questions! We are also open to other inquiries!
          </p>

          <div className="get-in-touch">
            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://docs.google.com/forms/d/e/1FAIpQLSfX1gIh31fbr0Np1npWYoc0GYcgXmKBXF4sZ8-pAAuQclhMqA/viewform?usp=sf_link"
              className="center icon-link-color"
            >
              <button
                type="button"
                className="button-style fade-in"
                style={{ display: "block", margin: "0 auto" }}
              >
                Get in Touch!
              </button>
            </a>

            <br />
            <br />
            <br />
            <h3 className="orange fade-in" style={{ textAlign: "center" }}>
              <i>We've had the honor of performing for...</i>
            </h3>

            <div style={{ margin: -60 }} />

            <img
              src="IconsLogos/Client-Logos6.png"
              alt="Logos of the companies Arc'teryx, Artists for Humanity, Phillips, Pfizer, Dell Technologies, Mathworks, Vertex Pharmaceuticals, and Gong Cha"
              className="past-client-logos fade-in"
            />

            <br />
            <br />
            <br />
            <br />
          </div>

          <h1 className="fade-in">Our Calendar</h1>
          <div style={{ margin: -30 }} />
          <div className="calendar fade-in">
            <iframe
              src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&bgcolor=%23be1e2e&showPrint=0&showTabs=0&showCalendars=0&title=Northeastern%20University%20Dragon%20%26%20Lion%20Dance%20Troupe&showTitle=0&src=NGlrNWZ1MTNhYmdjazhiaDM4bHZlbzRobGNAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ&color=%23F4511E"
              style={{ borderWidth: 0 }}
              width={800}
              height={600}
              frameBorder={0}
              scrolling="no"
              title="NEU Dragon & Lion Dance Calendar"
            />
            <br />
            <br />
          </div>
        </div>

        <div style={{ margin: -110 }} />

        <div className="book-a-show-section">
          <h1>Recent Performances</h1>
          <div className="more-space-on-sides fade-in">
            <div className="responsive">
              <div className="gallery">
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href="GalleryPics/2023-4/John D O'Bryant School.jpg"
                >
                  <img
                    src="GalleryPics/2023-4/John D O'Bryant School.jpg"
                    alt="Lion Dance Performance for Asian Night 2024 at John D. O'Bryant School of Mathematics and Science"
                    width={600}
                    height={400}
                    className="pic"
                  />
                </a>
                <div className="desc">
                  Lion Dance Performance at John D. O'Bryant School of
                  Mathematics and Science
                </div>
              </div>
            </div>

            <div className="responsive">
              <div className="gallery">
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href="GalleryPics/2023-4/Empower.png"
                >
                  <img
                    src="GalleryPics/2023-4/Empower.png"
                    alt="Lion Dance Performance at NU Empower Annual Showcase"
                    width={600}
                    height={400}
                    className="pic"
                  />
                </a>
                <div className="desc">
                  Lion Dance Performance at NU Empower Annual Showcase
                </div>
              </div>
            </div>

            <div className="responsive">
              <div className="gallery">
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href="GalleryPics/2023-4/BU TASA.jpg"
                >
                  <img
                    src="GalleryPics/2023-4/webp/BU TASA.webp"
                    alt="Dragon Dance Performance at BU TASA Night Market: Treasures of Taiwan"
                    width={600}
                    height={400}
                    className="pic"
                  />
                </a>
                <div className="desc">
                  Dragon Dance Performance at BU TASA's
                  <br />
                  Night Market: Treasures of Taiwan
                </div>
              </div>
            </div>

            <div className="clearfix" />

            <div className="book-a-show-section">
              <div className="get-in-touch">
                <a
                  rel="noreferrer noopener"
                  href="Gallery.html"
                  className="center icon-link-color"
                >
                  <button
                    type="button"
                    className="button-style-long"
                    style={{ display: "block", margin: "0 auto" }}
                  >
                    View Our Gallery
                  </button>
                </a>
                <br />
              </div>
            </div>
          </div>
          <div>
            {/* Other page content */}
            <Footer />
          </div>{" "}
        </div>
      </div>
    </main>
  );
};

export default HomePage;
