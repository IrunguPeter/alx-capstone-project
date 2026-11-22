const Navbar = ({ onNewBuild, onManual }) => {
  return (
    <header className="top-strip">
      <div className="nav-inner">
        <button className="brand" onClick={onNewBuild} aria-label="PART PICKER — start a build">
          <span className="brand-mark" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="13" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 13V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="12" cy="3.5" r="2.2" fill="currentColor" />
              <circle cx="12" cy="13" r="1.6" fill="#90a48e" />
            </svg>
          </span>
          <span className="brand-name">PART<span>PICKER</span></span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          <button type="button" className="nav-link" onClick={onNewBuild}>
            Guided build
          </button>
          <button type="button" className="nav-link" onClick={onManual}>
            Build by hand
          </button>
          <a className="nav-link" href="#support">
            Back the workshop
          </a>
        </nav>

        <button type="button" className="btn btn-primary btn-small" onClick={onNewBuild}>
          Start a build
        </button>
      </div>
    </header>
  );
};

export default Navbar;
