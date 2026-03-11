import { Link } from 'react-router-dom';
import CartItem from './CartItem';
import Button from '../../UI/Button';
import ButtonSm from '../../UI/ButtonSm';
import BtnSecondary from '../../UI/BtnSecondary';
import ButtonLink from '../../UI/ButtonLink';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from './cartSlice';
import EmptyCart from './EmptyCart';
import { motion } from 'motion/react';
import { delay } from 'motion';
const containerVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      when: 'beforeChildren',
      staggerChildren: 0.4,
    },
  },
};

const childrenVariants = {
  hidden: {
    opacity: 0,
    x: 10,
  },

  visible: {
    opacity: 1,
    x: 0,
  },
};

function Cart() {
  const cart = useSelector((state) => state.cart.cart);
  const username = useSelector((state) => state.user.username);
  const dispatch = useDispatch();

  if (cart.length < 1) return <EmptyCart />;

  return (
    <motion.div variants={containerVariants}>
      <ButtonLink to="/menu">&larr; Back to menu </ButtonLink>

      <motion.h2 className="heading-2" variants={childrenVariants}>
        Your cart, {username}
      </motion.h2>

      <motion.ul className="cart" variants={containerVariants}>
        {cart?.map((item) => (
          <CartItem item={item} animate={childrenVariants} />
        ))}
      </motion.ul>

      <div className="flex">
        {/* <Link to="/order/new">Order pizzas</Link> */}
        <ButtonSm to={'/order/new'}>Order pizzas</ButtonSm>
        {/* <button>Clear cart</button> */}
        <BtnSecondary onclick={() => dispatch(clearCart())}>
          Clear cart
        </BtnSecondary>
      </div>
    </motion.div>
  );
}

export default Cart;
