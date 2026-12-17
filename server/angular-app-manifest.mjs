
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
      "chunk-BtfXpcBA.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DIjA6PAY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DIjA6PAY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dk-Zxygt.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CkmSPsD6.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBPA-831.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPWjXg_5.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DBoXONLB.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DtUbp77K.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BD_38krL.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSAELZVt.js",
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
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvM7yVPH.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HLO0qddb.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5JVZ4wW.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HLO0qddb.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cvvgo3Wd.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk-DWJqnZX5.js",
      "chunk--TxcXKh3.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DT9i_PJc.js",
      "chunk-D0_zhxA7.js",
      "chunk-zMqPLz1A.js",
      "chunk--TxcXKh3.js",
      "chunk-91ThybO6.js"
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
      "chunk-C_N7-8xK.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: '049b9230fb36dd98a30047d42d19a5b90869fa3865f5e4d860827de2829291d9', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '7a28130c2b7e46c5c71ebb0aa2c912b20f202facc8f8c5a82b4e67332cc41c33', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '8dd25f34a5b730b6aedd8f0738f7746a240e16754fdc37ec9572a923e9924566', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '641cc5a8eb8baf9705664d14b95e5384b96df50d1a52ab277071e16a47d3ef34', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '97af1483f58d21012f9fa41d9aa17a0f588c485de23aeac5ff51432f7e2f2745', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '77014227a455c7b0eef9e3394f2322360d58323185ae4dd1174f03322e8b8d2b', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'f28e6965f50c3c205f5da02900fd16c250075130e04a96c2a324af536af8dc61', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '989e33f318959e79a4ff897b20b1a483c7d64a141798dcfa9f93a2577c0c48d0', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '8e6774579fbf0d450cb9acd0ddad5aea8e77bfab322d7b57613c05ed72696b3d', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: 'b303ded035de1358de764dc7b601d814133ce5fd846fcf855fc7f25c79279704', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '5f085b86dfd9d91db4039622a803161ea00bd424f9b898559847139e58a7f71a', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: '54c24dac8ad00bbc89860f597dc208a948bf77ae8cd00ca36b5093a103b812d7', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '9d0b6c987a3a0fffc1fba99f876206287349f5a709853aac9516bd63d806a6b2', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '95eaca2f67ac3e424def06396cebaa84f3304f44744301c8d5cdd33a55f77c4f', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '888a6b8d0a16d3d3aacdad480243977a0bc95ad961e6588f5b52d027cc7261c3', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'd5b14f15a7a5752b4522d17838027b7b2fd6ff70864c7bc55b0fd1870ab10bed', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '4b50803266f8055f30ac640c0e399c8550237324aa2f1273ca53cfc7cba94066', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '08eff8b3d48baf5dfc95a11c9cd6d665a7dedc454a33b4fbde81c419b29cb4b1', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'f52bbfd96cd1b59e2567fb4f9bb6bf5f9b0df23a4ff8925ee254c99f1b04c480', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '5250d8fad98ed5daad88ebc33fd5f48b56560c89f4e55a20142ebea227834cb5', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '1716c1ed99afb55707c1f7ff8ce9afda942dd2bdfd3ed042efeef432b6946da9', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '1597ef87e637d103f7c8642947d3acedcafbc809dcdc92ff98a934b8f2cd3d7e', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '430f4c6c20c92c965406a98d83b55cbd7e77621b689d5a940d3e1213eb7c3129', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '4b9d8dfbd58ccacfba203438ac44766be379b6bec30669b0849a7ffe9868b273', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '5135710fa3403c3723cd7396474e327df1796ff4c6cf6ba25fa9dfba3130b215', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '0f30233af613835c618489434313363c7896859c558fa1a4a96df3b074af4d03', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '963189b89ee764bdeaa7c0000a6f5ae3f1c3fbad170bce9608903cf63d527f16', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: 'a005459bbe29809112ff2f7fcd10a29603efdcdded35cc597c2dc4b5ea4306fc', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'f0c26e7d8a0079b47816df9a0d19c250ddcd2107e5801dfc2d2cd8eba1bd2774', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: '19364c29e3eca54f34943d098d1748a41071930e8d2c66145a82f05bd61b5ada', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: 'bed4247fdd0a608502012959fbe1c06de840d90ae0728494b42f8b710aed8b38', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: '9514360fa86950ceb743678c72304c11961e49e29fb8600b65802a698b4802e4', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '4fd5d3f7f0c03e5623b11193caa727027de8bd6827b881cdec84314a7c53c681', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'd1eca21f73d7cd525b5ef38a4e28e3925a1be12f6288e3379352ab9f596d1100', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '5a33c897b9b2912beea5e5d05dbc8c087a5145ce6a01cbd59d96eb20eb25f40c', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '7cf82cd2419e75edd2d375b663f88a1e7c28ec6d9e913e9b5e66e23a8a093664', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '3a59b652026ef3e7c5c184ac9a6701f3f802d2d9fb80e10f3114cc912bdf3cef', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93452, hash: '6fe1c68395393ce476a9aa463e70949c1bd89ff6e5dc272294147dfa04760a0f', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85727, hash: 'b666d12bc6cdcc5757f0ddbffa90d7392b94de959ce3d5f1a5033b11eda19aab', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'ec22e28aa6b0b16d008d97db74c9cd126c03dc3d0869b7a2664993b505f50822', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'bed0249f838c70d16e189f71bb556a9eb9c5e622494867cb308d0feb831fab6e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '1c7d96965d9b50583f57b6525a64fd8076cc509966430baab9b032dc800fe4f0', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140572, hash: 'e31211773d48637a08cf9b68a394f62aacc02dc6563f453b3397b2f6d51f3e23', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '8049b86e0eed61dc8585f4af5305763d0c451145797837ed28313952720df01e', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: 'd9faa7d4a310c9f417fe371a592effb0b6d0e6db69667dd0466372db773988fa', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'b2915e8e9fe15099b0093e5ce3dad0d2bb5c373a390b04615625f0cda09912ae', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'f0c077c25277456e1ae91bcb22f82b320a5e99cddc34b384cceb836776ae77c8', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: '75b80ff53bb05b7817df3692b5b598f87f8e7a3ecc68856b680bdb5af336c0a7', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104103, hash: '2c12b41785a0ac74d8541f30f91c43171e5b827b06f193686c1848a8068f2de7', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108113, hash: '4dde00ffa232ebde8fc5fd13f23b76fd7132cdc9ea9a7fe8af5d48fb7a7ee7ab', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: 'c20dd5811ff6010ffc2703f07891baefa2da54f8a082255ef16e21c12650ca9e', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112588, hash: '4509ae99845a6c5732ac3e4291fbb883198870eca78e13406459099394ab959d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144551, hash: '788748c2c241402ba639218272b1d89eab752e1009e71c21bd4f1251949ba0c8', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143863, hash: '6eaa9af94d834e16aa8a22329134a498f4d48447f0db9a28c75f4dfbaf479e02', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144159, hash: 'b52b0ba097b612ade8af05ffd20f7227e2cf0c5747d96a6863ca2b0ea8d30e4a', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146162, hash: 'b0356480f840247b0dc5d7d19cf5fb5ef223e84ed2d0b3493aa43788043d5d62', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149047, hash: 'f5b74b9d9c4298cbc45d07d20e682163062163bebda67d3dea2400163d883ad5', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
