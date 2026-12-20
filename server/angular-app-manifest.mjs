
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
    'destinations/index.html': {size: 85506, hash: 'e9c3854a4c4c53aae03dc2782dca31b4fda6893690be58fb9abc446adfc1aafa', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '0f3d348a429dba78cf44ea2e070bbfee0d8cb481613b8a16acce230cb548b939', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '3fe5c0d16ed514244fd5c6dae1b630801ccd77319ad55f3b87c96298083ce1bf', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '5eed9667fa77c52a45cfe5375334dde713350f995d3ac5e3a2424704e94732db', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '595e39fe64a26db00996c582f057673d7768b4034480a21e7c1dcff41cf5b53e', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'fbf6678db558e6f60c146b514265fcc52b35cd45f3293b4937a6be078a260c05', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '412dd88130740366e1d7f6fcb437d7f5010f955500582c834131ecff0d89f4b4', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'ba2dbebd6a1c7f11fad4f713e5735464271d3d571e67738bd009475fafc6b5a1', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'd8521caf937ac9706fbad4f6c575c65891e5e60dd536be6ca4e04545a604b30a', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '1f512f867b68944bbc81af28e501af761a4f92fcf9f3966e1a67afc088d63b90', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '1be877bff9a3245d347d1fa5a34f361ba6df1e769067a05989980a2f20080ad7', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '9a4a143e189e46197e010b78465410b15a011d90bb4819f1b9f35f0577195fe8', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '7c45718d3f9ac98f7b41485ac5b5afeaaddd6f95599b5af31c7d830624af9766', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: '164d814a0f1d112b6a50fee7ae9a184234fc3969326842d41eff87534a85be00', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '33be693e8a7531988217134c9472acabb053ed6bd3405517ac7e94e541791476', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'f5e229524da51cd056b1504f5cc6c87093e8fd8fd55e428a53aa1bbaa68de469', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '46d6d6f9b1d48967027ccab56496a29e038551c7f646eda84ad4781f559266aa', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '5834e8b08a76957e57f31f7058ca89d5d03406746998663d1e9fa825f41fa5ed', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '87917ea66f4ffc182fd4203c11bc00bcc304876c39422e336601136485368799', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'fd788055e721d52b3980732b87abc11b602e6a5ff662736558fdcb4e78e5e52b', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88430, hash: '47efdd2e0bd4b32ea57359a2da59f314fd9bb13f987fe81850f2d268bdff715d', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88207, hash: '3ac564d7b147788d9d5b6bfac097dc213a8721e949980a6e108093efac5bd332', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: '8a68e6bd007f894895cd5ff3d182e2a735930b3a29ea8de6525f47735d73f295', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97025, hash: 'de6c3a651edb939aae2214ab936ca63993bb1622317e13fcf2cb5b13dfbff460', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: 'bd40b3560c1fa1ca0aa70e0bc72981bf7940d9046ec327b094d7a9eab9791118', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140638, hash: '332963d9fa0b2f0b02bd72521be79b9a55ba5e6019294800bfe048a282cefa64', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: 'b88ae62f9f599fe7a9a2b68e1c2bf11665ca11adeb60c4c588ee721278440294', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'f43da8e4a8ec058cb6a4bc65fe0d32902b38a58ede8ead6affe42a8c6a8f9b12', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: 'd684ffab8fde4bd772f8de2e512222736ef1a43eb6e117bf0a136db678943582', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '7df4681fc4bb485b19a5a3841ec35c90ac4bf2a4c7b3ced072ef99388da8b680', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96857, hash: '3e978fa5ae44b7bf71dd0f11aca9c04d3dfbb7ebf14218b1da98fb8db7c1909d', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89212, hash: '6630e32df4e156f6de9e950a1f12ab5da4892338076c2466e1b4349cb774594d', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104981, hash: '865ffe05d914dfa9abe67f7fe653bc2dd9d41697e927553908d752cbd86e03b4', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94978, hash: '6afc2e9146392739d75112f670c1680e1475ed26a316c4ec41807e53a3ec9e61', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94899, hash: 'f556ac747dd8c2e983d5531f3d0e7994747f82c20c05349b580b86b3d8179dd1', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: 'a49d230f10c65c644c5f408181cfd17c24ad42647f0e04a14090d806b0710306', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: '764d1e6bae89ce53f41b65171220c87e38cbab84fb086ccd87980f3a904034dc', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: '655e69cd4aba162580ad8b35f0eb21a664833ff7495f3363a1d26d2ed3535ab4', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: '49b3201e03a20640bf8a698fc35d528a3d1b63c2b0ab117726fc63add7b2df76', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: '9350de1d888ab9c52b204d1ef86c00b5f81e52bc0924e44d006115a2bb379b05', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144617, hash: 'c99e6cbf8f0f063ae5edd6f6f4768b6a6b5360aff200eddcc44817acd8f9b3d5', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143939, hash: '56d085fbcdd76c584b5963c4dce46214474bfa96b4de4028880dfb357f87e556', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144211, hash: 'ad1e7535a3bbecaf631483883f3887650696345b54155ee0b0b3a90dcac5053e', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146223, hash: 'ea8846f0eb2b8ffe21928305ef2532ff338216fd8946333b432ffcbbaa36cbf5', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149114, hash: 'd4fd96267f043205f06cb5ec9bb083dac5bc5f62f6ebbd67b554dbc24c3b22a7', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
