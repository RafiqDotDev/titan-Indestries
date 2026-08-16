import { useState } from "react";
import { useSearchParams } from "react-router";
import type { Route } from "./+types/configurator";
import { Navbar } from "../components/Navbar";
import { Configurator } from "../components/Configurator";
import { QuoteModal } from "../components/QuoteModal";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Custom Unit Configurator | TITAN INDUSTRIAL" },
    {
      name: "description",
      content:
        "Build, customize, and calculate instant investment estimates for custom fuel tankers, trailers, and ISO depots.",
    },
  ];
}

export default function ConfiguratorRoute() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteConfigSummary, setQuoteConfigSummary] = useState<string | undefined>();
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get("product") || undefined;

  const handleOpenQuoteWithConfig = (configSummary: string) => {
    setQuoteConfigSummary(configSummary);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-['Geist'] selection:bg-[#D88A32] selection:text-black">
      <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />
      <main className="pt-20">
        <Configurator
          preselectedProduct={preselectedProduct}
          onOpenQuoteWithConfig={handleOpenQuoteWithConfig}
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
