import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  IndianRupee,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Scale,
  HelpCircle,
  FileText,
  ChevronDown,
  Sparkles,
  Check,
  Zap,
  UserCheck,
  Building2,
  Calendar,
  ArrowRightLeft,
  ExternalLink
} from "lucide-react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SEO from "@/Components/SEO";

export default function ShortTermLoan() {
  const faqs = [
    {
      q: "1. What is a Short Term Loan?",
      a: "A Short Term Loan is an unsecured loan repaid over a brief short-term schedule (15 to 90 days / 1 to 3 months), designed to bridge temporary cash flow gaps or unexpected expenses with upfront KFS & APR transparency."
    },
    {
      q: "2. Who is eligible for a Short Term Loan?",
      a: "Salaried Indian residents aged 21 to 58 years earning a minimum monthly net salary of ₹20,000+ via bank transfer are eligible. Moderate or thin CIBIL histories are evaluated alongside salary continuity and bank cash flow."
    },
    {
      q: "3. What documents are required for a Short Term Loan?",
      a: "You need your Aadhaar Card, PAN Card (digital e-KYC), latest salary slips (1–3 months), and 3 to 6 months of salary bank statements."
    },
    {
      q: "4. What is the repayment period for a Short Term Loan?",
      a: "Repayment tenure spans 15 to 90 days (1 to 3 months) aligned with your salary or income schedule and disclosed clearly in your Key Fact Statement (KFS)."
    },
    {
      q: "5. How is interest calculated on a Short Term Loan?",
      a: "Interest rate, processing fee (5%–10% + 18% GST), net disbursal, and annualized APR are determined based on sanctioned amount and tenure, and disclosed upfront in your Key Fact Statement (KFS) prior to consent."
    },
    {
      q: "6. Can I repay my Short Term Loan early or cancel under cooling-off rules?",
      a: "Yes. Loans include a 2-day cooling-off / look-up period to exit by repaying principal plus proportionate APR with zero penalty. For subsequent early closure, contact support@waqtmoney.in or +91-9217086608."
    },
    {
      q: "7. How do I apply for a Short Term Loan online?",
      a: "Complete the digital eligibility form, verify PAN, Aadhaar, and bank statements online, review your Key Fact Statement (KFS) & APR upfront, e-Sign consent, and receive approved funds via IMPS/NEFT."
    },
    {
      q: "8. Is a Short Term Loan different from a Personal Loan?",
      a: "Yes. A Short Term Loan offers brief, flexible short-cycle repayment (15–90 days / 1–3 months) for temporary emergencies, whereas a Personal Loan covers larger amounts over multi-year (12–60 month) EMIs."
    },
    {
      q: "9. Can I get a Short Term Loan with a low or moderate CIBIL score?",
      a: "Yes — while CIBIL history is verified during underwriting, Waqt Finance evaluates regular monthly salary credits (₹20,000+) and bank cash flow; timely repayment also supports your CIBIL health."
    },
    {
      q: "10. Who is the lender and does Waqt Money charge advance approval fees?",
      a: "Short-term loans are issued via RBI-registered NBFC Waqt Finance Pvt. Ltd. (Reg. No. B.10.00143). Waqt Money never charges upfront approval fees or asks for security deposits via personal UPI before sanction."
    }
  ];

  const schema = [
    {
      "@type": "Organization",
      "@id": "https://waqtmoney.com/#organization",
      "name": "Waqt Money",
      "legalName": "Waqt Finance Private Limited",
      "url": "https://waqtmoney.com/",
      "logo": "https://waqtmoney.com/waqt-money-logo-imgg.png",
      "image": "https://waqtmoney.com/og-banner-1200x630.webp",
      "telephone": "+91-9217086608",
      "email": "support@waqtmoney.in",
      "identifier": [
        { "@type": "PropertyValue", "propertyID": "NBFC Registration Number", "value": "B.10.00143" },
        { "@type": "PropertyValue", "propertyID": "CIN", "value": "U65923DL2022PTC396001" }
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "H-15, BSI Business Park, H Block, Sector 63",
        "addressLocality": "Noida",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201301",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://waqtfinance.com/",
        "https://www.linkedin.com/company/waqt-finance-pvt-ltd/"
      ]
    },
    {
      "@type": "FinancialService",
      "@id": "https://waqtmoney.com/#financialservice",
      "name": "Waqt Money",
      "url": "https://waqtmoney.com/",
      "provider": { "@id": "https://waqtmoney.com/#organization" },
      "areaServed": { "@type": "Country", "name": "India" },
      "priceRange": "₹5,000 - ₹10,00,000",
      "telephone": "+91-9217086608",
      "email": "support@waqtmoney.in",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "19:00"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://waqtmoney.com/#website",
      "url": "https://waqtmoney.com/",
      "name": "Waqt Money",
      "publisher": { "@id": "https://waqtmoney.com/#organization" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://waqtmoney.com/loans/short-term-loan#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://waqtmoney.com/" },
        { "@type": "ListItem", "position": 2, "name": "Loans", "item": "https://waqtmoney.com/services" },
        { "@type": "ListItem", "position": 3, "name": "Short-Term Loan", "item": "https://waqtmoney.com/loans/short-term-loan" }
      ]
    },
    {
      "@type": "LoanOrCredit",
      "@id": "https://waqtmoney.com/loans/short-term-loan#product",
      "name": "Waqt Money Short-Term Loan Online",
      "alternateName": "Emergency Short-Term Loan India",
      "loanType": "Short-Term Loan",
      "description": "Unsecured short-term loans online in India with digital e-KYC, flexible short tenure (15–90 days / 1–3 months), upfront Key Fact Statement (KFS) & APR disclosure, 2-day cooling-off period, and direct bank transfer via RBI-registered NBFC Waqt Finance Private Limited (B.10.00143).",
      "url": "https://waqtmoney.com/loans/short-term-loan",
      "currency": "INR",
      "amount": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "minValue": 5000,
        "maxValue": 100000
      },
      "loanTerm": {
        "@type": "QuantitativeValue",
        "minValue": 15,
        "maxValue": 90,
        "unitCode": "DAY"
      },
      "annualPercentageRate": "Up to ~464.17% indicative (exact KFS APR disclosed prior to consent)",
      "feesAndCommissionsSpecification": "Processing fee of 5%–10% plus 18% GST on the processing fee. Includes a 2-day cooling-off period. Exact interest, net disbursal, and APR are disclosed upfront in the Key Fact Statement (KFS) prior to consent.",
      "requiredCollateral": "None — Unsecured Loan",
      "provider": { "@id": "https://waqtmoney.com/#organization" },
      "areaServed": { "@type": "Country", "name": "India" },
      "audience": {
        "@type": "Audience",
        "audienceType": "Salaried employees aged 21–58 years earning minimum ₹20,000+ monthly salary"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://waqtmoney.com/loans/short-term-loan#faq",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q.replace(/^\d+\.\s*/, ""),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  return (
    <>
      <SEO
        title="Short Term Loan Online India: Fast Approval, KFS & Rates | Waqt Money"
        description="Apply for an unsecured short term loan online with paperless e-KYC, upfront Key Fact Statement (KFS) & APR, 2-day cooling-off & direct bank disbursal via Waqt Finance Pvt Ltd (B.10.00143)."
        keywords="short term loan, short term loan online, short term loan online india, short term loan for 1 month, short term loan for 3 months, emergency cash loan online, short term loan for salaried"
        canonicalUrl="https://waqtmoney.com/loans/short-term-loan"
        schema={schema}
      />
      <Navbar />

      <main className="bg-gradient-to-b from-white via-[#fbf9ff] to-white pt-24 min-h-screen text-slate-800">
        {/* Visible Breadcrumb */}
        <nav className="container mx-auto px-4 py-3 text-sm text-slate-500" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center space-x-2">
            <li>
              <Link to="/" className="hover:text-purple-600 transition-colors">Waqt Money Instant Loan</Link>
            </li>
            <li className="before:content-['/'] before:mr-2">
              <Link to="/services" className="hover:text-purple-600 transition-colors">Loans</Link>
            </li>
            <li className="before:content-['/'] before:mr-2 text-slate-800 font-medium" aria-current="page">
              Short-Term Loan
            </li>
          </ol>
        </nav>

        {/* Section 1: Hero & Metric Strip */}
        <section className="container mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-purple-800 mb-5">
              <Zap className="h-3.5 w-3.5 shrink-0" /> RBI-Registered NBFC (B.10.00143) • Flexible Short-Tenure Credit • Upfront KFS &amp; APR
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Short-Term Loan Online in India – Fast Emergency Funding with Upfront KFS
            </h1>
            <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed">
              Apply for an unsecured short-term loan online starting from ₹5,000 up to ₹1,00,000 with flexible tenure (15–90 Days / 1–3 Months), 100% digital PAN &amp; Aadhaar e-KYC, upfront Key Fact Statement (KFS) &amp; APR disclosure, and fast IMPS bank transfer via RBI-registered NBFC Waqt Finance Private Limited (Reg. No. B.10.00143).
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link to="/user/apply">
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#8048e2] px-7 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:bg-[#6d28d9] shadow-[0_4px_14px_rgba(128,72,226,0.35)] hover:shadow-[0_6px_20px_rgba(128,72,226,0.45)] hover:scale-[1.02] cursor-pointer">
                  Apply Now
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </button>
              </Link>
              <a href="#cost-example">
                <button className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white px-7 text-sm sm:text-base font-semibold text-slate-800 transition-all duration-200 hover:bg-purple-50/60 hover:border-purple-300 hover:text-purple-700 cursor-pointer shadow-2xs">
                  View KFS &amp; Cost Example →
                </button>
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Disbursal speed depends on digital e-KYC completion, bank statement verification, KFS acceptance, and IMPS/NEFT banking hours.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -z-0 pointer-events-none"></div>
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 relative z-10">
              <Clock className="h-5 w-5 text-purple-600" /> Key Features at a Glance
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 relative z-10">
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100/50">
                <p className="text-xs text-slate-500 uppercase font-semibold">Loan Amount</p>
                <p className="text-xl font-bold text-purple-700 mt-1">₹5,000 – ₹1,00,000</p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100/50">
                <p className="text-xs text-slate-500 uppercase font-semibold">Repayment Tenure</p>
                <p className="text-xl font-bold text-purple-700 mt-1">15 – 90 Days (1–3 Months)</p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100/50">
                <p className="text-xs text-slate-500 uppercase font-semibold">Processing Fee</p>
                <p className="text-xl font-bold text-purple-700 mt-1">5% – 10% + 18% GST</p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100/50">
                <p className="text-xs text-slate-500 uppercase font-semibold">Exit Policy</p>
                <p className="text-xl font-bold text-purple-700 mt-1">2-Day Cooling-Off Period</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: What is a Short Term Loan? */}
        <section className="bg-white py-16 border-t border-purple-50">
          <div className="container mx-auto px-4 max-w-4xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center gap-3">
                <BookOpen className="h-7 w-7 text-purple-600 shrink-0" />
                What is a Short-Term Loan?
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                A Short-Term Loan is an unsecured credit facility designed to be repaid over a defined short cycle — between 15 and 90 days (1 to 3 months) — rather than multi-year EMIs. It bridges temporary cash flow gaps such as urgent medical bills, rent dues, or mid-month household emergencies without requiring collateral or a guarantor.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                It sits squarely between a single-paycheck{" "}
                <Link to="/loans/payday-loan" className="font-semibold text-purple-700 underline hover:text-purple-900">
                  Payday Loan
                </Link>{" "}
                (built strictly until your upcoming salary date) and a multi-year{" "}
                <Link to="/loans/personal-loan" className="font-semibold text-purple-700 underline hover:text-purple-900">
                  Personal Loan
                </Link>{" "}
                (12–60 months). Eligibility is evaluated primarily on your monthly salary continuity, bank statements, and credit profile, with full digital KYC and an upfront Key Fact Statement (KFS) showing all interest, fees, and APR before consent.
              </p>
            </div>
          </div>
        </section>

        {/* Features & Benefits */}
        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Features &amp; Benefits of a Short-Term Loan
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                A Short-Term Loan from Waqt Money is built around speed, KFS transparency, and 1–3 month flexibility:
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <IndianRupee className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">₹5,000 – ₹1,00,000 Cap</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sanctioned loan limits tailored to your ₹20,000+ monthly salary and short-term requirement.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <Clock className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">15–90 Day Tenure (1–3 Months)</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Repay comfortably over 15 to 90 days instead of locking into multi-year EMI commitments.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <Calendar className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">2-Day Cooling-Off Period</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Exit within 2 days of disbursal by paying only principal plus proportionate APR — zero exit penalty.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <ShieldCheck className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">Upfront KFS &amp; 5%–10% PF</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  5%–10% processing fee (+ 18% GST), exact interest, net disbursal, and APR shown upfront in KFS.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <Sparkles className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">Income-First CIBIL Check</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Moderate or thin CIBIL scores are reviewed fairly alongside active monthly salary credits.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <FileText className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">Minimal Paperless e-KYC</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Verify digitally with PAN, Aadhaar e-KYC, salary slips, and bank statements — zero collateral.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <UserCheck className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">Direct IMPS/NEFT Disbursal</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Approved funds go directly from RBI-registered NBFC Waqt Finance to your verified bank account.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <Building2 className="h-8 w-8 text-purple-600 mb-3" />
                <h3 className="text-base font-semibold text-slate-900 mb-2">Zero Upfront Fees</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We never ask for advance approval charges or transfers to personal UPI IDs before sanction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Common Uses */}
        <section className="container mx-auto px-4 py-16 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Common Uses of a Short-Term Loan
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              A Short-Term Loan can help cover a range of temporary needs, including:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-base">Primary Everyday Needs</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Medical Emergencies:</strong> Sudden hospital or pharmacy costs before your next paycheck.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Household &amp; Rent Dues:</strong> Bridging essential monthly obligations during a cash crunch.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Utility &amp; School Fee Bills:</strong> Clearing time-sensitive dues without late penalties.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Credit Card Dues:</strong> Avoiding steep revolving penalties by clearing overdue card bills.
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm space-y-3">
              <h3 className="font-bold text-slate-900 text-base">Emergency Funding Scenarios</h3>
              <p className="text-xs text-slate-500">Commonly used as a 15–90 day credit bridge for:</p>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Medical emergencies
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Utility bills
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Household expenses
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Rent payments
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Vehicle/home repairs
                </div>
                <div className="p-2.5 rounded-xl bg-purple-50/60 text-xs font-semibold text-purple-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span> Temporary cash gaps
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Can Apply & Section 6: Eligibility */}
        <section id="eligibility" className="bg-slate-50 py-16 scroll-mt-24">
          <div className="container mx-auto px-4 max-w-4xl space-y-10">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Short-Term Loan Eligibility (₹20,000+ Salary &amp; CIBIL Evaluation)
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                Simple, transparent eligibility criteria designed for fast online approval:
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-sm space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </div>
                <p className="text-sm text-slate-700">Indian resident aged 21 to 58 years</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </div>
                <p className="text-sm text-slate-700">
                  <strong>Minimum monthly net salary: ₹20,000+ credited directly via bank transfer</strong> (salaried employees with stable employment)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </div>
                <p className="text-sm text-slate-700">
                  <strong>Income-First CIBIL Evaluation:</strong> Credit check performed alongside salary continuity; moderate or thin CIBIL profiles considered
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </div>
                <p className="text-sm text-slate-700">Valid PAN Card, Aadhaar e-KYC, recent salary slips, and 3–6 months salary bank statements</p>
              </div>
            </div>

            <div className="text-center">
              <Link to="/user/apply">
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-purple-600 px-8 text-base font-semibold text-white transition hover:bg-purple-700 shadow-md">
                  Check Your Eligibility →
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Documents Required */}
        <section className="container mx-auto px-4 py-16 max-w-4xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Documents Required
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              100% digital verification with minimal documents:
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
            <ul className="grid sm:grid-cols-2 gap-4">
              <li className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" /> Aadhaar Card (Digital e-KYC)
              </li>
              <li className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" /> PAN Card Verification
              </li>
              <li className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" /> Latest Salary Slips (1–3 Months)
              </li>
              <li className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" /> 3–6 Months Salary Bank Statement
              </li>
            </ul>
          </div>
        </section>

        {/* Section 8: Interest Rate, Fees & Static Cost/APR KFS Example Table */}
        <section id="cost-example" className="bg-slate-50 py-16 scroll-mt-24">
          <div className="container mx-auto px-4 max-w-4xl space-y-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Interest Rate, Fees &amp; Representative KFS Cost Example
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                Every short-term loan offer includes an upfront Key Fact Statement (KFS) disclosing exact interest, processing fee (5%–10% + 18% GST), net disbursal, and annualized APR prior to consent.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden p-5 sm:p-8 space-y-5">
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-purple-900 text-white font-semibold">
                      <th className="py-3.5 px-4">Term / Charge Component</th>
                      <th className="py-3.5 px-4">Short Cycle (₹20,000 / 30 Days)</th>
                      <th className="py-3.5 px-4">Extended Tenure (₹50,000 / 60 Days)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Sanctioned Principal</td>
                      <td className="py-3 px-4">₹20,000</td>
                      <td className="py-3 px-4">₹50,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Repayment Tenure</td>
                      <td className="py-3 px-4">30 Days (1 Month)</td>
                      <td className="py-3 px-4">60 Days (2 Months)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Interest Rate &amp; Total Interest</td>
                      <td className="py-3 px-4">1% / day = ₹6,000</td>
                      <td className="py-3 px-4">1% / day = ₹30,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Processing Fee (5%–10%) + 18% GST</td>
                      <td className="py-3 px-4">₹1,000 (5% illustrative) + ₹180 GST</td>
                      <td className="py-3 px-4">₹2,500 (5% illustrative) + ₹450 GST</td>
                    </tr>
                    <tr className="bg-purple-50/40 font-semibold text-slate-900">
                      <td className="py-3 px-4">Net Disbursed &amp; Total Payable</td>
                      <td className="py-3 px-4 text-purple-800">₹18,820 disbursed / ₹26,000 payable</td>
                      <td className="py-3 px-4 text-purple-800">₹47,050 disbursed / ₹80,000 payable</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Indicative Annualized APR (%)</td>
                      <td className="py-3 px-4">~464.17% (disclosed in KFS)</td>
                      <td className="py-3 px-4">~426.07% (disclosed in KFS)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-slate-900">Cooling-Off / Look-Up Period</td>
                      <td className="py-3 px-4">2 Days (Zero exit penalty)</td>
                      <td className="py-3 px-4">2 Days (KFS pre-closure rules disclosed upfront)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Note: Figures above are illustrative using a 5% upfront processing fee (within our 5%–10% range) plus 18% GST. Your exact interest rate, processing fee, net disbursal, due date(s), and Annualized Percentage Rate (APR) appear in your Key Fact Statement (KFS) prior to loan acceptance.
              </p>
            </div>
          </div>
        </section>

        {/* Section 10: Comparison Tables & Internal Links */}
        <section className="container mx-auto px-4 py-16 max-w-5xl space-y-14">
          <div className="space-y-6">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center justify-center gap-2">
                <ArrowRightLeft className="h-6 w-6 text-purple-600" />
                Short-Term Loan vs Payday Loan vs Personal Loan
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-purple-900 text-white font-semibold">
                      <th className="py-3.5 px-4">Aspect</th>
                      <th className="py-3.5 px-4">Short-Term Loan</th>
                      <th className="py-3.5 px-4">Payday Loan</th>
                      <th className="py-3.5 px-4">Personal Loan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-semibold text-slate-800">Loan Amount</td>
                      <td className="py-3.5 px-4 text-slate-600">₹5,000 – ₹1,00,000</td>
                      <td className="py-3.5 px-4 text-slate-600">₹5,000 – ₹1,00,000</td>
                      <td className="py-3.5 px-4 text-slate-600">Up to ₹5,00,000</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-semibold text-slate-800">Tenure</td>
                      <td className="py-3.5 px-4 text-slate-600">15 – 90 Days (1–3 Months)</td>
                      <td className="py-3.5 px-4 text-slate-600">15 – 45 Days (Next Salary)</td>
                      <td className="py-3.5 px-4 text-slate-600">12 – 60 Months</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-semibold text-slate-800">Processing Fee</td>
                      <td className="py-3.5 px-4 text-slate-600">5% – 10% + 18% GST</td>
                      <td className="py-3.5 px-4 text-slate-600">7% – 10% + 18% GST</td>
                      <td className="py-3.5 px-4 text-slate-600">Disclosed in KFS</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-semibold text-slate-800">Best For</td>
                      <td className="py-3.5 px-4 text-slate-600">Flexible 1–3 month cash bridge</td>
                      <td className="py-3.5 px-4 text-slate-600">Urgent gap before salary</td>
                      <td className="py-3.5 px-4 text-slate-600">Larger multi-year planned goals</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2 text-sm">
              <Link to="/" className="rounded-full border border-purple-200 bg-purple-50/60 px-4 py-2 font-semibold text-purple-800 hover:bg-purple-100 transition">
                Waqt Money Instant Loan Hub →
              </Link>
              <Link to="/loans/payday-loan" className="rounded-full border border-purple-200 bg-white px-4 py-2 font-semibold text-purple-700 hover:bg-purple-50 transition">
                Payday Loan Online →
              </Link>
              <Link to="/loans/personal-loan" className="rounded-full border border-purple-200 bg-white px-4 py-2 font-semibold text-purple-700 hover:bg-purple-50 transition">
                Personal Loan →
              </Link>
              <Link to="/blog/short-term-loan-emergency-cash-guide" className="rounded-full border border-purple-200 bg-white px-4 py-2 font-semibold text-purple-700 hover:bg-purple-50 transition">
                Emergency Short-Term Loan Guide →
              </Link>
            </div>
          </div>

          {/* 3 RBI & Parent NBFC Regulatory Links */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-sm space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <Building2 className="h-6 w-6 text-purple-600 shrink-0" />
              RBI Compliance, Parent NBFC Disclosure &amp; Borrower Protection
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Loans are issued by RBI-registered NBFC <strong>Waqt Finance Private Limited</strong> (RBI Reg. No. <strong>B.10.00143</strong> | CIN: <strong>U65923DL2022PTC396001</strong>). Verify regulatory disclosures or submit grievances anytime through official RBI portals:
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <a
                href="https://waqtfinance.com/digital-lending"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-purple-100 bg-purple-50/50 p-3.5 font-semibold text-purple-800 hover:bg-purple-100/70 transition"
              >
                <span>Parent NBFC Disclosure</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
              <a
                href="https://cms.rbi.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-purple-100 bg-purple-50/50 p-3.5 font-semibold text-purple-800 hover:bg-purple-100/70 transition"
              >
                <span>RBI CMS Complaint Portal</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
              <a
                href="https://sachet.rbi.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-purple-100 bg-purple-50/50 p-3.5 font-semibold text-purple-800 hover:bg-purple-100/70 transition"
              >
                <span>RBI Sachet Verification</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                How to Apply for a Short-Term Loan Online
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                5 simple 100% digital steps with Waqt Money:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">1</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Check Eligibility</h3>
                <p className="text-xs text-slate-600">Enter basic salary (₹20,000+) and mobile details.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">2</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Digital KYC</h3>
                <p className="text-xs text-slate-600">Verify PAN &amp; Aadhaar e-KYC online cleanly.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">3</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Income Verification</h3>
                <p className="text-xs text-slate-600">Upload latest salary slips &amp; bank statements.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">4</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Review KFS &amp; APR</h3>
                <p className="text-xs text-slate-600">Check exact fee (5%–10% + GST), APR &amp; due date.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm sm:col-span-2 lg:col-span-1">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">5</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Bank Disbursal</h3>
                <p className="text-xs text-slate-600">Approved funds sent straight via IMPS/NEFT.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Non-Approval Reasons */}
        <section className="container mx-auto px-4 pt-12 max-w-4xl">
          <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200 space-y-3">
            <h3 className="font-bold text-amber-900 text-base flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" /> Responsible Borrowing &amp; Application Guidelines
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs text-amber-900">
              <li className="flex items-center gap-2">• Borrow only what aligns with your 15–90 day repayment plan</li>
              <li className="flex items-center gap-2">• Review your Key Fact Statement (KFS) &amp; APR before e-Signing</li>
              <li className="flex items-center gap-2">• Ensure PAN, Aadhaar &amp; bank details match cleanly</li>
              <li className="flex items-center gap-2">• Avoid multiple simultaneous loan inquiries to protect CIBIL</li>
            </ul>
          </div>
        </section>

        {/* Section 14: 10 FAQs (All answers rendered visibly in HTML DOM for prerender indexing) */}
        <section className="container mx-auto px-4 py-16 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-8 flex items-center justify-center gap-2">
            <HelpCircle className="h-7 w-7 text-purple-600" />
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition overflow-hidden"
              >
                <summary className="w-full text-left p-5 font-semibold text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50/80 transition cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-purple-600" />
                </summary>
                <div className="px-5 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-purple-900 text-white py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold">
              Apply for Your Short-Term Loan Online Today
            </h2>
            <p className="text-purple-100 text-base md:text-lg leading-relaxed">
              Need quick 15–90 day funding without hidden charges? Apply online with Waqt Money and review your transparent Key Fact Statement (KFS) in minutes.
            </p>
            <div className="pt-4 flex justify-center">
              <Link to="/user/apply">
                <button className="h-12 px-8 rounded-xl bg-white text-purple-900 font-bold text-base hover:bg-purple-50 transition shadow-lg">
                  Apply Short-Term Loan Online
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
