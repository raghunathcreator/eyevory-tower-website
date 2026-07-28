import LogoImage from "./LogoImage";

const logos = [
  { name: "Apollo Life", src: "/logos/apollo-life.png" },
  { name: "AppVentory", src: "/logos/appventory.png" },
  { name: "Axis Max Life", src: "/logos/axis-max-life.png" },
  { name: "Deshpande Foundation", src: "/logos/deshpande-foundation.png" },
  { name: "Vested", src: "/logos/vested.png" },
  { name: "Wellcure", src: "/logos/wellcure.png" },
];

export default function LogoStrip() {
  return (
    <section className="clients" id="clients">
      <div className="logo-marquee">
        <div className="logo-track">
          {logos.map((logo) => (
            <LogoImage key={logo.name} src={logo.src} name={logo.name} />
          ))}
        </div>
        <div className="logo-track" aria-hidden="true">
          {logos.map((logo) => (
            <LogoImage key={logo.name} src={logo.src} name={logo.name} decorative />
          ))}
        </div>
      </div>
    </section>
  );
}
