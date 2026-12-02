<script setup>
import { computed, nextTick, ref } from 'vue'

const sampleList = 'Mangoes\nFresh coconut\nJasmine rice'
const demoTranslations = {
  mangoes: 'ស្វាយ',
  mango: 'ស្វាយ',
  'fresh coconut': 'ដូងខ្ចី',
  coconut: 'ដូង',
  'jasmine rice': 'អង្ករផ្កាម្លិះ',
  bananas: 'ចេក',
  banana: 'ចេក',
  'bottled water': 'ទឹកសុទ្ធ',
  eggs: 'ស៊ុត',
  'chicken breast': 'សាច់មាន់',
  'green papaya': 'ល្ហុងខ្ចី',
  'dragon fruit': 'ផ្លែស្រកានាគ',
}

function findDemoTranslation(original) {
  const itemName = original.toLocaleLowerCase()
    .replace(/^\d+(?:[.,]\d+)?\s*(?:(?:kg|g|lb|lbs|oz|pieces?|pcs|bunch(?:es)?|bags?|bottles?|packs?|x)\s*)?/i, '')
    .replace(/\s*(?:[$៛]\s*)\d+(?:[.,]\d+)?(?:\s*(?:usd|khr|riel))?\s*$/i, '')
    .trim()
  return demoTranslations[itemName]
}

const listText = ref('')
const results = ref([])
const demoMode = ref(true)
const loading = ref(false)
const errorMessage = ref('')
const sellerView = ref(false)
const generated = ref(false)
const cardElement = ref(null)
const listElement = ref(null)
const items = computed(() => listText.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean))

function mapResults(translations) {
  const previous = new Map(results.value.map((row) => [row.original, row]))
  return translations.map((item) => {
    const saved = previous.get(item.original)
    return {
      ...item,
      quantity: saved?.quantity ?? '',
      price: saved?.price ?? '',
      currency: saved?.currency ?? '៛',
    }
  })
}

async function createCard() {
  errorMessage.value = ''
  if (!items.value.length) {
    errorMessage.value = 'Add at least one item to your list first.'
    return
  }

  loading.value = true
  try {
    let translated
    if (demoMode.value) {
      translated = items.value.map((original) => {
        const translation = findDemoTranslation(original)
        return {
          original,
          translation: translation ?? '',
          clarificationNote: translation ? undefined : 'Translation unavailable for this item in demo mode.',
        }
      })
    } else {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: items.value }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || 'Translation failed. Please try again.')
      if (!Array.isArray(payload.results) || payload.results.length !== items.value.length) {
        throw new Error('The translation service returned an unexpected response. Please try again.')
      }
      translated = payload.results.map((item, index) => {
        if (!item || item.original !== items.value[index] || typeof item.translation !== 'string') {
          throw new Error('The translation service returned an unexpected response. Please try again.')
        }
        return {
          original: item.original,
          translation: item.translation,
          clarificationNote: typeof item.clarificationNote === 'string' ? item.clarificationNote : undefined,
        }
      })
    }

    results.value = mapResults(translated)
    generated.value = true
    sellerView.value = false
    await nextTick()
    if (window.matchMedia('(max-width: 760px)').matches) {
      cardElement.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}

function trySampleList() {
  listText.value = sampleList
  createCard()
}

async function editList() {
  sellerView.value = false
  await nextTick()
  listElement.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function printCard() {
  window.print()
}
</script>

<template>
  <div class="page-shell" :class="{ 'seller-mode': sellerView }">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Market Mate home">
        <span class="brand-mark" aria-hidden="true">ក</span>
        <span>market mate</span>
      </a>
      <span class="location-tag"><span class="location-dot"></span> CAMBODIA MARKET GUIDE</span>
    </header>

    <main>
      <section class="intro">
        <div class="intro-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> A LITTLE HELP GOES A LONG WAY</p>
          <h1>Shop at a<br /><span>Cambodian market</span></h1>
          <p class="intro-text">Enter your list in English, then show the Khmer card to the seller.</p>
        </div>
        <div class="market-stamp" aria-hidden="true">
          <span class="stamp-sun"></span>
          <span class="stamp-fruit fruit-one">🥭</span>
          <span class="stamp-fruit fruit-two">🥥</span>
          <span class="stamp-caption">fresh finds<br />nearby</span>
        </div>
      </section>

      <div class="workspace" :class="{ 'editor-hidden': sellerView }">
        <section v-if="!sellerView" ref="listElement" class="editor-panel" aria-labelledby="list-heading">
          <div class="section-heading">
            <span class="step-number">01</span>
            <div>
              <h2 id="list-heading">Your shopping list</h2>
              <p>One item per line. Keep it simple.</p>
            </div>
          </div>

          <label class="field-label" for="shopping-list">Shopping list in English</label>
          <textarea
            id="shopping-list"
            v-model="listText"
            placeholder="Mangoes&#10;Fresh coconut&#10;Jasmine rice"
            rows="6"
            :disabled="loading"
          ></textarea>

          <div class="editor-meta">
            <span>{{ items.length }} {{ items.length === 1 ? 'item' : 'items' }}</span>
            <button class="text-button" type="button" :disabled="loading" @click="trySampleList">
              <span aria-hidden="true">↗</span> Try sample list
            </button>
          </div>

          <label class="demo-toggle">
            <input v-model="demoMode" type="checkbox" :disabled="loading" />
            <span class="toggle-track" aria-hidden="true"><span></span></span>
            <span class="toggle-copy">
              <strong>Demo mode</strong>
              <small>Sample translations · no API key needed</small>
            </span>
            <span class="demo-badge">DEMO</span>
          </label>

          <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>
          <button class="button button-primary create-button" type="button" :disabled="loading" @click="createCard">
            <span v-if="loading" class="spinner" aria-hidden="true"></span>
            <span>{{ loading ? 'Making your card…' : 'Create Khmer card' }}</span>
            <span v-if="!loading" class="button-arrow" aria-hidden="true">→</span>
          </button>
          <p class="privacy-note"><span aria-hidden="true">✦</span> No account needed. Your list stays on this device.</p>
        </section>

        <section ref="cardElement" class="card-section" aria-labelledby="card-section-heading">
          <div class="card-toolbar">
            <div class="section-heading">
              <span class="step-number">02</span>
              <div>
                <h2 id="card-section-heading">{{ sellerView ? 'Ready for the seller' : 'Your Khmer card' }}</h2>
                <p>{{ sellerView ? 'Show this screen to your market seller.' : 'They can fill in the quantity and price.' }}</p>
              </div>
            </div>
            <div v-if="generated" class="card-actions">
              <button v-if="!sellerView" class="button button-outline" type="button" @click="sellerView = true">
                Show seller <span aria-hidden="true">↗</span>
              </button>
              <button v-else class="button button-outline" type="button" @click="editList">
                Edit list
              </button>
              <button class="button button-print" type="button" aria-label="Print or save as PDF" @click="printCard">
                <span aria-hidden="true">▤</span><span class="print-label">Print / Save as PDF</span>
              </button>
            </div>
          </div>

          <article id="seller-card" class="seller-card">
            <div class="card-topline">
              <div class="card-brand"><span class="mini-mark">ក</span> CAMBODIAN MARKET</div>
              <span class="card-date">SHOPPING NOTE <span aria-hidden="true">✳</span></span>
            </div>
            <div class="card-title-row">
              <div>
                <p class="khmer-intro" lang="km">សួស្តី! ខ្ញុំចង់ទិញ</p>
                <p class="card-subtitle">Hello! I’d like to buy these, please.</p>
              </div>
              <span class="card-flower" aria-hidden="true">✿</span>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th class="item-column"><span lang="km">ទំនិញ</span><small>Item</small></th>
                    <th class="quantity-column"><span lang="km">ចំនួន</span><small>Quantity</small></th>
                    <th class="price-column"><span lang="km">តម្លៃ</span><small>Price</small></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, index) in results" :key="`${row.original}-${index}`">
                    <td class="item-cell">
                      <span class="khmer-item" lang="km">{{ row.translation || '—' }}</span>
                      <span class="english-item">{{ row.original }}</span>
                    </td>
                    <td class="write-cell">
                      <input
                        v-model="row.quantity"
                        type="text"
                        :aria-label="`Quantity for ${row.original}`"
                        placeholder=""
                      />
                    </td>
                    <td class="write-cell price-cell">
                      <select v-model="row.currency" :aria-label="`Currency for ${row.original}`">
                        <option value="៛">៛</option>
                        <option value="$">$</option>
                      </select>
                      <input
                        v-model="row.price"
                        type="text"
                        inputmode="decimal"
                        :aria-label="`Price for ${row.original}`"
                        placeholder=""
                      />
                    </td>
                  </tr>
                  <tr v-if="!results.length" class="empty-row">
                    <td class="item-cell"><span class="khmer-item" lang="km">ទំនិញរបស់អ្នក</span><span class="english-item">Your items will appear here</span></td>
                    <td class="write-cell"></td>
                    <td class="write-cell"></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-if="results.some((row) => row.clarificationNote)" class="card-footnote">
              Some items need your attention. Edit your list and try again.
            </div>
            <div class="card-bottom">
              <span>អរគុណ! <span class="thanks-translation">Thank you!</span></span>
              <span class="card-bottom-mark" aria-hidden="true">✳</span>
            </div>
          </article>

          <div v-if="results.some((row) => row.clarificationNote)" class="clarification-list" role="status">
            <p class="clarification-heading">A quick clarification will help</p>
            <p v-for="row in results.filter((item) => item.clarificationNote)" :key="row.original">
              <strong>{{ row.original }}:</strong> {{ row.clarificationNote }}
            </p>
            <button v-if="!sellerView" class="text-button" type="button" @click="listElement?.scrollIntoView({ behavior: 'smooth' })">
              Edit your list and try again
            </button>
          </div>

          <p class="card-hint"><span aria-hidden="true">✎</span> Quantity and price are left blank for the seller to fill in.</p>
        </section>
      </div>
    </main>

    <footer class="footer">
      <span>MADE FOR CURIOUS TRAVELERS</span>
      <span class="footer-divider" aria-hidden="true">✳</span>
      <span>A FRIENDLY WAY TO SHOP LOCAL</span>
    </footer>
  </div>
</template>
