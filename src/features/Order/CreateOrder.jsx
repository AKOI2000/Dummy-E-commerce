import { useState } from 'react';
import { Form, redirect, useActionData, useNavigation } from 'react-router-dom';
import { createOrder } from '../../services/apiRestaurant';
import { useDispatch, useSelector } from 'react-redux';
import { formatCurrency } from '../../Utilities/helpers';
import EmptyCart from '../Cart/EmptyCart';
import { fetchAddress } from '../user/userSlice';

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const cart = useSelector((state) => state.cart.cart);
  const user = useSelector((state) => state.user);
  const { address, position, status: userActionStatus, error, username } = user;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const formErrors = useActionData();
  // console.log(formErrors ? formErrors : '');
  const totalCartPrice =
    cart?.reduce((sum, item) => sum + item.totalPrice, 0) || 0;
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;
  const dispatch = useDispatch();

  if (cart.length < 1) return <EmptyCart />;

  return (
    <div>
      <h2 className="heading-2">Ready to order? Let's go!</h2>

      <Form method="POST" className="form">
        <div className="flex-fixed">
          <label>First Name</label>
          <input type="text" name="customer" defaultValue={username} required />
        </div>

        <div className="flex-fixed">
          <label>Phone number</label>
          <input type="tel" name="phone" required />
          {formErrors?.phone && <p>{formErrors.phone}</p>}
        </div>

        <div className="flex-fixed">
          <label>Address</label>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input type="text" name="address" defaultValue={address} required />
          <button
            className="btn-main_sm"
            onClick={(e) => {
              e.preventDefault();
              dispatch(fetchAddress());
            }}
            disabled={userActionStatus === 'loading'}
          >
            Get Address
          </button>
        </div>

        <div className="checkbox-box">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input
            type="hidden"
            name="position"
            value={
              position.longitude && position.latitude
                ? `${position.latitude},${position.longitude}`
                : ''
            }
          />
          <button
            disabled={isSubmitting || userActionStatus === 'loading'}
            className="btn-main"
          >
            {isSubmitting
              ? `Ordering from ${formatCurrency(totalPrice)}`
              : `Order now from ${formatCurrency(totalPrice)}`}
          </button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const order = await request.formData();
  const data = Object.fromEntries(order);

  const newOrder = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === 'on',
  };

  // return newOrder;
  const errors = {};
  if (!isValidPhone(newOrder.phone))
    errors.phone =
      'Please insert a valid phone number, we might need to contact you with it.';

  if (Object.keys(errors).length > 0) return errors;

  const res = await createOrder(newOrder);

  return redirect(`/order/${res.id}`);
}

export default CreateOrder;
