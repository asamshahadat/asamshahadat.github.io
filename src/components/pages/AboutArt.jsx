// A code editor, the phone view it makes, and the two tools used most
const code = [
  // [indent, then [width, colour] pairs]
  [0, [46, 'var(--orange)'], [70, '#fff']],
  [18, [34, 'var(--lilac)'], [84, 'var(--violet)']],
  [18, [58, '#fff'], [40, 'var(--lilac)']],
  [36, [72, 'var(--orange-light)'], [30, '#fff']],
  [36, [44, 'var(--lilac)']],
  [18, [28, 'var(--violet)'], [52, '#fff']],
  [0, [38, 'var(--orange)']],
];

const AboutArt = () => (
  <svg className="about-art" viewBox="0 0 400 400" aria-hidden="true">
    <rect y="30" width="400" height="340" rx="24" fill="var(--mist)" />

    <rect x="30" y="72" width="290" height="226" rx="14" fill="var(--indigo)" />
    <circle cx="50" cy="92" r="5" fill="var(--orange)" />
    <circle cx="66" cy="92" r="5" fill="var(--lilac)" />
    <circle cx="82" cy="92" r="5" fill="#fff" />
    {code.map(([indent, ...words], row) => {
      let x = 50 + indent;
      return words.map(([width, fill]) => {
        const left = x;
        x += width + 10;
        return <rect key={`${row}-${left}`} x={left} y={122 + row * 23} width={width} height="9" rx="4.5" fill={fill} />;
      });
    })}

    <rect x="250" y="150" width="122" height="236" rx="20" fill="var(--ink)" />
    <rect x="258" y="158" width="106" height="220" rx="13" fill="#fff" />
    <rect x="268" y="170" width="86" height="66" rx="7" fill="var(--lilac)" />
    <circle cx="336" cy="187" r="8" fill="var(--orange)" />
    <path d="M268 229v-11l26-28 24 25 12-10 24 21v3a7 7 0 0 1-7 7h-72a7 7 0 0 1-7-7z" fill="var(--violet)" />
    <rect x="268" y="250" width="72" height="9" rx="4.5" fill="var(--ink)" />
    <rect x="268" y="268" width="86" height="6" rx="3" fill="var(--lilac)" />
    <rect x="268" y="281" width="64" height="6" rx="3" fill="var(--lilac)" />
    <rect x="268" y="300" width="86" height="24" rx="6" fill="var(--orange)" />
    <rect x="268" y="334" width="39" height="32" rx="6" fill="var(--mist)" />
    <rect x="315" y="334" width="39" height="32" rx="6" fill="var(--mist)" />

    <g transform="rotate(-8 88 306)">
      <rect x="50" y="268" width="76" height="76" rx="14" fill="var(--violet)" />
      <svg x="66" y="284" width="44" height="44" viewBox="0 0 24 24" fill="#fff"><use href="/img/logos.svg#wordpress" /></svg>
    </g>
    <g transform="rotate(8 326 60)">
      <rect x="290" y="24" width="72" height="72" rx="14" fill="var(--orange)" />
      <svg x="305" y="39" width="42" height="42" viewBox="0 0 24 24" fill="var(--ink)"><use href="/img/logos.svg#react" /></svg>
    </g>
  </svg>
);

export default AboutArt;
