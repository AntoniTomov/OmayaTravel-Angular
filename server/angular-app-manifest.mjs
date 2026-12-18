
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
      "chunk-qTCVBkU-.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CMWMwDxJ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMWMwDxJ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BG5LsSZ1.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BLLzbb8T.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF0rsb2O.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C1jTvthK.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B2Lvz9ZR.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPysG2dM.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-4HPkJU9L.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-UjDlOj4x.js",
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
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D48upz9T.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Nkx7NJZG.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bx6bY7uI.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Nkx7NJZG.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bvyquf7S.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-DnXcqDjT.js",
      "chunk-CB2WR1Ul.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGU2kchQ.js",
      "chunk-DcWRP7rw.js",
      "chunk-BCms5eof.js",
      "chunk-CB2WR1Ul.js",
      "chunk-BjLFr0HV.js"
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
    'index.csr.html': {size: 16302, hash: '4834a33f6e5acb8e0c0d1e4572c01a036b40b59b40808399712939461e1fe841', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '1ad42572f5869618214f288a54c221366d09fb37fc5f4d618f973d9f66deac05', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '38ec7974fa23bdfba8f3508ac650eaf6840d6a34b07e1f766fac877942d86839', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'c80543124663375e08af079471500f186ceb5361802c397c02915b0da11e1045', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'd14dee8c445c2d080fd84261d11fe211622cf1a57cd81fdce6b0852f7b0116ab', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '0ea7dd57d6a31e416e03825cee364d5933a390eaa5767485018ee901a788ea68', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'e308a8c9a911b24a450d369c99742fca4c3ba24c0009e54a24bce8ea2a872799', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'dff670c12148d4235abf08a38a62de8f7a6d4e76ef71b481cc4452c65d5ca963', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: 'ed7396ffc98cc461a92f454dcdd4aab8b72ee61af85029f1ebcaf9f9aea66542', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: 'c1fa1a6cfcd248bedaef075b8d8898b9e4760f8a27ad085791fd4e65dd6ef681', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '05f62818d71eeda76f4bd82e9574b8dafbafa5506be17b10d0690c73abfecdae', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'e4a5f85ec8e7a3640fac9617130f5f78d22d2c5054d5a3437332cbabaeaec91e', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'efe80c42308013bcbe66c85e4ce7cdf157a0ecf14417d5d0921027a560e47e90', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '5f8017168e50d680dd01a7230d9e356a2719ffdde5438619b255212cc3b48397', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '2f3d54f225a65853cc0c8fe53508b2cbb20840d29ee66bf4e525303c58517a4b', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '7e582bf6a38d5b00749ed0be625517fde7ace31c60e1c1f5210fbef45b7ed82c', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'ea3b763f60898eaeea24b65a46f51fa6a1d6fb35ef810a9ceb4ed8db2d32af9b', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '3b40701db3808a15a6a11391fb9b0fdc4dcb0b3f7056c579474c73306aecf2ab', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '37e1e7e7dba9d988d9a7ac7d058a26e6d15462fe3459dd13585266e09b5cd3b6', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '4832645d1c8fd8d1243882bdc0bb303586a1f3e7ed0cbde18e57b0eb516c41ff', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '54949c0d4b9fa3ba22f85f2c28e52b0c5a09279f36d76fcf71401baa1b90ba83', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '48aae9d999e5851618e16963b45dda34a0a8605125d95108a7f740050a298160', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '7d72ed14421b46c916496eecb98724276d9579a2c8ab37d208740e49f9892dee', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '90c48b5807166a41f018cbc03119706bebc71fbd31e9e095beebdb7afd68b901', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'b0096deeb778f0aeba0f5a1e7c0e82df5c9dfc57fcd6537c66c838bdfba2f855', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'cb5c817a868f98b744ea7e1bc087fe82392bf9f90f6adcbd4169d672ba54fd77', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '83a85fb86c6501a02bfa4ff69057c770cef9c9c9a9b1060a965e4461077a2ae2', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '03ed77e2f80895c647e7d17d27d01449aa111aaf42e61ccdf947866875bb7328', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '23f3c4442c07e42e533b778a6ef38a227c7b59e47c2c743a67a0e2841478bd43', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '29c768eb41ae69cc53f10400818678260a90b5c663dd13ff1add8786e9925402', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'b7d8cba1372ba76866aa9af1bcf6b1a3ec5d8cd00ff9d2f5229c474990b37d99', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '19c4ac30c08b9116f5348c12586c145086802ccb9b40e3983cc24572969e7f78', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '0b2bf568ab546ff257719fa77c4e59b0de659741ed5465cf099b83f8590c8da8', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'e0a7a7de4dc242614c486b39efdf588c78cbb40a5dbdf9b93acd8723d77bcd71', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: '24fa0565427a9bdbcb3f4af4b763107348d8b31d4b44e9a913b2732a41cafe01', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: 'fd7b6ed442106b324726f73bb792c1f2681435f2d773e3ba9fec9846d4bcf55a', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: '5cdb36a71b8864d424a32668d993cf5d25664c51a5db7fe9d8dfc4160d53f085', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '05c806ae88e76cd117290dd8b1652842dfd6897d2fd265ebfb512cfd7ab31d49', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '470ece3c70b2f0d6eb2e362adb69f092d3cfb0b710d465321464dcce8d1de6b5', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '6a9f46076bfb8b4630a23bd282aaeb388a47d8f238dfac7899c0075644ac94ed', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '0cf2b57376a84cc117063b7913a69d6d3a43c584dabd65b1c0997ef5714b4831', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'c70160647bb296ec8c1914c3bfd0bfe1256e07be31dbb3b249fe66fd84255d0a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: '5cf8b04a2f8effe93a0084e1cca5ffb2194c0e84e1a306c3221e1f117eaccf37', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '9dfdb2d519f79f7058132e751792b1dded65407d2175dee65b32c24a59011242', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '889e68d5400449579f217610a8074a177600c2c46aa25b3413fbb3839cd4d69c', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'b227ebfdd14cea60562d042c68b4f1be2a2b2c254858f0ad629efc2353bd34b4', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '725c5f55d1ec680edfb452211f86dd6dc51f5582ece080322b71ee63d64902fe', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: 'bad98820fd88304e8bdf0269473c6003e8f9ee825880ddd5ee8a6b1ec645ee14', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: '233cf015b3e5f7cca46eb0443185aa5921a617acad447b5492a76260c236d0fd', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: '4ae2c788390c65c1e9189cd6c4026c165c84bff311bb086698cb4c76a3c148fb', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: 'd9e93e6cee4415684d90a456c3d2d34037b8facfc3d745c93b0e3aac7b232d8d', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: '3c56988601d77e3e773e4acd9ef2ed0580efbd50624f4f9bb79cb1c9726357b0', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: 'e6cf6d84e2f594bf80ae549b5a11ec0c9987c82f9a79a4768641d945fc2059f6', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'efd885e93476b32f1c81a0a299f036943328d98e41d156d91ffd65a402fb8a15', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: '15d0ee223ec469a6cb9b6bd10a33421a85b2ede3d2002144a6d2f496357084f6', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: '4019958f23d3ecb033dcf2ead31f1dd234a73be2076ceb193c25a836188d1b8d', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: '3cb71397b527f80fd74dc8acdc523c026a42209b3f1003ca4f38ff1620e0f76e', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
