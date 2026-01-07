import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <Image src="/logo-mini.png" alt="Bharath Pharmacy" className="logo-img" width={80} height={80} />
            </div>
            <p>Your trusted healthcare partner providing quality medicines and professional pharmaceutical services for over a decade.</p>
            <div className="social-links">
              <a href="#" className="social-link"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
              <a href="#" className="social-link"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><a href="/services">Prescription Filling</a></li>
              <li><a href="/services">Home Delivery</a></li>
              <li><a href="/services">Health Consultation</a></li>
              <li><a href="/services">Health Checkups</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="footer-contact">
              <p><i className="fas fa-phone"></i> +91 98849 28777</p>
              <p><i className="fas fa-phone"></i> +91 95000 16999</p>
              <p><i className="fas fa-envelope"></i> manager@bharathpharmacy-bp.com</p>
              <p><i className="fas fa-map-marker-alt"></i> 1795, TNHB Main Road, TNHB Colony,<br />Velachery West, Chennai - 600 042</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Bharath Pharmacy. All rights reserved.</p>
          <p>Under Construction</p>
          <p>A UNIT OF SJJ MEDICO PRIVATE LIMITED</p>
        </div>
      </div>
    </footer>
  );
}
