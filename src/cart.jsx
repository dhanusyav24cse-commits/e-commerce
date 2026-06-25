
import { useParams, Link } from "react-router-dom";

function Cart() {
  const { id } = useParams();

  return (
    <div className="cart-page">
      <div className="cart-box">
        <h1>🛒 Cart Page</h1>

        <h2>Food Added Successfully ✅</h2>

        <h3>Product ID : {id}</h3>

        <p>
          Your order has been added to the cart successfully.
        </p>

        <h2>🙏 Thank You For Ordering</h2>

        <Link to="/">
          <button>🏠 Back To Home</button>
        </Link>
      </div>
    </div>
  );
}

export default Cart;
