import test from 'node:test';
import assert from 'node:assert/strict';
import {intersection,ingredients,safeLink,normalizeFavorites,toggleFavorite} from '../src/lib/recipes.js';
import {discover,getMeal,getOptions,enrichPage} from '../src/lib/api.js';
const a={idMeal:'1',strMeal:'Apple Pie',strCategory:'Dessert',strInstructions:'Bake',strIngredient1:' Apple ',strMeasure1:' 2 ',strIngredient2:'',strIngredient3:'Sugar',strMeasure3:null};
const b={idMeal:'2',strMeal:'Chicken Pie',strCategory:'Chicken',strInstructions:'Cook'};
test('intersects independently fetched IDs, deduplicates and sorts',()=>assert.deepEqual(intersection([[b,a,a],[a,b],[a]]),[a]));
test('empty intersection returns no matches',()=>assert.deepEqual(intersection([[a],[b]]),[]));
test('pairs measurements by index and preserves blank measures',()=>assert.deepEqual(ingredients(a),[{name:'Apple',measure:'2'},{name:'Sugar',measure:''}]));
test('blocks dangerous links',()=>{assert.equal(safeLink('javascript:alert(1)'),null);assert.equal(safeLink('https://example.com'),'https://example.com/')});
test('favorites toggle and normalize',()=>{const saved=toggleFavorite([],a);assert.equal(saved.length,1);assert.equal(toggleFavorite(saved,a).length,0);assert.equal(normalizeFavorites([null,...saved,...saved]).length,1);assert.deepEqual(normalizeFavorites({}),[])});
test('API search, category and ingredient are intersected, detail lookup, lists, fallback',async()=>{
 const calls=[];
 const real=global.fetch;
 global.fetch=async raw=>{
  const u=new URL(raw);calls.push(u);
  const p=u.pathname;
  let meals=[];
  if(p.endsWith('search.php')) meals=[a,b];
  else if(p.endsWith('filter.php')) meals=u.searchParams.has('i')?[{idMeal:'1',strMeal:'Apple Pie'}]:[{idMeal:'1',strMeal:'Apple Pie'}];
  else if(p.endsWith('lookup.php')) meals=[{...b,idMeal:'99'}];
  else if(p.endsWith('list.php')) meals=u.searchParams.has('c')?[{strCategory:'Dessert'}]:[{strIngredient:'Apple'}];
  return {ok:true,json:async()=>({meals})};
 };
 try {
  const data=await discover({query:'pie',category:'Dessert',ingredient:'Green Apple'});
  assert.deepEqual(data,[a]);
  assert.ok(calls.some(u=>u.searchParams.get('i')==='Green_Apple'));
  const opts=await getOptions();assert.deepEqual(opts,{categories:['Dessert'],ingredients:['Apple']});
  const meal=await getMeal('99');assert.equal(meal.strCategory,'Chicken');
  const before=calls.length;await getMeal('99');assert.equal(calls.length,before);
  assert.equal((await enrichPage([{idMeal:'99',strMeal:'Chicken Pie'}]))[0].strCategory,'Chicken');
 }finally{global.fetch=real}
});
test('API handles HTTP error without fake recipes',async()=>{const real=global.fetch;global.fetch=async()=>({ok:false,status:503});try{await assert.rejects(discover({query:'unique-error-test'}),/503/)}finally{global.fetch=real}});
test('API empty response is a valid no-results state',async()=>{const real=global.fetch;global.fetch=async()=>({ok:true,json:async()=>({meals:null})});try{assert.deepEqual(await discover({query:'unique-empty-test'}),[])}finally{global.fetch=real}});
