import { Link, useNavigate } from 'react-router-dom';

function ButtonLink({ children, to }) {
  const navigate = useNavigate();
  if (to === '-1')
    return <button className='btn-link' onClick={() => navigate(-1)}>{children}</button>;

  return (
    <Link className="btn-link" to={to}>
      {children}
    </Link>
  );
}

export default ButtonLink;
