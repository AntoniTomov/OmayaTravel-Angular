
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
      "chunk-DGPaqdvd.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BWkyDROM.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BWkyDROM.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPsLulmf.js",
      "chunk-BuVYRkrX.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-MIPoqs_u.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCuPnhUI.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cnw9nhDg.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrnvjdEB.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXajZptY.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Caiz_U2Q.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-pkHiWwLa.js",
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
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQFIQzOU.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DIMmfsO_.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7dD1QiHe.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DIMmfsO_.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BwDAQPRC.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-CedmEpKP.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CU0Gsn20.js",
      "chunk-PgG3idnk.js",
      "chunk-BhSrUZAQ.js",
      "chunk-BuVYRkrX.js",
      "chunk-x2CPCCO9.js"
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
    'index.csr.html': {size: 16302, hash: '0f362af41f620e7d65f13c4e403f174698e34afb76910d13cb001ae9900d3ded', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '4abacd844a4f1c251725209d860e0d19c9265d307985778d93f8e2d1d291aabb', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '091c51710b98a7e65212708c1325e4b68860ad68ec01fcb02b2b64ed2103e847', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '651289c007abe8fd0371742734e15500365b53cf74a3194ebc7f92098fffb87e', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '6d51f52fe0b292bab34e7988d543615c1578822236ea446a6a1dee15a63581b7', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '3fe61416f53ce8bcdfa007ff087ce3232759f61dad7195e8a4fe74c05a46aa99', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'eb7049c701f9a87de061abbe8aed84d69e08b344923e8bb6c79c89ba346c7657', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '020d80883823b0ad8eb8c25944ce09efb810b6f95ddaa7dba3f1bc140b109939', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '22436853669ab5315226d192b4e2d57c030c9808742dbcf88523788688979c63', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: '2df869def0766b9f682ed9a8e811ec4bce1e33b7b870454151675ca7a07d975e', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '906fcbbad204e6e10b2985bb2997abb4991b3b5c48f0a3099130c2432f5c8376', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: '5b48f90482cb6f8c7cf8bd24013c588f0e0c4737b5fdee947961624a875f3969', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'ab58f1d7e38c789591535e61e27cb0edf9ea5aab6fa3a94acf72824692ef959a', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'c93083a3b21f1abb7c5d7f930e2a7d913b8b975c3fa916415bc842d0241c2043', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'abfefb42c2c976ebf588077ae20f81ce980971121afd5b1dd9639e5c7e740ae3', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'b9f385807ca06c1a7294e1e427c9fb02d245786fae9c95d5c5d95d86f5eafb9f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'ea5a791e4edc8331e24214390cac02f7e2ebb8042e6218fbf8dfa50c143df057', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '5583c6d0cf878ce79a8837339ad8c457ea7cecbaaf7ec49a3e3c4e9d1ad01878', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '8c200bb82944883326c3d4c0b1084b06550c25ba4b7334f0753b88459483dfc2', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '26fcd62ef76721e6f869ba636faa7d800744ea314214de9f958efb865b444eb9', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'c91b1e056818b5e819fbf2f4c8d4a31db8f09f1e61b883025e2b969e47af8ecb', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '026e4bb048cf68b4a2a092929ce057100daf8d1f7eadd00d883938aad351e215', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '6e55aeea37d88bafe87a94725a813bbd45263aefa6a0ef7671393dba7bb24e5d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '0e9565b8f520593ef369831678cd10fdb61e615e2622898d69db07c25c0b52ba', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'c7ec3a332f8c3dbed70278bc2cf0eb7bef4d72ebd292289aac053b0d85ffb5e0', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '3b9501c218a513222b328a136b0cf5b74498de15e111cd5fba7ff4025051d8fd', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '1d9b7784d11b04e5413ef84158c2c1f16f903a4ed638dca4b335186371f99af7', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '5acbda92a8734671548d2665dd7f6a43f0a900fe9641d173ba28b2212648fe81', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '35072118a15f3db7c94702f0c21a612e3db193e9cc28210b14ad1c5354cc74bd', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '4df3a6b7588b84f9bd07f663e7ba14a8640e19942f5bf304e08b8e016c8db65d', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '639305ad27d5a2f3e34732385bc4c9f7ee7f603d0fa10f0d47c2f1d0e1e5b86e', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '097139f2071d90cc7984aa756f89d38896dc5c9318c757e3c2a3b149332996c6', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'a1a4e925826f01a4dfb099b0e89bab0ea0b3c6b49f64fb38172221a87238b55d', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'e2589eb3c3a2ae74aae616df11d21ab39908b94e22a0c82bc4afebdbb8217832', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '65628804214d1bb8d4ee4994b1a1790a32b80fdfff4fc23dfc830d110980d63a', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '0bf12a80c23e4288311af1d4bb889b5cf248ee237993bab87cd7efa9654c9b61', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'abffb86280bc01031eb3fd469ef1f7a507feaeca595280276e271d4cef89c7dc', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140560, hash: 'efdf8b3eaa53aef41fe705be8a3d95a630c3c4e2a8af30434f61b8694004f5f4', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '147710f1c258185e169761cd188dc9b98d0f3e83ecbbd673fd3d0296b374f65c', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '27d61af8c4057264b7738cec4d9887704a00b480390821fcee1b3e58ccdfe2db', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '82bb9fb89aeb43ed61aed704cc43862ceb1979e64d8380718587a58faa93f3aa', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '210475a72e87003539c249241af6b51b3880b197bc6273c797bf14b29378b26e', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93422, hash: '77644ddc460a7f0b8b621cc46f335c2d64c7cd0e6c270a1c5e8ef0b0ac001bb6', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85707, hash: '796dfff89d2398662c8f300643d0563be4016b4086f8cfbc84ce4dab96e7343f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104981, hash: 'f626a628688a76f9c9508dec746be133a21a693224fbea327e7b2dc35cf436f1', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94978, hash: 'ffa34b627dbce462ff5f6cbe46b47eab9567dbd50806080eb7102bbb8c076275', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94899, hash: '81b22defd8bccab2f2799abab71f3282902f67b28c3999b2f98242ccf840478a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: 'd71c2f5c6822e4c3a29a46016ccd993db33097ff36c1439c7ebab26a72d12439', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: '21b36536afa711e4bea3d99c73d5862e8433241ff7464d85317f0c428fc9ddd5', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: '69694fc65307978c70198120582673918784765b210bec8015233294f37271e1', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '073f7057473f727804b7462fbf886d5e9b267b00e209dda6e67a5d19c4c847a6', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: '0e8160e9dcc05f5c6b72fd33199817c375274bab95174cb547a25215602f379d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: 'c20d244bc83c7e6d053e625c6f55abb67a47b63cfd36ea0e5a97b54302c6cb63', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'fb96195b9994e5db0d9e78ff763d78983df914ad0a80b08ef40f88f681c793f4', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: '19d2e0e20c35377ec0ab44191871548bc76f58f24b1b57f192e1a7363e297175', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: '020e5b1c1d3b8bdcedb1635ec5deadc5e4778e0e0e5fbf39aa8149c5cc56f176', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: 'a25428f398d3b42f71615b81b34e0d67e5f65cbbc4354368dc4b6ca80ba4e4eb', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
