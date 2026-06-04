import {
    createContext,
    useContext,
    useState,
  } from "react";
  
  const CartContext =
    createContext();
  
  export const CartProvider = ({
    children,
  }) => {
    const [cart, setCart] =
      useState([]);
  
    const addToCart = (
      product
    ) => {
      const existing =
        cart.find(
          (item) =>
            item._id === product._id
        );
  
      if (existing) {
        setCart(
          cart.map((item) =>
            item._id === product._id
              ? {
                  ...item,
                  quantity:
                    item.quantity + 1,
                }
              : item
          )
        );
      } else {
        setCart([
          ...cart,
          {
            ...product,
            quantity: 1,
          },
        ]);
      }
    };
  
    const increaseQuantity = (
      id
    ) => {
      setCart(
        cart.map((item) =>
          item._id === id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      );
    };
  
    const decreaseQuantity = (
      id
    ) => {
      setCart(
        cart
          .map((item) =>
            item._id === id
              ? {
                  ...item,
                  quantity:
                    item.quantity - 1,
                }
              : item
          )
          .filter(
            (item) =>
              item.quantity > 0
          )
      );
    };
  
    const removeItem = (
      id
    ) => {
      setCart(
        cart.filter(
          (item) =>
            item._id !== id
        )
      );
    };
  
    const totalAmount =
      cart.reduce(
        (acc, item) =>
          acc +
          item.price *
            item.quantity,
        0
      );
  
    return (
      <CartContext.Provider
        value={{
          cart,
          addToCart,
          increaseQuantity,
          decreaseQuantity,
          removeItem,
          totalAmount,
        }}
      >
        {children}
      </CartContext.Provider>
    );
  };
  
  export const useCart = () =>
    useContext(CartContext);