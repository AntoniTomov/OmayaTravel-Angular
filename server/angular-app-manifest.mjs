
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
    'index.html': {size: 111986, hash: 'ab58f1d7e38c789591535e61e27cb0edf9ea5aab6fa3a94acf72824692ef959a', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'c93083a3b21f1abb7c5d7f930e2a7d913b8b975c3fa916415bc842d0241c2043', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'abfefb42c2c976ebf588077ae20f81ce980971121afd5b1dd9639e5c7e740ae3', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'b9f385807ca06c1a7294e1e427c9fb02d245786fae9c95d5c5d95d86f5eafb9f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'ea5a791e4edc8331e24214390cac02f7e2ebb8042e6218fbf8dfa50c143df057', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '020d80883823b0ad8eb8c25944ce09efb810b6f95ddaa7dba3f1bc140b109939', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '22436853669ab5315226d192b4e2d57c030c9808742dbcf88523788688979c63', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: '2df869def0766b9f682ed9a8e811ec4bce1e33b7b870454151675ca7a07d975e', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '906fcbbad204e6e10b2985bb2997abb4991b3b5c48f0a3099130c2432f5c8376', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: '5b48f90482cb6f8c7cf8bd24013c588f0e0c4737b5fdee947961624a875f3969', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '6e55aeea37d88bafe87a94725a813bbd45263aefa6a0ef7671393dba7bb24e5d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '0e9565b8f520593ef369831678cd10fdb61e615e2622898d69db07c25c0b52ba', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'c7ec3a332f8c3dbed70278bc2cf0eb7bef4d72ebd292289aac053b0d85ffb5e0', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '3b9501c218a513222b328a136b0cf5b74498de15e111cd5fba7ff4025051d8fd', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '1d9b7784d11b04e5413ef84158c2c1f16f903a4ed638dca4b335186371f99af7', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'bdf73cf8cb18b23d5ba3848fb126e553834fce77f17e25698ac7beb4c7b571d4', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'a16d382198b2e0ded024aa0ac604ea43d0319f347c1028876e9ddf530d7719be', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '824c5958188abccacbdab4182a73ed7dc2976a9886c46f9418805f4277436007', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: '25b34a29ade2254f84e4f8ddb8b12954159f62968b32b60887b6b01d4748c3bb', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '548ffaa7996ab1123c11a689a15b2010d44adab7d6496cc71f3fbfb7ffca0b14', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '663744076a6dc5a298bcb02c345ce57bae68f07463641b188483a8fc7b3eb207', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '3f706be1a635ac7ed47f74faaa4db8d02c665fd7919d937e23f2aa5447bd1435', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'a97b5a84f2183e1f2a242ebdb5a5a95461602f5123becbacc14ad18b494eeb42', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '4ef2407c21bef60f6a2987cfe0dbddc45e6fcae5cabff43f460b077b18389123', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '7776d99d89195b5b5eef60fea9c285446210fd874f0b5db57e22728397845394', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140638, hash: 'b4e397d6946627ac4a147897b640f43e5673cd31c4b7ab0c606165dd9b744206', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: 'e35b1db13fa2a20f7aa655830efdcae6232e21eda249d59abc3e634a4fe79908', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '6740bd04885da1dbc128847e4fc8627cb3d1c66f6a7a1d63c3c39bf4a26bfdc5', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: 'b476b9ca61416748e86f0a3773c2e14f90a010755d30bbe9e9130a43c89bf470', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '2cbc67f1fa410516ec0c7ee7f01a3696152e75d3774cd83ef2ff245f12690b4e', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88430, hash: '021dcefb97e1d985e1966a315e75b263bc060d28a319795bed79c4b003da1223', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88207, hash: 'da407289e9cf10d7b7ef589aeeb30ae60d89accf2d56896366ee80d1ebca3347', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: '980650a456ce83698c2ddbd175d7ed890c2d014ed78bdc2c0ddae1ba6e5c3c8c', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97025, hash: 'eaa378869397f2c8514ee30d6ca2327fc7aba492b805e96f85cd4589fb6e7512', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: 'ad07d6a7fb0dcf6488df8a8a5481af8d9d17aaf7bba03b172a96e9ff4b0af3c5', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93422, hash: '77644ddc460a7f0b8b621cc46f335c2d64c7cd0e6c270a1c5e8ef0b0ac001bb6', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85707, hash: '796dfff89d2398662c8f300643d0563be4016b4086f8cfbc84ce4dab96e7343f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104981, hash: '9244af4ddde5d446f1928aaabce25091964a7a941b8350426684e9524d5a5fbe', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94978, hash: '06f8489b797f60670b49894e06ba39d60d10fa4367340c3e3362998909fe749e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94899, hash: '4c7a8836450ed60dacac60dbdc05d1c271c14f870a1bf3e65da2b6f1030393d3', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: '40b927bf04160039be6de130ca9f1a86113aae55ae5a5686316c58b27c9aa2a2', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'fb96195b9994e5db0d9e78ff763d78983df914ad0a80b08ef40f88f681c793f4', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: '19d2e0e20c35377ec0ab44191871548bc76f58f24b1b57f192e1a7363e297175', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: '020e5b1c1d3b8bdcedb1635ec5deadc5e4778e0e0e5fbf39aa8149c5cc56f176', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: 'a25428f398d3b42f71615b81b34e0d67e5f65cbbc4354368dc4b6ca80ba4e4eb', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119661, hash: '4dd1ddf198ab68d0e8f24f904550b5a330ad100666d0e7b80cc07119290579ce', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104107, hash: 'c5c7aef9b7d973fcbb298274c9ede972a10f392b611a838bf66be9b9cf9fb6fc', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108117, hash: '63be314255f01d17d809c4b75dbff629ddeb74ca756b76cce9dccf85fae05e64', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118897, hash: '23710a191ce96d90c658cf77bcffc8fe29f91a53a1284f79f2af75cdfb249466', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: '563931ea2d83eecd007f219fee48be0a5537a075587118868578a3d1db537184', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
