import React, { use } from 'react';
import BooksCard from '../component/ui/booksCard/BooksCard';


const bookPromise =fetch("/booksData.json")
.then((res)=> res.json())
console.log(bookPromise);


const Allbook = () => {

    const books=use(bookPromise)
    console.log(books);
    return (
        <div className=' container mx-auto space-y-5'>
            <h1 className='text-2xl text-center '>Books</h1>
       <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
             {
                books.map(book=>{
                    return (
                        <BooksCard book={book} key={book.id}></BooksCard>
                    )

})}
</div>
</div>
    );
};

export default Allbook;