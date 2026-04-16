import React, {useState } from 'react';
import { BookContex } from '../../contex/ContexAllBooks';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from '../component/listedBooks/ReadList';
import WishList from '../component/listedBooks/WishList';

const Books = () => {
   
  
        const [shortType ,setShortTyping]= useState(" ")
     
    return (


      
        <div className='container mx-auto mt-7'>

  <div className='flex justify-center'>
    <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn m-1">Short by : {shortType} ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>setShortTyping("Pages")}><a>Pages</a></li>
    <li onClick={()=> setShortTyping("Rating")} ><a>Rating</a></li>
  </ul>
</div>
  </div>
            
            


    <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      {/* <h2>Read List :{stordBook.length}</h2> */}
      <ReadList shortType={shortType}></ReadList>
    </TabPanel>
    <TabPanel>
      {/* <h2>Wish List :{wishList.length}</h2> */}
      <WishList shortType={shortType}></WishList>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;