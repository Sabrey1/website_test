<script setup>
import { computed, ref } from 'vue'

const interests = ['Cooking', 'Cycling', 'Farming', 'Handicrafts', 'Nature']
const selectedInterests = ref([])
const submittedInterests = ref([])
const screen = ref('home')
const activeStay = ref(null)
const messageOpen = ref(false)
const travelDate = ref('')
const guestCount = ref(2)
const draft = ref('')
const draftEdited = ref(false)
const copied = ref(false)
const copyError = ref('')
const showSelectionError = ref(false)

const stays = [
  {
    id: 'kampot',
    name: 'Kampot Farm Stay',
    location: 'Kampot Province · Southern Cambodia',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85',
    alt: 'A quiet countryside homestead beside a green garden',
    activities: ['Farming', 'Cooking', 'Nature'],
    description:
      'Wake up to the sound of the garden at this family-run pepper farm. Spend slow afternoons learning how the farm grows, then share a home-cooked Khmer meal around the table.',
    about: ['Walk through the pepper garden', 'Cook a Khmer family recipe', 'Explore the countryside'],
  },
  {
    id: 'battambang',
    name: 'Battambang Cycling Stay',
    location: 'Battambang Province · Northwestern Cambodia',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1100&q=85',
    alt: 'A bicycle ready for a ride through the countryside',
    activities: ['Cycling', 'Nature', 'Handicrafts'],
    description:
      'Settle into village life just outside Battambang. Cycle quiet lanes past rice fields, meet local makers, and return to a welcoming family home.',
    about: ['Cycle through nearby villages', 'Visit local craft makers', 'Take a gentle nature walk'],
  },
  {
    id: 'siem-reap',
    name: 'Siem Reap Village Cooking Stay',
    location: 'Siem Reap Province · Northwestern Cambodia',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85',
    alt: 'A colorful shared meal prepared with fresh ingredients',
    activities: ['Cooking', 'Handicrafts', 'Nature'],
    description:
      'Trade the busy streets for a peaceful village stay. Join your hosts to prepare a seasonal meal, discover handmade traditions, and enjoy the leafy garden.',
    about: ['Shop for ingredients at a local market', 'Prepare a Khmer meal together', 'Learn about village handicrafts'],
  },
]

const rankedStays = computed(() =>
  stays
    .map((stay, index) => ({
      ...stay,
      matchCount: stay.activities.filter((activity) => submittedInterests.value.includes(activity)).length,
      matchedActivities: stay.activities.filter((activity) => submittedInterests.value.includes(activity)),
      originalOrder: index,
    }))
    .filter((stay) => stay.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount || a.originalOrder - b.originalOrder),
)

function toggleInterest(interest) {
  showSelectionError.value = false
  selectedInterests.value = selectedInterests.value.includes(interest)
    ? selectedInterests.value.filter((item) => item !== interest)
    : [...selectedInterests.value, interest]
}

function findMatches() {
  if (!selectedInterests.value.length) {
    showSelectionError.value = true
    return
  }
  submittedInterests.value = [...selectedInterests.value]
  screen.value = 'results'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function editInterests() {
  selectedInterests.value = [...submittedInterests.value]
  screen.value = 'home'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openStay(stay) {
  activeStay.value = stay
  screen.value = 'detail'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function formatList(items) {
  if (items.length < 2) return items[0] || ''
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

function buildDraft() {
  const dateLine = travelDate.value
    ? `I'm hoping to visit around ${travelDate.value}.`
    : 'Could you let me know what dates you might have available?'
  const activities = formatList(activeStay.value?.matchedActivities || [])
  return `Hello! I'm planning a trip to Cambodia and would love to learn more about staying with you. I'm especially interested in ${activities}. ${dateLine} There will be ${guestCount.value} ${guestCount.value === 1 ? 'guest' : 'guests'} in our group. Thank you!`
}

function openMessage() {
  travelDate.value = ''
  guestCount.value = 2
  draftEdited.value = false
  draft.value = buildDraft()
  copied.value = false
  copyError.value = ''
  messageOpen.value = true
}

function refreshDraft() {
  if (!draftEdited.value) draft.value = buildDraft()
}

function updateGuestCount(event) {
  guestCount.value = Math.max(1, Number(event.target.value) || 1)
  refreshDraft()
}

async function copyMessage() {
  try {
    await navigator.clipboard.writeText(draft.value)
    copied.value = true
    copyError.value = ''
    window.setTimeout(() => (copied.value = false), 2200)
  } catch (error) {
    copyError.value = 'Copy wasn’t available here. You can still select and copy your message.'
  }
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="brand" href="#" aria-label="Community Homestay Match home" @click.prevent="screen = 'home'">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M5 15.2 16 6l11 9.2v11.2H5V15.2Z" />
            <path d="M12.1 26.4v-8.1h7.8v8.1M16 6V3.5M16 3.5c2.6.1 4.1 1.1 4.8 2.8-2.8.2-4.3-.7-4.8-2.8Z" />
          </svg>
        </span>
        <span>Community <b>Homestay Match</b></span>
      </a>
      <div class="header-note"><span class="header-dot"></span> A little closer to local life</div>
    </header>

    <main>
      <section v-if="screen === 'home'" class="home-view page-width">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span> YOUR CAMBODIA, YOUR WAY</div>
          <h1>Find a Cambodian homestay that <em>fits your trip.</em></h1>
          <p class="hero-intro">Trade the usual itinerary for warm welcomes, shared stories, and days shaped around what you love.</p>

          <div class="interest-picker">
            <h2>What would you love to experience?</h2>
            <p class="helper-text">Choose all that sound like you</p>
            <div class="interest-chips" aria-label="Choose your interests">
              <button
                v-for="interest in interests"
                :key="interest"
                class="interest-chip"
                :class="{ selected: selectedInterests.includes(interest) }"
                type="button"
                :aria-pressed="selectedInterests.includes(interest)"
                @click="toggleInterest(interest)"
              >
                <span class="chip-check" aria-hidden="true">{{ selectedInterests.includes(interest) ? '✓' : '+' }}</span>
                {{ interest }}
              </button>
            </div>
            <p v-if="showSelectionError" class="form-error" role="alert">Choose at least one activity to find a match.</p>
            <button class="button button-primary find-button" type="button" @click="findMatches">
              Find my matches
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
            </button>
            <p class="privacy-note"><span aria-hidden="true">✳</span> Thoughtful stays, matched to you. No booking required.</p>
          </div>
        </div>

        <div class="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=90"
            alt="Warm evening light over a lush countryside garden"
          />
          <div class="photo-caption"><span class="caption-icon">⌂</span><span><b>Slow mornings, shared tables</b><small>There’s a place for you in the village</small></span></div>
          <span class="image-stamp" aria-hidden="true">CAMBODIA<br />♡</span>
        </div>

        <div class="home-footnote"><span>01</span> Start with what you love <i></i> Find your kind of stay</div>
      </section>

      <section v-else-if="screen === 'results'" class="results-view page-width">
        <button class="text-back" type="button" @click="editInterests"><span aria-hidden="true">←</span> Back to interests</button>
        <div class="results-heading">
          <div>
            <div class="eyebrow"><span class="eyebrow-line"></span> MADE FOR YOUR KIND OF TRIP</div>
            <h1>A few places to <em>feel at home.</em></h1>
            <p class="section-intro">Small stays, meaningful moments. Here are the places that fit what you’re looking for.</p>
          </div>
          <button class="button button-outline edit-button" type="button" @click="editInterests">
            Edit interests <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div class="selected-summary">
          <span class="summary-label">YOU’RE LOOKING FOR</span>
          <span v-for="interest in submittedInterests" :key="interest" class="summary-chip">{{ interest }}</span>
        </div>

        <template v-if="rankedStays.length">
          <div class="match-count">{{ rankedStays.length }} thoughtful {{ rankedStays.length === 1 ? 'match' : 'matches' }} <span>·</span> sorted for you</div>
          <div class="stay-grid">
            <article v-for="(stay, index) in rankedStays" :key="stay.id" class="stay-card">
              <div class="card-image-wrap">
                <img :src="stay.image" :alt="stay.alt" />
                <span v-if="index === 0" class="best-fit"><span>✳</span> BEST FIT</span>
                <span class="match-score">{{ stay.matchCount }} {{ stay.matchCount === 1 ? 'match' : 'matches' }}</span>
              </div>
              <div class="stay-card-body">
                <p class="card-location"><span aria-hidden="true">⌖</span> {{ stay.location }}</p>
                <h2>{{ stay.name }}</h2>
                <div class="activity-tags">
                  <span v-for="activity in stay.activities" :key="activity">{{ activity }}</span>
                </div>
                <div class="why-match"><span class="why-star">✳</span><p><b>Why it matches</b><br />A lovely fit for your interest in {{ formatList(stay.matchedActivities) }}.</p></div>
                <button class="button button-card" type="button" @click="openStay(stay)">
                  View stay <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </template>
        <div v-else class="empty-state">
          <span class="empty-icon">✳</span>
          <h2>No stays found just yet</h2>
          <p>Try another interest and we’ll look for a different kind of local experience.</p>
          <button class="button button-primary" type="button" @click="editInterests">Try another interest</button>
        </div>
      </section>

      <section v-else class="detail-view page-width">
        <button class="text-back" type="button" @click="screen = 'results'"><span aria-hidden="true">←</span> Back to your matches</button>
        <div class="detail-grid">
          <div class="detail-main">
            <div class="detail-image">
              <img :src="activeStay.image" :alt="activeStay.alt" />
              <span class="image-label">A SAMPLE COMMUNITY STAY</span>
            </div>
            <div class="detail-title">
              <div class="eyebrow"><span class="eyebrow-line"></span> A PLACE TO SLOW DOWN</div>
              <h1>{{ activeStay.name }}</h1>
              <p class="detail-location"><span aria-hidden="true">⌖</span> {{ activeStay.location }}</p>
            </div>
            <p class="detail-description">{{ activeStay.description }}</p>
            <div class="detail-divider"></div>
            <h2 class="detail-subhead">A little of what you love</h2>
            <p class="detail-small">Things you can ask your host about during your stay.</p>
            <ul class="activity-list">
              <li v-for="activity in activeStay.about" :key="activity"><span class="list-check">✓</span>{{ activity }}</li>
            </ul>
            <div class="host-note">
              <div class="host-avatar" aria-hidden="true">S</div>
              <p><b>Hosted with heart</b><span>Meet local families and discover everyday life in Cambodia.</span></p>
              <span class="host-sparkle">✳</span>
            </div>
          </div>
          <aside class="detail-side">
            <div class="match-note"><span>✳</span><p><b>Your kind of stay</b><small>Picked for your interest in {{ formatList(activeStay.matchedActivities) }}.</small></p></div>
            <div class="side-card">
              <p class="side-kicker">LIKE THE SOUND OF IT?</p>
              <h2>Start with a hello.</h2>
              <p>Send a friendly note to ask your host about the stay. No commitment, just a conversation.</p>
              <button class="button button-primary draft-button" type="button" @click="openMessage">
                Draft a host message <span aria-hidden="true">↗</span>
              </button>
              <div class="side-reassurance"><span aria-hidden="true">♡</span> Your message is yours to edit and share</div>
            </div>
          </aside>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <span>COMMUNITY HOMESTAY MATCH</span>
        <span>Inspired by Cambodia. Made for meaningful travel.</span>
        <span>01 — 03</span>
      </div>
    </footer>

    <div v-if="messageOpen" class="modal-backdrop" @click.self="messageOpen = false">
      <section class="message-panel" role="dialog" aria-modal="true" aria-labelledby="message-title">
        <div class="panel-topline"><span class="eyebrow"><span class="eyebrow-line"></span> A NOTE TO YOUR HOST</span><button class="close-button" type="button" aria-label="Close message panel" @click="messageOpen = false">×</button></div>
        <p class="panel-step">A FRIENDLY FIRST HELLO</p>
        <h2 id="message-title">Let’s start a conversation.</h2>
        <p class="panel-intro">A little about your trip helps your host get back to you.</p>
        <label class="field-label" for="travel-date">When are you hoping to visit? <span>Optional</span></label>
        <input id="travel-date" v-model="travelDate" class="text-field" type="text" placeholder="e.g. 12–16 November" @input="refreshDraft" />
        <label class="field-label" for="guest-count">How many guests?</label>
        <div class="guest-input"><span aria-hidden="true">♧</span><input id="guest-count" :value="guestCount" type="number" min="1" max="20" @input="updateGuestCount" /><span>guests</span></div>
        <label class="field-label draft-label" for="host-draft">Your message <span>Feel free to make it your own</span></label>
        <textarea id="host-draft" v-model="draft" class="draft-field" rows="7" @input="draftEdited = true; copied = false"></textarea>
        <p class="draft-matches"><span>✳</span> Includes your interest in {{ formatList(activeStay.matchedActivities) }}</p>
        <button class="button button-primary copy-button" type="button" @click="copyMessage">
          <span v-if="copied">✓ Copied</span><span v-else>Copy message <span aria-hidden="true">↗</span></span>
        </button>
        <p v-if="copyError" class="copy-error" role="alert">{{ copyError }}</p>
        <p v-else-if="copied" class="copy-confirmation" role="status">Your note is ready to share with your host.</p>
        <p v-else class="panel-footnote">Your note stays in this browser until you copy it.</p>
      </section>
    </div>
  </div>
</template>
