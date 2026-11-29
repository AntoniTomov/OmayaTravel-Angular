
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
      "chunk-DttZN9Pm.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-ZP0Rhd1e.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ZP0Rhd1e.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DHV4ZaY7.js",
      "chunk-30uNQBei.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXMz9l7b.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CHmdMgXz.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DHwD6Lsn.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CzBJxDHc.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DiBh2xi3.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HDxF8BwY.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bl-E1XY3.js",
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
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-AJodHCiQ.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYQdlkQS.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb25t9-F.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYQdlkQS.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CUT7PE3M.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-CVj9drp9.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvF_sOit.js",
      "chunk-BwW_xmlD.js",
      "chunk-CErhyA90.js",
      "chunk-30uNQBei.js",
      "chunk-CE6xoOoP.js"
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
    'index.csr.html': {size: 16193, hash: 'a1ff0a77117be819779e9adfb4d33e4590173ba43880ce2d9a76a5e5751c09ce', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'e93865ed0f9c38d0e2c4d37122e9dd45e14bb668974610b06fe4faa81f0c6be8', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: 'c2390711f39d9a650a4ca6cc898be7c6cf1967a621b9363607649c56ba9a1704', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: '25ecbb0e3a6774cdbaaa93deb5e35d5ae7cc07e22416eba910f8da99bceb51e9', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: '273c84b068c27c1e9077333974f01e2f2409e1b1a00c2b0fd2172a992af168f5', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: 'cfb7e24f0ae1b0202dc60e3bf3b2d662fd75ce292c5d9800a2217c6cdbd932b4', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: '40008010b02a1e0d696577cdea149c51cc23442e7fe98ec796038aec2d9fcf4b', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '8b22a403b77bf5e9047f0ddb182c154a47561052d7e33a8ccf2be2917bcec9b9', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82233, hash: '57fdb31c42442cc6f4fe0b62877fcceaeca00acb095dbf898aa184a310bd9ed8', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: '267bcc4bfaace3c4b8739cacf9bf5a86dc610bff100b1e133a17092c8daef9ac', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: 'f30a1a509a9a312efb054ee6fc44c017d83b7938be03210464cbbccedcbabd19', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: 'c79735f9231afbf6a1baf9511f3afd6096d54552c53818e4b9f9d56747cfae1c', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: '508c7a166104602123e4f1f76e25107dd1f5c2ff6a001859f696600201528f95', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '2c1799d6a26918c47866a81f1bc450f482e5772422796c4397c139081a180a18', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: '65fa30ed3cb7a496712c3c75454422259e457c777245c0ddbc8b4fa5617f5f2b', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: '16294f4e52b309141ba01ba8dba507ce8c92054af9b122128d6b91949f359581', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83409, hash: '1c73eb1e710b2babf55b96bf3e724bd29954c5485836d183ee93a6d7f6dbc83d', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 127296, hash: 'a67c55e455775c26d7ccf4fabb86c71f158fbc49d353b6b32caabd5ce437f059', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 126639, hash: '7d744bdde4507d62a368e37fd11bffab19c41f9901e849bd724b3d4ce05cd735', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 123761, hash: 'fb783f8e3ea221f74a6cea26e2f44ec7616a3cba6320cae875989a99c41d027e', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 125314, hash: '253fcad07f4ee931d47be42541439ba5f874bcb7748af05eb638d7db69b1f241', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 120726, hash: '44fd833fe7a2d9e13a728e3f0eeabfc599f888940be965795c5e69400fae38ff', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: 'a6ff5524e2c7fd09bb2a7d5f365df68c5d0c2b15c1e2835c9a62eb88e4ca190e', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67453, hash: 'bb2b1e87546a0622f94ccb5a13d335e26c6bb0bd1539c9fac34f90ea694e1a1b', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77752, hash: '52a525ff88e383d65bf26fc1fe1de91ffc117efac1a7925a8c2e7fd4f81547d9', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76521, hash: '12e0861e71f53c62625d4c96af2eb774833b2993455b33b74ca8f7bc880cf586', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83218, hash: '5f59b6d65eeac8818276b0ce41e67f5474c4f77d24c793495fa89e49b2efa5c7', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: 'bf079f9d67090329dd822023a2d150dc32807f82cb5e559bcdf595e2da0a8f1e', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '7775f2dd4bbaf7468c83ad86d3af817ff3f68a08bc882f454dca959952a8cf9c', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '62d936c11de98db5d1690579e3005817b4bd54a1dba644e901074b4b19038444', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: 'd3e6455eb240c45f240a7f0a854b2f7608d2f64e36d8f089e82e6d3b6b48f80b', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: '576df89848fd5368bf0ade6ad41f550339b9ccae3be7f0acf389b1cdf19fe993', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87948, hash: '8e3a68a43cadc01ee9ff751fdec204c26b7d0c15bd4951a4bc6bce91b47f5432', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87725, hash: 'd5b7e90999eafbd8075a66c5768cfd62e74f521f361162c43f52d68b53c33d91', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70522, hash: '1287c45ce408122ecffd0c8eb3e5c5b9934c03181d13b092da7712ded260b2ff', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96514, hash: 'c01fef24e84e4db99beadbe1f26ae6d7b9daf1341f0dcf51188b34736a30c8ff', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70000, hash: '9df751657d0d33982a8fc2c0ea7dc7ea45f178c610388acc49ddb7ccea47c0be', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: 'fc2618ce43b4bc0e492a2c346351ea5fce8be264666e806f7b3d418a5f08b3a7', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: '6edf21d6e2fbc5d5b91808bfb2c3cdda4089bd8a5aa59b3efd96582d94ea8441', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104438, hash: '171fd71751e01435d130171e468b6f66350d81bae9430e151b5cfea8521abea0', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94477, hash: '076e2ac18a421baad2c653f9e7f2a783e339cb329e7ffa4b86fa80cb60e1bb72', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94398, hash: '3f0fe7de8933c991d90eeb23e310495a157706d1db35db27186c8fbbb9a39e59', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 120460, hash: '408bb423ff2701477b5a716a6c5dc265ed7a6cc725af51326b949a8fcb22b7b3', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95080, hash: '10251ed1666798b2f1918a8df32a0bfa68364a49cbc99992906c78084e2ad29e', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107910, hash: '292dcea2d88bb41e6747474bde614bef9612c731206558c960bef327e53a3de7', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95312, hash: '23773219410f905f0772ef69b23388eb28ca56b80e5aefcff08bccbac1794634', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94467, hash: '0d11fb5a51120780414518f62acc605a98b85ab0f20418fb0d62d53d11cf25c0', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119494, hash: '4ca72deca45336b6cc47f6ac800e6f3f1161bd9b4821ba0d8b5a5d6dae19cf68', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103829, hash: '8ec6492f6c378158eb3b059171c5b846e8d71096a8435c32f25a432deff07b97', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107891, hash: '7ff76d348a235dd8f02850002a875570c4133e69ab6585ca57153e576edb1612', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118725, hash: 'e3ff0a47efae1dd44c3c0dad66bf3d74fc3e60da6073f0eeec0065b18eecf8f0', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112353, hash: 'e992b1208beab20763fdfcf0edc1f946a2c2a69fe238f8b31c50658f59904560', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 121190, hash: '5d49bc5904c3887cd9276d9fe42606f3d2be2a83000deeac14a8a04ea9a9db4e', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 123310, hash: '400447fc77e02d54c114c2f8a5101f2e009ffcfe491ed85f5c51ab870dc68b40', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 121701, hash: 'ee4624a5e56c7c1a5706468e45398947be144150fbc637cd39bfe07797d12cd6', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 121087, hash: '8daf614667d7055a6a92aff65327e1c022aa87a034f16e75c0a6a0f5b99d418b', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 126819, hash: '2f1ec8b074d7b77afbdab12db0b823b4b94940b47e9ba482900e4d06bda5fa9c', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
