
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
    'our-story/index.html': {size: 81362, hash: 'd12b33ff69b575fe59a44ef2bdb3f3df52bc7d2e36e48d3d28d58ad9c9696963', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'a6b7b7866f545972878429572cf99236c5088bc092c88ded22c79368278fbd7b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '901a8c0a3fff1a3617614f2225428e322b452764b448b8e325a14c6a9a265159', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '030782302e4ee0929e944455152ef572527ae1f1b5a57e632253430c853d4f7f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '34d2506fb30d95639a0a457df3614173f48e193aa5661d232ede4aaa5b85c1ba', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153500, hash: 'd7c55ae4820aeb0b8dc93ff6e9ab1f0f7304d7cea5f9a6f84b6fde65305c7bbd', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152864, hash: 'f9796a5f9cf000686ce0893f811842d7f6254995fb43340f20b95302e7a5cd9f', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148352, hash: '392a98b4a821ddac47d0bccf9c53be1badd0aec3d3005380c9c3ee06947abc3f', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151754, hash: 'c91b26b3761acbf10cb274fbbddde8b2c17e9e8d83e11308fe19fbc5c2b2e52d', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148717, hash: '5cdfda8f5796ddbfcd3184fdc522551e00b68d3841b041ba31ea41388cecce2f', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '18c4e4fc13d617d0f1d2dc7ad105b8bf7970fc255c81a00225644471971a9884', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'd5e3b648335cdec19e9de66705f6cda31d958faccbf0207ca8ce61176e1a1b35', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '4c00d38944084eca3955f045cad366bdf56803e6dc7edf66985975418f3be71d', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: 'c3f60e0e860f8e7fa10c54df65f951c832103cadbee0f504aa3682ae66d25015', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '45d6091ab18c39a4b642e7ab41089c37d7b3dd0977068a59bf8d599630137091', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'a1260199bae86832d4fb86a451e26bab5c16164611417f0212a6141f60bc888a', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '48b310706d1e0d7deea7e93a118fde271dbc30e0c701939d53200203acd2e921', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '67d747a11f70cab323a15d62e73ca7b8b0ec5cae902860d6b81ecdf6a1a3c648', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119961, hash: '717a96c96bed432aa553a5fc4c99a57f2a869683fb00fe79f0073055efc5f800', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119759, hash: '942ba152ccb6143735109b188e32e7cd310b982bc60a6f62cf9767c827178dc8', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: 'bf48ccf6ea95504b7e6b11524650f932189832591bc570043ae93c8678c7ecf0', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: 'da32f3eab2ed487650b97ee054a2d95755046d057970594ba9eba680dc9add21', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: 'fbde85877c3e497d71563b1dd7288194d090779a8b1c53e5b13ab2a17bac7f5f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: 'a8a3863934e87a6ba5c3abbdb0822e1c398cef3986109e1d637dadf83b6bcccc', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: '3c4d1af7e37ff61ddfb1d7654af635ecbc73dd4af9ed8e329d24ea89f14b7494', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100690, hash: 'eb4b5bd6c8c60a37a3c214547a35214b107bc52f7bcf4d04995ac45d00eb3f20', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 93010, hash: '78569f1d5aa3be68ba4cbb93dcc07f7c0f9547f5319a56fe81c11c3e1457c992', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '8f8d9113c82eb7ae55d0df77b141321047ab407d32a38919b1de75e22e80f893', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '722087f63b06fe66c77f958a056cc355d563d0cb8a2ef00065dccbffeed36f37', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '59a9f86bb84baf2512edfbfa5f264df852070207f2990460d502e2105a648c6b', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144548, hash: 'a58c2d50e1f35f9c0789aecf306a321246e0ab9d9c0a3d863a1baacc3155557b', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: 'fde66763f9fa8e6f6cf159d3bded652c8b66a69dbbb1a782c2ef6494372daf49', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '63f7b3ff397a04f0dfad551eee8b61d936d0f7885ad63d1941d0c99024eff130', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'e142115c78c7c7e8794c959fb00274fb41435ee342377c2c25468dabdd415049', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'aae49259df8be38745b0f8afce7f0dd20a901dc3af4bb9958f2e6f7cc78eac84', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: '6aa6f5ed538018c5877512c77c248c5b01a4bdf931301ad575bc269ed25e4e92', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: '1c4c23d764f153668c0b7ad2529e5cbaecc309d8c4811a2d7f38c851aa4faa09', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: '2a33c3a3dd450001c2d31532901b8d846994321f5991b4c230f7b13a7166769f', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: 'a6eb0b18e763ecc66e2993f172f15bc5aad8dc3e2f0a5350276ee42d986c9913', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: '69c2a8d43ddee07b63da1034f54c27799c0d23181033e4a738024b510e166232', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148280, hash: 'e76702ee8f019a94578e621c2fea4a062980d127821423adcf749e60ffab8821', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147913, hash: '2bb2af40678ef3182f240ccd1fd02eae4591014f20bfab05783d5571d0646e6f', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148185, hash: 'b59bdc73d65d8b36b2a0c61ccbd14bfd63c25a7afe1bd726b7f1679bad15f3d3', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150197, hash: '0ab9ad34c9d2f19b928a65648df45a82dbb2b4d30a0291cefe91e2a21a686ce0', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153088, hash: 'cf66cc786d0d4f4cab7bdefce4ad73272c1982b7b5c972d9c3bf7e958c6bea1a', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
