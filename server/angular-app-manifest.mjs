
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
      "chunk-C4e0NJqY.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DEY9L2Eg.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DEY9L2Eg.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-sxsi_mPf.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DCE-4Eig.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5QU57mB.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-MrllzFW-.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCrSxnSH.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cg20ecFf.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSMoWUFN.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DNH3HVM-.js",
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
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B1UA5vPY.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dxg-rKY6.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3J-oQYs.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dxg-rKY6.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-SRnMn65E.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-BJWByxVn.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CQzA1356.js",
      "chunk-D7BglXsr.js",
      "chunk-CXo-oRku.js",
      "chunk-DAr3BK6y.js",
      "chunk-C4UnPt7B.js"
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
    'index.csr.html': {size: 16302, hash: '681b9b348a6d8c15934113c70ec2331be04e4ebb54aef194c9effaf87fa41abf', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'd8177c117701b1f62eebebd41557fbe7ab2441cabdccdcc512618379e9f60891', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '9eee2cd36c495289154d7ad81f36f1dd3f390be5efd30ddfc08167990e8b473c', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: '5d69424e8a0413a48ce69faa33b2e409d0eac5f1b8c0e7d0f4bff77c8c24f886', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '0e5ca74babdf81c219e55993e9e0377a3637193ab78d2bcf5bfec11ce509a945', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '21d8c359886de695493068c05e026c6e4b93683762dd2aca5e39401ba3ba07c1', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: 'aa2e85d2ea98d6ba94f34f2c19549485feb76f8bc6e69537a5d57e9ec91b2a5b', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: 'eb0b3ebb3820b3d281a32e3db840d8d0a7a116043e4987363025639684418fc5', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '6eab015660909c667e03f2fa1e9b82334833187e28ee0f68ebaab5f57979c2fb', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: '3b7159acdf510e59b4f4471b36ea56da6179d85b9c2cdea070a0df5a2567b606', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'f0c207394718c6c78115fca1705e9760565398258e2f47fd5df4d4701887a96b', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '37081c67e4585ca1cfa275da5657acb629067f55874b9b0a051582c100f9469c', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: 'f3e7c418c1415eadd5641f88d061de91d5f8b087d2484ede68d7b4f013520b45', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: 'bfb6f2ec480cb9839459fd4833f16d5a15d227b97c30d40538b7c6156a90a72f', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: 'e7b7a2b2f3c352380065e8ae0a213cefb551c97d05638878800cc3523bfdeaff', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '73903ee92779d90b93c51d60d257354499366acade4fd907f5db0f86824ec5d1', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'e2e51aa25991fb194d72f75ed562ea428a72f63c45d5d1e5a20ef9b12c8e1318', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '84b412c369ab125fd957cb88adec639ac4bf83e188fee1ca058dd6de59d00221', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'bdc318885a8df8bd874e5ae02e1a305e0a38d933b3f350d55cb8e6dda64877dc', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: 'fbfd0f9141728efab63684866d6d0e8187e53e52f0955ccdfc7328eb1a315a47', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: 'ce969ddc4ccc71a2054041407e4ff4a0fcd4a4131268ef4cee07c170de2726a2', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: 'abd4460bee090c63cae753adacae593021a9f6a8fca52b5e160a4e57e052a3b7', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: '3fbf45ef9e4207a72a290ce875ee346e0d6e777e9c7fe27b4b8e855c95d314db', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: 'd0a42622a1e0516c83a48517d6888ad24876ce4a1c0772663d980a4490cb39d8', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: '9c20192b76f50bcfe144d93081b169af5350254c1bbfc15e43eadc6f9f5be4a4', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: 'b041336b612cacd6f73769394808a6828db348f0f57350ff9e756b32af6f10f7', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: '9ff3695f4a3feca24c7223a83cff2860ec387e74208d01d4b55c84baa3ef1819', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'da1ff781ab80fc2303933aeb5a769e882024c351fc514bbbbfd615f1a3a4a261', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '5575b1f7b5d031b45adc3f03e02341aaf57d89b7c0d5672d38d86bc4b7e836a9', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '5cfcaa19cdfb1153850519262a582a92333f4103301b3469ee9ccd58c754872a', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: '01632c4b44408d89635ef3a79d7d76c59fb9a44c29089c91c31478336afc73c0', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: 'e5a0a3100ebcf8b8d599f5c3951dae40aa0da3b89dd99c0c670e0778fff1869a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: '7bfded111b562a5998782135668295408e2b3e322db70c41d968837e1569c5eb', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: '7cac9daf94614e5ae77b47ef742cac2b574456c0b3ba8bf660a8040261670fa1', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '50e7ee878d9cf4158bed55c9e561ecf3d00c9920283cb080d5a8bf7b6a1f9957', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: '9c71d6872c155362b01137433e637ebb8b6eb3aa530485485ce5e87865d83172', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: '273d40e351c5b29b9c28ab499a2106a09277c1f4380114feddefcbd86cb16bb4', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100642, hash: 'cca31ff10bb82b18f8dc367c4662084838fbfcfaa10264b8840b0d19ce04fc79', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92969, hash: 'a5b96b0fa77d15c1b2d4e05f1db34c0daabc474aec811215042528afb4b16964', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108660, hash: '296307acd5e003618f3d101517fbe28c6c367e996a8a762b1306619747d7481f', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98653, hash: 'b4e42a40dbae5bf0835ca4c545fa56c074e39cb2856e5618652eb8c940e167a9', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98574, hash: '38d5a3a18ca5dc066b552734f514e52913a624df0c0a3fdb01faf6c87b9400fe', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144528, hash: '5feacfb9d3809d001b83b8bc859357b3377eaa4bd94cc967db716ac4470a15a0', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '1bdbe2213eab96e37a7148fc611b010a1df535e5bfcf45ecf62670ff56a7fc13', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: 'da2c8f14fa4951e357ec96e25c5f5eee8432aa32a4955d190c63900a9808bef2', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: '8b62c0db1a0d796948652cdb41524364ec9028ee0b2bcc4fdd7f97e1f941b1e0', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '556797d4b6a806a624017984b93e3f5a5d0d2f9c99d8b979d08ce441413e19ec', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123595, hash: 'cc5ad265c64e588b740d172e216cceb247334871339169bf3d7f34f53bd172ef', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107930, hash: 'c84c985de32b33ae3df65a68acfe5077e7fd28ce8b75a2214218afd8801a2e1a', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111992, hash: 'dd9eec9f5155edf1bcc0e801efa150f79e4e8f5b7860194946bb97806d92fa2a', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122826, hash: '136b959e94dea5c5e4de7fbd0ccd230b2bfd000f700f8e058a0d6648544d220d', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116454, hash: '5469ec8be2d0e0ce1dc52692a93cc05346cd3e00ed0e60f284a4136a81d1922c', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148264, hash: '9731d9a999b76f087c19a1458da33049df9b6579ab81a4652cac45b9c3829362', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147904, hash: '3770a70ce6d61beef0589e377dd3deb006d04f46ae6a6d9ab523771507a35256', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148169, hash: '2df776bedd94fee6aab8025e9805b8500281e13a0e51ceecb8fba696a416fc24', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150180, hash: 'aa2588c8ec204185a3fe360c364acc301239fce4817f03f77ff61f64ad7afb09', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153072, hash: 'a1fd2b72044cdbfbad16a23e4bcb13e164538141a73089f7b9463d67018bee20', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
