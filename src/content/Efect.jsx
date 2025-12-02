import React, { useEffect, useState } from 'react'
import './Css/Efect.css';
import axios from 'axios';

const Efect = () => {
    
    const [value,setvalue] = useState(0);
    const [user,setUser] = useState('');
    const [product,setProduct] = useState([]);

    // useEffect(()=>{
    //     console.log("Component re - rendered");
    
      // }) // it runs at any changes in state and props


      // getfetch();
      //  },[]) // it will only runs once when functional componenet is mounted on UI

      // console.log("Count : ",value);
      // },[value]) // it will execute only when there is change in value state...

      // console.log("Count : ",value,"Name : ",user);
      // },[value,user]) // it will execute only when there is change in value or User state 

    
      // useEffect(()=>{
      //   console.log("component Re-rendered");
      //   return ()=> console.log("Component Un-Mounted");
      // });



    //  async  function  getfetch(){
    //     await fetch('https://fakestoreapi.com/products')
    //     .then(res => res.json())
    //     .then (data =>  setProduct(data));       
    //    }



  useEffect(()=>{
    getfetch()
  },[]);


    const getfetch = async() =>{
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        const products = await res.data;
        setProduct(products);
      } catch (error) {
        console.log(error)
      }
    }

  return (
    <div>
        <p> Use-Effect </p>
        <div>
            <h3>Count : {value}</h3>
            <button onClick={()=>setvalue(value +1 )}>Click !  :  Times : {value} </button>
        </div>
        <div style={{height:'50px', padding:'2px'}}>
          <input type="text" placeholder='Enter your name !' onChange={(e)=>setUser(e.target.value)}/>
        </div>

        <div className='card'>
          {
           product.length === 0 ? "Product not Available " : product.map((pro,index)=>( <ProductCard  products={pro} key={index} /> ))     
          }
        </div>
    </div>
  )
}

export default Efect;

export const ProductCard = ({products}) => {
//  {console.log('product in Props',products)}
  return(
     <div className="box">

      {/* Product Image */}
      <div className="image">
        <img
          src={products.image}
          alt={products.title}
          height={'140px'}
           />
      </div>

      {/* Content */}
      
      <div >

        {/* Title */}
        <h2 id='title'>{products.title}</h2>

        {/* Category Tag */}
        <span id='span'>
          {products.category}
        </span>

        {/* Description */}
        {/* <p id='desc'>
          {products.description}
        </p> */}

        {/* Rating */}
        <div className="">
          <span className="">★ ★ ★ ★ ★</span>
          <p className="">{products.rating.rate} / 5</p>
          <span className="">({products.rating.count} reviews)</span>
        </div>

        {/* Price + Button */}
         <p className="">${products.price}</p>

        <div className="button">
          <button className="btn btn-primary btn-sm rounded-lg px-4 py-2">
            Buy Now
          </button>
          <button className="btn btn-primary btn-sm rounded-lg px-4 py-2">
            Add to Cart
          </button>
        </div>

      </div>
</div>



  )
}