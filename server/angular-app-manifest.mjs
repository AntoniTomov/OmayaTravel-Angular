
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
      "chunk-CnxYZQkr.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-IE-cDV2t.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-IE-cDV2t.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hDkZmlQN.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-zRMsuRXi.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DnnVX1Mv.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CyUvhAzn.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D_9qys11.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4EuRuxe.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dtq77U8K.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-dL0Ks82F.js",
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
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhmW_ASz.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ctB7wluK.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-qDUiIixZ.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ctB7wluK.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bw2f9v31.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-B5RKCJlD.js",
      "chunk-4J3JCqb9.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-U8d2TPa_.js",
      "chunk-DcWRP7rw.js",
      "chunk-DsU5kZHf.js",
      "chunk-4J3JCqb9.js",
      "chunk-Baq1FDA8.js"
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
    'index.csr.html': {size: 16302, hash: '1b900d91b7260ad351860826435a45abcc878ff9261b9d3ec2f88a25d9d1398c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '43bf1a83fb7e38ad6af143c75497b3dbf4ddc20451771ad31026e166a894dde4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '2804441a289aa636ad2f903cef0873796d8870aa2031d14a0bca4c585471bbc2', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '7b588192968cf74b7074441e396b12bd21a70cd4202e84f56cd1182bb86999a5', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '524c2ff891adb4803295ed2a6bc75e8db2e021b4e3a08fafb53c5a4cb98486a2', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '577eb7ee625bccf7803fc89a6b50a5acad90f7bd1bcac8259e6f5f03d8b5e243', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'cbff903ce0b00dad1137d51f50accde1960490b7e8bbdb69cd975a76e9a76095', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'dfed3c8d16304a416f943af9bf981cbf44752d436bd0511cfb2851fbc904996a', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'b39f74c3d97a43c91732d6619dc969bb1723e302bac8aa3b59d738af4eaaadc5', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '5c11d4241e0de64a76bc29297e663bd11cd44dc4c6d56e8889522f9698a9fdb1', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'b6c09340c2bd962c9058d7ae3abaa64883b87619ea032b28b57bd4b284d70b57', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'f7ae378c2c200a671e82a46861ce8815b5972c6cbc4f042f28a12b9bd2fb32c7', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85358, hash: '97ceedfb8ab11f99cd1ec929bd8fe948ee3ec642fd4dda88ac630231217df60d', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91449, hash: 'f9c752009dc0ac5b7c730fd835afea7f1fece54286b54d8650c4034242cc2664', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92197, hash: '7fbfa423f70debff7e8fb7d9e1c9d43d8b7c0afa7c9527713fd0beb84c336134', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93420, hash: '6102f5cd210da00f6a8d666c7d9df4125c7748095f57111d4fceda6d05b09f8f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100823, hash: '67f2c4fc516988fffbd639cb77482b28fa16e2042f3f9bfded268be91c4d6481', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '2fac6aefd316506f7e06fdaf8d0801257784d4b6604da28b1f0577cf3810a6d2', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '85884d125a3275f5fa7e013abdfee7d7d4eec3b098f631a7d7f406b4f61d91fd', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'd49af3f0208ca351298601c7457c3b65a0f2a2fc6c2ac3cfad3ab6c10680c8b6', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'cf30b8613f8a2f039c4fa28b817c7d0578cd3664ba4aaa7279cb3523a78c8dea', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'e0cd253615ac259d7fed02d4118539d3d1dad37019ba37fb68949d666e2408d0', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'c896650629ea96d9a8e21a8c35564918fee13f73755435f80ac5e3c3b252553f', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '03323b562661deca54baf65fd32dcf1fb82a2daa3f592267f64054b1fef0e760', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '676b8f24472a0712a404b4cbfaaa787f8845da8ff9d42a5cdfa02419c751ec74', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '4bcb47f2073bc35b9385e73a8a766eaf9834cd481e7539b686c591956faf091c', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '41d28bcfe374ba263543879b0a8333dfad0c3c70823a8459720bbf33e986afe6', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: 'e9133027bb21f3777bb8444d59f9ca57f94460ac1b4c3883abc0e1f9ee4e27ed', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'd8cf0c722bc509523f2ee179c37061115d3dbcd10e6c271c1c467364c0044ee3', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: 'dc6119fb977773535eaa5b7af2f7c36fb8d1bc6066b6a220cb1a0777395b08ba', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: 'a485ebc473d4fc1d0824078acf5b096b5e640a7bcc58a9f6017c347c87e02c68', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: '4e5e1d1231f66280e846a7b7361d486b5f99d97dae72f1043ed6cabb8e1d9101', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '6758a9c515331c2f7f900d2c1243c90b1b69c11e788dbd98742118efc62fdc4a', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'efa854a743b1c63fb95cbb15a75992e09b94b1b136c9183d7d94141144c43855', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'b866061efb7e27706828e8e12a7f91d82e4ea0c28090bc2850ff7af2b8167764', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97006, hash: '33fede774cdf16da4a42073a796b3ab578f03897d3d3f915530976d37392e052', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '240435ea3a67cf03e8ddb761ba7b29b333f7bebba54569ffaf8c21bf6cb654db', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140565, hash: '010a9b509ab2527c229c225ca6ad908ddfe4090f6a4b588f72ee64c54cdbf75e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '084ea4f5b74008b06e45d7333fdb6ed38ca3e359fa21f5a02d45d08e12a40f59', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '9fa5fc0a96f67fec770e145b136df47b75fbb2487a9213e0b282ef66ec955140', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '3400120c28d799b6e76c3b5feb61bbebe56e455c6f4ae66c00d5707eb0ecee44', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '3321c23f16a4f86faf0bcfa10dd4160e6fe80affe16d5acda466298cc4bee833', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96830, hash: '09d89cb07cd360da4b07b2a433e5d46ff7db25336f7503fe0d9bb378fb90b814', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89178, hash: 'dd6da6daaa5f47ecbd6db0d823b2cd4801c5f39cf221a935035fadce937b5ce0', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'fa4700e239d76bd1fb5039c66b5d00bfd61e9ae1bf7954b416f08a47d3c837e7', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'c7605f22016e683a2ce01f54979822c0a368e7fc48dabcc6ea27dd5716269a3f', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'e8a398a3777f5af0859c4f1246be9aba24d9c65b6317ac14f131d61f1261f9ed', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: 'fe1bec10e5e8ae932bab077b8b2fa42e17fe6549b68c031f1a389d11e16416b7', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: '430240ac50b91dedac6db06072dd94204e0dc1c93e15a37f77df7145c1629e48', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: '25d922b7c2f39e14ac99dafb8546f5ccb2fa7c3642677ef129873c83140034e1', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: '453e5042ccd55aa63b23d2b847fc2072314924c806dd9e7a1c51c7bf814ba53a', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: 'f8de99297a31ce10f8f72cf6f64e865b429924a9c00ae060e303743bfe59222a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144519, hash: '2a029ce29721f2a8235e3eb39a9c7c8518a6bef3272e2b3b93ef29b78876ac49', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143849, hash: '55004718a828dfa7f181e1dcb438e2e3b09678d9b49be252d4259727b3eb9cc0', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144132, hash: 'b2de3f76fa6fa88029bcf959b6ec5318f8f43ec74174d88fcf28130ae9a47056', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146136, hash: '38c2f3f86bf2758f6a07708424afa26017085a68bdb1e838e67b17045d02f462', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149022, hash: '693d6dced2cf4a45f676a5831e8325027533c2cf63d32c32faa9d08fc5ca5e66', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
