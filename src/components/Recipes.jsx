import { useEffect, useState } from "react";
import Header from "./Header";
function Recipes()
{
    let [food,setFood]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.recipes);
            setFood(res.recipes)
            
        })
        .catch((err)=>{console.log(err)})
    },[])
    console.log(food)
    return(
        <>
        <Header/>
            <h1>
                RECIPES
            </h1>
            <div className="bo">
            {
                food.map((ele,ind,arr)=>{
                    return(
                        <>
                            {/* <h1>
                                {ele.name}
                            </h1>
                            <img src={ele.image} alt="" /> */}

                            
                                <div className="food-box">
                                <h2>{ele.name}</h2>
                                <img src={ele.image} alt="" />
                                <h4>
                                    RATING : {ele.rating}
                                </h4>
                                
                                
                                <h4>
                                    SERVINGS : {ele.servings}
                                </h4>

                                <h4>
                                    COOK TIME : {ele.cookTimeMinutes}
                                </h4>

                                <h4>
                                    CALORIES : {ele.caloriesPerServing}
                                </h4>

                                <h4>
                                    CUISINE : {ele.cuisine}
                                </h4>

                                <h4>
                                    REVIEW COUNT : {ele.reviewCount}
                                </h4>

                                
                                </div>
                        </>
                    )
                })
            }
            </div>
        </>
    )
}
export default Recipes;