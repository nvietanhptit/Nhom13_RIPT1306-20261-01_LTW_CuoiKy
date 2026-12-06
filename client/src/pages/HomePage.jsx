import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import ExploreSection from "../components/home/ExploreSection";

export default function HomePage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash === "#explore") {
      document
        .getElementById("explore")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash, key]);

  return (
    <>
      <HeroSection />
      <ExploreSection />
    </>
  );
}
