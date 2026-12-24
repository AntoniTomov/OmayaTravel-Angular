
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
    'destinations/index.html': {size: 89177, hash: '4fadee3072585b7f7894a33fd956c2e3eda547bdff5516b173038578665c5828', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '89027a8d484a49ea0578d913c72ffaa76e7ef00092db5e2f83a2ca29900f9770', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'e97464544d60e6160d2264795152a753ad7701bc4fd135cae67dca26fa6e6051', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'e4b888fe38b82e4fe4bc2e595ac6c62fa9d485cfbae4b01d93ba16bcf85d2120', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '746ce02b85f0e693e2cbe35afd88eac61f94f8eb3f359db583fbce548418e423', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: '07b74686a4daa438c0cc15db464916c707d915718174c1554670032303ae18ac', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: '6690397cebd72649ec9947235919296045ef075c58c980ba483b1836347e414e', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '45ecdcfb728b172b598996fec6ac8d3263e49e870ba1474367ec3cc05e079713', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'e40e4d6507f444a158082dfebb8b173281e88a9cd8a3188b468aac666ce3fa06', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: '49ef3977a7098c6a467b5d0bc481064f63b9c606408ac9777a2676674b7a2304', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: 'fcb946520c6183405c50ee982292684376d7ea000998e71fbc350b2d8528fada', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: 'a2a6ba07ed23ea4525227f3c107e340ef225130473f3b77f5c68cb22a0835570', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: '6b541c5e671197dc5913b00c079d2d4d321848fb87c2836c2f9a31c7ad5fe99a', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: 'd820fbf638d3405226b33e83326eb9fe9ad3f711348d2e8c1056f57552edca7d', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: 'ed782a7e709a6b834b1cf56e2380a29a947026bd7b879b508f1d4cea516018c6', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '29fe65ebbd2bd4753d4a33c150437b39fa1076d09e9e491aac6f02f3bbacd15a', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: 'c07202415bfa114322679441e695d7feb921605f94943d2424af050ebeae3d83', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '826423e2c57802a11a1a9e3babd61a34b8a87a3cd8edc43c5fb74d7eccac2282', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: '2de19a7de718b91adbdce3e238b0ad328e9699af9620b52a2b87bf3f1858b8e4', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '746d8584481ef0e910d2da2ef82964c0997b976dc2dabee3e07c0f84d40077c9', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '13409c97aae558b38703d76eabb4671ef6012b2264612219e9d218f30254affd', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '32781e81834d68701b989cbc005a65a5af7ac64ea32f540cf0a8229222132c18', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '6ff6f34f4847ff425e5990594fde74e4e055747222fe56e881108494219693db', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: 'a8cbd72cd12a2bb4714af00d11c3e95cf85767db4f0c53abae5716b2e0c6096c', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: '2712378d937c15fae6b5fe6635af414293cb12922fc4b83f369ef4597af46ad3', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: 'b7be58f7ec154513943f97f1929d06a3868fdd614eb08bdd47a33c06f6cf9db0', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: 'a988f1bc4213f0e250353d1f3f41947675f1bfe35bbb029e89d0e35a6b139913', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: 'd5859a4068fc699774dd6edadce7c510e6e409dc97f25398b638b03b6e5db169', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: 'cae91f6367da45b20f39ba9384c7e1dc47101770de477ab23ef9a3abadb3be7c', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: 'd0a82f03c5d7cd76fe7e6b838fdecb8eb521b8746c85893342f1578b79076cbf', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100642, hash: '648daaa8b99096730e16e3d0bf572ded6c5a2c25cdd0b59f68e19ca2956b6938', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92969, hash: 'fe8d1df98b3367faa4dd031be2e7258de58ac4cc175bf988cddedf8389fd7a3b', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108660, hash: '63b57951e84efdb09308e0d28a5169ce506e037aaac5480dc6ea5e6f4bd44427', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98653, hash: 'a4d93394dfcd1ffe5b969a949106e3986dce04eeb0f960d9f1c391918b8930b0', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98574, hash: '0c630c5dc6997c62eaa1e6008e754b810659c3051cddcf1f9091e9bc6ada3ea9', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144576, hash: 'f11cc6b9767bad272bce52ed18d3348ffe704e15c6a6c228e2420b73b0541e36', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: 'e9d3a6c0053f8224dbabbeb6c315702bd64cebf43b6a441d802474e56c6e3587', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '4318507eff5b10fd732a90c8a09427370385402ffbaced2d4b910f491d8c2ca2', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'f3436627ae3a44fd0e5b6e5b467d825b157fb99da42575284983de3f45136554', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '867e6c6fdaec8f433f5ba580aa318f85151d9836ad28b4dbb57172ee6d62735d', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123599, hash: '65cc3ac0efc6e4a0de9e9c3a06ab4ab9fdfe83b596435bf4e96ab9b03c0646de', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107934, hash: '7ed0f49a14ffb5713fc775eedb690a244ca44576ad77bea385727d8afa58df56', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111996, hash: 'fe9aa662f493eba3c9c57ade73c58ee59472b9c7965074107e64f529f3344e45', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122830, hash: 'aba586990375047d7327283be3bdb5d852bfd973de8f9b65dd058523e6134257', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116458, hash: '486069f6ae07b0b0aaa4b495e1a5f847bac1b2e9cc1d72d7677ee9f96ea5412a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148264, hash: '6396af92072fd6e2ff3b8b6f54a741e7549ce60decc9bc1883878b671b3b35c4', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147904, hash: 'f0c987c3002f91b96c5967fdcca7d99694b28ac3c51ed9ae891ec6d8e7ad8673', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148169, hash: '0ee7ecc44de59c6a5c474549685b625f596b06eb9dc663850f00ac5ab64cf013', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150180, hash: '5cd8b918e8cc097db2c5cfaa2414fa51a4f02c16604d908419b630410a5098f1', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 153072, hash: 'd114ab546b12a28fe6f4951b5460b1dcc3e6a330c00c9d1dc3cfd189af36be42', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
