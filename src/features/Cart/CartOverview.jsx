import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../Utilities/helpers';

function CartOverview() {
  const cart = useSelector((state) => state.cart.cart);
  const totalPrice =
    cart?.reduce((sum, item) => sum + item.totalPrice, 0) || 0;

  const totalQuantity = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0

  return (
    <div className="cart-overview">
      <p>
        <span>{totalQuantity} pizzas</span>
        <span>{formatCurrency(totalPrice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
