import { useLoaderData, useNavigation } from 'react-router-dom';
import { getMenu } from '../../services/apiRestaurant';
import Loading from '../../UI/Loading';
import MenuItem from './MenuItem';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.3,
    },
  },
};

const childrenVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
  },
};

function Menu() {
  const menu = useLoaderData();

  return (
    <>
      <motion.ul
        className="menus"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {menu &&
          menu.map((pizza) => (
            <MenuItem pizza={pizza} key={pizza.id} animate={childrenVariants} />
          ))}
      </motion.ul>
    </>
  );
}

export async function loading() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
