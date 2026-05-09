
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>Stayhome</h4>
          <p>
            Far far away, behind the word mountains, far from the countries.
          </p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Community</h4>
          <ul>
            <li><a href="#">➜ Search Properties</a></li>
            <li><a href="#">➜ For Agents</a></li>
            <li><a href="#">➜ Reviews</a></li>
            <li><a href="#">➜ FAQs</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>About Us</h4>
          <ul>
            <li><a href="#">➜ Our Story</a></li>
            <li><a href="#">➜ Meet the team</a></li>
            <li><a href="#">➜ Careers</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#">➜ About Us</a></li>
            <li><a href="#">➜ Press</a></li>
            <li><a href="#">➜ Contact</a></li>
            <li><a href="#">➜ Careers</a></li>
          </ul>
        </div>

        <div className="footer-column">
         
          <ul className="contact-info">
             <h4>Have a Questions?</h4>
            <li><i className="fas fa-map-marker-alt"></i> 203 Fake St. Mountain View, San Francisco, California, USA</li>
            <li><i className="fas fa-phone"></i> +2 392 3929 210</li>
            <li><i className="fas fa-paper-plane"></i> info@yourdomain.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright ©2025 All rights reserved | This template is made with <span>❤</span> by <a href="#">Colorlib</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
