import Link from "next/link";

export default function Home() {
  return (
    <div>
          <header>
    <div className="logo">
      <Link href="/">
      <img height="400px" src="LOGO-IU-01-2048x495.png" alt="Iqra University Logo"/></Link>
    </div>
    <nav>
      <Link href="/">Home</Link>
      <Link href="about">About</Link>
      <Link href="contect">Contact</Link>
    </nav>
  </header>

  <section className="hero">
    <h2></h2>
  </section>

  <section className="contact-section">
    <div className="contact-info">
      <h3>Get in Touch</h3>
      <p>📍 Main Campus: Shaheed-e-Millat Road, Karachi, Pakistan</p>
      <p>📞 Phone: +92-21-111-264-264</p>
      <p>✉️ Email: info@iqra.edu.pk</p>
      <p>🕒 Timings: Mon - Sat (9:00 AM - 6:00 PM)</p>
    </div>

    <div className="contact-form">
      <h3>Send Us a Message</h3>
      <form>
        <input type="text" placeholder="Your Name" required/>
        <input type="email" placeholder="Your Email" required/>
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 Iqra University | All Rights Reserved</p>
  </footer>

    </div>
  )
}