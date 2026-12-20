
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
      "chunk-8NZmYSsW.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DwWfCbDT.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DwWfCbDT.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D5sRkY_7.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bcf-24dO.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D2pqgGga.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DkqwLx_S.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_Bh1Y1g.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C8ZS6EtW.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DrYh8QJW.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmPI0HRU.js",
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
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CBkx1bmB.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BC5XZEUE.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH0_P33e.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BC5XZEUE.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf8Ae5YU.js",
      "chunk-CYIRuYY-.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfbfZ89b.js",
      "chunk-Bhd27phC.js",
      "chunk-Cv6_-98h.js",
      "chunk-Beyke3Zh.js",
      "chunk-DS5vbys3.js"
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
    'index.csr.html': {size: 16302, hash: '4b05848f4c6584e3a6d3143ee6192c8dadbf4701c6242dbdbe20522afe16f115', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'c818fc35299b1b8053510107cdc96fd6310d39c77d77775bb1f4cc038c6009bc', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '72c737b83c572029b3f2dffa02cac019064e64e6d75541c54d027e70c5f60582', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '2b82b25987fa5a07602f975bbea57c54aeffb0e59745122660694eb0f839ce11', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '82a1bb9c381a404edfc88f9e647fee142101b7d38db9f4641f62e68339236cc7', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'c83d7e78a5cd8017e61df8aa09e86a3d98e08bb68b704a9a54c343970d60c64f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '58ad973754efbe3a62861d7a7b9bc393c821223dee93270dd8d3db398906da11', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'f72e1b84c938b561d64f45aa7798c3b4143db7e2f0074692f90bf0857b538c48', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '0798f4cc444dfbf0bd3aef6117527eb03ed59b6307c44388f5f0615898ae04e3', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'd9cb6935c10568498fcf5416a9885fe672883e375c322f8602e16542667777ab', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'fa74a779e3615f2529c7b61cd9962cfc019eef01ed575f156c0643c7dc45fa6c', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'a95aadd0f1933d2af987a294c1f941f946c8898bdf232b0584c9109eccbede4b', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: '1f0725b6b797c419cc168202a9d062955eca162b0eec0615b9ac6796bdf7a09d', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: 'b733b441fe174484710bb29ca32cd237ab1efebeba0910da9a77256f5d1f7d8b', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '88864c883bfdf32b45e00f7cce1dd663853af6dd763399ecb9be856faf986a58', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'fbd84a3df05786911fa173079363f9d5bc2c3f1fa37ebf66435bd8bef38acb6f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '450376057b8de8210cad63a54a85257543afe31aeab40e1f200f743861ae70f4', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: 'b5b8fcfda72e8c9b2d0a16d49a6d67be3eb1e2b6d6172e3b47b5d54754ae6367', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'e8347294ab7e8b3b05dcebe9fc66e26a9aac6867eeeb4af6f8a3ada03f92c185', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: '51547b05c07f8dcb83d7c9d51e1df81e5b165c0f2c67f1e401ee215672e20200', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: '9772182cfd064c8b8c346d8273f839de476ab4a17ca7f1054191714da8ac48a9', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: 'd5d0b328375615f9eb95f7df136e71472326c52ae4b9a114c161dd1dd57e682d', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '974bebd134aaa38999a9a83afee51807a1582889f6661cdcc8143b8ea425eb89', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '40a0fc9743104af8a71a19decd492bc8085d75c506f363c0d877a1ccca395da2', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'baf81c33a4e27db15610199238758555b61a5bcc5041eaa18152926094f81776', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '170c6540c7e2f3bb618d65723dcfa0afbd2496261a5473c23c0d3a29dd4272bb', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '6b76c5cd04bf8a98c2421106d1173af9f1c10579c3c037bda218081ffef20a9d', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '0385a9a51ab1a927ddadb2523344e132f12d2b6d131e4be21ebcca01a1ff5e01', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'c34dce381a06f28f39a0289a41054e975743224e135d05662b441e7bc70c24dd', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '0d413584d80ff5140e7d1c7d62c4338129ee039c4b6e974eeef6e97bd5a5b632', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'e7f420afaffd1a2bc9b0c726b210cee2fbc0891d3eeb98cc057b7fc2b3cce551', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'ba9ad80fab81b4ceec4bd8e881fdc9ba8b0a141238f173e0be94393c726b30b1', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88430, hash: '9ebdf1e0728a7d729206e399dcd2ed9afa75779bb8fe69b4519bdf75de32b9cc', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88207, hash: 'dfcefb6485b33c46413aba35b1573435b2b70c37dd8188101d060ec9f29b7b67', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70956, hash: '7e0d48f6b43f35a0d264e81c2b2bcd67a6693e147724328fc7c0087a9d6fc220', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97025, hash: 'e64b68df07701b097b185d0c1bda57f37c8560fbd5b4e0e7359334fe86a5bd94', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70434, hash: '4ea5fa7c9835f5e133bec0ace941597be7a0a98de4c424f6165fbf5c73e788de', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140611, hash: '8bfafe4c677ff8208d822282659295b7d500f474a9a8834b87c3003f4f605ee1', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '65c3022343f7d3379ffa982ce8bc5da988f5502a6269e6bd3f502eccc18f2ce5', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'e19919764b022d064ac9596385a39e4d7dfaff2b4bbe356b9c7c996d68a8d129', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '8c532b94b60abd78ebe983ee49359e1f1fbaf21ece556f39d526a5994f5e20c5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: 'd86f590f90b8beacff7fc946ab70d17fa482c103b3abcc2b7b9e90aae2ca4f88', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96857, hash: '908f4923bbc1d0577f190699c12ed930c4c9eb42cf44e68d5db711213e863d97', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89212, hash: '7df5d3087dfcb22f53d818a3d1066eaf649c540b9f2419620b4d9cba3c9c4726', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104981, hash: '1d49da159a73243e0c5e34f612fea503a41ad30714db2d96fa14a51008f0ec79', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94978, hash: '64e64508dbef46613b878407bbee4b431f2e51a43fbbb15e3cae08a96a73baef', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94899, hash: '6466e806f5d281ad71b08709786fc91dbf3975e05c05aa61e1cfb377a7995f4a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: '3a38b7b8522d0487d1feb61fb60e8512826748cabc64be4810cd2734025fc701', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: '8b5966933db2f929981415d11e17ec210237fa9f9ea2e696dde4a74698b9a0cc', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: 'a3bf1d43fa27c6365b1f456962047245783753558aba33ebab52af234abd29f6', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: '442b150bfa0c305c7d5570ae7d48183b8aa054b453b42f028b45c3d90c089690', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: '3e3456f3905d6f44f17b5b2bafb40b8ee43755c08d8bbe8ed37f1f2f68c14e8d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144584, hash: '8a1700680d874d9e152830a636d2f0c2d32077463d7f506414a4fc0e3526b971', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143912, hash: '63dfa250bcff64b272759329ba62cf8c99705995ac6c18b3eb434e4ce55b7a08', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144184, hash: '36816bb219761f41ce0b36efe5bc7e3224d60b4ffc80805104bd3a0b6c8dd84a', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146196, hash: '817fd92ffa01e5ce91c14db141f12455d56d02ef2bd7361ea15a8e3bbac60b75', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149087, hash: '6fdcfee8da159cb5b63fd3492c04def72f6d83164af1b9d4fa28e42e9d856aef', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
