import { CDN_LOGO } from "../../utils/constants";
import { useState } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../../utils/useOnlineStatus";
import { useSelector } from "react-redux";
const Header = () => {
  const [btnValue, setBtnValue] = useState("Sign In");
  const [onlineStatus] = useOnlineStatus();
  const cartItems = useSelector((store) => store.cart.items);
  return (
    <div className="flex justify-between bg-pink-50 shadow-md">
      <div className="logo-container">
        <img src={CDN_LOGO} alt="Logo" className="w-25 h-25" />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">
            Online Status: {onlineStatus ? "Online" : "Offline"}
          </li>
          <li className="px-4">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4">
            <Link to="/about">About</Link>
          </li>
          <li className="px-4">
            <Link to="/contact">Contact</Link>
          </li>
          <li className="px-4">
            <Link to="/login">Login</Link>
          </li>
          <li className="px-4">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4">
            <Link to='/cart'>
            <span>({cartItems.length}item)</span>
            cart
            </Link>
          </li>
          <li className="px-4">
            <button
              onClick={() => {
                btnValue === "Sign In"
                  ? setBtnValue("Sign Out")
                  : setBtnValue("Sign In");
              }}
            >
              {btnValue}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
    