import React, { useContext,} from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContex } from '../../contex/ContexAllBooks';

const BookDetails = () => {
    const {id} =useParams()
    console.log(id);
    const books =useLoaderData()
    const expectedBooks = books.find((book)=> book.bookId ==id)
    console.log(expectedBooks);
    const {image,bookName,author,review,totalPages,rating,category,tags,publisher,yearOfPublishing}=expectedBooks

    const {setStordBook,stordBook,handleMarkAsRead,handleWishList} = useContext(BookContex)
    console.log(handleMarkAsRead);

    

    return (
    
    <div className="card m-5 lg:card-side bg-base-100 shadow-xl border border-gray-100 p-6 md:p-10 container mx-auto">
  {/* Left Side: Book Image */}
  <figure className=" my-5 lg:w-[40%] bg-[#F3F3F3] rounded-2xl p-8 md:p-12 flex justify-center items-center">
  <img
    src={image} 
    alt="Book Cover"
    className="shadow-2xl rounded-sm max-h-[500px] w-auto object-contain transition-transform duration-300 hover:scale-105"
  />
</figure>

  {/* Right Side: Details */}
  <div className="card-body lg:w-2/3 py-0">
    <h2 className="card-title text-4xl font-serif font-bold text-gray-900">{bookName}</h2>
    <p className="text-lg font-medium text-gray-600 mt-1">By :{author}</p>
    
    <div className="divider my-1"></div>
    {
        
    }
    <p className="text-xl font-medium text-gray-700">{category}</p>
    
    <div className="divider my-1"></div>

    <div className="space-y-4">
      <p className="text-gray-500 leading-relaxed">
        <span className="font-bold text-gray-800">Review :</span> {review}
      </p>

      <div className="flex items-center gap-4 py-2">
        <span className="font-bold text-gray-800">Tag</span>

        {
            tags.map((tag,ind)=><div key={ind} className="badge badge-success badge-ghost text-green-600 font-semibold py-3 px-4">{tag}</div>)
        }
        
        
      </div>
    </div>

    <div className="divider my-1"></div>

    {/* Book Metadata Table-like structure */}
    <div className="grid grid-cols-2 gap-y-3 max-w-sm">
      <span className="text-gray-500">Number of Pages:</span>
      <span className="font-bold text-gray-800">{totalPages}</span>

      <span className="text-gray-500">Publisher:</span>
      <span className="font-bold text-gray-800">{publisher}</span>

      <span className="text-gray-500">Year of Publishing:</span>
      <span className="font-bold text-gray-800">{yearOfPublishing}</span>

      <span className="text-gray-500">Rating:</span>
      <span className="font-bold text-gray-800 text-lg">{rating}</span>
    </div>

    {/* Actions */}
    <div className="card-actions justify-start mt-8 gap-4">
      <button className="btn btn-outline px-8 rounded-lg font-bold border-gray-300" onClick={()=>handleMarkAsRead(expectedBooks)} >Read</button>
      <button className="btn btn-info text-white px-8 rounded-lg font-bold bg-[#59B2DC] border-none" onClick={()=>handleWishList(expectedBooks)}>Wishlist</button>
    </div>
  </div>
</div>
    );
};

export default BookDetails;