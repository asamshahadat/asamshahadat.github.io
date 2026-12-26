import StepArt from './StepArt';

// [drawing in StepArt, title, text]
const steps = [
  ['see', 'See it first', 'I make a working page you can click, before any WordPress.'],
  ['change', 'Change it', 'You tell me what to change until it feels right.'],
  ['build', 'Build it', 'I turn it into your WordPress site.'],
  ['own', 'Take it over', 'I show you how to edit it, and stay for questions.'],
];

// 24 x 24 line icons
const icons = {
  price: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM8 8h.01',
  pay: 'M3 6h18v13H3zM3 10.5h18M7 15h4',
  edit: 'M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4',
  fix: 'M20.5 7.5a5 5 0 0 1-6.6 5.6L7 20a2.1 2.1 0 0 1-3-3l6.9-6.9a5 5 0 0 1 5.6-6.6L13.5 6.5l.8 3.2 3.2.8z',
};

// [icon, question, answer]
const questions = [
  ['price', 'What will it cost?', 'I look at your project first, then send you a fixed price and a date. For ongoing care you can pay a fixed price per month or by the hour, whichever suits you.'],
  ['pay', 'How do I pay?', 'Usually through Upwork or Fiverr, where your money is held until the work is delivered. If you found me here, we can also agree on another way.'],
  ['edit', 'Can I really edit it myself?', 'Yes. You get written steps made for your own site, so you can change text and photos without me.'],
  ['fix', 'I only have a small problem. Is that okay?', 'Yes. One broken menu, a full shop, or anything in between.'],
];

export const HowWeWork = () => (
  <section className="section how" aria-labelledby="how-title">
    <div className="wrap">
      <h2 className="section-title" id="how-title">How we work</h2>
      <ol className="how-steps">
        {steps.map(([art, title, text]) => (
          <li key={title}>
            <StepArt name={art} />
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
        {questions.map(([icon, question, answer]) => (
          <div key={question}>
            <svg className="question-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg>
            <div>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
