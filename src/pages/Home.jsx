import React from "react";
import HeroSection from "../components/HeroSection";
import CategoryCarousel from "../components/CategoryCarousel";
import FeaturedSections from "../components/FeaturedSections";
import FocusArea from "../components/FocusArea";

const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* 🦋 Hero Section */}
      <HeroSection />

      {/* 🛍 Category Carousel */}
      <CategoryCarousel />

      {/* 💖 Featured Sections */}
      <FeaturedSections />

      {/* 😎 Focus Section */}
      <FocusArea />
    </div>
  );
};

export default Home;
