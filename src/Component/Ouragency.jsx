import React from "react";
import { useNavigate } from "react-router-dom";


function Ouragency() {

  const navigate = useNavigate();
  return (
   <section className="ouragency-real-estate"style={{maxWidth:"1200px"}}>
    <div className="ouragency-image-container">
      
    </div>
    <div className="ouragency-content">
      <h2>Stayhome Real Estate <br></br>Agency</h2>
      <p>A small river named Duden flows by their place and supplies<br></br> it with the necessary regelialia. It is a paradisematic country,<br></br> in which roasted parts of sentences fly into your mouth.</p>
      <p>Even the all-powerful Pointing has no control about the blind<br></br> texts it is an almost unorthographic life One day however<br></br> a small line of blind text by the name of Lorem Ipsum decided<br></br> to leave for the far World of Grammar.</p>
      <p>A small river named Duden flows by their place and supplies<br></br> it with the necessary regelialia. It is a paradisematic country,<br></br> in which roasted parts of sentences fly into your mouth.</p>
      <div className="ouragency-buttons">
      
        <button
            className="ouragency-blue"
            onClick={() => navigate("/homepagedetail")}
          >
            Book now
          </button>
       
          <button
            className="ouragency-orange"
            onClick={() => navigate("/contact")}
          >
            Contact us
          </button>
      </div>
    </div>
  </section>
  );
}

export default Ouragency;
