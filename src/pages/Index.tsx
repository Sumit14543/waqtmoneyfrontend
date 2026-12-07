import { lazy, Suspense } from "react";
import Navbar from "@/Components/Navbar";
import HeroSection from "@/Components/HeroSection";
import Footer from "@/Components/Footer";
import SEO from "@/Components/SEO";

const FeaturesSection = lazy(() => import("@/Components/FeaturesSection"));
const LoanProductsSection = lazy(() => import("@/Components/LoanProductsSection"));
const StorySection = lazy(() => import("@/Components/StorySection"));
const StepsSection = lazy(() => import("@/Components/StepsSection"));
const EligibilitySection = lazy(() => import("@/Components/EligibilitySection"));
const TestimonialsSection = lazy(() => import("@/Components/TestimonialsSection"));
const TrustSection = lazy(() => import("@/Components/TrustSection"));
const FAQSection = lazy(() => import("@/Components/FAQSection"));
const LoanCalculator = lazy(() => import("@/Components/LoanCalculator"));
const BorrowSection = lazy(() => import("@/Components/BorrowSection"));

const Index = () => {
  const schema = [
    {
      "@type": "WebSite",
      "@id": "https://waqtmoney.com/#website",
      "url": "https://waqtmoney.com",
      "name": "Waqt Money",
      "description": "Waqt Money provides quick, paperless personal loans, payday cash advances, MSME business credit, and secured loans in partnership with licensed NBFC Waqt Finance Pvt Ltd.",
      "publisher": {
        "@type": "Organization",
        "name": "Waqt Finance Pvt Ltd"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Payday Loan in India & Salary Advance Loan | Waqt Money"
        description="Get fast payday loans, salary advances & personal loans online with Waqt Money. Paperless KYC & transparent KFS via Waqt Finance Pvt Ltd."
        keywords="payday loan India, salary advance loan, instant loans online, personal loans India, business loans MSME, credit services Noida"
        schema={schema}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <Suspense fallback={null}>
          <StepsSection />
          <EligibilitySection />
          <LoanCalculator/>
          <BorrowSection/>
          <FeaturesSection />
          <LoanProductsSection />
          <StorySection />
          <TestimonialsSection />
          <TrustSection />
          <FAQSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

