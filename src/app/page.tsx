import Link from "next/link";


export default function Home() {
  return (
    <div>
        <header>
    <img height="400px" src="LOGO-IU-01-2048x495.png" alt="Iqra University Logo"/>
    <nav>
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="about">About</Link></li>
        <li><Link href="programs">Programs</Link></li>
        <li><Link href="gallery">Gallery</Link></li>
        <li><Link href="contect">Contact</Link></li>
      </ul>
    </nav>
  </header>
<div className="hero" id="home"></div>


  <section id="about">
      
    <h1 className="op1">Welcome to Iqra University</h1>
    <p>Iqra University is committed to excellence in teaching, research, and innovation, creating future leaders with strong values and vision.</p>
    
    <h2>About Us</h2>
    <p>Iqra University is one of Pakistan's top-ranked universities, offering a wide range of undergraduate and postgraduate programs. Our mission is to foster an environment of academic excellence, creativity, and leadership. With modern facilities, world-class faculty, and a diverse community of students, we aim to provide education that prepares individuals for both local and global challenges.</p>
  </section>

  <section id="programs">
    <h2>Our Programs</h2>
    <p>We offer diverse programs including Computer Science, Business Administration, Engineering, Media Studies, Fashion Design, and many more. Our curriculum is designed to meet international standards and prepare students for successful careers.</p>
  </section>

  <section id="gallery">
    <h2>Campus Life</h2>
    <div className="gallery">
      <img src="Convocation4-1-1024x683.jpg" alt="Campus 1"/>
      <img className="op" height="190px" src="https://iqra.edu.pk/wp-content/uploads/elementor/thumbs/8-3-r2bfmxt6qaf5otouv44s1g5yc4hgkxbbwnmklx3hko.jpg" alt="Campus 2"/>
      <img height="190px" src="https://iuisl.iqra.edu.pk/wp-content/uploads/2023/08/DSC02362-scaled.webp" alt="Campus 3"/>
      <img height="190px" src="https://images.unsplash.com/photo-1498079022511-d15614cb1c02" alt="Campus 4"/>
    </div>
  </section>

  <section id="contact">
    <h2>Contact Us</h2>
    <p>Email: info@iqra.edu.pk | Phone: +92 21 111 264 264</p>
  </section>

  <footer>
    <p>&copy; 2025 Iqra University. All Rights Reserved.</p>
  </footer>
    </div>
  )
}
