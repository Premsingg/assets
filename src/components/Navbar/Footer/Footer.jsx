import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-content">
        <div className="footer-section">
          <h2>Cryptoplace</h2>
          <p>The world's most trusted marketplace to explore and track cryptocurrencies in real-time.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            
            
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="copyright">Copyright @ 2025, Cryptoplace - Prem Singh - All Rights Reserved.</p>
    </div>
  )
}

export default Footer