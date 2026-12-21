import { SceneLabel, Button } from "../components/common";
import { experienceContent } from "../data/content";

export function Introduction() {
  return (
    <section className="section intro" id="intro" aria-labelledby="intro-title">
      <div className="container intro-grid">
        <div>
          <SceneLabel index="02" name="Enter the Wonderverse" />
          <h2 className="section-title" id="intro-title" data-reveal style={{ marginTop: "1.2rem" }}>
            {experienceContent.introTitle}
          </h2>
          <p className="section-lede" data-reveal style={{ marginTop: "1.2rem" }}>
            {experienceContent.introText}
          </p>
          <p className="intro-caption" data-reveal>
            {experienceContent.introCaption}
          </p>
          <div data-reveal style={{ marginTop: "2rem" }}>
            <Button href="#color-lab" variant="ghost">
              {experienceContent.introCta}
            </Button>
          </div>
        </div>
        <div className="intro-visual" data-reveal aria-hidden="true">
          <div className="intro-ring" />
          <div className="intro-orb intro-orb-1" />
          <div className="intro-orb intro-orb-2" />
          <div className="intro-orb intro-orb-3" />
        </div>
      </div>
    </section>
  );
}
