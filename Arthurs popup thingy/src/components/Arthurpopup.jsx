import React, { useState } from "react";

function ArthurPopup() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button className="open-btn" onClick={() => setIsOpen(true)}>
        View Arthur Matike
      </button>

      {isOpen && (
        <div className="overlay">
          <div className="popup">
            <h2>Arthur Matike</h2>
            <p><strong>Title:</strong> Software Engineer</p>
            <p><strong>Email:</strong> arthurmatike@gmail.com</p>
            <p><strong>Location:</strong> Buea, Cameroon</p>

            <p className="description">
              I am a software engineer focused on building modern web
              applications using React and JavaScript. I enjoy solving
              real-world problems and designing scalable systems for
              businesses and educational platforms.
            </p>

            <p className="description">
              My interests include frontend development, backend integration,
              database design, and improving user experience through clean
              and functional interfaces.
            </p>

            <button className="close-btn" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArthurPopup;