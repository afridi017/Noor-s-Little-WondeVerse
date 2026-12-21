import { experienceContent } from "../data/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-title">{experienceContent.title}</p>
        <p className="footer-tagline">{experienceContent.tagline}</p>
        <p className="footer-credit">
          {experienceContent.footerLine} {experienceContent.footerTagline}
        </p>
      </div>
    </footer>
  );
}
