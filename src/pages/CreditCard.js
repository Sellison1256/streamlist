import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/creditCard.css';

const STORAGE_KEY = 'streamlist_cards_v1';

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function formatCardNumber(value) {
  const digits = (value || '').replace(/\D/g, '').slice(0, 16);
  const groups = digits.match(/.{1,4}/g) || [];
  return groups.join(' ');
}

function isValidCardFormat(value) {
  return /^\d{4} \d{4} \d{4} \d{4}$/.test(value);
}

export default function CreditCard() {
  const [holderName, setHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const savedCards = useMemo(() => safeParse(localStorage.getItem(STORAGE_KEY), []), [saved]);

  const onSave = (e) => {
    e.preventDefault();
    setSaved(false);
    setError('');

    const formatted = formatCardNumber(cardNumber);
    if (!isValidCardFormat(formatted)) {
      setError('Card number must match: 1234 5678 9012 3456');
      return;
    }
    if (!holderName.trim()) {
      setError('Name on card is required.');
      return;
    }

    const next = {
      id: `${Date.now()}`,
      holderName: holderName.trim(),
      cardNumber: formatted,
      expiry: expiry.trim(),
      cvv: cvv.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = safeParse(localStorage.getItem(STORAGE_KEY), []);
    const updated = Array.isArray(existing) ? [next, ...existing] : [next];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setHolderName('');
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setSaved(true);
  };

  return (
    <div className="ccPage">
      <div className="ccHeader">
        <h1>Credit Cards</h1>
        <p>
          Demo-only storage. Cards are saved to localStorage for this project.
          <span className="ccBack"> <Link to="/cart">Back to Cart</Link></span>
        </p>
      </div>

      <div className="ccLayout">
        <form className="ccForm" onSubmit={onSave}>
          <h2>Add a card</h2>

          <label>
            Name on card
            <input value={holderName} onChange={(e) => setHolderName(e.target.value)} placeholder="Sean Ellison" />
          </label>

          <label>
            Card number
            <input
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              inputMode="numeric"
              autoComplete="cc-number"
            />
          </label>

          <div className="ccRow">
            <label>
              Expiry
              <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" autoComplete="cc-exp" />
            </label>
            <label>
              CVV
              <input
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="123"
                inputMode="numeric"
                autoComplete="cc-csc"
              />
            </label>
          </div>

          {error ? <div className="ccError">{error}</div> : null}
          {saved ? <div className="ccSaved">Saved to localStorage.</div> : null}

          <button type="submit" className="ccSaveBtn">Save Card</button>

          <p className="ccHint">
            Required format enforced for the card number: <strong>1234 5678 9012 3456</strong>
          </p>
        </form>

        <aside className="ccList">
          <h2>Saved cards</h2>
          {savedCards.length === 0 ? (
            <div className="ccEmpty">No cards saved yet.</div>
          ) : (
            <ul>
              {savedCards.map((c) => (
                <li key={c.id} className="ccCard">
                  <div className="ccNumber">{c.cardNumber}</div>
                  <div className="ccMeta">
                    <span>{c.holderName}</span>
                    <span>{c.expiry || '—'}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
