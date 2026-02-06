class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          width: 100%;
          top: 0;
          left: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .scrolled {
          background-color: rgba(255, 255, 255, 0.98) !important;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        nav {
          padding: 1rem 2rem;
          background-color: transparent;
          transition: all 0.3s ease;
        }
        
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          color: white;
          transition: color 0.3s ease;
        }
        
        .scrolled .logo {
          color: #0ea5e9;
        }
        
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-links a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }
        
        .scrolled .nav-links a {
          color: #334155;
        }
        
        .nav-links a:hover {
          color: #f97316;
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #f97316;
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }
        
        .scrolled .mobile-menu-btn {
          color: #334155;
        }
        
        .mobile-menu {
          display: none;
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          background-color: white;
          padding: 2rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          z-index: 999;
        }
        
        .mobile-menu.active {
          display: block;
        }
        
        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .mobile-links a {
          color: #334155;
          text-decoration: none;
          font-weight: 500;
          font-size: 1.1rem;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .logo {
            font-size: 1.3rem;
          }
        }
      </style>
      <nav id="navbar" aria-label="Main navigation">
        <div class="nav-container">
          <a href="/" class="logo">Nikhil Paints</a>
          <div class="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            
            <a href="https://wa.me/919352797395" target="_blank">Contact</a>
          </div>
          <button class="mobile-menu-btn">
            <i data-feather="menu"></i>
          </button>
        </div>
        <div class="mobile-menu">
          <div class="mobile-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            
            <a href="tel:+919352797395">Contact</a>
          </div>
        </div>
      </nav>
    `;
    
    // Mobile menu toggle
    const mobileBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
    const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');
    
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      feather.replace();
    });
    
    // Navbar scroll effect
    const navbar = this.shadowRoot.querySelector('#navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);