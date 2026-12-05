self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let d={title:"مستر طارق داود",body:""};
  try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,dir:"rtl",lang:"ar",tag:d.tag,data:{url:"./"}}).then(()=>self.clients.matchAll({type:"window"})).then(cs=>cs.forEach(c=>c.postMessage("new"))));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus"in c)return c.focus()}return self.clients.openWindow("./")}));
});
