
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 0,
    "status": 301,
    "redirectTo": "/calendar-2027/september",
    "route": "/september-2027"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dbyw54vK.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CIp9Ae1P.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIp9Ae1P.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CgEukHzu.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIaxCsjl.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-VArIKN76.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CT0z_ZGR.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4X2ZAal.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NnaQiauv.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-cWOoYP3G.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIszjEh4.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/private-tours-your-trip-your-rules/describe"
  },
  {
    "renderMode": 2,
    "redirectTo": "/private-tours-your-trip-your-rules/describe",
    "route": "/3122-2"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNW88k_H.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCmspZxC.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BL8PsmJN.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCmspZxC.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CjZodwP-.js",
      "chunk-D6cfR8GE.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXPzv3r8.js",
      "chunk-D87eGaUG.js",
      "chunk-LLj0VrUf.js",
      "chunk-B8gUkEf1.js",
      "chunk-Bbrq6kIj.js"
    ],
    "route": "/the-complete-visitor-guide-to-rila-monastery"
  },
  {
    "renderMode": 2,
    "route": "/not-yet-but-soon"
  },
  {
    "renderMode": 2,
    "route": "/omaya-travel-license"
  },
  {
    "renderMode": 2,
    "route": "/privacy-policy"
  },
  {
    "renderMode": 2,
    "route": "/cookie-policy"
  },
  {
    "renderMode": 2,
    "route": "/termsconditions"
  },
  {
    "renderMode": 0,
    "route": "/standarten-formulyar"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-p3Na_f8w.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: 'cf492b2b3427941b81da1224532f457c24382463d61e069b92d293cdb129ea96', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'eca4773790cd9c2c1b3c73e0bdd32db958472a240047713425303492d5eee45f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: '32428d0314d1a41326797a2b9b342e120475ae7e91db68a02ba5d88673be58fc', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: '0b8e07cfe203d680c310ee783f75d0364703beb9ba69d1dce6a113ebb4b4a1be', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: 'b3ffc10b521f01e1ec7d2b12762e51322c53dc723518aed1eb64414467815f84', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '17d6224f4121889284c03725b01e130957e35b868c0ea64b044e908c4d13e7c3', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'e2515e50df41afae4b3eeeb94946ea9e5a38489117a202b96172ddbeef900fd4', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '63858d16d815aba3263e15f755ca0d2a3a65ed875ce44b178a8e515782ccabbc', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '93404ea4400b33b229e465c556799cf21531af71562260e35acf457ef7b84765', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'a739f02bd7d93c8f2fbdad3a4c88fb95f469f441912e52424143e321eefaca4b', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: '5f8501cf1556119b5bbec479f53bd14f4f63ebe2ba6ce314681993eb3287fb56', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '6a8a9556b7934e1f0fa11bf73bbc6193634ad9ca0720c51b8b922a7c76f6761a', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '76a4ce7ed35f2913afb4181de398e8a3f9a5f41c741248fdb91d669dd75db836', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: '8cad0e2e75f0015fa313bf180060d6d01f99486b5977d611aa85647e4444411b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: 'ecbc2e8bee6bd69f6e0875c49ebbccbded5b8411631f15a663ea91b5d6e376b5', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '349140a66a8aa5ee75222a84ca058a13bb581c96f38ac324ceb82e8946abf7b3', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '789fc121793f980eed31ea21f56c74271356bb9617202e291ff36862c17faa53', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '0f98489ebbbe92ddb4f8029ab0e4739cef18609bc76ad32166521b0ac78fc62c', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'c36a425008b40ebeb4c89285c53dbc6e0150b2687ef3af1776e6fda5730f9d1a', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '8697a073dbcf75deb7b4135360c3ba201e090e769e303dda39c80761dcedad15', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '931d7971d23c7dc176ad38b8671ff7ffa72c87156e57f4158307ecded53267a6', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '31d30bd7be68b7f457c7973acd498f8b95647738f363f07f21d4a3565c08d905', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '84cd323a85866f87f1cdcbefd3cda4ea34773332043418c942a160466b99aa8d', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: 'da3df40e8076db32719b42ae213a4eecdd82d89bd8e98a3e7f016ac85aa7bcb7', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '7258707e7b4bb23c3479be29aa7d765b8c75565314e8eb956935e9e48bcdc543', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: 'c9af801b38c3c29b12e07b4eab5608ad39b7e9e28d4c4caca5ed9c31966c2207', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: '2a2bdfbba1308421eb32e6db611321b3df7c570be07420b68a224666cbb76a8a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153545, hash: '0101efe24fb98cda0d34e79e3bf657dedb83366f607a3904f3e33caf201e8e3d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152909, hash: '8f44681f7c5b47a041cdce335fe89ca7709954d18d1b5a2cb2400e2c7324bbb6', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148400, hash: '1085b8299eaaaac070c557494bf497eb27e70cb455c62b9f475ad0d03f4f344a', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151789, hash: '8947d1470ca180c61a92d3e8cdce93d72ce8dcf9f70c314bae551885621ce8a7', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148774, hash: '30efc94c74ba70b55eddb7a024ea25c82dc7935072d20e5afb38490278c07e9a', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: '10afdb9511e45b243533664106407d581ab900286addde027bee8465dbd8bf8a', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: 'bb8171b74042ed0da9867c139d1952d5e1ca2a451585a9088fbd227365f087b1', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '2078967639dc93398717bcbcc64138eb7e572d712cdc88fa130264224738689f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: '5fcd50e1a14646e8e5e4b8ebb84e116ba5af356a57b4d0982ef214ad1a0bcf72', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: 'b358433b5def5eed3743ee150b6fc4373d1dd983cafd65ecaedfff7286fa04fb', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144586, hash: 'df47d303c5549447fe84bbcd1f7ca73fd9e129614422597e274a40a936b2e81b', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99110, hash: 'f70605730c06fe521a168bb299cdb85526d684c1433c1b7c150802b631417dea', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 111819, hash: 'e5c22de6ef4e87feddd625405b301cff9733e3cec76f8c126caa03c3ee5966c7', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99323, hash: 'ca5493abd9b8a81cc206353ebcb9ded699c1afb6bc98efae7fa65240ae4f6e2a', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98497, hash: '162f7c56d7bf73ba07ab8bcf8b1e2082749cade062ecfc7409f8e07a86afe85d', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100681, hash: '5b0352f4e1a7cf087e0cd54f4e01dc17fb93c386e354885bae464de5af74984d', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 93001, hash: '27e1d456a48fd23d4e36541c698d47ca6862acf2aa5653823d60c180c08334f6', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: 'b512610bc0d737e160974a5bc6284f718efb0066e7166d099424959df8e0cb96', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: 'b0a4fe46739f90d4722da339f44c47e591d289fcf403386ec71f575db8371a68', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: 'fa35d5cfb31473f6435a0cf294a9eff8e44cbdcf190bb8ffd33e2713095c56bf', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123321, hash: 'e7d89358a3eaa0c36964d8517ae71d19236cd7b2bc36669c75f1e157891a42e0', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107800, hash: 'c2ea687dcbd8481bf370aa1310941a4e15a2bf7f9d8cccf0a3229fba7b10e963', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111816, hash: 'f41272c5199378a1d361c825e4b3823c6c80db2535364fb42e1323ce5b48db03', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122572, hash: 'f3cb9511d2874673c057367339dfa05925a134ec5002b879c78ae43f9c5d7cd5', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116287, hash: 'ac9d136f016848c55cf94ea18927bc39600ce15c9719b269e1db1b994655e592', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148246, hash: '4ec795b9540e572e4a67ff257b119ba2ef9a6d09aca100698447821999114fae', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147887, hash: '1e6b8bf30134a7b744ae4cd80f77161484a1994269f6065751ac979d8d0cacaf', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148152, hash: 'da94bc84634906e2d8f0cb087474a59c16a552812b8cf8d9de5322f5c77c5e28', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150163, hash: '3857a2c3c5e2c6e64e6546b45aa95786ce452e92430cdf8d4a82e26262373c7f', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153055, hash: '840fa0f8ae2bef7051cea584a9a9d1fd29914d8fc5cbd23803a42f4afc270756', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
