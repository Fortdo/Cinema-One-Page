function FeatureVision() {
  return (
    <section className="feature">
      <div className="wrap">
        <div className="feature-frame reveal">
          <video
            data-lazy
            muted
            loop
            playsInline
            preload="none"
            poster="/Cinema%204K.jpg"
            src="/Cinema%204K.mp4"
          />
          <div className="grad" />
          <div className="feature-corner">
            <span className="rec-dot" />
            NOW SCREENING · 4K
          </div>
          <div className="feature-overlay">
            <div className="vision-card glass">
              <p className="k">Our Vision</p>
              <p>
                To become one of Thailand's leading digital platforms for Asian films, independent
                cinema, and original productions — building bridges of cultural exchange across
                Southeast Asia.
              </p>
            </div>
            <a href="#vision" className="btn btn-gold">
              <span>Learn more</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeatureVision
