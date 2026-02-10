import { PRODUCTS } from "../../data/products";
import Product from "./Product";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Shop = () => {
	return (
		<>
			<Container>
				<div className="text-center font-bold text-3xl m-3">Shop page ...</div>
				<div className="flex justify-between w-full flex-wrap">
					{PRODUCTS.map((product) => (
						<Product key={product.id} product={product} />
					))}
				</div>
			</Container>
		</>
	);
};
export default Shop;
