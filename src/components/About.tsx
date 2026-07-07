function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <p className="eyebrow reveal">Who We Are</p>
        <p className="statement reveal" data-d="1">
          An emerging <span className="serif">digital entertainment</span> platform based in
          Thailand, dedicated to bringing <b>quality films from Asia and the world</b> to Thai
          audiences — <span className="serif">making international cinema accessible.</span>
        </p>
        <div className="who-grid">
          <p
            className="reveal"
            data-d="2"
            style={{ color: 'var(--gray)', fontSize: 18, maxWidth: 820 }}
          >
            Our mission is to make international cinema more accessible while creating new
            opportunities for cultural exchange between filmmakers and viewers. We believe every
            film tells a story that deserves to cross borders.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
