const photos = {
  market: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1000&q=85',
  shophouses: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85',
  river: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',
  pagoda: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85',
}

export const stops = [
  {
    id: 'market',
    order: 1,
    name: { en: 'Central Market', km: 'ផ្សារកណ្ដាល', fr: 'Marché central' },
    description: {
      en: 'Follow the calls and color into the covered aisles.',
      km: 'ដើរតាមសំឡេងហៅ និងពណ៌ចម្រុះចូលទៅក្នុងច្រកផ្សារ។',
      fr: 'Suivez les appels et les couleurs dans les allées couvertes.',
    },
    image: photos.market,
    notes: [
      'A covered market with stalls selling produce and household goods.',
      'Aisles carry overlapping conversations and calls from familiar vendors.',
      'Baskets pass between sellers and buyers.',
      'Daylight enters at the market entrances.',
    ],
    stories: {
      en: {
        text: 'At the market, the day arrives in small exchanges. A basket changes hands; a familiar vendor calls across the aisle; daylight slips in from the entrance and catches the colors of the produce. Household goods sit close by, part of the same everyday rhythm. There is no single thing to see here. Let your attention wander from stall to stall, and notice how many conversations can share one narrow passage.',
        lookFor: 'Notice how daylight from the entrances falls across the produce and the busy aisles.',
      },
      km: {
        text: 'នៅផ្សារ ថ្ងៃថ្មីចាប់ផ្ដើមតាមរយៈការផ្លាស់ប្ដូរតូចៗ។ កន្ត្រកមួយត្រូវបានប្រគល់ទៅដៃមួយទៀត សំឡេងអ្នកស្គាល់គ្នាហៅឆ្លងច្រក ហើយពន្លឺថ្ងៃចូលតាមមាត់ផ្សារ ប៉ះលើពណ៌ផ្លែឈើ និងបន្លែ។ របស់ប្រើប្រាស់ក្នុងផ្ទះក៏ដាក់នៅក្បែរនោះ ដោយស្ថិតក្នុងចង្វាក់ជីវិតប្រចាំថ្ងៃដូចគ្នា។ គ្មានវត្ថុតែមួយដែលអ្នកត្រូវសម្លឹងមើលទេ។ សូមឱ្យភ្នែករបស់អ្នកដើរពីតូបមួយទៅតូបមួយ ហើយសង្កេតមើលថា សំឡេងសន្ទនាច្រើនប៉ុណ្ណាអាចរួមរស់ក្នុងច្រកតូចមួយបាន។',
        lookFor: 'សង្កេតមើលពន្លឺថ្ងៃដែលចូលតាមមាត់ផ្សារ ហើយធ្លាក់លើផ្លែឈើ បន្លែ និងច្រកដែលមានមនុស្សអ៊ូអរ។',
      },
      fr: {
        text: 'Au marché, la journée commence par de petits échanges. Un panier passe de main en main, un vendeur familier appelle d’une allée à l’autre, et la lumière du jour entre par les portes pour éclairer les couleurs des fruits et légumes. Les articles ménagers occupent les étals voisins, dans le même rythme quotidien. Rien ne réclame à lui seul toute votre attention. Laissez votre regard aller d’un étal à l’autre et écoutez combien de conversations tiennent dans ce passage.',
        lookFor: 'Observez la lumière qui entre par les portes et tombe sur les étals et les allées animées.',
      },
    },
  },
  {
    id: 'shophouses',
    order: 2,
    name: { en: 'Heritage shophouse street', km: 'ផ្លូវផ្ទះល្វែងបែបបេតិកភណ្ឌ', fr: 'Rue des maisons-boutiques' },
    description: {
      en: 'Look up from the shops to the doors and balconies above.',
      km: 'ងើយមើលពីហាង ទៅកាន់ទ្វារ និងយ៉រនៅខាងលើ។',
      fr: 'Levez les yeux des boutiques vers les portes et balcons.',
    },
    image: photos.shophouses,
    notes: [
      'A narrow street lined with repeated shophouse façades.',
      'Painted doors and balconies sit above small businesses at street level.',
      'No construction dates or architects are documented in the notes.',
    ],
    stories: {
      en: {
        text: 'This street asks you to look twice: first at the small businesses close to the pavement, then above them at painted doors and balconies. The façades repeat, but each doorway gives the pattern a slightly different note. Everyday work and the details of the buildings share the same narrow street. Pause for a moment between one shop and the next. Notice how the street is used now: small businesses below, doors and balconies above.',
        lookFor: 'Compare the repeated façades, then pick out one painted door or balcony that changes the pattern.',
      },
      km: {
        text: 'ផ្លូវនេះអញ្ជើញឱ្យអ្នកមើលពីរដង៖ លើកទីមួយ សម្លឹងមើលអាជីវកម្មតូចៗនៅជិតចិញ្ចើមផ្លូវ ហើយបន្ទាប់មក ងើយមើលទ្វារដែលមានពណ៌ និងយ៉រនៅខាងលើ។ ផ្នែកខាងមុខអគារមានលក្ខណៈស្រដៀងគ្នា ប៉ុន្តែទ្វារនីមួយៗបន្ថែមភាពខុសគ្នាបន្តិច។ ការងារប្រចាំថ្ងៃ និងព័ត៌មានលម្អិតនៃអគាររស់នៅជាមួយគ្នាតាមផ្លូវតូចនេះ។ សូមឈប់មួយភ្លែតនៅចន្លោះហាងមួយនិងហាងបន្ទាប់។ សង្កេតមើលរបៀបប្រើប្រាស់ផ្លូវនេះសព្វថ្ងៃ៖ ហាងតូចៗនៅខាងក្រោម ទ្វារ និងយ៉រនៅខាងលើ។',
        lookFor: 'ប្រៀបធៀបផ្នែកខាងមុខអគារដែលស្រដៀងគ្នា រួចសង្កេតមើលទ្វារមានពណ៌ ឬយ៉រមួយដែលធ្វើឱ្យលំនាំនោះខុសប្លែក។',
      },
      fr: {
        text: 'Cette rue invite à regarder deux fois : d’abord les petits commerces près du trottoir, puis les portes peintes et les balcons au-dessus. Les façades se répètent, mais chaque entrée apporte une nuance différente. Le travail quotidien et les détails des bâtiments partagent la même rue étroite. Faites une pause entre deux boutiques. Observez la rue telle qu’elle est utilisée aujourd’hui : des commerces en bas, des portes et des balcons au-dessus.',
        lookFor: 'Comparez les façades qui se répètent, puis repérez une porte peinte ou un balcon qui rompt le motif.',
      },
    },
  },
  {
    id: 'river',
    order: 3,
    name: { en: 'Sangker Riverfront', km: 'មាត់ទន្លេសង្កែ', fr: 'Berges de la Sangker' },
    description: {
      en: 'Take a breath beside the water and watch the light change.',
      km: 'សម្រាកក្បែរទឹក ហើយមើលពន្លឺដែលប្រែប្រួល។',
      fr: 'Faites une pause près de l’eau et regardez la lumière changer.',
    },
    image: photos.river,
    notes: [
      'The Sangker River runs beside a riverside path and steps.',
      'Shade trees and places to sit line parts of the riverfront.',
      'People walk and pause by the water; its appearance shifts with the light.',
    ],
    stories: {
      en: {
        text: 'The river changes the pace of the walk. Along the path, steps bring you closer to the water; nearby, shade trees and places to sit make room for a pause. People pass, then settle for a moment by the bank. Watch the surface as the light moves across it. The view does not need a grand event to feel different from one minute to the next. Here, a little stillness becomes part of the route.',
        lookFor: 'Watch how the light changes on the water near the steps and the shaded places to sit.',
      },
      km: {
        text: 'ទន្លេធ្វើឱ្យល្បឿននៃការដើររបស់អ្នកយឺតចុះ។ តាមបណ្ដោយផ្លូវដើរ មានជណ្ដើរដែលនាំអ្នកទៅជិតទឹក ហើយដើមឈើផ្ដល់ម្លប់ និងកន្លែងអង្គុយសម្រាប់សម្រាក។ មនុស្សដើរកាត់ រួចឈប់មួយភ្លែតនៅមាត់ទន្លេ។ សូមមើលផ្ទៃទឹកនៅពេលពន្លឺរំកិលឆ្លងកាត់។ ទិដ្ឋភាពមិនចាំបាច់មានព្រឹត្តិការណ៍ធំទេ ក៏អាចផ្លាស់ប្ដូរពីមួយនាទីទៅមួយនាទីបានដែរ។ នៅទីនេះ ភាពស្ងប់ស្ងាត់បន្តិចក៏ក្លាយជាផ្នែកមួយនៃផ្លូវដើរ។',
        lookFor: 'មើលពន្លឺដែលប្រែប្រួលលើផ្ទៃទឹក ក្បែរជណ្ដើរ និងកន្លែងអង្គុយដែលមានម្លប់។',
      },
      fr: {
        text: 'La rivière ralentit le rythme de la balade. Le long du chemin, des marches vous rapprochent de l’eau ; des arbres offrent de l’ombre et quelques endroits permettent de s’asseoir. Des passants continuent leur route, d’autres s’arrêtent un instant sur la berge. Observez la surface lorsque la lumière la traverse. Nul grand événement n’est nécessaire pour que le paysage change d’une minute à l’autre. Ici, un peu de calme trouve naturellement sa place dans l’itinéraire.',
        lookFor: 'Observez la lumière qui change sur l’eau, près des marches et des endroits ombragés où s’asseoir.',
      },
    },
  },
  {
    id: 'pagoda',
    order: 4,
    name: { en: 'Neighborhood pagoda', km: 'វត្តក្នុងសង្កាត់', fr: 'Pagode du quartier' },
    description: {
      en: 'Step into the courtyard, notice the painted entrance, and take your time.',
      km: 'ចូលទៅក្នុងទីធ្លា សង្កេតមើលច្រកចូលដែលមានពណ៌ ហើយកុំប្រញាប់។',
      fr: 'Entrez dans la cour, remarquez l’entrée peinte et prenez votre temps.',
    },
    image: photos.pagoda,
    notes: [
      'A neighborhood pagoda has a painted entrance and a courtyard.',
      'Shade trees and benches offer places to pause.',
      'Visitors should follow any etiquette notices posted on site.',
    ],
    stories: {
      en: {
        text: 'At the neighborhood pagoda, the painted entrance leads into a courtyard with a different rhythm from the street outside. Shade trees and benches offer places to pause without needing to hurry on. Take a moment to notice the colors at the entrance, then the quieter space beyond it. This is a place people share, so let any posted guidance shape your visit. A gentle pause can be the most memorable part of a walk.',
        lookFor: 'Notice the painted entrance, then find a shady place to pause in the courtyard.',
      },
      km: {
        text: 'នៅវត្តក្នុងសង្កាត់ ច្រកចូលដែលមានពណ៌នាំទៅកាន់ទីធ្លា ដែលមានចង្វាក់ខុសពីផ្លូវខាងក្រៅ។ ដើមឈើផ្ដល់ម្លប់ និងកៅអីមានកន្លែងឱ្យអ្នកឈប់សម្រាកដោយមិនបាច់ប្រញាប់។ សូមចំណាយពេលមួយភ្លែតសង្កេតពណ៌នៅច្រកចូល រួចមើលទៅកាន់ទីធ្លាដែលស្ងប់ជាងមុន។ ទីនេះជាកន្លែងសម្រាប់មនុស្សគ្រប់គ្នា ដូច្នេះសូមអនុវត្តតាមសេចក្ដីណែនាំដែលបានដាក់នៅទីតាំង។ ការឈប់សម្រាកដោយស្ងប់ស្ងាត់ អាចក្លាយជាពេលវេលាដែលចងចាំបំផុតក្នុងដំណើរដើរ។',
        lookFor: 'សង្កេតមើលច្រកចូលដែលមានពណ៌ រួចរកកន្លែងមានម្លប់មួយដើម្បីសម្រាកក្នុងទីធ្លា។',
      },
      fr: {
        text: 'À la pagode du quartier, l’entrée peinte ouvre sur une cour dont le rythme diffère de celui de la rue. Des arbres procurent de l’ombre et des bancs invitent à s’arrêter sans se presser. Prenez le temps de regarder les couleurs de l’entrée, puis l’espace plus calme derrière. Ce lieu est partagé : laissez les consignes affichées guider votre visite. Une pause toute simple peut devenir le souvenir le plus marquant d’une promenade.',
        lookFor: 'Remarquez l’entrée peinte, puis trouvez un coin ombragé où faire une pause dans la cour.',
      },
    },
  },
]
