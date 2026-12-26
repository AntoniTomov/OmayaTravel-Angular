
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
      "chunk-CGFEPKjS.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DGzmWQSv.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DGzmWQSv.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEpo8Gq5.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiseWwRj.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XHaQycHp.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4VEbT9p.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVjsObnp.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CwA0LgL_.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-FVMOHyCK.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwRwJjAY.js",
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
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE6EV7mz.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KmCx4K5q.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-50_uZDxi.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KmCx4K5q.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BqntA7eN.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CvVSomzC.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CaVaXWkS.js",
      "chunk-K0nBC-Ti.js",
      "chunk-CKhiJW92.js",
      "chunk-DeKxmT90.js",
      "chunk-CTHfdUQa.js"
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
    'index.csr.html': {size: 16302, hash: '672785594e26b1aa3f93c7a63a67107ee3544555692322306d7649876aa0a471', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'dce468baae2195c889e88cc0882d1acabcbff25df5038ab776f29640e0b6df64', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '6c924688f7c8d33c6a9b5517aa7746c60099eb8259466980d0f1b01f1cf53c2e', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'c433628441e03e038e20dbe7997486e7d74b47b139198f48b5489d2dcf4640b7', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '6b71399699c0c5fea740a83b933a47674321180e0476edafbdc26e6b71578425', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '619115a9c534e4518f7c30899356ba376769ec8aa72bbf1c938fb8ef1b2050d3', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: 'ee81915c287ecfa9ae72c3c7ab078a51b01b2572bb3696e1bb09694a9b85c65e', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '19631cb97b3697a664ae73fd340b2a167dcd5ed481dabc9e15581a2fbfdc519d', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '2dee73ee431faaac2125e63ca8a63fd2d7a0fb8f687870214877ea4911af2be4', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: '42e870bd1a8445f5d871ae417d63c04c941f65a1f72a6d3eb240f9ddf2e23159', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: '24b4cbdd1aad38ad7560dec807d98b0aa263f0151550cfa813abcb85b067f730', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '28bee547c549ba709fcd5aa03e91ddde238c69f21d8780c258270d022a30f125', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: 'a6ed5e4c2fdd80b37ee9b75825d224300e8b97e628d92452a8dafd76844bd6fc', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'f62910a88711081a663168447ed4b8715402b34e90dd2713c05a8bac4f77a96b', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: 'dfc23dfaf9387a89b35bd60a2f0865f7a2a92e7d520389f15019744e06e46809', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'd419af5d916a0d670a94d64a2fc2feefed4a7e023378e4ad54ee16e6c1b2eef6', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'bd0b6bd310867062ba652d698e213dcd03b5b0c79183238647ae5c4ca22b1e2b', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'fab6b5480357a3fbe2b0ae481bceab724a0fcff89f74408d3f40fe7f2ada35ea', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '7dd3fcefd392f8a3f06d957a12be75521670eab2d47b9414f315aa1499dcd8c9', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: 'efbbf9fe78028159023e0128efebb8da0db762ddd58b4f14ea007cbd333514a0', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: '0b0245084fb069f3bc2e7cbcee08355d44caa00106a4a3ef9c5acd27f967a653', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: 'b3dc6165c134a980488b80e9a1fe79e0d4d5e5c5022b25433df88328e2360d38', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '533f374da4de37e4c50fd79b0e153d9651c7000383acd244e988831e67af78d4', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'b2e361bd223608a00eec8a97c22270870d26d46c86bd28a24be21692025aa084', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '13fbedb0d9dac5cb2f828f2202702f769a6f0fb17cacd39d83a63061f77338e9', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '4ed0fd6352818c70f8cc4ea2407b57b52831ff1f9e3f9eca04ec9f852790444e', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: 'b17ebd98003fd3061d8c5015a51b9f50fed46c3c4d31d0b5e2c5582a4fb9e327', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: 'e6524822bf273a6057d2da15c088cd8a2ac5e6f054d83d254c4fc38f2b5610e1', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: '3a223d89d9f9ef5a8744f3ea769084d46633ac1b5d4a4a8b93b8946507b2d723', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: '56d0d1b9502e76cf1c1542e7be299747864c960f599858ebc36daa72d755b6fb', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: 'bba597c507b345d1d15d81fe99d0e0615fc3403fe6acf31652d963598deb2392', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: '223c0f3f6c6b04d8a1ff92f0b0f8091ab764d7dd7771e4b8ebd8e911a65b1b97', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92089, hash: '1f110273b74e21f9f45160034194529ab20dee469fd476e58cef2f459ff9f84e', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91866, hash: '216ac8d905e99f650151b3dfa7b27f7f7e51b836559d81830f4ef51e190850ca', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: '6098a1b00f5ed7e678398f4791be26d035aba5f2acd7fb4bf6cd0c5c6a679792', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100682, hash: 'e2753a28e89ec636a84ec7ea97c5eded5e4f521eba4a059916da856eba5fa805', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: 'd7a646b9aabe2ee208942cb8e23ac0e7638bf7e7d7a1d90373e8387b6bbd61a3', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100681, hash: '6e4c740d4632d3533cc4972f058db69c8a13efca4d39193efc30e9f2edb5b5bb', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 93001, hash: 'd557243b1432be244ee58601a8ba42aaf5d075483e5017ad48af64f573648ecd', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '75e672f35c794f8e77c4b82ea5c0e4c2ff1c0999ea5c65ce8bbb97bf57ef3597', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '2aee46ef50fa743fa006542a35e57a60ad66df84089fda20a35592433c8d2c34', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '258b9dce6d03c5f7a1e83695bc7f10ad84ff6b9f39190cae1a6179588fbe350d', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144576, hash: '637ae42e761fd96e4e0afef7d73a93a36fec868078bfbd6d7b6afa0262576623', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '9365281893d717be1e73faab25b5ad5ea516700af94a0d101adcc0e0424f8c28', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '23c40a6b0f75b2ac8a5622e468b78897d5b0cac1e845d2c7545c9e3afb6c50a6', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'c9dc813f7f87b548cd91f8ecc3286ddb3437b36fad76385c906f08fb60b27466', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '15812aef5610a47c3820585f083f1c18c73da34515ed2695e0e022c8cf8fa59d', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123297, hash: '089afb7a20c175e5783d8a636244dbf0fcda611601ff821fbe0a491fafb79cc9', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107776, hash: 'de1be4b00351fd9a1d1170e2a1fe7d32a67929b55796af51003f6ab1e6503d39', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111786, hash: '29a731f928741ee902b497f60f83544544eef94cb00f6c8e019370ffd0840103', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122544, hash: 'ccee6524ae8cfde9bc56e377e2da02b5403b47b01da27d7634d82327509769cb', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116261, hash: 'b0e2bb5eeb49280983fb0f85c1947590b558c3bca5dd752e449e2ee53e423650', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148179, hash: '81f97625ed13782cc04c3ffa8503d5700fa2775526220c36e8230452024dcacb', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147806, hash: '1ab1607d3318bdeddd79af12994e323940bde627dbf8552535435abdaca0288d', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148102, hash: '0f6ac10f862c1e6db660e926e322189058725aa693c7aa82a6c00f78999eb5a7', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150104, hash: '363bbc8b65eb1a73cbd43e93e32a150ae89445594d0e6ab1359ee1ec24cb67d2', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152989, hash: '45622c4528d80026d199c02abc6605a86a3174ca49e328a5cd985f8785057588', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
