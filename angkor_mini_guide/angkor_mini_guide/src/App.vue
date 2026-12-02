<script setup>
import { computed, ref } from 'vue'
import angkorWatImage from './assets/angkor-wat.jpg'
import bayonImage from './assets/bayon.jpg'
import taProhmImage from './assets/ta-prohm.jpg'

const temples = [
  {
    id: 'angkor-wat',
    name: 'Angkor Wat',
    place: 'THE GREAT TEMPLE',
    image: angkorWatImage,
    imageCredit: 'https://commons.wikimedia.org/wiki/File:Angkor_Wat_with_its_reflection_(cropped).jpg',
    imageAttribution: 'Satdeep Gill · CC BY-SA 4.0',
    intro: 'A grand stone sanctuary reflected in the still waters of its moat.',
    notes: [
      'Built in the 12th century under King Suryavarman II.',
      'Dedicated to the Hindu god Vishnu.',
      'Later became an important Buddhist site.',
      'A wide moat and outer wall enclose the temple.',
      'Five towers rise at its center.',
      'Bas-reliefs cover long gallery walls.',
    ],
    story: [
      'At first light, Angkor Wat seems to rise from its own reflection. A broad moat surrounds the temple, leading your eye toward five towers at its heart. Built in the 12th century under King Suryavarman II, it was dedicated to Vishnu, one of the central gods of Hinduism.',
      'Walk beneath the galleries and you’ll find long stone walls filled with bas-reliefs. Their carved scenes reward a slower look: details emerge as sunlight moves across the stone. Angkor Wat later became an important Buddhist site, and that living history is part of the place today. Take a moment by the water, then follow the path inward. The scale is impressive, but the quiet details are what stay with you.',
    ],
    quiz: [
      {
        question: 'Which deity was Angkor Wat dedicated to?',
        choices: ['Shiva', 'Vishnu', 'Brahma'],
        answer: 1,
        explanation: 'Angkor Wat was dedicated to Vishnu when it was built.',
      },
      {
        question: 'What surrounds the temple?',
        choices: ['A wide moat', 'A ring of mountains', 'A deep forest'],
        answer: 0,
        explanation: 'A broad moat and outer wall enclose Angkor Wat.',
      },
      {
        question: 'What can visitors see along its gallery walls?',
        choices: ['Painted maps', 'Bas-reliefs', 'Mosaic windows'],
        answer: 1,
        explanation: 'Long gallery walls are covered with carved bas-reliefs.',
      },
    ],
  },
  {
    id: 'bayon',
    name: 'Bayon',
    place: 'THE FACE TEMPLE',
    image: bayonImage,
    imageCredit: 'https://commons.wikimedia.org/wiki/File:Bayon,_Angkor_Thom,_Camboya,_2013-08-17,_DD_37.JPG',
    imageAttribution: 'Diego Delso · CC BY-SA 3.0',
    intro: 'A maze of stone towers watched over by immense carved faces.',
    notes: [
      'Located at the center of Angkor Thom.',
      'Built in the late 12th century under Jayavarman VII.',
      'Known for towers decorated with large stone faces.',
      'Its galleries contain bas-reliefs of battles and daily life.',
      'The temple reflects the king’s Buddhist faith.',
    ],
    story: [
      'At the center of Angkor Thom, Bayon rises in a lively cluster of towers. Look up and you’ll notice enormous stone faces gazing out from the stonework, their calm expressions appearing from different angles as you move through the temple.',
      'Bayon was built in the late 12th century under King Jayavarman VII, whose Buddhist faith shaped the temple. Inside its galleries, detailed bas-reliefs show more than royal ceremony: alongside battles, they depict moments of everyday life. Follow the narrow passages and the view keeps changing—faces appear, disappear, then meet you again around the next corner. Bayon is not a single grand view so much as a series of small discoveries. Pause to read the carvings and let the stone reveal its stories at walking pace.',
    ],
    quiz: [
      {
        question: 'Where is Bayon located?',
        choices: ['At the center of Angkor Thom', 'Beside the Tonlé Sap', 'On a hillside outside Angkor'],
        answer: 0,
        explanation: 'Bayon stands at the center of Angkor Thom.',
      },
      {
        question: 'What distinctive feature appears on Bayon’s towers?',
        choices: ['Bronze bells', 'Large stone faces', 'Blue tile roofs'],
        answer: 1,
        explanation: 'The temple is known for its large carved stone faces.',
      },
      {
        question: 'What do some of Bayon’s bas-reliefs show?',
        choices: ['Daily life', 'Space travel', 'European castles'],
        answer: 0,
        explanation: 'Bayon’s galleries include scenes of everyday life.',
      },
    ],
  },
  {
    id: 'ta-prohm',
    name: 'Ta Prohm',
    place: 'THE JUNGLE TEMPLE',
    image: taProhmImage,
    imageCredit: 'https://commons.wikimedia.org/wiki/File:Angkor_Wat_Ta_Prohm_Temple_doorway_overgrown_with_tree_roots.jpg',
    imageAttribution: 'GayleKaren · CC BY-SA 3.0',
    intro: 'Ancient stone passages where towering roots wind through the ruins.',
    notes: [
      'Built in the late 12th century under Jayavarman VII.',
      'Originally called Rajavihara, meaning “royal monastery.”',
      'Established as a Buddhist monastery and university.',
      'Trees and roots grow through parts of its stone buildings.',
      'Conservation balances protecting the architecture and trees.',
    ],
    story: [
      'At Ta Prohm, the forest seems to have found its way into the architecture. Thick roots curve over walls and doorways, while stones sit quietly beneath the canopy. Built in the late 12th century under King Jayavarman VII, this complex was established as a Buddhist monastery and university.',
      'Its original name, Rajavihara, means “royal monastery.” Today, the meeting of trees and stone is part of what makes a visit feel so different. Look closely at a doorway and you may see roots tracing the same lines as the carved blocks beneath them. Conservation here means caring for both the ancient buildings and the trees that have grown through them. Move gently through the shaded passages and notice how nature and human craft share the same space.',
    ],
    quiz: [
      {
        question: 'What was Ta Prohm originally called?',
        choices: ['Rajavihara', 'Angkor Thom', 'Vishnuloka'],
        answer: 0,
        explanation: 'Ta Prohm’s original name was Rajavihara, meaning “royal monastery.”',
      },
      {
        question: 'What was the complex established as?',
        choices: ['A royal mint', 'A Buddhist monastery and university', 'A trading port'],
        answer: 1,
        explanation: 'Ta Prohm was established as a Buddhist monastery and university.',
      },
      {
        question: 'What does conservation at Ta Prohm balance?',
        choices: ['Protecting buildings and trees', 'Keeping every path in sunlight', 'Restoring the moat'],
        answer: 0,
        explanation: 'Conservation balances protecting the architecture and the trees.',
      },
    ],
  },
]

const screen = ref('home')
const selectedTempleId = ref(temples[0].id)
const questionIndex = ref(0)
const selectedAnswer = ref(null)
const answers = ref([])
const selectedTemple = computed(() => temples.find((temple) => temple.id === selectedTempleId.value))
const currentQuestion = computed(() => selectedTemple.value.quiz[questionIndex.value])
const score = computed(() => answers.value.filter((answer) => answer.correct).length)

function chooseTemple(id) {
  selectedTempleId.value = id
  resetQuiz()
  screen.value = 'story'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function resetQuiz() {
  questionIndex.value = 0
  selectedAnswer.value = null
  answers.value = []
}

function startQuiz() {
  resetQuiz()
  screen.value = 'quiz'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function confirmAnswer() {
  if (selectedAnswer.value === null) return
  if (answers.value.length <= questionIndex.value) {
    answers.value.push({
      choice: selectedAnswer.value,
      correct: selectedAnswer.value === currentQuestion.value.answer,
    })
  }
}

function nextQuestion() {
  if (questionIndex.value === selectedTemple.value.quiz.length - 1) {
    screen.value = 'results'
  } else {
    questionIndex.value += 1
    selectedAnswer.value = null
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function goHome() {
  resetQuiz()
  screen.value = 'home'
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function exploreAnother() {
  goHome()
  requestAnimationFrame(() => document.getElementById('temples')?.scrollIntoView({ behavior: 'smooth' }))
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="brand" href="#" @click.prevent="goHome" aria-label="Angkor Mini Guide home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M5 26h22M8 26V15l8-8 8 8v11M12 26v-8h8v8M4 15h24M16 7V3" />
          </svg>
        </span>
        <span>angkor<span class="brand-light"> mini guide</span></span>
      </a>
      <span class="header-note"><span class="live-dot"></span> A little wonder, in 60 minutes</span>
    </header>

    <main>
      <section v-if="screen === 'home'" class="home-screen">
        <div class="home-hero">
          <img class="hero-image" :src="angkorWatImage" alt="Angkor Wat reflected in the temple moat" />
          <div class="hero-scrim"></div>
          <div class="hero-copy">
            <span class="eyebrow hero-eyebrow"><span class="eyebrow-rule"></span> CAMBODIA · SIEM REAP</span>
            <h1>Discover Angkor,<br />one temple at a time</h1>
            <p>Ancient stories, a fresh perspective, and just enough time to let it all sink in.</p>
            <a class="button button-gold" href="#temples">
              Choose a temple <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div class="hero-side-note">STONE, STORY &amp; STILLNESS <span>·</span> ANGKOR, CAMBODIA</div>
        </div>

        <section id="temples" class="temple-section">
          <div class="section-heading">
            <div>
              <span class="eyebrow"><span class="eyebrow-rule"></span> YOUR NEXT HOUR</span>
              <h2>Three doors into Angkor</h2>
            </div>
            <p>Choose the place that calls to you.<br />We’ll take it from here.</p>
          </div>

          <div class="temple-grid">
            <article v-for="(temple, index) in temples" :key="temple.id" class="temple-card">
              <div class="card-image-wrap">
                <img :src="temple.image" :alt="temple.name" class="card-image" :style="{ objectPosition: temple.id === 'ta-prohm' ? 'center 38%' : 'center' }" />
                <span class="card-number">0{{ index + 1 }}</span>
              </div>
              <div class="card-content">
                <span class="eyebrow card-eyebrow">{{ temple.place }}</span>
                <h3>{{ temple.name }}</h3>
                <p>{{ temple.intro }}</p>
                <button class="text-link" type="button" @click="chooseTemple(temple.id)">
                  Read the story <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          </div>
        </section>

        <footer class="home-footer">
          <span>MADE FOR THE CURIOUS, NOT THE CHECKLIST</span>
          <span>Take a breath. Look closer. <i>សួស្តី</i></span>
        </footer>
      </section>

      <section v-else-if="screen === 'story'" class="reading-screen">
        <button class="back-link" type="button" @click="goHome"><span aria-hidden="true">←</span> All temples</button>
        <div class="story-layout">
          <div class="story-image-wrap">
            <img class="story-image" :src="selectedTemple.image" :alt="selectedTemple.name" />
            <a class="photo-credit" :href="selectedTemple.imageCredit" target="_blank" rel="noreferrer">{{ selectedTemple.imageAttribution }} ↗</a>
          </div>
          <article class="story-copy">
            <span class="eyebrow"><span class="eyebrow-rule"></span> {{ selectedTemple.place }}</span>
            <h1>{{ selectedTemple.name }}</h1>
            <div class="read-time"><span aria-hidden="true">◷</span> 1 min read <span class="read-divider">·</span> A story for the curious</div>
            <div class="story-text">
              <p v-for="(paragraph, index) in selectedTemple.story" :key="index">{{ paragraph }}</p>
            </div>
            <button class="button button-green" type="button" @click="startQuiz">
              Take the quiz <span aria-hidden="true">→</span>
            </button>
            <span class="story-footnote">3 questions · No pressure, just discovery</span>
          </article>
        </div>
      </section>

      <section v-else-if="screen === 'quiz'" class="quiz-screen">
        <button class="back-link" type="button" @click="screen = 'story'"><span aria-hidden="true">←</span> Back to story</button>
        <div class="quiz-card">
          <div class="quiz-topline">
            <span class="eyebrow"><span class="eyebrow-rule"></span> {{ selectedTemple.name }}</span>
            <span class="question-count">Question {{ questionIndex + 1 }} <span>of 3</span></span>
          </div>
          <div class="progress-track" role="progressbar" :aria-valuenow="questionIndex + 1" aria-valuemin="1" aria-valuemax="3" :aria-label="`Question ${questionIndex + 1} of 3`">
            <span :style="{ width: `${((questionIndex + 1) / 3) * 100}%` }"></span>
          </div>
          <span class="question-kicker">A MOMENT TO REMEMBER</span>
          <h1>{{ currentQuestion.question }}</h1>
          <div class="answer-list">
            <button
              v-for="(choice, index) in currentQuestion.choices"
              :key="choice"
              class="answer-option"
              :class="{
                'is-selected': selectedAnswer === index,
                'is-correct': answers[questionIndex] && index === currentQuestion.answer,
                'is-incorrect': answers[questionIndex] && selectedAnswer === index && index !== currentQuestion.answer,
              }"
              type="button"
              :disabled="!!answers[questionIndex]"
              @click="selectedAnswer = index"
            >
              <span class="answer-letter">{{ String.fromCharCode(65 + index) }}</span>
              <span>{{ choice }}</span>
              <span v-if="answers[questionIndex] && index === currentQuestion.answer" class="answer-mark" aria-label="Correct">✓</span>
              <span v-else-if="answers[questionIndex] && selectedAnswer === index" class="answer-mark" aria-label="Incorrect">×</span>
            </button>
          </div>
          <div v-if="answers[questionIndex]" class="answer-feedback" :class="answers[questionIndex].correct ? 'feedback-correct' : 'feedback-incorrect'" role="status">
            <span class="feedback-icon">{{ answers[questionIndex].correct ? '✓' : '!' }}</span>
            <p><strong>{{ answers[questionIndex].correct ? 'That’s right.' : 'Not quite.' }}</strong> {{ currentQuestion.explanation }}</p>
          </div>
          <button v-if="!answers[questionIndex]" class="button button-green quiz-submit" type="button" :disabled="selectedAnswer === null" @click="confirmAnswer">
            Check answer <span aria-hidden="true">→</span>
          </button>
          <button v-else class="button button-green quiz-submit" type="button" @click="nextQuestion">
            {{ questionIndex === 2 ? 'See your results' : 'Next question' }} <span aria-hidden="true">→</span>
          </button>
        </div>
        <p class="quiz-note">Go with what you remember. Every answer is in the story.</p>
      </section>

      <section v-else class="results-screen">
        <span class="eyebrow"><span class="eyebrow-rule"></span> YOUR TEMPLE MOMENT</span>
        <div class="results-medallion" aria-hidden="true">
          <svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="52" />
            <path d="M35 74h50M41 74V51l19-18 19 18v23M51 74V58h18v16M33 51h54M60 33V24" />
          </svg>
        </div>
        <p class="results-score">You got <strong>{{ score }}</strong> out of 3</p>
        <h1>{{ score === 3 ? 'A story well remembered.' : score === 0 ? 'Every visit is a beginning.' : 'A few details to carry with you.' }}</h1>
        <p class="results-intro">{{ score === 3 ? `You found your way around ${selectedTemple.name}. That’s a little more of Angkor to take with you.` : `Every detail is another reason to look closer at ${selectedTemple.name}. Here are the moments to remember.` }}</p>
        <div v-if="score < 3" class="missed-list">
          <div v-for="(question, index) in selectedTemple.quiz" v-show="!answers[index]?.correct" :key="question.question" class="missed-answer">
            <span class="missed-icon" aria-hidden="true">↗</span>
            <p><span>{{ question.question }}</span><strong>{{ question.choices[question.answer] }}</strong></p>
          </div>
        </div>
        <div class="results-actions">
          <button class="button button-green" type="button" @click="startQuiz">Try again <span aria-hidden="true">↻</span></button>
          <button class="button button-outline" type="button" @click="exploreAnother">Explore another temple <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </main>
  </div>
</template>
