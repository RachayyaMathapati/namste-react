import { useSelector, useDispatch } from "react-redux";
import { removeItem,clearItem } from "../../utils/cartSlice";

const ViewCart = () => {
  const items = useSelector((store) => store.cart.items);
  const dispatch = useDispatch()
  console.log(items);
  return (
    <>
      <h1 className="text-center p-4 m-4 font-bold">View Cart</h1>
      <div className="text-center">
      <button className= "bg-indigo-200 px-4 mx-4 rounded-md font-bold" onClick={()=>dispatch(removeItem())}>Remove Item</button>
      <button className="bg-indigo-200 px-4 mx-4 rounded-md font-bold" onClick={()=>dispatch(clearItem())}>Clear Item</button>
      </div>
      <div className="flex flex-wrap">
        {items.map((item) => {
          return (
            <div
              className="m-4 p-4 border w-62.5 border-gray-300 rounded-md hover:bg-gray-500"
              key={item.id}
            >
              <img className="" src={item.image} />
              <h3 className="font-bold py-4 text-lg">{item.name}</h3>
              <h4>{item.cuisines}</h4>
              <h4>⭐{item.rating}</h4>
              <h4>preparingTime:{item.prepTimeMinutes} mins</h4>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ViewCart;
