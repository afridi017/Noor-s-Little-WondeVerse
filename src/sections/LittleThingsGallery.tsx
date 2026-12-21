import { SceneLabel, SectionHeading } from "../components/common";
import { ArtworkCard } from "../components/ArtworkCard";
import { artworks } from "../data/artworks";
import { experienceContent } from "../data/content";

export function LittleThingsGallery() {
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SceneLabel index="04" name="Little Things Gallery" />
        <div style={{ marginTop: "1.2rem" }}>
          <SectionHeading title={experienceContent.galleryTitle} lede={experienceContent.galleryText} />
        </div>
        <div className="gallery-grid">
          {artworks.map((a) => (
            <ArtworkCard key={a.id} artwork={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
