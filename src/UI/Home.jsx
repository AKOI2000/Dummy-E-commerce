import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import ButtonLink from './ButtonLink';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.5,
      delay: 0.5,
    },
  },
};

const childrenVariants = {
  hidden: {
    opacity: 0,
    scale: 0,
  },

  visible: {
    opacity: 1,
    scale: 1,
  },
};

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <motion.div
      className="hero"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 variants={childrenVariants}>
        The best pizza.
        <br />
        <span>Straight out of the oven, straight to you.</span>
      </motion.h1>

      {username == '' ? (
        <CreateUser animation={childrenVariants} />
      ) : (
        <ButtonLink to="/menu">&larr; Go to menu</ButtonLink>
      )}
    </motion.div>
  );
}

export default Home;
