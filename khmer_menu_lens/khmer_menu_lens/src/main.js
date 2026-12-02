import { createApp, ref, nextTick, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import './style.css'

const khmer = {
  "CAMBODIA TRAVEL COMPANION": "ដៃគូធ្វើដំណើរនៅកម្ពុជា",
  "Explore a sample menu or upload a photo of your own.": "សាកល្បងមើលបញ្ជីមុខម្ហូបគំរូ ឬបញ្ចូលរូបថតរបស់អ្នក។",
  "Upload a menu": "បញ្ចូលរូបថតបញ្ជីមុខម្ហូប",
  "Try a sample menu": "សាកល្បងបញ្ជីមុខម្ហូបគំរូ",
  "Start over": "ចាប់ផ្ដើមឡើងវិញ",
  "Show English translation": "បង្ហាញការបកប្រែជាភាសាអង់គ្លេស",
  "Photo preview only. Try the sample menu to see a translation.": "នេះជារូបថតសម្រាប់មើលតែប៉ុណ្ណោះ។ សូមសាកល្បងបញ្ជីមុខម្ហូបគំរូ ដើម្បីមើលការបកប្រែ។",
  "Sample Khmer menu": "បញ្ជីមុខម្ហូបខ្មែរគំរូ",
  "Your menu photo": "រូបថតបញ្ជីមុខម្ហូបរបស់អ្នក",
  "Selected menu photo": "រូបថតបញ្ជីមុខម្ហូបដែលបានជ្រើសរើស",
  "Choose an image file to preview.": "សូមជ្រើសរើសឯកសាររូបភាព។",
  "This image could not be displayed. Choose another photo.": "មិនអាចបង្ហាញរូបភាពនេះបានទេ។ សូមជ្រើសរើសរូបថតផ្សេង។",
  "English": "ភាសាអង់គ្លេស",
  "Khmer": "ភាសាខ្មែរ"
}

const dishes = [
  ['បាយឆាសាច់មាន់','Chicken fried rice','Rice stir-fried with chicken.','១០,០០០៛'],
  ['គុយទាវសាច់គោ','Beef noodle soup','Rice noodles served in broth with beef.','១២,០០០៛'],
  ['កាហ្វេទឹកដោះគោទឹកកក','Iced coffee with milk','Coffee served cold with milk and ice.','៥,០០០៛']
]
createApp({
  setup() {
    const language = ref(document.documentElement.lang)
    function setLanguage(value) {
      document.documentElement.lang = value
      language.value = value
    }
    const t = key => language.value === 'km' ? khmer[key] : key
    const mode = ref('home'), translated = ref(false), photo = ref(''), picker = ref(null), error = ref('')
    function reset(next = 'home') {
      if (photo.value) URL.revokeObjectURL(photo.value)
      photo.value = ''
      translated.value = false
      error.value = ''
      picker.value.value = ''
      mode.value = next
      if (next === 'sample') focusResult()
    }
    function focusResult() {
      nextTick(() => document.querySelector('.result')?.focus())
    }
    function upload(event) {
      const file = event.target.files[0]
      if (!file) return
      reset()
      if (!file.type.startsWith('image/')) { error.value = 'Choose an image file to preview.'; return }
      photo.value = URL.createObjectURL(file)
      mode.value = 'photo'
      focusResult()
    }
    onBeforeUnmount(() => { if (photo.value) URL.revokeObjectURL(photo.value) })
    return { language, setLanguage, t, dishes, mode, translated, photo, picker, error, reset, upload }
  },
  template: `
  <header><div class="brand"><span class="mark" aria-hidden="true">ក</span> Khmer Menu Lens</div><select class="language-select" :aria-label="language === 'en' ? 'Interface language' : 'ភាសាបង្ហាញ'" :value="language" @change="setLanguage($event.target.value)">
    <option value="en" lang="en">English</option>
    <option value="km" lang="km">ភាសាខ្មែរ</option>
  </select></header>
  <main><section class="hero"><div class="intro"><p class="eyebrow">{{t('CAMBODIA TRAVEL COMPANION')}}</p><h1 v-if="language === 'km'">អានបញ្ជីមុខម្ហូបខ្មែរ <em>ជាភាសាអង់គ្លេស</em></h1><h1 v-else>Read a Khmer<br>menu in <em>English</em></h1><p class="lead">{{t('Explore a sample menu or upload a photo of your own.')}}</p>
  <div class="actions"><button @click="picker.click()"><span aria-hidden="true">↑</span> {{t('Upload a menu')}}</button><button class="outline" @click="reset('sample')">{{t('Try a sample menu')}}</button></div>
  <input hidden ref="picker" type="file" accept="image/*" @change="upload"><p v-if="error" role="alert">{{t(error)}}</p></div>
  <div class="art" aria-hidden="true"><div class="ticket"><div class="tickethead">✦ &nbsp; CAMBODIA &nbsp; ✦</div><strong lang="km">បញ្ជីមុខម្ហូប</strong><div class="menutitle">M E N U</div><div class="line" v-for="dish in dishes"><span>{{dish[0]}}</span><i></i>{{dish[3]}}</div><div class="ornament">✧ ─── ✦ ─── ✧</div></div><div class="stamp">KHMER<br><b>ខ្មែរ</b><br>MENU LENS</div></div></section>
  <section v-if="mode !== 'home'" class="result" tabindex="-1"><div class="sectionhead"><h2>{{t(mode === 'sample' ? 'Sample Khmer menu' : 'Your menu photo')}}</h2><button class="outline" @click="reset()">{{t('Start over')}}</button></div>
  <template v-if="mode === 'sample'"><div class="row" v-for="dish in dishes" lang="km"><span>{{dish[0]}}</span><strong>{{dish[3]}}</strong></div><button v-if="!translated" @click="translated=true">{{t('Show English translation')}}</button><div v-else class="cards"><article v-for="dish in dishes" :key="dish[0]">
    <div class="english-section" lang="en">
      <span class="language-label" :lang="language">English</span>
      <h3>{{dish[1]}}</h3>
      <p>{{dish[2]}}</p>
    </div>
    <div class="khmer-section" lang="km">
      <span class="language-label" :lang="language">{{t('Khmer')}}</span>
      <p>{{dish[0]}}</p>
      <strong>{{dish[3]}}</strong>
    </div>
  </article></div></template>
  <template v-else><p>{{t('Photo preview only. Try the sample menu to see a translation.')}}</p><img :src="photo" :alt="t('Selected menu photo')" @error="error='This image could not be displayed. Choose another photo.'"></template></section></main>
  <footer><span>Khmer Menu Lens</span><span>{{language === 'en' ? 'Cambodia' : 'កម្ពុជា'}}</span></footer>`
}).mount('#app')

