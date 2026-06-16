import { useRouteError } from "react-router";

const Error = ()=>{
    const errr = useRouteError();
    console.log(errr);
    return (
        <div>
            <h1>404 Not Found</h1>
        </div>
    )   
} 

export default Error;