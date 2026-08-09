
import { useEffect, useState } from 'react'

const assets = {
  hero: 'https://www.figma.com/api/mcp/asset/04317eb0-9390-44df-a92e-8c076b40ebae.png',
  bike1: 'https://www.figma.com/api/mcp/asset/29ca702b-47eb-4941-aa57-3f5878d386ab.png',
  bike2: 'https://www.figma.com/api/mcp/asset/0befeb01-9b94-4b8c-8fdc-bfaf89fffc68.png',
  bike3: 'https://www.figma.com/api/mcp/asset/cf85178b-1bd4-4ac1-8406-6ce6e1ed216b.png',
  battery: 'https://www.figma.com/api/mcp/asset/39529580-763c-415b-b470-eb9314107b1d.png',
  custom: 'https://www.figma.com/api/mcp/asset/416389e9-1c8e-4d13-86a3-f71c456ae61e.png',
  map: 'https://www.figma.com/api/mcp/asset/bacac8cc-e21f-4220-a982-fd3d75e3a83c.png',
}

const bikes = [
  { name: 'VOLT-1', trim: 'HYPERION', price: '$24,500', range: '190 mi', speed: '150 mph', torque: '162 Nm', image: assets.bike1 },
  { name: 'VOLT-X', trim: 'CHASSIS', price: '$19,800', range: '165 mi', speed: '135 mph', torque: '180 Nm', image: assets.bike2 },
  { name: 'VOLT-R', trim: 'COBALT', price: '$29,900', range: '210 mi', speed: '165 mph', torque: '195 Nm', image: assets.bike3 },
]

const features = [
  ['SOLID-STATE BATTERY ARRAY', 'A 22 kWh high-density pack with active thermal management, engineered for repeatable performance and rapid charging.'],
  ['AXIAL-FLUX DRIVE', 'Instant torque from zero rpm with a compact motor architecture designed around efficiency, response and low mechanical loss.'],
  ['THERMAL MATRIX FRAME', 'A structural aluminum core that protects the powertrain while helping dissipate heat through the chassis.'],
]

function Badge({ children }) {
  return <span className="badge"><i />{children}</span>
}

function SectionTitle({ badge, title, copy }) {
  return (
    <div className="section-title">
      <Badge>{badge}</Badge>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <button className="brand" onClick={() => go('top')} aria-label="VOLT MOTO home">
          <span className="brand-mark">V</span>
          <span>VOLT MOTO</span>
        </button>

        <nav className={menuOpen ? 'nav-links nav-links--open' : 'nav-links'}>
          <button onClick={() => go('models')}>Models</button>
          <button onClick={() => go('performance')}>Performance</button>
          <button onClick={() => go('technology')}>Technology</button>
          <button onClick={() => go('charging')}>Charging</button>
          <button onClick={() => go('ownership')}>Ownership</button>
        </nav>

        <div className="nav-actions">
          <button className="text-button">Find dealer</button>
          <button className="outline-button" onClick={() => go('models')}>BUILD YOUR BIKE</button>
          <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
            <span></span><span></span>
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <img className="hero-image" src={assets.hero} alt="Futuristic VOLT electric motorcycle" />
        <div className="hero-shade" />
        <div className="hero-grid" />
        <div className="hero-content shell">
          <Badge>Immediate delivery available</Badge>
          <h1>THE SILENT<br/><span>THUNDER.</span></h1>
          <p className="hero-copy">Electric performance without compromise. Instant torque, sculpted engineering and a ride that feels one generation ahead.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => go('models')}>EXPLORE MODELS <span>↗</span></button>
            <button className="ghost-button" onClick={() => go('technology')}>DISCOVER TECHNOLOGY</button>
          </div>
          <div className="hero-mini-stats">
            <div><strong>210</strong><span>MILES MAX RANGE</span></div>
            <div><strong>2.2</strong><span>SEC 0–60 MPH</span></div>
            <div><strong>20</strong><span>MIN RAPID CHARGE</span></div>
          </div>
        </div>
        <div className="scroll-hint"><span>SCROLL TO DISCOVER</span><i /></div>
      </section>

      <section id="models" className="section shell">
        <SectionTitle badge="The lineup" title="CHOOSE YOUR MACHINE" copy="Three personalities. One electric architecture." />
        <div className="bike-grid">
          {bikes.map((bike, index) => (
            <article className="bike-card" key={bike.name}>
              <div className="bike-image-wrap">
                <img src={bike.image} alt={`${bike.name} ${bike.trim}`} />
                <span className="bike-index">0{index + 1}</span>
                <span className="availability">AVAILABLE NOW</span>
              </div>
              <div className="bike-card-body">
                <div className="bike-heading">
                  <div>
                    <span className="eyebrow">{bike.name}</span>
                    <h3>{bike.trim}</h3>
                  </div>
                  <span className="price">{bike.price}</span>
                </div>
                <div className="specs">
                  <div><span>RANGE</span><strong>{bike.range}</strong></div>
                  <div><span>TOP SPEED</span><strong>{bike.speed}</strong></div>
                  <div><span>TORQUE</span><strong>{bike.torque}</strong></div>
                </div>
                <button className="card-button">EXPLORE MODEL <span>→</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="performance" className="stats-band">
        <div className="shell stat-grid">
          {[['2.2S','0–60 MPH'],['195 NM','INSTANT TORQUE'],['210 MI','MAX RANGE'],['20 MIN','RAPID CHARGE']].map(([value,label]) => (
            <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section id="technology" className="section shell">
        <SectionTitle badge="Engineering" title="BUILT AROUND THE BATTERY" copy="Performance starts with thermal control, packaging and software—not noise." />
        <div className="feature-layout">
          <div className="feature-visual">
            <img src={assets.battery} alt="Electric motorcycle battery engineering" />
            <div className="visual-tag">22 kWh / ACTIVE THERMAL CORE</div>
          </div>
          <div className="feature-list">
            {features.map(([title,copy],i) => (
              <div className="feature-item" key={title}>
                <span>0{i+1}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="custom-section">
        <div className="shell custom-grid">
          <div className="custom-copy">
            <SectionTitle badge="Tailored for you" title="MAKE IT YOURS" />
            <p>Configure bodywork, suspension and signature lighting. Every VOLT is built as a finished object—not a generic motorcycle with options attached later.</p>
            <ul>
              <li><span>↗</span> Forged carbon or satin paint finish</li>
              <li><span>↗</span> Active suspension package</li>
              <li><span>↗</span> Custom chassis highlight system</li>
            </ul>
            <button className="primary-button">START YOUR BUILD <span>↗</span></button>
          </div>
          <div className="custom-visual">
            <img src={assets.custom} alt="Custom VOLT motorcycle chassis" />
          </div>
        </div>
      </section>

      <section id="charging" className="section shell">
        <SectionTitle badge="Charging" title="POWER, WHERE YOU NEED IT" copy="Rapid charging for the road. Simple overnight charging at home." />
        <div className="charging-grid">
          <div className="map-card">
            <img src={assets.map} alt="Charging network map" />
            <div className="map-badge">12,500+ RAPID CHARGERS</div>
          </div>
          <div className="charging-copy">
            <span className="big-number">20</span><span className="big-unit">MIN</span>
            <h3>0 → 80% RAPID CHARGE</h3>
            <p>Stop for coffee, leave with enough range for the next leg. The charging system dynamically balances temperature and power delivery.</p>
            <div className="charging-pills">
              <span>150 kW READY</span><span>HOME AC</span><span>APP MONITORING</span>
            </div>
            <button className="ghost-button">EXPLORE CHARGING</button>
          </div>
        </div>
      </section>

      <section id="ownership" className="ownership">
        <div className="shell">
          <SectionTitle badge="Ownership" title="ELECTRIC, WITHOUT THE FRICTION" copy="Simple plans for riders who want the motorcycle, not the paperwork." />
          <div className="ownership-grid">
            {[
              ['STUDIO','from $249','Flexible 24-month entry plan','Battery health warranty','Annual inspection','Upgrade options'],
              ['PERFORMANCE','from $319','Our most balanced ownership plan','Priority service','Trade-in guarantee','Charging credits'],
              ['COBALT R','from $449','For the flagship performance spec','Dedicated support','Track software pack','No mileage cap'],
            ].map((plan, i) => (
              <article className={i === 1 ? 'plan plan--featured' : 'plan'} key={plan[0]}>
                {i === 1 && <span className="recommended">MOST POPULAR</span>}
                <span className="plan-label">{plan[0]}</span>
                <h3>{plan[1]}<small>/ month</small></h3>
                <p>{plan[2]}</p>
                <ul>{plan.slice(3).map(x => <li key={x}>✓ {x}</li>)}</ul>
                <button className={i === 1 ? 'primary-button full' : 'ghost-button full'}>VIEW PLAN</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section shell">
        <Badge>VOLT Syndicate</Badge>
        <h2>READY TO RIDE<br/>THE NEXT ERA?</h2>
        <p>Get model releases, test-ride events and engineering updates before everyone else.</p>
        <form className="signup" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="Email address" aria-label="Email address" />
          <button className="primary-button">JOIN THE LIST</button>
        </form>
      </section>

      <footer className="footer">
        <div className="shell footer-top">
          <div className="footer-brand">
            <div className="brand"><span className="brand-mark">V</span><span>VOLT MOTO</span></div>
            <p>Electric motorcycles engineered around power, precision and a cleaner future.</p>
          </div>
          <div className="footer-links">
            <div><strong>VEHICLES</strong><a>Hyperion</a><a>Chassis</a><a>Cobalt</a></div>
            <div><strong>TECHNOLOGY</strong><a>Battery</a><a>Drive unit</a><a>Charging</a></div>
            <div><strong>COMPANY</strong><a>Studios</a><a>Contact</a><a>Press</a></div>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 VOLT MOTO — Concept website</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </footer>
    </main>
  )
}

export default App
