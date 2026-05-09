import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const agents = [
  {
    name: "James Stallon",
    properties: 10,
    img: "/public/image-1/team-1.jpg"
  },
  {
    name: "Emily Smith",
    properties: 12,
    img: "/public/image-1/team-2.jpg"
  },
  {
    name: "Michael Lee",
    properties: 8,
    img: "/public/image-1/team-3.jpg"
  },
  {
    name: "Sophia Brown",
    properties: 15,
    img: "/public/image-1/team-4.jpg"
  },
  {
    name: "John Doe",
    properties: 9,
    img: "/public/image-1/person_3.jpg"
  },
  {
    name: "Sarah Johnson",
    properties: 11,
    img: "/public/image-1/team-2.jpg"
  }
];

const AgentSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    speed: 600,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 2 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1 }
      },
       {
        breakpoint: 425,
        settings: { slidesToShow: 1, slidesToScroll: 1 }
      },
    ]
  };

  return (
    <section className="agent-slider-section">
      <h2 className="section-title">Our Agents</h2>
      <Slider {...settings}>
        {agents.map((agent, index) => (
          <div className="agent-card" key={index}>
            <div
              className="agent-img"
              style={{ backgroundImage: `url(${agent.img})` }}
            >
              <span className="agent-label">I'm an agent</span>
            </div>
            <div className="agent-info">
              <h3>{agent.name}</h3>
              <p>Listing — <strong>{agent.properties} Properties</strong></p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default AgentSlider;
