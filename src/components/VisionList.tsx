const ITEMS = [
  'Distribute licensed international films',
  'Support independent filmmakers',
  'Produce original productions',
  'Build services across Southeast Asia',
]

function VisionList() {
  return (
    <section className="sec vision" id="vision" style={{ paddingTop: 'clamp(20px,4vw,40px)' }}>
      <div className="wrap">
        <p className="eyebrow reveal">What We're Building</p>
        <h2 className="title reveal wipe" data-d="1">
          Our <span className="out">Vision</span>
        </h2>
        <div className="v-list">
          {ITEMS.map((text, i) => (
            <div className="v-item reveal" data-d={i === 0 ? undefined : i} key={text}>
              <span className="v-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{text}</h3>
              <span className="arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisionList
