import { useState } from 'react';
import { CONTACT, FORM_ENDPOINT, PROFILES } from '../data/links';
import { ChevronIcon } from '../components/icons';
import { Def, Defs, Lead, PageTitle, Section } from '../components/primitives';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const sending = status.kind === 'sending';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ kind: 'error', message: 'Please fill in all fields.' });
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setStatus({ kind: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio note from ${name}`,
        }),
      });

      if (res.ok) {
        setStatus({ kind: 'sent' });
        setName('');
        setEmail('');
        setMessage('');
        return;
      }

      const body = await res.json().catch(() => ({}));
      setStatus({
        kind: 'error',
        message: body?.error ?? 'Something went wrong. Please try again.',
      });
    } catch {
      setStatus({ kind: 'error', message: 'Network error. Check your connection and try again.' });
    }
  };

  return (
    <div>
      <PageTitle>Contact</PageTitle>
      <Lead>
        Email is the most reliable way to reach me. I'm open to full-time software engineering roles
        and freelance work.
      </Lead>

      <div style={{ marginTop: 30 }}>
        <Defs>
          <Def label="Email" anchor="s-email">
            <div className="inline">
              <a href={`mailto:${CONTACT.email}`} style={{ fontSize: 15.5 }}>
                {CONTACT.email}
              </a>
              <button
                type="button"
                className="iconbtn"
                onClick={() => setFormOpen((v) => !v)}
                title="Write a message"
                aria-expanded={formOpen}
                aria-label="Write a message"
              >
                <ChevronIcon open={formOpen} size={11} />
              </button>
            </div>
          </Def>

          {formOpen ? (
            <form className="form" onSubmit={submit} noValidate>
              <div className="callout__label">Send a quick note</div>
              <div className="form__grid">
                <label className="field">
                  <span className="field__label">name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={sending}
                  />
                </label>
                <label className="field">
                  <span className="field__label">email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={sending}
                  />
                </label>
              </div>
              <label className="field field--block">
                <span className="field__label">message</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="What would you like to talk about?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={sending}
                />
              </label>
              <div className="btnrow">
                <button type="submit" className="btn btn--send" disabled={sending}>
                  {sending ? 'sending…' : 'send message ↗'}
                </button>
                <span className="note">goes straight to my inbox</span>
              </div>

              {status.kind === 'sent' ? (
                <div className="formstatus formstatus--ok" role="status">
                  Message sent. I'll get back to you.
                </div>
              ) : null}
              {status.kind === 'error' ? (
                <div className="formstatus formstatus--err" role="alert">
                  {status.message} Or email me directly at{' '}
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                </div>
              ) : null}
            </form>
          ) : null}

          <Def label="Phone" anchor="s-phone">
            <div className="def__val">{CONTACT.phone}</div>
          </Def>
          <Def label="Location" anchor="s-location">
            <div className="def__val">{CONTACT.location}</div>
          </Def>
        </Defs>
      </div>

      <Section title="Profiles" anchor="s-profiles">
        <div className="tiles">
          {PROFILES.map((p) => (
            <a className="tile" key={p.label} href={p.url} target="_blank" rel="noopener noreferrer">
              <span>{p.label}</span>
              <span className="tile__arrow">↗</span>
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}
