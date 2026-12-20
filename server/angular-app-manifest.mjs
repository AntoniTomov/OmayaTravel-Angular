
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
      "chunk-DmsI0zYX.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DYdVxnxy.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYdVxnxy.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DU6gbZre.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqEhK9Gw.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DGvxWVKC.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CzOa8dME.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkDHnd-w.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dt9k0HLn.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YP_J-pdg.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-isYIxmn9.js",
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
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BYMVpBX1.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DAzoFlo-.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DscwcU20.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DAzoFlo-.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DPqtSCic.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-r1sFb1I0.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXfTu3Dc.js",
      "chunk-CyNJUUch.js",
      "chunk-B40kSV7t.js",
      "chunk-D-SLfg8f.js",
      "chunk-BeWEYuGL.js"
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
    'index.csr.html': {size: 16302, hash: '9c41c3c551c1c587621ba4d27fe39fb18f2dc4fabf3a286475611027a7f29508', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '3c87b4107cd0b5742468c379e901683e3fee7bfefe844b4de6e12a6efdb97d5c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'e9c3854a4c4c53aae03dc2782dca31b4fda6893690be58fb9abc446adfc1aafa', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '0f3d348a429dba78cf44ea2e070bbfee0d8cb481613b8a16acce230cb548b939', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '3fe5c0d16ed514244fd5c6dae1b630801ccd77319ad55f3b87c96298083ce1bf', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '5eed9667fa77c52a45cfe5375334dde713350f995d3ac5e3a2424704e94732db', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '595e39fe64a26db00996c582f057673d7768b4034480a21e7c1dcff41cf5b53e', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'aa458c4d6ac91c60db071f076635364b2a85dfbdaaac8d8faea91dcec3826f3e', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '5de194005412edca434be48f68d838608f8941f1a2b366d30ef20179afa8f0b5', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '3540fbf0f8bd5127e70acf6b12e83ba0be56bd2fc25db69585413d3be26a951d', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '1ee4fbf16fac58610243933951b6f3119d49684dd5ecc87fa238775de75a7c9a', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'bf0f8543c43b23c4b8bcae5ec891e4991f46e126b150689e3e8aba052bd7890f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'fb4adfaca3be15ddc5134e2e963abfb4e6c1dd5c45939681670f46e71af1cc5e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'edabadaab0e4622c95adcb954823f1478652c7b1f6d48fae24c7f1c928199b6c', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'ba49ad8ca28a89e572d40e28b663e1b721338439c26d9284a5483e9f65d8571e', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '4379ea68627faaefd5d5b4de50f9791b1dc2420c20ba9433fdb61caf6c3af3ae', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '7515f28672701994da6d667dad1cdaa2fa43289a8a2a8c82bf18bd79bb1d3630', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '44f14474d092d443239884b3cf149c5b7bd4cf461f2d4d1557e2cf9c57623af7', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '4e4f24ec78655f9185e2a7b943722dc25383a248c2842c6bb17fb3eeeda96cf1', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '543d1fe08305b29c1f9bed6abbe51d3e61142f84306c14cd86fe3d842d6b51b9', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '4f77d772fd84e9408c43115b5d44f0d88c7b513641f496aeb19c595b527e53b7', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '57ffbd7cccffb6694a7c03532192b0a0ce091d88cc39f414872f8ea408a0a785', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149525, hash: 'cbf8cfc0d3164e80cc3486116b008089e2ad28bdf5d046cdb257a6dffb48504b', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148889, hash: '56c944941b027bb90eade1f136bc4dd0a44b96baa4de171127e383afc5b98967', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144377, hash: 'f0a06b0c77f6524c6a98d0312f452fb72a016f36e683856a71338b91226047d8', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147779, hash: '235f5ca4dfd8255a0a29f384c53edff1c764a0bc0b03f3b7bded4657b27fc844', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144742, hash: '29ab1fc6b3e6a4c706c68e04854753c2bae9c26c04e4559601ab12d10f159a7e', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '4569d5416a785fa563a92e3a5b22bcff6ce3b19c199c555f087ab944b71360c6', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '795d89799601b6639597c50a1e5752107d46b04846438346a1f5b9df4200facc', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '1a7cae395945f6e64f3ecc3d6f1e87bcfa03d8586f4227f79aae12d85b3687a0', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '616f2eedd5a9d7c1ce6bf48c77c7f39e21c5cdc2629ddba518afba302a73afae', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'a9f13fde7df96bc57f5f5ef1a6c249ea866535f6e4144ee19767e1cfe5f88f95', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '04183d0967feefca552f2c813e0c41c0a2a335b5e5b4f2c8272d13b1835dcebd', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'e00c398cbf213e6286aa4ed7dc3372d33138a63389722cd25612cf16883642aa', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '6b8f3bd5820505048c9d76b0198ccb31243343d9af577d4d9308ad1e418b196b', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: 'cfe333b2e023e86f4f65fc63312a1b189765190e50e890e7bfc3889abb32cb43', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '0386ac1015389218c0be4a6f9458e4330ded4949325a6a986302d70d88610f41', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140554, hash: '1f25d1577d4a4d0724ef3426d252f5c1d829cb76a60b515e98e44630b402cc02', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '97efaedb12ed42d495810ee5ff594e08eb001a509875594e4b81ec4573023781', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '06e433e0ebfccae99870ef6e91a490f1b08797f3137a41211b182efa09460b2e', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'd67dd84c80c8602fe094772d3f47a362187b8b00863f5e55ffe62b6cc4883d60', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '970554e238d3a4bbbb35380e2d3a049f0c1d473f8b49d61a3805a0bf81462399', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96871, hash: 'a9ef0214f49fad7d41891e2196c2de25e41626785206b851f55f81120046cdbe', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89221, hash: 'a407802c08e94fc2698ef5bfe9ffb8c516bb59f56f29e4d4756c09d115e147f2', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'f1f949afaf83f83f3e7ada72201d80d86b1e4343f18f29d943319b6be879c97a', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '323592277fa5d5f1a746906d269ef7a3a7c497e649c2d769470068d9d8c44531', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '98b311a76cfadd7860bf85f19bf6c3108525a45f9d2f1dce6174b0fe9923a5a5', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: '84f7bc6b9a0118a85d831bbc8debfebab932cfccb71fa12d5d2742a2981501e1', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: '8c0d95e8c1b2f8255919d941edf68e5c4023eb439cc96272b191611b6a901b22', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: 'ac25a4db7fd1aaf75bf64040971fb809c05df70e52fadc39b696c9e11b8cffe6', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '0b8a8780adb867964f9024c243797c6b1fe02bc29c67eca4d29500a60cd003c3', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: 'f78feedfbcbffd0571870a1531b00b192ec9469a5b45812b9505a77bd210df01', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144508, hash: '15c9a8c8b956e91a956b716ec6680ff7a9256de2d2bd6aeb19cb5d10d2f4d1ab', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143832, hash: 'd3ffd84f829dfb04d6a3f41097b8a78f5ae234e77d0fe10a384a11d3f00fde75', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144121, hash: '06cc9d197bf146131a2c72b9674c40a5be7702477d8dbc32f8aca03c5ea3be44', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146122, hash: '65832fe3fc5edaf14f5919ea15b2cae8222c7f90281e867e0d0d1665593ff4e2', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149008, hash: '9fc328f5d0233945700b45cea36e8c49e53272203ec83cb97e92f9126d4908d0', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
