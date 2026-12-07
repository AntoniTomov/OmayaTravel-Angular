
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
    'index.html': {size: 111664, hash: 'b8d4f6326fb8e644e90c4e582fa8d506f94af42d9549a3df5d73eb155494cd53', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: 'c48ba516a2a916bade644299f1e37e060d6eceb2e4a67a66a6c229fd3665d081', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '69eef05794801626c90769d20f528e6445103319edba969ec39cf43b9088d662', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: 'c656e97977cad25f2c31b6d21c01b15e378f7e8c21c06f25762d606aec8ed124', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '039dc55dce0a2017d14d0c3eba66c2666385d4b15d47b7795a616afc04a27891', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141172, hash: 'e6013f555b80ea100f9ad36d79077c1f7c2257892f9835ba6e0a7ba69a79031a', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140536, hash: '371ba6dba6076d20a23bc23870fd9c9d27233de98129eb64ade3cd351cc768b0', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138145, hash: 'a11f4ef36256bd6510b5fb10d62d0c750027f4046a724039afca884ffe91e61c', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138766, hash: '6af6884f3f5abcb3909e4450b3ff5c16f5e73e96079a9b6348a1c726f14fe4ca', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134380, hash: '95ebd094e5a77107d4c57773cdffa25ca82b3d8afb48c5c46b48b9d5daad39f1', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: '9f067a0db5b31072bf9ffe57dd064f3ccd61045be12a809442426e13ebd4f4a6', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: 'e6d968477fba314035dd4345137b30c5f0791901104ce848aabfbf176a172605', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: '7b06e6a1d8ee044ddffae80b8af1be0a1d96d3351699fd933fa8b1713d7e7762', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: 'f7354c7b53481f02d00b05a6306cebd001fc32d97fe161d8ba7b86700ee18c37', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '85ec0ad89421fd758fb182f7acc35aeb7bb600ec98d1c71373806cd3e508bd44', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '6ae4912f1b0f6ae092a16577a34889d77907dfd8dbd51ac2e67fa57a0fde1fc3', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '344a91bb380b1f6d3bd1ce1bd2614a82bd057ad4afc5dfbae93b87ffb87f6312', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '0a48da45afe053d53c7fe555320f350761d8f9882df03f019f6ca388d2d84376', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: 'da63dc2a56f0fba64ee4ee6a0365c19028196aeffd3a96938804c07c39210da3', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: '6e212117a840aa0b166386ffe559299996772be03f1ad658f59349d08c4fb5dd', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88101, hash: '6bed52bb0b16d1b1d67e6eec28251281cf4af749450df92db31382113dfc75a6', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87878, hash: '862376b297bc433976f891d17e494791fdb5b247002f269acd01a82eb0ab380e', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: '02db6d8c7e7ad88777d6105b327e1ca2e15709178530acce30a54c63bd1e3f45', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96695, hash: '208dcf2137484bff20551ee1371294fb3f595787a1dd44eb71d1f9ef5d095c27', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: 'e946878fe9be9bb79fa18e567d909e913708b229533b867f07b09068108b5ad1', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134371, hash: '47e0dfc4ea44441a79b451ba6f10fea67c7cdcbafb5d10f154e48c0d3a6c4f7d', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: '02bb9e0e2aeac9687151e448344b1ef674c0d74c95d7d2efb2b477db51aeff1d', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: '18c54a6fec57162fc4616d543e3f05e618db30fa81fec9d37422d0a8e7a3e97b', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: 'ce311c14376d90d7e884740a0cf75384652d13e60243c0168d95c48a08d292f5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: 'cddc1256d4de2aff60073183f22f294445eee7f79a1a9cb3bb182bc7edf00435', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: '664757571800541f807932d5f06abb1ed91b9d5bfa24c710a7b86d397a0d5e6e', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: '7f5cc292dd146066b5626a93db2d1454c01ef36d24288d3e1ff50ac3743858b0', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: '9b59a4a6e85f6e8dea97dae4262043e763b21b61672e8b61f8cf2af672961a68', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: 'ab7258210d2d9576fb06ac14dd808fba8cf29d793ca6532081665344355fe499', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: '1a47046b1566a7090e7f2c54603712165c9ac0b70720d87bd8cca55541f56bec', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: '2e9eb82ea2b890a8f1cb64e73511915bc5f85933a6b8b11c7dffc0538a94fb72', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: 'dcf35d577d75b191c9a6ab40ad5b09129546acc737475e696e83dc2a277219ef', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104678, hash: '05482694c58f08f58acc24bc5d312d794c014e12cf0c941f65bb6247a1ca6ae1', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94668, hash: '4bc3013b441f5f4a9d89f102ecaf16fdc012f473a683c5ece84dca4483475fb0', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94589, hash: '95ffccc6d84dcb6c8f6c9bcf120be6b41281aab7937eddaf8205436276478ddd', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135692, hash: '5f932a42e40ffb1a61dccd9b49ab9f81df6cb72e0d00e3f4587391a1d3c303c2', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137672, hash: 'ec1fa8fe1328f58dc6d9a294fd6bd4ae78a09a0719d955bdc6053d389a152dc1', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135156, hash: '0c093c31b4215577727a7981433578e8c8c99f9fb39c777c8218761e19b4217c', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135823, hash: 'ef4ec6710709d8ab5845f79b65e5d1ffa2801904fb693443d32e0bcbd564e5e4', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140719, hash: '00b960e50fc16d034964a6c66e12b35b891c21cbb54a7738d6f33703a915beac', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
