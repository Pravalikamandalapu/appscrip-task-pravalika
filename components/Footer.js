export default function Footer() {
  return (
    <footer className="site-footer">
      <section className="newsletter">
        <div className="newsletter-inner">
          <div className="left">
            <h4>BE THE FIRST TO KNOW</h4>
            <p>Sign up for updates from mettà muse.</p>
          </div>
          <div className="right">
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>
      </section>

      <hr className="footer-divider" />

      <section className="footer-links">
        <div className="col">
          <h5>mettà muse</h5>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>
        <div className="col">
          <h5>QUICK LINKS</h5>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div className="col contact">
          <h5>CONTACT US</h5>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h5>CURRENCY</h5>
          <p>🇺🇸 USD</p>
          <p className="note">
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </p>

          <div className="social">
            <h5>FOLLOW US</h5>
            <div className="icons">
              <span>📸</span>
              <span>💼</span>
            </div>
          </div>

          <div className="payments">
            <h5>mettà muse ACCEPTS</h5>
            <div className="icons">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_Pay_Logo.svg" alt="GPay" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Mastercard_2019_logo.svg" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/Amex_logo.svg" alt="Amex" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple Pay" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Logo_paypal_2014.svg" alt="PayPal" />
            </div>
          </div>
        </div>
      </section>

      <div className="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
      </div>

      <style jsx>{`
        .site-footer {
          background: #000;
          color: #fff;
          font-family: 'Poppins', sans-serif;
          padding-top: 40px;
        }

        .newsletter {
          padding: 0 20px 30px;
        }
        .newsletter-inner {
          max-width: 1150px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }
        .left h4 {
          font-weight: 600;
          margin: 0 0 8px;
        }
        .left p {
          color: #ccc;
          margin: 0;
          font-size: 14px;
        }
        .right {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 10px;
        }
        input {
          padding: 10px;
          border: 1px solid #fff;
          background: transparent;
          color: #fff;
          outline: none;
          width: 220px;
        }
        button {
          padding: 10px 20px;
          background: #fff;
          color: #000;
          border: none;
          font-weight: 500;
          cursor: pointer;
        }
        .footer-divider {
          border: 0;
          border-top: 1px solid #333;
          margin: 20px 0;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          max-width: 1150px;
          margin: 0 auto;
          padding: 20px;
          gap: 40px;
        }
        h5 {
          font-weight: 600;
          margin-bottom: 12px;
        }
        ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        li {
          margin-bottom: 6px;
          color: #bbb;
          font-size: 13px;
          cursor: pointer;
        }
        .contact p {
          color: #bbb;
          font-size: 13px;
          margin: 4px 0;
        }
        .note {
          font-size: 11px;
          color: #888;
          margin-bottom: 12px;
        }
        .social .icons {
          display: flex;
          gap: 10px;
          font-size: 18px;
          margin-top: 4px;
        }
        .payments .icons {
          display: flex;
          gap: 10px;
          margin-top: 6px;
        }
        .payments img {
          width: 40px;
          height: 25px;
          object-fit: contain;
          background: #fff;
          border-radius: 4px;
          padding: 2px;
        }
        .copyright {
          text-align: center;
          font-size: 12px;
          color: #888;
          padding: 20px 0;
          border-top: 1px solid #222;
          margin-top: 20px;
        }

        @media (max-width: 768px) {
          .footer-links {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .newsletter-inner {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}
