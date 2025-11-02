import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bottom-section">
      <div className="flex-container-2">
        <div className="join-our-team-section flex-child">
          <a href="#join-us-header" className="link-color">
            <h3 className="italic-header">JOIN OUR TEAM!</h3>
          </a>
          <p className="bottom-section-text">
            Northeastern University students are welcome to join, no experience necessary!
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
                alt="YouTube Icon"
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

      <div className="bottom-credits-section">
        <p className="credits">
          Ⓒ NEU Dragon &#38; Lion Dance 2024 | Hosted on{" "}
          <a
            target="_blank"
            rel="noreferrer"
            className="serena-ng"
            href="https://github.com/NEUDragonDance/NEUDragonLionDance"
          >
            GitHub
          </a>{" "}
          | Built by{" "}
          <a
            target="_blank"
            rel="noreferrer"
            className="serena-ng"
            href="https://www.serenang.com/"
          >
            Serena Ng
          </a>
        </p>
      </div>
    </footer>
  );
};
