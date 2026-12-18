import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Link, useLocation } from "react-router-dom";
import BrandLogo from "@/Components/BrandLogo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loansOpen, setLoansOpen] = useState(false);
  const location = useLocation();

  const loanLinks = [
    { name: "Payday Loan", path: "/loans/payday-loan" },
    { name: "Short Term Loan", path: "/loans/short-term-loan" },
    { name: "Personal Loan", path: "/loans/personal-loan" },
    { name: "Business Loan", path: "/loans/business-loan" },
    { name: "All Loan Services", path: "/services" },
  ];

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "EMI Calculator", path: "/emi-calculator" },
    { name: "Repay", path: "/repayment" },
    { name: "Blog", path: "/blog" },
    { name: "Policies", path: "/policies" },
    { name: "Contact", path: "/contact" },
  ];

  const isLoansActive =
    location.pathname.startsWith("/loans") || location.pathname === "/services";

  const renderLinks = (isMobile = false) =>
    links.map((link) => {
      const isActive = location.pathname === link.path;

      const navLink = (
        <Link
          key={link.name}
          to={link.path}
          onClick={() => setIsOpen(false)}
          className={`relative ${
            isMobile
              ? `block rounded-md px-2 py-2.5 text-base font-medium transition ${
                  isActive
                    ? "bg-purple-50 text-purple-600 font-semibold"
                    : "text-muted-foreground hover:bg-gray-100"
                }`
              : `text-sm font-medium transition ${
                  isActive
                    ? "text-purple-600"
                    : "text-black hover:text-purple-600"
                }`
          }`}
        >
          {link.name}

          {!isMobile && (
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-purple-600 transition-all duration-300 ${
                isActive ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          )}
        </Link>
      );

      if (link.name !== "Home") {
        return navLink;
      }

      if (isMobile) {
        return (
          <div key="Home-and-Loans" className="space-y-1">
            {navLink}
            <div>
              <button
                type="button"
                onClick={() => setLoansOpen((prev) => !prev)}
                aria-expanded={loansOpen}
                className={`flex w-full items-center justify-between rounded-md px-2 py-2.5 text-base font-medium transition ${
                  isLoansActive
                    ? "bg-purple-50 text-purple-600 font-semibold"
                    : "text-muted-foreground hover:bg-gray-100"
                }`}
              >
                <span>Loans</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${loansOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div className={`${loansOpen ? "block" : "hidden"} pl-4 space-y-1`}>
                {loanLinks.map((sub) => (
                  <Link
                    key={sub.path}
                    to={sub.path}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-md px-2 py-2 text-sm font-medium transition ${
                      location.pathname === sub.path
                        ? "bg-purple-50 text-purple-600 font-semibold"
                        : "text-muted-foreground hover:bg-gray-100"
                    }`}
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      }

      return (
        <div key="Home-and-Loans" className="flex items-center gap-5 lg:gap-7">
          {navLink}
          <div className="relative group">
            <Link
              to="/services"
              className={`inline-flex items-center gap-1 text-sm font-medium transition ${
                isLoansActive
                  ? "text-purple-600"
                  : "text-black hover:text-purple-600"
              }`}
            >
              Loans
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-52 z-50">
              <div className="rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                {loanLinks.map((sub) => (
                  <Link
                    key={sub.path}
                    to={sub.path}
                    className={`block px-4 py-2 text-sm font-medium transition ${
                      location.pathname === sub.path
                        ? "bg-purple-50 text-purple-700 font-semibold"
                        : "text-slate-700 hover:bg-purple-50/70 hover:text-purple-700"
                    }`}
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    });

  return (
    <header role="banner" className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border">
      <nav aria-label="Main Navigation" className="container mx-auto flex items-center justify-between h-16 px-4">

        {/* Logo */}
        <Link to="/" aria-label="Waqt Money Home Page" className="flex h-14 w-[168px] shrink-0 items-center md:w-[190px]">
          <BrandLogo className="max-h-12 w-full object-contain object-left" priority />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {renderLinks(false)}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" aria-label="Log in to Waqt Money account">
            <Button variant="ghost" size="sm">
              Log In
            </Button>
          </Link>
          <Link to="/user/apply" aria-label="Apply now for instant personal loan">
            <Button className="bg-purple-600 text-white hover:bg-purple-700">
              Apply Now
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle mobile menu"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close mobile menu"
            className="fixed bottom-0 left-0 right-[min(18rem,85vw)] top-16 z-[60] bg-black/40 backdrop-blur-md md:hidden"
            onClick={() => setIsOpen(false)}
          />

          {/* Mobile Menu */}
          <div className="fixed right-0 top-16 z-[70] h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] w-72 max-w-[85vw] overflow-y-auto border-l border-border bg-white py-3 shadow-2xl md:hidden">
            <div className="px-4 space-y-1">
              {renderLinks(true)}

              {/* Buttons */}
              <div className="flex flex-col gap-3 pt-4">
                <Link to="/login" className="w-full">
                  <Button
                    variant="outline"
                    className="w-full h-11 text-base"
                  >
                    Log In
                  </Button>
                </Link>

                <Link to="/user/apply" className="w-full">
                  <Button
                    className="w-full h-11 text-base bg-purple-600 text-white hover:bg-purple-700"
                  >
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
