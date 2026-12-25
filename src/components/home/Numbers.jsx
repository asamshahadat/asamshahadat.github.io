const numbers = [
  ['8+', 'years of', 'experience'],
  ['500+', 'websites', 'built'],
  ['200+', 'websites', 'migrated'],
  ['5.0', 'on Upwork,', 'Top Rated'],
  ['5.0', 'on Fiverr,', 'Level 2 seller'],
];

const Numbers = () => (
  <section className="numbers" aria-label="In numbers">
    <ul className="wrap numbers-row">
      {numbers.map(([value, first, second]) => (
        <li key={first + second}>
          <strong>{value}</strong>{' '}
          <span>{first} <br />{second}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default Numbers;
