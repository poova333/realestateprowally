

import React from "react";
import { Link } from "react-router-dom";

const HomePagedetail = () => {
  const properties = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
      title: "Countryside Modern Lake View",
      location: "New Jersey",
      price: "$50K",
      beds: 2,
      baths: 2,
      area: "2000",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600",
      title: "Gorgeous Apartment Building",
      location: "Canada",
      price: "$1,000,000",
      beds: 3,
      baths: 2,
      area: "3000",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600",
      title: "Sky Pool Villa House for Sale",
      location: "Los Angeles",
      price: "$1,500",
      beds: 3,
      baths: 2,
      area: "1800",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600",
      title: "The Most Luxurious Fitted Selling",
      location: "Claremont, California",
      price: "$312,000",
      beds: 3,
      baths: 2,
      area: "1800",
    },
    {
      id: 5,
      image:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600",
      title: "The Most Luxurious Office for Sale",
      location: "Toronto, Canada",
      price: "$550,000",
      beds: 2,
      baths: 1,
      area: "1200",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600",
      title: "Three Bedrooms Room",
      location: "Vancouver, Canada",
      price: "$300,000",
      beds: 3,
      baths: 2,
      area: "1500",
    },
  ];

  return (
    <div>
      {/* Top Banner */}
      <div
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "100px 20px",
          textAlign: "center",
          color: "white",
          borderRadius: "10px",
          margin: "20px",
        }}
      >
        <h1 style={{ fontSize: "42px", fontWeight: "bold" }}>
          Explore Beautiful Properties in Canada
        </h1>
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Discover your dream home across Canadian cities.
        </p>
        <Link to="/contact">
          <button
            style={{
              padding: "12px 30px",
              fontSize: "18px",
              backgroundColor: "#007BFF",
              border: "none",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Contact Us
          </button>
        </Link>
      </div>

      {/* Property Cards Grid (2 rows × 3 columns fixed) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
      >
        {properties.map((property) => (
          <div
            key={property.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              background: "#fff",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={property.image}
              alt={property.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                {property.title}
              </h3>
              <p style={{ margin: "5px 0", color: "#555" }}>
                📍 {property.location}
              </p>
              <p style={{ margin: "5px 0", fontWeight: "bold", color: "green" }}>
                {property.price}
              </p>
              <p style={{ margin: "5px 0", color: "#777" }}>
                {property.beds} Beds • {property.baths} Baths • {property.area} sq ft
              </p>
              <button
                style={{
                  marginTop: "10px",
                  padding: "8px 20px",
                  background: "#007BFF",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Contact us
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePagedetail;

