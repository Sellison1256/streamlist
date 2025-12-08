import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const formattedTotal = total.toFixed(2);

  function handleQuantityChange(id, value) {
    const numeric = Number(value);
    if (Number.isNaN(numeric)) {
      return;
    }
    updateQuantity(id, numeric);
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1 className="page-title">Cart</h1>
        <p className="page-subtitle">
          Review your selected items, adjust quantities, and see your summary.
        </p>
      </header>

      {items.length === 0 ? (
        <p className="empty-state">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-layout">
            <div className="cart-items">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th className="cart-cell cart-header-main">Item</th>
                    <th className="cart-cell">Price</th>
                    <th className="cart-cell">Quantity</th>
                    <th className="cart-cell">Subtotal</th>
                    <th className="cart-cell">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => {
                    const subtotal = (item.price * item.quantity).toFixed(2);
                    return (
                      <tr key={item.id} className="cart-row">
                        <td className="cart-cell cart-main">
                          <div className="cart-main-content">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.title}
                                className="cart-thumb"
                              />
                            )}
                            <div className="cart-main-text">
                              <div className="cart-title">{item.title}</div>
                              {item.source && (
                                <div className="cart-source">{item.source}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="cart-cell">${item.price.toFixed(2)}</td>
                        <td className="cart-cell">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                            className="cart-qty-input"
                          />
                        </td>
                        <td className="cart-cell">${subtotal}</td>
                        <td className="cart-cell">
                          <button
                            type="button"
                            className="button danger cart-remove-button"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <aside className="cart-summary">
              <h2 className="cart-summary-title">Order Summary</h2>
              <div className="cart-summary-row">
                <span>Items</span>
                <span>{items.length}</span>
              </div>
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>${formattedTotal}</span>
              </div>
              <button
                type="button"
                className="button primary cart-clear-button"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </aside>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
