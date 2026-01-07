export default function Products() {
  return (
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
  );
}
