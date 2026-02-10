import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { useContext, useEffect } from "react";
import { shopContext } from "../context/ShopContext";

const MyNav = () => {
	const { total } = useContext(shopContext);

	return (
		<div className="text-center ">
			<Navbar bg="dark" data-bs-theme="dark">
				<Container>
					<Navbar.Brand href="#home">Elaheh Darang</Navbar.Brand>
					<Nav className="ms-auto">
						<Link to={"./"} className="nav-link">
							Shop
						</Link>
						<Link to={"./cart"} className="nav-link">
							<FontAwesomeIcon icon={faShoppingCart} />
							{total > 0 && (
								<span className="leading-5 align-middle text-center text-gray border inline-block w-5 h-5 rounded-full bg-red-600">
									{total}
								</span>
							)}
						</Link>
					</Nav>
				</Container>
			</Navbar>
		</div>
	);
};
export default MyNav;
