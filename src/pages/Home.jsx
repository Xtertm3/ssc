import { useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { FiTrendingUp, FiShield, FiZap, FiUsers, FiArrowRight, FiLogIn, FiGrid, FiCreditCard, FiPhone, FiAward, FiFileText, FiCheckCircle } from 'react-icons/fi'

const slides = [
  { title: 'Invest Smart, Grow Faster', subtitle: 'Join thousands of satisfied customers who have built wealth through chit funds' },
  { title: 'Secure Financial Growth', subtitle: 'Transparent, regulated, and trusted investment options for your future' },
  { title: 'Build Your Tomorrow', subtitle: 'Start your wealth journey with Sri Shakambari Chits today' }
]

const features = [
  { icon: FiTrendingUp, title: 'High Returns', text: 'Competitive interest rates with transparent calculations and guaranteed growth' },
  { icon: FiShield, title: '100% Secure', text: 'RBI regulated with professional management and complete financial protection' },
  { icon: FiZap, title: 'Quick Process', text: 'Simple documentation and fast fund allocation for your convenience' },
  { icon: FiUsers, title: 'Expert Support', text: 'Dedicated team available to guide you through every investment step' }
]

const benefits = [
  { icon: FiAward, title: 'Trusted Since 2000', text: 'Over two decades of proven track record with thousands of satisfied customers across the region' },
  { icon: FiGrid, title: 'Flexible Schemes', text: 'Multiple investment options from ₹1 Lakh to ₹20 Lakh tailored to your financial goals' },
  { icon: FiFileText, title: 'Fully Regulated', text: 'Complete compliance with RBI guidelines and transparent operations with zero hidden charges' },
  { icon: FiUsers, title: 'Expert Team', text: 'Experienced directors with strong banking and finance backgrounds leading your investments' }
]

const services = [
  { icon: FiLogIn, title: 'Sign in to your account', text: 'Dues, receipts and auctions', href: '/login', external: true },
  { icon: FiGrid, title: 'Chit schemes', text: 'Values, months and monthly amounts', to: '/schemes' },
  { icon: FiCreditCard, title: 'Payment options', text: 'NEFT, RTGS and cheque details', to: '/payments' },
  { icon: FiPhone, title: 'Call the office', text: '080 22215473', href: 'tel:08022215473', external: true }
]

const Home = () => {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="home-page">
      <section className="hx-hero">
        <div className="hx-glow hx-glow-1" />
        <div className="hx-glow hx-glow-2" />
        <div className="container hx-grid">
          <div className="hx-copy">
            <span className="hx-eyebrow"><FiCheckCircle /> Operates as per the Chit Funds Act, 1982</span>
            <div className="hx-rotator" aria-live="polite">
              {slides.map((s, i) => (
                <div key={s.title} className={`hx-slide ${i === current ? 'on' : ''}`} aria-hidden={i !== current}>
                  <h1>{s.title}</h1>
                  <p>{s.subtitle}</p>
                </div>
              ))}
            </div>
            <div className="hx-actions">
              <button className="btn-primary" onClick={() => navigate('/schemes')}>Explore Schemes <FiArrowRight /></button>
              <a className="btn-secondary" href="/login"><FiLogIn /> Member Login</a>
            </div>
            <div className="hx-dots">
              {slides.map((s, i) => (
                <button key={s.title} className={i === current ? 'on' : ''} onClick={() => setCurrent(i)} aria-label={`Show slide ${i + 1}`} />
              ))}
            </div>
            <div className="hx-stats">
              <div><b>6000+</b><span>Happy customers</span></div>
              <div><b>25+</b><span>Years of trust</span></div>
              <div><b>₹1L – ₹20L</b><span>Chit values</span></div>
            </div>
          </div>

          <aside className="hx-card">
            <h2>Member services</h2>
            <p>Everything you need, in one place.</p>
            <ul>
              {services.map(({ icon: Icon, title, text, to, href }) => {
                const inner = (<><span className="ico"><Icon /></span><span className="tx"><b>{title}</b><small>{text}</small></span><FiArrowRight className="go" /></>)
                return <li key={title}>{to ? <Link to={to}>{inner}</Link> : <a href={href}>{inner}</a>}</li>
              })}
            </ul>
          </aside>
        </div>
      </section>

      <section className="hx-features">
        <div className="container">
          <div className="hx-feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <div className="hx-feature" key={title}>
                <span className="ico"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hx-why">
        <div className="container">
          <span className="eyebrow">Why us</span>
          <h2 className="section-title">Why Choose Sri Shakambari Chits?</h2>
          <p className="section-subtitle">25+ Years of Trust &amp; Excellence in Chit Funds</p>
          <div className="hx-benefits">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <div className="hx-benefit" key={title}>
                <span className="ico"><Icon /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hx-cta">
        <div className="container">
          <div className="hx-cta-box">
            <div>
              <h2>Ready to Start Your Wealth Journey?</h2>
              <p>Join our community of successful investors building a secure financial future</p>
            </div>
            <div className="hx-cta-actions">
              <button className="btn-light" onClick={() => navigate('/schemes')}>View Investment Schemes</button>
              <button className="btn-ghost" onClick={() => navigate('/contact')}>Contact Us Today</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
