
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
    'index.html': {size: 111552, hash: '508c7a166104602123e4f1f76e25107dd1f5c2ff6a001859f696600201528f95', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '2c1799d6a26918c47866a81f1bc450f482e5772422796c4397c139081a180a18', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: '65fa30ed3cb7a496712c3c75454422259e457c777245c0ddbc8b4fa5617f5f2b', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: '16294f4e52b309141ba01ba8dba507ce8c92054af9b122128d6b91949f359581', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83409, hash: '1c73eb1e710b2babf55b96bf3e724bd29954c5485836d183ee93a6d7f6dbc83d', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '8b22a403b77bf5e9047f0ddb182c154a47561052d7e33a8ccf2be2917bcec9b9', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82233, hash: '57fdb31c42442cc6f4fe0b62877fcceaeca00acb095dbf898aa184a310bd9ed8', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: '267bcc4bfaace3c4b8739cacf9bf5a86dc610bff100b1e133a17092c8daef9ac', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: 'f30a1a509a9a312efb054ee6fc44c017d83b7938be03210464cbbccedcbabd19', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: 'c79735f9231afbf6a1baf9511f3afd6096d54552c53818e4b9f9d56747cfae1c', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: 'e582ec3b90ec073549616d3aaf27f983a8fb8820065f3e9701574d2647c7a823', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67453, hash: 'ef01f26ecd4e65d75687fe3798846fe7f163cef06d10e84edb907747e01b1aba', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77752, hash: 'fab59df023d0a9c08d4b322e00f59ddf79bffdbbaa6c94adf45d20ef214eae17', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76521, hash: '1b91c9811e264f3f609f3bb04fcdc6f76d5be174a530cdc576c0eb36d3b5e09b', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83218, hash: '921c752c7245efdb1103b15c4aa2c72743655ed2a63ae6b32fa5aaa15c3c247c', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '5752e37d70fd5699c5f40a066e0271e338b2b233db40ee94b7310aeae22778d3', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: 'd5124d2cf2f65adfad242b2d9287537f6f4fc03a7ed0e8ca6ab7cfbe8fcbe213', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '0c5e579198e04242c5b7db0593fc50dfef9e9bbc69a8f701abbb1cf446bb61f0', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115847, hash: '661a8e64d9f393bc750ecf67f2b26858ca13ac3929a5e3d0f94876288f1f7de1', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115636, hash: '6409ea78dba40c1865265eb239456fffcb8daf1aa81a72190b930728286a9483', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 127296, hash: 'a67c55e455775c26d7ccf4fabb86c71f158fbc49d353b6b32caabd5ce437f059', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 126639, hash: '7d744bdde4507d62a368e37fd11bffab19c41f9901e849bd724b3d4ce05cd735', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 123761, hash: 'fb783f8e3ea221f74a6cea26e2f44ec7616a3cba6320cae875989a99c41d027e', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 125314, hash: '253fcad07f4ee931d47be42541439ba5f874bcb7748af05eb638d7db69b1f241', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 120726, hash: '44fd833fe7a2d9e13a728e3f0eeabfc599f888940be965795c5e69400fae38ff', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: '1a7b517da64f42a119bee4e6dd3aef269630b77ba092982c16be60b3044258a8', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: '2971a7a422e30228c972e88c81d7ea6625f71587be449ba8da04e9bb2753bb9a', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: '5c9315baf39fd5efcc85016f4a614bd49c9e3d3c44bdecf2ff327180e31d3c90', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: 'de7018025ac5bcb528f834b5e311753d5d508bf1abdf2d259215c77bad261ce9', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: '44d48e8fe44ac69d9f47a85200f28a1ce2b2dbacb60eabc48d33adfcf6ddd0a1', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 120499, hash: '6a7a1eb2b1a7c3c24bb1c00548ba5acb671de3800192c1b44e1993400a2d397d', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95005, hash: '2e3e7962e08f3a5df9f06cc9965cd443130417e015c66ee51a742243f6114c2a', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107714, hash: '44b892fba1a0de52e79f7cddbd443b1ead92b7d7c3a706c22f0cfc8268a752a2', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95218, hash: '617e353115f1e67810c3f3df9a614bae482c13df1b6b487514d93ebed522fab6', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94392, hash: 'ad094fb0ae9b376194ccaf891b75a653bb0737b521a75263bf701670c5992bf5', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88109, hash: '688e592144783b78573c6969e8e6ac5c49c023caad6d40f83662a3ec7e11a035', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82512, hash: 'ef5f9f5234e8687e8112bf595cee029b4f621cf92209c4b887ac33186ae86b64', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104459, hash: 'd3f5fbcda2bc52ba94d98f541d4295a02e20d1f52e612041fafd1b349feaa67a', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94490, hash: 'fed4e971105df7a5bbacccbd48308786b9e96a87edacbba7d430488146629a8c', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94411, hash: '08993f1174f53318b14f11ea84648168cfb139b136f337ee5b50f9e478ecdb21', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119200, hash: '53e91f044da71cc4e04fc75fe44f8c0f7938a38123de3f1f657cd166ba699b15', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103679, hash: 'a688016c4c24822be5ea54ec203b90f5e22aaf47b26121b3948574aa3eba88d7', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107689, hash: 'ea958ea6cdbdee067495ffadd2b778adaab4826ec890a84598e3e900febd90d0', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118447, hash: 'eef06776f134addc9ca2c7e748277deed1fdeda7c7425ba1b908868d6fe559db', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112166, hash: '1a008b667bf303e0215b85fce4397c0bd9d956edf56404e7e992483d401e2b8d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 121216, hash: 'd572a756f82f45bf4c4b94f70ef5a544473516b781d06045425c6adf7a0c8df1', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 123333, hash: '3f743dfc99818f6260f7eefe81f11721c0e04e01b993ad28217f926f3fdc9d65', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 121724, hash: '0ba8deceee1c00bbc689d327b4e9d0a1bb38f52b3345c56fae93773359cf9a2e', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 121115, hash: '4c5a0b433457650e547981caa5f7d3486c22c3272a63587f12036b0b9dc281c0', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 126842, hash: 'd6dc10b58d789c7618678b10f144454a1b71f2197a003d8baf225d59dc4b9add', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
