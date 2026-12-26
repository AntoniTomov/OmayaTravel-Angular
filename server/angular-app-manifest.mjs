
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
      "chunk-Dg2UKTyT.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-C3I_TrPq.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C3I_TrPq.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BApn6FPQ.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaUUJCDj.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JySg53eq.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BoA-hdYJ.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZ_hiOOk.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BundrfWJ.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6xeBWeC.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CT4-PEOc.js",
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
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLkYezFu.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wKZY4d5d.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZov3bJa.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wKZY4d5d.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-5rep9JSr.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-BjiWYO8h.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkWLwJjg.js",
      "chunk-n7mhxcFy.js",
      "chunk-Cu650siY.js",
      "chunk-Cu5YzI9A.js",
      "chunk-CF9Umh3t.js"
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
    'index.csr.html': {size: 16302, hash: 'bb044f7ec9f9aecb9892993543f9a3243969fb353b674192019f0224554cf6e5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '5f0222214d74c97ed6396c7ba5d0ce4b1b347344187ce3df8d651055b6d11b8a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: 'fa987a79af0b6295cc0c1b76c42238fd898a013966cd0097836adbfe8ef7afec', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'd659143d6212fc7197f208975237a751a874043465d49e0206755ab6ecca1117', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '4f764b535b6b85c414c273faff4dd7aea6cd7279b0c05aa5149645c721dd81b3', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '6aa95c4d2f62df598c7cbef5fa3578dd6a2741e75ddc81bf068dd78e2d767bd6', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'd8661c7164ec2e5f0d2273d23f50ade6001076cd8106e47b541615517ed12008', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '86e3c2e850b367b33b04e4a7e3569e4c39cd37b4507a539aeb8a60536a4d3590', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'e991e94116a6c77bb57b02a47178bac39096c2821c750ba18ca2b4089d14fc84', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '46ea69770428cf85f1941e019a558def0c749c55d44c83319a02358dd7ffb5f7', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: 'a99740b08bb04318880d696e102c76ba9f3f92ab831116fc6f447418a745591c', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '43379bfad734cbe556c67422efc5b7b48f96f576fecaaa1a6553a888a7e03fe5', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: 'e2d24ad3ce8c85510dd3f88a7c1ad73ae5f37221ab459f616fa07180d532b16c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: 'e66336651b5cbdf1223a4a95a43eac2bbc4ff9ca623817bb041044ee7c0c4e4c', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: '453984a62824a1eeeeccff906bb73375a8cca3101475a89939b63bf07d36b12a', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: '56c1cd11137c1f364c1527180be8efce36f9d93cda6d4599394b040e4d8c8b7d', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: 'ca6c8589fed8c05340c96053b31344f146512919767fb4f0c77bbaa046942aed', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: 'a0ce128252b447369985a24be039930e65ca5679d305fd9f5d61db18743373bc', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '0f32c9112cb7aa5bd93fe599c3fdcfb0590a4db11c9d5a875285bdbb832e7f88', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '17dc97188d01fe7676d7c1268f6874aeacdb2de4a7afd7fe0af71e0f0e8bace6', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '39b038b78630e001afc039ed7dc0fd57ae16d41c12eba9626403970da2737da8', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: 'c066742fee24cb0be40997a6513f6a05083b64721bebebca8e2b1cc466c7fcf7', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153545, hash: '5a5329b76beb3bd3436e344002d3def8b5060e9d9c70976b440ac249c5e27e19', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152909, hash: '7b8ae68b7ee7dff7e46ff86f5fe41007fd101f436ccd746d25b82a1c7db16df2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148400, hash: 'e26c6a6777ac6ce9e701fb6eda1046fbcfbf75a7f95caa65be00fb553cb0c96e', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151789, hash: 'd57f68583989aef8875aea8528ed93d675c9c7b709b1cb633f1454b19c211b38', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148774, hash: '47ef65d812af2229208276fb13d0c77c06647a895e767725f0b0a598edd1d772', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '917ac3719139b9b8a0529540a4cccabb16a7e3282a152e3729ab4d2d064dab81', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '4c20de7b0d875b4a29229f078079757a854a3c9e29ddd4f1b1aff49daa7cd836', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '2666429b908b1fc56190de6108c6e1d89448921b6fb2259ba2e8e2f47185fdfa', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: '773062f4bbc7f35d7eebd32fe94e7fc7cf220511b38ca61f4edbd4c7c9b8ca7d', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: '39d1e248c01fa01674dff66c3d1dafdf7f18bc11c1b3bdd088b7c23d26ade0ef', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: 'e7b8ab5c93baf348fdd652d1f5cfb26dea84ca1a5bd56d99e757b4c64121f8da', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: '9daea8b598756873bda8413a983468e1f5c35b4d1c6fee86bb3eccdaa6faa8d3', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '30a2c87117af570603c3435bcc368b940d05c4855545691489cc9664142712ff', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: 'a2320d96bfa49a946fa193bd05ab662903f80c1dcffac2b55b4910afbd4b9571', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: 'eca2fcf4b7f2e91771f11273cf5181baf171ed4878c80f2763f82dcea2729d5f', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144557, hash: '040812dd3cb18bbf428fcb2bcca2149f7b4aeb807e56cb96460727358b14f350', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '9f7b1796c40bce14203ff8cef9c13894303f65fd9ae069d16e2db8ea32ad9049', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '76cb4fe135cee1b103a18bfac37f6798827e6f587f55b8afc1759b7725e8e671', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: '20ecbf1a8fb70464006291ebe1af4937e1cc6dac30c1f773c601f083cc8945bb', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '936d665a6b199386c9a4093ab3149c1a776cabf14b9859a29a462af03dd17ddd', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100661, hash: '16362f5d6a1b29465e065a8d10c79ed22d33b5586b7a904c9776bc0fc46010cc', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92981, hash: '0a66c68faf0602d73744a9572099f6f31ea56e07f91c482e94cff67b1e9a46c4', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '42fdd410c6141e0e36c8f48a1d99fd1ae20bff97102bf539b1ab9ac8279c88ad', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: 'db93af871cef0b47c0607d99d9de5b5431d974f848c0f2af038adf8aea498a6e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: 'fffe403b88319032d582064644249deb9160f080e51c1bdf96fc0a4ac0a927fb', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123354, hash: '7dbafb60eb76e2f87142523835ea5e23d11acb4d402a091951911f056b575f28', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107800, hash: '4dec4496b738baea8ac88f61caa9ba05b897bd9c0ab21619f4e5e361737c3a69', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111816, hash: '83992a245e981fb9a9d2127edc93f61fb26f6fa809449455510f56e32ac61c0d', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122594, hash: '5997c7112f1459551d2429fca0804248f9757da1d2402e721fe3998061b48ec7', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116287, hash: '5a64fa4ba9eabdda90db47ede3f32ec6e4350e8b87361b186650fb6eeaf5f83e', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148211, hash: 'fabe88074d61737f70574e1847d27713ccb6114d160b4b7c8350b7fae7ffbebd', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147855, hash: 'beea0e1c58ab629e6f9a6210ec35ea694d6da83e6896e14b41736a846bab7e14', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148130, hash: '37e59bbf704bf197c0ddb5ede1285eaa407b2ef804e05bfbd2f9641641c10c4e', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150141, hash: '8428014a9e2926e37cf9537abdf86671d893cb415129177b4c41810ab55e5c35', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153028, hash: '512f1d2019fa4fbb1314b96540189a07d288b9219e0b1b12fdd8f73162c1b830', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
