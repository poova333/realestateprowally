
import React, { useState } from 'react';

function Contactform() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is not valid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validate();

    if (Object.keys(formErrors).length === 0) {
      try {
        const response = await fetch("http://localhost:5000/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          setSuccess("Message sent successfully!");
          console.log("Server Response:", data);
          setFormData({ name: '', email: '', subject: '', message: '' });
          setErrors({});
        } else {
          setSuccess("");
          alert(data.message || "Something went wrong!");
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Error sending message. Try again later.");
      }
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="heading">
          <p className="small-title">Contact</p>
          <h2>Contact Me</h2>
          <p className="description">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Left: Contact Info */}
          <div className="contact-info-card">
            <div className="info-box">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h4>Address</h4>
                <p>198 West 21th Street, Suite 721 New York NY 10016</p>
              </div>
            </div>
            <div className="info-box">
              <i className="fas fa-phone"></i>
              <div>
                <h4>Contact Number</h4>
                <p style={{ color: "#4c64ff" }}>+1235 2355 98</p>
              </div>
            </div>
            <div className="info-box">
              <i className="fas fa-paper-plane"></i>
              <div>
                <h4>Email Address</h4>
                <p style={{ color: "#4c64ff" }}>info@yoursite.com</p>
              </div>
            </div>
            <div className="info-box">
              <i className="fas fa-globe"></i>
              <div>
                <h4>Website</h4>
                <p style={{ color: "#4c64ff" }}>yoursite.com</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-card">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
              />
              {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
              />
              {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
              />
              {errors.subject && <p style={{ color: 'red' }}>{errors.subject}</p>}

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
              />
              {errors.message && <p style={{ color: 'red' }}>{errors.message}</p>}

              <button type="submit">Send Message</button>
              {success && <p style={{ color: 'green' }}>{success}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contactform;

