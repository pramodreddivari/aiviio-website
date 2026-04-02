import { useState, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginModal } from "@/components/LoginModal";
import { RegisterModal } from "@/components/RegisterModal";

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const handleAboutClick = (event?: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      event?.preventDefault();
      scrollToAbout();
      if (window.location.hash !== "#about") {
        window.history.replaceState(null, "", "#about");
      }
    }
  };
  const handleContactClick = (event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.location.hash !== "#contact") {
      window.history.replaceState(null, "", "#contact");
    }
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/#about" },
    { label: "All Courses", to: "/courses" },
    { label: "Free Resources", to: "/free-resources" },
    { label: "Contact", to: "#contact" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" onClick={scrollToTop} className="flex items-center gap-2 text-primary">
            <img
              src="/aiviio-logo.png"
              alt="AIVIIO logo"
              className="h-6 w-auto sm:h-7"
            />
            <span className="text-lg font-bold tracking-tight sm:text-xl">AIVIIO</span>
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={
                  link.label === "Home"
                    ? scrollToTop
                    : link.label === "About"
                      ? handleAboutClick
                      : link.label === "Contact"
                        ? handleContactClick
                      : undefined
                }
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Button variant="outline" size="sm" onClick={() => setRegisterOpen(true)}>Register</Button>
            <Button size="sm" onClick={() => setLoginOpen(true)}>Login</Button>
          </div>

          {/* Mobile toggle */}
          <button className="lg:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 pb-4 lg:hidden">
            <div className="flex flex-col gap-3 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(event) => {
                    setMobileOpen(false);
                    if (link.label === "Home") scrollToTop();
                    if (link.label === "About") handleAboutClick(event);
                    if (link.label === "Contact") handleContactClick(event);
                  }}
                  className="text-sm font-medium text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-1">
                <Button variant="outline" size="sm" onClick={() => { setRegisterOpen(true); setMobileOpen(false); }}>Register</Button>
                <Button size="sm" onClick={() => { setLoginOpen(true); setMobileOpen(false); }}>Login</Button>
              </div>
            </div>
          </div>
        )}
      </nav>
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </>
  );
};

export default Navbar;
