export const categories = ['Greetings', 'Transport', 'Food', 'Shopping', 'Hotels', 'Getting help']

function entry(id, category, en, km, say, variations, tip = '') {
  return { id, category, en, km, say, variations, tip }
}

export const phrases = [
  entry('hotel', 'Transport', 'Can you take me to my hotel?', 'អាចជូនខ្ញុំទៅសណ្ឋាគារខ្ញុំបានទេ?', 'aach joon khnyom tov san-thaa-kia khnyom baan tay', ['Take me to my hotel please', 'Please take me to my hotel', 'Can you drive me to my hotel?', 'Take me to my hotel'], 'Show the driver your hotel name or a pin on the map as you ask.'),
  entry('price', 'Shopping', 'How much is this?', 'នេះថ្លៃប៉ុន្មាន?', 'nih thlai pon-maan', ['What does this cost?', 'How much does this cost?', 'What is the price of this?', 'How much is it?'], 'Point to the item you mean while asking the price.'),
  entry('thanks', 'Greetings', 'Thank you.', 'អរគុណ។', 'aw-kun', ['Thanks', 'Thank you so much', 'Many thanks'], 'A smile and a small nod go well with this everyday thank-you.'),
  entry('hello', 'Greetings', 'Hello.', 'ជម្រាបសួរ។', 'jum-riap soo-a', ['Hi', 'Hello there', 'Good day'], 'Use this polite greeting when meeting someone for the first time.'),
  entry('goodbye', 'Greetings', 'Goodbye.', 'ជម្រាបលា។', 'jum-riap lia', ['Bye', 'Good bye', 'Farewell']),
  entry('excuse-me', 'Greetings', 'Excuse me.', 'សូមទោស។', 'sohm tohs', ['Pardon me', 'I am sorry', "I'm sorry", 'Sorry'], 'Use this before asking a stranger a question or to apologize.'),
  entry('welcome', 'Greetings', 'You’re welcome.', 'មិនអីទេ។', 'min ey tay', ['You are welcome', 'No problem'], 'Say this in response to someone thanking you.'),
  entry('how-are-you', 'Greetings', 'How are you?', 'សុខសប្បាយទេ?', 'sok sap-baay tay', ['How are you doing?', 'Are you doing well?']),
  entry('stop-here', 'Transport', 'Please stop here.', 'សូមឈប់ត្រង់នេះ។', 'sohm chhop trong nih', ['Stop here please', 'Let me out here', 'Pull over here']),
  entry('fare', 'Transport', 'How much is the fare?', 'ថ្លៃជិះប៉ុន្មាន?', 'thlai jih pon-maan', ['How much is the ride?', 'How much for the tuk tuk?', 'What is the fare?'], 'Agree on the fare with your driver before you set off.'),
  entry('turn-left', 'Transport', 'Please turn left.', 'សូមបត់ឆ្វេង។', 'sohm bot chhveng', ['Turn left', 'Go left', 'Take a left']),
  entry('turn-right', 'Transport', 'Please turn right.', 'សូមបត់ស្តាំ។', 'sohm bot sdam', ['Turn right', 'Go right', 'Take a right']),
  entry('go-straight', 'Transport', 'Please go straight.', 'សូមទៅត្រង់។', 'sohm tov trong', ['Go straight ahead', 'Keep going straight', 'Straight ahead']),
  entry('water', 'Food', 'One bottle of water, please.', 'សុំទឹកមួយដប។', 'som teuk muoy dop', ['Can I have a bottle of water?', 'A bottle of water please', 'Can I get a bottle of water?']),
  entry('menu', 'Food', 'May I see the menu?', 'សុំមើលម៉ឺនុយបន្តិចបានទេ?', 'som meul meu-nuy bon-tech baan tay', ['Can I see the menu?', 'Menu please', 'May I have the menu?']),
  entry('bill', 'Food', 'The bill, please.', 'សុំគិតលុយ។', 'som kit luy', ['Can I have the bill?', 'Check please', 'Can we have the check?', 'Can I pay the bill?']),
  entry('no-chili', 'Food', 'No chili, please.', 'សូមកុំដាក់ម្ទេស។', 'sohm kom dak mteh', ['Please leave out the chili', 'No chilli please', 'Please do not add chili']),
  entry('delicious', 'Food', 'This is delicious.', 'នេះឆ្ងាញ់ណាស់។', 'nih chhnganh nah', ['This tastes great', 'The food is delicious', 'This is really tasty']),
  entry('no-ice', 'Food', 'No ice, please.', 'សូមកុំដាក់ទឹកកក។', 'sohm kom dak teuk kawk', ['Without ice please', 'Please leave out the ice', 'No ice']),
  entry('discount', 'Shopping', 'Could you lower the price?', 'អាចបញ្ចុះថ្លៃបន្តិចបានទេ?', 'aach ban-choh thlai bon-tech baan tay', ['Can you give me a discount?', 'Can you reduce the price?', 'Could you make it cheaper?'], 'Use this politely at a market stall when discussing the price.'),
  entry('take-this', 'Shopping', 'I’ll take this one.', 'ខ្ញុំយកមួយនេះ។', 'khnyom yok muoy nih', ['I will take this one', "I'll buy this one", 'I would like this one']),
  entry('no-bag', 'Shopping', 'I don’t need a bag.', 'ខ្ញុំមិនត្រូវការថង់ទេ។', 'khnyom min trov-kaa thong tay', ['No bag please', 'I do not need a bag', 'No shopping bag']),
  entry('pay-card', 'Shopping', 'Can I pay by card?', 'អាចបង់ប្រាក់ដោយកាតបានទេ?', 'aach bong praak daoy kaat baan tay', ['Do you accept credit cards?', 'Can I use my card?', 'Do you take cards?']),
  entry('receipt', 'Shopping', 'May I have a receipt?', 'សុំវិក្កយបត្រមួយបានទេ?', 'som vik-ka-ya-bat muoy baan tay', ['A receipt please', 'Can I get a receipt?', 'Could I have a receipt?']),
  entry('room', 'Hotels', 'Do you have a room available?', 'មានបន្ទប់ទំនេរទេ?', 'mian bon-top tom-nay tay', ['Do you have any rooms?', 'Is there a room available?', 'Do you have a free room?']),
  entry('nightly-rate', 'Hotels', 'How much is one night?', 'មួយយប់ថ្លៃប៉ុន្មាន?', 'muoy yup thlai pon-maan', ['What is the room rate?', 'How much per night?', 'How much is a room for one night?']),
  entry('wifi', 'Hotels', 'What is the Wi-Fi password?', 'លេខសម្ងាត់វ៉ាយហ្វាយជាអ្វី?', 'layk sam-ngaat waay-faay jia a-vey', ['What is the wifi password?', 'Wifi password please', 'Can I have the Wi-Fi password?']),
  entry('towel', 'Hotels', 'May I have another towel?', 'សុំកន្សែងមួយទៀតបានទេ?', 'som kon-saeng muoy tiat baan tay', ['Can I get another towel?', 'An extra towel please', 'Could I have one more towel?']),
  entry('checkout-time', 'Hotels', 'What time is checkout?', 'ត្រូវចេញពីបន្ទប់ម៉ោងប៉ុន្មាន?', 'trov chenh pii bon-top maong pon-maan', ['When do I need to check out?', 'When is checkout?', 'What time is check out?']),
  entry('booking', 'Hotels', 'I have booked a room.', 'ខ្ញុំបានកក់បន្ទប់រួចហើយ។', 'khnyom baan kok bon-top ruoch haey', ['I have a room reservation', 'I booked a room', 'I have a hotel reservation']),
  entry('help', 'Getting help', 'Can you help me?', 'អាចជួយខ្ញុំបានទេ?', 'aach juoy khnyom baan tay', ['Please help me', 'I need some help', 'Could you help me?']),
  entry('toilet', 'Getting help', 'Where is the bathroom?', 'បន្ទប់ទឹកនៅឯណា?', 'bon-top teuk nov ae-naa', ['Where is the toilet?', 'Where is the restroom?', "Where's the bathroom?"]),
  entry('slower', 'Getting help', 'Please speak slowly.', 'សូមនិយាយយឺតៗ។', 'sohm ni-yiay yeut-yeut', ['Could you speak more slowly?', 'Please speak slower', 'Can you talk more slowly?']),
  entry('repeat', 'Getting help', 'Could you say that again?', 'អាចនិយាយម្តងទៀតបានទេ?', 'aach ni-yiay mdong tiat baan tay', ['Please repeat that', 'Can you repeat that?', 'Say that again please']),
  entry('lost', 'Getting help', 'I’m lost.', 'ខ្ញុំវង្វេងផ្លូវ។', 'khnyom vong-veng phlov', ['I am lost', 'I have lost my way', "I can't find my way"]),
  entry('english', 'Getting help', 'Do you speak English?', 'ចេះនិយាយភាសាអង់គ្លេសទេ?', 'cheh ni-yiay phia-saa ong-klayh tay', ['Can you speak English?', 'Do you know English?']),
]

export function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/['’]/gu, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()
}

const filler = new Set('a am an any are as at be by can could do does for from get have how i in is it me my of on one please that the there this to we what where with would you your'.split(' '))
const keywords = text => new Set(normalize(text).split(' ').filter(word => word && !filler.has(word)))
const index = phrases.map(phrase => {
  const aliases = [phrase.en, phrase.km, ...phrase.variations].map(normalize)
  return { phrase, aliases, terms: aliases.map(keywords) }
})

export function matchPhrase(query) {
  const input = normalize(query)
  const exact = index.find(item => item.aliases.includes(input))
  if (exact) return { exact: exact.phrase, nearby: [] }

  // A shared opening such as "how much" can refer to an item, a ride, or a room.
  if (input.split(' ').length > 1) {
    const starts = index.filter(item => item.aliases.some(alias => alias.startsWith(input + ' ')))
    if (starts.length) return { exact: null, nearby: starts.slice(0, 5).map(item => item.phrase) }
  }

  // Only curated aliases translate directly. A partial match always needs confirmation.
  const terms = keywords(input)
  const nearby = []
  for (const item of index) {
    let score = 0
    for (const alias of item.terms) {
      const overlap = [...terms].filter(word => alias.has(word)).length
      if (overlap && overlap / terms.size >= 0.7) {
        score = Math.max(score, overlap / Math.max(terms.size, alias.size))
      }
    }
    if (score) nearby.push({ phrase: item.phrase, score })
  }
  nearby.sort((a, b) => b.score - a.score)
  return { exact: null, nearby: nearby.slice(0, 5).map(match => match.phrase) }
}
