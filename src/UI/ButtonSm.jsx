import { Link } from 'react-router-dom';

function ButtonSm({ children, to, onclick }) {
  if (onclick)
    return (
      <Link onClick={onclick} className="btn-main_sm">
        {children}
      </Link>
    );

  if (to)
    return (
      <Link to={to} className="btn-main_sm">
        {children}
      </Link>
    );
  return <button className="btn-main_sm">{children}</button>;
}

export default ButtonSm;
