import { useState, useEffect } from "react";
import { useParams } from "react-router";
import useResturentApi from "../../utils/useResturentApi";

const RestView = () => {
  const { id } = useParams();
  const [data] = useResturentApi(id);

  return (
    <div className="RestView">
      <h1>{data.name}</h1>
      <img className="rest-image" src={data.image} alt={data.name} />
      <p>{data.ingredients}</p>
      <p>{data.cookTimeMinutes}</p>
      <p>{data.rating}</p>
      <p>mealType:{data.mealType}</p>
    </div>
  );
};

export default RestView;
