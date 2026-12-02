
import React, { useState } from "react";
import "./App.css";

const Test = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
    setSubmitted(false);
  };

  return (
      <div>
        <button
          className="open-btn"
          onClick={() => setIsOpen(true)}
        >
          Open Form
        </button>
  
        {isOpen && (
          <div
            className="lightbox"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeLightbox();
              }
            }}
          >
            <div
              className="lightbox-content"
              role="dialog"
              aria-modal="true"
              aria-labelledby="form-title"
            >
              <button
                className="close-btn"
                onClick={closeLightbox}
                aria-label="Close"
              >
                &times;
              </button>
  
              {submitted ? (
                <div>
                  <h2>Thank You!</h2>
                  <p>Your form was submitted successfully.</p>
                  <button onClick={closeLightbox}>
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <h2 id="form-title">Contact Us</h2>
  
                  <form onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input type="text" required />
  
                    <label>Email</label>
                    <input type="email" required />
  
                    <label>Message</label>
                    <textarea rows="4" required />
  
                    <button type="submit">
                      Submit
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  export default Test
  