import React, { Children, createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { addReadListToLocalDB, getAllReadListFromLocalDB } from '../utils/localDB';

export const BookContex = createContext()



const ContexAllBooks = ({children}) => {

const [readList,setResdList ]= useState(()=>getAllReadListFromLocalDB())
const [wishList,setWishList]= useState([])

// useEffect(()=>{
// const getReadListFromLocalDB = getAllReadListFromLocalDB()
// console.log(getReadListFromLocalDB);
// setResdList(getAllReadListFromLocalDB)
// },[])


const handleMarkAsRead =(Currentbook)=>{

      addReadListToLocalDB(Currentbook)

      
      const isExistBook = readList.find(book=>book.bookId===Currentbook.bookId)
      if(isExistBook){
        toast.error("The Book is already exist")
      }else{
         setResdList([...readList,Currentbook])
        toast.success(`${Currentbook.bookName} is added to list `)
      }

    }
    
const handleWishList =(Currentbook)=>{

    const isExistReadList = readList.find(book=>book.bookId===Currentbook.bookId)
    if(isExistReadList){
        toast.error("The book is already in read list")
        return
    }
      
      const isExistBook =wishList.find(book=>book.bookId===Currentbook.bookId)
      if(isExistBook){
        toast.error("The Book is already exist")
      }else{
        setWishList([...wishList,Currentbook])
        toast.success(`${Currentbook.bookName} is added to list `)
      }

    }


    const data ={
        readList,
        setResdList,
        handleMarkAsRead,
        setWishList,
        wishList,
        handleWishList

    }

    return <BookContex.Provider value ={data} >
        {children}
    </BookContex.Provider>

};

export default ContexAllBooks;