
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
      "chunk-Dg89qj8r.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CyaZgQdY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CyaZgQdY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B04eKCfi.js",
      "chunk-DTDH1_ZW.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cchrri4N.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CokHUNQs.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LfM2lQnv.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ChE9szeg.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-efwOYu6L.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DglLcKRe.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D0a4dBYP.js",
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
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTa3c3vD.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CbDwfIGJ.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsF3Bxn0.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CbDwfIGJ.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cshzh1hC.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-CYHNjBXI.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BiPJT0Gn.js",
      "chunk-bvrmLsub.js",
      "chunk-BD9c0YPI.js",
      "chunk-DTDH1_ZW.js",
      "chunk-BJtcm-x3.js"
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
    'index.csr.html': {size: 16302, hash: '9e4b489b5a3584cc14363a10f58802aefd6504f4ee88b46d01e93a75db6af472', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '0c731255a92d4e9f0eb18cc449783c65db31fa93d25588996a66db948e9f161e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: '3244cac01564bc381b3ddc74d38ea5bd6c1da1c85110ab26658c92ba62fadb69', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: 'd3e28e9d237136591b1ae4a9c3419e181c93dc6f810bb6e463e383c6e23c83d5', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: 'b69c4cc65a1a39596bc7b6045c5ae6a842371205ad29e838f962d83350fe908b', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '4f2aca73c02cd948f9362a2cbdaa913dce516b1b189bf8992d0d7a67d9aa9bd8', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '49672da8f1a53a5ea39c3c2bc75992bfe1944f9be107284b44b65bf99f7e01f4', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '6935a24fc32024fb7eb3d24671fb63bdd0031d4052d6eedf29eb0d41840f9d43', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '09184595e542a29b6f416dafca5c70e758ca8a253a41cf8d2f669c4c23e619fa', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'd90e3fb8680a1ec842183bffe5198be98693ede1793fb19fb678023c41caea00', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'a7dafe4fa8da81dd79ea897d3c74e85b922af0073a670d17924f7c573f873daf', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '3892eea7917ebe35ee456087454faba08fc468234647eaecd5679a23cf58db98', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'b2171fb2639efe7069168c40f2b96c0b0df5c19f0dedddee691e6895427c4ae6', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'c425b018f76e8990be6c55d9a2abcdf1bcde591867b9ea443eb72ebaf9ae3d9f', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '3551fac570d264759d9db3eafcde80e2cd596ed97ffbf526e835dbe718f39a4c', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '88633d41922cf0c4f9dfae26933933e119c78323479479d406cb436feb372d8f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '5d5fd6c81c8171a8dc7205a852e8659d1ba5351ff738d940d5b25fd9b3cf2d94', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149525, hash: '537581dcca91464fdc6fa0d8cf035626ff7c1c0fd27df6475ad94c981c12f56b', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148889, hash: '64307f56d5111a939408dafcd335bf5d61da9e379cc46daa091c657b15bde93a', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144377, hash: 'dd1eb8b100bdad1f7247662ba186dcc67ab11085ed31a608b100c1f59c4845b0', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147779, hash: 'c3881eb2e722bf483f841f17a6fba763c3d8e07f0da314f35915f95afdcf8290', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144742, hash: 'f4d4660eaf28a80e77645d9126421dfa917aadebcf1da2ca46ce3bc2d0a8437a', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'aaeb874b8ef32e93b1b8aad2e2d099da139bf6dec00e458a64db33aabb7ce28f', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '4cfe9162d45ce1c74817cdbfd3815bf648e5ecd80789a9cd175f8031c88d4fb5', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '282bc608ec82e25b040a6bb165b874dabf89bb161e1dbfac1b5526f6014d5f42', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '2ac2a1b23c5ec8a8ef1caa334ec6374c37a247200aebf2d1c8fed117b7d18cdf', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '21ee7939a58197a97e97adc971f0e695407c45bbf3e87a7586a5d321ed5d9f1f', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '219e3f1e2213ed37d13a130a8c142f734ebd670c034afcdea4a38875bab73762', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'b79166850d99c3151eef38fcf0a55085f8d37ee2a1bc5eea9035ddae06cbc340', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'b59b7a3b306de68283c8ac930c7bc1151cd12193e3915937418d339802f6b267', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: '21519c7f2461ebac6e1a9daf563f3732cdb7ff059b22fc754e9aaca3f893ae6c', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '2324273744af0f97fe9366556edaa412ff17e99f338214595712733521eb518e', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88430, hash: 'c6f1c1d05013956f064dae3abb44d194541159bc4496af2c38a948784a22c43e', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88207, hash: '8ffaf46dfd9fb0e49caffb95678cd7639ca21972a535c28e18fdf4b1acdf3af0', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: '55e27cf3812d7da7b8ef97bfa752c1779e372621b0a1f5eae9d666ab2400173d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97025, hash: 'b8bace154ebe8e3278b03718b7c1b4d882a1399fe75516a18dcd78c82ed665f7', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: 'e96a5bf5141448369dc5352c6a19b54a68e9cc7fce1a768ecde5fb945ab19e01', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140572, hash: 'c2ff30e85f0cff53102e30ce9884f642c7a6207aae4b3859eae11ae71a7199bf', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '353e5941e74139ddef29c3addbd073e6697eea732f9f404c3b8119b54668c7ac', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '22f64712a870fee8ae8db407af15e1982f43f1e0e00cd3c644b4180c3fa19d90', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'b3da02eee223953e7e42b9988933ef9ac356e14243bb8cc743f6ee9b97ca63ab', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'dadacb5c345b858c122f19413b7cf81f18398cba1e77ec115f8c62c245e0b644', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96901, hash: '38d717d06b4cc44b1a3404411b012f5d9e55183eb0a17d7f9e4f609d414aaa1d', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89249, hash: '5f5bae67d1e36540649f3a02698ca821e449f86652e989f9faaa2b4271a792a7', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '32079e3aa5f6845dd2a5c9c2bec457d1ebe94a52994b6c07a2f7f407cfbd62ae', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '0485a3d8cae2dd526d91a6da5707011f8c3d85582da97a37c3a7010215dfed1f', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'f2edaa11106b58994cdc485d87a47937333f5de6ae8e1d511fa6f17a8cd21938', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: '28cc83000bdceb813ac518c8e252e8c071fd6ab4a319ba156aec31e23e311e0a', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: '232a1b20ace799b7002420f8aadb82309eda8e7836d54f40b41c658975b73db3', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: '3a23b6fade9a64187cd2fd10344c3577c4a96716ca5210ff03c0b3078070915d', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: 'ae2b6aaaa2ec841d5b2fd2ec554b1072df001ceedcb939de4a73ceed3690e083', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: 'c8a6eca6abcb168cef9a13670004257373cf1dc49f5771c389dbf0686f110611', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144533, hash: '43deed9b775c70c17842636fcf6342facdb9cace56e646a28da7812941687db8', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143856, hash: 'a55a0f68043ccd5908ffbf9e9ec3942d2fa07a4dd8007bbecdd41f379b458be7', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144146, hash: '6f5389e37c97de5be3d09ad5e370584e1c8f1fa93799b3ce5a986e26c38dc221', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146151, hash: '96fba8934bbc3e963f0a24920f039b4b8f04172af16147730f1156d39fc85ffb', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149036, hash: '43913f3c4b5ee9c936be35551ad2502f87dc5a1d18f91fe1657a3d2ef0e4fb4b', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
