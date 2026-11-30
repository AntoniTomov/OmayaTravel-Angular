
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
      "chunk-Dtm3cn4v.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BT7MUM3T.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BT7MUM3T.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CT9PO33c.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-oH1qxx4V.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vkinjdWx.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DyFntGA7.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Curb1fsN.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nSut8oa_.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCon9SdN.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CvBJ1ad9.js",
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
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ce_j6uaJ.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVbS3N0O.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5o7-1uUA.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVbS3N0O.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D4gbBvgA.js",
      "chunk-DYt9Q0wr.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClUS9YgF.js",
      "chunk-DzchuaYa.js",
      "chunk-DwwEWt79.js",
      "chunk-Ln4Wudr_.js",
      "chunk-D-cPilu9.js"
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
    'index.csr.html': {size: 16227, hash: '028827cb653eeb940582282ad2953b987f6d6493ce6d4a915e210422ab112df4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '2648d573bb624782105a10a695b7df256d12c2cbc09c1fa903061ec1675777b2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81653, hash: 'd073d60beeb4cba3d8ab441e19ce88ad8a4d7a03978d7d00b32ff81fc67c4077', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82268, hash: '7d45eb66067de1cefa7dc7f1fa894cd53260eb61eaae166860adfe85bba3e6b3', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85583, hash: '295ffec2fe7c4ca38f719388820b5c16f4b8da3382ad3c242842fe16c72d7f4f', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84089, hash: '433c423ca24e69911e5bbdda0b8856077247740725d7b8c7209f21f608a7f091', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90143, hash: '25015016bd1d344759f1cb66404fbc2c1f16d6e4a902a37e8224739fece8f945', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77292, hash: '77bd8a55971d3837da03fc510d1e8e9d0534db21b78d1f7722594af3c062cd8c', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76715, hash: '6d6b6b444539ac3912de6e41cd135e271ce0f301d81297e9e868729b4d2dd246', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74633, hash: '3b9e94413b71e05781cbd1d18b8b815f5e025bb8c08aa4a825004ba4636b933f', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67388, hash: '5dbd7db9df8cb897848e02f923d6f39de675a5b51e01c8dec38b6d9c8c2e094e', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80497, hash: '87c959e3603fb4bd50b7d5be0bde89cd143d21b714ccd34c97b9ccd70baafe79', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111587, hash: 'b84d05940aa22eb377b184801f39f64953fdb33fda755a023fb8f33e1dcbb8d2', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80135, hash: '3750fb5de16bbebb0581cf7a09d79cdb9a61ce313f1d7416cb1d4b6f20913cd1', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99574, hash: 'dd7d1f90199bb7753377e95bac8b58efd22720f27e196d00d6734d66f7807c8d', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67418, hash: 'ea9174640762c0e1c91aed2435e0a81f0aaf0ce5a48347460b7593d3b1bd54fa', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83444, hash: '274262ed25ec5aee859ec6910ca49b43897f609b040ba9b05b48f18b7c7edcea', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 136331, hash: 'd19d0a3643919ba64c1ddc50051d674944f6bf45060b4887db69f1e1cae59cfd', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 135694, hash: '6522a485c2547e66b2a24c95148ff5fdfc474b1bb12190e8c847def6370940d8', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 133267, hash: '7ab63ab98d38fed4321cb5de54ebb935727b357b5b345e9f5d10fb808dc77ab8', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 133941, hash: '701fddd35da76d31195bed6e6ca7ca423797ff002bd155a472fa6ed1a03c9091', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 129922, hash: 'a51a89c7496271f6e599d8d0eedaedb6152b81c055edcc4a905c9673ee8aed47', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68218, hash: '3854ff827c4ae25a40d24508635aaa50e89ff8b404608439254f5fd2d759824a', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67488, hash: '8d146d166961943432d7ca94080486ef71dfc0560efde6373b36a3c60088309b', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77787, hash: '54976824753330d144528467cb96c2fe1b69b9b259bca88e28e534a85062ce12', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76556, hash: 'dfecfd811bc1c81b5bcb07df5e4367e10be254402a8f8d4ce99e1bc329ebb723', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83253, hash: 'b558464e4f7e4f4f34d34dce4be40bcf4feac865e8c9736bbb91d19de144512a', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113518, hash: '56293e26dbbfb4ac63a13eaeb3749f599f1e7ef16b47d5128206053f6c089807', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104260, hash: '979adfb8e844432ac42a05fc3e8d1cc88aa47e5508249533c4cb60aa2ab80b19', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107047, hash: 'b39fb247fce5b07e7fa243a02df2c56822d260aae2f3b0e841588b7727a08e26', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115874, hash: '424fcab05552a4949e097e38027c3105a18457d60c156b84491c2985f4dda3f8', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115657, hash: 'ebbc6379671afce97aff7d829818024bd4e44c5cf2381214cfb09b17a0bf10d7', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87977, hash: 'b49e17c7d11eca3302848fa1a4aeb0123b6e092a655b07d6fe8f92cbdb6b1164', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87754, hash: 'ceff4882d27307fd996cd646a5bb955af1fb7b19f0b96161545685f000bf4e47', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70557, hash: 'c11a8f500b870b71adfc32e5e971a445a289ee94bcbb11e2d2ad84aa253aef1d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96542, hash: '5210e9711fb68b1015af1ecab91ca4c219d4b8ab9d38e252d3bb08b60b112a99', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70035, hash: 'b622cdafb2fc17e51182566b03013e2fe809bf60e764e3fbdd8984e81ec23a3a', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88132, hash: '8ea294cb61c571e6ccfd3339a94ded3ba9f19d4f6aaf4c89e46b35a0de40cbd2', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82538, hash: '6d5d4ecbcecd5832f704463b2e60e3a5a2ff9dc5e81b76bddde0d19a987dbad6', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104490, hash: '15557bd6a8c3d813c53f8b2597a99a5fd767f83f7167f28ace8bdf533d0eff29', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94522, hash: 'fac3f7db1e87d1ca49a2b633352b7d4da1c832a8d529c1e553ce2f8a7243a2c5', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94443, hash: '348f2494d50f741ef34845f78e79beb63b30aeb91d52edd1a0eee336c684d388', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 129539, hash: '30976e7ebc4e0b3d43a69fcf60ff00887675f7ecbad384cb762e8a637de88b1e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95115, hash: 'afb72bdacd58c4a7a2275129f511aa23958252fb375ad131e8242da77cf08453', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107945, hash: '8ef004ec48a71baebf6bc030b4ae4251b43cf89c317f2aeace56c3eeb324c602', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95347, hash: '32b82a2f35e17f6780f3713f72beefc0569e3fdcceeb569cf8381b9dc5db7341', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94502, hash: 'd09df0ae919f810930178db6ca73dba9999c52772d6c577cc01d992fd7de5431', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 130806, hash: 'bad0849bc025b5d8716bd5e5871d0e4a68b44e993bc3c923df57ff5d90196fd0', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 132816, hash: '60879df945a251df949b9d9e59fb1de868e0f58441b5707e5b6c81980f73fb26', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 130356, hash: '35229e1e4c73a132dfe4ea39f6f7dbf74effc6f3cb5553c319fd252b53d3fbca', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 131004, hash: 'e08ed608ca4cb38e1197390f67053747552661a79d6a05002f426c19c30b71ad', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 135900, hash: '2ba61cbda6487a361df7af79a6ec3a95cfb2b56e7a73f7f3f5b2af4abf01aa03', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119529, hash: '69d35bf841ccfca8e1fb6d5c3165e512a529dba8d8cb1ba08c07d3ba165bb3af', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103864, hash: '8c5ee86eb296ebe9461feb2d5fef6fdb87428a277aeee5730f529d8552fdfafe', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107926, hash: '3e53ccb2f7e16f41a1c0b2832977174902fc55f80619a06debb9cd329b162b8e', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118760, hash: 'aa639a0f8be5045d85a4f6349aa1a6917d0e290a97b7c345673641db6fd5c02a', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112388, hash: 'df1e94a35916018d298b26f5c1341857510275a9bc5ab751461e83a059da735a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'styles-32QRWQPS.css': {size: 14360, hash: 'CQTgLMCRt0U', text: () => import('./assets-chunks/styles-32QRWQPS_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
