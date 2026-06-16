import React,{lazy,Suspense} from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import Header from "./src/component/Header";
import Body from "./src/component/Body";
import About from "./src/component/About";
import Contact from "./src/component/Contact";
import Error from "./src/component/Error";
import RestView from "./src/component/RestView";
import LoginPage from "./src/component/LoginPage";
import ViewCart from "./src/component/ViewCart";
import { Provider } from "react-redux";
import { createBrowserRouter,RouterProvider,Outlet } from "react-router";
import appStore from "./utils/appStore";


const Grocery = lazy(()=>import('./src/component/Grocery'));

const AppLoyout = () => {
  return (
    <Provider store={appStore}>
    <div className="App">
      <Header/>
      <Outlet/>
    </div>
    </Provider>
  );
};


const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<AppLoyout/>,
    children:[
      {
        path:'/',
        element:<Body/>
      },
    {
    path:'/about',
    element:<About/>
  },
  { 
    path:'/contact',
    element:<Contact/>
  },
  {
    path:'/restaurant/:id',
    element:<RestView/>
  },
  {
    path:'/login',
    element:<LoginPage/>
  },
   {
    path:'/cart',
    element:<ViewCart/>
  },
  {
    path:'/Grocery',
    element: <Suspense fallback={<div>Loading...</div>}>
      <Grocery/>
    </Suspense>
  }
    ],
    errorElement:<Error/>
  }

])




const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
