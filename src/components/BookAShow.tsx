import React from "react";

const BookAShow = () => {
  return (
    <section className="book-a-show-section">
      <h2 className="header fade-in" id="book-a-show-header">Book a Performance</h2>
      <p className="book-a-show-text fade-in">
        If you are looking to book us, <strong className="orange">please fill out the performance request form linked below.</strong> After reviewing your request, we will get back to you with our availability and discuss additional details and logistics (e.g. performance area / stage size, transportation, honorarium).
        <br /><br />
        Please don't hesitate to email us if you have any trouble accessing the form or have questions! We are also open to other inquiries!
      </p>

      <div className="get-in-touch">
        <a target="_blank" rel="noreferrer noopener" href="https://docs.google.com/forms/d/e/1FAIpQLSfX1gIh31fbr0Np1npWYoc0GYcgXmKBXF4sZ8-pAAuQclhMqA/viewform?usp=sf_link" className="center icon-link-color">
          <button type="button" className="button-style fade-in" style={{ display: "block", margin: "0 auto" }}>Get in Touch!</button>
        </a>
      </div>

      <h3 className="orange fade-in" style={{ textAlign: "center" }}>
        <i>We've had the honor of performing for...</i>
      </h3>
      <div style={{ margin: "-60px" }}></div>
      <img src={("../assets/IconsLogos/Client-Logos6.png")} alt="Logos of past clients" className="past-client-logos fade-in" style={{ margin: "auto" }} />

      <h1 className="fade-in">Our Calendar</h1>
      <div style={{ margin: "-30px" }}></div>
      <div className="calendar fade-in">
        <iframe 
          src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&bgcolor=%23be1e2e&showPrint=0&showTabs=0&showCalendars=0&title=Northeastern%20University%20Dragon%20%26%20Lion%20Dance%20Troupe&showTitle=0&src=NGlrNWZ1MTNhYmdjazhiaDM4bHZlbzRobGNAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ&color=%23F4511E" 
          style={{ borderWidth: 0 }} width="800" height="600" frameBorder="0" scrolling="no" loading="lazy">
        </iframe>
      </div>
    </section>
  );
};

export default BookAShow;
