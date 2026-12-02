<script setup>
import {ref,computed,nextTick} from 'vue'
import Icon from './Icon.vue'
const suggestions=[
 ['Main entrance','Please pick me up at the main entrance.','សូមមកយកខ្ញុំនៅច្រកចូលធំ។'],
 ['Hotel lobby','Please pick me up at the hotel lobby.','សូមមកយកខ្ញុំនៅកន្លែងទទួលភ្ញៀវរបស់សណ្ឋាគារ។'],
 ['Near the ticket counter','Please pick me up near the ticket counter.','សូមមកយកខ្ញុំនៅក្បែរកន្លែងលក់សំបុត្រ។']]
const location=ref(''),instruction=ref(''),link=ref(''),errors=ref({}),busy=ref(false),saved=ref(null),preview=ref(),modal=ref(),loc=ref(),copied=ref(''),sample=ref(true)
const example={place:'Angkor National Museum',en:suggestions[0][1],kh:suggestions[0][2],url:''}
const card=computed(()=>saved.value||(sample.value?example:null))
const mapUrl=computed(()=>card.value?.url||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(card.value?.place||''))
const mapLabel=computed(()=>card.value?.url?'Open map':'Search on Maps')
function changed(){sample.value=false;errors.value={}}
async function generate(){
 const place=location.value.trim(), en=instruction.value.trim(),url=link.value.trim(),e={}
 if(!place)e.place='Enter a pickup location.'
 if(!en)e.en='Enter a pickup instruction.'
 if(url){try{const u=new URL(url);if(!['https:','http:'].includes(u.protocol)||!(/^(maps\.app\.goo\.gl|goo\.gl|(?:maps\.|www\.)?google\.[a-z]{2,3}(?:\.[a-z]{2})?)$/i.test(u.hostname)))throw Error()}catch{e.url='Enter a valid Google Maps link.'}}
 errors.value=e
 if(Object.keys(e).length){await nextTick();document.querySelector('[aria-invalid="true"]')?.focus();return}
 busy.value=true;await new Promise(r=>setTimeout(r,400))
 saved.value={place,en,url,kh:suggestions.find(s=>s[1].toLowerCase()===en.toLowerCase())?.[2]};sample.value=false;copied.value='';busy.value=false
 await nextTick();if(matchMedia('(max-width:760px)').matches)preview.value.scrollIntoView({behavior:'smooth'})
}
function edit(){if(sample.value){location.value=example.place;instruction.value=example.en}loc.value.focus();loc.value.scrollIntoView({block:'center',behavior:'smooth'})}
async function copy(){let c=card.value;try{await navigator.clipboard.writeText([c.place,c.kh||'Khmer translation unavailable.',c.en,mapUrl.value].join('\n'));copied.value='Copied!'}catch{copied.value='Copy unavailable'} setTimeout(()=>copied.value='',2500)}
</script>
<template>
<header><div class="bar"><div class="brand"><span class="logo"><img src="/tuk.svg" alt=""></span>Tuk-Tuk Pickup Card</div><span class="country"><Icon name="globe"/> Cambodia</span></div></header>
<main><section class="hero"><h1>Show your driver where <br>to pick you up<span>.</span></h1><p>Create a pickup card in English and Khmer.</p></section>
<div class="columns"><form novalidate @submit.prevent="generate"><h2><span class="tile"><Icon name="edit"/></span>Pickup details</h2>
<label for="place">Pickup location <b>*</b></label><div class="field"><Icon name="pin"/><input id="place" ref="loc" required v-model="location" @input="changed" :aria-invalid="!!errors.place" placeholder="e.g. Angkor National Museum, Siem Reap"></div><small v-if="errors.place">{{errors.place}}</small>
<label for="instruction">Pickup instruction <b>*</b></label><textarea id="instruction" required v-model="instruction" @input="changed" :aria-invalid="!!errors.en" placeholder="e.g. Please pick me up at the main entrance."></textarea><small v-if="errors.en">{{errors.en}}</small>
<div class="chips"><button type="button" v-for="s in suggestions" :key="s[0]" :class="{selected:instruction===s[1]}" @click="instruction=s[1];changed()">{{s[0]}}</button></div>
<label for="url">Google Maps link <em>Optional</em></label><div class="field"><Icon name="link"/><input id="url" v-model="link" @input="changed" type="url" :aria-invalid="!!errors.url" placeholder="Paste a Google Maps link"></div><small v-if="errors.url">{{errors.url}}</small><p class="help">Leave this blank to search Maps using your location name.</p>
<button class="primary submit" :disabled="busy"><Icon name="card"/>{{busy?'Generating…':'Generate pickup card'}}</button></form>
<section class="preview" ref="preview"><div class="previewhead"><h2><Icon name="eye"/>Card preview</h2><span class="sample" v-if="sample">Example card</span></div>
<article><div class="art"><img src="/banner.svg" alt="Illustrated tuk-tuk near Angkor Wat"></div><div class="cardbody" v-if="card"><div class="eyebrow"><Icon name="pin"/> Pickup location</div><h3>{{card.place}}</h3><hr><div class="eyebrow">Khmer <span>·</span> ភាសាខ្មែរ</div><p v-if="card.kh" class="kh" lang="km">{{card.kh}}</p><p v-else>Khmer translation unavailable for this instruction.</p><div class="eyebrow">English</div><p class="english">{{card.en}}</p></div><div v-else class="empty"><Icon name="card"/><h3>Your pickup card</h3><p>Enter your details and generate a card to preview it here.</p></div></article>
<div v-if="card" class="actions"><button class="primary" @click="modal.showModal()"><Icon name="expand"/>Show driver</button><a :href="mapUrl" target="_blank" rel="noopener"><Icon name="map"/>{{mapLabel}}</a><button @click="copy"><Icon name="copy"/><span aria-live="polite">{{copied||'Copy card text'}}</span></button></div><button v-if="card" class="edit" @click="edit"><Icon name="edit"/>Edit details</button></section></div></main>
<dialog ref="modal"><template v-if="card"><button autofocus class="close" @click="modal.close()"><Icon name="close"/>Close</button><div class="driver"><div class="eyebrow"><Icon name="pin"/>Pickup location</div><h3>{{card.place}}</h3><hr><div class="eyebrow">Khmer · ភាសាខ្មែរ</div><p class="kh" v-if="card.kh" lang="km">{{card.kh}}</p><p v-else>Khmer translation unavailable for this instruction.</p><div class="eyebrow">English</div><p>{{card.en}}</p><a class="primary" :href="mapUrl" target="_blank" rel="noopener"><Icon name="map"/>{{mapLabel}}</a></div></template></dialog>
</template>

