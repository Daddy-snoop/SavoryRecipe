import React,{useEffect,useRef,useState} from 'react'
import {getMeal} from '../lib/api.js'
import {ingredients,safeLink} from '../lib/recipes.js'
import Icon from './Icon.jsx'
import {MealImage} from './MealCard.jsx'
export default function RecipeDialog({id,onClose,saved,onToggle}){
 const ref=useRef(null);const [state,setState]=useState({loading:true});const [attempt,retry]=useState(0);
 useEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>{dialog.close()}},[]);
 useEffect(()=>{let active=true;setState({loading:true});getMeal(id).then(meal=>active&&setState({meal})).catch(error=>active&&setState({error:error.message}));return()=>{active=false}},[id,attempt])
 const meal=state.meal;const video=safeLink(meal?.strYoutube),source=safeLink(meal?.strSource);
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}} aria-labelledby="recipe-title" className="recipe-dialog">
 <div className="dialog-shell"><div className="dialog-toolbar"><button onClick={onClose} className="inline-flex items-center gap-2 font-semibold text-moss"><span className="rotate-180"><Icon name="arrow"/></span> Back to recipes</button><button className="icon-button" onClick={onClose} aria-label="Close recipe"><Icon name="close"/></button></div>
 {state.loading?<div className="p-12 text-center" role="status"><h2 id="recipe-title">Loading recipe…</h2></div>:state.error?<div className="p-10 text-center" role="alert"><h2 id="recipe-title">Unable to load recipe</h2><p className="my-3">{state.error}</p><button className="primary" onClick={()=>retry(n=>n+1)}>Try again</button></div>:<>
 <div className="detail-heading"><MealImage meal={meal}/><div className="flex-1"><p className="eyebrow">{[meal.strCategory,meal.strArea].filter(Boolean).join(' · ')||'Recipe'}</p><h2 id="recipe-title">{meal.strMeal}</h2><p className="text-stone-600 mt-3">{ingredients(meal).length} ingredients · Recipe from TheMealDB</p><div className="flex flex-wrap gap-2 mt-5"><button className="primary" onClick={()=>onToggle(meal)} aria-pressed={saved}><Icon name="heart" filled={saved}/>{saved?'Saved to favorites':'Save recipe'}</button>{video&&<a className="secondary" href={video} target="_blank" rel="noreferrer"><Icon name="play"/> Watch video</a>}</div></div></div>
 <div className="detail-body"><section><h3>Ingredients</h3><ul>{ingredients(meal).map((item,index)=><li className="ingredient-row" key={index}><span>{item.name}</span><span>{item.measure||'—'}</span></li>)}</ul>{ingredients(meal).length===0&&<p>Ingredients not provided.</p>}</section><section><h3>Preparation</h3><div className="instructions">{meal.strInstructions?.trim()||'Instructions not available.'}</div>{(source||video)&&<p className="mt-5 text-sm">{source&&<a href={source} target="_blank" rel="noreferrer" className="underline text-moss">Original recipe source</a>}</p>}<p className="mt-4 text-sm text-stone-500"><a href={'https://www.themealdb.com/meal/'+encodeURIComponent(meal.idMeal)} target="_blank" rel="noreferrer">View on TheMealDB ↗</a></p></section></div></>}
 </div></dialog>
}
