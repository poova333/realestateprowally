// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// const Payment = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const { subtotal, gst, finalTotal, property } = location.state || {};

//   const [paymentMethod, setPaymentMethod] = useState("upi");
//   const [formData, setFormData] = useState({
//     fullname: "",
//     phone: "",
//     address: "",
//     pincode: "",
//     upiId: "",
//     cardNumber: "",
//     cardName: "",
//     expiry: "",
//     cvv: ""
//   });

//   const [errors, setErrors] = useState({});

//   //================== HANDLE INPUT ==================//
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
//   };

//   //================== VALIDATION ==================//
//   const validate = () => {
//     const err = {};

//     if (!formData.fullname) err.fullname = "Full name required";
//     if (!formData.phone) err.phone = "Phone number required";
//     if (!formData.address) err.address = "Address required";
//     if (!formData.pincode) err.pincode = "Pincode required";

//     if (paymentMethod === "upi" && !formData.upiId)
//       err.upiId = "UPI ID required";

//     if (paymentMethod === "card") {
//       if (!formData.cardNumber) err.cardNumber = "Card number required";
//       if (!formData.cardName) err.cardName = "Card holder name required";
//       if (!formData.expiry) err.expiry = "Expiry required";
//       if (!formData.cvv) err.cvv = "CVV required";
//     }

//     setErrors(err);
//     return Object.keys(err).length === 0;
//   };

//   //================== SUBMIT PAYMENT (POST API) ==================//
//   const handlePayment = async () => {
//     if (!validate()) return;

//     const payload = {
//       fullname: formData.fullname,
//       phone: formData.phone,
//       address: formData.address,
//       pincode: formData.pincode,
//       paymentMethod,
//       upiId: formData.upiId,
//       cardNumber: formData.cardNumber,
//       cardName: formData.cardName,
//       expiry: formData.expiry,
//       propertyName: property?.name,
//       propertyType: property?.type,
//       location: property?.location,
//       totalAmount: finalTotal,
//       gst,
//       subtotal,
//       date: new Date().toISOString()
//     };

//     try {
//       const response = await fetch("http://localhost:5000/api/payment", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });

//       const result = await response.json();

//       if (response.ok) {
//         alert("Payment Successful ✔");

//         navigate("/order-success", {
//           state: { ...payload, bookingId: result.bookingId || "BK" + Date.now() }
//         });
//       } else {
//         alert(result.message || "Payment failed ❌");
//       }

//     } catch (error) {
//       console.error("Payment Error:", error);
//       alert("Something went wrong ❌");
//     }
//   };


//   return (
//     <div className="payment-container">

//       {/* LEFT SIDE FORM */}
//       <div className="payment-formBox">
//         <h2>Billing Details</h2>

//         <label>Full Name</label>
//         <input name="fullname" onChange={handleChange} />
//         {errors.fullname && <p className="error">{errors.fullname}</p>}

//         <label>Phone Number</label>
//         <input name="phone" onChange={handleChange} />
//         {errors.phone && <p className="error">{errors.phone}</p>}

//         <label>Address</label>
//         <textarea name="address" rows="2" onChange={handleChange} />
//         {errors.address && <p className="error">{errors.address}</p>}

//         <label>Pincode</label>
//         <input name="pincode" onChange={handleChange} />
//         {errors.pincode && <p className="error">{errors.pincode}</p>}

//         <h3 style={{ marginTop: "20px" }}>Payment Method</h3>

//         <div className="payment-options">
//           <button type="button" className={paymentMethod === "upi" ? "active" : ""} onClick={() => setPaymentMethod("upi")}>UPI</button>
//           <button type="button" className={paymentMethod === "card" ? "active" : ""} onClick={() => setPaymentMethod("card")}>Card</button>
//           <button type="button" className={paymentMethod === "cod" ? "active" : ""} onClick={() => setPaymentMethod("cod")}>Cash on Delivery</button>
//         </div>

//         {/* Dynamic Fields */}
//         {paymentMethod === "upi" && (
//           <>
//             <label>UPI ID</label>
//             <input name="upiId" onChange={handleChange} placeholder="example@upi" />
//             {errors.upiId && <p className="error">{errors.upiId}</p>}
//           </>
//         )}

//         {paymentMethod === "card" && (
//           <>
//             <label>Card Number</label>
//             <input name="cardNumber" onChange={handleChange} />
//             <label>Name on Card</label>
//             <input name="cardName" onChange={handleChange} />
//             <label>Expiry (MM/YY)</label>
//             <input name="expiry" onChange={handleChange} />
//             <label>CVV</label>
//             <input type="password" name="cvv" onChange={handleChange} />
//           </>
//         )}

//         <button className="pay-btn" onClick={handlePayment}>
//           Pay ₹{finalTotal}
//         </button>
//       </div>

//       {/* RIGHT SUMMARY */}
//       <div className="payment-summary">
//         <h3>Order Summary</h3>

//         <div className="summary-item">
//           <img src={property?.image} alt="" />
//           <div>
//             <strong>{property?.name}</strong>
//             <p>{property?.location}</p>
//           </div>
//         </div>

//         <hr />
//         <p><strong>Type:</strong> {property?.type}</p>
//         <p><strong>Subtotal:</strong> ₹{subtotal}</p>
//         <p><strong>GST (18%):</strong> ₹{gst}</p>
//         <h2>Total: ₹{finalTotal}</h2>
//       </div>
//     </div>
//   );
// };

// export default Payment;



import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { subtotal = 5000, gst = 900, finalTotal = 5900, property } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    address: "",
    pincode: "",
    upiId: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let err = {};

    if (!formData.fullname) err.fullname = "Required";
    if (!formData.phone) err.phone = "Required";
    if (!formData.address) err.address = "Required";
    if (!formData.pincode) err.pincode = "Required";

    if (paymentMethod === "upi" && !formData.upiId) err.upiId = "UPI Required";

    if (paymentMethod === "card") {
      if (!formData.cardNumber) err.cardNumber = "Required";
      if (!formData.cardName) err.cardName = "Required";
      if (!formData.expiry) err.expiry = "Required";
      if (!formData.cvv) err.cvv = "Required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handlePayment = async () => {
    if (!validate()) return;

    const payload = {
      fullname: formData.fullname,
      phone: formData.phone,
      address: formData.address,
      pincode: formData.pincode,
      paymentMethod,
      paymentInfo:
        paymentMethod === "upi"
          ? { upiId: formData.upiId }
          : paymentMethod === "card"
          ? {
              cardNumber: formData.cardNumber,
              cardName: formData.cardName,
              expiry: formData.expiry
            }
          : "Cash On Delivery",

      property: {
        name: property?.name || "Sample Property",
        type: property?.type || "Flat",
        location: property?.location || "Unknown",
      },

      subtotal,
      gst,
      finalTotal,
      date: new Date().toISOString(),
    };

    try {
      const response = await fetch("http://localhost:5000/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Payment Successful ✔");
        navigate("/", { state: { ...payload, bookingId: result.bookingId } });
      } else {
        alert(result.message || "Payment failed ❌");
      }
     
    } catch (error) {error.
      alert("Backend offline ❌");
    }
  };

  return (
    <div className="payment-container">
      {/* Left */}
      <div className="payment-formBox">
        <h2>Billing Details</h2>
        <input placeholder="Full Name" name="fullname" onChange={handleChange} />
        <input placeholder="Phone" name="phone" onChange={handleChange} />
        <textarea placeholder="Address" name="address" rows="2" onChange={handleChange}></textarea>
        <input placeholder="Pincode" name="pincode" onChange={handleChange} />

        <h3>Payment Method</h3>
        <button onClick={() => setPaymentMethod("upi")}>UPI</button>
        <button onClick={() => setPaymentMethod("card")}>Card</button>
        <button onClick={() => setPaymentMethod("cod")}>COD</button>

        {paymentMethod === "upi" && (
          <input placeholder="UPI ID" name="upiId" onChange={handleChange} />
        )}

        {paymentMethod === "card" && (
          <>
            <input placeholder="Card Number" name="cardNumber" onChange={handleChange} />
            <input placeholder="Name on Card" name="cardName" onChange={handleChange} />
            <input placeholder="Expiry" name="expiry" onChange={handleChange} />
            <input placeholder="CVV" name="cvv" onChange={handleChange} />
          </>
        )}

        <button className="pay-btn" onClick={handlePayment}>
          Pay ₹{finalTotal}
        </button>
      </div>

      {/* Right summary */}
      <div className="payment-summary">
        <h3>Order Summary</h3>
        <p><b>Property:</b> {property?.name}</p>
        <p><b>Type:</b> {property?.type}</p>
        <p><b>Subtotal:</b> ₹{subtotal}</p>
        <p><b>GST:</b> ₹{gst}</p>
        <h2>Total: ₹{finalTotal}</h2>
      </div>
    </div>
  );
};

export default Payment;

