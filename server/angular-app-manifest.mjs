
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
    'our-story/index.html': {size: 77691, hash: '9d0b6c987a3a0fffc1fba99f876206287349f5a709853aac9516bd63d806a6b2', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '95eaca2f67ac3e424def06396cebaa84f3304f44744301c8d5cdd33a55f77c4f', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '888a6b8d0a16d3d3aacdad480243977a0bc95ad961e6588f5b52d027cc7261c3', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'd5b14f15a7a5752b4522d17838027b7b2fd6ff70864c7bc55b0fd1870ab10bed', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '4b50803266f8055f30ac640c0e399c8550237324aa2f1273ca53cfc7cba94066', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '989e33f318959e79a4ff897b20b1a483c7d64a141798dcfa9f93a2577c0c48d0', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '8e6774579fbf0d450cb9acd0ddad5aea8e77bfab322d7b57613c05ed72696b3d', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: 'b303ded035de1358de764dc7b601d814133ce5fd846fcf855fc7f25c79279704', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '5f085b86dfd9d91db4039622a803161ea00bd424f9b898559847139e58a7f71a', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: '54c24dac8ad00bbc89860f597dc208a948bf77ae8cd00ca36b5093a103b812d7', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '8dd25f34a5b730b6aedd8f0738f7746a240e16754fdc37ec9572a923e9924566', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '641cc5a8eb8baf9705664d14b95e5384b96df50d1a52ab277071e16a47d3ef34', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '97af1483f58d21012f9fa41d9aa17a0f588c485de23aeac5ff51432f7e2f2745', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '77014227a455c7b0eef9e3394f2322360d58323185ae4dd1174f03322e8b8d2b', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'f28e6965f50c3c205f5da02900fd16c250075130e04a96c2a324af536af8dc61', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '0b97a6ca2144405a5f717aede19f3609c2d7695a4ae1bc19204fa7b772d30a86', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '3a12ced06d92bd4e914718a012b6414df53ca6f645abc59ed2d037ba62ba0955', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '00942557a483a3f2f8b4c54b515a92bb1eaa92c05efcf22b07dd3c67d96fbb90', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'a9803252c2fff199eaf55d6adaf7cf2416d6c15e23b7212d886636c51e78c7f7', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'ef5395b95891b68d8ecfff4febacb688c927b85d122d1cdfc17c0155b78fe19e', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '08eff8b3d48baf5dfc95a11c9cd6d665a7dedc454a33b4fbde81c419b29cb4b1', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'f52bbfd96cd1b59e2567fb4f9bb6bf5f9b0df23a4ff8925ee254c99f1b04c480', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '5250d8fad98ed5daad88ebc33fd5f48b56560c89f4e55a20142ebea227834cb5', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '1716c1ed99afb55707c1f7ff8ce9afda942dd2bdfd3ed042efeef432b6946da9', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '1597ef87e637d103f7c8642947d3acedcafbc809dcdc92ff98a934b8f2cd3d7e', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'aab830b48ba2f6982f72ee25668796cb72bf1346f6c294398017fdd4ec91b99d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '895fe8d445c000733d19d3560059d501da5eac7cf70f3a471d0646a460340606', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '99f591a48440b2bf2ba92158145f698550e62c32423d22721cb2f7da582415ad', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '68db1b3ab0be71d00d2e34da08e45cc81744e51cfb53c12cc83c5a70ad0247e4', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'e387e9cf47e3076c67f6c95acb9bb64d3a460447e4aa956ac9bd78174dbb3774', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'c97aa5e7a94a7ad8f9f6290a8e34fa58bb6c4a04676ba42418b32babd20990b5', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'bb25920bfc64e0652a0235b25af1b1c497e229ac5e4f691c46be2b24829fa509', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'f211d10d86e741bfe48a2557aa51682f6d5b14736dfde24793128884c5b3f15a', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '6a88e27407722f440f1fa88d0a8d3989ba1e7fff279b6faf3b2215d8df664e70', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '0ae0ce330455ad779b850be6174f063ec916c4a70d3ebe5602849e89a4db107d', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: 'dfea140486b0b5c6a7cdff7885680c30458b76e5555f3c87715a37c6db019f58', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '671a5f31f2e906c3a69de78381d4a3166e9e7fc4d5405f4c16facc8b74aa109d', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '83dce679a1239381c67b79ce42cbc18cc2a62cd785138922c72850928856ee1a', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '44d83e7ef30dd3cc2d1fe0090316293dcd94795beb8c6f8447aa3877188a994b', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '3dc9944a7e62675c1b47366768b13c0d319e25250d4ee35ba2f058d307ed0480', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93444, hash: 'b69990188a1291bfc39f72663d76bef261a21737baaa11772b0c4be5b19684b0', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85726, hash: 'f208cda64c0c4c61dbda67d500f553d3b260ef283f2304edebfc2af4cc8ad8ac', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '17ce9638af221dad271b4a00b79fd7fa9a742ba2bb016290219cd6f4bc6c8939', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '3f89767e6a1c6e354c88b173ad23003b6d31e9ccbee2aae99f90d7f6f98af676', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'ec98f91e7253a2678f2d2a2b4fb7d7c447988ba01d8b2b25ffada60e923e7767', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: '1d64c59462920e2362c8126bea400816f7f2aff9bc04ef792457f3535cdd56c5', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: '6c5689de6d6ffd275fa1d4748e1ce060d958069af688940ff8b8db46112e7296', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: '0d8f4248a66c156ff073bdf585d0bed0d170ad3fa13212ecf2393199eacb35e9', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '82c27de14d3bd82df23cc9dcb1da7e05e5bac3a02bdcc84eb2d49a6822001fa3', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: 'c9114b3d6e9b6e35b4e8b76542104af45b2cd77da2db070a2b8295077913f808', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144559, hash: '08353814f515666a904952fbc9e051ea3e4a2bef085e556ec3a004b42b332171', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143902, hash: '06466d2b5274c13e029e3295cae18cb3455ea4d1e389be6f130d9e0c23f06e8c', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144167, hash: 'b126bc5b420250fc6cdc210ff7fd5c259d19ec57b9e73d751e997a30b4b5d8e3', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146178, hash: 'd1cead7a438faf98a935de7c091b561a5de6900b287de2dbcde4d68924027dc1', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149070, hash: '8f9befb4ce452634218a71fe7a9c15a63c7fd48773f4ff2e20ba97bef256533d', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
