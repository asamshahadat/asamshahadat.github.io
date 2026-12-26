import { useRef, useState } from 'react';
import { EMAIL, WHATSAPP_NUMBER } from '../../config';
import CursorShape from '../ui/CursorShape';

const needs = ['A new site', 'A redesign', 'A move', 'A fix', 'Monthly care'];

const buildMessage = ({ need, name, email, message }) => [
  `I need: ${need}`,
  name.trim() && `Name: ${name.trim()}`,
  email.trim() && `Email: ${email.trim()}`,
  `\n${message.trim()}`,
].filter(Boolean).join('\n');

// Nothing is sent to a server: both buttons open the visitor's own app with the message filled in
const openWhatsApp = (form) => {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(form))}`, '_blank', 'noopener');
};

const openEmail = (form) => {
  const subject = encodeURIComponent(`Website project: ${form.need}`);
  const body = encodeURIComponent(buildMessage(form).replace(/\r?\n/g, '\r\n'));
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};

const Contact = ({ form, setForm }) => {
  const [error, setError] = useState(false);
  const messageField = useRef(null);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (name === 'message' && value.trim()) {
      setError(false);
    }
  };

  const send = (open) => {
    if (!form.message.trim()) {
      setError(true);
      messageField.current.focus();
      return;
    }
    setError(false);
    open(form);
  };

  return (
    <section className="section section--lilac" id="contact" aria-labelledby="contact-title">
      <CursorShape className="contact-shape" />
      <div className="wrap contact-grid">
        <div>
          <h2 className="section-title" id="contact-title">Tell me about your site</h2>
          <p className="contact-intro">Write it here, then send it on WhatsApp or by email.</p>
          <div className="contact-me">
            <img src="/img/shahadat-face.webp" alt="" width="78" height="78" loading="lazy" />
            <p><strong>Shahadat</strong>I read and answer these myself.</p>
          </div>
        </div>
        <form className="contact-form" noValidate onSubmit={(event) => { event.preventDefault(); send(openWhatsApp); }}>
          <fieldset>
            <legend>I need</legend>
            <div className="contact-needs">
              {needs.map((need) => (
                <label className="chip" key={need}>
                  <input type="radio" className="visually-hidden" name="need" value={need} checked={form.need === need} onChange={update} />
                  {need}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">
            Your name
            <input type="text" name="name" autoComplete="name" value={form.name} onChange={update} />
          </label>
          <label className="field">
            Email
            <input type="email" name="email" autoComplete="email" value={form.email} onChange={update} />
          </label>
          <div className="field field--wide">
            <label htmlFor="contact-message">What should it do for you?</label>
            <textarea
              id="contact-message"
              name="message"
              rows="3"
              required
              ref={messageField}
              value={form.message}
              onChange={update}
              aria-invalid={error}
              aria-describedby={error ? 'contact-error' : undefined}
            />
            {error && <p className="field-error" id="contact-error" role="alert">Please write a few words about your site first.</p>}
          </div>
          <div className="contact-send">
            <button type="submit" className="btn">Send on WhatsApp</button>
            <button type="button" className="btn btn--outline" onClick={() => send(openEmail)}>Send by email</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
