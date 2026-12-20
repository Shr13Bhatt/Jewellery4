import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StatsBar } from "./components/StatsBar";
import { ManufacturingCapabilities } from "./components/ManufacturingCapabilities";
import { ProductVerticals } from "./components/ProductVerticals";
import { CatalogueForm } from "./components/CatalogueForm";
import { TradeShowsBanner } from "./components/TradeShowsBanner";
import { Footer } from "./components/Footer";

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <ManufacturingCapabilities />
        <ProductVerticals onSelectCategory={setSelectedCategory} />
        <CatalogueForm selectedCategory={selectedCategory} />
        <TradeShowsBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
