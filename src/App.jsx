import React from 'react'

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
)

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"></path>
  </svg>
)

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
)

const menuItems = [
  { category: 'Signature', name: 'ROCCA Wagyu Tenderloin', description: 'A5 Wagyu beef with truffle sauce and roasted vegetables', price: 'Rp 285.000', image: 'https://images.unsplash.com/photo-1546833999-877b37c2e5c6?w=600&q=80' },
  { category: 'Seafood', name: 'Grilled Sea Bass', description: 'Fresh sea bass with lemon caper butter and asparagus', price: 'Rp 145.000', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80' },
  { category: 'Appetizer', name: 'Burrata Caprese', description: 'Creamy burrata with heirloom tomatoes and basil pesto', price: 'Rp 85.000', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80' },
  { category: 'Pasta', name: 'Black Ink Squid Pasta', description: 'Fresh squid ink pasta with calamari and cherry tomatoes', price: 'Rp 95.000', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80' },
  { category: 'Dessert', name: 'Deconstructed Tiramisu', description: 'Classic tiramisu reimagined with espresso foam', price: 'Rp 55.000', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80' },
  { category: 'Wine', name: 'House Red Selection', description: 'Curated house wine by the glass — Cabernet Sauvignon', price: 'Rp 75.000', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80' },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'ROCCA Interior' },
  { src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80', alt: 'Seafood Dish' },
  { src: 'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=400&q=80', alt: 'Wine' },
  { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80', alt: 'Bar' },
  { src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80', alt: 'Dessert' },
]

function App() {
  const whatsappNumber = '6281155500072'
  const whatsappMessage = encodeURIComponent('Halo ROCCA Restaurant! Saya ingin reservasi meja.')
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a href="#" className="navbar-logo">ROCCA</a>
          <ul className="navbar-links">
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#location">Location</a></li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{padding: '10px 24px', fontSize: '0.8rem'}}>
            <WhatsAppIcon /> Reservasi
          </a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <span className="hero-tag">★ Fine Dining · Est. 2018</span>
          <h1>ROCCA</h1>
          <p className="hero-subtitle">
            An elevated dining experience in Samarinda. 
            Where culinary artistry meets timeless elegance.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">View Menu</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon /> Contact Us
            </a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item"><h3>5.0</h3><p>Google Rating</p></div>
            <div className="stat-item"><h3>166</h3><p>Reviews</p></div>
            <div className="stat-item"><h3>40+</h3><p>Menu Items</p></div>
            <div className="stat-item"><h3>8</h3><p>Years Excellence</p></div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80" alt="ROCCA Restaurant" />
            </div>
            <div className="about-content">
              <h2>Elevated Dining, Perfected</h2>
              <p>
                ROCCA Restaurant menyajikan pengalaman fine dining dengan 
                hidangan internasional premium yang disiapkan dengan presisi 
                dan passion oleh chef berpengalaman.
              </p>
              <p>
                Dengan rating sempurna 5.0 bintang, kami berkomitmen 
                menghadirkan yang terbaik untuk setiap tamu yang datang.
              </p>
              <div className="about-features">
                <div className="about-feature"><div className="about-feature-icon">🥩</div><span>Premium Steaks</span></div>
                <div className="about-feature"><div className="about-feature-icon">🍷</div><span>Wine Selection</span></div>
                <div className="about-feature"><div className="about-feature-icon">👨‍🍳</div><span>Expert Chef</span></div>
                <div className="about-feature"><div className="about-feature-icon">⭐</div><span>5.0 Star Rating</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="menu" id="menu">
        <div className="container">
          <div className="menu-header">
            <h2>Curated Menu</h2>
            <p>Chef's selection of signature dishes and seasonal favorites</p>
          </div>
          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <div className="menu-card" key={index}>
                <div className="menu-card-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="menu-card-content">
                  <span className="menu-card-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-card-footer">
                    <span className="menu-card-price">{item.price}</span>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="menu-card-btn">Reservasi</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <h2>Gallery</h2>
            <p>The ROCCA Experience</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div className="gallery-item" key={index}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="location" id="location">
        <div className="container">
          <div className="location-grid">
            <div className="location-info">
              <h2>Visit ROCCA</h2>
              <p>Experience fine dining at its finest in the heart of Samarinda.</p>
              <div className="location-details">
                <div className="location-detail">
                  <div className="location-detail-icon"><MapPinIcon /></div>
                  <div className="location-detail-content">
                    <h4>Address</h4>
                    <p>Samarinda, Kalimantan Timur, Indonesia</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><PhoneIcon /></div>
                  <div className="location-detail-content">
                    <h4>Phone / WhatsApp</h4>
                    <p>+62 811-5550-0072</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><ClockIcon /></div>
                  <div className="location-detail-content">
                    <h4>Hours</h4>
                    <p>Tuesday - Sunday: 18.00 - 23.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="location-map">
              <div style={{ textAlign: 'center', padding: '48px 32px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📍</div>
                <h3 style={{ fontFamily: 'EB Garamond, serif', fontSize: '1.3rem', color: '#c9a96e', marginBottom: '8px', letterSpacing: '2px' }}>Samarinda, Kalimantan Timur</h3>
                <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px', fontSize: '0.9rem', letterSpacing: '1px' }}>ROCCA Restaurant Samarinda</p>
                <a 
                  href="https://www.google.com/maps/search/ROCCA+Restaurant+Samarinda" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ background: '#c9a96e', color: '#0d0d0d', padding: '12px 28px', textDecoration: 'none', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', display: 'inline-block' }}
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Reserve Your Table</h2>
          <p>Contact us via WhatsApp for reservations and special event inquiries.</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="cta-whatsapp">
            <WhatsAppIcon /> WhatsApp Reservation
          </a>
          <p className="cta-phone">+62 811-5550-0072</p>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>ROCCA</h3>
              <p>Fine dining excellence in Samarinda. Culinary artistry meets timeless elegance since 2018.</p>
            </div>
            <div className="footer-links">
              <h4>Menu</h4>
              <ul>
                <li><a href="#menu">Signature</a></li>
                <li><a href="#menu">Seafood</a></li>
                <li><a href="#menu">Pasta</a></li>
                <li><a href="#menu">Wine</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Info</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#location">Location</a></li>
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 ROCCA Restaurant Samarinda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
