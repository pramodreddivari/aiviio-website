import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { name: "Instagram", href: "#", logo: "https://cdn.simpleicons.org/instagram/E4405F" },
  { name: "Facebook", href: "#", logo: "https://cdn.simpleicons.org/facebook/1877F2" },
  { name: "X", href: "#", logo: "https://cdn.simpleicons.org/x/111827" },
  { name: "YouTube", href: "#", logo: "https://cdn.simpleicons.org/youtube/FF0000" },
];
const whatsappLink =
  "https://wa.me/919999999999?text=Hello%20AIVIIO%20Team%2C%20I%20need%20more%20information.";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border bg-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-primary">
              <img src="/aiviio-logo.png" alt="AIVIIO logo" className="h-6 w-auto" />
              <span className="text-lg font-bold tracking-tight">AIVIIO</span>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Empowering careers through AI-powered education.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md"
                >
                  <img src={social.logo} alt={`${social.name} icon`} className="h-4 w-4 object-contain" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
            <ul className="mt-2 space-y-1.5">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link to="/courses" className="text-sm text-muted-foreground hover:text-primary">Courses</Link></li>
              <li><Link to="/#about" className="text-sm text-muted-foreground hover:text-primary">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Support</h4>
            <ul className="mt-2 space-y-1.5">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Help Center</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <ul className="mt-2 space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={14} className="text-primary" /> hello@aiviio.com
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={14} className="text-primary" /> +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} className="text-primary" /> San Francisco, CA
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md px-1 py-0.5 text-sm text-muted-foreground transition-colors hover:text-green-600"
                >
                  <img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="WhatsApp icon" className="h-4 w-4 object-contain" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AIVIIO. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
