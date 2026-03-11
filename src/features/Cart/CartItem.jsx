import { useDispatch } from 'react-redux';
import ButtonSm from '../../UI/ButtonSm';
import { formatCurrency } from '../../Utilities/helpers';
import { decreaseQty, deleteItem, increaseQty } from './cartSlice';
import Button from '../../UI/Button';
import { motion } from 'motion/react';

function CartItem({ item, animate }) {
  const { pizzaId, name, quantity, unitPrice, totalPrice } = item;
  const dispatch = useDispatch();

  return (
    <motion.li className="cart-item" variants={animate}>
      <p className="name">
        {quantity}&times; {name}
      </p>
      <div className="price">
        <p>{formatCurrency(totalPrice)}</p>
        <Button onclick={() => dispatch(decreaseQty(pizzaId))}>-</Button>
        <p>{quantity}</p>
        <Button onclick={() => dispatch(increaseQty(pizzaId))}>+</Button>
        <ButtonSm onclick={() => dispatch(deleteItem(pizzaId))}>
          Delete
        </ButtonSm>
      </div>
    </motion.li>
  );
}

export default CartItem;
