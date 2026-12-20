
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
      "chunk-BtHpymf6.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-B4eUuRDZ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4eUuRDZ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DCCHUgUU.js",
      "chunk-vnIXK9N1.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_7ZgQkJ.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cu2cFBCY.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DORqGdkL.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEAE_66L.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qgRVYW-9.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-9-tXQXSR.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DwDg17pU.js",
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
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmY8tYZW.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEROWqCd.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbiSi19E.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEROWqCd.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BzJrSgng.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-__lh5GM0.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L5zzDPrP.js",
      "chunk-BC6v2mDX.js",
      "chunk-DNl2JUB8.js",
      "chunk-vnIXK9N1.js",
      "chunk-CH3s6h-l.js"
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
    'index.csr.html': {size: 16302, hash: '1522c14b5c906cc0b6bceb5c09b9b3f8500b9013f26145eaa8bae5d2c3bc9c2e', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'a07b9b33ab5a9d8bd3d7a50332f3a31189315de0fdb285b03f91a2ee3fa8d38c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '74e3418abe937f274f970e9547e84ba10d899fad94880517be4bc7fa76a6e003', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '0250fc30dc84e07d2e779061206c02d7bfda6badc35849c1357fcc1097792fde', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '0a8143dbde78ea1ebad53782c2e7e9af4a25458b2e1422f1d093ac0e1577ba58', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '6fe91ecb5ff33bf8c266d12fbbf30a96ba623286463362004ffdb7cf42ba4d98', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '3dc5b638c8a81b904dc463676b1883cc059e24002ab3bbb154bd655a39a24c78', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '7f6c96f3a5654c8e913b696e44633363468e76e5d3b9a458e66d891817c64d8d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '4e8f7146700ede84ea3b3462c92cf959009f5d5e7ce00cfee709b3f15f979001', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '07ed03eb234091905bd3a5048ebb84cf80c6159e41a3ec279b1abf4b8e784d4f', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '34c9ee7f73898d150493b5bdbf2dd0bc9ffbc8f8d2fa83844a0808583c4cd551', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '9ccee9d7b936f03e3fcf7caac53df3f0c2f3a2791b3024792568d6fb953c286f', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'd69f3647f00ce4d2aa5065d864f8c88a13674f7d758a7f1c5f43d8347206e572', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '12501b785a34803287238e41871bc960e4d1d78d5e5c4e94fcf062d1598b417e', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '9c9f65ad497176a263175b1e89f17af2bd73baab3dfec120b50c6578bb8126ec', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '38ec8612f6f731423cdb42febbe8b41267268d5c9956cbd3b8ed9512fa628858', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'c4281dbd760219395335fd21de5ac8b48932179b00f1e9fc8528c58659a314b7', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '9f92d0fed6c4d0e231ef1ec12e180d9cd8548d994c9f4bed87a2c732c497a987', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: 'bbb9eda5abc4e94e450334f18ffe740b3693af33382098ba84c4403450422251', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'dc558faab603028f7c029f830a622ef7b2832916a19a92940a6f35effc7f27b7', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '4b5027a3bd856ec130326417e3ef20c6b9885e42ecbe08468aa7b7383bf3125a', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'ee8007dc5616dbd6b4eadf95fde5481f94410248de6e2473c307ad5c0438c75b', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'c4c5f8eb4f5438579b1c1ef0b4703fd2c7e37a2e40fccbc9c5aa01b865156a5a', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '6934b8cbcca6abbf33fa96cf8f0b6ed9902d1c6a5a49d8a492e4733aab3956f6', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '1a6f24cca5c0ce43d45035b6a542cda68d0b480fdf89013a65c8b24cae7ca008', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '9b70632def05070fb794be639815b130f24d40cd8a9b5c1f319fb14949308905', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '48249166c159863ae5db277388d8fae61e1a90a8e1216a9c43b82214ec27fe22', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'daada8c6343305f3409f901f422a444f03e46563b7be68314cbbe30e5367909b', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'ac7915985d2703f369e29d6fc450c5394bfa2bdfdf4a87575cea07ad94f61d54', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '8181e21057f437f87c621cfe586111b6ab56a795b240859c4033334c5c6857f9', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: '17da1a15a4379999958dd7450e3a2959e5a9e9f9a712eb51f34c27277644e940', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: 'f660b1637f7df50437c32459825a2161c33e88880e70cf31d6ed5fc1cd24be24', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88430, hash: '3f26c4fec012d32871c4a967896f1f105ef52d5ce0395627628ab30904fc0ee5', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88207, hash: '6ea3536e0dd4cdae4ff20964955049af50aece03e0b5b8b4d11aa78a0f848372', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: 'f30bed3e687ab85976110a9c12bff59fe047f24b921257a69445c38a81f74e86', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97025, hash: '18f6f844f23caaf00503a888e5fd69c24db74af17a86c1607e7d18df1fc37511', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: '056603a4e5b18422b137f1e6ff3a486840d656d7810e828a409433a6cb715ccb', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140569, hash: 'e3340364f68500047a499b44cafb90ef7cdf9616a0e1489a9bd2c482b77ca4f4', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: 'e858141079a4272f5636f7f0441ec78a1c0470d81eea0ec1a4e8daf8544309c1', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '27ef97677953dc97ad65e11e52f5a885c4193fd4e602624d41625596d4c47d9a', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '9c4ca7fc65b7bf2afb6ffc59a3d61099c7add2f24cc322e2747c07844a575ba5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '8dfffce6b1de0b626dade4f9db48bd18d1b92e4deb92e97110a5621d744b35a4', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96901, hash: 'bb4bffc114cab356af81c59a5b4ac200f4485c14606885094e4b6fce50b5028a', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89249, hash: '926073a3120e29dbf9c7a962cdf15c4f5c507e385a339f09108ef2562fb772ff', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '3c4f38009f0e60eddc1dca132d6828f7c90fe018bd26302314cd12fb61456073', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'd45c8afbb971864e4ecaa98787ab36d991b641aabe9b10f2fa145a98a371229e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'c4b7e753329ec4e44a4b1187bc3adba0436d4852c44181ed836e16f419e5a51c', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: '62b8b8dd904c0aa0707dbcb457a837ef79b18abf52028ce133e65130088b7574', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: 'ac5788a766b803d64a86d2f30dfbd2ce3674992db77e1e0c24b8063664952727', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: '52f566b570b15d5b87e9b24b615344ea9a5417477adee66f023722cc8c7e2163', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: '86081fcb41311d458875e45e9f50689b044c5f6b78f5f2af5b79cf4f40967772', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: 'e08fb68ca98f6abfc49726b7025b339a19575d0dacde14559c13f05fd7f32943', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144523, hash: '7ffe25c96bdc85d9b9dd32277574289dfc3a416a9a9f01c6e9602556710938d6', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143853, hash: '29a4891e2058d86360922037d50f0d29a48f32df568681743de539fa21b860e4', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144136, hash: '0b74f18f33345434a5d020f2a7b579dd6db4eec3a400a93dcab2cbf3fc2ddcd0', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146140, hash: '19e6fea813898ddbe8ed93b17c8b05d6d2b1d5b8c8a059a145e13b4461ee1e88', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149026, hash: 'e79e2c1d85ffe45a7c4d038289dfa55e6ccdfc5096f81b9b9eb2c205ab5efd36', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
