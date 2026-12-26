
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
      "chunk-BU_Gw707.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CmH3ezLi.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmH3ezLi.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F_dXUUeX.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cgyz6c5U.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0l51zUQ.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BWY6WURz.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dtcv2HYD.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D5_LIXy-.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cr5QZaKn.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BD0PMV0j.js",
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
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOSUhI1U.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C8sLbj5U.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmVq1S97.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C8sLbj5U.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cm60PNsK.js",
      "chunk-CQ1oR5n1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-w3yr9aF1.js",
      "chunk-BTCZZGgH.js",
      "chunk-DctDV3d1.js",
      "chunk-DI7e1p3b.js",
      "chunk-CcKhRAuF.js"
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
    'index.csr.html': {size: 16302, hash: 'e17579689ad93bc8c8f6a5f28193572acaccf5a855ab901f016d37768b97c078', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'bcdc05f58d70bce3eb1e80769c0952c99c73ff56ea7c178929744fa465866141', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: 'd12b33ff69b575fe59a44ef2bdb3f3df52bc7d2e36e48d3d28d58ad9c9696963', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'a6b7b7866f545972878429572cf99236c5088bc092c88ded22c79368278fbd7b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '901a8c0a3fff1a3617614f2225428e322b452764b448b8e325a14c6a9a265159', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '030782302e4ee0929e944455152ef572527ae1f1b5a57e632253430c853d4f7f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '34d2506fb30d95639a0a457df3614173f48e193aa5661d232ede4aaa5b85c1ba', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '7fa82a891df621daa61351c4db6945545e4894b040c2c7f73c2ea09485c2f081', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '20c9ed2ccd1595a60f817fab4cd39836465cc24e762647af139d9bb36d9015cd', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'fbd4e4fa3d73c634cbe845bce471841d5402427973e7997512645a17fdb2485f', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'e6514cfa2fea8a7542f12365d258c8db3784e44d78d16bde4ae139f5b5a33576', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: 'e78f68d00ac02b48f54cc6bee8abe2d6f8ab17be7a70fab45fa6023f59c155dc', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: '09b87b843c4d5c2490ddf04400389be445a9f2979981ec5a55e5dc4b91d23fdb', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'cf20a3cf2044989531feccc776c2dfb3f24cf259c3d79fa7f6266a477199b3ac', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '68ad4f88811ff7cf5a61f2a0c23c216de72ef24cc7971a90cec0811812fac8ce', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '74afb86b2e30d4d90b92201d6c77e567bb75c3d1e6e7408c60f53627565c4f06', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: '4ed49a558b9c732c61b0c00091980c12d16ccf4abf309714849bd52d33099cfb', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: 'e463337e09ac1b0784c968e34b039794c46e5b452fadcfdffa1a1a3e9f584d8b', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '09d64e87331fc76705788ef64dfba6c6499280f2a8b76f37d8e627f23441c3bc', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '0210acfb8efdefaea8d601c419f3ac0543b01d5e099e301aa58adcd39b738e4d', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '584cf0123200ad75892f413d8077b09335ad875b39ae6a90417354ac0fcf7007', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '5387f14042408462895f71dd9b1d11826a54e30b461f9c95df8b78e52ab8c6ff', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: '86cf52651944a97fccb6a65aef18268cd8c5c69619fc1a56abcaaf85cf0db733', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: 'cba997c27d8345cb5575b4240d02bb96450dccb71a0d34b0595f4d9cd2b134f1', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: 'a946adb262ae4e2372a8e6e39901fa06c4d4cc2cba13794d6e4c247f7fd5c660', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: '830eee39006eb6720e4e667b3e45dac0970687abe4c33b43e66d00a480933930', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: '15be1284ca343dc47b7e3077a0f99aeed92be18b6e4f7ad340a8fb1d1860983d', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '1b0a46c9fc0997c31a264d8034f63343859599568a46fd965d41d564f31bb0b0', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '1a021209247eafa7c5993d38b4b5b48f7afdcd0917c92dd39a48fed18007c4ba', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '056863c31add37fb02399e7f1bd2e5b00ee3d6b04f9b03eec82f403dd618bd67', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: 'e1aede3c9532c93e5b017c3c8aa52df5e929d9e1de227c6a6c09b9a4372d585a', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: 'bfb277dd5a31e437a83936c5d8520e7ad0388c6adfdc6c64e460f7ee40170843', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144528, hash: '91d2338073642cf166631bd6c82b73dd948015f6de2aa00defa7f964e9ad64b8', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '494c7e3c5f8f2f612f27b0af29140fc6eb98d794f57340af8267d5294fb3e398', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: 'ac06636c9479193f1c29e075bb634aad0a4134a7ff2c9ba6ede77c04fc5f1492', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: '2f92735573d364bfa7a4b050b1f650e5a3e1cf2e16b5edfbac980cc8d66d1d66', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'be312adb0eaaa2ff1bbf0ada35aaade20c5e77db79d6aa2e68adb147c3e64c87', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: 'd2ecd4fa844cba28e4a02715c1db113cd7b29f5b7ed1be67ed2053a7909c5582', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: 'f4b3543a93c84d254db4f68e67ff03b5e96541e96655e49f2e4b2982a450aa52', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: 'b98f1abc42343d084ca875ced9080f0a518ecf04c20153fb7389a5e5ac703218', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: 'de2280569a02f9e1e155f3f9f22cbf2edf36c8ef73b7703d047607673fbc9123', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: '3db61f553c2b6b1f6fed855606d9f0c4f2ca9cf8b1eb7752fb332a9e841c00b8', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100642, hash: '30c57b02135d2546aa9bf7a0bb30dd7fe3c7510ec529c32956443b958faed9f9', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92969, hash: '3eab2cdea7c01e5f2a8f8e4bdaf87026e6bc64b8b16c98111843b9f5258a8410', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108660, hash: 'f33cb53e01633f06840e7028bdcaf76605ac3ba8195a7d4a1b757e6103536d92', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98653, hash: '0332837c225d51fa357d8952708dddd2fae72395272534fb593fdb99e2b6373d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98574, hash: 'a66037a57d18d47d9980d39800c4b7a1bd1aea42edc70460b3a7f7b3a5812a60', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: 'b0327c91cf4937d156c5dae0b8539fe8e3a380520173403b803ca17fd3808d27', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: '204493207d4fe662425ae8e9e52cb09e11b54da621579e87c5164610c038be4b', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: 'c7311008120c2fab53a215dab7ed4795cfaf00fb7ff8aa7ffb30f98eb4e6e12c', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: 'dd8d51e303612cae1768f0525d878d126b450d39d0be95a95390d9bb81fb2e80', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: '6b769defb343b6fb211077fd3db1cc6c306bde7c533785a4b5680485f9830449', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148276, hash: '843c26f2261597b9a51b5d7e8b6b1ddad960cff2e2c26dd8f34757513e60e5c0', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147909, hash: 'b698c0806ca0669b14c95962b95d23b718211cd90fd3e4f95c2a574cad779df2', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148181, hash: '6883b68677ae4f7c813358ab0c0e60139a1ccad461a5163b20218e1ea5dea147', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150193, hash: '986ad53d8da6681736d5252a4661066a9e4596361b8ab17ca0b83c62a61414da', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153084, hash: 'f1210cc8ca2e327782f8808d45f3f309bb5861451d112c53b9b03c49530d1a5b', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
