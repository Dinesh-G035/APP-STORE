import React from 'react'

const Footer = () => {
  return (
    <div className="footer-content">
      <p>&copy; 2023 App Store. All rights reserved.</p>
      <ul>
        <li><a href="/about">About</a></li>
        <li><a href="/category">Categories</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms & Service</a></li>
      </ul>
      <div className="social-media">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a> | 
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a> | 
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </div>
  )
}

export default Footer
