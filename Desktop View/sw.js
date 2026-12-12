const C="jdc-v1",A=["./","index.html","dashboard.html","new-trip.html","records.html","summary.html","fleet.html","backup.html","style.css","app.js","icon.svg","manifest.webmanifest"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
