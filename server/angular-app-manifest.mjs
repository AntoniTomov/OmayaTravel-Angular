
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
      "chunk-DSIZ9oqt.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-B2EdN-Oy.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B2EdN-Oy.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bneb7gA5.js",
      "chunk-DUE-Acys.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DqeBOLBv.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KaFBvmWe.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-J3-SX7lI.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DUe6akJ2.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BgMASP8o.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D1iX2bJC.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CEZ_Tzc7.js",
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
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSMKNGND.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8P1ZIrG.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-6JH1G7lt.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8P1ZIrG.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BtEdybWr.js",
      "chunk-BYrtPvRS.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5MIisYk.js",
      "chunk-DUE-Acys.js",
      "chunk-C6lN4pqc.js",
      "chunk-BXL_V9NV.js",
      "chunk-CTuB184X.js"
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
      "chunk-C55lBsA3.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: '50c17a02fcabd4d67f67e61cf83fe6755810c2ef0db22510a58e63bc9fdf0034', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '9026f2bd7e483f08bbcb94370bdbf9eac5191f650f1b1887566f4ccb91053850', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: 'b8d4f6326fb8e644e90c4e582fa8d506f94af42d9549a3df5d73eb155494cd53', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: 'c48ba516a2a916bade644299f1e37e060d6eceb2e4a67a66a6c229fd3665d081', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '69eef05794801626c90769d20f528e6445103319edba969ec39cf43b9088d662', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: 'c656e97977cad25f2c31b6d21c01b15e378f7e8c21c06f25762d606aec8ed124', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '039dc55dce0a2017d14d0c3eba66c2666385d4b15d47b7795a616afc04a27891', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: '0b269ff88411b1b8f1f8cdfffdf0a1568b9e4f274cb8c5cadc637f7372d025b6', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: 'fc877338e773e548616599ff61c24d69db1a038dbbe5085e6a1e733edf55bfb5', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: '4c84e954b2da6ad586ee04d0ed7ba3e68bb886930b629f35d0365d0c22270701', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: '2a62fbae25defbad680079b5c4c1eb1c0eeeb9fc307c6e2c9026957b883cbcf2', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '14319ba42620958147f32c05ca4c6e9d1583c62bafe2a92795ac75e22b20470c', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: 'c475cc232bb755c844f55175fc4c038d981eba154e15f53d519da57af5236c07', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: '849c17410312e883f0238ee1d908f0de3bb465c344dabe83cc1c9f987012efc8', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '0df306c5c2060a7d52f3169c486133a6da4908e35a5bcd74948bff3f2b438a45', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '5f0136bc8b944bf789a33644c1f2201f392bd4716a375ad6406c948a0799c1be', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '916627b49e07395193d6fa7c203634e2dae15ff5a745e0270012b0b7af4d84d0', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141203, hash: '0bec1b58b69a933794bec06c100c19ab56534a525408b97f893a5830d2bb9c60', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140567, hash: '0ce5d816a8fb5dcab06907bb1493aa51bec95c6ae9ec49bfc66ac365afa3890b', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138176, hash: 'e3126b93022581881b23643e0b5109bbaa6f0f0bf312f7f6de3491d020747d33', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138797, hash: '5ce1e7f39fd6dced1a5fdd006cbd18e1a8c562d63a50302455a1d6390dd4304f', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134416, hash: '8cb47f437d875fcaada26af316fa177a03a891196d9ae57008d78bffe7c15d32', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: 'b5f50f86a7f91a97bb3b1d2dd9f40d530833fc59397513b2cbc957bd53cab6f3', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '99a6d6672fd9f9108360bbc39a4fb4955b4bd52c3986a5be71b24098045014d4', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '1b02817e27bf225022c8fc239527cba2d1c4e8cc25f8a76df679828a4450d093', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '68657e85c3306c73d87b4072fd5b74ea807f0ab82aa6c68721768b6cc326c734', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: '3049939113d67f0bdd652af7affaac3e9bd0f7bd76c5457bf073dfb91b6f099d', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: '2308c9e006e6738c3c3f6552a39a319b546e87575ddf45597163fcb84f065c31', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '32ccd05c38550153e327948451441287d16e9335763c8fc2909e72bee54f1c85', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'd4ef5ac318da1129613b3a0c7295b03d9e70857ee2c9de7fae41dd43a2018669', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '2bf0035aa1d275c7c90cfca593f8e035675639a9adce7e8ff639518b89744bfb', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: 'cde2df4504cc03da902bbc15fa262a0737991c41337635679bf45258e1e3820f', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88108, hash: 'adcfacf9dac93970cd8d28aa1fa9563c93e38f105dedcde6ac0f11f81902fac6', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87885, hash: 'd31905fdd34917c601305d5805cb98499dbdbe156b352ecae82a56b503e910e7', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: 'f866c8cb2a081fa41d9600b933ae5bcd7e37660c9fd818f6675920ecbb7c4ba4', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96703, hash: '7301b3aebfcdcc1ec3d783b7649be75a1cfedeb97f0cb61bc7b6804de63698b0', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: '4610375379cfefa5d14437fe96f7b4bcbfa26f08525dd0dc1cf5907b0c95629c', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134368, hash: 'e36d8cd3b49b748953606bf44b22f494946dbcfdf8c1e71c889b2b37c3262374', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95117, hash: '092df5b761df13a7f767d24948f4939b6974e2159ea7124beb754e6d3a090afe', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107826, hash: 'e8cf396168043943e991740dae860e58451b357dc87f238fa35549b0ee8e5d08', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95330, hash: '43b04981568ecfd4356e9b096300d091638343bccddb7bd46c5492e49f5872f1', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94504, hash: 'ac4e39c4c668af93e8bf08fa6b52bddf5bb1f02b4c93b04fa64ccf426eb3c33f', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: 'd7fb19dea157171accf8432642eeea7f40672a180569ffb308120cd799f63c68', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: '5df25dcc0af2b3882d7ed61127d3dbce4e64b3d0e7540df02d7276c6e1965312', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104659, hash: 'c46e4d57db9971a00a650b42b8e6b87c5654f4dc4cebbb8880ebb797bf9e9fe5', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94656, hash: '89c9bdbf390d87b107f162f44a52fe803b86dc5d824c995a8154738f124d5486', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94577, hash: 'd2d2c747518bd3d7c76287372f6a9c3dbc933334ee8ee82677a9b133e3fa2b84', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: '6805524ef5634e4bf4712eb35ca3d08a4c0a1e1b5f64616f0da48284dd8013c1', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: '92d695f9ad8b7fae3a6b802a50a6289ee517dafaa3e12ef193d493e6647ef2de', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: 'c3939b6bbc9d0eef26c6c1eaeea69187ad7316ee76df27112101f3ad81a0cda5', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: 'fa8402d7a9b675b841beb44aa0f24fac74796b23f701dd78365556c4f1040b09', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: '9e24b49373949429908e5b4c310046a4f67a811ad35bb2b346175c2249b6eed8', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135689, hash: '075610ef76dc4f94447375ff5e333deed7330196410b7155fbe2e3e0b001fcd0', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137669, hash: 'b01345fb56b5f1a4379cfbe218af36e2b73ae2a9b32963abdaffd963f0b38b09', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135153, hash: '5ebb67c378943a27728de165e4e80e0251bc92c937ed6ec5c08b4acf36cda362', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135815, hash: 'aaaad5df3202ef170e328cd9d52f90afccb704e5cb0e584b013ec7816f4f4005', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140713, hash: 'e2a00bf03bebd46e747672f0740083eb067480e42259ea420ccbd775cc598fd3', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
