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
import { getColumnsOrNone } from "@/lib/opinions";

export default async function Home() {
  const columns = await getColumnsOrNone();
  return (
    <>
      <Hero />
      <Community total={columns.length} />
      <TopicsCarousel />
      <FeaturedColumns columns={columns} />
      <ColumnFinder columns={columns} />
      <CardStack total={columns.length} />
      <AboutTeaser />
      <ColumnTabs columns={columns} />
      <BlogSection columns={columns} />
      <GetInTouch />
      <FAQ />
    </>
  );
}
