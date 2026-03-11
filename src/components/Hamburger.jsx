function Hamburger({ onClick }) {
  return (
    <button className="hamburger" onClick={onClick} aria-label="Toggle menu">
      <span className="hamburger__line" />
      <span className="hamburger__line" />
      <span className="hamburger__line" />
    </button>
  );
}

export default Hamburger;
