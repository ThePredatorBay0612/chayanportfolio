export function Nav() {
  return (
    <nav className="nav">
      <div className="wrap">
        <a className="name" href="/">Chayan D.</a>
        <div className="links"><a href="/#expeditions">Expeditions</a><a href="/#route">Route</a><a href="/#field-notes">Field notes</a><a href="/#before-you-ask">Before you ask</a><a href="/#off-the-map">Off the map</a></div>
        <a className="btn" href="/#contact">Say hi</a>
      </div>
    </nav>
  );
}

export function Footer() {
  return <footer><span>© 2026 Chayan D. Drawn in London, Ontario.</span><span>Map data: Natural Earth</span></footer>;
}
