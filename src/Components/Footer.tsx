import {
  AlertTriangle,
  BadgeHelp,
  BriefcaseBusiness,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Info,
  LockKeyhole,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";
import BrandLogo from "@/Components/BrandLogo";

const quickLinks = [
  { name: "Home", link: "/", icon: Home },
  { name: "Services", link: "/services", icon: BriefcaseBusiness },
  { name: "FAQs", link: "/faqs", icon: HelpCircle },
  { name: "EMI Calculator", link: "/emi-calculator", icon: CreditCard },
  { name: "Blog Articles", link: "/blog", icon: FileText },
  { name: "About Us", link: "/about", icon: Info },
  { name: "Contact Us", link: "/contact", icon: PhoneCall },
];

const loanProducts = [
  { name: "Personal Loan", link: "/loans/personal-loan", icon: CreditCard },
  { name: "Business Loan", link: "/loans/business-loan", icon: BriefcaseBusiness },
  { name: "Payday Loan", link: "/loans/payday-loan", icon: Zap },
  { name: "Short Term Loan", link: "/loans/short-term-loan", icon: CreditCard },
  { name: "Loan Against Property", link: "/loans/loan-against-property", icon: Home },
  { name: "Vehicle Loan", link: "/loans/vehicle-loan", icon: CreditCard },
  { name: "Medical Loan", link: "/loans/medical-loan", icon: ShieldCheck },
];

const policies = [
  { name: "Privacy Policy", link: "/privacy-policy", icon: LockKeyhole },
  { name: "Terms & Conditions", link: "/terms-conditions", icon: FileText },
  { name: "Grievance Redressal", link: "/grievance-redressal", icon: BadgeHelp },
  { name: "Fair Practices Code", link: "/fair-practices-code", icon: FileText },
  { name: "Responsible Lending", link: "/responsible-lending", icon: ShieldCheck },
  { name: "Refund Policy", link: "/refund-policy", icon: FileText },
  { name: "Disclaimer", link: "/disclaimer", icon: AlertTriangle },
];

const locationsServed = [
  { name: "Loan in Delhi", link: "/loans/delhi", icon: MapPin },
  { name: "Loan in Delhi NCR", link: "/loans/delhi-ncr", icon: MapPin },
  { name: "Loan in Gurugram", link: "/loans/gurugram", icon: MapPin },
  { name: "Loan in Noida", link: "/loans/noida-greater-noida", icon: MapPin },
  { name: "Loan in Ghaziabad", link: "/loans/ghaziabad", icon: MapPin },
];


const contactItems = [
  { label: "Call Us (Mon–Sat, 09:30 AM – 07:00 PM IST)", value: "+91 9217086608", icon: PhoneCall, href: "tel:+919217086608" },
  { label: "Email", value: "support@waqtmoney.in", icon: Mail, href: "mailto:support@waqtmoney.in" },
  { label: "Corporate Office", value: "H-15, Sector 63, Noida (UP) 201301", icon: MapPin, href: "https://maps.google.com/?q=H-15+Sector+63+Noida+UP", target: "_blank" },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-purple-100 bg-[#faf9ff] text-slate-900">
      <div className="h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-orange-400" />

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center sm:col-span-2 sm:items-start lg:col-span-3">
            <Link to="/" aria-label="Waqt Money Home Page" className="mb-4 inline-flex w-fit items-center justify-center">
              <BrandLogo className="h-14 w-auto object-contain md:-mt-3" />
            </Link>

            <p className="mx-auto max-w-sm text-sm leading-6 text-slate-600 sm:mx-0">
              Fast approvals, simple process, and secure digital loan support
              for salaried customers.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm">
                <ShieldCheck className="h-4 w-4 text-purple-600" />
                Secure Process
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm">
                <LockKeyhole className="h-4 w-4 text-orange-500" />
                Data Protected
              </span>
            </div>
          </div>

          {/* Loan Products */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-base font-semibold text-slate-950">
              Loan Products
            </h4>
            <span className="mb-4 block h-0.5 w-10 bg-purple-600" />

            <ul className="grid gap-2.5 text-sm text-slate-600">
              {loanProducts.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2.5 transition hover:text-purple-600 hover:translate-x-0.5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-purple-600" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-base font-semibold text-slate-950">
              Quick Links
            </h4>
            <span className="mb-4 block h-0.5 w-10 bg-purple-600" />

            <ul className="grid gap-2.5 text-sm text-slate-600">
              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2.5 transition hover:text-purple-600 hover:translate-x-0.5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-purple-600" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-base font-semibold text-slate-950">
              Policies
            </h4>
            <span className="mb-4 block h-0.5 w-10 bg-orange-400" />

            <ul className="grid gap-2.5 text-sm text-slate-600">
              {policies.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2.5 transition hover:text-purple-600 hover:translate-x-0.5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h4 className="mb-3 text-base font-semibold text-slate-950">
              Contact Info
            </h4>
            <span className="mx-auto mb-4 block h-0.5 w-10 bg-purple-600 sm:mx-0" />

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.target}
                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                    className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-purple-100/90 bg-white px-3 py-2.5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-50/50 hover:shadow-md cursor-pointer"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 whitespace-nowrap text-xs xl:text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-purple-700">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Popular Locations */}
        <div className="mt-8 border-t border-purple-100 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 shrink-0">
              <MapPin className="h-4 w-4 text-purple-600" />
              Locations Served:
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {locationsServed.map((loc) => (
                <Link
                  key={loc.name}
                  to={loc.link}
                  className="rounded-full border border-purple-200 bg-white px-3 py-1 font-medium text-slate-700 shadow-2xs transition hover:border-purple-500 hover:bg-purple-50 hover:text-purple-700"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-purple-100 bg-white/85 p-4 text-center shadow-sm sm:p-5 sm:text-left">

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <AlertTriangle className="h-5 w-5" />
            </span>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-950">
                Disclaimer
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Waqt Money facilitates loans in partnership with RBI-registered
                Non-Banking Financial Companies (NBFCs) and other regulated
                financial institutions. Loan sanction, amount, interest rate,
                and disbursal are subject to the applicant's eligibility and the
                sole discretion of the lending partner. Customers are advised to
                carefully review the applicable terms and conditions before
                applying.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-3 border-t border-purple-100 pt-5 text-center text-xs text-slate-500 sm:text-left">
          <div className="flex flex-col items-center gap-3 md:flex-row md:items-center md:justify-between">
            <p>&copy; 2026 Waqt Money. All rights reserved. | NBFC Partner: Waqt Finance Pvt. Ltd.</p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-end">
              <Link
                to="/privacy-policy"
                aria-label="Read Waqt Money Privacy Policy"
                className="transition hover:text-purple-600"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms-conditions"
                aria-label="Read Waqt Money Terms and Conditions"
                className="transition hover:text-purple-600"
              >
                Terms &amp; Conditions
              </Link>

              <Link
                to="/contact"
                aria-label="Contact Waqt Money Customer Support"
                className="transition hover:text-purple-600"
              >
                Customer Support
              </Link>

              <a
                href="https://waqtfinance.com/digital-lending"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-purple-600"
              >
                NBFC Disclosure
              </a>

              <a
                href="https://cms.rbi.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-purple-600"
              >
                RBI CMS Portal
              </a>

              <a
                href="https://sachet.rbi.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-purple-600"
              >
                RBI Sachet
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-slate-500 md:flex-row">
            <p>
              RBI LICENCE NO.: B.10.00143 | CIN: U65923DL2022PTC396001 | Support: Mon–Sat, 09:30 AM – 07:00 PM IST
            </p>
            <p>
              Regd. Office: 70/261, Pratap Nagar, Sanganer, Jaipur, RJ 302033
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
