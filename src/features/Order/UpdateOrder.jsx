import { useFetcher } from 'react-router-dom';
import { updateOrder } from '../../services/apiRestaurant';

function UpdateOrder() {
  const fetcher = useFetcher();

  return (
    // <fetcher.Form
    //   style={{ marginTop: '1.5rem', textAlign: 'right' }}
    //   method="PATCH"
    // >
    //   <button className="btn-main">Make Priority</button>
    // </fetcher.Form>

    <fetcher.Form
      method="PATCH"
      style={{ marginTop: '1.5rem', textAlign: 'right' }}
    >
      <button className="btn-main">Make Priority</button>
    </fetcher.Form>
  );
}

export async function action({ params, redirect }) {
  const data = { priority: true };
  await updateOrder(params.orderID, data);
}

export default UpdateOrder;
