const guideInterests = ['Food','Culture','Art','Relaxation'];
const guideActivities = [
 ['Kampot pepper tasting','Compare black, red, and white peppercorns in a guided sensory tasting.',6,'Pepper kitchen','pepper','Food','Culture'],
 ['Khmer coffee break','Sip a slow-brewed coffee and try it with sweet condensed milk.',3,'Riverside café','coffee','Food','Relaxation'],
 ['Riverside postcard drawing','Sketch the riverfront from a sheltered table and take home your own postcard.',4,'Riverside café','Art','Art','Relaxation'],
 ['Khmer phrase practice','Pair up over phrase cards to practice greetings and market conversations.',2,'Riverside café','Culture','Culture'],
 ['Pepper recipe exchange','Explore Khmer seasoning traditions and write a recipe card to keep.',2,'Pepper kitchen','Culture','Culture','Art'],
 ['Aromatic tea flight','Compare the aromas of three warm infusions at a quiet tasting table.',2,'Pepper kitchen','coffee','Relaxation'],
 ['Khmer spice workshop','Blend a fragrant spice mix and taste how the ingredients change a dish.',12,'Pepper kitchen','pepper','Food','Culture'],
 ['Watercolour river study','Layer translucent washes to capture the misty banks of the Kampot River.',9,'Riverside café','Art','Art']
].map(([title,desc,cost,room,art,...tags])=>({title,desc,cost,room,art,tags}));
function chooseActivities(weather,budget,interests){
 let best, high=-Infinity;
 for(let i=0;i<guideActivities.length;i++){
  for(let j=i+1;j<guideActivities.length;j++){
   for(let k=j+1;k<guideActivities.length;k++){
    const picks=[guideActivities[i],guideActivities[j],guideActivities[k]];
    const cost=picks.reduce((s,a)=>s+a.cost,0);
    if(cost>budget)continue;
    const matches=picks.flatMap(a=>a.tags.filter(t=>interests.includes(t)));
    const rooms=new Set(picks.map(a=>a.room)).size;
    const score=new Set(matches).size*12+matches.length*2+(weather==='Heavy rain'&&rooms===1?100:0)+Math.min(cost,budget)*0.05-(i+j+k)*0.13;
    if(score>high){high=score;best=picks}
   }
  }
 }
 return best;
}
