import AboutTeaser from "@/app/components/AboutTeaser";
import BlogSection from "@/app/components/BlogSection";
import CardStack from "@/app/components/CardStack";
import ColumnFinder from "@/app/components/ColumnFinder";
import ColumnTabs from "@/app/components/ColumnTabs";
import Community from "@/app/components/Community";
import FAQ from "@/app/components/FAQ";
import FeaturedColumns from "@/app/components/FeaturedColumns";
import GetInTouch from "@/app/components/GetInTouch";
import Hero from "@/app/components/Hero";
import TopicsCarousel from "@/app/components/TopicsCarousel";

export default function Home() {
  return (
    <>
      <Hero />
      <Community />
      <TopicsCarousel />
      <FeaturedColumns />
      <ColumnFinder />
      <CardStack />
      <AboutTeaser />
      <ColumnTabs />
      <BlogSection />
      <GetInTouch />
      <FAQ />
    </>
  );
}
