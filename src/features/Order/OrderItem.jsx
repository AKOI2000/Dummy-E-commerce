import { useFetcher } from 'react-router-dom';
import { formatCurrency } from '../../Utilities/helpers';

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;
  // console.log(ingredients?.ingredients);

  return (
    <li className="order-content_item">
      <p className="order-content_item-name">
        <span>{quantity}&times;</span> {name}
      </p>
      <p className="order-content_item-price">{formatCurrency(totalPrice)}</p>

      <div className="order-content_item-ingredient">
        <p>
          {isLoadingIngredients
            ? 'loading ...'
            : ingredients?.ingredients?.join(', ')}
        </p>
      </div>
    </li>
  );
}

export default OrderItem;
