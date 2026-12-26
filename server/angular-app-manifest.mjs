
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
    'index.html': {size: 115738, hash: 'a6ed5e4c2fdd80b37ee9b75825d224300e8b97e628d92452a8dafd76844bd6fc', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'f62910a88711081a663168447ed4b8715402b34e90dd2713c05a8bac4f77a96b', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: 'dfc23dfaf9387a89b35bd60a2f0865f7a2a92e7d520389f15019744e06e46809', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'd419af5d916a0d670a94d64a2fc2feefed4a7e023378e4ad54ee16e6c1b2eef6', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'bd0b6bd310867062ba652d698e213dcd03b5b0c79183238647ae5c4ca22b1e2b', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '19631cb97b3697a664ae73fd340b2a167dcd5ed481dabc9e15581a2fbfdc519d', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '2dee73ee431faaac2125e63ca8a63fd2d7a0fb8f687870214877ea4911af2be4', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: '42e870bd1a8445f5d871ae417d63c04c941f65a1f72a6d3eb240f9ddf2e23159', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: '24b4cbdd1aad38ad7560dec807d98b0aa263f0151550cfa813abcb85b067f730', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '28bee547c549ba709fcd5aa03e91ddde238c69f21d8780c258270d022a30f125', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: 'e6524822bf273a6057d2da15c088cd8a2ac5e6f054d83d254c4fc38f2b5610e1', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: '3a223d89d9f9ef5a8744f3ea769084d46633ac1b5d4a4a8b93b8946507b2d723', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: '56d0d1b9502e76cf1c1542e7be299747864c960f599858ebc36daa72d755b6fb', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: 'bba597c507b345d1d15d81fe99d0e0615fc3403fe6acf31652d963598deb2392', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: '223c0f3f6c6b04d8a1ff92f0b0f8091ab764d7dd7771e4b8ebd8e911a65b1b97', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: 'f2fa55fa2ff38be94077a66943aebfc6e27c71107e6418f6f9937afa6fda6e06', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '5a17f5a60524e3b227ee530fe05ca688b4931802747ca805b9712f7f6ff47c01', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: 'e35ddd3e35e0138e80a7c98e72e67c3f94595b23c08737013a8d49e4811793b0', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: 'd7772fc7455f566114230f9853ea048f5fa60ea1ff388c26013317dd9229bd5a', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '23e39e95215d526d0a2066c70992ba1553ca409a131ee03f1d8f87c663af9a0b', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '9a58b7083c1a2e53f3e0f8752b2a0cf0d1e94b4ce57e476eb16b7876a6bb3bb3', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: 'd3c1bdab90199e042791a137206ff8e39eb6da0e96fa980600a71f74a2981346', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '2b8e386d8917cd856fc99618ee1471b827f7516cbd2447096bdc952e455aef33', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119961, hash: '21eff9b0e94bf5e07442da02596d68d4934dd328b17e955bdcbb3cd5bfde3baa', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119759, hash: '77450e01f60d91d2738b5917ec3a70b7b1194db7a1598aca58fd1a1763aca8e1', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: 'f0505c3cf8a4cd8ed7a5eb90982f240b065d188b4a8ed78d4c53cc6ac8de358f', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: 'b3c65b378834ac518884bc0e703b2292e3b8db0b99b21e241dc1e7927bf6e0f7', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: '4fdca641c8e027aac3018324b80a39a35f8d8d894c54f30343f6c725300471b3', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: '5b2fae4184992079e5121e468ce7484654d64d4bd6ab7ab3a8bc2092510dcec1', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: '996b50ebff4f36177c444dae6f8f3deb7d788d9bbd688643548b69d1d3c9fc1a', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144549, hash: '8ea49ac5302e1dc77e4e698aa927d7133e6a5bfd1c148c143725e66afacf9129', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: 'f84f8ebc77f53964c7add6f028a64c3b5cd14432811252c1d57ef7b69572e268', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: 'f22dda5837b83567ae679cae98f229f3778830109c6ecbe782ab1e9ca1f8df66', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'f1a6a984c7e791085a65bf584d5018afb379843afcd9783136346879a55b7fd9', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '1dce564527c2403536b3e108f89bb01c6627ccce0f813bd1dac37ef40da8a24e', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100690, hash: 'dc2286603e948f689b4e44bdb6c0215c18dec6ea05a07493a7e9985f90614db8', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 93010, hash: '5c7e40a3580e56fae55349b9ce0eb02dcd84d81fefb3741fe340592d632bb026', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: 'fd4e26f77831401de2423e531ef5e2ff398669b45a3372811384f506b9a12534', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '6f27e2e683579ee9fd880c27099d81044347025c0f57682097b97b999ddba14d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: 'cd8d1a44c8b3b66637751ed0b30c41e8eb112977c2d7d69c221ad90f66114f1f', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: '044c2b970deaddf9927ec132fe0baa360cb2bd1afaa9b4840c565629575126c1', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: 'eef53691df5622e1b2ca71699c7c84c561a4dcbe88834602eed9d4f969d70aae', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: '05bbaeeb995bbd5d2f2a821d61b3c172fc6c7b38225e3f4c9e66778e3ac2d5d0', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: 'd44c391ef2d2c2f9a57d2dd49562b34607d6078ec3c3ee27a1a2ca5b3e680266', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: '43091327ebecdaa7b99dce266d13e146c488c422ff9eca3854bebc8231b885c7', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148197, hash: '540cb8965ea1d3630a5081934856cef1315eabba13397420bbee8d2a41976178', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147833, hash: 'd8ba20e456cb683f5154939476fd5685da2af58bbd424e4b063e961bc66ad3ef', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148116, hash: 'c23e6f8d598e9c46d98b3b4dbf1d5e1d6f95a5cc25298b8079b2bb2c56d9c9d5', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150120, hash: '8a5745a6b528fc7b3d122f3a6c9368a7d6f71bb8e0991f506853ab8e64c244a2', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153006, hash: '9606a2664a3369063cef702ed9f8c22e943ddab7c3ccd8827b64809950d35b4e', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
