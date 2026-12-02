<script setup>
import {ref,computed,onMounted,onUnmounted,nextTick} from 'vue'
import Icon from './components/Icon.vue'
import {phrases,categories,matchPhrase} from './data.js'
const nav=[['/','Coach','coach'],['/phrases','Phrasebook','book'],['/saved','Saved','saved'],['/practice','Practice','practice']]
const route=ref(location.pathname.replace(/\/$/,'')||'/'), selected=ref(history.state?.phrase||null)
const current=computed(()=>phrases.find(p=>p.id===selected.value))
const query=ref(''),filter=ref(''),cat=ref('All'),matches=ref(null),dialog=ref(),notice=ref(''),voices=ref([]), audioStatus=ref('')
let savedIds=[]
try {savedIds=JSON.parse(localStorage.getItem('khmer-saved'))}catch{}
const saved=ref(Array.isArray(savedIds)?savedIds:[])
const favorites=computed(()=>saved.value.map(id=>phrases.find(p=>p.id===id)).filter(Boolean))
const filtered=computed(()=>phrases.filter(p=>(cat.value==='All'||cat.value===p.category)&&[p.en,p.km].some(s=>s.toLowerCase().includes(filter.value.trim().toLowerCase()))))
const greeting=phrases.find(p=>/^hello[!.]?$/i.test(p.en))||phrases[2]
const card=ref([]),step=ref(0),missed=ref([]),reveal=ref(false),quiz=computed(()=>card.value[step.value])
function practice(list=[...new Set([...favorites.value,...phrases])].slice(0,5)){card.value=list;step.value=0;missed.value=[];reveal.value=false}
function answer(ok){stopAudio();if(!ok)missed.value.push(quiz.value);step.value++;reveal.value=false}
function sync(){stopAudio();const prev=route.value;route.value=location.pathname.replace(/\/$/,'')||'/';selected.value=history.state?.phrase||null;notice.value='';if(route.value==='/practice'&&(prev!==route.value||!card.value.length))practice();window.scrollTo(0,0)}
function back(){history.back()}
function go(url){history.pushState({},'',url);sync()}
function open(p){history.pushState({phrase:p.id},'',route.value);sync()}
function browse(c='All'){cat.value=c;filter.value='';go('/phrases')}
function search(){if(!query.value.trim())return;const res=matchPhrase(query.value);matches.value=res.nearby;if(res.exact)open(res.exact)}
function toggle(p){saved.value=saved.value.includes(p.id)?saved.value.filter(i=>i!==p.id):[...saved.value,p.id];try{localStorage.setItem('khmer-saved',JSON.stringify(saved.value))}catch{notice.value='Saving is unavailable in this browser.'}}
async function copy(){try{if(navigator.clipboard)await navigator.clipboard.writeText(current.value.km);else{const t=document.createElement('textarea');t.value=current.value.km;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error()}notice.value='Khmer text copied.'}catch{notice.value='Select the Khmer text to copy it manually.'}}
const voice=computed(()=>voices.value.find(v=>/^km(?:[-_]|$)/i.test(v.lang)))
function loadVoices(){voices.value=window.speechSynthesis?.getVoices()||[]}
let player
function stopAudio() {
  player?.pause()
  player = undefined
  window.speechSynthesis?.cancel()
  audioStatus.value = ''
}
function listenEnglish(phrase) {
  stopAudio()
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    audioStatus.value = 'English audio is unavailable on this device.'
    return
  }
  const utterance = new SpeechSynthesisUtterance(phrase.en)
  utterance.lang = 'en-US'
  const englishVoice = voices.value.find(v => /^en(?:[-_]|$)/i.test(v.lang))
  if (englishVoice) utterance.voice = englishVoice
  utterance.onerror = (event) => {
    if (!['interrupted', 'canceled'].includes(event.error)) {
      audioStatus.value = 'English audio is unavailable on this device.'
    }
  }
  window.speechSynthesis.speak(utterance)
}
async function listen(phrase) {
  stopAudio()
  const clip = new Audio('/audio/' + phrase.id + '.mp3')
  player = clip
  try {
    await clip.play()
  } catch {
    if (player !== clip) return
    if (!voice.value) {
      audioStatus.value = 'Khmer audio is unavailable on this device.'
      return
    }
    const utterance = new SpeechSynthesisUtterance(phrase.km)
    utterance.voice = voice.value
    utterance.lang = voice.value.lang
    utterance.onerror = (event) => {
      if (!['interrupted', 'canceled'].includes(event.error)) {
        audioStatus.value = 'Khmer audio is unavailable on this device.'
      }
    }
    window.speechSynthesis.speak(utterance)
  }
}
function symbol(c){return ({Greetings:'greetings',Transport:'transport',Food:'food',Shopping:'shopping',Hotels:'hotels'})[c]||'help'}
onMounted(()=>{sync();loadVoices();window.addEventListener('popstate',sync);window.speechSynthesis?.addEventListener('voiceschanged',loadVoices)})
onUnmounted(()=>{window.removeEventListener('popstate',sync);window.speechSynthesis?.removeEventListener('voiceschanged',loadVoices)})
</script>
<template>
<header><div class="head"><a href="/" class="brand" @click.prevent="go('/')"><span class="logo"><Icon name="temple" :size="29"/></span>Khmer <em>Coach</em></a><nav aria-label="Main navigation"><a v-for="[url,label,icon] in nav" :href="url" :class="{active:route===url}" @click.prevent="go(url)"><Icon :name="icon"/>{{label}}</a></nav><span class="country"><Icon name="pin" :size="16"/> Cambodia</span></div></header>
<main>
<template v-if="current"><button class="back" @click="back">‹ Back to {{nav.find(n=>n[0]===route)?.[1]}}</button>
<article class="result panel"><span class="eyebrow"><Icon :name="symbol(current.category)"/>{{current.category}}</span><h1>{{current.en}}</h1><p class="khmer big" lang="km">{{current.km}}</p><p class="label">Pronunciation</p><p class="say">{{current.say}}</p><p v-if="current.tip" class="tip">{{current.tip}}</p><div class="actions"><button class="primary" @click="dialog.showModal()"><Icon name="expand"/>Show to someone</button><button @click="toggle(current)"><Icon name="saved"/>{{saved.includes(current.id)?'Unsave':'Save phrase'}}</button><button @click="copy"><Icon name="copy"/>Copy Khmer</button><button @click="listen(current)"><Icon name="speaker"/>Listen in Khmer</button><button @click="listenEnglish(current)"><Icon name="speaker"/>Listen in English</button></div><p role="status">{{audioStatus || notice}}</p></article>
<dialog ref="dialog"><button autofocus @click="dialog.close()"><Icon name="close"/>Close</button><div class="khmer" lang="km">{{current.km}}</div></dialog></template>
<template v-else-if="route==='/'">
<section class="banner"><div><span class="eyebrow"><span class="dot"></span> PHRASE COACH</span><h1>What would you<br>like to say?</h1><p>Everyday Khmer for your travels in Cambodia.</p></div><img src="/landscape.svg" alt="" class="landscape"></section>
<section class="panel finder"><form @submit.prevent="search"><label for="english">Your phrase in English</label><div class="searchrow"><div class="inputwrap"><Icon name="language"/><input id="english" v-model="query" required placeholder="Type what you’d like to say…" @input="matches=null"></div><button class="primary"><Icon name="search" :size="18"/>Find phrase</button></div></form><div class="suggest"><span>Try a phrase</span><button v-for="p in phrases.slice(0,3)" @click="open(p)">{{p.en}}</button></div><div v-if="matches!==null" class="feedback" aria-live="polite"><strong>{{matches.length?'Did you mean one of these?':'We don’t have that phrase yet'}}</strong><div class="actions"><button v-for="p in matches" @click="open(p)">{{p.en}}</button><button v-if="!matches.length" @click="browse('Transport')">Browse transport phrases</button></div></div></section>
<div class="lower"><section class="daily"><div class="sectiontop"><span class="eyebrow"><Icon name="sun"/> FEATURED PHRASE</span><button class="bookmark" :aria-label="saved.includes(greeting.id)?'Unsave featured phrase':'Save featured phrase'" :aria-pressed="saved.includes(greeting.id)" @click="toggle(greeting)"><Icon name="saved"/></button></div><button class="feature" @click="open(greeting)"><span lang="km" class="khmer">{{greeting.km}}</span><i>{{greeting.say}}</i><strong>{{greeting.en}}</strong></button><div class="featuredfoot"><Icon :name="symbol(greeting.category)" :size="16"/>{{greeting.category}}</div></section>
<section class="panel categorybox"><div class="sectiontop"><h2>Browse by category</h2><a href="/phrases" @click.prevent="browse()">View all</a></div><div class="catgrid"><button v-for="c in categories" @click="browse(c)"><span :class="['tile',symbol(c)]"><Icon :name="symbol(c)"/></span>{{c}}<Icon class="chev" name="chevron" :size="14"/></button></div></section></div>
</template>
<template v-else-if="route==='/phrases'||route==='/saved'"><span class="eyebrow"><Icon :name="route==='/saved'?'saved':'book'"/> KHMER COACH</span><h1>{{route==='/saved'?'Saved phrases':'Phrasebook'}}</h1><div class="panel list"><template v-if="route==='/phrases'"><label for="filter">Search by English or Khmer</label><input id="filter" v-model="filter" placeholder="Search phrases…"><div class="chips"><button v-for="c in ['All',...categories]" :class="{primary:cat===c}" @click="cat=c">{{c}}</button></div></template><div v-for="p in route==='/phrases'?filtered:favorites" class="entry"><button @click="open(p)"><b>{{p.en}}</b><span lang="km">{{p.km}}</span></button><button v-if="route==='/saved'" @click="toggle(p)">Remove</button><Icon v-else name="chevron" :size="16"/></div><p v-if="route==='/phrases'&&!filtered.length">No phrases match your search.</p><template v-if="route==='/saved'&&!favorites.length"><p>Your saved phrases will appear here.</p><button class="primary" @click="browse()">Browse phrases</button></template></div></template>
<template v-else-if="route==='/practice'"><span class="eyebrow"><Icon name="practice"/> FLASHCARDS</span><h1>Practice</h1><article class="panel result" v-if="quiz"><p class="label">Card {{step+1}} of {{card.length}}</p><progress :value="step+1" :max="card.length"/><h2>{{quiz.en}}</h2><button @click="listenEnglish(quiz)"><Icon name="speaker"/>Listen in English</button><p v-if="audioStatus" role="status">{{audioStatus}}</p><template v-if="reveal"><p class="khmer big" lang="km">{{quiz.km}}</p><p class="say">{{quiz.say}}</p><div class="actions"><button @click="listen(quiz)"><Icon name="speaker"/>Listen in Khmer</button><button class="primary" @click="answer(true)">Got it</button><button @click="answer(false)">Practice again</button></div></template><button v-else class="primary" @click="reveal=true">Reveal Khmer</button></article><article v-else class="panel result"><h2>Session complete</h2><p>Your score: {{card.length-missed.length}} / {{card.length}}</p><div class="actions"><button v-if="missed.length" class="primary" @click="practice([...missed])">Retry missed phrases</button><button @click="practice()">Start new session</button></div></article></template>
<template v-else><h1>Page unavailable</h1><button @click="go('/')">Open coach</button></template>
</main><footer><span><Icon name="temple" :size="17"/> Tourist Khmer Phrase Coach</span><span>English <b>↔</b> Khmer</span></footer></template>

