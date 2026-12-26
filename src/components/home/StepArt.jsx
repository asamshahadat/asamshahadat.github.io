import { CURSOR_PATH } from '../ui/CursorShape';

// Small drawings for the four steps, all built around the same browser window
const Page = ({ children }) => (
  <>
    <rect x="30" y="16" width="180" height="124" rx="10" fill="#fff" />
    <path d="M30 34V26a10 10 0 0 1 10-10h160a10 10 0 0 1 10 10v8z" fill="var(--indigo)" />
    <circle cx="42" cy="25" r="3" fill="var(--orange)" />
    <circle cx="52" cy="25" r="3" fill="var(--lilac)" />
    <circle cx="62" cy="25" r="3" fill="#fff" />
    {children}
  </>
);

const Cursor = ({ x, y }) => (
  <path d={CURSOR_PATH} transform={`translate(${x} ${y}) scale(1.35)`} fill="var(--ink)" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
);

const drawings = {
  see: (
    <Page>
      <rect x="44" y="48" width="70" height="9" rx="4.5" fill="var(--ink)" />
      <rect x="44" y="64" width="54" height="6" rx="3" fill="var(--lilac)" />
      <rect x="44" y="75" width="62" height="6" rx="3" fill="var(--lilac)" />
      <rect x="44" y="94" width="58" height="22" rx="6" fill="var(--orange)" />
      <rect x="126" y="48" width="70" height="78" rx="7" fill="var(--lilac)" />
      <circle cx="178" cy="66" r="8" fill="var(--orange)" />
      <path d="M126 119v-13l22-24 20 22 10-9 18 18v6a7 7 0 0 1-7 7h-56a7 7 0 0 1-7-7z" fill="var(--violet)" />
      <Cursor x={86} y={102} />
    </Page>
  ),
  change: (
    <Page>
      <rect x="44" y="48" width="92" height="9" rx="4.5" fill="var(--ink)" />
      <rect x="44" y="72" width="104" height="52" rx="4" fill="var(--mist)" stroke="var(--violet)" strokeWidth="2" strokeDasharray="6 4" />
      <path d="M40 68h8v8h-8zM144 68h8v8h-8zM40 120h8v8h-8zM144 120h8v8h-8z" fill="#fff" stroke="var(--violet)" strokeWidth="2" />
      <rect x="58" y="88" width="66" height="6" rx="3" fill="var(--lilac-dark)" />
      <rect x="58" y="102" width="46" height="6" rx="3" fill="var(--lilac-dark)" />
      <path d="M152 44h66a9 9 0 0 1 9 9v28a9 9 0 0 1-9 9h-48l-14 13V90h-4a9 9 0 0 1-9-9V53a9 9 0 0 1 9-9z" fill="var(--orange)" />
      <path d="M157 60h56M157 74h36" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
    </Page>
  ),
  build: (
    <Page>
      <rect x="44" y="46" width="152" height="24" rx="5" fill="var(--lilac)" />
      <rect x="44" y="78" width="70" height="48" rx="5" fill="var(--violet)" />
      <svg x="64" y="87" width="30" height="30" viewBox="0 0 24 24" fill="#fff"><use href="/img/logos.svg#wordpress" /></svg>
      <rect x="123" y="79" width="72" height="46" rx="5" fill="none" stroke="var(--lilac-dark)" strokeWidth="2" strokeDasharray="6 4" />
      <g transform="rotate(9 170 92)">
        <rect x="137" y="66" width="72" height="46" rx="5" fill="var(--orange)" />
        <path d="M149 82h40M149 95h26" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
      </g>
      <Cursor x={188} y={98} />
    </Page>
  ),
  own: (
    <Page>
      <rect x="44" y="48" width="64" height="9" rx="4.5" fill="var(--ink)" />
      <rect x="44" y="66" width="48" height="6" rx="3" fill="var(--lilac)" />
      <rect x="44" y="78" width="56" height="6" rx="3" fill="var(--lilac)" />
      <rect x="44" y="98" width="40" height="28" rx="5" fill="var(--lilac)" />
      <g transform="rotate(-32 160 88)" fill="none" stroke="var(--violet)" strokeWidth="13" strokeLinejoin="round">
        <circle cx="136" cy="88" r="20" />
        <path d="M156 88h62M190 88v20M212 88v16" strokeLinecap="round" />
      </g>
    </Page>
  ),
};

const StepArt = ({ name }) => (
  <svg className="step-art" viewBox="0 0 240 150" aria-hidden="true">{drawings[name]}</svg>
);

export default StepArt;
