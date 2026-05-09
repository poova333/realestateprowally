

// import React, { useState } from "react";

// const AuthModal = ({ mode = "signin", onClose, onSuccess, openAuthModal }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: ""
//   });
//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));

//     if (errors[name]) {
//       setErrors((prev) => ({
//         ...prev,
//         [name]: ""
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     if (mode === "signup") {
//       if (!formData.name) {
//         newErrors.name = "Name is required";
//       }
//       if (!formData.confirmPassword) {
//         newErrors.confirmPassword = "Please confirm your password";
//       } else if (formData.password !== formData.confirmPassword) {
//         newErrors.confirmPassword = "Passwords do not match";
//       }
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     if (mode === "signup") {
//       const newUser = {
//         id: Date.now(),
//         name: formData.name,
//         email: formData.email,
//         password: formData.password
//       };

//       let users = JSON.parse(localStorage.getItem("users")) || [];
//       const existingUser = users.find((user) => user.email === formData.email);

//       if (existingUser) {
//         setErrors({ email: "Email already exists" });
//         return;
//       }

//       users.push(newUser);
//       localStorage.setItem("users", JSON.stringify(users));

//       alert("Signup successful! Please sign in.");
//       onClose();

//       // Automatically open Sign In modal
//       setTimeout(() => openAuthModal("signin"), 300);
//     } else {
//       let users = JSON.parse(localStorage.getItem("users")) || [];
//       const existingUser = users.find(
//         (user) =>
//           user.email === formData.email && user.password === formData.password
//       );

//       if (existingUser) {
//         localStorage.setItem("currentUser", JSON.stringify(existingUser));
//         onSuccess(existingUser);
//         onClose();
//       } else {
//         setErrors({ email: "Invalid email or password" });
//       }
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <button className="close-btn" onClick={onClose}>
//           ×
//         </button>

//         <h2>{mode === "signin" ? "Sign In" : "Sign Up"}</h2>

//         <form onSubmit={handleSubmit} autoComplete="on">
//           {mode === "signup" && (
//             <div className="form-group">
//               <label htmlFor="name">Full Name</label>
//               <input
//                 id="name"
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Enter your full name"
//               />
//               {errors.name && <div className="error">{errors.name}</div>}
//             </div>
//           )}

//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               id="email"
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email"
//             />
//             {errors.email && <div className="error">{errors.email}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <input
//               id="password"
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Enter your password"
//             />
//             {errors.password && <div className="error">{errors.password}</div>}
//           </div>

//           {mode === "signup" && (
//             <div className="form-group">
//               <label htmlFor="confirmPassword">Confirm Password</label>
//               <input
//                 id="confirmPassword"
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 placeholder="Confirm your password"
//               />
//               {errors.confirmPassword && (
//                 <div className="error">{errors.confirmPassword}</div>
//               )}
//             </div>
//           )}

//           <button type="submit" className="btn-primary">
//             {mode === "signin" ? "Sign In" : "Sign Up"}
//           </button>
//         </form>

//         {/* Switch between Signin / Signup */}
//         <div className="switch-mode">
//           {mode === "signin" ? (
//             <>
//               Don’t have an account?{" "}
//               <button
//                 type="button"
//                 className="link-btn"
//                 onClick={() => {
//                   onClose();
//                   setTimeout(() => openAuthModal("signup"), 300);
//                 }}
//               >
//                 Sign up
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{" "}
//               <button
//                 type="button"
//                 className="link-btn"
//                 onClick={() => {
//                   onClose();
//                   setTimeout(() => openAuthModal("signin"), 300);
//                 }}
//               >
//                 Sign in
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthModal;


import React, { useState } from "react";

const AuthModal = ({ mode = "signin", onClose, onSuccess, openAuthModal }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be 6+ characters";

    if (mode === "signup") {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.confirmPassword)
        newErrors.confirmPassword = "Confirm your password";
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (mode === "signup") {
        // Signup: create user
        const res = await fetch("http://localhost:5000/new/customer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password
          })
        });

        const data = await res.json();

        if (!data.success) {
  setErrors({ email: data.message || "Signup failed" });
  return;
}

        alert("Signup successful! Please login.");
        onClose();
        setTimeout(() => openAuthModal("signin"), 300);
      } else {
        // Signin: call the login endpoint (POST)
        const res = await fetch("http://localhost:5000/login/customer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await res.json();

                    if (!data.success) {
              setErrors({ email: data.message || "Invalid email or password" });
              return;
            }


        // success: backend should return user (or token + user)
        onSuccess(data.user || data);
        onClose();
      }
    } catch (err) {
      console.error("Network / server error:", err);
      setErrors({ email: "Server error, try again" });
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>

        <h2>{mode === "signin" ? "Sign In" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          {mode === "signup" && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
              />
              {errors.confirmPassword && (
                <div className="error">{errors.confirmPassword}</div>
              )}
            </div>
          )}

          <button type="submit" className="btn-primary">
            {mode === "signin" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <div className="switch-mode">
          {mode === "signin" ? (
            <>
              Don’t have an account?{" "}
              <button
                className="link-btn"
                onClick={() => {
                  onClose();
                  setTimeout(() => openAuthModal("signup"), 300);
                }}
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                className="link-btn"
                onClick={() => {
                  onClose();
                  setTimeout(() => openAuthModal("signin"), 300);
                }}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
