import React, { useContext, useEffect, useState } from 'react';
import { BookContex } from '../../../contex/ContexAllBooks';
import BooksCard from '../ui/booksCard/BooksCard';
import WishList from './WishList';

const ReadList = ({shortType}) => {
    const {readList} = useContext(BookContex)

    const [filteredReadList,setfilteredReadList]=useState(readList)




 


    useEffect(()=>{
        if(shortType){
            if(shortType==='Pages'){
                const sortedData =[...readList].sort((a,b)=>a.totalPages-b.totalPages)
                setfilteredReadList(sortedData)
          

            }else if(shortType=== "Rating"){
              const sortedData =[...readList].sort((a,b)=>a.rating-b.rating)
                setfilteredReadList(sortedData)
            }
        }

    },[shortType,readList])

    if(filteredReadList.length===0){
        return(
            <div className='flex text-2xl text-center justify-center items-center h-[50vh] bg-base-200 '>
                <h1>No Data in the ReadList</h1>
            </div>
        )
    }
            
    return (
        <div>
            {
               filteredReadList.map((book, ind)=> <BooksCard book={book} key={ind}></BooksCard> )
            }
        </div>
    );
};

export default ReadList;