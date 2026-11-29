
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
      "chunk-CTeiBkpL.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BwC2OXVD.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwC2OXVD.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA4F8PTw.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-RRpYXW0P.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnazE2ck.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCo269h-.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DY7xIDHv.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0pMi9u.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKx6DzVF.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTk6uiv1.js",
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
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhsA_Yap.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C108PXER.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIIjhTaC.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C108PXER.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CAwdsdGH.js",
      "chunk-BiRs89Ym.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ci9CIBCp.js",
      "chunk-25nWyLGS.js",
      "chunk-BF5wcIFJ.js",
      "chunk-DGNjJRxE.js",
      "chunk-CH5A-esD.js"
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
    'index.csr.html': {size: 16193, hash: '6b9d5dc055e57467a2f3a0d08cb9a5f0a6d32a11db7fda1da581a75feab5af17', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '5810bc71929f2587af9b49a10e25a30517ae3d147c1b1b4f9eaac5bc0f2c1156', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: '8e6a0b4aedf6e6fb87c09b72345a4d63764161a8fd9f4c7a81f14e011dd49984', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: '46c6156685925444e804ef94ca8340036ee5e488a92ea7bc236c5157b9e04ab4', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: '102591050a797e439386c3378c260ca60696886b7a088101f503e5201253abbe', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: '96509344bdd1a8ef02d75d6610305dc2d4ae3d32ed0a2430f4e7d8ca9c1259c5', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: 'b02048da53af76556bc8fed9ba8eb91d16b7cf8b9491f3123b1a55c0d840d3c0', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: 'a48566ce7fa663e5c19b8dd242dfecc213f0bdb2280788e5a8208acb45aebbf8', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82243, hash: '14a2b74d1b064c5303b73085ad572f9c5535473bf425f624060f8ad9e7a77a5f', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: '180aa08cd96e681850f2c084ab99c52e6f7603d987a8b2866e655c782b35180a', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: '9f4ade7880c7426bfb2e8caaeb8e82877b3186cba8bcb813454501d87ce34d8a', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: '5a3bdd3b51e7f47fe0d9f8d602f6faa5e0aaa7aba98e4567725316464bbd7342', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: '81113babe4ac48c1a3e2a29c9c693b608be45b4be8522410ede4f7b680504481', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '5c5a95386c8fb1f11ba2a1970d3359c4724372359587f41be0953c9fa17f3406', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: 'd500cab3b47d3f1c7f1828b96b3ae87236a82e5ff702cd92b782b894db8a7bef', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: '545071e3ccc9e41344fbdf7292cc3ced28467c049918164d16f0b19d0540ecf5', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83409, hash: 'fea312d27bdfc977490eddf84f0c9b91eb1c10aeb724b03b803dee16e3f187ce', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 124963, hash: '12982e9c53ecc1b49586cdef6d7188954b55501a875cf7725f4d423e6473e841', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 124306, hash: '7ae8a3b5f03013d66ac6b36ff0a5646488b8ae2e9b2950b26d27043a67fa82d0', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 121436, hash: '84c6927e0b608c0e4195ae4f075e7c146c942ff68541f92dcd00b6048c5716c5', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 122975, hash: '592b326435841f5050977020fb683b4ca08ee77ab0c5c127a87e0b5496829f44', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 118417, hash: 'af513381524423cb7e6b17725cce323ae6e6dbe2ff16df31985940fc72f27d11', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: 'a57d030084f8ab5c55aaad87207305d507d1124abcba9c18f4d9556ee3945f9b', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67453, hash: 'c5c9f1ce91f04f6e636aca0e003afc550913cd10abbe75651cf88a3f79029431', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77752, hash: '0d21e2d4baf27ee657b0715f4408f910ffb81cf96901e5435ef926bb0007a68b', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76521, hash: 'dbfe2af3f3166b5b379a752a5c783fdd55d3bc7e36b0f295e86c29989dabd49c', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83218, hash: '0d523b895ec6397686a5f36aab2d45972a99db3adcaf81757038089b1af5d093', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: 'e50c69ffe79768fa6b7082f7f75fdc064dacbc78683e1f54b2e475ecca54e646', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '485cf134945b7269773f71d61d49d15758653566f0dc56e8d51803fc4eb2f95f', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '74fc54734385fc56050993910e4bb70339a10becb085025dbdac9316b93c3c96', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: 'dd9f108f17880e335f629fc7b3dafdc4867caa2a1538118d8259b280a893949a', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: 'da3045d1153cc58b486124b7cf70f414b3df301d18484b1b803708ad28fb94e7', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: 'b2dbd90f2ae0df297f1610afbcd424987a167019e68fd7279edebd3910f6fcfc', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: 'c17fd02e9471c5cee0951608c7a0f892f195bb66f5040630203081d75b7524e0', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70518, hash: '2615fc3c39fae96079f920998119349ac631d99eb934273221f4b3d62f2c79e0', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96507, hash: '92c4f0afed5ccfebf4b923cddc19e3acaf16071f40be8122e92102cc473eac79', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69998, hash: '746cee84df75119bb41a2dd63efbea02679da6e732745757687b36f774b766e1', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '7fb425ce8945af5aa1ae6629e88aa36b93ef4edbaee9618761345a87f8de8177', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: '58efe1cec908dc9a85c26b8f763a2dfd4036677f0c1d442f470ecdc903da3f0b', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104438, hash: 'b9f2ba6d522d5c249c4313eff50210f520c6d30e2a1855e90dc1550565b5a3da', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94477, hash: '0981e5c8569e4478b5d7f13b1990064e66c8aa1f52f689813f64c2b513dd7e7a', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94398, hash: '5caa24b5377bbe135a619e12a52a838a71cf1224c22bab217bac5b341e355b57', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 118125, hash: '5073de163b92df6d917c3de2cda09c5eed2fcf222bfe8ca719b7823f45798e46', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95080, hash: '1546028a66456eaeccce44c6a71b3126f846f39c72ddf834301eea5cd50fb241', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107910, hash: 'a02856f9666e1e14a83ba978f1426f4017a9a8f1c182b0b0cce186c3806a7b7b', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95312, hash: '30f18b4b3d4340720fe5cd6c6897dca56cd16e26079b3113abfec081d127fedf', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94467, hash: '9276730ee1367364b01c20042d281cd5bd99261e9f4f587ed0ef4770d425b9f5', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119494, hash: '9639f2286498d948c09289f7df81bc0b611f5a212da1716a76538d93a7f0d64f', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103829, hash: 'c13d00fa07c7a6b1557bff35f1f565cc114316af4d379ea64d3892031c7f0c74', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107891, hash: 'c811a7e4dc355976402d261f8379afc7ee76e68ea88ba8b595d8cadec5ae8a88', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118725, hash: 'bb338a11a5b6030ea037805d1b1ba6b8c61382b81a021722842713186cb04d77', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112353, hash: '5cbd6b4c96df69d65a2e8287f9314adcfac00dedd30f1299074465e3ca6f6ebe', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 118489, hash: 'b5c02840291a6ee989d32d848df114fc9b1c0b0b1acc296a9a232d3ee9d0b298', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 120977, hash: 'd03c4cef2a07d961e3b8be4bd27eebff5a2a5db9a4405912fe9aa7eca7457bc2', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 119369, hash: 'aa08203f80ef2ce4885b8fa8b6a5216a28d1aa9b38dea5dbf2f2ba4f5b018bf5', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 118749, hash: '3d9935b79fa9813563fcaa07dbc324ac2963341e0f4a85fd40e313518ea2487a', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 124478, hash: '8f0e3d4b69999c06f6f8840c8432f3e4f03d4b4782a38c12ad409a15772465af', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
