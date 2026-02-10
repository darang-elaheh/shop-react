import { Children, createContext, useEffect, useState } from "react";
export const shopContext = createContext();
export const ShopContextProvider = ({ children }) => {
	const [cartItem, setCartItem] = useState([]);
	const addToCart = (id) => {
		!cartItem.some((item) => item?.id === id)
			? setCartItem([...cartItem, { id: id, count: 1 }])
			: setCartItem(
					cartItem.map((item) =>
						item.id === id ? { ...item, count: item.count + 1 } : item
					)
			  );
		console.log(cartItem);
	};
	const removeFromCart = (id) => {
		setCartItem(
			cartItem
				.map((item) =>
					item.id === id ? { ...item, count: item.count - 1 } : item
				)
				.filter((item) => item.count != 0)
		);
	};
	const total = cartItem.reduce((previous, item) => {
		return item.count + previous;
	}, 0);

	const contextValue = { cartItem, addToCart, removeFromCart, total };
	return (
		<shopContext.Provider value={contextValue}>{children}</shopContext.Provider>
	);
};
