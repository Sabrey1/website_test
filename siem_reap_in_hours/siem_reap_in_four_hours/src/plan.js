export const interests = ['Local food','Markets','Culture','Nature','Photography']
const stops = [
 ['Old Market',40,3,2,{'Local food':'Try a Khmer snack among the food stalls.',Markets:'Browse the produce and spice stalls.'}],
 ['Wat Preah Prom Rath',35,0,7,{Culture:'Explore the temple courtyard and its painted details.',Photography:'Frame the colorful architecture from the courtyard.'}],
 ['Siem Reap River',30,0,4,{Nature:'Take a shaded break beside the water.',Photography:'Capture reflections along the riverbank.'}],
 ['Kandal Village',40,2,11,{Markets:'Browse small craft shops along the lane.',Culture:'Discover locally made ceramics and textiles.',Photography:'Look for colorful shopfronts along the lane.'}],
 ['Made in Cambodia Market',35,3,6,{'Local food':'Pause for a local bite among the artisan stalls.',Markets:'Meet local makers and browse handmade goods.'}]
]
const walks=[[0,7,4,11,6],[7,0,4,6,7],[4,4,0,8,5],[11,6,8,0,12],[6,7,5,12,0]]
export function plan(hours,budget,likes){
 let best={items:[],time:0,cost:0,back:0,score:0}
 function visit(items,time,cost,score){
  for(const [i,[name,duration,price,fromStart,reasons]] of stops.entries()){
   if(items.some(s=>s.i===i))continue
   const matches=likes.filter(tag=>reasons[tag])
   if(likes.length&&!matches.length)continue
   const walk=items.length?walks[items.at(-1).i][i]:fromStart
   const arrival=time+walk,end=arrival+duration,total=end+fromStart
   if(total>hours*60||cost+price>budget)continue
   const next=[...items,{i,name,duration,price,walk,arrival,reason:reasons[matches[0]]||Object.values(reasons)[0]}]
   const value=score+1+matches.length
   if(value>best.score||(value===best.score&&total<best.time))best={items:next,time:total,cost:cost+price,back:fromStart,score:value}
   visit(next,end,cost+price,value)
  }
 }
 visit([],0,0,0)
 return best
}
export function minimumBudget(likes){return Math.min(...stops.filter(s=>!likes.length||likes.some(t=>s[4][t])).map(s=>s[2]))}
