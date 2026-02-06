class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          will-change: transform, opacity;
display: block;
          background-color: #1e293b;
          color: white;
          padding: 4rem 2rem;
        }
        
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
        }
        
        .footer-logo {
          font-size: 1.8rem;
          font-weight: bold;
          color: white;
          margin-bottom: 1.5rem;
          display: inline-block;
        }
        
        .footer-about p {
          color: #cbd5e1;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }
        
        .footer-links h3, .footer-contact h3 {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: white;
        }
        
        .footer-links ul {
          list-style: none;
          padding: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.8rem;
        }
        
        .footer-links a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
          color: #0ea5e9;
        }
        
        .footer-contact p {
          color: #cbd5e1;
          text-decoration: none;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .footer-contact a{
        color: #cbd5e1;
        text-decoration: none;
        transition: color 0.3s ease;
        }

        .footer-contact a:hover{
        color: #0ea5e9;
        }
        
        .social-icons {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        
        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #334155;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        
        .social-icon:hover {
          background-color: #0ea5e9;
          transform: translateY(-3px);
        }
        .social-icon svg,
.footer-contact svg {
  width: 20px;
  height: 20px;
  stroke: white;
}
        .copyright {
          max-width: 1200px;
          margin: 3rem auto 0;
          padding-top: 2rem;
          border-top: 1px solid #334155;
          text-align: center;
          color: #94a3b8;
        }
        
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
          }
        }
      </style>
      
      <div class="footer-container">
        <div class="footer-about">
          <a href="/" class="footer-logo">Nikhil Paints</a>
          <p>We provide premium quality paints and professional painting services to transform your spaces into beautiful, vibrant environments.</p>
          <div class="social-icons">
            <a href="https://www.instagram.com/nikhilpaints_alwar?igsh=cXlrOHg1dHV6OHVo" target="_blank" class="social-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="17.5" cy="6.5" r="1"/>
              </svg>
            </a>
            <a href="https://wa.me/919352797395" target="_blank" class="social-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-1.8 5.3L21 21l-4.3-1.8a8.38 8.38 0 0 1-5.2 1.7A8.5 8.5 0 1 1 21 11.5z"/>
                <path d="M8.5 9.5c.5 2 3 4.5 5 5"/>
              </svg>
            </a>


            <a href="https://www.google.com/maps?client=firefox-b-d&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KcvcGBk2m3I5MUQxKQwbIXcS&daddr=Mayur+Vihar,+Malviya+Nagar,+Alwar,+Rajasthan+301001" class="social-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 5-9 13-9 13s-9-8-9-13a9 9 0 1 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div class="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            
            <li><a href="https://wa.me/919352797395">Contact</a></li>
          </ul>
        </div>
        
        <div class="footer-contact">
          <h3>Contact Us</h3>
          <p><i data-feather="map-pin"></i>ADDRESS: <a href="https://share.google/KPjqUEFr6M6XrpFX4">Nikhil paints near wondermall,malviya nagar,alwar(RAJ)<a/></p>
          <p><i data-feather="phone"></i> +91 9876543210</p>
          <p><i data-feather="mail"></i> <a href="mailto:nikhilpaintsinfo@gmail.com">nikhilpaintsinfo@gmail.com<a/></p>
          <p><i data-feather="clock"></i> Mon-Sun: 8:00 AM - 6:00 PM</p>
        </div>
      </div>
      
    `;
    
    // Replace feather icons
    setTimeout(() => {
      feather.replace({ root: this.shadowRoot });
    }, 100);
  }
}

customElements.define('custom-footer', CustomFooter);
