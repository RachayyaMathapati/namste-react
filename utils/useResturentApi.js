import { useState,useEffect } from "react"

const useResturentApi = (id) => {

    const [data, setData] = useState([]);

     useEffect(()=>{
         fetchData();
     },[id])

      const fetchData = async ()=>{
         const response = await fetch("https://dummyjson.com/recipes/"+id);
         const jsonData = await response.json();
         setData(jsonData);
         console.log(jsonData);
      }
    
     return [data];
}

export default useResturentApi;
