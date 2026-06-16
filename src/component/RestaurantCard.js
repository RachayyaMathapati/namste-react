const RestaurantCard = (props) => {
  const { name, cuisines, rating, prepTimeMinutes, image } = props.resData;

  return (
    
    <div className="m-4 p-4 border w-62.5 border-gray-300 rounded-md hover:bg-gray-500">
      <img alt="res-log" className="res-log rounded-sm" src={image} />
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{cuisines}</h4>
      <h4>⭐{rating}</h4>
      <h4>preparingTime:{prepTimeMinutes} mins</h4>
    </div>
  );
};

export default RestaurantCard;
