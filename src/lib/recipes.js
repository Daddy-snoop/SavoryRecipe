export function intersection(groups) {
  if (!groups.length) return [];
  const sets = groups.slice(1).map(group => new Set(group.map(m => m.idMeal)));
  const unique = new Map();
  for (const meal of groups[0]) {
    if (sets.every(set => set.has(meal.idMeal))) unique.set(meal.idMeal, meal);
  }
  return [...unique.values()].sort((a,b) => a.strMeal.localeCompare(b.strMeal));
}
export function ingredients(meal) {
  return Array.from({length:20}, (_, i) => ({
    name: String(meal?.['strIngredient'+(i+1)] || '').trim(),
    measure: String(meal?.['strMeasure'+(i+1)] || '').trim()
  })).filter(item => item.name);
}
export function safeLink(value) {
  try {const url = new URL(value); return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;} catch {return null;}
}
export function summary(meal) {
  return {idMeal:meal.idMeal,strMeal:meal.strMeal,strMealThumb:meal.strMealThumb,strCategory:meal.strCategory||'',strArea:meal.strArea||''};
}
export function normalizeFavorites(raw) {
  if (!Array.isArray(raw)) return [];
  return [...new Map(raw.filter(m => m && typeof m.idMeal==='string' && typeof m.strMeal==='string').map(m => [m.idMeal,summary(m)])).values()];
}
export function toggleFavorite(list, meal) {
  return list.some(m=>m.idMeal===meal.idMeal) ? list.filter(m=>m.idMeal!==meal.idMeal) : [...list,summary(meal)];
}
