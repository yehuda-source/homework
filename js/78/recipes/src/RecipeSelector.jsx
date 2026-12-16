import  { useState } from 'react'
import Recipe from './Recipe'

export default function RecipeSelector({recipes}) {
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    
    async function changeSelected(e){
        const r = recipes.find(r => String(r.id) === e.target.value);
        console.log(r)
        const ingredients = [];
        if(r.file){
        console.log('file is ' + r.file)
        const data = await getJson(`/${r.file}`);
        console.log(data);
         data.ingredient_groups.forEach((group) => {ingredients.push(...group.ingredients)});

        setSelectedRecipe({name: data.name, ingredients: ingredients.map((ingr)=>`${ingr.amount} ${ingr.item}`), image: data.image})
        }
        
        else{
            console.log('no data. It should be an added recipe');
            console.log(e.target.value)
            
            console.log(r)
            console.log('is added recipe')
            setSelectedRecipe({name: r.name, ingredients: r.ingredients, image: r.image});
            return;

        }
        
       
    }
    
  return (
    <div>
       <label htmlFor="select">choose a recipe</label>
   <select name="hello" id="select" onChange={(e) => changeSelected(e)} defaultValue=''>
        <option value="" disabled>select an item</option>
        {recipes?.map((r) => (<option key={r.id} value={r.id} >{r.name}</option>))}
        </select>
        {selectedRecipe && <Recipe recipe = {selectedRecipe}/>}
    </div>
  )
}
async function getJson(url){
    try{
    const promise = await fetch(url);
    console.log(promise);
    console.log('is the response')
    if(!promise.ok){
        throw new Error(`Http error status: ${promise.status}`);
        
    }
    const object = await promise.json();
    
    console.log(object);
    return object;
    }catch(error){
        console.log(error);
        return null;
    }
    
}
