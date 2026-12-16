import Hero from "@/components/Hero";
import Aside from "@/components/aside";
import CV from "@/components/cv";
import FeaturedProjects from "@/components/FeaturedProjects";
import DevelopmentJourney from "@/components/DevelopmentJourney";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <FeaturedProjects />
      <DevelopmentJourney />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 lg:pt-24 pb-20 lg:pb-28 flex flex-col lg:flex-row gap-10 lg:gap-12">
        <CV />
        <Aside />
      </div>
    </div>
  );
}
