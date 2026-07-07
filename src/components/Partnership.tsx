function Partnership() {
  return (
    <section className="sec partner" id="partner">
      <div className="wrap">
        <div className="p-head">
          <div>
            <p className="eyebrow reveal">Partnership Opportunities</p>
            <h2 className="title reveal wipe" data-d="1">
              Let's <span className="out">collaborate</span>
            </h2>
          </div>
          <span className="sub reveal" data-d="2">
            Let's build something together
          </span>
        </div>
        <div className="p-cards">
          <div className="p-card glass reveal">
            <div className="media">
              <video
                data-lazy
                muted
                loop
                playsInline
                preload="none"
                poster="/Man_looking_at_camera_202606271323.jpg"
                src="/Man_looking_at_camera_202606271323.mp4"
              />
              <div className="grad" />
            </div>
            <div className="body">
              <div className="row">
                <span className="tag">Who We Welcome</span>
                <a href="#contact" className="badge" aria-label="Contact us to partner">↗</a>
              </div>
              <h3>Our Partners</h3>
              <p>
                Film distributors, independent filmmakers, cultural organizations, film festivals,
                embassies, and government cultural agencies are all welcome to collaborate with us.
              </p>
            </div>
          </div>
          <div className="p-card glass reveal" data-d="1">
            <div className="media">
              <video
                data-lazy
                muted
                loop
                playsInline
                preload="none"
                poster="/Man_in_suit_dissolves_into_202606291131.jpg"
                src="/Man_in_suit_dissolves_into_202606291131.mp4"
              />
              <div className="grad" />
            </div>
            <div className="body">
              <div className="row">
                <span className="tag">How We Work Together</span>
                <a href="#contact" className="badge" aria-label="Contact us to collaborate">↗</a>
              </div>
              <h3>Ways to Collaborate</h3>
              <p>
                Streaming rights, promotional campaigns, online film festivals, cultural exchange
                projects, and educational screenings — built on transparency, professionalism, and
                respect for intellectual property.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partnership
