function WhyCulture() {
  return (
    <section className="sec why" id="why">
      <div className="wrap">
        <h2 className="big reveal wipe">
          Quality<span className="x">x</span>Culture
        </h2>
        <div className="why-grid">
          <div className="why-media reveal">
            <video
              data-lazy
              muted
              loop
              playsInline
              preload="none"
              poster="/frame1.jpg"
              src="/frame1.mp4"
            />
          </div>
          <div className="why-copy reveal" data-d="1">
            <div className="blk">
              <p className="k">Why Cinema Action</p>
              <p>
                Thai audiences are increasingly drawn to Japanese, Korean, Chinese and independent
                international films. We focus on <span className="serif">quality over quantity</span>,
                carefully curated content, cultural storytelling, and full respect for copyright.
              </p>
            </div>
            <div className="blk">
              <p className="k">Why Japanese Cinema</p>
              <p>
                Japanese films have inspired audiences worldwide through storytelling, creativity
                and cultural depth. We hope to introduce more Japanese films to Thai audiences,
                because{' '}
                <span className="serif">cinema is one of the strongest bridges between cultures.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyCulture
