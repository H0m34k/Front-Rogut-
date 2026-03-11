import { useEffect } from 'react';

function NavMobile({ isOpen, onClose }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <div
        className={`mobile-overlay${isOpen ? ' mobile-overlay--active' : ''}`}
        onClick={onClose}
      />
      <nav className={`mobile-menu${isOpen ? ' mobile-menu--open' : ''}`}>
        <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu">
          ✕
        </button>
        <ul className="mobile-menu__list">
          <li><a href="#" onClick={onClose}>Home</a></li>
          <li><a href="#" onClick={onClose}>Lifestyle</a></li>
          <li><a href="#" onClick={onClose}>Style</a></li>
          <li><a href="#" onClick={onClose}>Travel</a></li>
          <li><a href="#" onClick={onClose}>Events</a></li>
          <li><a href="#" onClick={onClose}>Music</a></li>
        </ul>
      </nav>
    </>
  );
}

export default NavMobile;
