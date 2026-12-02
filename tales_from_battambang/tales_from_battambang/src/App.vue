<script setup>
import { computed, ref, watch } from 'vue'
import { stops } from './data/stops.js'

const languages = [
  { code: 'en', label: 'English' },
  { code: 'km', label: 'ខ្មែរ' },
  { code: 'fr', label: 'Français' },
]
const labels = {
  en: {
    brand: 'Tales from Battambang',
    pageTitle: 'Tales from Battambang — Every stop has a story',
    languageNav: 'Choose language',
    location: 'BATTAMBANG, CAMBODIA',
    duration: '60 MIN',
    mapHeading: 'RIVERSIDE WALK',
    oldTown: 'OLD TOWN',
    southBank: 'SOUTH BANK',
    footer: 'MADE FOR THE CURIOUS · BATTAMBANG, CAMBODIA',
    stopsLabel: 'Walking route stops',
    eyebrow: 'A little time, a closer look',
    headline: 'Every stop has a story.',
    intro: 'Take the slower way through a city that rewards a closer look.',
    start: 'Start walking',
    route: 'The 60-minute walk',
    routeIntro: 'Four stops. One easy route. Follow what catches your eye.',
    map: 'Route map',
    expandMap: 'Open route map',
    collapseMap: 'Close route map',
    read: 'Read story',
    stop: 'STOP',
    demo: 'Demo story',
    minute: '1 MIN READ',
    lookFor: 'Look for',
    back: 'Back to route',
    next: 'Next stop',
    of: 'of',
    illustrative: 'Illustrative photography',
    notes: 'Stories are sample narratives based on prepared local notes.',
    mapHint: 'Select a marker to open its story.',
  },
  km: {
    brand: 'រឿងរ៉ាវពីបាត់ដំបង',
    pageTitle: 'រឿងរ៉ាវពីបាត់ដំបង — គ្រប់កន្លែងសុទ្ធតែមានរឿងរ៉ាវ',
    languageNav: 'ជ្រើសរើសភាសា',
    location: 'បាត់ដំបង ប្រទេសកម្ពុជា',
    duration: '៦០ នាទី',
    mapHeading: 'ដំណើរដើរតាមមាត់ទន្លេ',
    oldTown: 'ក្រុងចាស់',
    southBank: 'មាត់ទន្លេខាងត្បូង',
    footer: 'បង្កើតសម្រាប់អ្នកចូលចិត្តស្វែងយល់ · បាត់ដំបង ប្រទេសកម្ពុជា',
    stopsLabel: 'ចំណតនៃផ្លូវដើរ',
    eyebrow: 'ចំណាយពេលបន្តិច ដើម្បីមើលឱ្យជិត',
    headline: 'គ្រប់កន្លែងសុទ្ធតែមានរឿងរ៉ាវ។',
    intro: 'ដើរយឺតៗក្នុងទីក្រុងមួយ ដែលមានអ្វីជាច្រើនឱ្យស្វែងយល់។',
    start: 'ចាប់ផ្តើមដើរ',
    route: 'ដំណើរដើរ ៦០ នាទី',
    routeIntro: '៤ កន្លែង។ ផ្លូវដើរមួយដែលងាយស្រួល។ តាមអ្វីដែលទាក់ទាញចំណាប់អារម្មណ៍អ្នក។',
    map: 'ផែនទីផ្លូវដើរ',
    expandMap: 'បើកផែនទីផ្លូវដើរ',
    collapseMap: 'បិទផែនទីផ្លូវដើរ',
    read: 'អានរឿងរ៉ាវ',
    stop: 'ចំណត',
    demo: 'រឿងរ៉ាវសាកល្បង',
    minute: 'អាន ១ នាទី',
    lookFor: 'សូមសង្កេតមើល',
    back: 'ត្រឡប់ទៅផ្លូវដើរ',
    next: 'ចំណតបន្ទាប់',
    of: 'នៃ',
    illustrative: 'រូបថតសម្រាប់បង្ហាញ',
    notes: 'រឿងរ៉ាវគំរូនេះ ផ្អែកលើកំណត់ចំណាំមូលដ្ឋានដែលបានរៀបចំ។',
    mapHint: 'ជ្រើសរើសសញ្ញាសម្គាល់ ដើម្បីបើករឿងរ៉ាវ។',
  },
  fr: {
    brand: 'Histoires de Battambang',
    pageTitle: 'Histoires de Battambang — Chaque arrêt a son histoire',
    languageNav: 'Choisir la langue',
    location: 'BATTAMBANG, CAMBODGE',
    duration: '60 MIN',
    mapHeading: 'BALADE AU BORD DE LA RIVIÈRE',
    oldTown: 'VIEILLE VILLE',
    southBank: 'RIVE SUD',
    footer: 'POUR LES CURIEUX · BATTAMBANG, CAMBODGE',
    stopsLabel: 'Étapes de la balade',
    eyebrow: 'Un peu de temps, un regard plus attentif',
    headline: 'Chaque arrêt a son histoire.',
    intro: 'Prenez le temps de découvrir une ville qui récompense les regards curieux.',
    start: 'Commencer la balade',
    route: 'La balade de 60 minutes',
    routeIntro: 'Quatre étapes. Un itinéraire facile. Suivez ce qui attire votre regard.',
    map: 'Itinéraire',
    expandMap: 'Afficher l’itinéraire',
    collapseMap: 'Masquer l’itinéraire',
    read: 'Lire l’histoire',
    stop: 'ÉTAPE',
    demo: 'Histoire de démonstration',
    minute: '1 MIN DE LECTURE',
    lookFor: 'À observer',
    back: 'Retour à la balade',
    next: 'Étape suivante',
    of: 'sur',
    illustrative: 'Photographies d’illustration',
    notes: 'Ces récits de démonstration s’appuient sur des notes locales préparées.',
    mapHint: 'Choisissez un repère pour lire son histoire.',
  },
}

function readSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem('battambang-walk') || '{}')
    return {
      language: languages.some(({ code }) => code === saved.language) ? saved.language : 'en',
      stopId: stops.some(({ id }) => id === saved.stopId) ? saved.stopId : stops[0].id,
    }
  } catch (error) {
    console.warn('Could not restore the saved walk preference.', error)
    return { language: 'en', stopId: stops[0].id }
  }
}

const savedState = readSavedState()
const language = ref(savedState.language)
const selectedStopId = ref(savedState.stopId)
const isReading = ref(false)
const mapOpen = ref(window.matchMedia('(min-width: 761px)').matches)
const selectedStop = computed(() => stops.find(({ id }) => id === selectedStopId.value) || stops[0])
const copy = computed(() => labels[language.value])
const story = computed(() => selectedStop.value.stories[language.value])

watch([language, selectedStopId], ([nextLanguage, nextStopId]) => {
  try {
    localStorage.setItem('battambang-walk', JSON.stringify({ language: nextLanguage, stopId: nextStopId }))
  } catch (error) {
    console.warn('Could not save the walk preference.', error)
  }
}, { immediate: true })
watch(language, (value) => {
  document.documentElement.lang = value
  document.title = labels[value].pageTitle
}, { immediate: true })

function goToRoute() {
  isReading.value = false
  document.querySelector('#route')?.scrollIntoView({ behavior: 'smooth' })
}

function openStory(stop) {
  selectedStopId.value = stop.id
  isReading.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function nextStop() {
  const index = stops.findIndex(({ id }) => id === selectedStopId.value)
  selectedStopId.value = stops[(index + 1) % stops.length].id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="wordmark" href="#" @click.prevent="goToRoute" :aria-label="copy.brand">
        <span class="wordmark-icon" aria-hidden="true">B</span>
        <span>{{ copy.brand }}</span>
      </a>
      <nav class="language-switch" :aria-label="copy.languageNav">
        <button
          v-for="item in languages"
          :key="item.code"
          type="button"
          :class="{ active: language === item.code }"
          :aria-pressed="language === item.code"
          @click="language = item.code"
        >{{ item.label }}</button>
      </nav>
    </header>

    <main>
      <section v-if="!isReading" class="landing">
        <div class="hero-photo" role="img" aria-label="Illustrative sunlit street in a Southeast Asian city"></div>
        <div class="hero-shade"></div>
        <div class="hero-copy">
          <p class="eyebrow">{{ copy.eyebrow }}</p>
          <h1>{{ copy.headline }}</h1>
          <p class="hero-intro">{{ copy.intro }}</p>
          <button class="button button-light" type="button" @click="goToRoute">
            {{ copy.start }} <span aria-hidden="true">↘</span>
          </button>
          <span class="hero-credit">{{ copy.illustrative }}</span>
        </div>
        <div class="hero-note" aria-hidden="true"><span>01 — 04</span><span>◦</span><span>{{ copy.location }}</span></div>
      </section>

      <section v-else class="story-view" aria-live="polite">
        <div class="story-image-wrap">
          <img :src="selectedStop.image" :alt="`${selectedStop.name[language]} — ${copy.illustrative}`" class="story-image">
          <span class="image-caption">{{ copy.illustrative }}</span>
        </div>
        <article class="story-content">
          <button type="button" class="text-button back-button" @click="goToRoute">
            <span aria-hidden="true">←</span> {{ copy.back }}
          </button>
          <div class="story-heading">
            <p class="eyebrow dark-eyebrow">{{ copy.stop }} {{ String(selectedStop.order).padStart(2, '0') }} <span class="eyebrow-divider">/</span> {{ copy.minute }}</p>
            <h1>{{ selectedStop.name[language] }}</h1>
          </div>
          <p class="story-text">{{ story.text }}</p>
          <div class="look-for">
            <span class="look-icon" aria-hidden="true">◎</span>
            <div><p class="look-label">{{ copy.lookFor }}</p><p>{{ story.lookFor }}</p></div>
          </div>
          <div class="story-footer">
            <span class="demo-label"><span class="demo-dot"></span>{{ copy.demo }}</span>
            <button type="button" class="button button-dark" @click="nextStop">
              {{ copy.next }} <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      </section>

      <section id="route" class="route-section">
        <div class="route-heading">
          <div>
            <p class="eyebrow dark-eyebrow">01 — 04 <span class="eyebrow-divider">/</span> {{ copy.location }}</p>
            <h2>{{ copy.route }}</h2>
            <p class="section-intro">{{ copy.routeIntro }}</p>
          </div>
          <span class="walk-time"><span aria-hidden="true">◷</span> {{ copy.duration }}</span>
        </div>

        <div class="route-layout">
          <div class="stop-list" :aria-label="copy.stopsLabel">
            <article
              v-for="stop in stops"
              :key="stop.id"
              class="stop-card"
              :class="{ selected: selectedStopId === stop.id }"
            >
              <button
                type="button"
                class="stop-select"
                :aria-label="`${copy.stop} ${stop.order}: ${stop.name[language]}`"
                :aria-pressed="selectedStopId === stop.id"
                @click="selectedStopId = stop.id"
              >
                <span class="stop-number">{{ String(stop.order).padStart(2, '0') }}</span>
                <img :src="stop.image" :alt="`${stop.name[language]} — ${copy.illustrative}`" class="stop-photo" loading="lazy">
                <span class="stop-copy">
                  <span class="stop-title">{{ stop.name[language] }}</span>
                  <span class="stop-description">{{ stop.description[language] }}</span>
                </span>
                <span class="stop-arrow" aria-hidden="true">↗</span>
              </button>
              <button type="button" class="card-read" @click="openStory(stop)">{{ copy.read }} <span aria-hidden="true">→</span></button>
            </article>
          </div>

          <details class="map-panel" :open="mapOpen" @toggle="mapOpen = $event.target.open">
            <summary>
              <span>{{ copy.map }}</span>
              <span class="map-toggle">{{ mapOpen ? copy.collapseMap : copy.expandMap }} <span aria-hidden="true">{{ mapOpen ? '⌃' : '⌄' }}</span></span>
            </summary>
            <div class="map-canvas">
              <div class="map-topline"><span>{{ copy.mapHeading }}</span><span>N ↑</span></div>
              <svg class="route-line" viewBox="0 0 500 390" role="img" :aria-label="copy.map">
                <path class="map-river" d="M398 -10 C360 72 430 120 382 190 C340 252 411 313 368 410" />
                <path class="map-road" d="M75 26 C175 60 286 37 310 115 C339 195 181 190 185 260 C189 320 301 325 338 375" />
                <path class="map-walk" d="M86 63 C172 87 266 65 287 123 C309 180 167 198 180 260 C192 313 277 317 323 350" />
                <path class="map-block" d="M24 128h100v70H24zM30 225h94v60H30zM214 21h90v50h-90zM226 295h75v60h-75zM75 315h70v48H75z" />
                <text x="390" y="214" class="river-label">SANGKER</text>
                <text x="42" y="102" class="map-label">{{ copy.oldTown }}</text>
                <text x="79" y="300" class="map-label">{{ copy.southBank }}</text>
              </svg>
              <button
                v-for="stop in stops"
                :key="stop.id"
                type="button"
                class="map-marker"
                :class="[`marker-${stop.id}`, { active: selectedStopId === stop.id }]"
                :aria-label="`${copy.stop} ${stop.order}: ${stop.name[language]}`"
                :aria-pressed="selectedStopId === stop.id"
                @click="openStory(stop)"
              >
                <span>{{ stop.order }}</span><span class="marker-name">{{ stop.name[language] }}</span>
              </button>
              <p class="map-hint">{{ copy.mapHint }}</p>
            </div>
          </details>
        </div>
        <p class="route-note"><span class="note-mark">✳</span> {{ copy.notes }} <span>{{ copy.illustrative }}.</span></p>
      </section>
    </main>

    <footer class="site-footer">
      <a class="wordmark footer-mark" href="#" @click.prevent="goToRoute"><span class="wordmark-icon" aria-hidden="true">B</span>{{ copy.brand }}</a>
      <span>{{ copy.footer }}</span>
    </footer>
  </div>
</template>
