import { useRouteError } from 'react-router-dom';
import ButtonLink from './ButtonLink';

function Error() {
  const error = useRouteError();

  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>{error.data || error.message}</p>

      <ButtonLink to={"-1"}>&larr; Go back</ButtonLink>
      {/* <button onClick={() => navigate(-1)}>&larr; Go back</button> */}
    </div>
  );
}

export default Error;
