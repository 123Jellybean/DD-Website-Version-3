import React from "react";
import "../DragonDanceWebsite.css";
import { Footer } from "./Footer";

type Performance = {
  img: string;
  desc: string;
};

const RecentPerformances: React.FC = () => {
  const performances: Performance[] = [
    { img: "/GalleryPics/2023-4/John D O'Bryant School.jpg", desc: "Lion Dance Performance at John D. O'Bryant School of Mathematics and Science" },
    { img: "/GalleryPics/2023-4/Empower.png", desc: "Lion Dance Performance at NU Empower Annual Showcase" },
    { img: "/GalleryPics/2023-4/webp/BU TASA.webp", desc: "Dragon Dance Performance at BU TASA's Night Market: Treasures of Taiwan" },
  ];

  return (
    <>
      <section className="book-a-show-section">
        <h1>Recent Performances</h1>
        <div className="more-space-on-sides fade-in">
          {performances.map((p, i) => (
            <div className="responsive" key={i}>
              <div className="gallery">
                <a target="_blank" rel="noreferrer noopener" href={p.img}>
                  <img src={p.img} alt={p.desc} width={600} height={400} className="pic" />
                </a>
                <div className="desc">{p.desc}</div>
              </div>
            </div>
          ))}
          <div className="clearfix"></div>

          <div className="book-a-show-section">
            <div className="get-in-touch">
              <a rel="noreferrer noopener" href="/Gallery" className="center icon-link-color">
                <button
                  type="button"
                  className="button-style-long"
                  style={{ display: "block", margin: "0 auto" }}
                >
                  View Our Gallery
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default RecentPerformances;
