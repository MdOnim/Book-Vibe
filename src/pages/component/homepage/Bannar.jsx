import React from 'react';
import bookImg from '../../../assets/hero_img.jpg'
const Bannar = () => {
    return (
<div className="hero bg-base-200 w-full container mx-auto rounded-2xl m-10 md:p-10 ">
  <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
    <img
    className='rounded-2xl'
      src={bookImg}
    />
    <div className='space-y-7'>
      <h1 className="text-5xl font-bold ">Books to freshen up
        <br /> your bookshelf</h1>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    );
};

export default Bannar;