import Logo from "./Logo";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              A production studio run by people who build and grow content
              channels themselves. So we already know what earns attention
              before we ever start filming for you.
            </p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services">Brand Films &amp; Ads</a>
              </li>
              <li>
                <a href="#services">Product Films &amp; Explainers</a>
              </li>
              <li>
                <a href="#services">Corporate Content</a>
              </li>
              <li>
                <a href="#services">Content Creation</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#featured-work">Featured Work</a>
              </li>
              <li>
                <a href="mailto:business@eyevorytower.com">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Eyevory Tower Media</p>
          <div className="social-icons">
            <a
              href="https://www.youtube.com/@eyevorytowermedia"
              aria-label="YouTube"
              target="_blank"
              rel="noopener"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5v-7l6.3 3.5-6.3 3.5Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/eyevorytowermedia/"
              aria-label="Instagram"
              target="_blank"
              rel="noopener"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2.2.27 2.9.55.8.3 1.4.7 2 1.3.6.6 1 1.2 1.3 2 .28.7.49 1.7.55 2.9.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.27 2.2-.55 2.9-.3.8-.7 1.4-1.3 2-.6.6-1.2 1-2 1.3-.7.28-1.7.49-2.9.55-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2.2-.27-2.9-.55-.8-.3-1.4-.7-2-1.3-.6-.6-1-1.2-1.3-2-.28-.7-.49-1.7-.55-2.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.27-2.2.55-2.9.3-.8.7-1.4 1.3-2 .6-.6 1.2-1 2-1.3.7-.28 1.7-.49 2.9-.55C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52 0-4.76.07-1 .04-1.6.2-1.96.34-.5.19-.85.42-1.22.8-.38.37-.6.72-.8 1.22-.14.37-.3.95-.34 1.96C2.8 9.48 2.8 9.85 2.8 13s0 3.52.07 4.76c.04 1 .2 1.6.34 1.96.19.5.42.85.8 1.22.37.38.72.6 1.22.8.37.14.95.3 1.96.34 1.24.06 1.6.07 4.76.07s3.52 0 4.76-.07c1-.04 1.6-.2 1.96-.34.5-.19.85-.42 1.22-.8.38-.37.6-.72.8-1.22.14-.37.3-.95.34-1.96.06-1.24.07-1.6.07-4.76s0-3.52-.07-4.76c-.04-1-.2-1.6-.34-1.96a3.3 3.3 0 0 0-.8-1.22 3.3 3.3 0 0 0-1.22-.8c-.37-.14-.95-.3-1.96-.34C15.52 4 15.15 4 12 4Zm0 3.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 1.8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.3-2a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/raghunath-eyevorytower/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.15 1.45-2.15 2.94v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
