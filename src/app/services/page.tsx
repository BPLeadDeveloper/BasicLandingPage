export default function Services() {
  return (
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
  );
}
