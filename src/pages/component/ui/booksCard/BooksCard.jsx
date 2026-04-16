import React from 'react';
import { Link } from 'react-router';

const BooksCard = ({ book }) => {
  return (
    <Link to={`bookDetails/${book.bookId}`} className="group cursor-pointer">
      <div className="bg-base-100 shadow-sm border border-gray-100 rounded-2xl overflow-hidden font-sans transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
        <figure className="px-4 pt-4">
          <div className="bg-gray-100 rounded-xl p-8 flex justify-center items-center w-full h-52 overflow-hidden">
            <img 
              className="h-[170px] rounded-md object-cover transition-transform duration-500 group-hover:scale-110" 
              src={book.image} 
              alt={book.bookName} 
            />
          </div>
        </figure>

        <div className="card-body px-5 py-4">
          <div className="flex gap-2 mb-2">
            {book.tags && book.tags.map((tag, index) => (
              <div 
                key={index} 
                className="badge badge-success badge-outline bg-green-50 text-[10px] font-bold py-3 px-3"
              >
                {tag}
              </div>
            ))}
          </div>

          <h2 className="card-title text-xl font-serif text-gray-800 leading-tight line-clamp-1 group-hover:text-green-600 transition-colors">
            {book.bookName}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            By : <span className="font-medium text-gray-700">{book.author}</span>
          </p>

          <div className="divider my-1 opacity-50"></div>

          <div className="card-actions justify-between items-center mt-1">
            <span className="text-sm font-medium text-gray-600">{book.category}</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-gray-700">{book.rating}</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 text-yellow-500" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BooksCard;