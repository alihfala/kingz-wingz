import React from 'react'
import './Menu.css'

const Menu = () => {
  const flavors = [
    { name: 'Buffalo', spicy: true },
    { name: 'BBQ', spicy: false },
    { name: 'Ranch', spicy: false },
    { name: 'Honey Mustard', spicy: false },
    { name: 'Dynamite', spicy: true },
    { name: 'Sweet Chili', spicy: false }
  ]

  return (
    <div className="menu-wrapper">
      <div className="menu-background"></div>
      
      <div className="menu-container">
        {/* Header Section */}
        <div className="menu-header">
          
            <img src="/logo.png" alt="Kingz Wingz Logo" className="logo-image" />
         
          {/* <h1 className="brand-name">KING'Z WINGZ</h1> */}
          <p className="tagline">Food Truck • Fresh Wings Daily</p>
          <div className="contact-info">
            <span className="phone-icon">📞</span>
            <a 
              href="https://wa.me/96171582969" 
              className="phone-number"
              target="_blank"
              rel="noopener noreferrer"
            >
              +961 71 582 969
            </a>
          </div>
        </div>

        {/* Main Menu Card */}
        <div className="main-menu-card">
          {/* Open Wings Combo - Daily Deal */}
          <div className="open-wings-container">
            <div className="open-wings-card">
              <div className="open-wings-badge">
                DAILY DEAL
              </div>

              <div className="open-wings-header">
                <span className="flame-icon-large">🔥</span>
                <h2 className="open-wings-title">
                  OPEN WINGS COMBO
                </h2>
              </div>

              <div className="open-wings-content">
                <div className="open-wings-info">
                  <p className="open-wings-description">
                    Open Wings + Fries + Drink
                  </p>
                  <p className="open-wings-available">
                    Available every day!
                  </p>
                </div>

                <div className="open-wings-price-container">
                  <span className="open-wings-price">$10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Choose Your Sauce Section */}
          <div className="sauce-section">
            <h2 className="sauce-title">CHOOSE YOUR SAUCE</h2>
            <div className="sauce-grid">
              {flavors.map((flavor, index) => (
                <button
                  key={index}
                  className={`sauce-button ${flavor.spicy ? 'sauce-spicy' : ''} ${flavor.name === 'Ranch' ? 'sauce-selected' : ''}`}
                >
                  {flavor.spicy && <span className="sauce-flame">🔥</span>}
                  {flavor.name}
                </button>
              ))}
            </div>
          </div>

          {/* Wings Section */}
          <div className="wings-section">
            <h2 className="section-header">
              <span className="section-icon">🍗</span>
              WINGS
            </h2>
            <div className="menu-items">
              <div className="menu-item">
                <span className="item-name">6 Piece Wings</span>
                <span className="item-price">$3</span>
              </div>
              <div className="menu-item">
                <span className="item-name">10 Piece Wings</span>
                <span className="item-price">$6</span>
              </div>
              <div className="menu-item">
                <span className="item-name">20 Piece Wings</span>
                <span className="item-price">$10</span>
              </div>
            </div>
          </div>

          {/* Sides and Drinks Row */}
          <div className="sides-drinks-row">
            {/* Sides Section */}
            <div className="sides-card">
              <h2 className="section-header">
                <span className="section-icon">🍟</span>
                SIDES
              </h2>
              <div className="sides-content">
                <div className="sides-item">
                  <span className="item-name">Fries</span>
                  <span className="item-price">$2</span>
                </div>
                <p className="item-description">Golden crispy fries</p>
              </div>
            </div>

            {/* Drinks Section */}
            <div className="drinks-card">
              <h2 className="section-header">
                <span className="section-icon">🥤</span>
                DRINKS
              </h2>
              <div className="drinks-content">
                <div className="drinks-item">
                  <span className="item-name">Any Drink</span>
                  <span className="item-price">$1</span>
                </div>
                <p className="item-description">Assorted beverages</p>
              </div>
            </div>
          </div>

          {/* Combos Section */}
          <div className="combos-section">
            <h2 className="section-header">COMBOS</h2>
            <div className="menu-items">
              <div className="menu-item">
                <div className="combo-details">
                  <span className="item-name">Wings + Fries</span>
                  <span className="item-description">10 piece wings with golden fries</span>
                </div>
                <span className="item-price">$8</span>
              </div>
              <div className="menu-item combo-highlighted">
                <div className="combo-details">
                  <span className="item-name">Open Wings Combo</span>
                  <span className="item-description">Open wings + fries + drink</span>
                </div>
                <span className="item-price">$10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="menu-footer">
          <div className="footer-tagline">
            FRESH WINGS • MADE WITH LOVE
          </div>
          <p className="footer-copyright">© 2025 King'z Wingz Food Truck</p>
        </div>
      </div>
    </div>
  )
}

export default Menu

