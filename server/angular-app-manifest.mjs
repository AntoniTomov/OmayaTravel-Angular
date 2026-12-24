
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
      "chunk-DERIrDaS.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DQ5OyD2_.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DQ5OyD2_.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BKSbOcMb.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XLoyEXHW.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DRrSbJAX.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bt8ixn3X.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CgjRdu1c.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-_Jm7ACPY.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CbK4DocP.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BhMHpOil.js",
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
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6GhTrHP.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BAR5OoDu.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmZcCvyd.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BAR5OoDu.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CNf7thGH.js",
      "chunk-DTMk1Mct.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSRCJshw.js",
      "chunk-DKFlB4_n.js",
      "chunk-DYwEwzgP.js",
      "chunk-DvdpzW81.js",
      "chunk-DP9arjzb.js"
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
    'index.csr.html': {size: 16302, hash: 'c995e0d53cd2bd539185b0c6b7fd9b5fce3ed287fbfbe60cae13fce452baaf33', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '50d9aad72378b33a558f496d1590616be5cf40761effa24d9a11b78e147e1af6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '093c3a5484207959f8f43ba7be53899f2c866f79ea38ab21fc1d06bbc2041a5b', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: '037a523b558372f668039193096733ac8b77a3210cb9d8f84cb008a0080eb5ba', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: 'f636663c592387bf06bd38113bce1d87e7a36cf6b91c0525ecb571eeb24745a2', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: 'eb4011b4563669a2430c8fd27fcdc965290d68f13ce24e59485ce2c8d528ab51', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: 'fff8551d50b45b988168d3a7b2935231b015a621052c2ce434a92a413ff4d31a', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: '07b74686a4daa438c0cc15db464916c707d915718174c1554670032303ae18ac', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: '6690397cebd72649ec9947235919296045ef075c58c980ba483b1836347e414e', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '45ecdcfb728b172b598996fec6ac8d3263e49e870ba1474367ec3cc05e079713', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'e40e4d6507f444a158082dfebb8b173281e88a9cd8a3188b468aac666ce3fa06', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: '49ef3977a7098c6a467b5d0bc481064f63b9c606408ac9777a2676674b7a2304', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '4fadee3072585b7f7894a33fd956c2e3eda547bdff5516b173038578665c5828', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '89027a8d484a49ea0578d913c72ffaa76e7ef00092db5e2f83a2ca29900f9770', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'e97464544d60e6160d2264795152a753ad7701bc4fd135cae67dca26fa6e6051', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'e4b888fe38b82e4fe4bc2e595ac6c62fa9d485cfbae4b01d93ba16bcf85d2120', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '746ce02b85f0e693e2cbe35afd88eac61f94f8eb3f359db583fbce548418e423', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: 'fcb946520c6183405c50ee982292684376d7ea000998e71fbc350b2d8528fada', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: 'a2a6ba07ed23ea4525227f3c107e340ef225130473f3b77f5c68cb22a0835570', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: '6b541c5e671197dc5913b00c079d2d4d321848fb87c2836c2f9a31c7ad5fe99a', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: 'd820fbf638d3405226b33e83326eb9fe9ad3f711348d2e8c1056f57552edca7d', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: 'ed782a7e709a6b834b1cf56e2380a29a947026bd7b879b508f1d4cea516018c6', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: 'eb73fbef2440b5275443fe68d1bf98b1857407fcc703d46234ce23d3614fd31e', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '7e8f7c4be3b45767b7ce5cd9c69da9a39522219d591fe9c7c00a5440b42a25b4', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '1712ab602ee3ed0da79a7fa9995a1a142efc3370cf6f38837e73f451feb916d4', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '907f62cdc980c8f6c88b8522ae8c7954355ccbd3f87b0a390f76e920f41acd7e', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '4d887413536a9483d1b461b8cc0f57702385c8ac6d3b1c182ce74415f39a3aa0', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'bb9d56b824d562a896275840bb34990f4903d5f819e5181c606683bb0a402c96', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: 'e2b4cd260f7d3afe02e8d00ae40f6f06c5d05aafa9623abff860f42fc70c5d91', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '638ae7f8f2c35b4b23a9093f893924958597ba6c03e2ab8a50016445e441d688', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119961, hash: 'f91a862499e0afcf61a9b8683937b8bba903572d765da61a298922179c07f7be', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119759, hash: '520f5027b7ada6c7ff1fbc5a82dd739c328a13d93d5622d1c06c3c2769ce79e5', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: 'b7be58f7ec154513943f97f1929d06a3868fdd614eb08bdd47a33c06f6cf9db0', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: 'a988f1bc4213f0e250353d1f3f41947675f1bfe35bbb029e89d0e35a6b139913', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: 'd5859a4068fc699774dd6edadce7c510e6e409dc97f25398b638b03b6e5db169', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: 'cae91f6367da45b20f39ba9384c7e1dc47101770de477ab23ef9a3abadb3be7c', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: 'd0a82f03c5d7cd76fe7e6b838fdecb8eb521b8746c85893342f1578b79076cbf', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100690, hash: '589a0bbce5e2729d5348c26644cdc522f2b3bdd4d9a2d2b82d26f9d786e3c871', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 93010, hash: 'f3b2ffb4dc8d9aef68c87765a1d738bb5efff538bbb2fa58979f4445a73f71a3', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: '2473dac6df698993412df6e13061869116d10364cc640a07a0cad90a4420b744', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: '68f61a55e791f15b0e916cd3c2b7d7cfd6c99e4f30ce74363da2f89f1e30562d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: 'c8e3861cb5ba6f60bb517e1e389ab85b07c640bc716924684fb350533d3dedcf', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144549, hash: 'baaf9ed5cb02aa15f73f1142c45518185ccea846b459b45359ee38865d16381e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: 'f9c7ddada80d07f1b88ff3925e4956387933bec79974136768d68efa0a00f299', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '49e5a6d67840b6ef0db7a3fd6a3173a06c2efcb0c4af36bf5e70a1dabe690bdc', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'bafd2893397e6aca15e82339915efb199906c7eb297a8a9fe6dc9164afd41b0d', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'e60b8f090efb7944c369b51887f6bf27e537d4d31ae17f47088deb21a8e0c03f', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: '65cc3ac0efc6e4a0de9e9c3a06ab4ab9fdfe83b596435bf4e96ab9b03c0646de', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: '7ed0f49a14ffb5713fc775eedb690a244ca44576ad77bea385727d8afa58df56', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: 'fe9aa662f493eba3c9c57ade73c58ee59472b9c7965074107e64f529f3344e45', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: 'aba586990375047d7327283be3bdb5d852bfd973de8f9b65dd058523e6134257', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: '486069f6ae07b0b0aaa4b495e1a5f847bac1b2e9cc1d72d7677ee9f96ea5412a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148280, hash: '4a9123ce49ef7240a10c23b190fca9ad31bb02f823eb67874d11201985d96812', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147913, hash: 'ca90fc9acaa9cf3a28fd7710e97755b6aabd4c07626c1bf0fc7d27bae7639d05', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148185, hash: 'c80f9344b0e5a4f78e425f3ec097909bc9cbae8a7d6dce3220decd613f5b143a', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150197, hash: '1417b7a92c1811e3b60944acc0caa5601d9288605ce56ed2181b78435ab9b953', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153088, hash: '6745428fa11061374f988de88f9234a508ff9a8f7a29839ba07cf142511f7122', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
