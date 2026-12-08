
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
      "chunk-DCCp8oKc.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DLDD13A3.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLDD13A3.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-plFgII4d.js",
      "chunk-Dliwpg56.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nKmlOrHq.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4E0APY6.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DKT4SRnE.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-S11xpVpd.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BP-o2pVq.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBxnudOj.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CzrN7gJk.js",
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
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D8Lnc_w9.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3NCEuip.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYMPJPmp.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3NCEuip.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Hh_jTRwM.js",
      "chunk-Ctnzlj7q.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9d3GyQH.js",
      "chunk-Dliwpg56.js",
      "chunk-C6lN4pqc.js",
      "chunk-Ba_BnGGF.js",
      "chunk-Dq8N4tXa.js"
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
    'index.csr.html': {size: 16302, hash: '139d5723ff29f337bed61e0657492b732af7213b741fda4643941fcbf936b245', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'b0afd50b7f0dcc34f7dc0fadc88479d9a37efb360de17e09d7f322bd8d1fda3f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'fac6859c64f91134b5e5d1d646a51adc62df1f8c00db21e292723af695b85200', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '05f09d967dd17f4a9146b6e1698b59c6b643cdb3a2c1002be0f82a3dea115508', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '334dee4b08fabde3bab37481b69e9de355df796a7c321e82df21d9eb508d602b', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'a58cad00a5133e1e753d43174acc9954d1d9993419356137f53c845a8926ff3f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'c0baeb837b7ecbef53cee4ef5763f94c24b59fbe3331ea45346df09ce90f6057', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '20150ef1d5c83e0593ce00ddabd8d35a5d1259cfb7e216e8ccdea60a72658e12', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82667, hash: 'f94ddad36186bde2c70bb6f00e8941f421d22ee27565bbc8bc00a16a6839ad54', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85982, hash: '20a1901dba2040c601dcef09e1b7924c75bff507b73908ea92f8682d19054f10', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84488, hash: '3222d6ec8706cdc9b1d29801c2462324b4fb4d9e3459e3b42c5e2b38139d2bea', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90542, hash: '69a1c938d9b36625e2a57284c3a3f3322c37c7010de3ed6a37315f33e2053ba8', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '3a30bafc0d44e61c317cfd85158670c1c334d09be5e9f7f1d101616b8c0f0032', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '892c856ed9a0b651a1650fb1aaabb372f1b98ccc2232cbfa08d184935679dece', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'fcf930a66c0f3cafbc5e5362c0ef82c4474f81f639e043affcd5c3d91f857db2', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '8acf7ed0579baad8f4e2b89a5f3f9cd346e213cb8d24577f38a8042adaa78900', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '0d0d725a09a49d3198db7791610d5a9f452164fd6b87d7b00f897ecd39db4d2c', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'ca1eff4e8a5f79b1704c753b63a0aaa65a630a973525a52d8c49b2a1b7684a57', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '445df091d134c730cac8747628352cc6dc7b49bbcac8018c2e2d272d66508590', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '65daa9be0b65dd150c2f750d0cb7407e93bd4ef2a24492686ca709bc23ac5709', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '218558fcb3d456927190c9eec4e7e6dc2d225c3a738fb0e846cb7e334ad29cb5', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'ea799cba58a80929d9166bb10fd92cf52844acff677c3f5b6091098008faeff7', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'b5aa2113f1c120ffa4c543ff2bbb6f0d46550f30e19f4ffaafe18b7bfc8d8d87', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'c8e2c0cc261497da1da6bc5ede8c7e6a7c0c68918cd05f0d9e1eac042aaaea41', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'fbe3004bb1a311477e556181670136b002f07454aa9e0794eae71de61f67c6e2', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '7b46aacfbbb024c56e8be2b40d6d2d400cb7dd6129ac902a38a05d0f7fd013cc', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '16f25671c310f382895fe3cbf3ae778286b9c370f8470388d0dc38585261d45f', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144666, hash: '46429ca337c93a33d8eb362b9f0b2527f26707434002bd505fb06a339d0d0dfa', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 144030, hash: 'f2229bc8d49839df51ad889ac97965c4bcbbe70c0d63bb629b6b780e28000a28', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141638, hash: '7cc665665999df8fa49e7d140653a34014ee989ed6bb4a79fe7c0567b4736443', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 142260, hash: '47f375d97999b9307068357411f361bf0993df48815df70a9ca9e3fdfa2bcc93', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137879, hash: '7489f8ff0af75e72297a7ceda90ba65e0defe0618540a182899f654ccdac8d21', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '6b1e50bc92c329b2c105cbbb9db7f1867b59e224a99a5b7f3605ee67daba674c', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '560c9ccd38d6fbbe083f70bda5856a96a2e2944785a45dadd9a91bb5261a0c6e', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '703c597ffd6ac9f4e7784818e6daa812a50083a1e1a344c25881abd8dae20fd1', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: 'c626ed852b346fcc6a8f5ef17b40f9b988c95cafb861a143e8704443751560fd', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'd5e374833c6ef0e7092a57cb3f6c62683222d66d1c610b5488587ada9c13f664', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137829, hash: 'd21f1cd4d76fac2f617a075ef548fca9de32f82fe5c2d31b51f65d665ad864c9', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '39b5d0827a897b1771e1922324878c13a0110f7a57c53cc6c48d5ecfdc8567eb', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '8f608a6812e766934ffd27f38df119b55428781aababfd3a62108a374feb4573', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '1963274fe0047c32a7045d030caafbd822c0de741df55d7163acc3ba3c809825', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '7717d1f99e31c4495dffb62d3fe246da2c1e0f538407a4a802b72eb43cdf0622', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88554, hash: 'e7c5e60dc9eab0cce6ab895aae4e75f9c28e5e3b50f730808481f7e386617e35', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82957, hash: 'e02ed96960b44e43b5460d3eb3770e305d5a327175df7b32e8c558b17f11a110', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '1275bf7376ae408be2c021ce26c267439e0f661b0846b967fe1eb791f85ba206', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '65c20971fc18a0bc8d523f7417ad316ee3ff202886a08ec5bb7db403d27f3e1d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'a5525b2b8eb82b81b78f51db7d8b2bbd791f15af4ddca473ba99d0986a76aa99', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119648, hash: '31248eff76f5c5a36615bd3df576090eadf167fb9a2248d4176b0772d17a962b', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104125, hash: '82705d9780444790f6b159df7044347c0645d474c6b2f78121e5a0ce90d0518f', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108139, hash: '01bd57a96420709ff4bbf390945cf1d3137f69f69be43acf9ac4fc63ec912c85', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118893, hash: '4cdabf17fc7279ff6c8c8c74e2d78bd97c91fb0d2532d4bb17e0c2f2a1a98a21', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112614, hash: '17f0bfbfc662aadd6857d8fbee0a0dda965cd7e86afbee39ba5f4a4e6aa7d1df', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 139150, hash: '2343d700cea875b91cbdb58cffa7a5352f6a9a13470c759d9f94223e50793387', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 141130, hash: '56f9734d1c3dde5c6c58f5fed601208844ebefbd64a0614852ca8f10aa9dee2a', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138614, hash: '0b8fa165a7a7c398f1c0514d868691bd1ccd381cd2cea8042edb5e47ef1b71f3', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 139276, hash: '9c4f7e5838dc7bb412223f9758536b4a3f3adaf6bd647f2084f5e4a0d7a5d1df', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 144177, hash: '456896aebf2ba1a78ba9a9bc1157ed205cfb3151c00ddddd32e689ca8173198e', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
