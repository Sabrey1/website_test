<script setup>
import {ref,computed,nextTick} from 'vue'
import {interests,plan,minimumBudget} from './plan'
import Icon from './Icon.vue'
const hours=ref(4),budget=ref(10),custom=ref(''),likes=ref([]),result=ref(false),heading=ref(null)
const amount=computed(()=>budget.value==='Custom'?Number(custom.value):budget.value)
const route=computed(()=>plan(hours.value,amount.value,likes.value))
function toggle(t){likes.value=likes.value.includes(t)?likes.value.filter(x=>x!==t):[...likes.value,t]}
async function screen(value){result.value=value;await nextTick();heading.value.focus();window.scrollTo(0,0)}
const icons=['food','market','temple','leaf','camera']
</script>
<template>
<header><div class="bar"><div class="brand"><Icon name="temple"/> Siem Reap <i>in 4 Hours</i></div><span class="country"><Icon name="pin"/> Cambodia</span></div></header>
<main>
<section>
<div class="eyebrow"><b></b>{{result?'Your walking route':'Plan my visit'}}</div>
<h1 ref="heading" tabindex="-1">{{result?'My itinerary':'How much time do you have in Siem Reap?'}}</h1>
<p class="origin"><Icon name="pin"/>Starting near the Old Market</p>
<form v-if="!result" @submit.prevent="screen(true)">
<fieldset><legend><Icon name="clock"/>Time available</legend><div class="row"><button v-for="h in [1,2,3,4]" type="button" :aria-pressed="hours===h" @click="hours=h">{{h}} {{h===1?'hour':'hours'}}</button></div></fieldset>
<fieldset><legend><Icon name="wallet"/>Budget per person</legend><div class="row"><button v-for="b in [5,10,20,'Custom']" type="button" :aria-pressed="budget===b" @click="budget=b">{{b==='Custom'?b:'$'+b}}</button></div><label v-if="budget==='Custom'">Custom budget (USD)<input v-model="custom" type="number" min="0" step=".01" required></label></fieldset>
<fieldset><legend><Icon name="compass"/>Interests <small>Select any</small></legend><div class="chips"><button v-for="(t,i) in interests" type="button" :aria-pressed="likes.includes(t)" @click="toggle(t)"><Icon :name="icons[i]"/>{{t}}</button></div></fieldset>
<button class="primary"><Icon name="route"/>Build my itinerary</button></form>
<template v-else><div class="stats"><div v-for="(v,k) in {'Outing time':route.time+' min','Est. per person':'$'+route.cost,'Time left':(hours*60-route.time)+' min'}"><strong>{{v}}</strong>{{k}}</div></div>
<template v-if="route.items.length"><p v-if="route.items.length===1">Enjoy a relaxed one-stop visit.</p><div class="timeline"><article><small>Start</small><h3>Old Market starting point</h3></article><article v-for="s in route.items"><small>{{s.walk}} min walk · After {{s.arrival}} min</small><h3>{{s.name}}</h3><p>{{s.reason}}</p><strong>{{s.duration}} min visit · {{s.price?'$'+s.price:'Free'}}</strong></article><article><small>{{route.back}} min return walk · After {{route.time}} min</small><h3>Back at the Old Market</h3></article></div><p>Walking times and costs are estimates.</p></template>
<p v-else>A visit matching your interests fits if you raise your budget by ${{(minimumBudget(likes)-amount).toFixed(2)}} per person.</p><button class="primary" @click="screen(false)">Edit my plan</button></template>
</section>
<aside><figure><img src="/siem-reap.jpg" alt="Temple landscape in Siem Reap, Cambodia"><figcaption><div class="photoTag">CAMBODIA</div><div class="photoTitle">Siem Reap</div><div class="coord">13.36° N &nbsp; / &nbsp; 103.86° E</div></figcaption></figure><div class="photoFoot"><span>SIEM REAP PROVINCE</span><span>KINGDOM OF CAMBODIA</span></div></aside>
</main></template>
