import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CheckoutAuth = () => {
  const location = useLocation();
  const orderDetails = location.state || {};
 const  navigate=useNavigate();

  const [activeBox, setActiveBox] = useState("signup");
  const [completed, setCompleted] = useState({ signup: false, signin: false });
  


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = (step) => {
    const err = {};

    if (!formData.email.trim()) err.email = "Email required";
    if (!formData.password.trim()) err.password = "Password required";

    if (step === "signup") {
      if (!formData.name.trim()) err.name = "Name required";
      if (!formData.confirmPassword.trim())
        err.confirmPassword = "Confirm password required";
      if (formData.password !== formData.confirmPassword)
        err.confirmPassword = "Passwords do not match";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e, step) => {
    e.preventDefault();
    if (!validate(step)) return;

          try {
                if (step === "signup") {
              const res = await fetch("http://localhost:5000/new/customer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: formData.name,
                  email: formData.email,
                  password: formData.password,
                }),
              });

              const data = await res.json();
              if (!res.ok) return setErrors({ email: data.message });

              // ⭐ Save user ID to localStorage immediately
             localStorage.setItem("customerId", data.customer?._id);


              setCompleted((prev) => ({ ...prev, signup: true }));
            }

            if (step === "signin") {
            const res = await fetch("http://localhost:5000/login/customer", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: formData.email,
                password: formData.password,
              }),
            });

            const data = await res.json();
            if (!res.ok) return setErrors({ email: data.message });

            // ⭐ Store logged-in user ID for later use
            localStorage.setItem("customerId", data.customer?._id);

            setCompleted((prev) => ({ ...prev, signin: true }));
          }

    } catch {
      setErrors({ email: "Server error. Try again later." });
    }
  };

  // PRICE
  const subtotal = orderDetails.totalPayment || 0;
  const gst = Number((subtotal * 0.18).toFixed(2));
  const finalTotal = (subtotal + gst).toFixed(2);

  return (
    <div className="checkout-auth-container">

      {/* TOP BAR */}
      <div className="progress-bar">
        <div className={`step ${completed.signup ? "done" : ""}`}>{completed.signup ? "✔" : "1"} Signup</div>
        <div className={`step ${completed.signin ? "done" : ""}`}>{completed.signin ? "✔" : "2"} Signin</div>
        <div className={`step ${completed.signin ? "done" : ""}`}>{completed.signin ? "✔" : "3"} Payment</div>
      </div>

      <div className="left-column">

        {/* SIGNUP CLICK BOX */}
        <div
          className={`small-box ${activeBox === "signup" ? "active" : ""} ${completed.signup ? "done" : ""}`}
          onClick={() => setActiveBox("signup")}
        >
          {completed.signup ? "✔ Signup Completed" : "1. Signup"}
        </div>

        {activeBox === "signup" && (
          <form className="form-box" onSubmit={(e) => handleSubmit(e, "signup")}>
            <label style={{color:"black"}}>Full Name</label>
            <input type="text" name="name" onChange={handleChange} />

            <label style={{color:"black"}}>Email</label>
            <input type="email" name="email" onChange={handleChange} />

            <label style={{color:"black"}}>Password</label>
            <input type="password" name="password" onChange={handleChange} />

            <label style={{color:"black"}}>Confirm Password</label>
            <input type="password" name="confirmPassword" onChange={handleChange} />

            {errors.email && <p className="error">{errors.email}</p>}

            <button className="submit-btn">Create Account</button>
          </form>
        )}

        {/* SIGNIN CLICK BOX */}
        <div
          className={`small-box ${activeBox === "signin" ? "active" : ""} ${completed.signin ? "done" : ""}`}
          onClick={() => setActiveBox("signin")}
        >
          {completed.signin ? "✔ Login Successful" : "2. Signin"}
        </div>

        {activeBox === "signin" && (
          <form className="form-box" onSubmit={(e) => handleSubmit(e, "signin")}>
            <label>Email</label>
            <input type="email" name="email" onChange={handleChange} />

            <label>Password</label>
            <input type="password" name="password" onChange={handleChange} />

            {errors.email && <p className="error">{errors.email}</p>}

            <button className="submit-btn">Login</button>
          </form>
        )}

        {/* PAYMENT CLICK BOX */}
        {/* ---- PAYMENT BOX ---- */}
              <div
                className={`small-box ${activeBox === "payment" ? "active" : ""} ${completed.signin ? "done" : ""}`}
                onClick={() => {
                  if (completed.signin) setActiveBox("payment"); // Only open if signed in
                }}
              >
                {completed.signin ? "✔ Payment Ready" : "3. Payment"}
              </div>

              {/* ---- SHOW PAYMENT FORM ONLY IF SIGNED IN ---- */}
              {completed.signin && activeBox === "payment" && (
                <div className="form-box">
                  
                  <p><strong>Subtotal:</strong> ₹{subtotal}</p>
                  <p><strong>GST (18%):</strong> ₹{gst}</p>
                  <p><strong>Total Amount:</strong> ₹{finalTotal}</p>

                  <button
  className="submit-btn"
  onClick={() =>
    navigate("/payment", {
      state: {
        subtotal,
        gst,
        finalTotal,
        property: orderDetails, // send property details
      },
    })
  }
>
  Pay Now
</button>

                </div>
              )}

      </div>

      {/* RIGHT SUMMARY */}
      <div className="summary-box">
        <h3>Order Summary</h3>
        <p><strong>Subtotal:</strong> ₹{subtotal}</p>
        <p><strong>GST (18%):</strong> ₹{gst}</p>
        <p><strong>Grand Total:</strong> <b>₹{finalTotal}</b></p>
        <hr />

        {orderDetails?.items?.map((p, i) => (
          <div key={i} className="property-box">
            <img src={`http://localhost:5000/uploads/${p.image}`} alt="" />
            <div>
              <b>{p.title}</b>
              <p>{p.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutAuth;


