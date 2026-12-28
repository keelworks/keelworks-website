import { useEffect, useState } from "react";

import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);
  const [currentEasternYear, setCurrentEasternYear] = useState(() =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
    }).format(new Date()),
  );
  var master_url =
    "https://script.google.com/macros/s/AKfycbxKix0Bf8-1P3hjlO0l-A_NyLBje2WmcPGH_1iPbcN-RU73lrPI8ETOs6U5lUWUq3rE/exec";

  useEffect(() => {
    const updateBackToTopVisibility = () => {
      setIsBackToTopVisible(window.scrollY > 300);
    };

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, {
      passive: true,
    });

    const updateEasternYear = () => {
      setCurrentEasternYear(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          year: "numeric",
        }).format(new Date()),
      );
    };

    const easternYearInterval = window.setInterval(updateEasternYear, 60_000);

    return () => {
      window.removeEventListener("scroll", updateBackToTopVisibility);
      window.clearInterval(easternYearInterval);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await fetch(master_url, {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email }),
        mode: "no-cors",
      });
    } catch (error) {
      console.error("Newsletter submission request failed.", error);
    } finally {
      setFirstName("");
      setLastName("");
      setEmail("");
      setIsSubmitting(false);
      alert("Your request was sent successfully! Thank you.");
    }
  };

  const socialLinks = (
    <div className="networks">
      <a
        href="https://www.linkedin.com/company/keelworks-foundation/"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedinIn />
      </a>
      <a
        href="https://www.youtube.com/@thekeelworksfundation8668"
        aria-label="YouTube"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaYoutube />
      </a>
      <a
        href="https://x.com/keelworksthe"
        aria-label="X"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaXTwitter />
      </a>
      <a
        href="https://www.facebook.com/TheKeelWorks"
        aria-label="Facebook"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF />
      </a>
      <a
        href="https://www.instagram.com/thekeelworks/"
        aria-label="Instagram"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram />
      </a>
    </div>
  );

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer id="connect">
      <div className="footer-top">
        <div>
          <h2>Let&apos;s Connect!</h2>
          <p>Get inspiring stories in your inbox</p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              id="newsletter-first-name"
              aria-label="First Name"
              placeholder="First Name"
              maxLength={50}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              id="newsletter-last-name"
              aria-label="Last Name"
              placeholder="Last Name"
              maxLength={50}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
            <input
              type="email"
              id="newsletter-email"
              aria-label="Email Address"
              placeholder="Email Address"
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Subscribe"}
            </button>
          </form>
          {socialLinks}
          <a
            aria-label="View KeelWorks Foundation&apos;s Candid transparency profile (opens in a new tab)"
            href="https://app.candid.org/profile/8860877/keelworks-foundation-80-0325606/?pkId=cf74f594-c58e-4cf7-8356-0f4a25cf8ace"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block h-[72px] w-[72px] bg-white"
          >
            <img
              alt="Candid Seal of Transparency"
              src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/8860877/svg"
              className="h-full w-full"
            />
          </a>
        </div>

        <nav className="footlinks" aria-label="Footer navigation">
          <Link to="/about">About Us</Link>
          <Link to="/getinvolved">Get Involved</Link>
          <Link to="/getinvolved#opportunities">Opportunities</Link>
          <Link to="/oursolutions">Our Solutions</Link>
          <Link to="/blog">News &amp; Insights</Link>
          <Link to="/success_stories">Success Stories</Link>
          <Link to="getinvolved#faq">FAQ</Link>
          <Link to="/contactus">Contact Us</Link>
          <Link to="/non_dis_policy">Non-discrimination Policy</Link>
          <Link to="/privacy_policy">Privacy Policy</Link>
        </nav>
      </div>
      <div className="legal">
        KeelWorks Foundation © {currentEasternYear}. All rights reserved. KeelWorks is a
        501(c)(3) charitable foundation (EIN: 80-0325606).
      </div>
      <button
        type="button"
        className={`kw-back-to-top${isBackToTopVisible ? " is-visible" : ""}`}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={isBackToTopVisible ? 0 : -1}
        onClick={handleBackToTop}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 19V5m-7 7 7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
