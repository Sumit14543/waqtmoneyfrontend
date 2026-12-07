import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  IndianRupee,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Scale,
  HelpCircle,
  ChevronRight,
  Check,
  Building2,
  UserCheck,
  ArrowRightLeft,
  Info,
  XCircle
} from "lucide-react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SEO from "@/Components/SEO";

export default function PaydayLoan() {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [tenureDays, setTenureDays] = useState(30);

  // Daily interest 1% per day
  const dailyRate = 0.01;
  const totalInterest = Math.round(loanAmount * dailyRate * tenureDays);
  // Processing fee: 8% + 18% GST on processing fee
  const processingFee = Math.round(loanAmount * 0.08);
  const gstOnFee = Math.round(processingFee * 0.18);
  const totalRepayment = loanAmount + totalInterest + processingFee + gstOnFee;

  const faqs = [
    {
      q: "1. What is a Payday Loan?",
      a: "A Payday Loan is a short-term, unsecured Salary Advance Loan meant to help salaried individuals cover urgent expenses until their next salary is credited."
    },
    {
      q: "2. How much can I borrow with a Payday Loan?",
      a: "Waqt Money offers Payday Loans from ₹5,000 up to ₹1,00,000 (with higher limits up to ₹2,00,000 for eligible repeat or high-income profiles), depending on your monthly income and repayment capacity."
    },
    {
      q: "3. What is the repayment tenure for a Payday Loan?",
      a: "Repayment tenures typically range from 15 to 45 days, aligned with your upcoming salary date."
    },
    {
      q: "4. What is the Payday Loan interest rate and fee structure?",
      a: "Interest is 1% per day (flat daily charge), with a processing fee of 7% to 10% plus 18% GST on the fee. All charges and APR details are disclosed upfront in your Key Fact Statement (KFS) before you accept the loan offer."
    },
    {
      q: "5. What documents are required for a Payday Loan Online application?",
      a: "Aadhaar Card, PAN Card, recent salary slips (1–3 months), and 3 to 6 months of bank statements showing salary credits."
    },
    {
      q: "6. Can I get a Payday Loan with a low credit score?",
      a: "While credit history is evaluated, your regular salary credit, employment stability, and current repayment capacity play a significant role in approval."
    },
    {
      q: "7. How fast are Payday Loan funds disbursed?",
      a: "Once your digital KYC and income verification are complete and you accept the loan agreement, approved funds are disbursed directly to your bank account."
    },
    {
      q: "8. Is a Payday Loan suitable for long-term borrowing?",
      a: "No. A Payday Loan is designed strictly for short-term financial gaps before payday. For multi-year needs, consider a Personal Loan or Business Loan."
    },
    {
      q: "9. What is the minimum salary required for a payday loan?",
      a: "To apply for a payday loan with Waqt Money, you generally need a minimum monthly salary of ₹25,000 credited directly into an active bank account, along with recent salary slips and 3 to 6 months of bank statements. Final eligibility and loan amount depend on your income stability, existing EMIs, and credit verification."
    },
    {
      q: "10. Does Waqt Money charge any upfront fee before loan approval?",
      a: "No. Waqt Money never asks for any advance approval fee, security deposit, or upfront payment before your loan is approved, and we never ask borrowers to transfer money to a personal UPI ID or individual bank account. All applicable charges—such as the 7%–10% processing fee plus 18% GST and daily interest—are clearly disclosed in your Key Fact Statement (KFS) before you accept the loan."
    },
    {
      q: "11. How does a payday loan affect my CIBIL score?",
      a: "As a credit facility issued through an RBI-registered NBFC (Waqt Finance Pvt. Ltd.), your payday loan account and repayment behaviour are reported to credit bureaus such as CIBIL. Repaying your loan on time helps maintain a positive credit history, whereas delayed or missed payments can attract late fees and lower your CIBIL score. Avoid applying with multiple lenders at the same time, as repeated hard inquiries can also dip your score temporarily."
    }
  ];

  const schema = [
    {
      "@type": "LoanOrCredit",
      "@id": "https://waqtmoney.com/loans/payday-loan#product",
      "name": "Waqt Money Payday Loan",
      "alternateName": "Salary Advance Loan",
      "loanType": "Payday Loan",
      "description": "Instant payday loans up to ₹1,00,000 for salaried employees in India. 100% digital process, 15–45 day tenure, upfront Key Fact Statement (KFS) charges, and direct bank disbursal via RBI-registered NBFC Waqt Finance Pvt Ltd.",
      "url": "https://waqtmoney.com/loans/payday-loan",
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
        "maxValue": 45,
        "unitCode": "DAY"
      },
      "interestRate": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitText": "% per day (flat daily interest on principal)"
      },
      "feesAndCommissionsSpecification": "Processing fee of 7%–10% plus 18% GST on the processing fee. Exact APR, interest, and total repayment are disclosed in the Key Fact Statement (KFS) prior to loan acceptance.",
      "requiredCollateral": "None — Unsecured Loan",
      "provider": {
        "@id": "https://waqtmoney.com/#financialservice"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "Salaried employees aged 21–58 years with minimum ₹25,000 monthly salary"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://waqtmoney.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Loans",
          "item": "https://waqtmoney.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Payday Loan",
          "item": "https://waqtmoney.com/loans/payday-loan"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://waqtmoney.com/loans/payday-loan#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a Payday Loan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Payday Loan is a short-term, unsecured Salary Advance Loan meant to help salaried individuals cover urgent expenses until their next salary is credited."
          }
        },
        {
          "@type": "Question",
          "name": "How much can I borrow with a Payday Loan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Waqt Money offers Payday Loans from ₹5,000 up to ₹1,00,000 (with higher limits up to ₹2,00,000 for eligible repeat or high-income profiles), depending on your monthly income and repayment capacity."
          }
        },
        {
          "@type": "Question",
          "name": "What is the repayment tenure for a Payday Loan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Repayment tenures typically range from 15 to 45 days, aligned with your upcoming salary date."
          }
        },
        {
          "@type": "Question",
          "name": "What is the Payday Loan interest rate and fee structure?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Interest is 1% per day (flat daily charge), with a processing fee of 7% to 10% plus 18% GST on the fee. All charges and APR details are disclosed upfront in your Key Fact Statement (KFS) before you accept the loan offer."
          }
        },
        {
          "@type": "Question",
          "name": "What documents are required for a Payday Loan Online application?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Aadhaar Card, PAN Card, recent salary slips (1–3 months), and 3 to 6 months of bank statements showing salary credits."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get a Payday Loan with a low credit score?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "While credit history is evaluated, your regular salary credit, employment stability, and current repayment capacity play a significant role in approval."
          }
        },
        {
          "@type": "Question",
          "name": "How fast are Payday Loan funds disbursed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Once your digital KYC and income verification are complete and you accept the loan agreement, approved funds are disbursed directly to your bank account."
          }
        },
        {
          "@type": "Question",
          "name": "Is a Payday Loan suitable for long-term borrowing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A Payday Loan is designed strictly for short-term financial gaps before payday. For multi-year needs, consider a Personal Loan or Business Loan."
          }
        },
        {
          "@type": "Question",
          "name": "What is the minimum salary required for a payday loan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "To apply for a payday loan with Waqt Money, applicants generally need a minimum monthly salary of ₹25,000 credited directly into an active bank account, supported by recent salary slips and 3 to 6 months of bank statements. Final approval and loan amount depend on income stability and credit verification."
          }
        },
        {
          "@type": "Question",
          "name": "Does Waqt Money charge any upfront fee before loan approval?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Waqt Money does not charge any advance approval fee or security deposit prior to loan approval, and never asks borrowers to transfer money to a personal UPI ID or individual account. Applicable processing fees (7% to 10% plus 18% GST) and interest terms are disclosed upfront in the Key Fact Statement (KFS)."
          }
        },
        {
          "@type": "Question",
          "name": "How does a payday loan affect my CIBIL score?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Repayment history for loans issued through RBI-registered NBFC partner Waqt Finance Pvt. Ltd. is reported to credit bureaus such as CIBIL. Timely repayment helps maintain a positive credit record, while late or missed repayments can incur late charges and negatively impact your CIBIL score."
          }
        }
      ]
    }
  ];

  return (
    <>
      <SEO
        title="Apply for Instant Payday Loan – Up to ₹1,00,000 | Waqt Money"
        description="Instant payday loans up to ₹1,00,000. 100% digital process, transparent fees, quick disbursal to your bank account after approval. Apply online today."
        keywords="Payday Loan, Payday Loan Online, Payday Loan India, Salary Advance Loan, Instant Payday Loan, Payday Loan Apply Online, Payday Loan Eligibility, Payday Loan Interest Rate, Emergency Salary Loan"
        canonicalUrl="https://waqtmoney.com/loans/payday-loan"
        schema={schema}
      />
      <Navbar />

      <main className="bg-gradient-to-b from-white via-[#fbf9ff] to-white pt-24 min-h-screen text-slate-800">
        {/* Breadcrumbs */}
        <nav className="container mx-auto px-4 py-3 text-sm text-slate-500" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="hover:text-purple-600 transition-colors">Home</Link>
            </li>
            <li className="before:content-['/'] before:mr-2">
              <Link to="/services" className="hover:text-purple-600 transition-colors">Loans</Link>
            </li>
            <li className="before:content-['/'] before:mr-2 text-slate-800 font-medium" aria-current="page">
              Payday Loan
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 md:py-16 text-center max-w-4xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-purple-800 mb-5">
            <Zap className="h-3.5 w-3.5" /> RBI-Registered NBFC (B.10.00143) • Instant Salary Advance
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Payday Loan Online in India – Instant Salary Advance
          </h1>
          <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Instant payday loans up to ₹1,00,000. 100% digital process, upfront KFS charges, fast disbursal straight to your bank account.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link to="/user/apply">
              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#8048e2] px-7 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:bg-[#6d28d9] shadow-[0_4px_14px_rgba(128,72,226,0.35)] hover:shadow-[0_6px_20px_rgba(128,72,226,0.45)] hover:scale-[1.02] cursor-pointer">
                Apply Now
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </button>
            </Link>
            <a href="#estimator">
              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white px-7 text-sm sm:text-base font-semibold text-slate-800 transition-all duration-200 hover:bg-purple-50/60 hover:border-purple-300 hover:text-purple-700 cursor-pointer shadow-2xs">
                Calculate Loan Cost →
              </button>
            </a>
          </div>
        </section>

        {/* Snapshot Cards */}
        <section className="container mx-auto px-4 py-6 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Loan Amount</p>
              <p className="text-xl font-bold text-slate-900 mt-1">₹5,000 - ₹1,00,000</p>
              <p className="text-[11px] text-purple-600 font-medium mt-0.5">Based on salary profile</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Interest Rate</p>
              <p className="text-xl font-bold text-purple-600 mt-1">1.0% / day</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Flat daily charge</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tenure</p>
              <p className="text-xl font-bold text-slate-900 mt-1">15 - 45 Days</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Tied to payday</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-xs text-center">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Processing Fee</p>
              <p className="text-xl font-bold text-slate-900 mt-1">7% - 10%</p>
              <p className="text-[11px] text-slate-500 mt-0.5">+18% GST on fee</p>
            </div>
          </div>
        </section>

        {/* Repayment Estimator Slider */}
        <section id="estimator" className="container mx-auto px-4 py-12 max-w-4xl scroll-mt-24">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900">Payday Loan Cost Estimator</h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Estimate your single-payment total cost based on 1% per day interest rate.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center pt-2">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-slate-700">Loan Amount:</span>
                    <span className="text-purple-600 font-bold text-base">₹{loanAmount.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={100000}
                    step={5000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>₹5,000</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-slate-700">Tenure (Days):</span>
                    <span className="text-purple-600 font-bold text-base">{tenureDays} Days</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={45}
                    step={1}
                    value={tenureDays}
                    onChange={(e) => setTenureDays(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>15 Days</span>
                    <span>45 Days</span>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 space-y-3">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Principal Amount:</span>
                  <span className="font-semibold text-slate-900">₹{loanAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Interest ({tenureDays} days @ 1%/day):</span>
                  <span className="font-semibold text-purple-700">₹{totalInterest.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Estimated Processing Fee (8% + GST):</span>
                  <span className="font-semibold text-slate-900">₹{(processingFee + gstOnFee).toLocaleString("en-IN")}</span>
                </div>
                <div className="pt-3 border-t border-purple-200 flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-900">Total Due on Payday:</span>
                  <span className="text-xl font-extrabold text-purple-800">₹{totalRepayment.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[10px] text-slate-500 text-center pt-1">
                  *Estimates are for illustration. Final terms depend on verification.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Static Representative Cost & KFS Table */}
        <section className="container mx-auto px-4 pb-12 max-w-4xl">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">
                Payday Loan Interest Rate, Fees & Cost Example
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Before applying, review how daily interest and processing fees affect your total repayment. Every Waqt Money offer includes a Key Fact Statement (KFS) showing all charges upfront.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-purple-50/80 text-slate-900 border-b border-slate-200">
                    <th className="py-3.5 px-4 font-bold">Particulars</th>
                    <th className="py-3.5 px-4 font-bold">Example 1 (₹10,000 / 15 Days)</th>
                    <th className="py-3.5 px-4 font-bold">Example 2 (₹25,000 / 30 Days)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Loan Amount (Principal)</td>
                    <td className="py-3 px-4">₹10,000</td>
                    <td className="py-3 px-4">₹25,000</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Tenure</td>
                    <td className="py-3 px-4">15 Days</td>
                    <td className="py-3 px-4">30 Days</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Daily Interest (1% per day)</td>
                    <td className="py-3 px-4">₹1,500</td>
                    <td className="py-3 px-4">₹7,500</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Processing Fee (8% illustrative)</td>
                    <td className="py-3 px-4">₹800</td>
                    <td className="py-3 px-4">₹2,000</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">GST on Processing Fee (18%)</td>
                    <td className="py-3 px-4">₹144</td>
                    <td className="py-3 px-4">₹360</td>
                  </tr>
                  <tr className="bg-purple-50/40 font-bold text-slate-900">
                    <td className="py-3.5 px-4">Total Payable on Due Date</td>
                    <td className="py-3.5 px-4 text-purple-800">₹12,444</td>
                    <td className="py-3.5 px-4 text-purple-800">₹34,860</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Note: Figures above are illustrative using an 8% processing fee (within our 7%–10% range). Your exact rate, fee, APR, and due date appear in your Key Fact Statement (KFS) prior to loan acceptance.
            </p>
          </div>
        </section>

        {/* What is a Payday Loan? */}
        <section className="bg-white py-16 border-t border-purple-50">
          <div className="container mx-auto px-4 max-w-4xl space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              What is a Payday Loan?
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              A Payday Loan is a short-term, unsecured loan meant to help salaried individuals manage expenses that come up before their next paycheck. Unlike a traditional personal loan that may run for years, a payday loan in India is designed for a much shorter window — typically a matter of weeks — and is repaid once your salary is credited.
            </p>
            <p className="text-slate-600 leading-relaxed text-base">
              Also referred to as a Salary Advance Loan, it works on a simple principle: you access cash now against the income you know is arriving soon. Because it is an unsecured payday loan, you do not need to pledge assets or collateral. Instead, eligibility is linked to your regular employment and monthly salary credit.
            </p>
          </div>
        </section>

        {/* Key Features of Waqt Money Payday Loan */}
        <section className="container mx-auto px-4 py-16 max-w-5xl space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              Key Features of Waqt Money Payday Loan
            </h2>
            <p className="text-slate-600 text-base">
              Designed around your salary cycle for maximum transparency and speed:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <IndianRupee className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Instant Loan Up to ₹1,00,000</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Borrow between ₹5,000 and ₹1,00,000 (up to ₹2,00,000 for eligible repeat/high-income profiles) to handle urgent mid-month expenses without touching long-term savings.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Salary-Aligned 15–45 Day Tenure</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose a short repayment window between 15 and 45 days aligned with your upcoming payday — clear the balance in one go instead of locking into multi-year EMIs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">100% Digital KYC & Fast Disbursal</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                From online application to verification, complete your entire payday loan process in minutes using PAN, Aadhaar, salary slips, and bank statements. Approved funds are credited directly to your bank account.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <Scale className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Transparent Pricing & Key Fact Statement (KFS)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Flat 1% daily interest, 7%–10% processing fee + 18% GST, and exact repayment total are shown upfront in your Key Fact Statement before you accept — zero hidden fees or upfront approval charges.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <UserCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Income-First Eligibility (Low CIBIL Considered)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We evaluate your active salary credits, employment stability, and current repayment capacity alongside your credit history — so a thin or moderate CIBIL score does not automatically disqualify you.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Backed by an RBI-Registered NBFC</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All loans are sanctioned and disbursed directly in partnership with Waqt Finance Pvt. Ltd. (RBI NBFC Reg. No. B.10.00143) — following strict RBI digital lending, data privacy, and fair collection guidelines.
              </p>
            </div>
          </div>
        </section>

        {/* Common Uses & Who Can Apply */}
        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4 max-w-5xl space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Common Uses */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-purple-600" /> Common Uses for a Payday Loan
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                    <strong>Salary Advance Before Payday:</strong> Cover daily expenses when month-end funds run low.
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                    <strong>Emergency Cash Requirements:</strong> Unplanned medical bills or household repair costs.
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                    <strong>Covering Bills:</strong> Pay utility bills, credit card dues, or rent due before your salary arrives.
                  </li>
                </ul>
              </div>

              {/* Who Can Apply */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-purple-600" /> Who Can Apply?
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-xl">
                    <p className="text-sm font-semibold text-slate-900">Salaried Employees</p>
                    <p className="text-xs text-slate-600">Working in corporate, public, or private companies with salary credited directly into a bank account.</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-xl">
                    <p className="text-sm font-semibold text-slate-900">Working Professionals</p>
                    <p className="text-xs text-slate-600">Anyone in stable employment looking for a short-term cash bridge before their next payday.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Eligibility & Documents */}
        <section className="container mx-auto px-4 py-16 max-w-5xl space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Eligibility */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Payday Loan Eligibility</h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  Indian resident, generally between 21 and 58 years of age.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  Regular monthly salary credited directly to a bank account.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  Minimum monthly salary meeting lender requirements.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  Standard credit check and income evaluation.
                </li>
              </ul>
            </div>

            {/* Documents */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Required Documents</h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Identity Proof:</strong> Aadhaar Card, PAN Card, Passport, or Voter ID.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Address Proof:</strong> Aadhaar Card, utility bills, or rental agreement.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Income Proof:</strong> Recent salary slips (1 to 3 months).
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <strong>Bank Statement:</strong> 3 to 6 months showing salary credits.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="container mx-auto px-4 py-16 max-w-5xl space-y-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center justify-center gap-2">
              <ArrowRightLeft className="h-6 w-6 text-purple-600" />
              Payday Loan vs Personal Loan
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-purple-900 text-white font-semibold">
                    <th className="py-3.5 px-5 w-1/4">Feature</th>
                    <th className="py-3.5 px-5 w-3/8">Payday Loan</th>
                    <th className="py-3.5 px-5 w-3/8">Personal Loan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-5 font-semibold text-slate-800">Loan Amount</td>
                    <td className="py-3.5 px-5 text-slate-600">₹5,000 to ₹1,00,000</td>
                    <td className="py-3.5 px-5 text-slate-600">₹50,000 to ₹5,00,000+</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-5 font-semibold text-slate-800">Tenure</td>
                    <td className="py-3.5 px-5 text-slate-600">15 to 45 Days</td>
                    <td className="py-3.5 px-5 text-slate-600">12 to 60 Months</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-5 font-semibold text-slate-800">Repayment Structure</td>
                    <td className="py-3.5 px-5 text-slate-600">Single payment on payday</td>
                    <td className="py-3.5 px-5 text-slate-600">Monthly EMIs over years</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-5 font-semibold text-slate-800">Best For</td>
                    <td className="py-3.5 px-5 text-slate-600">Urgent cash gap before salary</td>
                    <td className="py-3.5 px-5 text-slate-600">Large, planned expenses</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 5-Step Process */}
        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4 max-w-5xl space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                How to Apply for a Payday Loan Online
              </h2>
              <p className="text-slate-600 text-base">5 simple digital steps:</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">1</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Check Eligibility</h3>
                <p className="text-xs text-slate-600">Fill in basic personal and employment details.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">2</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Upload Documents</h3>
                <p className="text-xs text-slate-600">Provide Aadhaar, PAN, salary slips, and bank statements.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">3</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Digital Verification</h3>
                <p className="text-xs text-slate-600">Our system quickly verifies income and details.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">4</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Review Offer</h3>
                <p className="text-xs text-slate-600">Check loan amount, daily interest, fee, and due date.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center mb-3 text-sm">5</div>
                <h3 className="font-bold text-slate-900 mb-1 text-sm">Disbursal</h3>
                <p className="text-xs text-slate-600">Funds transferred directly to your bank account.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Safe, RBI-Compliant Payday Borrowing */}
        <section className="container mx-auto px-4 pt-14 max-w-5xl">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-sm space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
              <Building2 className="h-6 w-6 text-purple-600 shrink-0" />
              Safe, RBI-Compliant Payday Borrowing with Waqt Money
            </h2>
            <div className="grid sm:grid-cols-2 gap-5 text-sm text-slate-700 leading-relaxed">
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <h3 className="font-bold text-slate-900">RBI-Registered NBFC Lending</h3>
                <p>
                  Loans are issued by Waqt Finance Pvt. Ltd. (RBI NBFC Reg. No. B.10.00143), not unregulated third-party apps.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <h3 className="font-bold text-slate-900">Zero Upfront Fee Policy</h3>
                <p>
                  Never pay advance approval fees or transfer money to personal UPI IDs or individual bank accounts.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <h3 className="font-bold text-slate-900">Direct Bank-to-Bank Disbursal</h3>
                <p>
                  Approved funds are transferred directly into your verified salary bank account.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1">
                <h3 className="font-bold text-slate-900">Grievance Redressal</h3>
                <p>
                  Dedicated customer support and{" "}
                  <Link to="/grievance-redressal" className="text-purple-700 font-semibold underline hover:text-purple-900">
                    Grievance Officer
                  </Link>{" "}
                  access in accordance with RBI Digital Lending Directions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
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
                  <ChevronRight className="h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-90 group-open:text-purple-600" />
                </summary>
                <div className="px-5 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Internal Links Hub */}
        <section className="container mx-auto px-4 pb-16 max-w-5xl">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Payday Loan Guides & Cities We Serve
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-700 mb-3">
                  Related Payday Guides
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link to="/blog/what-is-a-payday-loan-in-india-cost-eligibility-rates-2026" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      What Is a Payday Loan in India? Cost, Eligibility & Rates 2026
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog/apply-for-payday-loan-online-in-india" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      How to Apply for a Payday Loan Online in India
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog/payday-loan-in-india" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Payday Loan in India: Complete Guide
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog/salary-advance-loan-vs-payday-loan-key-differences-every-salaried-employee-should-know" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Salary Advance Loan vs Payday Loan: Key Differences
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog/personal-loan-vs-payday-loan-which-loan-is-right-for-your-financial-needs" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Personal Loan vs Payday Loan: Which Fits Your Need?
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog/payday-loan-hygiene-smart-repayments" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Payday Loan Hygiene: Smart Repayment Tips
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-700 mb-3">
                  Cities We Serve
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link to="/loans/delhi" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Payday & Personal Loans in Delhi
                    </Link>
                  </li>
                  <li>
                    <Link to="/loans/delhi-ncr" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Loans in Delhi NCR
                    </Link>
                  </li>
                  <li>
                    <Link to="/loans/gurugram" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Loans in Gurugram
                    </Link>
                  </li>
                  <li>
                    <Link to="/loans/noida-greater-noida" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Loans in Noida & Greater Noida
                    </Link>
                  </li>
                  <li>
                    <Link to="/loans/ghaziabad" className="text-slate-700 hover:text-purple-700 hover:underline font-medium">
                      Loans in Ghaziabad
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-purple-900 text-white py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold">
              Apply for Your Payday Loan Today
            </h2>
            <p className="text-purple-100 text-base md:text-lg leading-relaxed">
              Don't let a few days before salary hold you back. Apply for a payday loan online with Waqt Money and get a transparent, quick Salary Advance Loan when you need it most.
            </p>
            <div className="pt-4 flex justify-center">
              <Link to="/user/apply">
                <button className="h-12 px-8 rounded-xl bg-white text-purple-900 font-bold text-base hover:bg-purple-50 transition shadow-lg">
                  Apply for Payday Loan Online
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
