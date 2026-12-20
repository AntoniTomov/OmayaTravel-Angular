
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
    'destinations/index.html': {size: 89177, hash: '601401f85549c4b3a31fafaba720ab7391ec7824fdaa9d9c4fcf042d8fa123f7', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95180, hash: '53ff7f5cffeafc415ec0c3c0bf08a8cbda7372811316a59c0cd0334604a26560', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 95928, hash: '6add0ae7679667ef515be565a050aea9a4227facd7e087d47927477630cf7a69', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97151, hash: '35f0259f1932eba07a078de7e9d248c1925f6cd149f3335e24197e83ed38b84f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104554, hash: 'fb11cc079a451fdec81cbcb4acb5a47ddec4ec6fc29bfec94597300b5ef03285', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115657, hash: 'd6a0dbcbbbfbb2e42768cb01bab80d1f8ce3d592f4f366af434ba180c9fc7c8d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'e50b8a0a85edd3d41add80cfee38841db4a79e3e785aad4e326966a9331e8eb3', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '8c41c385323db22b2400429e460cddeb7a70289f9a5910f3fb009f276efcc8dc', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'e4a6917de0b0a5abf50d71ef38edf4c657c68847d30fb0627464712daae2bed8', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'bdc64dc23db73da131a763b572fb26c4fd279371e5f8c171afd7fb038075b03a', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '904bad5e19430b9fa0a08ef7f59ea7cdd32b5e9d9b61ee9fa82b89e3fe775ba7', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '18dc9f8020925053f5358c047d840d2f6031851e24298b738ddce62581c37932', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '033ea666efc65fa704a1f242922e8842f5a3cbc82f4102042be2fdff9440f32c', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '6d06800f8fe4d0ca32324556ae43b133025a757203adc974130c9c317b822dc2', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '5c7b12f211547ef8c6df5496706417735cf0974512e893b160a54d8571f4550a', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '861ee1756e3a86c923f4840a53bdb917f550062ac068ed6c58f0af09f4960a48', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '231c4642ed99d0a4e2390174443dc35ff37b113a2f721cc7aaeceb71adf93a0a', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '2c15da31de910f63e9b51f1babd30a2f1814c6e4d6f1bdbddc485f2b68406ad8', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: 'a2ce23165d5b440c3bba203d16d95eae8812c757dcd19e72cb270375ed278089', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: 'de439e1c1f9a0a660f5be444e7849ecd39df8387aab85e3ec659e701becd2089', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153203, hash: '826427c5b88b9e118879db2a1ba6cd03110ef57d730530bbc7e225d23165b587', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152567, hash: 'e610ddd391c529d33d513d64ead0887284fccf50740a678a8af55040d1b0886d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148054, hash: 'f7aa69afb5fae4cac8a751e550816ca589e7cf0f4c789c9405488e121fc29cdb', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151457, hash: 'fe5c2cffaf7f9e78337ebcd232f88e3cad98a7b73440db94fdf3f591126d86f3', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148420, hash: 'a499b4606ae40c81c4df2e3a058327c9d740e80bdc5bcd2ee995dd657f581063', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: '33b35ab09fdc9540e1982a8cba32bfdb177a076387814dd0337cb2a9bb60b777', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: '26c2d39fdd0ea3dcc06fca8df431b2d6bb94e6676b409e3b63a072de9a8c5883', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '8ac33dd57eebf7b4673b8d67f2aad6229a11b1219e0138c9a122b8e82d7b0749', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: '255684aed93281341faed26a44a73d0834c1d7eb19c881225f65a7a3ed101848', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: 'b38276140beb202a1338fa25dc6666ca5dd88df2fb6c8a179d059db2b75ab464', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100556, hash: 'cddfe2542f87c32dc73f239015e7acf0eea9c1872e0e96941c608350eb7e6406', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92910, hash: 'cfc27a2794a57c5712a6d5b1f529fcf8c42baf48e84278bb1436aff4248c1cdd', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: 'c71e51423927cdb8c50010f44f5afa4e4748ed795cda069398dab8a8840d9b70', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '2bf0767cae62151bf1f68917c11f40b6601ba16193fdee8079e56d22806a6e16', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '4b309a26562323ea13f2f1c6a3e2e61ad29c2fe4aaa40d09011d44899c93004a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144281, hash: 'ae2d127953c509313b686995c2aa40694c56ea30ad28825f3a6a89cb6b5cd4d5', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99110, hash: '985d977bc48b788857b0a87781635a0c15eae62318a87b79079452d061ccf00e', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 111819, hash: '53c022f753de5c47e6926cd13c14150bed4f3adf536bf92124924b7dfb3e68e3', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99323, hash: '0d37df17139d01dec08606cf718fc162c66af4fda9040881c643d6c77ce89891', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98497, hash: 'e89d6bb66420704ea4ed476de7c4f972f5ec5ce1a11142d12f7ebef7cc4b8b8f', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123573, hash: '009bd0ee1f8e2af20f357fdc3fc3d5715870834b6512828fbaf02a09af8ae99e', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107915, hash: '789a6996daf2cd7ed5f28ca91bdf30550afc1b0169060284ae202f7c1c079148', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111974, hash: 'e9b860e8705f5b782730a8010cba7ed8eab2bbdc95588914b2e65862ba309979', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122804, hash: '0927f8d0ae225083d85181941b7f90b1f9dd6297c5d502df396951c1164a4800', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116435, hash: '2f0d7bb6ea9b9bcae6d4403d9e798b119140a531cc495cb01056f9a396582843', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148186, hash: 'd4caa6bebfabd17a20a57bf5676e8e841400e1fbc1582fa31090184c020362b8', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147509, hash: 'e849ceb838dff31dcb080222922901217f3bb38f7b19d2b13cf58dca06d97a92', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 147799, hash: '29976dfb3d630a5f812d393cfadbcc9a5bebeb757f6c8e5f4800349abf1b1655', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 149800, hash: '8b1ddf1fd76b19b9af1b6a19c48427ffaef51602cb6c86cc1bb72b3091ecda8d', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152686, hash: '81aaf6fa382f3b656a0483e7c5e16b600d8190c5bfc2d5c726bd0b61e86ada9c', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
