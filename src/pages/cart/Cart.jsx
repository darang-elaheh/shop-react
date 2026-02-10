import { useContext } from "react";
import { shopContext } from "../../context/ShopContext";
import { PRODUCTS } from "../../data/products";
import { Container } from "react-bootstrap";
import Product from "../shop/Product";

const Cart = () => {
	const { cartItem } = useContext(shopContext);
	const cartProducts = [];

	return (
		<>
			<div className="bg-blue-200 h-screen">
				<h1 className="bg-blue-200 ">Your cart items</h1>

				<Container className="md:flex ">
					{cartItem.map((item) => {
						const product = PRODUCTS.find((product) => product.id === item.id);
						if (!product) return null;
						return (
							<div
								key={item.id}
								className="mb-2 lg:m-2 bg-gray-100 md:w-1/2 lg:w-1/4 flex justify-between border">
								<div className=" w-full md:w-1/2 ">
									<img className="p-3" src={product.productImage} alt="" />
								</div>
								<div className="w-full md:w-1/2 text-start p-3">
									<div>
										<strong>id:</strong> {item.id}
									</div>
									<div>
										<strong>name:</strong> {product.productName}
									</div>
									<div>
										<strong>price:</strong> {product.price}
									</div>
									<div>
										<strong>count:</strong> {item.count}
									</div>
									<div>
										<strong>total price: </strong> {item.count * product.price}
									</div>
								</div>
							</div>
						);
					})}
				</Container>
			</div>
		</>
	);
};

export default Cart;
