

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PropertyView = ({ addToWishlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Fetch single property by ID
  useEffect(() => {
  const fetchProperty = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/properties/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch property details");
      }

      const data = await response.json();
      setProperty(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchProperty();
}, [id]);


  const handlePayment = () => {
    navigate("/payment", { state: { property } });
  };

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "100px" }}>Loading property...</p>;

  if (error)
    return <h2 style={{ textAlign: "center", marginTop: "100px" }}>{error}</h2>;

  if (!property) return null;

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "100px auto 0 auto",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "10px 15px",
          border: "none",
          backgroundColor: "#333",
          color: "#fff",
          cursor: "pointer",
          borderRadius: "5px",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          alignItems: "flex-start",
        }}
      >
        {/* LEFT COLUMN */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
            maxWidth: "540px",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
            padding: "24px",
            marginBottom: "30px",
          }}
        >
          <img
          
                  src={`http://localhost:5000/uploads/${property.image}`}
                  width="60"
                  height="40"
                  alt={property.title}
                 style={{
              width: "100%",
            borderRadius: "10px",
             marginBottom: "18px",
             objectFit: "cover",
               height: "400px",
             }}
                
          />

          {/* <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "10px",
            }}
          >
            {property.gallery?.slice(0, 4).map((img, index) => (
              <img
                key={index}
               src={`http://localhost:5000/uploads/${property.image}`}
                alt={`Thumbnail ${index}`}
                style={{
                  width: "100%",
                  height: "130px",
                  objectFit: "cover",
                  borderRadius: "5px",
                  cursor: "pointer",
                  border: "1.5px solid #eee",
                }}
              />
            ))}
          </div> */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '10px',
                      }}
                    >
                      {property.smallImages.map((img, i) => (
                                <img
                                  key={i}
                                  src={`http://localhost:5000/uploads/${img}`}
                                  alt={`Thumbnail ${i}`}
                                  
                          style={{
                            width: '100%',
                            height: '130px',
                            objectFit: 'cover',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            border: '1.5px solid #eee',
                          }}
                        />
                      ))}
                    </div>

        </div>

        {/* RIGHT COLUMN */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
            maxWidth: "540px",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 2px 16px rgba(0,0,0,0.10)",
            padding: "32px 28px",
            marginBottom: "30px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2 style={{ marginBottom: "10px", fontSize: "2rem", fontWeight: 700 }}>
            {property.title}
          </h2>
          <p
            style={{
              color: "#888",
              marginBottom: "15px",
              fontSize: "1.1rem",
            }}
          >
            <i
              className="fas fa-map-marker-alt"
              style={{ marginRight: "6px", color: "#e74c3c" }}
            ></i>
            {property.location}
          </p>

          <div
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              marginBottom: "18px",
              color: "#28a745",
            }}
          >
            {property.price}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "10px",
              background: "#f7f7f7",
              borderRadius: "8px",
              padding: "15px 10px",
              marginBottom: "18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="fas fa-bed" style={{ color: "#007bff" }}></i>
              <span>{property.beds} Beds</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="fas fa-bath" style={{ color: "#28a745" }}></i>
              <span>{property.baths} Baths</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="fas fa-ruler-combined" style={{ color: "#ffc107" }}></i>
              <span>{property.area} sq ft</span>
            </div>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <h3
              style={{
                marginBottom: "8px",
                fontSize: "1.15rem",
                color: "#007bff",
              }}
            >
              Property Details
            </h3>
            <p style={{ margin: 0 }}>
              <strong>Type:</strong> {property.type}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Description:</strong> {property.description}
            </p>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <h3
              style={{
                marginBottom: "8px",
                fontSize: "1.15rem",
                color: "#007bff",
              }}
            >
              Features
            </h3>
            <ul style={{ paddingLeft: "18px", margin: 0 }}>
              {property.features?.split(",").map((feature, idx) => (
                <li key={idx} style={{ marginBottom: "4px" }}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
            <button
              onClick={() => addToWishlist(property)}
              style={{
                padding: "10px 20px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Add to Cart
            </button>
            <button
              onClick={handlePayment}
              style={{
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Buy Now
            </button>
          </div>
<div style={{ marginTop: "22px" }}>
  <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
    Share this property:
  </p>

  <div style={{ display: "flex", gap: "18px", fontSize: "1.5rem" }}>
    {/* Facebook */}
    <a
      href="https://facebook.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#3b5998" }}
    >
      <i className="fab fa-facebook-f"></i>
    </a>

    {/* Twitter */}
    <a
      href="https://twitter.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#1da1f2" }}
    >
      <i className="fab fa-twitter"></i>
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#0077b5" }}
    >
      <i className="fab fa-linkedin-in"></i>
    </a>

    {/* WhatsApp */}
    <a
      href="https://wa.me/?text=Check this property!"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#25d366" }}
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  </div>
</div>




        </div>
        
      </div>
    </div>
  );
};

export default PropertyView;
