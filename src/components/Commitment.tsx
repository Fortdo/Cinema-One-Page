const COMMITMENTS = [
  ['Transparency', 'Open, honest dealings with every rights holder, at every stage of the relationship.'],
  ['Professional Communication', 'Clear, responsive and reliable communication that respects your time and goals.'],
  ['Respect for IP', 'Full respect for intellectual property and copyright in everything we distribute.'],
  ['Sustainable Growth', 'Long-term relationships built for steady, sustainable business growth together.'],
]

function Commitment() {
  return (
    <section className="sec" id="commit">
      <div className="wrap">
        <p className="eyebrow reveal">Our Long-term Commitment</p>
        <h2 className="title reveal wipe" data-d="1">
          Building <span className="out">lasting</span>
          <br />
          relationships
        </h2>
        <div className="commit-grid">
          {COMMITMENTS.map(([title, body], i) => (
            <div className="commit reveal" data-d={i === 0 ? undefined : i} key={title}>
              <span className="big">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Commitment
