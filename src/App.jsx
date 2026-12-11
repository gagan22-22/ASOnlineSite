import "./App.css";

const PHONE = "9416600093";
const ADDRESS = "Near Ramsawarup Chowk, Hari Nagar Industrial Area, Panipat";

const SERVICES = [
  { icon: "🚆", name: "Ticket Booking", desc: "Train, bus and flight tickets booked for you." },
  { icon: "🪪", name: "Aadhaar Card", desc: "New enrolment, address, mobile and name updates, plus download and print." },
  { icon: "💳", name: "PAN Card", desc: "New PAN, corrections and reprint." },
  { icon: "💵", name: "Cash Withdrawal", desc: "AEPS withdrawal using Aadhaar and your fingerprint." },
  { icon: "🏦", name: "Money Transfer & Banking", desc: "Send money, deposit cash, check balance and mini statement." },
  { icon: "💡", name: "Bill Payments", desc: "Electricity, water, gas, DTH, mobile and broadband." },
  { icon: "📱", name: "Mobile Recharge", desc: "All operators, prepaid and postpaid." },
  { icon: "🛡️", name: "Insurance", desc: "Life, health and vehicle insurance." },
  { icon: "🎓", name: "Govt. Schemes & Forms", desc: "Ration card, pension, scholarships, jobs and exam forms." },
  { icon: "📄", name: "Certificates", desc: "Income, caste, domicile and other certificates." },
  { icon: "🗳️", name: "Voter ID & Passport", desc: "Voter ID apply and update, passport help." },
  { icon: "🖨️", name: "Print, Scan & Photocopy", desc: "Xerox, colour print, lamination and passport photos." },
];

export default function App() {
  return (
    <>
      <header className="top">
        <a href="#home" className="brand">AS Online CSC Center</a>
        <nav>
          <a href="#services">Services</a>
          <a href="#visit">Visit us</a>
          <a className="call" href={`tel:${PHONE}`}>Call {PHONE}</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="open-now">Open every day, 10 AM to 9 PM</p>
            <h1>All your government and bank work, under one roof in Panipat.</h1>
            <p className="lead">
              Aadhaar, PAN, ticket booking, cash withdrawal and more at AS Online CSC Center.
              Quick, honest service, 7 days a week.
            </p>
            <div className="actions">
              <a className="btn primary" href={`tel:${PHONE}`}>Call {PHONE}</a>
              <a className="btn" href={`https://wa.me/91${PHONE}`}>WhatsApp us</a>
            </div>
          </div>

          <figure className="owner">
            <img
              src="/ajit.jpg"
              alt="Ajit Singh, owner of AS Online CSC Center"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <figcaption>
              <strong>Ajit Singh</strong>
              <span>Owner, AS Online CSC Center</span>
            </figcaption>
          </figure>
        </section>

        <section id="services" className="section">
          <h2>Our services</h2>
          <p className="sub">Not listed here? Ask us. We can usually help.</p>
          <ul className="grid">
            {SERVICES.map((s) => (
              <li key={s.name}>
                <span className="icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className="section visit">
          <div>
            <h2>Visit the shop</h2>
            <p className="addr">{ADDRESS}</p>
            <table>
              <tbody>
                {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((d) => (
                  <tr key={d}><th>{d}</th><td>10:00 AM to 9:00 PM</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="contact">
            <h3>Ajit Singh</h3>
            <a className="big" href={`tel:${PHONE}`}>{PHONE}</a>
            <a
              className="btn primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("AS Online CSC Center " + ADDRESS)}`}
              target="_blank" rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} AS Online CSC Center, Panipat</footer>
    </>
  );
}