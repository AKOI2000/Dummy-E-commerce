import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './UI/Home';
import Cart from './features/Cart/Cart';
import Order, { loader as OrderLoader } from './features/Order/Order';
import CreateOrder, {
  action as CreateOrderAction,
} from './features/Order/CreateOrder';
import AppLayout from './UI/AppLayout';
import Menu, { loading as menuLoader } from './features/Menu/Menu';
import { action as OrderAction } from './features/Order/UpdateOrder';
import Error from './UI/Error';

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/menu',
        element: <Menu />,
        loader: menuLoader,
        errorElement: <Error />,
      },
      {
        path: '/order/:orderID',
        element: <Order />,
        loader: OrderLoader,
        errorElement: <Error />,
        action: OrderAction,
      },
      {
        path: '/order/new',
        element: <CreateOrder />,
        action: CreateOrderAction,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
