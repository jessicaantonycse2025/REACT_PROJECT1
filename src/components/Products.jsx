import { useEffect, useState } from "react";
import Header from "./Header";

function Products()
{

    let[prod,setProd]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
                return data.json()
        })
        .then((res)=>{
            setProd(res.products)
            console.log(res.products)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
    return(
            <>
            <Header/>
                <h1>PRODUCTS</h1>
                 <div className="bo">
                    {
                    
                        prod.map((ele,ind,arr)=>{
                            return(
                                <>
                                    <div className="prod-box">
                                        <h2>{ele.title}</h2>
                                        <img src={ele.images} />
                                        <h4>STOCK : {ele.stock}</h4>
                                        <h4>PRICE : {ele.price}</h4>
                                        <h4>RATING : {ele.rating}</h4>
                                        <h4>CATEGORY : {ele.category}</h4>
                                        <h4>BRAND : {ele.brand}</h4>
                                        
                                    </div>
                                </>
                            )
                        })
                    }
                 </div>
            </>
    )
}
export default Products;