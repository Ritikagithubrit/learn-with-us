import React, { useState } from "react";
import "./FreeDemo.css";

export default function FreeDemo() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    date: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const whatsappNumber = "7888328778";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Validation Function
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course";
    }

    if (!formData.date) {
      newErrors.date = "Please select a date";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const message = `Hello, I am ${formData.name}. My phone is ${formData.phone}, email is ${formData.email}. I want to join ${formData.course} course on ${formData.date}. Message: ${formData.message}`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappLink, "_blank");

    setSuccess(true); // ✅ Show popup

    setFormData({
      name: "",
      phone: "",
      email: "",
      course: "",
      date: "",
      message: "",
    });

    // Hide popup after 3 sec
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="demo-container">
      <div className="demo-box">
        <h1>Book Your Free Demo Class 🚀</h1>
        <p>Start your journey towards your dream job today!</p>

        <form onSubmit={handleSubmit} className="demo-form">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option>Web Development</option>
            <option>Data Structure</option>
            <option>Backend Development</option>
            <option>React & Frontend</option>
            <option>Python Development</option>
            <option>Java Full Stack</option>
          </select>
          {errors.course && <span className="error">{errors.course}</span>}

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error">{errors.date}</span>}

          <textarea
            name="message"
            placeholder="Message (Optional)"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="demo-btn">
            Submit & Send WhatsApp
          </button>

        </form>

        {/* ✅ Success Popup */}
        {success && (
          <div className="success-popup">
            🎉 Form submitted successfully!
          </div>
        )}
      </div>
    </div>
  );
}
