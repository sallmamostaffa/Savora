import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const getItemId = (product) => product.cartId || product._id;

  const addItem = (product) => {
    const id = getItemId(product);
    setItems((prev) => {
      const idx = prev.findIndex((p) => getItemId(p) === id);
      if (idx === -1) return [...prev, { ...product, quantity: 1, cartId: id }];
      return prev.map((p) => (getItemId(p) === id ? { ...p, quantity: p.quantity + 1 } : p));
    });
  };

  const updateQty = (itemId, quantity) =>
    setItems((prev) =>
      prev
        .map((p) => (getItemId(p) === itemId ? { ...p, quantity } : p))
        .filter((p) => p.quantity > 0)
    );

  const removeItem = (itemId) => setItems((prev) => prev.filter((p) => getItemId(p) !== itemId));
  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const delivery = subtotal > 40 || subtotal === 0 ? 0 : 3;
    return { subtotal, delivery, total: subtotal + delivery };
  }, [items]);

  return <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, totals }}>{children}</CartContext.Provider>;
}
