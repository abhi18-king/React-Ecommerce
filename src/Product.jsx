import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import "./Product.css"

function Product(){
var[data,setData]=useState([])
async function fetchData(){
var result = await fetch("https://fakestoreapi.com/products")
var myresult= await result.json()
setData(myresult)
console.log(data);
}
useEffect(()=>{
  fetchData()
},[])


   return(
        <div id='main'>
            {
                data.map((item)=>{
                    return(
                        <div>
                            <h1>{item.title}</h1>
                          <h1>{item.price}</h1>
                            <img id='image' src={item.image} alt="" />
                        </div>
                    )
                })
            }

        </div>
    )
}

export default Product