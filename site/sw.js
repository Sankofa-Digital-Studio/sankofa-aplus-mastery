// Each published course has an atomic, versioned offline pack.
importScripts('/release.js')
const cacheName='sankofa-aplus-v'+self.release.id
self.addEventListener('message',e=>{
 if(e.data==='version')e.source.postMessage({type:'release',...self.release})
 if(e.data==='activate')e.waitUntil(self.skipWaiting())
})
const files=[
 "/controls.css",
 "/field/review.html","/field/topics.js","/field/review.js","/field/stations.js","/field/index.html","/field/cases.js","/field/practice.js",
 "/dashboard/workbench.mjs","/dashboard/bench-cases.mjs","/vendor/learning/workbench.mjs","/vendor/learning/workbench.css",
 "/dashboard/questions.mjs","/dashboard/review.mjs","/vendor/learning/adaptive.mjs","/vendor/learning/adaptive.css",
 "/dashboard/records.mjs","/vendor/learning/progress.mjs","/vendor/learning/progress.css",
 "/dashboard/index.html","/dashboard/app.mjs","/dashboard/drills.mjs","/vendor/learning/dashboard.css","/vendor/learning/dashboard.mjs",
 "/diagnosis/index.html","/diagnosis/core-two.mjs","/diagnosis/banks.mjs","/diagnosis/run.mjs","/diagnosis/cases.mjs","/vendor/learning/index.mjs","/vendor/learning/controls.css",
 "/home.css",
 "/release-notes/index.html","/policies/index.html","/shared.css",
 "/core-1/06/path.js","/core-1/06/path.css","/core-1/06/assessment.html","/core-1/06/lab.html","/core-1/06/lab-06a.html","/core-1/06/cards.html",
 "/core-1/bench.js","/core-1/bench.css","/core-1/01/skills.html","/core-1/02/skills.html","/core-1/03/skills.html","/core-1/04/skills.html","/core-1/05/skills.html",
 "/core-1/session.css","/core-1/session.js","/core-1/01/signal-trace.css","/core-1/01/signal-trace.mjs","/core-1/01/signal-trace.html",

 "/release.js","/sankofa.mjs","/sankofa.css","/workspace.mjs","/workspace.css","/mark.svg",
 "/app.mjs",
 "/board.svg",
 "/content.mjs",
 "/core-1/01/L01-Motherboard-Diagram.png",
 "/core-1/01/Lesson-1-Interactive-Lab-v1.2.html",
 "/core-1/01/Lesson-1-Mini-Assessment-v1.2.html",
 "/core-1/01/Lesson-1-Visual-Execution-Addendum-v1.2.docx",
 "/core-1/01/index.html",
 "/core-1/02/Lesson-2-Learner-Lab-v1.0.html",
 "/core-1/02/Lesson-2-Learner-Workbook-v1.0.docx",
 "/core-1/02/Lesson-2-Mini-Assessment-v1.0.html",
 "/core-1/02/index.html",
 "/core-1/03/Lesson-03-Learner-Lab-v1.0.html",
 "/core-1/03/Lesson-03-Learner-Workbook-v1.0.docx",
 "/core-1/03/Lesson-03-Mini-Assessment-v1.0.html",
 "/core-1/03/guide-0.html",
 "/core-1/03/index.html",
 "/core-1/04/Lesson-04-Learner-Lab-v1.0.html",
 "/core-1/04/Lesson-04-Learner-Workbook-v1.0.docx",
 "/core-1/04/Lesson-04-Mini-Assessment-v1.0.html",
 "/core-1/04/index.html",
 "/core-1/05/Lesson-05-Learner-Lab-v1.0.html",
 "/core-1/05/Lesson-05-Learner-Workbook-v1.0.docx",
 "/core-1/05/Lesson-05-Mini-Assessment-v1.0.html",
 "/core-1/05/guide-0.html",
 "/core-1/05/guide-1.html",
 "/core-1/05/index.html",
 "/core-1/06/index.html",
 "/core-1/06/quiz.html",
 "/core-1/coach.js",
 "/core-1/index.html",
 "/core-1/learning.css",
 "/core-1/practice/index.html",
 "/core-1/practice/lesson-05-practice.html",
 "/core-1/practice/lesson-05.html",
 "/core-1/study.css",
 "/core-1/study.js",
 "/course.mjs",
 "/icon-180.png",
 "/icon-192.png",
 "/icon-512.png",
 "/index.html",
 "/manifest.webmanifest",
 "/model.mjs",
 "/offline.js",
 "/studio.css",
 "/style.css"
];
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('sankofa-aplus-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==location.origin)return;
 const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
 if(!files.includes(file))return;
 event.respondWith(caches.open(cacheName).then(async cache=>
  (await cache.match(file))||fetch(event.request)
 ));
});
