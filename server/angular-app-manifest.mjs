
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
    'index.html': {size: 111986, hash: 'fac6859c64f91134b5e5d1d646a51adc62df1f8c00db21e292723af695b85200', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '05f09d967dd17f4a9146b6e1698b59c6b643cdb3a2c1002be0f82a3dea115508', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '334dee4b08fabde3bab37481b69e9de355df796a7c321e82df21d9eb508d602b', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'a58cad00a5133e1e753d43174acc9954d1d9993419356137f53c845a8926ff3f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'c0baeb837b7ecbef53cee4ef5763f94c24b59fbe3331ea45346df09ce90f6057', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144629, hash: '8efeb5f7a1000a8a8cb1bab3a4d239110f1937cd4a0180c4f6589ebdae51e1a8', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 143993, hash: '6b6747233323f37a104de29a1ded8aa8d36a27442a7c8e42bd23f324d3ea584a', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141602, hash: 'db878063b54d5577ab9a1e857ccff341949304da19916d6d0c9d31e518dcc30b', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 142223, hash: 'ffe726dfad259c52c73bdf1000db07edf032cd50dc9f71ae73f40d19b9418c5f', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137837, hash: '0d564ff3e10858a09c4f8447144155ca0b930df84171d8d9c3ed3aadba063945', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '8692ee4c60e27b050419302d369d3e795beb750ef6eba4c864c7631ebf87dce8', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'fce206b8424d1a20b94f6ce7d14a4f743fb09121f745e3c32cd9a62a9616bf11', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '4e6bcd6d5d9f7f6087b8395092b71045220290d96a72ed9bfa3a6e9095dd696f', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'ac80847a15f780a99801e9a724351e3c9b37c36168f79e405d1fd04600e31bb8', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'e0de4d9d09690db55e7b9259533413d1370eb2bbceb641cdef68294aa26049ea', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '57d51fd527fdd90b05a0695f736e885ffcf06b027a5ac7a29f80c099c6c90729', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'f994f5e218560f1f6eca29d28431e6525ba8b9ca9a3379a5f64230591adcf1bc', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '4828ffc2afbce18073e6e015826cddba45c93f3b41ac8d892ac06b0602f2bc6f', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'f30a8b7960a815c4ed15751e4d95a56f8c56cfa4af580a1ee4d5ee53d98e7b31', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'b60b676c5cd00c467c9e31f8aa7851a15f8cb16ffaa52ea31e9bd65d1276d43a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88426, hash: 'c8aa0f23ff257a05973188213e7b167dc39aa937713ebbaa6fffbb16b5d3a573', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88203, hash: '8152da5379028f04f1583018a2b5215b9b9a122b6fba1253afe05a491f8febf2', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: '3fb8ac205cdfe671c939737a7ba14bae0847b3964c3e5a759bf5ef5d9ffe6738', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97022, hash: 'd5d5802b49c9a3eaf8605e6f6e3e1e5f0d5b76a7391ef17f4c0702014e8f6d70', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: '2f5180e4a3f15f4e9fe839789e7ec1d37221bbc3bcc7d77c4d84983d3a003a7b', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88531, hash: '82560d423c1d2ac27b653c651869082e88c7e1d75e5963a15c6883abce1bbb72', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82937, hash: '299d4de282763722d4f752fed2bc0ad2a1f6415eb9d8dbd04f7a60336755f21c', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '914800e224fff684e3b4b9c71316b603142a3616f636f03d60f67f552629595f', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '6cff42937468a6b03d1b03556456adabf84930660a602734ee1043b352f02b53', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '2b54838d37164ee9f6de6d32ba7c752de74d5848524b36fcc6af05fbf89d3139', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137831, hash: '04f8faeb5e8d14655c230d9cd19be7eadbd42a617b59ee2d17437082f8f1b033', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: 'f1492c84dc6bd6aea44ee3737ea28bdaa52f45a265b9d27981099d824362daef', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '5b45b4166e1f40d56142ee67a8044112e8f2eea72a453a0a6faea1a4c238f7f3', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '5bf8c406238faf5054d7f2209e64b96a08263f4b13673d6ece253d384b991c61', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '6b5d9ef8ae2191f294aebd0b27405400bc707575f9bdc4c77b6a1ec73f55dfe0', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: 'd2198c10f6ec16ebd43ea15dde7ab74019282520c25aee6220251ec6c101f0c6', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: 'af30ba38174243874710fcf61345e76474f01d1815e231fab36567f257b4d9e8', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: 'db287c99f626b02d6ee3522dabc627a828d36a38e0697919587a162774d30fbf', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: '3865e01e7c42bf411401cb30bea5f7e2cdf75a125f0a575f71e11cec900ad6b2', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: '5056c40b62f745eaa86ddbc3dc0d22fd6e58841c6fab001558ec8c5c18cc79cd', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 139194, hash: 'bcb9e6214023d7e34d44dfce7d9aef34b631fe4963b4607c0b98d7335e0665f9', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 141160, hash: '36ed03b99c6faabe3c144c57e1172e6c72f8a369c3ee799cb555618025c5eba7', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138644, hash: '08f8d459e984bb60ca6c5dce2130a97cfe4812dcbbcfd93af1ff2716c1a31b45', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 139310, hash: 'f9b71670358ed40518e16ced1fb8fe21b1e9bdf493d45c12d446f050d2101705', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 144207, hash: '52302e140017ccb92a12c95cbf3464141603ac8ee26fa89d23ecc72f0c93c60c', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
