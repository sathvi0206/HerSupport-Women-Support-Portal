import { Link } from "react-router-dom";

export default function Home() {
  return <main>
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow">KNOW YOUR RIGHTS · FIND SUPPORT</span>
        <h1>Information and support, all in one place.</h1>
        <p>Explore a directory of awareness resources, support organisations, government schemes and helplines.</p>
        <Link className="primary-button" to="/resources">Explore resources</Link>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="circle">♀</div><span>Awareness</span><span>Support</span><span>Empowerment</span></div>
    </section>
    <section className="section">
      <div className="section-heading"><div><span className="eyebrow">EXPLORE</span><h2>Find the information you need</h2></div><Link className="text-link" to="/resources">View all →</Link></div>
      <div className="category-grid">
        {["Women's Rights", "Government Schemes", "Helplines", "Support Organizations"].map(item => <Link className="category-tile" to={`/resources?category=${encodeURIComponent(item)}`} key={item}>{item}<span>Explore →</span></Link>)}
      </div>
    </section>
    <section className="notice"><strong>Important:</strong> This portal is an information directory, not an emergency service. For immediate danger, contact your local emergency services. Always verify phone numbers, eligibility and scheme details through official sources.</section>
  </main>;
}
