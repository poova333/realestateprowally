


import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Ourproperty = ({ addToWishlist }) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all properties from backend
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/properties");
        if (!res.ok) throw new Error("Failed to fetch properties");
         
        const data = await res.json();
        setProperties(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // Scroll left/right
  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 350;
    if (!container) return;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Navigate to property details page
  const handleView = (propertyId) => {
    navigate(`/propertyview/${propertyId}`);
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading properties...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <section className="featured-properties section">
      <div className="container">
        <h1 style={{ fontSize: "38px", textAlign: "center", marginBottom: "70px" }}>
          Our Properties
        </h1>

        <div className="properties-slider">
          {/* LEFT BUTTON */}
          <button className="slider-btn slider-btn-left" onClick={() => scroll("left")}>
            <i className="fas fa-arrow-left"></i>
          </button>

          {/* PROPERTIES GRID */}
          <div className="properties-container" ref={scrollRef}>
            <div className="properties-grid">
              {properties.map((property) => (
                <div key={property._id} className="property-card">
                  {property.featured && <div className="featured-badge">Featured</div>}

                  {/* PROPERTY IMAGE */}
                  <div className="property-image">
                    <img
                      src={`http://localhost:5000/uploads/${property.image}`}
                      alt={property.title}
                      style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "6px" }}
                    />
                    <div className="property-actions">
                      <button
                        className="action-btn"
                        onClick={() => addToWishlist(property)}
                        title="Add to Wishlist"
                      ></button>
                      <button
                        className="action-btn"
                        onClick={() => handleView(property._id)}
                        title="View Details"
                      ></button>
                    </div>
                  </div>

                  {/* PROPERTY DETAILS */}
                  <div className="property-content">
                    <div className="property-price">{property.price}</div>
                    <h3 className="property-title">{property.title}</h3>
                    <span className="property-type">{property.type}</span>
                    <p className="property-location">{property.location}</p>

                    <div className="property-features">
                      <div className="feature">{property.beds || 0} Beds</div>
                      <div className="feature">{property.baths || 0} Baths</div>
                      <div className="feature">{property.area || 0} sq ft</div>
                    </div>

                    <div className="property-footer">
                      <button
                        className="view-isbutton"
                        onClick={() => handleView(property._id)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT BUTTON */}
          <button className="slider-btn slider-btn-right" onClick={() => scroll("right")}>
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ourproperty;
