const drawings={
 'Rainy day':'<path d="M5 15a4 4 0 0 1 .8-7.9 6 6 0 0 1 11.4 1A3.5 3.5 0 0 1 18 15H5ZM8 18l-1 2m6-2-1 2"/>',
 'Heavy rain':'<path d="M5 14a4 4 0 0 1 .8-7.9 6 6 0 0 1 11.4 1A3.5 3.5 0 0 1 18 14H5ZM7 17l-2 4m8-4-2 4m8-4-2 4"/>',
 Food:'<path d="M5 3v6q3 4 6 0V3M8 3v18M18 3q-4 4-3 10h3m0-10v18"/>',
 Culture:'<path d="M2 9l10-6 10 6H2Zm2 11h16M6 11v6m6-6v6m6-6v6"/>',
 Art:'<path d="m5 15 11-11q1-1 2 0l2 2q1 1 0 2L9 19l-6 2 2-6Zm1 0 3 3M14 6l4 4"/>',
 Relaxation:'<path d="M12 21v-7M12 16Q2 16 3 6q9 1 9 10Zm0-3Q12 3 21 3q1 10-9 10Z"/>',
 coffee:'<path d="M4 9h13v5a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V9Zm13 1h2a3 3 0 0 1 0 6h-2M3 22h16M7 6q-2-2 0-4m5 4q-2-2 0-4"/>',
 pepper:'<path d="M9 22q4-7 4-15l4-4M13 8q-8 1-8-5 6 0 8 5Z"/><circle cx="15" cy="10" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="15" cy="15" r="2"/><circle cx="9" cy="17" r="2"/><circle cx="13" cy="20" r="2"/>',
 plan:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2V5Zm6-2v15m8-12v15"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
Vue.createApp({
 data(){return {weather:'Rainy day',weatherOptions:['Rainy day','Heavy rain'],budget:20,allInterests:guideInterests,interests:['Food','Culture'],plan:[],times:['9:00 AM','10:20 AM','11:40 AM'],durations:[70,70,80],announcement:'',revision:0}},
 computed:{total(){return this.plan.reduce((sum,a)=>sum+a.cost,0)}},
 created(){this.build()},
 methods:{icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+drawings[key]+'</svg>'},build(){this.plan=chooseActivities(this.weather,this.budget,this.interests);this.announcement='Itinerary '+(++this.revision)+' built. Estimated total $'+this.total+'.'}}
}).mount('#app');
