export const storyInstruction =
  'Write a warm, plain-language story in the selected language using only the seller’s notes. Explain how the item was made and include one personal detail if it was supplied. Leave out missing details. Never invent a quote, certification, cultural claim, or maker background.'

export const products = [
  {
    slug: 'handwoven-krama',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: { en: 'Close view of a handwoven textile', km: 'ក្រណាត់ត្បាញដោយដៃ' },
    name: { en: 'Handwoven krama', km: 'ក្រមាត្បាញដោយដៃ' },
    maker: { en: 'Dara Sok', km: 'ដារ៉ា សុខ' },
    location: { en: 'Siem Reap', km: 'សៀមរាប' },
    materials: { en: 'Cotton yarn.', km: 'អំបោះកប្បាស។' },
    steps: {
      en: 'Cotton yarn is woven on a floor loom. The finished cloth is checked, then each fringe is knotted by hand.',
      km: 'អំបោះកប្បាសត្រូវបានត្បាញលើកីជើង។ ក្រណាត់ដែលរួចរាល់ត្រូវបានពិនិត្យ ហើយចុងសរសៃនីមួយៗត្រូវបានចងដោយដៃ។',
    },
    note: {
      en: 'I like to take a quiet walk by the river before I begin work.',
      km: 'ខ្ញុំចូលចិត្តដើរលេងក្បែរមាត់ទន្លេយ៉ាងស្ងប់ស្ងាត់ មុនពេលចាប់ផ្ដើមធ្វើការ។',
    },
    makerAbout: {
      en: 'Dara Sok is a demo maker profile from Siem Reap. The seller notes for this piece describe cotton yarn, a floor loom and hand-knotted fringes.',
      km: 'ដារ៉ា សុខ ជាប្រវត្តិរូបអ្នកផលិតគំរូនៅសៀមរាប។ ព័ត៌មានពីអ្នកលក់សម្រាប់ស្នាដៃនេះរៀបរាប់ពីអំបោះកប្បាស កីជើង និងចុងសរសៃដែលចងដោយដៃ។',
    },
    story: {
      en: [
        'This krama begins with cotton yarn, drawn into a steady pattern on a floor loom. Row by row, the threads become a length of cloth, woven by hand.',
        'When the weaving is done, the cloth is checked and its fringes are knotted one by one. The small finish at each edge is part of the making, too.',
        'Dara Sok’s seller note shares a simple detail from the workday: a quiet walk by the river before work begins. This demo profile is fictional.',
      ],
      km: [
        'ក្រមានេះចាប់ផ្ដើមពីអំបោះកប្បាស ដែលត្រូវបានរៀបជាលំនាំនៅលើកីជើង។ ម្ដងមួយជួរៗ សរសៃអំបោះក្លាយជាក្រណាត់មួយផ្ទាំងដែលត្បាញដោយដៃ។',
        'ពេលត្បាញរួច ក្រណាត់ត្រូវបានពិនិត្យ ហើយចុងសរសៃត្រូវបានចងម្ដងមួយៗ។ ការបញ្ចប់តូចៗនៅគែមក៏ជាផ្នែកមួយនៃការធ្វើផងដែរ។',
        'សារពីអ្នកលក់របស់ដារ៉ា សុខ រៀបរាប់ពីព័ត៌មានតូចមួយក្នុងថ្ងៃធ្វើការ៖ ការដើរលេងក្បែរមាត់ទន្លេយ៉ាងស្ងប់ស្ងាត់មុនពេលចាប់ផ្ដើមការងារ។ ប្រវត្តិរូបគំរូនេះជារឿងប្រឌិត។',
      ],
    },
    sellerNotes: {
      productName: 'Handwoven krama',
      makerName: 'Dara Sok',
      location: 'Siem Reap',
      materials: 'Cotton yarn.',
      productionSteps: 'Woven on a floor loom; cloth checked; fringes knotted by hand.',
      personalNote: 'I like to take a quiet walk by the river before I begin work.',
    },
  },
  {
    slug: 'palm-leaf-basket',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85',
    imageAlt: { en: 'Woven natural-fibre basket', km: 'កន្ត្រកសរសៃធម្មជាតិដែលត្បាញរួច' },
    name: { en: 'Woven palm-leaf basket', km: 'កន្ត្រកត្បាញពីស្លឹកត្នោត' },
    maker: { en: 'Srey Mom', km: 'ស្រីមុំ' },
    location: { en: 'Kampong Cham', km: 'កំពង់ចាម' },
    materials: { en: 'Palm leaves.', km: 'ស្លឹកត្នោត។' },
    steps: {
      en: 'The leaves are cleaned, dried in the sun and split into strips. The maker weaves a coiled base, builds up the sides and folds the rim over.',
      km: 'ស្លឹកត្នោតត្រូវបានសម្អាត ហាលថ្ងៃ និងហែកជាសរសៃ។ អ្នកផលិតត្បាញបាតជារង្វង់ បន្តត្បាញជញ្ជាំងឡើងលើ ហើយបត់គែម។',
    },
    note: {
      en: 'At home, I keep lemons in a basket like this.',
      km: 'នៅផ្ទះ ខ្ញុំដាក់ក្រូចឆ្មារក្នុងកន្ត្រកបែបនេះ។',
    },
    makerAbout: {
      en: 'Srey Mom is a demo maker profile from Kampong Cham. The seller notes describe palm leaves prepared and woven by hand.',
      km: 'ស្រីមុំ ជាប្រវត្តិរូបអ្នកផលិតគំរូនៅកំពង់ចាម។ ព័ត៌មានពីអ្នកលក់រៀបរាប់ពីស្លឹកត្នោតដែលត្រូវបានរៀបចំ និងត្បាញដោយដៃ។',
    },
    story: {
      en: [
        'Palm leaves are cleaned, left to dry in the sun, then split into strips. These are the materials Srey Mom uses to begin this basket.',
        'The weaving starts with a coiled base. The sides rise from it, and the rim is folded over to finish the shape. Each step uses the prepared leaves by hand.',
        'Srey Mom’s seller note brings the basket home: she keeps lemons in one like this. This maker profile is fictional demo data.',
      ],
      km: [
        'ស្លឹកត្នោតត្រូវបានសម្អាត ហាលថ្ងៃឱ្យស្ងួត រួចហែកជាសរសៃ។ នេះជាសម្ភារៈដែលស្រីមុំប្រើដើម្បីចាប់ផ្ដើមធ្វើកន្ត្រកនេះ។',
        'ការត្បាញចាប់ផ្ដើមពីបាតជារង្វង់។ ជញ្ជាំងត្រូវបានត្បាញឡើងពីបាត ហើយគែមត្រូវបានបត់ដើម្បីបញ្ចប់រូបរាង។ ជំហាននីមួយៗប្រើស្លឹកដែលបានរៀបចំដោយដៃ។',
        'សារពីអ្នកលក់របស់ស្រីមុំធ្វើឱ្យកន្ត្រកនេះកាន់តែជិតស្និទ្ធ៖ គាត់ដាក់ក្រូចឆ្មារក្នុងកន្ត្រកបែបនេះនៅផ្ទះ។ ប្រវត្តិរូបអ្នកផលិតនេះជាទិន្នន័យគំរូប្រឌិត។',
      ],
    },
    sellerNotes: {
      productName: 'Woven palm-leaf basket',
      makerName: 'Srey Mom',
      location: 'Kampong Cham',
      materials: 'Palm leaves.',
      productionSteps: 'Leaves cleaned, sun-dried and split; a coiled base woven; sides raised; rim folded over.',
      personalNote: 'At home, I keep lemons in a basket like this.',
    },
  },
  {
    slug: 'ceramic-cup',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85',
    imageAlt: { en: 'Handmade ceramic cup on a pottery work surface', km: 'ពែងសេរ៉ាមិចធ្វើដោយដៃ' },
    name: { en: 'Ceramic cup', km: 'ពែងសេរ៉ាមិច' },
    maker: { en: 'Sopheak Chan', km: 'សុភ័ក្ត្រ ចាន់' },
    location: { en: 'Kampong Chhnang', km: 'កំពង់ឆ្នាំង' },
    materials: { en: 'Clay and glaze.', km: 'ដីឥដ្ឋ និងទឹកកញ្ចក់។' },
    steps: {
      en: 'The clay is shaped on a pottery wheel, left to dry, then fired in a kiln. A glaze is applied before the final firing.',
      km: 'ដីឥដ្ឋត្រូវបានបង្កើតរូបរាងលើកង់ស្មូន ទុកឱ្យស្ងួត រួចដុតក្នុងឡ។ ទឹកកញ្ចក់ត្រូវបានលាបមុនដុតលើកចុងក្រោយ។',
    },
    note: {
      en: 'After work, I make tea in a cup like this.',
      km: 'ក្រោយពីធ្វើការ ខ្ញុំឆុងតែក្នុងពែងបែបនេះ។',
    },
    makerAbout: {
      en: 'Sopheak Chan is a demo maker profile from Kampong Chhnang. The seller notes describe clay shaped on a pottery wheel and fired in a kiln.',
      km: 'សុភ័ក្ត្រ ចាន់ ជាប្រវត្តិរូបអ្នកផលិតគំរូនៅកំពង់ឆ្នាំង។ ព័ត៌មានពីអ្នកលក់រៀបរាប់ពីដីឥដ្ឋដែលបង្កើតរូបរាងលើកង់ស្មូន និងដុតក្នុងឡ។',
    },
    story: {
      en: [
        'For this cup, Sopheak Chan shapes clay on a pottery wheel. It is left to dry before it goes into a kiln for its first firing.',
        'Next comes a layer of glaze, followed by a final firing. Those steps turn the shaped clay into the finished ceramic cup described in the seller’s notes.',
        'There is a personal use for the form, too: Sopheak’s note says tea is made in a cup like this after work. This profile is fictional demo data.',
      ],
      km: [
        'សម្រាប់ពែងនេះ សុភ័ក្ត្រ ចាន់ បង្កើតរូបរាងដីឥដ្ឋលើកង់ស្មូន។ ដីត្រូវបានទុកឱ្យស្ងួត មុនពេលដាក់ចូលឡដុតលើកដំបូង។',
        'បន្ទាប់មក គេបន្ថែមស្រទាប់ទឹកកញ្ចក់ ហើយដុតម្ដងទៀត។ ជំហានទាំងនេះធ្វើឱ្យដីឥដ្ឋដែលបានបង្កើតរូបរាងក្លាយជាពែងសេរ៉ាមិចដែលរួចរាល់ ដូចបានរៀបរាប់ក្នុងព័ត៌មានពីអ្នកលក់។',
        'ក៏មានការប្រើប្រាស់ផ្ទាល់ខ្លួនផងដែរ៖ សាររបស់សុភ័ក្ត្រ ប្រាប់ថា គាត់ឆុងតែក្នុងពែងបែបនេះក្រោយពីធ្វើការ។ ប្រវត្តិរូបនេះជាទិន្នន័យគំរូប្រឌិត។',
      ],
    },
    sellerNotes: {
      productName: 'Ceramic cup',
      makerName: 'Sopheak Chan',
      location: 'Kampong Chhnang',
      materials: 'Clay and glaze.',
      productionSteps: 'Clay shaped on a pottery wheel, dried, fired in a kiln, glazed, then fired again.',
      personalNote: 'After work, I make tea in a cup like this.',
    },
  },
]
