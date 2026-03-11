import { Link } from 'react-router-dom';
import SearchOrder from '../features/Order/SearchOrder';
import Username from '../features/user/Username';
import { useSelector } from 'react-redux';

function Header() {
  const username = useSelector(state => state.user.username);
  return (
    <header className="">
      <Link to="/" className="">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
     {username && <Username />}
    </header>
  );
}

export default Header;
