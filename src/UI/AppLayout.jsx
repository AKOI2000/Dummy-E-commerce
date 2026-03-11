import { Outlet, useLocation } from 'react-router-dom';
import CartOverview from '../features/Cart/CartOverview';
import Header from './Header';
import Loading from './Loading';
import { AnimatePresence, motion } from 'motion/react';

const routeVariant = {
  hidden: {
    x: '100vw',
    opacity: 0,
  },

  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
    },
  },

  exit: {
    x: '-100vw',
    opacity: 0,
    transition: {
      type: 'spring',
    },
  },
};

function AppLayout() {
  const location = useLocation();
  return (
    <>
      <Loading />
      <div className="layout">
        <Header />

        <AnimatePresence mode="wait">
          <motion.div
            style={{
              overflowY: 'scroll',
              scrollbarWidth: 'none',
            }}
            key={location.pathname}
            variants={routeVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <main className="main">
              <Outlet />
            </main>
          </motion.div>
        </AnimatePresence>

        <CartOverview />
      </div>
    </>
  );
}

export default AppLayout;
