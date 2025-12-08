import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { addProduct } from '../redux/slice/cartSlice';
import axios from 'axios';
import './Css/Product.css'
import { useNavigate } from 'react-router';

const Products = () => {

const [product,setProduct] = useState([]);
    
  useEffect(()=>{
      getfetch()
    },[]);

   const getfetch = async() =>{
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        const products = await res.data;
        setProduct(products);
      } 
      catch (error) {
        console.log(error)
      }
    }

  return (
<div style={{height:'1020px'}}>
      Product page

           <div className='card'>
                {
                 product.length === 0 ? "Product not Available " : product.map((pro,index)=>( <ProductCard  products={pro} key={index} /> ))     
                }
          </div>
 </div>
  )
}
export default Products;



export const ProductCard = ({products}) => {
//  {console.log('product in Props',products)}

const dispatch = useDispatch();
  
 const navigate =  useNavigate();

 const goToDetails = () => {
    navigate(`/product/${products.id}`);
  }

 return(
     <div className="box">

      {/* Product Image */}
      <div className="image" onClick={goToDetails} style={{cursor:'pointer'}}>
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
          <button className="btn btn-primary btn-sm rounded-lg px-4 py-2 rounded-4">
            Buy Now
          </button>
          <button className="btn btn-primary btn-sm rounded-lg px-4 py-2 rounded-4"
          onClick={()=> dispatch(addProduct(products))}>
            Add to Cart
          </button>
        </div>

      </div>
</div>



  )
}