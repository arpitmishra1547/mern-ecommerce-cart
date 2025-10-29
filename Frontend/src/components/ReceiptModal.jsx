import React from 'react';

function ReceiptModal({ receipt, onClose }) {
  const formattedDate = new Date(receipt.timestamp).toLocaleString();

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        
        <h2>Checkout Successful!</h2>
        <p>Your receipt (Order Date: {formattedDate})</p>

        <ul className="receipt-items">
          {receipt.items.map(item => (
            <li key={item._id}>
              <span>{item.name} (x{item.quantity})</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        
        <hr />

        <div className="receipt-total">
          <strong>Total:</strong>
          <strong>${receipt.total.toFixed(2)}</strong>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptModal;