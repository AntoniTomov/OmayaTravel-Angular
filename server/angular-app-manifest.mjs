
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
      "chunk-BVOjGu87.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DDS79rdl.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DDS79rdl.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BoJ7V6B0.js",
      "chunk-yvbFnOkS.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJgxCpb2.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BxTcqmAa.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqPomx9h.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CnpIquPA.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DrfA8_Bc.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7u6z_uJ.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6lzKSyU.js",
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
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-5UyXq5mM.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bhhdtef3.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMV0_OhU.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bhhdtef3.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D4HEkkfu.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-t4HRPJbG.js",
      "chunk-D3clu4Ay.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cf-IXIJ0.js",
      "chunk-CgQDZ54i.js",
      "chunk-DwxGRw4X.js",
      "chunk-yvbFnOkS.js",
      "chunk-t4HRPJbG.js"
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
    'index.csr.html': {size: 16302, hash: '23145a9b466f1ea5679214912cbc363a0938c48bfb359e30a31524f1dc8477bf', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '3ef39f7e82b1080744d97a89ee793e87c8c00e9357b2d51be87c341e1e0be92a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: 'e6c04f5fc611aaaa496c098a47281f79379f8e136205e8305442bed5bc191e39', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: '343eb518e001f3c33f33baa6ce4ac127de1d18682a972b4a3232690acd169abe', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: '72ea46d35b7b708bf78dc2a4aeb8ca5dc0a0899d169aa51404f415624dd3e117', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: '0fd8cfcca8e9d393d341761c77e2097703752e08d4c6291ba5ece02ebcfdcf6d', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '2aaa7094b781ab4c1b891f43b2217f14654040380850e5e57f6746e783d28521', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: 'bae7255c20e44791e16be406f77b60d3722a0235db97dbae1233577f372d69c5', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: '4f84e2c967b80d3fb70acd3c1c9d78fc3d00c057b375698fbe9b1f3459229253', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: 'da30dba404e90caca0fd029de939054c0fc1d86bb9490bfd8575eb313678339d', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '29de7f6381db981d7fff0aac6db8cbff713603b99a7322c507b975a200ea2ff0', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '8955957ed1d5220d4a8f2c861a955cce54675e4ee455e96371392fd5957ca539', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: 'c15d7af2f3f43990b0d1fe7f9ae769c37ba5f0fc7470f126ba5a02cb37e6cf9d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '1e1dd29dff7cd09fd4c949de2d23541fab4062032257a490cbf15cebcad63fb7', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '416e6e24a75c24ab4713204ecb8369bb341eee9f87c607bb179273bb8233bf83', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '860f7502ee63f380fb2c2131cb3746d67c8425e35634a3ffbbd69b0db504c7b7', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '15354bb1e4305450819a897b43dd5439bb74dd3d709a8baab116bad443d7e925', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 140366, hash: 'cc1c3b1affc4871dc95b39febce78ec99d1ce7129ee1f9d82bb447d4107f0fee', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 139730, hash: '48ec8eadb5e9fce173dc6b91864cca47d31e328e13198614de8236fe95cc6375', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 137309, hash: 'c50d2520bbbc0b76b14827068efa6f972855644ba2570f5e1db1f1288820a748', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 137975, hash: '5da6b0a5b9029493f08c96054d5917cec27a20a1179356fa015ae89aa3e01543', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 133545, hash: '93e890868c83ecb4bab8d31a0b27795a6577ab16eca23d1899dbbfbb4a20daa5', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: 'afd926ce2ae090cfb7035682e8d0d910e64c0f08211022552316f9214100fd4d', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '95b25fddfec05a1d99c7d5051ac2e45caf2f111e6da3312a78d7bc590ec3c455', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'b1f9f4e0d758bd1a199638d8e4998bb2f85201d84d608d492113f1a94880488a', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: 'e6c8fd10f8e2b5c1a4b9f28224867f88e14663e794815d936818c63fdb702979', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '74c87837493f9d19d1443dbecace09f3c112f744cf5857abca31c8730bd0647f', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '2a187f3651c5202aa695f5ba6f035bbbe4eada590997d294e9335625c32452f5', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '45ddd1f9060b2def649827fbe634dba0dd436c712d785642d8aeb43215fff058', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '7a70369042721d22e8c11329e02f303c1bf266a2194d3ac30e14a0f21ae8f4a5', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '4155288a2b9eb57ee3f20e1cf9c2113e91cbc70e5b44fdfc1d57e6b2a414bbe6', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: 'de89796f06e73006a96626f9ab983c6295573b1dfef98245c4cc163175e9c3b2', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88058, hash: '54d3472ad296f473888eecde8378f66cd34ca9d9009fc97dcf764ddd089978fb', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87835, hash: 'b224933f812f8af708cb82205e38645ebf7cb1f677aa8076ac0a1ecebb95849f', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: 'df3898d09598298a1e502093943b9f1d0b0fff3b15b808c3071e53eabee5eb1d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96624, hash: '167679a3e56d92b334a50dadf98313d74cbb582a8c838bf08f83670b0695d675', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: '0725d17c28fa106b298088c4e1a160d4cf2211d3f709b951ef4a937ccc93dd6e', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: '178a15e056123be82bb3d25d64c634183f1b190f35bf84446882a2e3b4959c8a', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: '9873e65a31f4ad2d606f6b8da5954840247fba6f0bfda8d7aec70ebb2c406467', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: '22e1bb75f3fd5c463c764d5ddee8bdffcee9da48bca30026541cbdd77a2ccd87', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: '0f9ebccacbf330bb9d384d77a400266672eb6e8ed5fcdc67db3b1b8f3fd05bb2', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: 'd823d5588c9b18172daaebf84369ed50e2817c714594d205f1571d718f4fee6d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: '9de86c4db5014dfc304733b3695ce5f88e91cce60d5902bd88628ad1d86ed91e', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: '538a4f7df6edd28bc32bf794fe9edf80bbb8b00c0517fa2a5a22e8b0a7fbe40d', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104567, hash: 'f003a7451d3b82cbf4c5e425dbeaed754174b4d9ad3f71a7074599eb461d8fa2', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94599, hash: '73499e038fc89d1151dbbed15b1d0827c4be432031614aa41d0a4dcb92c8858c', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94520, hash: '6908d881991b6b020114c4b6286dfd4526260d5e437df478a46274b0936e1446', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 133587, hash: '41f0c6a117136229e1f6024c923e2fc4dd6829091f148b700d889d5987996d68', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: '9bfceab07072146d155722f8f8715e046f722aa327e8e3378ba27bc21305cf30', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: '145968e55a2e55987165f26a1d05f15cb62f2b697bdb90454cf9b89b32314676', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: '59e1be464d38540e72c1e9da08ea8c4fb790b0482b896d73bd1d1ba2754042d5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: '19befbfa059de1ae414617b0ad2970928190201c2152e707bc90ba0b5b1bccfc', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134857, hash: '5349f47bb3a98f5dcde46b98b3b4edf96df6351b52a7c6d0decb32d1321b18bb', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136764, hash: 'f6529db1dbb8ec97105090a945e380c5a2d88e35736a2d7df22c851cdcdac617', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 134332, hash: '4b1bb523add35a1c737cea7f2ba0afc0c41794677e4ee5136b99ab017de1b656', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 134949, hash: '0fde03e9b323bcd5ba123553c6e5879ce578540aa4cd83c993e33406f5d876d1', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139849, hash: '5a5d1db9d1a236270e24dfb1b3778aa986c1f848c8edc05133010cd32263a2dd', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
