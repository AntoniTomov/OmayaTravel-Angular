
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
      "chunk-CuICxbA3.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-GfIk2Ojk.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-GfIk2Ojk.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cp0wwpLp.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rilrhw2I.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BXQYUgR-.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BWTiXfQg.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D919a65L.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-VJHltOO_.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7sf5DHiY.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-kvCdmReq.js",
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
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DD6zFizi.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NVvQhOVU.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CW9fiK6P.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NVvQhOVU.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CeqflQCE.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dv0-BYgK.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-aFuyytAQ.js",
      "chunk-DKdo9QlZ.js",
      "chunk-DWyzpujU.js",
      "chunk-BUHShQgj.js",
      "chunk-Dx6JY4Pw.js"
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
    'index.csr.html': {size: 16302, hash: '04ddc88ec4ae80eed40a561413e3c0e3cdc79419a357b061148a97d52a39d65a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '5c1a181b8407de80005be163b7f5afbef14e826407714161d09b79080f6a99e7', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '14dc947ff796885b6d5eb37e05fac490ddf17e66cb70f9dc36ad72e4088b5994', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'efe0418ca9655ccff4dfc292acf73de815a2c7741e2c2aa6eca973595c6c29e4', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '8d66ba39eb07ebc4bc83d4086cf09c6fd459ab187b08388b8906b606b02e14a4', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '5010a8babea5e74610df3071aee7b93fea26037f3c97a53ed384e5bc966282fd', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'a7554f9d074f95bbd7a8c4001d3b094dea53eff7afa5d9ced319dff09383266f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: '93fedff4933787ae4162e673d2fe180bd1039af7b93981d55d48b0260829cae2', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '4a56cdc302d7f32810811f23de4d897b6c454b0af9e44c323b274fc109beebad', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '29cb0dc6322a79c660d7a8c3644a120b8658ffdb1955e32e5444001dd564739e', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'e56cb7a660a2085be030db8a9f4c6a5872ed86f7590cb7df88efa49094b31a97', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'f68ff0676ddff7332ef4e620d0aeb059f2f305f0b982dcd4a7fc0e93e08a3cf6', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'd23bea1eb4ad22d3628b4b40ec69dc746d792002fdde2d8bdcb51d9a81483473', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '2b9645ba4b45be507d354c449c4d7a731ad2d4c1505de407433f96930485046d', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '34bcfaaa91ee0fac5b98f748cf1ac90d9d51124baefcb997a0e2638007a110cb', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '18c078ad7649e51b93e5ce1f882f1cd86c27b33121a4197718d5278fd15e3370', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '3cfb5a40497c1c5003d37ec50d02b1fc47dcb1fdb932f1ee6f4c2c6deef28154', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '4d321d24946fcb0e52a7b64b4a97dd0f50e11286d6d65f43db1a958e83afcf51', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '29f3028281ca8c0b0dcb8d519f00b1dbc907cacf09660113e4adc9e67116e725', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '79a61b186a98a236cb0b8f5777c32b790fa00eff0cc9e0d469912c83096e6a2a', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'f9ac3f99f6f702744090d28b4c92fe055201348c66b975c2767ba282c3d540fd', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'edcd8b0bba8ac00d45e4cec7d89f5dd4f4c1f35f0ba0b3121510bfe5a5bbb2dd', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '72906770d1308d2eefa5459e9403b003921360cd123fdcd91e5ab96b3263d7c2', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'd43319abcc4c81aff6a743bf765ef26f3b2730c504a3c1db64d81d5830c9826b', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'b14264fd5a8795a26e1e97a1f5c928bcd21b85367f5429b1d7e9c0cc27c560e1', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '5c87e770df37155c8610e82a73ec937205982230ead79ec0e8e41e8db07f9c03', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '109970539ab333dabd1c57950c74ca77ac8601278856d677d325e0b9b942cd71', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '394b47bf683eec27b79fc00fb20cb35aed30fb30532129a5d2f0966cd39c0dcd', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '8ef8f402ea531c69f64207be73d3e7ac6edbe59ba7e67d32416619f2e1fa4658', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '186e6b1a4ddadd0f5f95de2b1ea33297faf1b65e9d506877bf6c74f37fca23de', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: '2a0ec807964653aa67fd72070a9b70e6ba7abaf3d4ca7c531be35afc6888a48b', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '4db49cee1f5bd754bad2f282cdbf93cfb2216d4292feccda4f3424c8fd195957', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'f4c616e57f6e26546417f075bc0a7510301bb1a0ba5279144956a44ea4d50aa6', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '86f1d95cde4622cccfc1139c2607f5f9465ab0eaa36429f3b438d16c47eafe80', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: 'faf73950a8700f61ed2b55874260e23d2b04916023cd4d330cc46b24515e7674', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: '0c96f5c6de69a2d30365941759a1e083acb7bbdac00a86d6e4f6478c97699973', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: '9c0220b13598a0aa2cf031835ea4b066ca1f3e34393d31a62102878383f3863a', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: 'be7b6ef78c6e7754065c48decf198c7b62c6d07c9301d6c6d00ce27bb92bb1e3', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '50a535c74d321d7e36349772a9604e0dca2422f137ca6e570c40e253134d9d5a', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '0a7135574307c6c931b322cd6e5ffa791597be9b14c98431621127bcaab62718', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '2bf543e88714a23b4c0a56f02d35adeaf26686a1615c72b2fd582071bfe1eb4e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '2bd43bb9df76f50854e054a69ee69f224efeeb6cb1b868da9ce2b04c46621fad', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: 'be7d4869410eba4c045f2fa68c8cc5bd208a8cc0e88eeae9e1eb6477bb942def', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '1a57a25dfd0df69122644f50b6e900752c3c3127aa3f623e15cae28a1ceb88c7', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '971c78cee8909b8bf39f62451952a1a97deaee6afdc00c70a4c1d15db342aecc', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'e2566b790681b1d79fbed7015ab743483595678286f27e8eb1d08a2898e167fb', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '2abc692093f75dd7e1539af672c861eec4494cc8fc71aa524501a923e073e9e3', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: 'a47a64e65d5904db0f1c46001fe8d164c2794e9b460929e4abbe4da058d689a4', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: 'a993b7dc1e444a68aba0576b3046fb119a38c6a02aae1c3e6141c03faffd3d64', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: 'ff5901ffc10c476bf2374656c3454813de234e11b3edb5b0b429b788ff703827', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: 'a23f5210068d08f14172e200a2b0f8759cd8e7ddc7db16725cc7193f8258fedc', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: '828f5e8b4a67e27efab36ddd6192b242b79f7eeb92d850e0d15e5e691b630d60', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: '6e2654775928568dcb4383bb30f9f148b269d2cf20f0e8bc667a32ff60cca2b2', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'fd4e9318daec00855200607a2c1d973ceab2f85b9c71b0302f49158d0aada981', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: '8f92726e5ca602f9a7ad85193efd33737bb4407b2a12804890576d7367f7f2a4', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: '1c2a1eff795cad9611df63820510ea43555ef63b9270d14b3c6d6584a2cfc3e3', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: '9e541ec7a816761a7348b036e724b3db9101d5d6c5ceccd13bce680d9d31f41e', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
