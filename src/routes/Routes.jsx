import { createBrowserRouter } from "react-router";
import Mainlayout from "../layout/Mainlayout";
import Homepage from "../pages/homepage/Homepage";
import Books from "../pages/books/Books";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import BookDetails from "../pages/bookDetails/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element:<Mainlayout/>,
    children:[
    {
      index:true,
      element:<Homepage/>

    },
    {
      path:"/books",
      element:<Books/>
    },
    {
    path:"/books",
    element:"books"
  },
  {
    path:"bookDetails/:id",
    Component:BookDetails,
    loader :()=>fetch("/booksData.json") 


  }
    ],
    errorElement:<ErrorPage/>
  },
  
]);
