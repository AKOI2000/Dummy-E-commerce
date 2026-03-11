// Test ID: IIDSAT

import { useFetcher, useLoaderData, useParams } from 'react-router-dom';
import { getOrder, updateOrder } from '../../services/apiRestaurant';
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from '../../Utilities/helpers';
import OrderItem from './OrderItem';
import { useEffect } from 'react';
import Button from '../../UI/Button';
import UpdateOrder from './UpdateOrder';

// const order = {
//   id: "ABCDEF",
//   customer: "Jonas",
//   phone: "123456789",
//   address: "Arroios, Lisbon , Portugal",
//   priority: true,
//   estimatedDelivery: "2027-04-25T10:00:00",
//   cart: [
//     {
//       pizzaId: 7,
//       name: "Napoli",
//       quantity: 3,
//       unitPrice: 16,
//       totalPrice: 48,
//     },
//     {
//       pizzaId: 5,
//       name: "Diavola",
//       quantity: 2,
//       unitPrice: 16,
//       totalPrice: 32,
//     },
//     {
//       pizzaId: 3,
//       name: "Romana",
//       quantity: 1,
//       unitPrice: 15,
//       totalPrice: 15,
//     },
//   ],
//   position: "-9.000,38.000",
//   orderPrice: 95,
//   priorityPrice: 19,
// };

function Order() {
  const order = useLoaderData();
  const fetcher = useFetcher();
  // console.log(fetcher.data);

  useEffect(
    function () {
      if (!fetcher.data && fetcher.state === 'idle') fetcher.load('/menu');
    },
    [fetcher],
  );

  // console.log(orderId.orderID);
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  console.log(priority);
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  // console.log(cart);

  return (
    <div className="order">
      <div className="order-heading-box">
        <h2 className="heading-2">Order #{id} Status</h2>

        <div className="status-icon">
          {priority && <span className="priority">Priority</span>}
          <span className="delivery-status">{status} order</span>
        </div>
      </div>

      <div className="order-estimate">
        <p className="order-estimate_status">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : 'Order should have arrived'}
        </p>
        <p className="order-estimate_delivery">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </p>
      </div>

      <ul className="order-content">
        {cart?.map((item) => (
          <OrderItem
            item={item}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId) ?? []
            }
            isLoadingIngredients={fetcher.state === 'loading'}
          />
        ))}
      </ul>

      <div className="order-total">
        <p className="order-total_price">
          Price pizza: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="order-total_price-priority">
            Price priority: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="order-total_delivery">
          To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>
      {!priority && <UpdateOrder />}
    </div>
  );
}

export async function loader({ params }) {
  const order = await getOrder(params.orderID);
  return order;
}
export default Order;
