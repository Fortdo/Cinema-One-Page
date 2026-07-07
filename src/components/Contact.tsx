// TODO: replace these placeholders with real contact details before launch.
const CONTACT = {
  location: 'Thailand',
  email: 'contact@cinemaaction.co',
  web: 'www.cinema-action.com',
  phone: '082-525-5915',
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="eyebrow reveal" style={{ justifyContent: 'center' }}>
          Contact
        </p>
        <h2 className="reveal wipe" data-d="1">
          LET'S WORK
          <br />
          <span className="out">TOGETHER</span>
        </h2>
        <p className="lead reveal" data-d="2">
          We welcome the opportunity to discuss potential collaboration. Reach out to Cinema Action
          and let's bring more stories across borders.
        </p>
        <div className="contact-rows reveal" data-d="3">
          <span className="crow">
            <b>LOCATION</b> {CONTACT.location}
          </span>
          <a className="crow" href={`mailto:${CONTACT.email}`}>
            <b>EMAIL</b> {CONTACT.email}
          </a>
          <a className="crow" href={`https://${CONTACT.web}`} target="_blank" rel="noreferrer">
            <b>WEB</b> {CONTACT.web}
          </a>
          <a className="crow" href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>
            <b>PHONE</b> {CONTACT.phone}
          </a>
        </div>
        <a href="#partner" className="btn btn-gold reveal" data-d="3">
          <span>Start a partnership</span>
        </a>
      </div>
      <div className="marquee dark" aria-hidden="true" style={{ marginTop: 60 }}>
        <div className="marquee-track">
          <span>Cinema Action</span><span>Bangkok · Thailand</span><span>Asian Cinema</span>
          <span>Cultural Bridges</span>
          <span>Cinema Action</span><span>Bangkok · Thailand</span><span>Asian Cinema</span>
          <span>Cultural Bridges</span>
        </div>
      </div>
      <footer>
        <div className="wrap foot-in">
          <span>© 2026 CINEMA ACTION · THAILAND</span>
          <span>BRINGING ASIAN CINEMA TO THAI AUDIENCES</span>
        </div>
      </footer>
    </section>
  )
}

export default Contact
