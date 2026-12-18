/* eslint-disable react/prop-types -- header helpers use fixed, internal props. */
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/KeelWorks-logo-home.webp";
import "./Navbar.css";

const donationUrl =
  "https://www.every.org/keelworks-foundation?utm_campaign=donate-link&method=card%2Cbank%2Cpaypal%2Cvenmo%2Cgift%2Cstocks%2Cdaf#/donate/card";

const navigationItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Get Involved", to: "/getinvolved" },
  { label: "Opportunities", to: "/getinvolved#opportunities" },
  { label: "Our Solutions", to: "/oursolutions" },
  { label: "News & Insights", to: "/blog" },
  { label: "Success Stories", to: "/success_stories" },
  { label: "Values", to: "/values" },
  { label: "Contact Us", to: "/contactus" },
];

const burstPoints = [
  [0, -34],
  [23, -25],
  [35, 0],
  [24, 25],
  [0, 35],
  [-24, 25],
  [-35, 0],
  [-23, -25],
];

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return prefersReducedMotion;
}

function useDonateHeartBurst(prefersReducedMotion) {
  const [burstKey, setBurstKey] = useState(0);
  const [isBursting, setIsBursting] = useState(false);

  const startBurst = () => {
    if (prefersReducedMotion) return;
    setBurstKey((key) => key + 1);
    setIsBursting(true);
  };

  return {
    burstKey,
    isBursting,
    startBurst,
    stopBurst: () => setIsBursting(false),
  };
}

function HeartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="kw-header__heart"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

function DonateLink({ className = "", onClick, prefersReducedMotion }) {
  const { burstKey, isBursting, startBurst, stopBurst } =
    useDonateHeartBurst(prefersReducedMotion);

  return (
    <a
      className={`kw-header__donate ${className}`}
      href={donationUrl}
      onBlur={stopBurst}
      onClick={onClick}
      onFocus={startBurst}
      onPointerEnter={startBurst}
      onPointerLeave={stopBurst}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span
        aria-hidden="true"
        className={`kw-header__heart-burst${isBursting ? " is-active" : ""}`}
        key={burstKey}
      >
        <span className="kw-header__heart-ring" />
        {burstPoints.map(([x, y], index) => (
          <span
            className="kw-header__heart-dot"
            key={index}
            style={{ "--kw-dx": `${x}px`, "--kw-dy": `${y}px` }}
          />
        ))}
        <HeartIcon />
      </span>
      <span>Donate</span>
    </a>
  );
}

function isNavigationItemActive(item, routeIsActive, location) {
  if (!routeIsActive) return false;

  if (item.to === "/getinvolved") {
    return location.hash !== "#opportunities";
  }

  if (item.to === "/getinvolved#opportunities") {
    return location.hash === "#opportunities";
  }

  return true;
}

function NavigationLink({ item, location, mobile, onSelect }) {
  const className = mobile
    ? "kw-header__mobile-link"
    : "kw-header__nav-link";
  const active = location.pathname === item.to.split("#")[0] &&
    isNavigationItemActive(item, true, location);

  return (
    <NavLink
      aria-current={active ? "page" : "false"}
      className={({ isActive }) =>
        `${className}${
          isNavigationItemActive(item, isActive, location) ? " is-active" : ""
        }`
      }
      end
      onClick={onSelect}
      to={item.to}
    >
      <span className="kw-header__link-label">{item.label}</span>
    </NavLink>
  );
}

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const location = useLocation();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isMobileOpen) {
        setIsMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1249) setIsMobileOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setIsMobileOpen(false);

  return (
    <header className="kw-site-header">
      <div className="kw-header__inner">
        <Link
          aria-label="KeelWorks - Home"
          className="kw-header__logo-link"
          onClick={closeMenu}
          to="/"
        >
          <img alt="KeelWorks" src={logo} />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="kw-header__desktop-nav"
        >
          {navigationItems.map((item) => (
            <NavigationLink
              item={item}
              key={item.label}
              location={location}
              onSelect={closeMenu}
            />
          ))}
        </nav>

        <DonateLink
          className="kw-header__desktop-donate"
          onClick={closeMenu}
          prefersReducedMotion={prefersReducedMotion}
        />

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMobileOpen}
          aria-label={
            isMobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="kw-header__menu-button"
          onClick={() => setIsMobileOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          <span aria-hidden="true" className="kw-header__menu-glyph" />
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="kw-header__mobile-nav"
        hidden={!isMobileOpen}
        id="mobile-navigation"
      >
        <div className="kw-header__mobile-inner">
          {navigationItems.map((item) => (
            <NavigationLink
              item={item}
              key={item.label}
              location={location}
              mobile
              onSelect={closeMenu}
            />
          ))}
          <DonateLink
            className="kw-header__mobile-donate"
            onClick={closeMenu}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
