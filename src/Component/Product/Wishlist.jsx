import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Wishlist = ({ wishlistItems, removeFromWishlist }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = Array.isArray(wishlistItems) ? wishlistItems : [];

  // Calculate price safely
  const subtotal = items.reduce((total, item) => {
    const priceValue = parseFloat(item.price?.replace(/[^0-9.]/g, "")) || 0;
    return total + priceValue;
  }, 0);

  const gstAmount = subtotal * 0.18;
  const totalPayment = subtotal + gstAmount;

  // Navigate to checkout - requires login
    const handlePayment = () => {
    navigate("/checkout-auth", { 
      state: { 
        returnTo: location.pathname, 
        totalPayment,
        items,
        propertyTypes: items.map((p) => p.type), // added
      } 
    });
  };
  const handleHome = () => navigate("/");

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="page-header">
          <Link to="/" className="back-btn" style={{ marginTop: "100px" }}>
            Back to Home
          </Link>

          <h1 style={{ textAlign: "center", color: "blue", marginTop: "50px" }}>
            My Cart
          </h1>

          <p>{items.length} properties saved</p>
        </div>

        {/* ---------- EMPTY WISHLIST ---------- */}
        {items.length === 0 ? (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty</h2>
            <p>Start adding properties you love to see them here</p>
            <Link to="/properties" className="btn">Browse Properties</Link>
          </div>
        ) : (
          <>
            {/* ---------- TABLE ---------- */}
            <div className="wishlist-table">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Price</th>
                    <td>Type</td>
                    <th>Features</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((property) => (
                    <tr key={property.id}>
                      <td>
                        <img 
                          src={`http://localhost:5000/uploads/${property.image}`} 
                          width="60" height="40" style={{ borderRadius: "6px" }} 
                          alt="property" 
                        />
                      </td>

                      <td 
                        style={{ color: "#28a745", cursor: "pointer" }} 
                        onClick={() => navigate(`/propertyview/${property.id}`)}
                      >
                        {property.title}
                      </td>

                      <td>{property.location}</td>
                      <td>{property.price}</td>
                      <td>{property.type}</td>
                      <td>
                        {property.beds} beds / {property.baths} baths / {property.area} sq ft
                      </td>

                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => removeFromWishlist(property.id)}
                          style={{ marginLeft: "10px" }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ---------- SUMMARY / TOTAL ---------- */}
            <div className="summary-details" style={{ marginTop: "40px" }}>
              <h1>Cart Detail</h1>

              <div className="summary-item">
                <span>Total Properties:</span>
                <span>{items.length}</span>
              </div>

              <div className="summary-item">
                <span>Subtotal:</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>

              <div className="summary-item">
                <span>GST (18%):</span>
                <span>${gstAmount.toLocaleString()}</span>
              </div>

              <div className="summary-item total">
                <strong>Total Payment:</strong>
                <strong>${totalPayment.toLocaleString()}</strong>
              </div>

              <button 
                className="btn btn-primary"
                style={{ marginTop: "15px", marginRight: "10px" }}
                onClick={handlePayment}
              >
                Proceed to Payment
              </button>

              <button 
                className="btn btn-secondary" 
                style={{ marginTop: "15px" }} 
                onClick={handleHome}
              >
                Continue Shopping
              </button>

              {/* ---------- SAFE CHECKOUT ---------- */}
              <div className="safe-checkout">
                <h3>GUARANTEED <span className="safe-text">SAFE</span> CHECKOUT</h3>

                <div className="payment-icons">
                  <img src="https://img.icons8.com/color/64/visa.png" alt="Visa" />
                  <img src="https://img.icons8.com/color/64/mastercard.png" alt="Mastercard" />
                  <img src="https://img.icons8.com/color/64/paypal.png" alt="PayPal" />
                  <img src="https://img.icons8.com/color/64/amex.png" alt="Amex" />
                  <img src="https://img.icons8.com/color/64/discover.png" alt="Discover" />
                  <img src="https://img.icons8.com/color/64/bitcoin.png" alt="Bitcoin" />
                </div>

                <p className="secure-text">
                  Your Payment is <strong>100% Secure</strong>
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
