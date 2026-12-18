import { LOGOS } from "@/lib/logos";

const Row = ({ logos, hidden }: { logos: typeof LOGOS; hidden?: boolean }) => (
  <ul aria-hidden={hidden}>
    {logos.map((logo) => (
      <li key={logo.src}><img src={logo.src} alt={hidden ? "" : logo.name} width={logo.width} height={logo.height} decoding="async" loading="lazy" /></li>
    ))}
  </ul>
);

export const LogoStrip = () => {
  const first = LOGOS.slice(0, 20);
  return (
    <div className="strip">
      <div className="strip-track"><Row logos={first} /><Row logos={first} hidden /></div>
    </div>
  );
};

export const LogoWall = () => (
  <ul className="wall">
    {LOGOS.map((logo) => (
      <li key={logo.src}><img src={logo.src} alt={logo.name} width={logo.width} height={logo.height} decoding="async" loading="lazy" /></li>
    ))}
  </ul>
);
