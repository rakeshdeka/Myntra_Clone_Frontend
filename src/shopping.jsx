import { createContext, useContext, useEffect, useState } from "react";

const ShoppingContext = createContext(null);
const storageKey = "storefront-shopping-v1";
const emptyShopping = { bag: [], wishlist: [] };

function loadShopping() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.bag) && Array.isArray(saved?.wishlist)) return saved;
  } catch {
    // Shopping remains usable when browser storage is unavailable.
  }
  return emptyShopping;
}

export function ShoppingProvider({ children }) {
  const [shopping, setShopping] = useState(loadShopping);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(shopping));
    } catch {
      // Keep the current session usable even if storage is full or disabled.
    }
  }, [shopping]);

  function toggleWishlist(id) {
    setShopping((current) => ({
      ...current,
      wishlist: current.wishlist.includes(id)
        ? current.wishlist.filter((savedId) => savedId !== id)
        : [...current.wishlist, id],
    }));
  }

  function addToBag(id, moveFromWishlist = false) {
    setShopping((current) => ({
      wishlist: moveFromWishlist ? current.wishlist.filter((savedId) => savedId !== id) : current.wishlist,
      bag: current.bag.some((item) => item.id === id)
        ? current.bag.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current.bag, { id, quantity: 1 }],
    }));
  }

  function setQuantity(id, quantity) {
    setShopping((current) => ({
      ...current,
      bag: quantity > 0
        ? current.bag.map((item) => item.id === id ? { ...item, quantity } : item)
        : current.bag.filter((item) => item.id !== id),
    }));
  }

  function clearBag() {
    setShopping((current) => ({ ...current, bag: [] }));
  }

  return (
    <ShoppingContext.Provider value={{ ...shopping, toggleWishlist, addToBag, setQuantity, clearBag }}>
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShopping() {
  return useContext(ShoppingContext);
}
