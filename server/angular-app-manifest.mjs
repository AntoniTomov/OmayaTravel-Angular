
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
      "chunk-gIFgmLJy.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DRYBo3xE.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DRYBo3xE.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlVA8ZoZ.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-dcJxL-7P.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C3Ekk7GH.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6pPwFQH.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFp_TayA.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Es4Ho5so.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZjIODRA.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsFOje3x.js",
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
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bu0UTJ-S.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk--_Wt8Ws0.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DcSl2qTB.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk--_Wt8Ws0.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cozi3_kZ.js",
      "chunk-C0jzIsKm.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAtsMxXo.js",
      "chunk-C6lN4pqc.js",
      "chunk-D9ACkqM6.js",
      "chunk-bUewZrr_.js",
      "chunk-C22OC5Bx.js"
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
    'index.csr.html': {size: 16302, hash: '0f2b583a9dcb5314bea4d74ca029560130ba2223c5e193adc09f5a95fb6538b8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '3ca9190ac247c14a8dc8b0afb21b0ac486dbc162b9dc2afb589b887678a259e4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77380, hash: 'cd1f53008e5ef6d9a43dfba4caaabee00134d3c31a904ea6b357dd4762df6a07', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76803, hash: 'f1fab9a788c53e7cab01f64c40889d209ffcd3664d1a72f7f128269699e88496', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74721, hash: '843d95adbde2da950c76b43759eaadaf8b56549ad815942326d7e68221a76c24', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67476, hash: '7b1661082a9e62cdb55e94ac28c25f961c2c788c0b8e2d0c6385f7837ab78c30', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80585, hash: '01aaa0e897acef47d7c81303b3b9ac2e01fe7d1bb62d3593681484c413f26821', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111675, hash: 'bb4fbae096ddfe6026c72e04d81071b9bd41055cf7f7020a35d5164969573ee2', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80223, hash: '4027064744b475c886932c912cbf87235adc95dfcf443545454d3638f84754e1', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99662, hash: '884d10b845d4ba05aeec3636b5c3193e568006e93d29f2398d25d68fdf56a772', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67506, hash: 'd312974f9b9d892e3047bb37bcc6ceedf63f42040cc3c1823d9211524edc5b9d', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83532, hash: '3db0e6378dccce3432f551421e79891a60b5c4520efd5d0f64930042c6b8443d', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81741, hash: 'bc3fe6da2e3c24ba297e70df3ce3e994aee075fe48f5c8b2c1dfed0fe4d0eae8', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82356, hash: '410b9a323a0689d1c88cce430ed80cc9464cba6fc6f5f1c17abc648c59a61794', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85671, hash: '433f5387a2552e1a1b258edce87782219f48f7bcf432d6b3b9fe371b09ecc049', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84177, hash: '74898c4c750a8e37aa3202e7f99532b52028638771263e82a1013ff063ae72dc', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90231, hash: 'f9f6b7fd97af55b0b21fa477524e657323c3fac37fea54639bdfda8e55d8226c', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68306, hash: '13dbb45341783ef5aacf2a92e92efd9c323b2aaac2cebf7346f79462ec4d1be5', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67576, hash: 'd67ec1bc426800e27e12c9c7634fad9892f8cbe9968274030dc9ac61042e8a09', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77875, hash: 'd7b822279a70a5deede3fd1b6b680ef1d731b9185f2757a5af54106bc8df89e7', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76644, hash: 'fd9f9af9a425e6bfc010e5629f674fe513648a0bb63a911afba622661815cfbc', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83341, hash: '39e8f98b47afe5f12515a78305a153b013c695fa3d473ee4a37f5c8da9594459', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113606, hash: '7ee5f839b6bdfa3c6e5ee7e72361d56b5c64684798dc8282b8a3c9c254d649e8', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104348, hash: 'f68bf8cd387a5718bcd40fbb21a601514899e2057f9806ad3a51db60f953866e', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107135, hash: 'afa967d095192b7f195e62977c83d64c5fb381f2f1cd9fd7c0e30f706019532e', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115970, hash: '01675134cc6ac265728f1deb0d63b6a26baf2730e1d5ea0e3f4447c2ed6218d9', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115759, hash: 'eae27eb670a7f9cbc14b87e93857519595066d6d37c7fb66a82c49a07e83d867', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144075, hash: '64548acffa67a9a495bee8c60fcb1afebe5b6e151afa2936026398694460d12d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 143439, hash: '3868f0ab8857b55603e0fb6e67c78517928ac2a36e89d5efc0c4384e90302cb4', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141048, hash: '0dcfe1d793429961e17b23ca734b13476d9ee0d20e4c664587277af3a2cce10c', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 141669, hash: '3a0dce889389e6e01f7a7ab0eaf775fb08d4722a47fb999abc989584489707a4', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137287, hash: '92ec8a9c54aa10fd25ca45bd6efe41ec2f60d5c18802c9f98f68cb415a93fd81', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88104, hash: '455e10ec25ead653442bb96a28f2bb5f9ae9b2b0a8d17693866b1932501398c3', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87881, hash: '869cfd3e891cb68aff2ecfa88828a8b0fc25d9dff987fd29bf60fd8a83f7ef6c', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70637, hash: 'db536142c8d07593315080d1993abc050a6330fc26d30135ef7b1d5feb991592', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96692, hash: 'abbb5b7f0404e5c63eff9264d9d5bbeb70ad508dae802a626456cbe30ce47262', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70120, hash: '91f3543708510cb7a0a8cca947bf6672fbf64f1229997adb4ccd96285319f9a4', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88242, hash: '99348e43f1ee5f7f87bcfdc9ca279539ac62b007cc7d4ec8835417d78a20ec8e', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82645, hash: '236dab220f7531651236b7c683c3951e4e9c3bac0ed8d199f68b545372e505c4', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104693, hash: '2527f027c2e77999ae6c79bbe70da660a5a5253eb9ee0c659455391fdad1888e', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94682, hash: '42cd95aa1de0da2c2b8f749db22a875bb0bbf7425d122f2ccc6a253fed15e79d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94603, hash: '15406a7b87f7f11ae4a58af7d85ccd6a8dc091c09683cba6c91e8c20c187b7da', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137309, hash: 'd4834d46ecd8db3f7175352a7411d9637b945f38dc9dcf52ae2e52c4ddaadc74', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95128, hash: 'cb608cf8796480abd3c94d170367fbd752e1a9c1a626b410e755dd013c7f75af', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107837, hash: '52bbd9dbd2cc8a28c3b00734f976a5b6442ea48433e67ffd76b78ba156293cb7', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95341, hash: 'f3c4f931c74337908fa90a8df9c1454566ddefb9798130ce695c7b1381342712', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94515, hash: 'c073776a7a51e11afbf015ee596680135788a83115c2ad8202ebe2a9915b47a1', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119325, hash: '09fbed4a4486b54a6e66645e72f0a48169aeb7407b15c552c17e9a927bd5cfb7', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103804, hash: '59e95b3992a4878620fef63103598b973425c777aaff4dae990b42412ea727f3', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107814, hash: '60057c249c2d0fe341ae1afc15d0f37b5f3aefc9904f9d3c97168df3175153a2', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118572, hash: '3fe8c07712441302ab07f074eda8114155f6bad15aa1da93eae39bf91d116694', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112291, hash: '7ebbb7c5be7cc20c33eb3f2caefd89a6a17d3cf3748d557586c4dcc0210a4a15', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 138542, hash: '17ae3c7d58e531ab003016cb6a540b204268c16224a76236cf240d6e147aedb2', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 140503, hash: '2dbda327847150e3a8945446b1da8f095bc89806c08d677328f4e8df73da3c2f', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138011, hash: 'af7fea6071b55a4cb989b604643ffa03eae6a51396b6f1c3cbc4c2ecb1ea7b7c', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 138667, hash: 'abb472988dcf4edd006ec3091542006416f7cf4f9aa440f60f01c46c0e7798ae', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 143558, hash: '85286187e8a162b4a2e327f1058328e2aaa54a6f5b60897368644706907e32f6', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
