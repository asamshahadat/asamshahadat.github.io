const steps = [
  ['See it first', 'I make a working page you can click, before any WordPress.'],
  ['Change it', 'You tell me what to change until it feels right.'],
  ['Build it', 'I turn it into your WordPress site.'],
  ['Take it over', 'I show you how to edit it, and stay for questions.'],
];

const questions = [
  ['What will it cost?', 'I look at your project first, then send you a fixed price and a date. Ongoing care is charged by the hour.'],
  ['How do I pay?', 'Usually through Upwork or Fiverr, where your money is held until the work is delivered. If you found me here, we can also agree on another way.'],
  ['Can I really edit it myself?', 'Yes. You get written steps made for your own site, so you can change text and photos without me.'],
  ['I only have a small problem. Is that okay?', 'Yes. One broken menu, a full shop, or anything in between.'],
];

export const HowWeWork = () => (
  <section className="section how" aria-labelledby="how-title">
    <div className="wrap">
      <h2 className="section-title" id="how-title">How we work</h2>
      <ol className="how-steps">
        {steps.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Questions = () => (
  <section className="section questions" aria-labelledby="questions-title">
    <div className="wrap">
      <h2 className="section-title" id="questions-title">Before you write to me</h2>
      <div className="questions-grid">
        {questions.map(([question, answer]) => (
          <div key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
