<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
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
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/cart.css';

function money(n) {
  const v = Number(n);
  const safe = Number.isFinite(v) ? v : 0;
  return safe.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

export default function Cart() {
  const navigate = useNavigate();
  const { items, subtotal, totalQty, setQty, removeItem, clearCart } = useCart();

  const onCheckout = () => {
    navigate('/cards');
  };

  return (
    <div className="cartPage">
      <div className="cartHeader">
        <h1>Your Cart</h1>
        <p>{totalQty ? `${totalQty} item${totalQty === 1 ? '' : 's'} in cart` : 'Cart is empty'}</p>
      </div>

      <div className="cartLayout">
        <div className="cartTableWrap">
          <table className="cartTable">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="cartEmpty">
                    Nothing here yet. Head back to <Link to="/discover">Discover</Link>.
                  </td>
                </tr>
              ) : (
                items.map((it) => {
                  const line = Number(it.price || 0) * Number(it.qty || 1);
                  return (
                    <tr key={it.id}>
                      <td>
                        <div className="cartItem">
                          {it.poster ? (
                            <img
                              className="cartPoster"
                              src={
                                it.poster.startsWith('http')
                                  ? it.poster
                                  : `https://image.tmdb.org/t/p/w185${it.poster}`
                              }
                              alt={it.title}
                            />
                          ) : (
                            <div className="cartPosterPlaceholder" />
                          )}
                          <div>
                            <div className="cartTitle">{it.title}</div>
                            <div className="cartMeta">ID: {it.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>{money(it.price)}</td>
                      <td>
                        <div className="qtyControls">
                          <button
                            type="button"
                            className="qtyBtn"
                            onClick={() => setQty(it.id, Number(it.qty || 1) - 1)}
                            disabled={Number(it.qty || 1) <= 1}
                          >
                            -
                          </button>
                          <input
                            className="qtyInput"
                            value={it.qty}
                            onChange={(e) => setQty(it.id, e.target.value)}
                            inputMode="numeric"
                          />
                          <button
                            type="button"
                            className="qtyBtn"
                            onClick={() => setQty(it.id, Number(it.qty || 1) + 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>{money(line)}</td>
                      <td>
                        <button type="button" className="removeBtn" onClick={() => removeItem(it.id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {items.length > 0 && (
            <div className="cartActions">
              <button type="button" className="clearBtn" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          )}
        </div>

        <aside className="cartSummary">
          <h2>Summary</h2>
          <div className="summaryRow">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <div className="summaryRow summaryTotal">
            <span>Total</span>
            <span>{money(subtotal)}</span>
          </div>

          <button type="button" className="checkoutBtn" onClick={onCheckout} disabled={items.length === 0}>
            Checkout
          </button>

          <p className="summaryNote">
            Checkout routes you to the credit card screen where cards are stored in localStorage for this demo.
          </p>
        </aside>
<<<<<<< Updated upstream
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
      </div>
    </div>
  );
}
