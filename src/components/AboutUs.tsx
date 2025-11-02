import React from "react";

const AboutUs = () => {
  return (
    <section id="about-us-section" className="flex-container">
      <div className="about-us-pics flex-child">
        <br /><br />
        <img src={("../assets/GalleryPics/zipzopzip.webp")} className="about-us-pic fade-in" width="80%" alt="Northeastern Dragon Dance in a circle pose" />
        <img src={("../assets/GalleryPics/2023-4/webp/Mathworks.webp")} className="about-us-pic fade-in" width="80%" alt="Chinese Lion Dance performance by Northeastern University Dragon and Lion Dance Troupe" />
      </div>

      <div className="about-us-text flex-child fade-in">
        <p>
          We are a group of driven college students who spread Chinese culture through artful performances of traditional Chinese Dragon Dance and Lion Dance.
          <br /><br />
          The Northeastern University Dragon and Lion Dance Troupe was founded in 2015 with the goal to spread Chinese culture and give the opportunity to learn, practice, and be a part of these traditions. Initially starting as solely a Dragon Dance troupe, we expanded to Lion Dance in 2021.
          <br /><br />
          Since then, we have grown to perform all over the Boston area, such as at different schools, companies and businesses, and cultural events, such as the 2022 and 2023 Asian American Festivals at Boston Common.
        </p>
        <p className="orange-text">
          <b><i>
            Thank you to 
            <a className="orange-text white-hover" target="_blank" rel="noreferrer noopener" href="https://www.yelp.com/biz/teriyaki-house-boston?utm_campaign=www_business_share_popup&utm_medium=copy_link&utm_source=(direct)"> Teriyaki House </a>
            for sponsoring us!
            <br />
            Check out their restaurant at 32 W Broadway, Boston MA.
          </i></b>
        </p>
        <br />
        <a href="/JoinUs">
          <button type="button" className="button-style fade-in">Our Team</button>
        </a>
      </div>
    </section>
  );
};

export default AboutUs;
