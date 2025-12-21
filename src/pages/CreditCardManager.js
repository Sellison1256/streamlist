import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "streamlist_saved_cards";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  const parts = [];
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  return parts.join(" ");
}

function isValidCardFormat(value) {
  return /^\d{4} \d{4} \d{4} \d{4}$/.test(value);
}

function maskCard(value) {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 16) return value;
  return `**** **** **** ${digits.slice(12)}`;
}

export default function CreditCardManager() {
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      setSaved(JSON.parse(raw));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const canSave = useMemo(() => nameOnCard.trim().length > 0 && isValidCardFormat(cardNumber), [nameOnCard, cardNumber]);

  const saveCard = () => {
    if (!canSave) return;

    const newCard = {
  id: window.crypto.randomUUID(),
  nameOnCard: nameOnCard.trim(),
  cardNumber,
  createdAt: new Date().toISOString()
};


    const next = [newCard, ...saved];
    setSaved(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

    setNameOnCard("");
    setCardNumber("");
  };

  const removeCard = (id) => {
    const next = saved.filter((c) => c.id !== id);
    setSaved(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <div style={{ maxWidth: 820, margin: "28px auto", padding: 20 }}>
      <h2 style={{ marginTop: 0 }}>Credit Card Management</h2>
      <p style={{ marginTop: 6, opacity: 0.85 }}>
        Card number must follow this format: <strong>1234 5678 9012 3456</strong>.
      </p>

      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        <label>
          Name on card
          <input
            value={nameOnCard}
            onChange={(e) => setNameOnCard(e.target.value)}
            placeholder="Name as shown on the card"
            style={{ display: "block", width: "100%", marginTop: 6 }}
          />
        </label>

        <label>
          Card number
          <input
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="1234 5678 9012 3456"
            inputMode="numeric"
            style={{ display: "block", width: "100%", marginTop: 6 }}
          />
        </label>

        {!cardNumber || isValidCardFormat(cardNumber) ? null : (
          <div style={{ fontSize: 14 }}>
            Invalid format. Use: 1234 5678 9012 3456
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" onClick={saveCard} disabled={!canSave}>
            Save Card
          </button>
        </div>
      </div>

      <hr style={{ margin: "22px 0" }} />

      <h3>Saved Cards</h3>
      {saved.length === 0 ? (
        <p style={{ opacity: 0.85 }}>No cards saved yet.</p>
      ) : (
        <ul style={{ paddingLeft: 18 }}>
          {saved.map((c) => (
            <li key={c.id} style={{ marginBottom: 10 }}>
              <div>
                <strong>{c.nameOnCard}</strong> — {maskCard(c.cardNumber)}
              </div>
              <button type="button" onClick={() => removeCard(c.id)} style={{ marginTop: 6 }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p style={{ marginTop: 18, fontSize: 13, opacity: 0.75 }}>
        Security note: Storing full card numbers in localStorage is not acceptable for real payment systems.
        This component is intended for course demonstration only.
      </p>
    </div>
  );
}
