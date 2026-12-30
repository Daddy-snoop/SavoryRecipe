import {intersection} from './recipes.js'
const key = import.meta.env?.VITE_MEALDB_KEY || '1';
const base = 'https://www.themealdb.com/api/json/v1/'+encodeURIComponent(key)+'/';
const cache = new Map();
const pending = new Map();
const details = new Map();
export async function request(endpoint, params) {
  const url = base+endpoint+'.php?'+new URLSearchParams(params);
  const hit = cache.get(url);
  if (hit && Date.now()-hit.time<300000) return hit.data;
  if (pending.has(url)) return pending.get(url);
  const p=(async()=> {
    const response = await fetch(url,{signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw new Error('The recipe service returned HTTP '+response.status+'.');
    const json = await response.json();
    if (!json || !('meals' in json)) throw new Error('Unexpected response from TheMealDB.');
    const meals = Array.isArray(json.meals)?json.meals:[];
    cache.set(url,{time:Date.now(),data:meals});
    if (cache.size>160) cache.delete(cache.keys().next().value);
    for(const meal of meals) if(meal.idMeal && 'strInstructions' in meal) details.set(meal.idMeal,meal);
    if(details.size>300) details.delete(details.keys().next().value);
    return meals;
  })();
  pending.set(url,p);
  try{return await p;}finally{pending.delete(url);}
}
export async function getOptions(){
  const [categories, ingredients]=await Promise.all([request('list',{c:'list'}),request('list',{i:'list'})]);
  return {categories:categories.map(m=>m.strCategory).filter(Boolean).sort(),ingredients:ingredients.map(m=>m.strIngredient).filter(Boolean).sort()};
}
export async function discover({query='', category='', ingredient=''}) {
  const jobs=[];
  if(query.trim()) jobs.push(request('search',{s:query.trim()}));
  if(category) jobs.push(request('filter',{c:category}));
  if(ingredient) jobs.push(request('filter',{i:ingredient.replace(/ /g,'_')}));
  if(!jobs.length) jobs.push(request('search',{f:'c'}));
  const meals=intersection(await Promise.all(jobs));
  return category ? meals.map(m=>({...m,strCategory:m.strCategory||category})) : meals;
}
export async function getMeal(id) {
  if(details.has(id)) return details.get(id);
  const meals=await request('lookup',{i:id});
  if(!meals[0]) throw new Error('Recipe details were not found.');
  return meals[0];
}
// Filter endpoints return only IDs, names and thumbnails; enrich the visible
// page in batches of four, avoiding a lookup for every match in a large set.
export async function enrichPage(meals) {
  const output=[];
  for(let i=0;i<meals.length;i+=4){
    const group=await Promise.all(meals.slice(i,i+4).map(async meal=>{
      if(meal.strCategory) return meal;
      try{return await getMeal(meal.idMeal);}catch{return meal;}
    }));
    output.push(...group);
  }
  return output;
}
