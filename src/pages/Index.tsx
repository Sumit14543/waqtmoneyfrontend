import Navbar from "@/Components/Navbar";
import HeroSection from "@/Components/HeroSection";
import Footer from "@/Components/Footer";
import SEO from "@/Components/SEO";
import FeaturesSection from "@/Components/FeaturesSection";
import LoanProductsSection from "@/Components/LoanProductsSection";
import StorySection from "@/Components/StorySection";
import StepsSection from "@/Components/StepsSection";
import EligibilitySection from "@/Components/EligibilitySection";
import TestimonialsSection from "@/Components/TestimonialsSection";
import TrustSection from "@/Components/TrustSection";
import FAQSection from "@/Components/FAQSection";
import LoanCalculator from "@/Components/LoanCalculator";
import BorrowSection from "@/Components/BorrowSection";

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
        <StepsSection />
        <EligibilitySection />
        <LoanCalculator />
        <BorrowSection />
        <FeaturesSection />
        <LoanProductsSection />
        <StorySection />
        <TestimonialsSection />
        <TrustSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

