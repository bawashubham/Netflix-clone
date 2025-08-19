import React, { useEffect, useState } from 'react'
import './Navbar.css';

function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`nav ${show && "nav__black"}`}>
      <img
        src="https://www.freepnglogos.com/uploads/netflix-logo-text-emblem-31.png"
        className="nav__logo"
        alt="Netflix-logo"
      />
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
        className="nav__avatar"
        alt="Netflix Avatar"
      />
    </div>
  )
}

export default Navbar
