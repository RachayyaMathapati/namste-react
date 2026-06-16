import RestaurantCard from "./RestaurantCard";
import restaurantList from "../../utils/mockData";
import Shimmer from "./Shimmer";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../../utils/useOnlineStatus";
import { useDispatch } from "react-redux";
import { addItem } from "../../utils/cartSlice";

const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [onlineStatus] = useOnlineStatus();
  const dispatch = useDispatch();
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/recipes/");
    const jsonData = await response.json();
    setRecipes(jsonData.recipes);
    setFilteredRecipes(jsonData.recipes);
  };

  const handleItem = (item) => {
    dispatch(addItem(item));
  };

  if (onlineStatus === false) {
    return <h1>Offline, Please check your internet connection</h1>;
  }
  return recipes.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="flex justify-start">
        <div className="Search-bar p-4 m-4">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="border border-black border-solid"
          />
          <button
            onClick={() => {
              const filteredRecip = recipes.filter((recipe) => {
                return recipe.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase());
              });
              setFilteredRecipes(filteredRecip);
            }}
            className="bg-green-500 px-4 mx-4 rounded-md font-bold"
          >
            Search
          </button>
        </div>
        <div className=" p-4 m-4">
          <button
            className="bg-indigo-200 px-4 mx-4 rounded-md font-bold"
            onClick={() => {
              const rating = recipes.filter((recipe) => {
                return recipe.rating > 4.7;
              });
              setFilteredRecipes(rating);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>
      </div>
      <div className="flex flex-wrap">
        {filteredRecipes.map((recipe, index) => {
          return (
            //  <Link to={`/restaurant/${recipe.id}`} key={recipe.id}>
            <div key={recipe.id}>
              <button
                className="m-2 p-2 border border-gray-300 rounded-md  cursor-pointer"
                onClick={()=>handleItem(recipe)}
              >
                add item
              </button>
              <RestaurantCard resData={recipe} />
            </div>
            // {/* </Link> */}
          );
        })}
      </div>
    </div>
  );
};

export default Body;
