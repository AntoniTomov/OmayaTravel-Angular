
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
      "chunk-D5pqXkKL.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BYYXWNqL.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYYXWNqL.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DvFylBs_.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BcZ8SSsX.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzcCjQ4B.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bz7Loade.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3JbcJLYB.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DNbKNYBt.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BQ7-m6Qq.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D53rb6M0.js",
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
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BNoVusaZ.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6gB86JE.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LM_Vnn4U.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6gB86JE.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DLkOpThC.js",
      "chunk-CJrtSyPl.js",
      "chunk-CrGpBrRZ.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfqjbSSd.js",
      "chunk-CJrtSyPl.js",
      "chunk-B6bY1orQ.js",
      "chunk-BEXMyhul.js",
      "chunk-CKGjVBku.js"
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
      "chunk-C_N7-8xK.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: 'cac43ba5f650818de9377f2195e9746ebfe7291a83cf1a2c00d73b8bf31232e0', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '0821ea537c64474310c9dafb3cda839960b0eea8d95ccfb18303c5919f258742', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '02b7804e9f3997a55ea68f215ce583a2e248151ebc8e8e6864d8dea8d1776b43', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'af220df13c6332e8cf0bca91416fb5f2225e15373c326b974f090887812d6f99', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '2da3347314960c6e7b115a71c096b65ebf43da9c1bc250f266de0c347b330fa1', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '63a28bf15ff22a8f855588ac889f0a2e8417caa3b69fde974890d7d53b8621e7', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'f4d3b34b0574ef07ef0c2f1d8047954b2cfe10119655b91c1245b03d8b5f7104', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '8c1d8c0fdec04e3a9a97c097c6781a1f4a9db11bfd1a7b651eb853bc57fa2820', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '1a63177a91d7aafa9e8555f469fd5644f9861abfcb45ef511093167d37b460bb', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: 'd4709688fa335246cd31d49ad3678204f1ebad01a5786a2a99d565d00b80ec73', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '7032b5395ddc10ccd1b22c1705a3e438868bcfecf0786bf5affafbc044fa8852', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: 'a1bd856dc091bcc89af9b524bb124dd2c02aa3bdd5f107c6e926bf2e0c591a42', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '3634ae00a27209647f0a958e9d3dc4d35dcf8d8838fac0b8a1763022a236209f', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '80a5a5dc8ac22f09a4c5abc03675f8831870cb3251beb36901f54bd623615ff4', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '8718e05f5d7e6f1f477fd6698dccd8d65ee4f6b9de1b7e39724c8dd4ee70c73a', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '4d205a08622c9d67624290e562efe4794decda9cf67add3b8c64c55cd0b210f9', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '83572ffea8f43568ac2044c3dcd832dd9d20fb04326db1f400028c1f1303cb4d', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '4c12c376d3776afad2c25ec0f4da01fe1352a637d6fe56b58c34c24fe671b2d6', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '612028c75cdffda18264fc38cf5ba12ef7c144b7f6ae96dfae5c5c06568f3130', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'f7220c605f87d3a8a9529937cd7d988cd9238b52d4e6843cf1df02d6dcdc3966', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'cab6b7d4c09fb54516a3047562693a6e58ba0dcb97c0feb18210fbaad319e742', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '6668f9a01c17f2e9d86764da2443fa82dbfe7272c55895e83f68939a40207103', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '4eac03055e8d13e7d5ae2eb6571d9e566bc3604a5b61ec34bbcf6e981c15b026', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '9ce1d2359c79be2052edcbdde7e84f82e91dab096c73045ba4a38dc2e6abe548', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'd90ff5e2bd3b1d172743f58841e355807550e0984de17acec7291a330d7d2ef4', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '71796ffe077f6b6f687ebce71bcff3ce8b3d64a805b9d0ab828681a0e79dca78', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'b0edc7928fc71794a457d7d5c7d95da2c66476198d2df71b3ec295725a75ebb9', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: '19dc8698a320ed7b816311f502c3269df37baa9fde77865265edc81b6a3dd579', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'e06d3f6f997278a756a53226871a5d3852b62f04b5b418a18e864029bf056869', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: '46c52916c462787fb10cf9908fae7d566394cc70d31772c33f2a998f92ae7168', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: '8a4d314297524553aa35fa84d449b24071d432bb8f96129cba26f0f8d0aff91a', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: 'ed5adc7097b314e6eb45810df660d810407fc627f2ecb4c60e2205fe87855d0e', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'b4232f44fc08b3b6fc041c6d616cfa7f79339c883d559af6e61585ed88763686', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '7caf938baea5bec1269b0785910c524210f01621de6b4ec908f750dfe882e851', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'f256f164260b68dea048eb175fc83fadd87e289d408863a4ccff31414f8e5bbb', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: 'bff4d564244cd68f605244839e897f5e4a05798c1d9d81cff1efa3bb1658b5a3', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'fdc80cab4914a91891d611134694ba5eb666a2c49e78015b5c9caa15fe7bc68b', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93452, hash: '185630814037c14d7f4f984fff50fea0dc627f96ed4f10705acd1371c30bdf04', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85727, hash: '94331291d22d2c036c25c184ef972126695f308890764c646a9337b48c92a71d', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '72d2b885c0e1d2d9729658d3953bcd0de5ae5b40383d9b83ca37751c54df1630', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'd8943120db921f996001cbe8778f199cababb5f89d7b6a417cb95905476ea894', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'df69857aedbcbcb89a3ac26c46409646e38dff59410b18c1eca099038d88eef0', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: 'f6b64654fa12bb19ea2c1203c21b434e6d561ad89bf41b78b92ca395c15b1c51', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '6864dc107a58c519aa1e65a0acb8d3da0e9bdc4eedbc09ab8934dba44f1386b1', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '9a15ad2f300169a0ef468394a774811dfde8c5629f8ce87835ff98d201573417', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '2a67d57d451aaa3c6fea3eb15d5496fb925e842729c9079ec47407a295bed72b', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '9f178e859b6c690aa3e447c4008666efe9c58431e2ebde17fca768b33afe4a52', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119648, hash: '3edfc2dee84af17476d6c142af9a3d448fbd680ed5ccbca35d780acf049da750', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104125, hash: '45c8241f687ba068403f264111f9716b77d13c3306415f741e5e379e28305e9f', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108139, hash: '9f5a708988152a40c059d8c940c43216c7965b875750acdb04f52b19ffea37f1', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118893, hash: '4f4c03a154b4a629a660f46e26078b4488e530d573782439ab36672ed2837fe2', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112614, hash: '18f1ac26b1ed64b087074a200f30cd68a550fa455cb5c939590082096c5ce825', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144551, hash: 'ef4613f59a02ab4cb710527b87fe76eb47d72febc6c677e97c4fc45fc5fc75b2', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143863, hash: 'ce1002b70b10942c94e96846f1d4c30607bc29182ca6a26685cec52f03f3896d', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144159, hash: 'cc499211bf6cf084c5b5cf29a6a79b562dd21979b64026362a31d29dafc356ae', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146162, hash: 'ebe72a3daff1770a3b90072027828933732f4cbfbf146ff57e15dfe94bb06acd', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149047, hash: '575e4de35995bbab877b204271056e7430979e04895d3a42d2c8f0529527d301', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
