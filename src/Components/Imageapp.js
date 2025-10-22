//API=https://api.unsplash.com/search/photos?page=1&query=office>; rel="first", <https://api.unsplash.com/search/photos?page=1&query=office
import React,{useState} from 'react';
import  "./Imageapp.css"

 function Imageapp(e) {
   const [search,setSearch]=useState();
   const[img,setImg]=useState([])
  
     let API_KEY="sV_zVVviqbPYQ10yd8adq48ETjorIIwJ603hqYacx9Y"

  const handleSearch=(e)=>{
    setSearch(e.target.value);

    
   
    

   
  
  }
  const Sumbit=()=>{
      myfun(search);
      
    }
  const myfun=async(searchVal)=>{
    
    const get =await fetch(` https://api.unsplash.com/search/photos?page=1&query=${searchVal}&client_id=${API_KEY}`);
    const jsondata=await get.json()
    
    
    setImg(jsondata.results)
  }
    
  
  

 
  
  return (
   <>

   <div className='container'>
    <h1>Image Search App</h1>
    <div className='inputs'>
      <input  type='text' className='input' placeholder='Search Images..' onChange={ handleSearch}/>
      <button className='btn'   onClick={Sumbit}>Search</button>
    </div>
    <div className='images'>
      {
        img.map((curVal,index)=>{
          console.log(curVal.urls)
          return(
            <img src={curVal.urls.regular}/>
          )



        })
     
      
 }
     
    </div>
   </div>
   </>
  )

}

export default Imageapp;
