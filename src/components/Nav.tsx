function Nav() {
  return (
    <nav className="nav">
      <div className="brand">
        <div className="brand-name">
          CINEMA <b>ACTION</b>
        </div>
      </div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#vision">Vision</a>
        <a href="#why">Why</a>
        <a href="#partner">Partner</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-meta">
        <span className="frame">
          FRAME <span id="frame">000000</span>
        </span>
        <span className="rec">
          <span className="rec-dot" />
          REC
        </span>
      </div>
    </nav>
  )
}

export default Nav
