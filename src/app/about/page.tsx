import Link from "next/link";

export default function Home() {
  return (
    <div>
        
  <header>
    <div className="logo">
      <Link href="/">
      <img height="400px" src="LOGO-IU-01-2048x495.png" alt="Iqra University Logo"/></Link>
      <h1></h1>
    </div>
    <nav>
      <Link href="/">Home</Link>
      <Link href="about">About</Link>
      <Link href="#">Admissions</Link>
      <Link href="contect">Contact</Link>
    </nav>
  </header>

  <section className="hero">
    <h2></h2>
  </section>

  <section className="section">
    <h2>Our Vision & Mission</h2>
    <div className="cards">
      <div className="card">
        <h3>Vision</h3>
        <p>To be a world-class institution recognized for excellence in teaching, research, and innovation.</p>
      </div>
      <div className="card">
        <h3>Mission</h3>
        <p>We aim to provide quality education, foster creativity, and prepare students to be global leaders.</p>
      </div>
    </div>
  </section>

  <section className="section">
    <h2>Why Choose Iqra University?</h2>
    <div className="features">
      <div className="feature">🌐 International Recognition</div>
      <div className="feature">🎓 Experienced Faculty</div>
      <div className="feature">🏫 Modern Campus</div>
      <div className="feature">💼 Career Opportunities</div>
      <div className="feature">📚 Research & Innovation</div>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 Iqra University | All Rights Reserved</p>
  </footer>
    </div>
  )
}