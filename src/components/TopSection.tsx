import React from "react";
import "../DragonDanceWebsite.css";

const TopSection = () => {
  return (
    <div className="top-section">
      <div className="main-pic">
        <img src="/TopSectionPics/Dragon Dance Performance at Boston Chinatown.jpg" alt="Dragon Dance Performance" width="100%" />
      </div>
      <div className="input-color">
        <div className="red-gradient">
          <div className="big-logo-text fade-in">
            <h2 className="big-neu-logo-text-mobile">NORTHEASTERN UNIVERSITY</h2>
            <h2 className="big-dd-logo-text-mobile">Dragon & Lion Dance Troupe</h2>
            <h2 className="big-neu-logo-text">NORTHEASTERN UNIVERSITY</h2>
            <h2 className="big-dd-logo-text">Dragon & Lion Dance Troupe</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopSection;
