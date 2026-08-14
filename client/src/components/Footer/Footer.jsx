import { Link } from "react-router-dom";
import {
    HiOutlineArrowRight,
    HiOutlineMail,
    HiOutlinePhone,
    HiOutlineLocationMarker,
    HiOutlineChatAlt2,
} from "react-icons/hi";

import "./Footer.css";

const Footer = () => {
    return (
        <footer className="store-footer">

            {/* =========================================
          FOOTER HERO
      ========================================== */}

            <div className="footer-hero container">

                <div className="footer-hero-copy">

                    <span className="footer-kicker">
                        NIGERIAN DRINKS STORE
                    </span>

                    <h2>
                        DRINKS
                        <br />
                        <span>WORTH</span>
                        <br />
                        SHARING.
                    </h2>

                    <p className="footer-tagline">
                        Premium drinks. Trusted brands.
                        Local service.
                    </p>

                </div>

                <div className="footer-hero-visual">

                    <img
                        src="/images/footer/footer-drinks-still-life.jpg"
                        alt="Premium drink on a dark marble surface"
                    />

                    <div className="footer-hero-overlay" />

                    <div className="footer-hero-cta">

                        <div className="footer-clink">
                            <span>✦</span>
                            <span>✦</span>
                        </div>

                        <p>
                            YOUR NEXT
                            <br />
                            FAVOURITE BOTTLE
                            <br />
                            COULD BE WAITING.
                        </p>

                        <Link
                            to="/shop"
                            className="footer-shop-button"
                        >
                            Shop Drinks

                            <HiOutlineArrowRight />
                        </Link>

                    </div>

                </div>

            </div>


            {/* =========================================
          NAVIGATION
      ========================================== */}

            <div className="footer-navigation container">

                {/* SHOP */}

                <div className="footer-column">

                    <span className="footer-column-title">
                        SHOP
                    </span>

                    <Link to="/shop">
                        All Drinks
                    </Link>

                    <Link to="/shop?featured=true">
                        Best Sellers
                    </Link>

                    <Link to="/shop?new=true">
                        New Arrivals
                    </Link>

                    <Link to="/categories">
                        Categories
                    </Link>

                    <Link to="/shop">
                        Shop All
                    </Link>

                </div>


                {/* EXPLORE */}

                <div className="footer-column">

                    <span className="footer-column-title">
                        EXPLORE
                    </span>

                    <Link to="/brands">
                        Brands
                    </Link>

                    <Link to="/about">
                        About Us
                    </Link>

                    <Link to="/contact">
                        Contact Us
                    </Link>

                    <Link to="/faq">
                        FAQs
                    </Link>

                </div>


                {/* HELP */}

                <div className="footer-column">

                    <span className="footer-column-title">
                        HELP
                    </span>

                    <Link to="/ordering">
                        Ordering
                    </Link>

                    <Link to="/pickup">
                        Pickup
                    </Link>

                    <Link to="/terms">
                        Terms & Conditions
                    </Link>

                    <Link to="/privacy">
                        Privacy Policy
                    </Link>

                    <Link to="/contact">
                        Support
                    </Link>

                </div>


                {/* CONTACT */}

                <div className="footer-column footer-contact">

                    <span className="footer-column-title">
                        CONTACT
                    </span>

                    <a href="#">
                        <HiOutlineChatAlt2 />

                        <span>
                            Chat on WhatsApp
                            <small>
                                +234 000 000 0000
                            </small>
                        </span>
                    </a>

                    <a href="#">
                        <HiOutlinePhone />

                        <span>
                            Call Us
                            <small>
                                +234 000 000 0000
                            </small>
                        </span>
                    </a>

                    <a href="#">
                        <HiOutlineMail />

                        <span>
                            Email Us
                            <small>
                                hello@yourstore.com
                            </small>
                        </span>
                    </a>

                    <a href="#">
                        <HiOutlineLocationMarker />

                        <span>
                            Visit Our Store
                            <small>
                                Store location
                            </small>
                        </span>
                    </a>

                </div>


                {/* SOCIAL */}

                <div className="footer-column">

                    <span className="footer-column-title">
                        FOLLOW US
                    </span>

                    <a href="#">
                        Instagram
                    </a>

                    <a href="#">
                        WhatsApp
                    </a>

                    <a href="#">
                        TikTok
                    </a>

                    <a href="#">
                        Facebook
                    </a>

                </div>

            </div>


            {/* =========================================
          LEGAL / RESPONSIBILITY
      ========================================== */}

            <div className="footer-bottom">

                <div className="footer-bottom-inner container">

                    <div className="footer-responsibility">

                        <div className="footer-age">
                            18+
                        </div>

                        <div>
                            <strong>
                                18+ ONLY
                            </strong>

                            <p>
                                Please drink responsibly.
                                <br />
                                Not for sale to persons under 18.
                            </p>
                        </div>

                    </div>


                    <div className="footer-authentic">

                        <div className="footer-authentic-icon">
                            ✦
                        </div>

                        <div>
                            <strong>
                                AUTHENTIC BRANDS.
                            </strong>

                            <p>
                                Quality you can trust.
                            </p>
                        </div>

                    </div>


                    <div className="footer-copyright">

                        <span>
                            © {new Date().getFullYear()} Nigerian Drinks Store.
                        </span>

                        <span>
                            All rights reserved.
                        </span>

                    </div>


                    <div className="footer-legal-links">

                        <Link to="/privacy">
                            Privacy
                        </Link>

                        <span>|</span>

                        <Link to="/terms">
                            Terms
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;