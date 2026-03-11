import { useDispatch, useSelector } from 'react-redux';
import Button from '../../UI/Button';
import ButtonSm from '../../UI/ButtonSm';
import { formatCurrency } from '../../Utilities/helpers';
import {
  addItem,
  decreaseQty,
  deleteItem,
  increaseQty,
} from '../Cart/cartSlice';
import { motion } from 'motion/react';

function MenuItem({ pizza, animate }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();
  const QtyInCart = useSelector((state) =>
    state.cart.cart.find((item) => item.pizzaId == id),
  );

  const inCart = QtyInCart?.quantity > 0;

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newItem));
  }

  return (
    <motion.li className="menu" variants={animate} >
      <img src={imageUrl} alt={name} className={soldOut ? 'sold-out' : ''} />
      <div className="menu-text">
        <p className="name">{name}</p>
        <p className="ingredient">{ingredients.join(', ')}</p>
        <div className="price">
          {!soldOut ? <p>{formatCurrency(unitPrice)}</p> : <p>Sold out</p>}

          <div className="price-button-box">
            {!soldOut && !inCart && (
              <ButtonSm onclick={handleAddToCart}>Add to Cart</ButtonSm>
            )}

            {!soldOut && inCart && (
              <>
                <Button onclick={() => dispatch(decreaseQty(id))}>-</Button>
                <p>{QtyInCart?.quantity}</p>
                <Button onclick={() => dispatch(increaseQty(id))}>+</Button>

                <ButtonSm onclick={() => dispatch(deleteItem(id))}>
                  Remove from Cart
                </ButtonSm>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}

export default MenuItem;
