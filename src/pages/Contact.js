// Contact.js

import React from "react";

function Contact() {

  return (
    <div className="container">

      {/* Banner */}

      <div className="banner">

        <div>

          <h1>
            Contact Us 📩
          </h1>

          <p>
            Feel free to contact us
            anytime for support.
          </p>

        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/9068/9068756.png"
          alt="contact"
        />

      </div>

      {/* Contact Section */}

      <div className="contact-wrapper">

        {/* Contact Info */}

        <div className="contact-info">

          <h2>
            Get In Touch
          </h2>

          <p>
            We are always ready to help
            you with your questions.
          </p>

          <div className="info-box">
            📍 Chennai, India
          </div>

          <div className="info-box">
            📧 studentapp@gmail.com
          </div>

          <div className="info-box">
            📞 +91 9876543210
          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-box">

          <h2>
            Send Message
          </h2>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Enter Your Name"
            />

            <input
              type="email"
              placeholder="Enter Your Email"
            />

            <textarea
              rows="5"
              placeholder="Enter Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* Footer */}

      <div className="footer" style={{padding: '25px'}}>
        🎓 Made with ❤️ Favourite Student Management System 
      </div>

    </div>
  );
}

export default Contact;