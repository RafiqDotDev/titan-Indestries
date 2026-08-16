import { useState } from "react";
import { useNavigate } from "react-router";
import type { Route } from "./+types/solutions";
import { Navbar } from "../components/Navbar";
import { Solutions } from "../components/Solutions";
import { QuoteModal } from "../components/QuoteModal";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Fleet Solutions | TITAN INDUSTRIAL" },
    {
      name: "description",
      content:
        "Explore heavy-duty fuel tankers, lowboy trailers, and containerized ISO refueling systems engineered for mission success.",
    },
  ];
}

export default function SolutionsRoute() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteConfigSummary, setQuoteConfigSummary] = useState<string | undefined>();
  const navigate = useNavigate();

  const handleOpenQuote = () => {
    setQuoteConfigSummary(undefined);
    setIsQuoteOpen(true);
  };

  const handleSelectProduct = (productName: string) => {
    navigate(`/configurator?product=${encodeURIComponent(productName)}`);
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-['Geist'] selection:bg-[#D88A32] selection:text-black">
      <Navbar onOpenQuote={handleOpenQuote} />
      <main className="pt-20">
        <Solutions
          onOpenQuote={handleOpenQuote}
          onSelectProduct={handleSelectProduct}
        />
      </main>
      <Footer />
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialConfig={quoteConfigSummary}
      />
    </div>
  );
}
