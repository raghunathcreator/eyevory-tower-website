import YouTubeEmbed from "./YouTubeEmbed";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">Built by Creators. Trusted by Brands.</span>
          <h1>We understand attention before production.</h1>
          <p>
            We turn complex SaaS and Fintech ideas into films people actually
            finish watching.
          </p>
          <div className="hero-ctas">
            <a href="mailto:director@eyevorytower.com" className="btn btn-primary">
              Book a Call
            </a>
            <a href="#featured-work" className="btn btn-ghost">
              Watch a Film
            </a>
          </div>
        </div>
        <div className="video-card">
          <div className="video-card-inner">
            <div className="video-frame">
              <YouTubeEmbed
                videoId="gPx12V4yiIk"
                title="Eyevory Tower Media sample film"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
