'use client';

import { useState, useEffect } from 'react';

export default function About() {
  return (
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
  );
}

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
