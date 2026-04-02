import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import HeroSection from "@/app/components/HeroSection";
import CollectionCard from "@/app/components/CollectionCard";
import { collections } from "@/app/data/products";

export default function CollectionsPage() {
  return (
    <>
      <Navigation activePage="COLLECTIONS" />

      <HeroSection
        eyebrow="CURATED COLLECTIONS"
        title="Bundled Sets, Better Value"
        subtitle="Save when you shop our curated product collections — everything you need in one set."
      />

      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {collections.map((collection) => (
            <CollectionCard key={collection.name} collection={collection} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
