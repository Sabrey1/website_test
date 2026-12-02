<script setup>
import { computed, onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { products } from './data/products.js'

const language = ref(localStorage.getItem('story-language') === 'km' ? 'km' : 'en')
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const isPrintPage = path === '/print'
const slug = path.startsWith('/story/') ? path.slice('/story/'.length) : ''
const product = products.find((item) => item.slug === slug)
const isHome = path === '/'
const isNotFound = !isHome && !isPrintPage && !product
const origin = window.location.origin
const qrCodes = ref({})
const qrError = ref('')
const shareFeedback = ref('')
const shareUrl = computed(() => `${origin}/story/${product?.slug || ''}`)

const copy = {
  en: {
    navStories: 'The stories', navPrint: 'Print QR cards', heroEyebrow: 'MADE BY HAND, SHARED WITH HEART',
    headline: 'Every souvenir has a story.', intro: 'Meet the makers and discover the small details behind the things you take home from Cambodia.',
    trySample: 'Try a sample', heroNote: 'Handmade in Cambodia · Shared with care',
    collectionEyebrow: 'A LITTLE PIECE OF SOMEWHERE', collectionTitle: 'Stories to take with you',
    collectionIntro: 'Tap a piece to meet its maker.', openStory: 'Read the story', demo: 'DEMO PROFILE',
    back: 'All stories', storyLabel: 'A STORY FROM', seconds: '40 SEC READ', share: 'Share story',
    howMade: "How it's made", makerAbout: 'About the maker', materials: 'Materials',
    madeBy: 'Made by', location: 'Craft location', makerNote: 'A note from the maker',
    printTitle: 'Stories, ready to share.', printIntro: 'Print these cards for your demo table. Each QR code opens its story directly.',
    printButton: 'Print these cards', scanHint: 'Scan to read the story', notFound: 'We couldn’t find that story.',
    homeLink: 'Back to the stories', copied: 'Link copied to clipboard.', shareFailed: 'Sharing isn’t available here. Copy this link:',
    footer: 'Made with care in Cambodia.', qrError: 'QR codes could not be generated. Please reload this page.',
  },
  km: {
    navStories: 'រឿងរ៉ាវ', navPrint: 'បោះពុម្ព QR', heroEyebrow: 'ធ្វើដោយដៃ ចែករំលែកដោយចិត្ត',
    headline: 'វត្ថុអនុស្សាវរីយ៍នីមួយៗមានរឿងរ៉ាវ។', intro: 'ស្គាល់អ្នកផលិត និងស្វែងយល់ពីព័ត៌មានលម្អិតតូចៗនៅពីក្រោយរបស់របរដែលអ្នកយកត្រឡប់ទៅផ្ទះពីកម្ពុជា។',
    trySample: 'សាកមើលគំរូ', heroNote: 'ធ្វើដោយដៃនៅកម្ពុជា · ចែករំលែកដោយយកចិត្តទុកដាក់',
    collectionEyebrow: 'ចំណែកតូចមួយនៃទីកន្លែងមួយ', collectionTitle: 'រឿងរ៉ាវដែលអ្នកអាចយកតាមខ្លួន',
    collectionIntro: 'ចុចលើស្នាដៃមួយ ដើម្បីស្គាល់អ្នកផលិត។', openStory: 'អានរឿងរ៉ាវ', demo: 'ប្រវត្តិរូបគំរូ',
    back: 'រឿងរ៉ាវទាំងអស់', storyLabel: 'រឿងរ៉ាវពី', seconds: 'អាន ៤០ វិនាទី', share: 'ចែករំលែករឿងរ៉ាវ',
    howMade: 'របៀបធ្វើ', makerAbout: 'អំពីអ្នកផលិត', materials: 'សម្ភារៈ',
    madeBy: 'ផលិតដោយ', location: 'ទីកន្លែងផលិត', makerNote: 'សារពីអ្នកផលិត',
    printTitle: 'រឿងរ៉ាវដែលត្រៀមចែករំលែក។', printIntro: 'បោះពុម្ពកាតទាំងនេះសម្រាប់តុបង្ហាញគំរូ។ QR នីមួយៗបើកទៅកាន់រឿងរ៉ាវដោយផ្ទាល់។',
    printButton: 'បោះពុម្ពកាតទាំងនេះ', scanHint: 'ស្កេនដើម្បីអានរឿងរ៉ាវ', notFound: 'រកមិនឃើញរឿងរ៉ាវនេះទេ។',
    homeLink: 'ត្រឡប់ទៅរឿងរ៉ាវ', copied: 'បានចម្លងតំណភ្ជាប់។', shareFailed: 'មិនអាចចែករំលែកនៅទីនេះបានទេ។ ចម្លងតំណភ្ជាប់នេះ៖',
    footer: 'ធ្វើឡើងដោយយកចិត្តទុកដាក់នៅកម្ពុជា។', qrError: 'មិនអាចបង្កើត QR បានទេ។ សូមផ្ទុកទំព័រនេះឡើងវិញ។',
  },
}
const text = computed(() => copy[language.value])

function setLanguage(value) {
  language.value = value
  localStorage.setItem('story-language', value)
  document.documentElement.lang = value === 'km' ? 'km' : 'en'
}

function printPage() {
  window.print()
}

async function shareStory() {
  shareFeedback.value = ''
  if (navigator.share) {
    try {
      await navigator.share({ title: product.name[language.value], url: shareUrl.value })
    } catch (error) {
      if (error.name !== 'AbortError') shareFeedback.value = `${text.value.shareFailed} ${shareUrl.value}`
    }
    return
  }
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    shareFeedback.value = text.value.copied
  } catch {
    shareFeedback.value = `${text.value.shareFailed} ${shareUrl.value}`
  }
}

onMounted(async () => {
  document.documentElement.lang = language.value === 'km' ? 'km' : 'en'
  if (!isPrintPage) return
  try {
    const entries = await Promise.all(products.map(async (item) => [
      item.slug,
      await QRCode.toDataURL(`${origin}/story/${item.slug}`, {
        width: 256, margin: 1, errorCorrectionLevel: 'H',
      }),
    ]))
    qrCodes.value = Object.fromEntries(entries)
  } catch (error) {
    console.error('Unable to generate story QR codes.', error)
    qrError.value = text.value.qrError
  }
})
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="/" aria-label="Cambodia Souvenir Story Cards home">
        <span class="brand-mark" aria-hidden="true">s</span>
        <span>souvenir<span class="brand-light">stories</span></span>
      </a>
      <nav class="topnav" aria-label="Main navigation">
        <a href="/#stories">{{ text.navStories }}</a>
        <a class="nav-print" href="/print">{{ text.navPrint }} <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <main v-if="isHome">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span>{{ text.heroEyebrow }}</p>
          <h1>{{ text.headline }}</h1>
          <p class="hero-intro">{{ text.intro }}</p>
          <a class="button button-dark" href="#stories">{{ text.trySample }} <span aria-hidden="true">↗</span></a>
          <p class="hero-note"><span class="note-dot"></span>{{ text.heroNote }}</p>
        </div>
        <div class="hero-image-wrap">
          <img
            class="hero-image"
            src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1200&q=85"
            alt="Handcrafted objects arranged in a warm, sunlit studio"
          />
          <span class="image-index">01 / 03</span>
          <span class="hero-caption">Objects with a little more to say.</span>
        </div>
        <span class="hero-side-note">CAMBODIA · HANDMADE · HUMAN</span>
      </section>

      <section id="stories" class="collection section-wrap">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ text.collectionEyebrow }}</p>
            <h2>{{ text.collectionTitle }}</h2>
          </div>
          <p class="section-intro">{{ text.collectionIntro }}</p>
        </div>
        <div class="product-grid">
          <a v-for="(item, index) in products" :key="item.slug" class="product-card" :href="`/story/${item.slug}`">
            <div class="product-image-wrap">
              <img :src="item.image" :alt="item.imageAlt[language]" loading="lazy" />
              <span class="product-number">0{{ index + 1 }}</span>
              <span class="card-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="product-card-copy">
              <div>
                <h3>{{ item.name[language] }}</h3>
                <p>{{ item.maker[language] }} <span>·</span> {{ item.location[language] }}</p>
              </div>
              <span class="read-link">{{ text.openStory }} <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
        <p class="demo-note"><span aria-hidden="true">✳</span> {{ text.demo }} · {{ language === 'km' ? 'ប្រវត្តិរូបអ្នកផលិតទាំងនេះជាទិន្នន័យគំរូប្រឌិត។' : 'These maker profiles are fictional demo data.' }}</p>
      </section>
    </main>

    <main v-else-if="product" class="story-page section-wrap">
      <a class="back-link" href="/#stories"><span aria-hidden="true">←</span> {{ text.back }}</a>
      <div class="story-layout">
        <div class="story-visual">
          <img :src="product.image" :alt="product.imageAlt[language]" />
          <p class="visual-caption">{{ product.location[language] }} <span>·</span> {{ text.demo }}</p>
        </div>
        <article class="story-content">
          <div class="story-topline">
            <p class="eyebrow"><span class="eyebrow-line"></span>{{ text.storyLabel }} {{ product.location[language] }}</p>
            <div class="language-switch" role="group" aria-label="Story language">
              <button :class="{ active: language === 'en' }" :aria-pressed="language === 'en'" @click="setLanguage('en')">English</button>
              <button :class="{ active: language === 'km' }" :aria-pressed="language === 'km'" lang="km" @click="setLanguage('km')">ខ្មែរ</button>
            </div>
          </div>
          <h1>{{ product.name[language] }}</h1>
          <p class="maker-line">{{ text.madeBy }} <strong>{{ product.maker[language] }}</strong><span> · </span>{{ product.location[language] }}</p>
          <p class="read-time">{{ text.seconds }} <span>·</span> {{ text.demo }}</p>
          <div class="story-prose" :lang="language">
            <p v-for="(paragraph, index) in product.story[language]" :key="index">{{ paragraph }}</p>
          </div>
          <section class="detail-block">
            <h2>{{ text.howMade }}</h2>
            <p>{{ product.steps[language] }}</p>
            <h3>{{ text.materials }}</h3>
            <p>{{ product.materials[language] }}</p>
          </section>
          <section class="maker-block">
            <h2>{{ text.makerAbout }}</h2>
            <p>{{ product.makerAbout[language] }}</p>
            <blockquote>
              <span>{{ text.makerNote }}</span>
              <p>“{{ product.note[language] }}”</p>
            </blockquote>
          </section>
          <button class="button button-dark share-button" @click="shareStory">
            <span aria-hidden="true">↗</span> {{ text.share }}
          </button>
          <p v-if="shareFeedback" class="share-feedback" role="status">{{ shareFeedback }}</p>
        </article>
      </div>
    </main>

    <main v-else-if="isPrintPage" class="print-page section-wrap">
      <div class="print-heading">
        <p class="eyebrow"><span class="eyebrow-line"></span>CAMBODIA SOUVENIR STORY CARDS</p>
        <h1>{{ text.printTitle }}</h1>
        <p>{{ text.printIntro }}</p>
        <button class="button button-dark print-button" @click="printPage">{{ text.printButton }} <span aria-hidden="true">↗</span></button>
      </div>
      <p v-if="qrError" class="qr-error" role="alert">{{ qrError }}</p>
      <div class="qr-grid">
        <article v-for="item in products" :key="item.slug" class="qr-card">
          <img v-if="qrCodes[item.slug]" class="qr-image" :src="qrCodes[item.slug]" :alt="`QR code for ${item.name.en}`" />
          <div v-else class="qr-placeholder" aria-hidden="true"></div>
          <p class="qr-kicker">{{ text.scanHint }}</p>
          <h2>{{ item.name[language] }}</h2>
          <p>{{ item.maker[language] }} · {{ item.location[language] }}</p>
          <span class="qr-url">{{ origin }}/story/{{ item.slug }}</span>
        </article>
      </div>
    </main>

    <main v-else class="not-found section-wrap">
      <p class="eyebrow"><span class="eyebrow-line"></span>404 · STORY NOT FOUND</p>
      <h1>{{ text.notFound }}</h1>
      <a class="button button-dark" href="/">{{ text.homeLink }} <span aria-hidden="true">↗</span></a>
    </main>

    <footer class="footer">
      <a class="brand" href="/"><span class="brand-mark" aria-hidden="true">s</span><span>souvenir<span class="brand-light">stories</span></span></a>
      <p>{{ text.footer }} <span>© 2026</span></p>
      <a class="footer-top" href="#app">BACK TO TOP ↑</a>
    </footer>
  </div>
</template>
