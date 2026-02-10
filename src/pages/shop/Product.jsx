import { useContext, useState } from "react";
import { shopContext } from "../../context/ShopContext";

const Product = ({ product }) => {
	const { cartItem, addToCart, removeFromCart } = useContext(shopContext);

	return (
		<div className="w-full md:w-2/8 mb-4 lg:w-1/5  bg-gray-100 border border-gray-100 rounded text-2xl md:text-lg">
			<img src={product.productImage} className="w-full mb-2 p-6 md:p-1" />
			<div className="text-2xl md:text-lg  my-2">
				<span className="font-bold">id:</span> {product.id}
			</div>
			<div className="my-2">
				<span className="font-bold">title:</span> {product.productName}
			</div>
			<div className="my-2">
				<span className="font-bold">Price:</span> {product.price}
			</div>
			<div className="my-3 h-full">
				<button
					className="bg-green-300 w-[50px] h-[50px] md:w-[25px] md:h-[25px] rounded"
					onClick={() => addToCart(product.id)}>
					+
				</button>
				<span className="mx-1">
					{cartItem.find((item) => item.id === product.id)
						? cartItem.find((item) => item.id === product.id).count
						: 0}
				</span>
				<button
					className="bg-green-300 w-[50px] h-[50px] md:w-[25px] md:h-[25px]  rounded"
					onClick={() => removeFromCart(product.id)}>
					-
				</button>
			</div>
		</div>
	);
};
export default Product;
