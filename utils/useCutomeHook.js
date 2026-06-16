import { useState, useEffect } from "react";

const useCustomeHook = (url) => {
    const [data, setData] = useState([]);
    useEffect(()=>{
        FetchData();
    },[url])

    const FetchData = async ()=>{
        const response = await fetch(url);
        const jsonData = await response.json();
        setData(jsonData);
        console.log(jsonData);
    }
    return [data];
}


export default useCustomeHook;