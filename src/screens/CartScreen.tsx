import React from "react";
import { useCart } from "../context/CartContext";

const CartScreen = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } = useCart();

  // Hitung total harga
  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Keranjang</h1>

      {cart.length === 0 ? (
        <p style={styles.emptyText}>Keranjang kamu masih kosong 😅</p>
      ) : (
        <>
          <div style={styles.cartList}>
            {cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div style={styles.itemInfo}>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.itemImage}
                    />
                  )}
                  <div>
                    <h3 style={styles.itemName}>{item.name}</h3>
                    <div style={styles.qtyContainer}>
                      <button
                        onClick={() => decreaseQty(item.id)}
                        style={styles.qtyButton}
                      >
                        –
                      </button>

                      <span style={styles.qtyText}>{item.qty}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        style={styles.qtyButton}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div style={styles.itemRight}>
                  <p style={styles.itemPrice}>Rp {item.price * item.qty}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={styles.deleteButton}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.footer}>
            <h2 style={styles.total}>Total: Rp {totalPrice}</h2>
            <div style={styles.footerButtons}>
              <button style={styles.clearButton} onClick={clearCart}>
                Hapus Semua
              </button>
              <button style={styles.checkoutButton}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// 🎨 CSS sederhana
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    fontSize: "24px",
    marginBottom: "20px",
  },
  emptyText: {
    textAlign: "center",
    color: "#777",
  },
  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  itemInfo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  itemImage: {
    width: "50px",
    height: "50px",
    borderRadius: "6px",
    objectFit: "cover",
  },
  itemName: {
    margin: "0 0 5px 0",
  },
  qtyContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  qtyButton: {
    border: "1px solid #ccc",
    background: "#f0f0f0",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
  },
  qtyText: {
    minWidth: "20px",
    textAlign: "center",
  },
  itemRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  itemPrice: {
    fontWeight: "bold",
    fontSize: "16px",
  },
  deleteButton: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
  },
  footer: {
    marginTop: "20px",
    padding: "10px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  total: {
    textAlign: "right",
    marginBottom: "10px",
  },
  footerButtons: {
    display: "flex",
    justifyContent: "space-between",
  },
  clearButton: {
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  checkoutButton: {
    background: "#198754",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default CartScreen;
