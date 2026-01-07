'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

function CounterItem({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const increment = target / 100;
          const timer = setInterval(() => {
            setCount((prev) => {
              if (prev >= target) {
                clearInterval(timer);
                return target;
              }
              return prev + increment;
            });
          }, 20);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.querySelector(`[data-target="${target}"]`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="stat-item">
      <div className="stat-number" data-target={target}>
        {Math.floor(count).toLocaleString()}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="floating-pills">
            <div className="pill pill-1" style={{animationDelay: '0s', animationDuration: '6s'}}></div>
            <div className="pill pill-2" style={{animationDelay: '0.5s', animationDuration: '7s'}}></div>
            <div className="pill pill-3" style={{animationDelay: '1s', animationDuration: '8s'}}></div>
            <div className="pill pill-4" style={{animationDelay: '1.5s', animationDuration: '9s'}}></div>
            <div className="pill pill-5" style={{animationDelay: '2s', animationDuration: '10s'}}></div>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-line">Welcome to</span>
              <Image src="/logo.png" alt="Bharath Pharmacy" className="hero-logo" width={300} height={150} />
            </h1>
            <p className="hero-subtitle">Your trusted healthcare partner providing quality medicines and professional pharmaceutical services</p>
            <div className="hero-buttons">
              <Link href="/products" className="btn btn-primary">Shop Now</Link>
              <Link href="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="pharmacy-illustration">
              <div className="medicine-bottle"></div>
              <div className="stethoscope"></div>
              <div className="heart-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Products</h2>
            <p className="section-subtitle">Quality medicines and healthcare products for your well-being</p>
          </div>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-pills"></i>
              </div>
              <h3>Prescription Medicines</h3>
              <p>Authentic prescription drugs from trusted manufacturers with proper quality assurance.</p>
              <div className="product-features">
                <span className="feature">FDA Approved</span>
                <span className="feature">Quality Assured</span>
              </div>
            </div>
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-heartbeat"></i>
              </div>
              <h3>Health Supplements</h3>
              <p>Vitamins, minerals, and nutritional supplements to support your healthy lifestyle.</p>
              <div className="product-features">
                <span className="feature">Natural</span>
                <span className="feature">Effective</span>
              </div>
            </div>
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-baby"></i>
              </div>
              <h3>Baby Care</h3>
              <p>Safe and gentle products for your little ones, from feeding to skincare.</p>
              <div className="product-features">
                <span className="feature">Safe</span>
                <span className="feature">Gentle</span>
              </div>
            </div>
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Herbal Products</h3>
              <p>Natural herbal remedies and traditional medicines for holistic wellness.</p>
              <div className="product-features">
                <span className="feature">Organic</span>
                <span className="feature">Traditional</span>
              </div>
            </div>
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-first-aid"></i>
              </div>
              <h3>First Aid</h3>
              <p>Complete first aid supplies and emergency medical equipment for home and office.</p>
              <div className="product-features">
                <span className="feature">Complete</span>
                <span className="feature">Emergency Ready</span>
              </div>
            </div>
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-spa"></i>
              </div>
              <h3>Personal Care</h3>
              <p>Skincare, haircare, and personal hygiene products for your daily routine.</p>
              <div className="product-features">
                <span className="feature">Premium</span>
                <span className="feature">Daily Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Comprehensive pharmaceutical services for your convenience</p>
          </div>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-prescription-bottle-alt"></i>
              </div>
              <div className="service-content">
                <h3>Prescription Filling</h3>
                <p>Fast and accurate prescription filling with digital verification and safety checks.</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-truck"></i>
              </div>
              <div className="service-content">
                <h3>Home Delivery</h3>
                <p>Free home delivery for orders above ₹500. Same-day delivery available in local areas.</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-user-md"></i>
              </div>
              <div className="service-content">
                <h3>Pharmacist Consultation</h3>
                <p>Professional consultation with licensed pharmacists for medication guidance.</p>
              </div>
            </div>
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-thermometer-half"></i>
              </div>
              <div className="service-content">
                <h3>Health Checkups</h3>
                <p>Basic health screening services including BP, sugar level, and temperature checks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Bharath Pharmacy</h2>
              <p>Established with a commitment to providing quality healthcare solutions, Bharath Pharmacy has been serving the community for over a decade. We pride ourselves on maintaining the highest standards in pharmaceutical care.</p>
              <div className="about-features">
                <div className="feature-item">
                  <i className="fas fa-award"></i>
                  <div>
                    <h4>Quality Assurance</h4>
                    <p>All products undergo rigorous quality checks</p>
                  </div>
                </div>
                <div className="feature-item">
                  <i className="fas fa-users"></i>
                  <div>
                    <h4>Expert Team</h4>
                    <p>Licensed pharmacists and healthcare professionals</p>
                  </div>
                </div>
                <div className="feature-item">
                  <i className="fas fa-clock"></i>
                  <div>
                    <h4>24/7 Service</h4>
                    <p>Round the clock availability for emergencies</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-stats">
              <CounterItem target={10000} label="Happy Customers" />
              <CounterItem target={5000} label="Products Available" />
              <CounterItem target={10} label="Years of Service" />
              <CounterItem target={24} label="Hours Support" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Contact Us</h2>
            <p className="section-subtitle">Get in touch with us for any inquiries or assistance</p>
          </div>
          <div className="contact-content">
          <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-details">
                  <h3>Address</h3>
                  <p>1795, TNHB Main Road, TNHB Colony,<br />Velachery West, Chennai - 600 042</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-details">
                  <h3>Phone</h3>
                  <p>+91 98849 28777</p>
                  <p>+91 95000 16999</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>manager@bharathpharmacy-bp.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="contact-details">
                  <h3>Business Hours</h3>
                  <p>Mon-Sat: 9AM-10PM<br />Sun: 9AM-11PM</p>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form id="contactForm">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Your Phone" />
                </div>
                <div className="form-group">
                  <select>
                    <option value="">Select Service</option>
                    <option value="prescription">Prescription Filling</option>
                    <option value="delivery">Home Delivery</option>
                    <option value="consultation">Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
