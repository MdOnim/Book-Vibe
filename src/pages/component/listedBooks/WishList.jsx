import React, { useContext } from 'react';
import BooksCard from '../ui/booksCard/BooksCard';
import { BookContex } from '../../../contex/ContexAllBooks';

const WishList = () => {
     const {wishList} = useContext(BookContex)
                


                if(wishList.length===0){
                        return(
                            <div className='flex text-2xl text-center justify-center items-center h-[50vh] bg-base-200 '>
                                <h1>No Data in the wishlist</h1>
                            </div>
                        )
                    }
    return (
        <div>
           {
            wishList.map((book,ind) => <BooksCard book={book} key={ind}></BooksCard> )
           }
        </div>
    );
};

export default WishList;