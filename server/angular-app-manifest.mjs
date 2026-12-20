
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
      "chunk-Ddc4aBOk.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-Cm-UN50v.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm-UN50v.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7wQg6jou.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CS4duaQE.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMDk1NQo.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O5-PY7wW.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BDWwl1KK.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B8YnUhbe.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSTftHIr.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-zF9MWXx6.js",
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
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrZx3DUr.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-74LhIzPr.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dv3jR1U4.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-74LhIzPr.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CxOUgwUI.js",
      "chunk-wnlaSvcY.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6keYqcI.js",
      "chunk-8thjW1VI.js",
      "chunk-DlgDGGuV.js",
      "chunk-CZnMIIpj.js",
      "chunk-BEWR4JRh.js"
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
    'index.csr.html': {size: 16302, hash: '1db33fb8e6ba9782c99b1d36e0abea5f57f136eae37eafc5dba5cb1c00251663', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '2efb30fc782cc49bee20dbf875eb2a2078c3b864c809d033151b02e6a5dc6a25', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: 'e141d404d70cbaeed9ed28bd656ff765bfdde66c2174b3783c6b1b948300a235', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'd22a907bd425dd7709dfc98945a4d64e997bce6ad7bd14ef75874754aaf263e3', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '0140533a903603254ce62311791659aca9cbd6da5c36064f4fca188f1c2fc97f', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: 'fe9f8e7817a3d0539a6aad8900b199a72f9923efef870b150dc240cd18209581', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '68f052699d05b1fee47a312d240f051e22a3c02af55292e10f865c90f5a9e97d', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115657, hash: '81b5be7b94927190ffecb4efa99a76d6399eab40607dff96fb029c395e748d4e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'cbd37581ed789aeac65d7f4586e90b3f1d07ce77a4289dc23804f29f221b16aa', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '16bb8f29a31e32151c24eca2cb220ffe82b4ab5c65795e2a9a5152974be9a1cc', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '0781baca72018ceabedd4139eaca2c75f2b7a4108c43f634573533008b636ef6', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: '6ac4dc4e1ebd939f621f9039f5ff59bce179e19e37af0eeb4e96910e37ed81e5', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: 'fe16fde9536f98186dc739f9e36be1d4db2c586a483b10d0b5430c6b736c44bc', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95180, hash: '43a2b2b31e251dc74987c1e0d5315055a7ecc5af10cc126c933789d6941e51f6', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 95928, hash: '2021425bcf018f3af091f3c008d1596169507851014e4be532e7a1594a05735d', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97151, hash: '85111914957c19276929d8760d6e2d66db95139ce86ddcd71288f1d39f0c9d0e', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104554, hash: '964e83bcc2b7f43825cd26f1c578f195f67807511732f05684a73c9045d6ffd7', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '5886c2b0b6b72e2268103ea005175c4c87ac7db79c57f298ad2db82845e5d8b6', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'b725842126f5481db0e6dac08eb418730ecc9bae9ee4c3bb85a9ba61fc50261f', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '8fa867b8fae734328e6a1c626f3df5a59b0fa23a08526d2f2a53a5b76bdaa513', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '5d83cbb345d40a6373e1dab4e10e2dfcd966cb8feb211ec5641e7f19cdc29541', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '244e5b284a3d84a8c4923039beebb81f879ea64e9d7ec41dbf7d9c706cc821b4', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153203, hash: '889250f73f9221fcb13e05e1d8f8684280b561db5c9833e8ffbd67aea474a9fd', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152567, hash: 'be921a10bb7e854aa8677c596bb3aca4a3e14c7c525a834b266d4913dc27b267', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148054, hash: '399c18147c7820fc85f6d66fc31cc5e037674d414d20975aa6f38e3d0737f80f', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151457, hash: '1e55567b2facfb06eda30830e63f7aa6c04241bb5a7a6ec2655b7b86c6f97e6e', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148420, hash: '900e64de269212cfd41607ee7679ef2ec4d3141eebb3d29f34216f8e5a242689', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'f0525c5138d6599d6ce0701b83b86702f604cdd288f0e8b872b77120e1150b79', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: 'a384c2c3c116bdfa4786df50c9ce74230e7792ea929e61b4a77ecd3a206d2bdc', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '1c303cb80b361f3a84c71bd80a85d961434874537a79dd139e48bf9760d7a348', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119959, hash: 'e66bd3aeca570cb8b28295f2e77119d98feffd26039aa351f5db07854cf9c8c3', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119755, hash: '2eae629d5d978803324054255f7081c2733df114abee5cfe0eb283de6ec6b715', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: 'c9b2326291bf57bbe357cd9967ebe2b268d3f01488f5550bae4febdc7318ee50', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: '7e3f56d3eddcea1303250d22fc60114f08470fcb4abde4349908c8789b73fa5b', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '58be011906762f9ca9e4dfc65b731c1c53d5848837b7570c27f729c1295b382d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: '44ac4695c9ccae56764b4a829caeee4092a73228123d2321055ff334ffb31513', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: '76b364a6551d6557a0b3a9b556e2a0c38ee88795ce16369fb36ccee121a53e73', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144231, hash: '4448cd83114a774810d28996637b1e0e48c0eb7f5145733014d2ce31fc99a779', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '96c44cbc176fe6f8eba54f5ce3ee2dfa644699670c0f010948de1fe5240e75a4', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: 'ab2382fb7eaa3a13b9929ac1d3cc3c5568e38ca7b3e3eec80b34cb37e0bccb14', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'bfbc5dc1e8aa6df918ed65eb6f6a2a2da31761e8b57db4a3df4c1fa40d7999c6', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'f85b199ca60e9d75e4ccab8cbd53ef095a5d24583b60fb1a048810780632e972', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100572, hash: 'ca6a1415ce25167a58cacbed99b609d7e8297b27cdb792b1fe74d5b2087208bc', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92920, hash: 'ca31567e1472ae10980fb710c55530cde95d10c0761f74a3ebf742c1d00b4310', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '735f52d500a722109a4b85e8e26e474fbee9e80c6d0d5cc4748283dff3490ab5', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: 'c1576a8ffd3a98e79772f4c33714768410e6b6c398698ccdb2f5fb822e2c55a6', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '3dd0d90033514939ccbeacfb7f620ab55cb321486d4ce6a6b51d26f4398da9f7', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123339, hash: '9cbc21c1fe7713ce328aee2ce8923c2ce7c47a2ef6830d3abf58a920f14ba765', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107800, hash: 'd7d14cb13f8f41b83606ea4d9b94448ceb55829e40a002e3474bb6d5dbc5a4a7', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111816, hash: 'edc64dd05e367f1a6016d204f3a568b4957fefdcb0f8460ef6b474dbffa77d3b', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122584, hash: '42590b4c85de9e2a403c255eb9bc840fdd4ac8ea2b9baaeb59876d5d418305c9', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116287, hash: '2d57367edba79e25c83f2b25a1a9be96731cf3e47437df954a56db3d9a3583ba', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148186, hash: 'e844ddf33d689c5f45b0f8a0694c86fc4a86d1247853436e4fc7fa24780f6946', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147509, hash: '67e95cd92803c636c3f8a2d783278626059f110d67be68069d42a430ca8c9ebf', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 147799, hash: '7370aea88e62df1c2c9c3529ece033b69bc4f593e8097401096986a471987f39', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 149800, hash: 'fe6731ac85d5dd4f48adfd25da891b7dbee44c4d11ff2b375541436d8a85c8a4', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152686, hash: 'cb4007c8c29c6ec7e755603b212e65e7ddaf3485e2ee7df0e10ad352934059cb', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
