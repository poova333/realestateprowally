// TestimonialSlider.jsx
import React from "react";
import Slider from "react-slick";


const testimonials = [
  {
    name: "Jeff Freshman",
    role: "Artist",
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    image: "https://c8.alamy.com/comp/PG55RP/portrait-of-a-successful-business-man-isolated-on-white-PG55RP.jpg"
  },
  {
    name: "Sarah L.",
    role: "Designer",
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    image: "data:image/jpeg;base64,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"
  },
  {
    name: "Robert M.",
    role: "Developer",
    quote: "Far far away, behind the word mountains,far from the countries Vokalia and Consonantia.",
    image: "https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwcGVyc29ufGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000"
  },
  {
    name: "Emily F.",
    role: "Writer",
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVyc29ufGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000"
  },
  {
    name: "Daniel W.",
    role: "Photographer",
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    image: "https://static.vecteezy.com/system/resources/thumbnails/046/295/376/small_2x/portrait-half-body-of-a-young-happy-man-confidently-smiling-in-a-casual-studio-setup-isolate-him-against-a-random-color-background-for-a-striking-visual-impact-photo.jpg"
  },
  {
    name: "Emma B.",
    role: "Chef",
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuXkP0pXja3Bh2nN9Cye2SmTrWkkglh3m9CQ&s"
  },
];

const TestimonialSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    centerMode: true,
    centerPadding: "0",
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    arrows: false,
   responsive: [
  {
    breakpoint: 768,
    settings: {
      centerMode: false,
      slidesToShow: 2,
    },
  },
  {
    breakpoint: 425,
    settings: {
      centerMode: false,
      slidesToShow: 1,
      
    },
  },
    {
        breakpoint: 320,
        settings: {
          centerMode: false,
          slidesToShow: 1,
        },
      }
],

  };

  return (
    <section className="testimonial-section">
      <h4 className="subtitle">READ TESTIMONIALS</h4>
      <h2 className="title">What Client Says</h2>
      <div className="slider-container">
        <Slider {...settings}>
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <img src={item.image} alt={item.name} className="testimonial-img" />
              <p className="testimonial-quote">
                <i className="fa fa-quote-left"></i> {item.quote}
              </p>
              <h4 className="testimonial-name">{item.name}</h4>
              <p className="testimonial-role">{item.role}</p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TestimonialSlider;
