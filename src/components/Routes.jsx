import { createBrowserRouter } from "react-router-dom";
import Root from "./Root";
import Home from "./Home";
import Pricing from "./Pricing";
import Blog from "./Blog";
import Behance from "./Behance";
import Dribbble from "./Dribbble";
import Features from "./Features";

const router =createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
        path:'home',
        Component:Home
      },
      {
        path:'features',
        Component:Features
      },
      {
        path:'pricing',
        Component:Pricing
      },
      {
        path:'blog',
        Component:Blog
      },
      {
        path:'dribbble',
        Component:Dribbble
      },
      {
        path:'behance',
        Component:Behance
      },
    ]
  }
])

export default router;