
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
      "chunk-Diknet9m.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BymiXUSv.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BymiXUSv.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CwwYHrBQ.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CRRV14TJ.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiZnVo-k.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BReDIwGJ.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CS_xVeQR.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ByEAmHis.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D5uEIUN_.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-FzwTgAfj.js",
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
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLod_doR.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbhpvFE0.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt2H1nqY.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbhpvFE0.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CG_FR3e4.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-VeFJ1VrU.js",
      "chunk-C9LYAmQ3.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dr5fGPGe.js",
      "chunk-B53SSnrb.js",
      "chunk-CuLLH7P_.js",
      "chunk-C9LYAmQ3.js",
      "chunk--v_D_eWh.js"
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
      "chunk-DHDrso3y.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16193, hash: '922e6b98c7ce838cc51fb5da33006cb72c3d664348ca00d29d4803483dad7b58', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'a63291b78e2bbc8478f60402b5a3a4787a7dbeb7f6817ef9ab9f41719c2adc4c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: '019d5f8e5b1613e3a7e3c18d3a8520fb70df23b363895c4d70c661962c1bcfa2', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: 'b68034fd11f3b251f8549e54a07618ad44b308d85772d32ad75ee813d869fe5d', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: '87822f184eda482361ffa38b10327fb7c925085b8125c42f4d4d107f204060c3', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: '1107cd3ac2692f3996ecb43a8d2f859d646d003048079cf8df7f09bdc9c04565', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: 'f1bea1f06fc39012b004634e016117a0e4e263d6e4fc389e20843193516a5fd2', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '55f887702cdb2e812b9fe22196dfd5139a70b671c330a78dace44e9b61336875', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82243, hash: 'fa4a0898313b4c13a2921711204cdc31bd0bdeae31210ccbea34ddb2202b82a2', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: 'df425437950658450f2aee949b8d574af7df54799d9e2fd0ae65e841c51610ed', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: 'c228359ffc7bc1403bbe214cfe0e1195d01db82bb86573d2d4d89042e317360f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: '27ba072b20a7e764b88392e01031fb37fdd6875cf67681366c5827315f127fe5', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: 'aa78e4153fec9726c0631380e63e3d41adda0fd007a3dec9417fcd3a09d91952', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '731acef80002351b5e6d9888f374d7ef84469fe036549297660900215a0eaf11', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: '7407bbbf755b7e2cd4c2ec2a8663e76b1472bc29b34e27c9447128660943bbf9', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: 'a7e6ca07e0be08bfd79e3130614ca4555090b2960c275bf3b196fab17ab64410', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 81558, hash: 'e9f5a8e4f454126660d7342ed79e327de57833ea69b2650ff538a8444e3039e2', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: '86260278101ce39b418a131b380412f5ad0a0e4ab14faeb9c0de9e5d6832e1b1', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67405, hash: '6c5806eddd2d8128292bbd14f25219c15f7c6b24898ea7ad87b2a9dd82269cbb', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77330, hash: '163eeca34a704095fbb938148c95c0ca654ea4c4970066cf1a7a381577bec980', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76209, hash: '4ca399a0aa6aa6c28dfe2dad76155d3f52670628a2d9a34efa5af33b173a41d9', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 82475, hash: '7857b4085f0bcb67d228d2a7e1857116ef9fe332f3b17949a4150ecf7adaf1b0', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 125143, hash: 'db561d63bb8f96f955e50f3a4969bdb2cc83a95773c124143e8d106b31ca9854', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 124486, hash: '77f532adbe5e0c5966e37087f6eaed80bd68e32fc21a2dfec1506d1e0dfcd3b7', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 121608, hash: '086bee6a888db41a875c58035e826e1a679568e2370b74481c3ea9391e3e6520', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 123161, hash: 'b11211040e76b53c5ab09923ac2f74813c56028ace2e4c242df7755b26d314b6', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 118594, hash: '2291a3a456245ffc6fad775fefee48a568358517be1e2ad79ee1c786fbc3fc24', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: 'd2573d5645ba613cf2c56343d048b60d31b628f401df6210d91b2344c27154dc', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '94d9d9004d957be77eb098befcb48405a204f9a940ea908209ba4ec92c7f5c79', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '14b6f392c11ad69469851244aba95328871e0510c2bc19f781a61ff20ffcddaf', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: '2d627abab621ba1f64fd598abf738a9048a7090f1774f429c08dce02bb2f10c4', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: '1407c53670a286cfeaf186c080d387ca019f806cafa7950ab71238fcc7f5e310', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 118276, hash: 'e7773e673670bab4c978ca6a90af34600ce8296aac07ca51fa3b9c7f6539799c', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95040, hash: '0a916611b22ae1249952e8ff1adccbeed7f4c42c0633668d21df59ba0a98e9d4', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107792, hash: 'd068f534110a40aa274a09e527b17debdcd035ae5f0ec4caeb12107541f72123', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95260, hash: 'b5ed38e771643b25741beddff9374b1fcd12adb613fb35a9177838fa0ffc81cc', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94427, hash: '6b2ab296ed14dfb68f6e2f5e154556a124674c823cbc4ed78283ef45465cac52', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '7645979be1e7fe57c8af85c6c78f038d83997273f07c46783f3858b3bb9993b1', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: '135f461c73132b8470e455563c0c1ca2061777cfc91d0f618e8a5f49f1e1836f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104438, hash: '4232ef4330e1fb507eafbbf6ad56022799c8078857d25f0104155adb60e82d53', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94477, hash: 'cc067b1a75e21647134ffacea15c89d60e8ff29b636872caf1de11fe67a06a1f', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94398, hash: '1c3910545922a364e9b20e1e32c3d03eedfdcb3808c4f08bc28052c4d595b104', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: 'f6a64ec5202b9f6afbca640655e6bedd654992d097590e96b59053c3a36483d9', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: '10acf7aaf79e3cbb2f9df028d1bdc03a945f9caa87bcf1a168b7c90356ea530e', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: 'a04e71c0f90ea29b56a5de925166225bf9d56465ea926996f363c49470fdc330', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: '956912b41358348fe40024a5009f05c09d539ddf863c7bd20f0e02376245193f', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: '38c0b85b3c6c1eac6e5bd617dbf1fe55c4f79041e82609bda9d429155f2d47b5', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119343, hash: '32820faf22b40aacd024cc047ad77dbc276dc10d525ef51633eb9c0dfe510b8b', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103735, hash: '9d667ac38226217a2ea60263fd271f3a591e42d4d3855ba685d82ffd99c1a08d', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107764, hash: '8819c62bd469f6f81d59927d0d3b57fdf5c64fc46d789ec5c5d6a05d94ec94b4', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118569, hash: '6830ad742f51d1ca4ddfd761017ee89ce1c7942a342a9f250154a446b5d8f020', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112238, hash: '9ea2d5146ccb13ba4ec56beaa17661905a15e8d601fc775b28afa7cf18b5371d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 118657, hash: '917271d823efd20c2b14f6350b1e487afde4d56d96eb7fcd5a2e77ae7c31418d', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 121149, hash: 'b65cf4a440a53e8796eaa59b08bb759582b355938779f40437e986bc69841259', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 119540, hash: '4a584cb99ec9adb4d04d5c333bbc45c67335540781003509a939c4b878963d4f', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 118926, hash: 'c49e32c341c198e1ca0b4963cd477b8267c121f01b1912c63fc257e90b499447', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 124658, hash: 'd3773976813be363ebf65146d88505ffd0e83b6e5afe92018668b8ab59f27bfd', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
