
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
      "chunk-CMxzdymD.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BlkwRcix.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BlkwRcix.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-sYEtqaid.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGZOmBTg.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0DPxP2.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ejvnpUuI.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMUKjLoG.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSPousHM.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CkXb3NUP.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVaU8MwK.js",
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
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CKUiwl9j.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTznG47W.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCWYXdHk.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTznG47W.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CVPUbzMv.js",
      "chunk-CAUHzx4R.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiD7p2YY.js",
      "chunk-8thjW1VI.js",
      "chunk-pkerZ-tb.js",
      "chunk-pl-CGz-n.js",
      "chunk-B8s_se_Q.js"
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
    'index.csr.html': {size: 16302, hash: '984400ec5a46da8c98b8fcd8ca9620144533df04711e7ca6296f00e3feed276b', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '0d83a406f4779f3a0ad82727968fb1349774372a25d8883b1b23c0e83c716ef4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: 'b255a099fc774aa4da1293d6b82e758756e5110754d036bc2959d454a76a1894', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'a453de464e12ddef1a9c464c366b932573784f980477cc9539735b040f76e2a9', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '788df84c98c75a5bf473c4da5ba5621bc46c68e3b7581fdd58d34bc04b9a1222', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '359aca67802c6f51407a6bc6fd6b8386daa38c35c5adf998123f2d531b682bcc', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '6c76e6edeebdaa5b68a7c5c762a504da106c7d173c32ff1186e264da734e6719', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115657, hash: 'd6a0dbcbbbfbb2e42768cb01bab80d1f8ce3d592f4f366af434ba180c9fc7c8d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'e50b8a0a85edd3d41add80cfee38841db4a79e3e785aad4e326966a9331e8eb3', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '8c41c385323db22b2400429e460cddeb7a70289f9a5910f3fb009f276efcc8dc', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'e4a6917de0b0a5abf50d71ef38edf4c657c68847d30fb0627464712daae2bed8', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'bdc64dc23db73da131a763b572fb26c4fd279371e5f8c171afd7fb038075b03a', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '601401f85549c4b3a31fafaba720ab7391ec7824fdaa9d9c4fcf042d8fa123f7', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95180, hash: '53ff7f5cffeafc415ec0c3c0bf08a8cbda7372811316a59c0cd0334604a26560', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 95928, hash: '6add0ae7679667ef515be565a050aea9a4227facd7e087d47927477630cf7a69', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97151, hash: '35f0259f1932eba07a078de7e9d248c1925f6cd149f3335e24197e83ed38b84f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104554, hash: 'fb11cc079a451fdec81cbcb4acb5a47ddec4ec6fc29bfec94597300b5ef03285', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153203, hash: '826427c5b88b9e118879db2a1ba6cd03110ef57d730530bbc7e225d23165b587', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152567, hash: 'e610ddd391c529d33d513d64ead0887284fccf50740a678a8af55040d1b0886d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148054, hash: 'f7aa69afb5fae4cac8a751e550816ca589e7cf0f4c789c9405488e121fc29cdb', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151457, hash: 'fe5c2cffaf7f9e78337ebcd232f88e3cad98a7b73440db94fdf3f591126d86f3', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148420, hash: 'a499b4606ae40c81c4df2e3a058327c9d740e80bdc5bcd2ee995dd657f581063', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: 'b7dfee64e7555064031f97beb88e02badabce4c97c1ce66733aad7183a09af2e', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'e2245e23d1b75500cbc6265bf0c5a08bbcecb5bbe0ab885a60993a9f59da9c4b', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: 'b7a668dabd8312bf0b678c8923fcf4a8cf97a2ea3f7c055dbc7e087b0bb0fd08', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '92f2c33b06c9159e0c6d737da00c1935ed5c93aa6f20e92f1d140576bc20019c', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: 'fb18a7f3c19d33b6bd54de4f3ce1af1799cd77798167c559a75948ba17440af0', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '0fd8ec047938f4bd625208ef2bd34e79244fde58c61a650186e24ca74c67a551', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: 'ae7897f4ce3138afa60b9ff58275f910d96cf477583faf71c15deb3698c0a69f', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: 'b0b449e17bf0514021a8cc93ab207c5d1647aed012039667469fe4dce68c1841', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119959, hash: '9508764d93fc6c0759a19e00bac49d48589a91e1130c2ede0a79801339e2e8bc', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119755, hash: '029fdd992cb7b718c93fd836d594ba0d9cf6e085dd3b099bdefb178bd70fecfe', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: 'f658e022021d1fe8a142e98cf7a80b746ef8782552da50c70a0f359c3cb881de', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: '62f3e1d8b4882586db4ad3f12d0be8405a702533f5d6fd85f928c8423c3e9c88', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: '205e6065f58a94556896495d379b9c51c3b3850a272165240dbdfd349b361438', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: 'fbaeae42634a3b2c99bd6b01c562bb50f845568c2a53b71e5e9c19f0efad9051', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: '981906e0007981603475be7e54553aeb587886a58692cc049becdbe4f0cc9276', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144242, hash: 'af3e59a6a47b3ac70b13a52607a4089e00ad0341d13df4eed0a8df5e04e64770', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: 'dfa4f22aa301e37186f617db9d0a828beffcaa68e960733df8c34bef34b927fe', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '3393ac67125a7503ae4375eae95b503f51b800a5efbcdb39bca208a63830a3f4', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'd5f430fe0446457d5bb834fdb994aee0c4f65f7babc791a6bccbd1294d3426a9', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'af425fc4ab0f10fc3f61dd771944b0faf74fcc3bd94bc6fb5b156d48b22fb906', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100572, hash: '3a02271b2bc2523e2aad20a3d9ddc235e0314ed6a353fc153771691b02068c59', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92920, hash: 'eadd733dce5ebc899a99ffe3cf2f3f542f1f1fecbc20963a6d288ed256df77cd', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '79cb45dc29b4eb9759cb6a91d29109dd182766f4031dbf2948b74058f45aeec3', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '3c18c4a54531c59ea103890c38dfd7481836cf87e17ed8b7ccadf7dcdfac276d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '41ea3a88d30fa1be758fabc34475f8fe23f88564c102152c0a09be4910993d76', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: 'e82b1e70c054d47506dd2d8410ff1bafe7796e262cd42d1218e9cb4bb4a5cfd8', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: '0ff5f120787730c14b16fb79acf51e70f084f7e498d5456434680006ea83fd3e', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: '1ea446c794619e7325aa089ca7b7be0cfbda7080fb9077092c83aaba11905d3d', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: '4d2f83ddddb6f23787180b6ec806e7d450892743b089ef5827e026b407a0bd5a', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: 'ba7dabdea4d137d90b12d9370235b43c342802a6a77be0735ca5513c2984f72b', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148196, hash: 'd235bd3f6ffd4dd889dc5c33d6633b0c68f9d897c69c2acef7bd559925ab7472', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147526, hash: 'a5bacaa34dfef3b9a5beb11b212a392da50a9756d3299667f8f5bc8fbb7e3c7e', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 147809, hash: '683562e6b537c972ef28e25dc5f02af445ff3cc36b5b41f23b8fc97a7a394e57', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 149813, hash: 'dbc5b31546fa1f3b26d972c8465dce2351f370a83097f98412075711f0d38076', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152699, hash: '7fc4bf413343b60a28df3f10562a9f11b68f9db3109883d36a82ba21af75bc1a', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
