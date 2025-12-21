import React from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 980, margin: "24px auto", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Cart</h2>

      <p style={{ opacity: 0.85 }}>
        This screen shows items currently in the cart. After reviewing the total, select Checkout to enter payment details.
      </p>

      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        <button type="button" onClick={() => navigate("/checkout")}>
          Checkout
        </button>
      </div>
    </div>
  );
}
