// KND house icons: hand-drawn line icons with a flat KND-yellow fill.
// Style rules (keep new icons consistent):
//   96x96 viewBox, stroke = currentColor, round caps/joins, stroke-width 3,
//   at most two flat fills: Y (brand yellow) and W (card white). No gradients.
// Ink follows the text color, so an icon on a dark background just works.

const Y = "var(--icon-fill, #ffd966)";
const W = "var(--icon-bg, #ffffff)";

const ICONS = {
  house: `<path d="M24 42v42h48V42" fill="${W}"/><path d="M14 48 48 18l34 30"/><rect x="42" y="62" width="12" height="22" fill="${Y}"/><rect x="29" y="50" width="10" height="10"/><rect x="57" y="50" width="10" height="10"/><path d="M8 84h80"/>`,
  houses: `<path d="M8 84V56l16-14 16 14v28z" fill="${W}"/><path d="M36 84V46l24-20 24 20v38z" fill="${Y}"/><rect x="54" y="62" width="12" height="22" fill="${W}"/><rect x="18" y="62" width="10" height="10"/><path d="M4 84h88"/>`,
  globe: `<circle cx="48" cy="48" r="34" fill="${Y}"/><ellipse cx="48" cy="48" rx="14" ry="34"/><path d="M14 48h68M19 31h58M19 65h58"/>`,
  heart: `<path d="M48 82S12 60 12 34a18 18 0 0 1 36-6 18 18 0 0 1 36 6c0 26-36 48-36 48z" fill="${Y}"/>`,
  bowl: `<path d="M30 46c0-8 6-8 6-16M44 46c0-8 6-8 6-16M58 46c0-8 6-8 6-16"/><path d="M58 8 42 44M70 10 52 44"/><path d="M10 46h76a38 38 0 0 1-76 0z" fill="${Y}"/><path d="M34 86h28"/>`,
  chat: `<path d="M16 18h64a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6H42L26 78V64H16a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z" fill="${Y}"/><circle cx="32" cy="41" r="3" fill="currentColor"/><circle cx="48" cy="41" r="3" fill="currentColor"/><circle cx="64" cy="41" r="3" fill="currentColor"/>`,
  plate: `<circle cx="52" cy="50" r="30" fill="${W}"/><circle cx="52" cy="50" r="18" fill="${Y}"/><path d="M8 16v14a5 5 0 0 0 10 0V16M13 36v48"/><path d="M90 16c-6 6-6 22 0 28v40"/>`,
  document: `<path d="M24 10h32l18 18v58H24z" fill="${W}"/><path d="M56 10v18h18z" fill="${Y}"/><path d="M34 44h28M34 54h28M34 64h18"/>`,
  clipboard: `<rect x="20" y="16" width="56" height="70" rx="5" fill="${W}"/><rect x="34" y="10" width="28" height="14" rx="4" fill="${Y}"/><path d="M32 42l5 5 9-10M54 44h12M32 62l5 5 9-10M54 64h12"/>`,
  pencil: `<path d="M20 76l6-18 40-40 12 12-40 40z" fill="${Y}"/><path d="M60 24l12 12M26 58l12 12"/><path d="M14 88h44"/>`,
  wrench: `<path d="M62 12a18 18 0 0 0-16 24L14 68a7 7 0 0 0 10 10l32-32a18 18 0 0 0 24-16l-10 8-10-4-2-10z" fill="${Y}"/>`,
  map: `<path d="M10 22l24-8 28 8 24-8v60l-24 8-28-8-24 8z" fill="${W}"/><path d="M34 14v60M62 22v60"/><path d="M48 60c-7-9-11-13-11-20a11 11 0 0 1 22 0c0 7-4 11-11 20z" fill="${Y}"/><circle cx="48" cy="40" r="3"/>`,
  calendar: `<rect x="12" y="20" width="72" height="64" rx="6" fill="${W}"/><path d="M12 38V26a6 6 0 0 1 6-6h60a6 6 0 0 1 6 6v12z" fill="${Y}"/><path d="M30 12v16M66 12v16"/><circle cx="30" cy="54" r="3" fill="currentColor"/><circle cx="48" cy="54" r="3" fill="currentColor"/><circle cx="66" cy="54" r="3" fill="currentColor"/><circle cx="30" cy="70" r="3" fill="currentColor"/><rect x="41" y="63" width="14" height="14" rx="3" fill="${Y}"/>`,
  pin: `<path d="M48 88c-14-18-24-28-24-44a24 24 0 0 1 48 0c0 16-10 26-24 44z" fill="${Y}"/><circle cx="48" cy="44" r="9" fill="${W}"/>`,
  clock: `<circle cx="48" cy="48" r="36" fill="${Y}"/><circle cx="48" cy="48" r="27" fill="${W}"/><path d="M48 32v16l11 8"/>`,
  key: `<circle cx="30" cy="48" r="18" fill="${Y}"/><circle cx="30" cy="48" r="6" fill="${W}"/><path d="M48 48h38M74 48v12M84 48v9"/>`,
  coins: `<path d="M16 64v10c0 4 10 8 22 8s22-4 22-8V64" fill="${Y}"/><ellipse cx="38" cy="64" rx="22" ry="8" fill="${Y}"/><path d="M16 50v10c0 4 10 8 22 8s22-4 22-8V50" fill="${Y}"/><ellipse cx="38" cy="50" rx="22" ry="8" fill="${Y}"/><circle cx="72" cy="28" r="13" fill="${W}"/><path d="M72 21v14"/>`,
  sun: `<circle cx="48" cy="48" r="18" fill="${Y}"/><path d="M48 10v12M48 74v12M10 48h12M74 48h12M21 21l9 9M66 66l9 9M75 21l-9 9M30 66l-9 9"/>`,
  briefcase: `<rect x="10" y="30" width="76" height="50" rx="6" fill="${Y}"/><path d="M36 30v-8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v8"/><path d="M10 52h76"/><rect x="42" y="46" width="12" height="12" rx="2" fill="${W}"/>`,
  medical: `<rect x="12" y="12" width="72" height="72" rx="16" fill="${W}"/><path d="M40 26h16v14h14v16H56v14H40V56H26V40h14z" fill="${Y}"/>`,
  care: `<path d="M48 56S28 44 28 30a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 26-20 26z" fill="${Y}"/><path d="M8 62h12l14 10h16a5 5 0 0 1 0 10H38"/><path d="M54 78l20-12a5 5 0 0 1 6 8L58 88H24L8 82"/>`,
  lifebuoy: `<circle cx="48" cy="48" r="34" fill="${W}"/><path d="M48 14v18M48 64v18M14 48h18M64 48h18" stroke="${Y}" stroke-width="12" stroke-linecap="butt"/><circle cx="48" cy="48" r="34"/><circle cx="48" cy="48" r="14" fill="${W}"/>`,
  book: `<path d="M48 26c-10-6-22-7-34-4v50c12-3 24-2 34 4z" fill="${Y}"/><path d="M48 26c10-6 22-7 34-4v50c-12-3-24-2-34 4z" fill="${W}"/><path d="M48 26v50"/><path d="M56 38h18M56 48h18M56 58h12"/>`,
  sprout: `<path d="M48 86V46"/><path d="M48 50C48 34 36 24 18 24c0 18 12 28 30 26z" fill="${Y}"/><path d="M48 44c0-14 10-22 28-22 0 16-10 24-28 22z" fill="${W}"/><path d="M30 86h36"/>`,
} as const;

export type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  /** Rendered size in px (square). */
  size?: number;
  className?: string;
  title?: string;
};

export default function Icon({ name, size = 40, className, title }: Props) {
  // Thin 3px strokes disappear at small sizes, so thicken them below 32px
  const strokeWidth = size < 32 ? 5 : 3;
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}
