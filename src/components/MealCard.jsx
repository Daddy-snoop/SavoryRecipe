import React from 'react'
import Icon from './Icon.jsx'
export function MealImage({meal,className=''}) {
 return <div className={'meal-image '+className}>{meal.strMealThumb?<img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>:null}<span className="image-icon"><Icon name="bowl" size={36}/></span></div>
}
export default function MealCard({meal,saved,onToggle,onOpen}){
 return <article className="meal-card"><div className="relative">
 <button className="photo-button" onClick={()=>onOpen(meal.idMeal)} aria-label={'View '+meal.strMeal}><MealImage meal={meal}/></button>
 <button className={'favorite-button '+(saved?'saved':'')} aria-label={(saved?'Remove ':'Save ')+meal.strMeal+(saved?' from favorites':' to favorites')} aria-pressed={saved} onClick={()=>onToggle(meal)}><Icon name="heart" filled={saved}/></button>
 </div><div className="p-4 sm:p-5"><span className="category">{meal.strCategory||'Category unavailable'}</span><h3><button onClick={()=>onOpen(meal.idMeal)}>{meal.strMeal}</button></h3><div className="card-foot"><span>{meal.strArea||'Recipe'}</span><button className="text-moss font-semibold inline-flex gap-2 items-center" onClick={()=>onOpen(meal.idMeal)}>View recipe <Icon name="arrow" size={16}/></button></div></div></article>
}
