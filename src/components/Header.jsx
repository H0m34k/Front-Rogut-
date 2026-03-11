import { useState, useEffect, useRef } from 'react';
import Hamburger from './Hamburger';

function Header({ onToggleMobileMenu }) {
  const [navHidden, setNavHidden] = useState(false);
  const brandRef = useRef(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const current = window.scrollY;
          const brandHeight = brandRef.current?.offsetHeight ?? 0;

          if (current <= brandHeight) {
            setNavHidden(false);
          } else if (current <= brandHeight + 200) {
            setNavHidden(false);
          } else {
            if (current > lastScrollY) {
              setNavHidden(true);
            } else {
              setNavHidden(false);
            }
          }

          lastScrollY = current;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="header">
      <div className="header__brand" ref={brandRef}>
        <div className="container header__brand-inner">
          <a href="/" className="logo">LOGOTYPE</a>

          <div className="header__actions">
            <Hamburger onClick={onToggleMobileMenu} />
          </div>
        </div>
      </div>

      <nav className={`header__nav${navHidden ? ' header__nav--hidden' : ''}`}>
        <div className="container header__nav-inner">
          <ul className="nav-list">
            <li className="nav-item"><a href="#">Home</a></li>
            <li className="nav-item has-submenu">
              <a href="#">Lifestyle</a>
              <ul className="submenu">
                <li><a href="#">Fashion</a></li>
                <li><a href="#">Beauty</a></li>
                <li><a href="#">Wellness</a></li>
              </ul>
            </li>
            <li className="nav-item"><a href="#">Style</a></li>
            <li className="nav-item"><a href="#">Travel</a></li>
            <li className="nav-item"><a href="#">Events</a></li>
            <li className="nav-item"><a href="#">Music</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
