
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
      "chunk-Bni-DT_3.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CbUCLT4N.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CbUCLT4N.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DQxZWQBH.js",
      "chunk-Cw8dwgQd.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DGx7OO-T.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0fSKH8q.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA96Ld4g.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BG2ZC4ub.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hWW-uikn.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-_D7Fr_yL.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HhZ_4yJR.js",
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
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ub0MvFR5.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIPErlSF.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWj96mpL.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIPErlSF.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DhbEE1v4.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-DpVl89nG.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8SQztb2.js",
      "chunk-ws1eRlOo.js",
      "chunk-CUz1e0mD.js",
      "chunk-Cw8dwgQd.js",
      "chunk-DkpUfPws.js"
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
    'index.csr.html': {size: 16302, hash: '346d258d328338e52e25194a2b1233b06d77d2abff978fd411c7193970218929', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '8774860041d728ec54afde3da7995b34212ab1348798c246f00226cb56409e25', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'f3b24b703353fc4cb9695d286dd6ab680f6fcb59f4c0f1b947c9b3ebcb197994', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '4b049a871779eced1449a44315ca2ba32f4fd8bb2184b58e47bac020a76187a8', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'da4c763d005f7659530008c958f4563980b8ada44da7dd6d7d20e2dfbbd8fc27', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '59cdee78c1b1cd21f1db1bcd378fc6a4117d666a2d9770120e0cc3a36da628eb', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'f315ecb06bccc82539055736cc0bd92728441a2f7c0388460dd00d83c70c3a30', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'd34a05ef574b018a8c212883ae820d96d9d7b1095858ce87803a7b6cbfff66c2', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: 'ac830077a146d7cf1bec53349b621a739c0fe418692bd0d09c3a25293271cf4a', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '6fe9466c43c3cee37b882fdf678277c93998c476e0d96c06af93b6844802ae01', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'ddb761a4f31fa5c1d593894c1dafdcc4822cdf57e1c89c26d97b5b2ef2bbe92c', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '6fcf241555d09865009f708cf5ef5d1fb34170b24c507b52b47c26b3272232e1', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '71d7abb9888894bd0646e96178da6b9fbc11b53a27f8d3949f235929c531e6de', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '47f36e0bac79d5cdeb5e502064cd2a423b29d5a7cf6a6fab73a0843cf029c50a', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '11fee3f9fb518562e25c1cedaca058802c07023e18d7d8d83e0d966d0ba1d185', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '140c442b1972b282e4a19178fb7322352f59b5ca1f52142b2a75345f3b2f839d', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '562b3091321a71fe60b4a942b7f56452b0933b00020b2011faa85913525c28e5', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'be9484ffb9f2a1f296afbc71eac5cae04951ce3065884a2538d832649d139d3f', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '0df5ef8792cf84d55bdf4a678c2c401666b2788441f71b1b50ca59aa26ac9ab7', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '513a3c0182aca55c9a2fdb6d2769b3f2f27bacbf9853f1faf12c26ed1780c96d', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '0703d7f4ef1006642328aa8b6fdea0987a41dea1f182c0831dee523568b8a1c0', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '889271f11b5b763bd5dd27146e637722f5f4e33168b1bc815f02693b804c709a', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'bd1fa3497fbd14d8e1637504f1d7070ac226f36f75468d477f100b6350e89b3e', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '0b3859486b8fa062e258c07961b48c6528c3ce93713a2a6a068e0dfea670ce31', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '12b5acf7c05961e2617d7ebd58770ca079bfe63ebdff5d2ecd37ee3e0a08c623', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'db27055f93577e89122ced8155d234eea57c7af2236a267ad3580d26a970dd53', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '27727f33094dca3a9e01e0bbcf5cc9d16b5ffc3a3fb3149c52ca2499c7974608', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'e9647cfe673c5c90346d0257dc5736f4990cb7078099768817d353db8ecc31c2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: 'ec29629ca1ce3516a8e9cf445b9eb8077b122f1454b2279cd6886c5cce6b208c', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'a398ce7a198bdd4583d73f42f260acfcb91d8866fc394079b3b26d4f1ab25c99', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '6b9243a0ca77a67c67075ae487a136a499506029611663594a853e3c4263a7e3', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '81a3fffa83c5d340463fd2b6824d63423cb29bfab13328dbbc68a98e08de9c9f', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '1245a599a42394aa0be582b4e7e971e0af9a0ba0971989d85c4ffed717c85331', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'deb1e5f2a6384072caad0d4dc08655fed5f6361da3f2f7644ff40cdbe41b36af', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '23942985f0c6fecec7dcce98ab333c1f55a279d6bd70c35d3cdca91a346f51e4', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '329015b365990dfdec41adf47374b72d92cf1a46a71b94eb89b68c8cb375cf06', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'b11518583ab5e16a54fe025fd0de634604fa68dd8deeed353a873d47e744c607', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '013e032a5780aa307571a03e33c73f129d941067477247fa9716a6f157c6b498', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: 'e1eda4646da4f2e60087f53eb3415764fe869928a68c2e35f8732e190eacd93a', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'b7a1c5e78f58595b247c9e0b928d0a1631808c700ebd3d8ec127f94665206c26', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '2a97b17a446a46cd885528a0e5b1ce7b8a11ca7eb7e4c1529beae77cfaa633fa', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '627a724e6278ecb3cf0b7fcc5db3ad9a7bde05cc448e4dcc8adb6f44d279bc73', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140608, hash: '698be7dfc77891ed6e55f02da762b8f0ab488edd3b2889fece244b6c902d104d', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: 'e5a50f58ef0502585ae1e91d60823a51049865e9fd4aebfa128c4441451437b4', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'de341bcb96395f8093094b93dc40d21ccea9039a7ac59b3fb7b200255fac06e2', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '6f0d53866e990abf154fd8ff3fb1b62efe59a7e6f4965fa1f89d04aaf9cbb06f', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '311d84bc839b5d77bf64150cdfd73a76e3e94a54d73d4bfeb19104df49c85395', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: '70235f922fbd54f593ad3ece495ce944cdb3d3236060787e2f3d3d473454774b', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: '0cb7b74643520f5ac42e95860572f5ce1c797c7dabc650c16ee400c833ecdba8', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: '217568ec4142ae251456be3df619eff54ad1237ebf5f66102e4d4203e07f99bb', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '5e369e2c9b44d5d8975aea5cc85cc5c4cb5e169e593d56ce360a3d90eccbb3c8', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: '7643ea42117856115206b4d4c38dcd3e3b99737326e5914e097e6f49b1e2d8ba', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: '1e4840680dd1abe3ef9068749c41345df7300700e40dac81df1b201cdc44403f', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: '7b5e5926dd4e94dbe93be278b7e5b7e7b7883b1b91f1838771317d592cfa6ecb', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: 'd1622efa1ec7ec9176a634d7cbaa2cf6fb62bdbc417ed7bc3c82a0412301d829', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: '80cf58144b10eb737a9c8e357dc3aeb46cc9e51f23d378e2bd3ccc10fc6af0d1', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: 'ebb672225afd250a531918d5aa7b357213305082f389fa9ffd7495c6e1c19ddd', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
