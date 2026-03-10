import React, { useEffect } from 'react';
import { useParams } from "react-router";
import {useState} from "react";
import axios from 'axios';

function ProductDetails() {

      const { id } = useParams();
      const [product, setProduct] = useState(null);

      useEffect(() => {
        // Fetch product data based on 'id'
        const fetchProduct = async () => {
          const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
          const data = response.data;
          setProduct(data);
        };
        fetchProduct();
      }, [id]);

      
      if (!product) {
        return <div>Loading product details...</div>;
      }
      console.log(product);
      

      return (
      <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>

      <img src={product.image} alt={product.title} width="200" />

      <p><b>Description:</b> {product.description}</p>

      <p><b>Category:</b> {product.category}</p>

      <p><b>Price:</b> ${product.price}</p>

      <p>
        <b>Rating:</b> {product.rating.rate} ⭐  
        ({product.rating.count} reviews)
      </p>
    </div>
      );
    }

    export default ProductDetails;
