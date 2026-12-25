(()=>{function Kc(r){let e=r.closest(".visual,.art"),t=e.querySelector(".tools,.controls,#tools"),n=document.createElement("button");n.type="button",n.className="enlarge";let i=[document.querySelector("header"),...e.parentElement.children].filter(x=>x&&x!==e),s=new Set,o=document.createElement("div");o.className="zoom-tools",o.innerHTML='<strong></strong><div role="group" aria-label="\u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043D\u044B"></div>';let a=[1,1.3,1.65],l,c,h=1;function u(){l&&(l.zoom=h,l.updateProjectionMatrix(),c?.())}function p(x){h=x,o.querySelectorAll("button").forEach((f,m)=>f.setAttribute("aria-pressed",String(a[m]===h))),u()}for(let x of a){let f=document.createElement("button");f.type="button",f.textContent=x.toLocaleString("ru-RU")+"\xD7",f.addEventListener("click",()=>p(x)),o.lastElementChild.append(f)}e.prepend(o),e.querySelector("#home,#reset-view")?.addEventListener("click",()=>p(1));function d(x){let f=x?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443":"\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443";n.setAttribute("aria-label",f),n.title=f,n.setAttribute("aria-expanded",String(x));let m=x?"M9 3v6H3M15 3v6h6M3 15h6v6M15 21v-6h6":"M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6";n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+m+'"/></svg>'}function g(){let x=e.classList.toggle("wide-scene");if(x){o.firstElementChild.textContent=document.querySelector("nav [aria-pressed=true]").textContent.trim(),p(1);for(let f of i)f.inert||(s.add(f),f.inert=!0)}else{for(let f of s)f.inert=!1;s.clear(),p(1)}d(x),n.focus({preventScroll:x})}return n.addEventListener("click",g),document.addEventListener("keydown",x=>{x.key==="Escape"&&e.classList.contains("wide-scene")&&!document.querySelector("dialog[open]")&&g()}),d(!1),t.append(n),(x,f)=>{l=x,c=f,l.zoom!==h&&u()}}var jc=[{slug:"sanni",id:"dca50498",name:"\u0421\u0430\u043D\u043D\u0438",who:"\u0421\u0430\u043D\u043D\u0438",model:4300,intro:"\u0414\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043B\u044E\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",story:"\u0421\u0430\u043D\u043D\u0438 \u043F\u0440\u0438\u0432\u0435\u0437\u043B\u0438 \u0438\u0437 \u0411\u0430\u0448\u043A\u0438\u0440\u0438\u0438. \u0421\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u043E\u0431\u0430\u043A \u0435\u0451 \u043B\u0435\u0433\u043A\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E \u0433\u043E\u043B\u0443\u0431\u044B\u043C \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u0448\u0430\u043F\u043E\u0447\u043A\u0435. \u041E\u043D\u0430 \u043B\u044E\u0431\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u043B\u044E\u0434\u0435\u0439.",post:4299,date:"17 \u043D\u043E\u044F\u0431\u0440\u044F 2026",focus:"50% 31%",wish:{label:"\u041A\u043E\u0440\u043C \u043D\u0430 \u043C\u0435\u0441\u044F\u0446",rub:2500,closed:!0}},{slug:"alfa",id:"dec8fc2a",name:"\u0410\u043B\u044C\u0444\u0430",who:"\u0410\u043B\u044C\u0444\u044B",model:2916,intro:"\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432 \u043A \u0438\u0433\u0440\u0435",story:"\u0410\u043B\u044C\u0444\u0430 \u043B\u044E\u0431\u0438\u0442 \u0431\u0435\u0433\u0430\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C. \u041D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0432\u043E\u0434\u043E\u043A. \u0421 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0441\u043E\u0431\u0430\u043A\u0430\u043C\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0441\u044F \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.",post:4360,date:"7 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"50% 46%",wish:{label:"\u0411\u0430\u043D\u043A\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:259,closed:!1}},{slug:"justin",id:"dad77ae7",name:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",who:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430",model:4271,intro:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C",story:"\u0423 \u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430 \u043E\u0434\u043D\u043E \u0443\u0445\u043E \u0437\u0430\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E, \u0430 \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0432\u044C\u0451\u0442\u0441\u044F. \u041E\u043D \u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u043C \u0443\u0447\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u043C\u0443 \u0438 \u0443\u0436\u0435 \u0443\u043C\u0435\u0435\u0442 \u043A\u0440\u0443\u0436\u0438\u0442\u044C\u0441\u044F \u0432 \u0442\u0430\u043D\u0446\u0435.",post:4378,date:"15 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"38% 38%",wish:{label:"\u0414\u0432\u0435 \u043C\u0438\u0441\u043A\u0438 \u0438\u0437 \u043D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0435\u0439 \u0441\u0442\u0430\u043B\u0438",details:"\u041E\u0431\u044A\u0451\u043C \u043A\u0430\u0436\u0434\u043E\u0439 \u043C\u0438\u0441\u043A\u0438 \u043E\u0442 2 \u043B.",rub:1e3,closed:!1}},{slug:"tolik",id:"df4b4347",name:"\u0422\u043E\u043B\u0438\u043A",who:"\u0422\u043E\u043B\u0438\u043A\u0430",model:4175,intro:"\u0412 \u043F\u0440\u0438\u044E\u0442\u0435 \u0435\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u043C\u0438\u043A\u0440\u043E-\u043B\u0430\u0431\u0440\u0430\u0434\u043E\u0440\u043E\u043C",story:"\u0422\u043E\u043B\u0438\u043A\u0430 \u043D\u0430\u0448\u043B\u0438 \u043D\u0430 \u0434\u0430\u0447\u0430\u0445. \u0423 \u043D\u0435\u0433\u043E \u0433\u043B\u0430\u0434\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438. \u0412\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u044B \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u043E\u043D \u0440\u0430\u0434\u0443\u0435\u0442\u0441\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0435 \u0441 \u043B\u044E\u0434\u044C\u043C\u0438.",post:4211,date:"20 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026",focus:"49% 49%",wish:{label:"\u0428\u043B\u0435\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 M",rub:3600,closed:!0}},{slug:"freesia",id:"dcc97d5b",name:"\u0424\u0440\u0435\u0437\u0438\u044F",who:"\u0424\u0440\u0435\u0437\u0438\u0438",model:3474,intro:"\u0421\u0430\u043C\u0430 \u043D\u0430\u0448\u043B\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u043F\u0440\u0438\u044E\u0442\u0443",story:"\u041E\u0434\u043D\u0430\u0436\u0434\u044B \u0437\u0438\u043C\u043E\u0439 \u0424\u0440\u0435\u0437\u0438\u044F \u0441\u0430\u043C\u0430 \u043F\u0440\u0438\u0448\u043B\u0430 \u043A \u0432\u043E\u0440\u043E\u0442\u0430\u043C \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430. \u041F\u043E \u0441\u043B\u043E\u0432\u0430\u043C \u0432\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u043E\u0432, \u0441\u0442\u043E\u0438\u0442 \u0441 \u043D\u0435\u0439 \u0437\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C, \u0438 \u043E\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0432\u0438\u043B\u044F\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u043E\u043C \u0438 \u043B\u0430\u0441\u0442\u0438\u0442\u044C\u0441\u044F.",post:3474,date:"6 \u043C\u0430\u0440\u0442\u0430 2026",focus:"40% 30%",wish:{label:"\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0438\u0437 \u0433\u043E\u0432\u044F\u0436\u044C\u0435\u0433\u043E \u043B\u0451\u0433\u043A\u043E\u0433\u043E",rub:400,closed:!1}},{slug:"gelya",id:"dfac97cb",name:"\u0413\u0435\u043B\u044F",who:"\u0413\u0435\u043B\u0438",model:3478,intro:"\u041F\u043E\u0447\u0435\u0448\u0438\u0442\u0435 \u0437\u0430 \u0443\u0448\u043A\u043E\u043C. \u0418 \u0437\u0430 \u0432\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0436\u0435!",story:"\u0413\u0435\u043B\u044F \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0451 \u0433\u043B\u0430\u0434\u044F\u0442 \u0438 \u0447\u0435\u0448\u0443\u0442. \u041D\u0430 \u0437\u0438\u043C\u043D\u0435\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D\u0430 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0432\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u043E\u0433\u0440\u0430\u0434\u044B.",post:3478,date:"10 \u043C\u0430\u0440\u0442\u0430 2026",focus:"35% 36%",wish:{label:"\u0414\u0432\u0435 \u0431\u0430\u043D\u043A\u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:1040,closed:!1}}];var al={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function Qc(r,e,t){if(!al[e]?.includes(t)||!/^[a-z]+$/.test(r))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+r+"/?from="+e+"-"+t}var Ys={food:{road:["sanni","tolik"],kitchen:["justin"],mill:["freesia"]},kennels:{yard:["alfa"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};function eh(r,e){let t=Kc(r),n=document.createElement("div");n.className="residents",r.parentNode.append(n);let i=document.createElement("dialog");i.className="resident-card",i.setAttribute("aria-labelledby","dog-name"),i.innerHTML='<img alt=""><button type="button" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\xD7</button><section><h2 id="dog-name"></h2><p></p><small></small><a class="to-tail">\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A <span aria-hidden="true">\u2192</span></a></section>',document.body.append(i),i.querySelector("button").onclick=()=>i.close(),i.onclick=d=>{d.target===i&&i.close()};let s;if(e==="kennels"||e==="care"){let d=function(){let g=location.hash.slice(1);if(!al[e].includes(g))return;let x=e==="kennels"?"view":"scene";document.querySelector("nav button[data-"+x+'="'+g+'"]')?.click()};queueMicrotask(d),window.addEventListener("hashchange",d)}function o(d){let g=i.querySelector("img");g.alt=d.name,g.style.objectPosition=d.focus,g.src="./dogs/"+d.slug+".webp",i.querySelector("h2").textContent=d.name,i.querySelector("p").textContent=d.story,i.querySelector("small").textContent="\u0418\u0437 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430 \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430 \xB7 "+d.date+(e==="care"?". \u042D\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u0440 \u0441\u0431\u043E\u0440\u0430. \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u0439 \u043E \u043B\u0435\u0447\u0435\u043D\u0438\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442.":"");let x=i.querySelector(".to-tail");x.href=Qc(d.slug,e,s),x.setAttribute("aria-label","\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A \xB7 "+d.name),i.showModal()}let a=[],l=0,c=0,h=()=>{l=n.clientWidth,c=n.clientHeight};new ResizeObserver(h).observe(n);function u(d){s=d,n.replaceChildren(),h(),a=Ys[e][d].map(g=>{let x=jc.find(m=>m.slug===g),f=document.createElement("button");return f.type="button",f.className="resident",f.textContent=x.name,f.dataset.dog=x.id,f.setAttribute("aria-haspopup","dialog"),f.setAttribute("aria-label",x.name+" \u2014 \u0444\u043E\u0442\u043E \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F"),f.onclick=()=>o(x),n.append(f),{slug:g,b:f}})}function p(d,g,x){t(g,x);for(let f of a){if(f.pet=null,d.traverse(m=>{m.userData.resident===f.slug&&(f.pet=m)}),!f.pet)throw Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C "+f.slug);f.pos=f.pet.position.clone()}return n.classList.add("projected"),()=>{let f;for(let{pet:m,b:w,pos:b}of a){b.set(0,0,.24).applyMatrix4(m.matrixWorld).project(g);let _=Math.round(Math.max(42,Math.min(l-42,(1+b.x)*l/2))),S=Math.round(Math.max(25,Math.min(c-23,(1-b.y)*c/2+21)));f&&Math.abs(_-f.x)<89&&Math.abs(S-f.y)<36&&(S=f.y<c-63?f.y+37:f.y-37),w.style.transform="translate3d("+_+"px,"+S+"px,0) translate(-50%,-50%)",f={x:_,y:S}}}}return{select:u,bind:p}}function th(r,e){let t=document.querySelector("#range");return t.max=r,t.oninput=()=>e(t.valueAsNumber),n=>{t.value=n,t.setAttribute("aria-valuetext",n.toLocaleString("ru-RU")+" \u20BD \u0438\u0437 "+r.toLocaleString("ru-RU")+" \u20BD")}}function nh(r,e){if(!/^\d+$/.test(r.trim()))return 0;let t=Number(r);return t>0&&t<=25e3-e?t:0}function ih(r){return Math.floor(100*r/25e3)}function Or(r,e){return Math.max(0,Math.min(1,(r*24-e*25e3)/25e3))}var ll,rh=0;async function jf(r,e){let{width:t,height:n}=r,i=document.createElement("canvas");i.width=t,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0}),[o,a,l]=await Promise.all(["","-index","-full"].map(async u=>{let p=new Image;return p.src="./"+e+u+".png",await p.decode(),s.clearRect(0,0,t,n),s.drawImage(p,0,0),s.getImageData(0,0,t,n)})),c=Array.from({length:24},()=>[]);for(let u=0;u<a.data.length;u+=4)a.data[u]&&c[a.data[u]-1].push(u);let h=s.createImageData(t,n);return h.data.set(o.data),u=>{c.forEach((p,d)=>{let g=Or(u,d);for(let x of p)for(let f=x;f<x+3;f++)h.data[f]=o.data[f]*(1-g)+l.data[f]*g}),r.getContext("2d").putImageData(u===25e3?l:h,0,0)}}async function sh(r,e,t){let n=++rh;ll?.name!==e&&(ll={name:e,ready:jf(r,e)});let i=await ll.ready;n===rh&&i(t)}var Vh=0,Jl=1,Hh=2;var $l=1,$o=2,Rn=3,Vn=0,Yt=1,Zt=2,Xn=0,wi=1,Ds=2,Kl=3,jl=4,Gh=5,ri=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,bo=204,To=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,ru=212,su=213,ou=214,Ko=0,jo=1,Qo=2,Si=3,ea=4,ta=5,na=6,ia=7,ra=0,au=1,lu=2,qn=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7,Bl="attached",gu="detached",Ql=300,Ui=301,Ni=302,sa=303,oa=304,Us=306,ar=1e3,ii=1001,wo=1002,$t=1003,xu=1004;var Ns=1005;var vn=1006,aa=1007;var ui=1008;var bn=1009,ec=1010,tc=1011,wr=1012,la=1013,fi=1014,un=1015,Sr=1016,ca=1017,ha=1018,Er=1020,nc=35902,ic=35899,rc=1021,sc=1022,sn=1023,lr=1026,Ar=1027,ua=1028,fa=1029,oc=1030,da=1031;var pa=1033,Fs=33776,Os=33777,Bs=33778,ks=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,ya=37492,Ma=37496,ba=37808,Ta=37809,wa=37810,Sa=37811,Ea=37812,Aa=37813,Ca=37814,Ra=37815,Ia=37816,Pa=37817,La=37818,Da=37819,Ua=37820,Na=37821,Fa=36492,Oa=36494,Ba=36495,ka=36283,za=36284,Va=36285,Ha=36286;var Qr=2300,So=2301,Mo=2302,kl=2400,zl=2401,Vl=2402;var _u=3200,vu=3201;var Ga=0,yu=1,Yn="",Ot="srgb",Ei="srgb-linear",es="linear",ut="srgb";var bi=7680;var Hl=519,Mu=512,bu=513,Tu=514,ac=515,wu=516,Su=517,Eu=518,Au=519,Eo=35044,lc=35048;var cc="300 es",xn=2e3,ts=2001;var Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,Jr=Math.PI/180,cr=180/Math.PI;function _n(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function it(r,e,t){return Math.max(e,Math.min(t,r))}function hc(r,e){return(r%e+e)%e}function Qf(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ed(r,e,t){return r!==e?(t-r)/(e-r):0}function $r(r,e,t){return(1-t)*r+t*e}function td(r,e,t,n){return $r(r,e,1-Math.exp(-t*n))}function nd(r,e=1){return e-Math.abs(hc(r,e*2)-e)}function id(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function sd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function od(r,e){return r+Math.random()*(e-r)}function ad(r){return r*(.5-Math.random())}function ld(r){r!==void 0&&(oh=r);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cd(r){return r*Jr}function hd(r){return r*cr}function ud(r){return(r&r-1)===0&&r!==0}function fd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function dd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function pd(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),p=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*p,a*c);break;case"YZY":r.set(l*p,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*p,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var vt={DEG2RAD:Jr,RAD2DEG:cr,generateUUID:_n,clamp:it,euclideanModulo:hc,mapLinear:Qf,inverseLerp:ed,lerp:$r,damp:td,pingpong:nd,smoothstep:id,smootherstep:rd,randInt:sd,randFloat:od,randFloatSpread:ad,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:fd,floorPowerOfTwo:dd,setQuaternionFromProperEuler:pd,normalize:ht,denormalize:gn},we=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==p||c!==d||h!==g){let f=1-a,m=l*p+c*d+h*g+u*x,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let S=Math.sqrt(b),A=Math.atan2(S,m*w);f=Math.sin(f*A)/S,a=Math.sin(a*A)/S}let _=a*w;if(l=l*f+p*_,c=c*f+d*_,h=h*f+g*_,u=u*f+x*_,f===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*p,e[t+1]=l*g+h*p+c*u-a*d,e[t+2]=c*g+h*d+a*p-l*u,e[t+3]=h*g-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),p=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new F,ah=new Gn,Ke=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],x=i[0],f=i[3],m=i[6],w=i[1],b=i[4],_=i[7],S=i[2],A=i[5],P=i[8];return s[0]=o*x+a*w+l*S,s[3]=o*f+a*b+l*A,s[6]=o*m+a*_+l*P,s[1]=c*x+h*w+u*S,s[4]=c*f+h*b+u*A,s[7]=c*m+h*_+u*P,s[2]=p*x+d*w+g*S,s[5]=p*f+d*b+g*A,s[8]=p*m+d*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*s,d=c*s-o*l,g=t*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=p*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Ke;function uc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ns(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cu(){let r=ns("canvas");return r.style.display="block",r}var lh={};function hr(r){r in lh||(lh[r]=!0,console.warn(r))}function Ru(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ch=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let r={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?es:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ei]:{primaries:e,whitePoint:n,transfer:es,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),r}var ot=md();function zn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Gi,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=ns("canvas")),Gi.width=e.width,Gi.height=e.height;let i=Gi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=zn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gd=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ul(i[o].image)):s.push(ul(i[o]))}else s=ul(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function ul(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ao.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,fl=new F,Nt=class r extends Hn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ii,i=ii,s=vn,o=ui,a=sn,l=bn,c=r.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_n(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Ql;Nt.DEFAULT_ANISOTROPY=1;var lt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,S=(m+1)/2,A=(h+p)/4,P=(u+x)/4,I=(g+f)/4;return b>_&&b>S?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=A/n,s=P/n):_>S?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=I/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=P/s,i=I/s),this.set(n,i,s,t),this}let w=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(f-g)/w,this.y=(u-x)/w,this.z=(p-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Nt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Js.subVectors(this.max,Br),Wi.subVectors(e.a,Br),Xi.subVectors(e.b,Br),qi.subVectors(e.c,Br),Kn.subVectors(Xi,Wi),jn.subVectors(qi,Xi),_i.subVectors(Wi,qi);let t=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-_i.z,_i.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,_i.z,0,-_i.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-_i.y,_i.x,0];return!dl(t,Wi,Xi,qi,Js)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Wi,Xi,qi,Js))?!1:($s.crossVectors(Kn,jn),t=[$s.x,$s.y,$s.z],dl(t,Wi,Xi,qi,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new F,new F,new F,new F,new F,new F,new F,new F],dn=new F,Zs=new yn,Wi=new F,Xi=new F,qi=new F,Kn=new F,jn=new F,_i=new F,Br=new F,Js=new F,$s=new F,vi=new F;function dl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){vi.fromArray(r,s);let a=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _d=new yn,kr=new F,pl=new F,cn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(pl)),this.expandByPoint(kr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Un=new F,ml=new F,Ks=new F,Qn=new F,gl=new F,js=new F,xl=new F,rs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ml.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ml);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ks),a=Qn.dot(this.direction),l=-Qn.dot(Ks),c=Qn.lengthSq(),h=Math.abs(1-o*o),u,p,d,g;if(h>0)if(u=o*l-a,p=o*a-l,g=s*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ml).addScaledVector(Ks,p),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,s){gl.subVectors(t,e),js.subVectors(n,e),xl.crossVectors(gl,js);let o=this.direction.dot(xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);let l=a*this.direction.dot(js.crossVectors(Qn,js));if(l<0)return null;let c=a*this.direction.dot(gl.cross(Qn));if(c<0||l+c>o)return null;let h=-a*Qn.dot(xl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,p,d,g,x,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,p,d,g,x,f)}set(e,t,n,i,s,o,a,l,c,h,u,p,d,g,x,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),s=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,g=c*h,x=c*u;t[0]=p+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,g=c*h,x=c*u;t[0]=p-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+x,t[1]=l*u,t[5]=x*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-p*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,yd)}lookAt(e,t,n){let i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ei.crossVectors(n,en),ei.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ei.crossVectors(n,en)),ei.normalize(),Qs.crossVectors(en,ei),i[0]=ei.x,i[4]=Qs.x,i[8]=en.x,i[1]=ei.y,i[5]=Qs.y,i[9]=en.y,i[2]=ei.z,i[6]=Qs.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],x=n[6],f=n[10],m=n[14],w=n[3],b=n[7],_=n[11],S=n[15],A=i[0],P=i[4],I=i[8],M=i[12],y=i[1],E=i[5],N=i[9],G=i[13],X=i[2],W=i[6],U=i[10],k=i[14],C=i[3],B=i[7],z=i[11],V=i[15];return s[0]=o*A+a*y+l*X+c*C,s[4]=o*P+a*E+l*W+c*B,s[8]=o*I+a*N+l*U+c*z,s[12]=o*M+a*G+l*k+c*V,s[1]=h*A+u*y+p*X+d*C,s[5]=h*P+u*E+p*W+d*B,s[9]=h*I+u*N+p*U+d*z,s[13]=h*M+u*G+p*k+d*V,s[2]=g*A+x*y+f*X+m*C,s[6]=g*P+x*E+f*W+m*B,s[10]=g*I+x*N+f*U+m*z,s[14]=g*M+x*G+f*k+m*V,s[3]=w*A+b*y+_*X+S*C,s[7]=w*P+b*E+_*W+S*B,s[11]=w*I+b*N+_*U+S*z,s[15]=w*M+b*G+_*k+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],x=e[7],f=e[11],m=e[15];return g*(+s*l*u-i*c*u-s*a*p+n*c*p+i*a*d-n*l*d)+x*(+t*l*d-t*c*p+s*o*p-i*o*d+i*c*h-s*l*h)+f*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],x=e[13],f=e[14],m=e[15],w=u*f*c-x*p*c+x*l*d-a*f*d-u*l*m+a*p*m,b=g*p*c-h*f*c-g*l*d+o*f*d+h*l*m-o*p*m,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,S=g*u*l-h*x*l-g*a*p+o*x*p+h*a*f-o*u*f,A=t*w+n*b+i*_+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=w*P,e[1]=(x*p*s-u*f*s-x*i*d+n*f*d+u*i*m-n*p*m)*P,e[2]=(a*f*s-x*l*s+x*i*c-n*f*c-a*i*m+n*l*m)*P,e[3]=(u*l*s-a*p*s-u*i*c+n*p*c+a*i*d-n*l*d)*P,e[4]=b*P,e[5]=(h*f*s-g*p*s+g*i*d-t*f*d-h*i*m+t*p*m)*P,e[6]=(g*l*s-o*f*s-g*i*c+t*f*c+o*i*m-t*l*m)*P,e[7]=(o*p*s-h*l*s+h*i*c-t*p*c-o*i*d+t*l*d)*P,e[8]=_*P,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*m-t*u*m)*P,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*P,e[12]=S*P,e[13]=(h*x*i-g*u*i+g*n*p-t*x*p-h*n*f+t*u*f)*P,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*f-t*a*f)*P,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*p+t*a*p)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,p=s*c,d=s*h,g=s*u,x=o*h,f=o*u,m=a*u,w=l*c,b=l*h,_=l*u,S=n.x,A=n.y,P=n.z;return i[0]=(1-(x+m))*S,i[1]=(d+_)*S,i[2]=(g-b)*S,i[3]=0,i[4]=(d-_)*A,i[5]=(1-(p+m))*A,i[6]=(f+w)*A,i[7]=0,i[8]=(g+b)*P,i[9]=(f-w)*P,i[10]=(1-(p+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);let c=1/s,h=1/o,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=xn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),p=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===xn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ts)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=xn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===xn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ts)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new F,pn=new tt,vd=new F(0,0,0),yd=new F(1,1,1),ei=new F,Qs=new F,en=new F,uh=new tt,fh=new Gn,hn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Md=0,dh=new F,Zi=new Gn,Nn=new tt,eo=new F,zr=new F,bd=new F,Td=new Gn,ph=new F(1,0,0),mh=new F(0,1,0),gh=new F(0,0,1),xh={type:"added"},wd={type:"removed"},Ji={type:"childadded",child:null},_l={type:"childremoved",child:null},St=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new hn,n=new Gn,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ke}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(zr,eo,this.up):Nn.lookAt(eo,zr,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};St.DEFAULT_UP=new F(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new F,Fn=new F,vl=new F,On=new F,$i=new F,Ki=new F,_h=new F,yl=new F,Ml=new F,bl=new F,Tl=new lt,wl=new lt,Sl=new lt,Bn=class r{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mn.subVectors(e,t),i.cross(mn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){mn.subVectors(i,t),Fn.subVectors(n,t),vl.subVectors(e,t);let o=mn.dot(mn),a=mn.dot(Fn),l=mn.dot(vl),c=Fn.dot(Fn),h=Fn.dot(vl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Tl.setScalar(0),wl.setScalar(0),Sl.setScalar(0),Tl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Tl,s.x),o.addScaledVector(wl,s.y),o.addScaledVector(Sl,s.z),o}static isFrontFacing(e,t,n,i){return mn.subVectors(n,t),Fn.subVectors(e,t),mn.cross(Fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),mn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;$i.subVectors(i,n),Ki.subVectors(s,n),yl.subVectors(e,n);let l=$i.dot(yl),c=Ki.dot(yl);if(l<=0&&c<=0)return t.copy(n);Ml.subVectors(e,i);let h=$i.dot(Ml),u=Ki.dot(Ml);if(h>=0&&u<=h)return t.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector($i,o);bl.subVectors(e,s);let d=$i.dot(bl),g=Ki.dot(bl);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ki,a);let f=h*g-d*u;if(f<=0&&u-h>=0&&d-g>=0)return _h.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(_h,a);let m=1/(f+x+p);return o=x*m,a=p*m,t.copy(n).addScaledVector($i,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},to={h:0,s:0,l:0};function El(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var v=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=hc(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=El(o,s,e+1/3),this.g=El(o,s,e),this.b=El(o,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ot.workingToColorSpace(Vt.copy(this),e),Math.round(it(Vt.r*255,0,255))*65536+Math.round(it(Vt.g*255,0,255))*256+Math.round(it(Vt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,i=Vt.g,s=Vt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ot){ot.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,i=Vt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(to);let n=$r(ti.h,to.h,t),i=$r(ti.s,to.s,t),s=$r(ti.l,to.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new v;v.NAMES=Iu;var Sd=0,Cn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=wi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=To,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new v(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==To&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new v(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new F,no=new we,Ed=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}};var Ai=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ad=0,ln=new tt,Al=new St,ji=new F,tn=new yn,Vr=new yn,Ut=new F,Rt=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uc(e)?os:Ai)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(tn.min,Vr.min),tn.expandByPoint(Ut),Ut.addVectors(tn.max,Vr.max),tn.expandByPoint(Ut)):(tn.expandByPoint(Vr.min),tn.expandByPoint(Vr.max))}tn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ut.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(e,c),Ut.add(ji)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let c=new F,h=new F,u=new F,p=new we,d=new we,g=new we,x=new F,f=new F;function m(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),p.fromBufferAttribute(s,I),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),f.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[I].add(x),a[M].add(x),a[y].add(x),l[I].add(f),l[M].add(f),l[y].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){let y=w[I],E=y.start,N=y.count;for(let G=E,X=E+N;G<X;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let b=new F,_=new F,S=new F,A=new F;function P(I){S.fromBufferAttribute(i,I),A.copy(S);let M=a[I];b.copy(M),b.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(A,M);let E=_.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,E)}for(let I=0,M=w.length;I<M;++I){let y=w[I],E=y.start,N=y.count;for(let G=E,X=E+N;G<X;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),x=e.getX(p+1),f=e.getX(p+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,f),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)p[g++]=c[d++]}return new wt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new tt,yi=new rs,io=new cn,yh=new F,ro=new F,so=new F,oo=new F,Cl=new F,ao=new F,Mh=new F,lo=new F,Bt=class extends St{constructor(e=new Rt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Cl.fromBufferAttribute(u,e),o?ao.addScaledVector(Cl,h):ao.addScaledVector(Cl.sub(t),h))}t.add(ao)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),yi.copy(e.ray).recast(e.near),!(io.containsPoint(yi.origin)===!1&&(yi.intersectSphere(io,yh)===null||yi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(s).invert(),yi.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=o[f.materialIndex],w=Math.max(f.start,d.start),b=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let _=w,S=b;_<S;_+=3){let A=a.getX(_),P=a.getX(_+1),I=a.getX(_+2);i=co(this,m,e,n,c,h,u,A,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let f=g,m=x;f<m;f+=3){let w=a.getX(f),b=a.getX(f+1),_=a.getX(f+2);i=co(this,o,e,n,c,h,u,w,b,_),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=o[f.materialIndex],w=Math.max(f.start,d.start),b=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let _=w,S=b;_<S;_+=3){let A=_,P=_+1,I=_+2;i=co(this,m,e,n,c,h,u,A,P,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let f=g,m=x;f<m;f+=3){let w=f,b=f+1,_=f+2;i=co(this,o,e,n,c,h,u,w,b,_),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function Cd(r,e,t,n,i,s,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Vn,a),l===null)return null;lo.copy(a),lo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(lo);return c<t.near||c>t.far?null:{distance:c,point:lo.clone(),object:r}}function co(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,ro),r.getVertexPosition(l,so),r.getVertexPosition(c,oo);let h=Cd(r,e,t,n,ro,so,oo,Mh);if(h){let u=new F;Bn.getBarycoord(Mh,ro,so,oo,u),i&&(h.uv=Bn.getInterpolatedAttribute(i,a,l,c,u,new we)),s&&(h.uv1=Bn.getInterpolatedAttribute(s,a,l,c,u,new we)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new F,materialIndex:0};Bn.getNormal(ro,so,oo,p.normal),h.face=p,h.barycoord=u}return h}var oi=class r extends Rt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(x,f,m,w,b,_,S,A,P,I,M){let y=_/P,E=S/I,N=_/2,G=S/2,X=A/2,W=P+1,U=I+1,k=0,C=0,B=new F;for(let z=0;z<U;z++){let V=z*E-G;for(let ne=0;ne<W;ne++){let oe=ne*y-N;B[x]=oe*w,B[f]=V*b,B[m]=X,c.push(B.x,B.y,B.z),B[x]=0,B[f]=0,B[m]=A>0?1:-1,h.push(B.x,B.y,B.z),u.push(ne/P),u.push(1-z/I),k+=1}}for(let z=0;z<I;z++)for(let V=0;V<P;V++){let ne=p+V+W*z,oe=p+V+W*(z+1),re=p+(V+1)+W*(z+1),pe=p+(V+1)+W*z;l.push(ne,oe,pe),l.push(oe,re,pe),C+=6}a.addGroup(d,C,M),d+=C,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(r){let e={};for(let t=0;t<r.length;t++){let n=Fi(r[t]);for(let i in n)e[i]=n[i]}return e}function Rd(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function fc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Pu={clone:Fi,merge:Ht},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},as=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new F,bh=new we,Th=new we,qt=class extends as{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,bh,Th),t.subVectors(Th,bh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,er=1,Io=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(Qi,er,e,t);i.layers=this.layers,this.add(i);let s=new qt(Qi,er,e,t);s.layers=this.layers,this.add(s);let o=new qt(Qi,er,e,t);o.layers=this.layers,this.add(o);let a=new qt(Qi,er,e,t);a.layers=this.layers,this.add(a);let l=new qt(Qi,er,e,t);l.layers=this.layers,this.add(l);let c=new qt(Qi,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ls=class extends Nt{constructor(e=[],t=Ui,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ls(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new oi(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Xn});s.uniforms.tEquirect.value=t;let o=new Bt(i,s),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=vn),new Io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},kn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new F,dr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pr=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new v(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,Hr=new F,nr=new F,ir=new F,rr=new we,Gr=new we,Lu=new tt,ho=new F,Wr=new F,uo=new F,wh=new we,Rl=new we,Sh=new we,us=class extends St{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hs(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new dr(n,3,0,!1)),tr.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new we(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Lu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;fo(ho.set(-.5,-.5,0),ir,o,nr,i,s),fo(Wr.set(.5,-.5,0),ir,o,nr,i,s),fo(uo.set(.5,.5,0),ir,o,nr,i,s),wh.set(0,0),Rl.set(1,0),Sh.set(1,1);let a=e.ray.intersectTriangle(ho,Wr,uo,!1,Hr);if(a===null&&(fo(Wr.set(-.5,.5,0),ir,o,nr,i,s),Rl.set(0,1),a=e.ray.intersectTriangle(ho,uo,Wr,!1,Hr),a===null))return;let l=e.ray.origin.distanceTo(Hr);l<e.near||l>e.far||t.push({distance:l,point:Hr.clone(),uv:Bn.getInterpolation(Hr,ho,Wr,uo,wh,Rl,Sh,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fo(r,e,t,n,i,s){rr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Gr.x=s*rr.x-i*rr.y,Gr.y=i*rr.x+s*rr.y):Gr.copy(rr),r.copy(e),r.x+=Gr.x,r.y+=Gr.y,r.applyMatrix4(Lu)}var Eh=new F,Ah=new lt,Ch=new lt,Dd=new F,Rh=new tt,po=new F,Il=new cn,Ih=new tt,Pl=new rs,fs=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),e.ray.intersectsSphere(Il)!==!1&&(Ih.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ah.fromBufferAttribute(i.attributes.skinIndex,e),Ch.fromBufferAttribute(i.attributes.skinWeight,e),Eh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Ch.getComponent(s);if(o!==0){let a=Ah.getComponent(s);Rh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dd.copy(Eh).applyMatrix4(Rh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ci=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends Nt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=$t,h=$t,u,p){super(null,o,a,l,c,h,i,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ph=new tt,Ud=new tt,ds=class r{constructor(e=[],t=[]){this.uuid=_n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Ud;Ph.multiplyMatrices(a,t[s]),Ph.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ri(t,e,e,sn,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ci),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},mr=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new tt,Lh=new tt,mo=[],Dh=new yn,Nd=new tt,Xr=new Bt,qr=new cn,gr=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Dh.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),qr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,sr),Lh.multiplyMatrices(n,sr),Xr.matrixWorld=Lh,Xr.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=s,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(i*this.count),i,this.count,ua,un));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new F,Fd=new F,Od=new Ke,En=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ll.subVectors(n,t).cross(Fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Od.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new cn,Bd=new we(.5,.5),go=new F,xr=class{constructor(e=new En,t=new En,n=new En,i=new En,s=new En,o=new En){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],x=s[9],f=s[10],m=s[11],w=s[12],b=s[13],_=s[14],S=s[15];if(i[0].setComponents(c-o,d-h,m-g,S-w).normalize(),i[1].setComponents(c+o,d+h,m+g,S+w).normalize(),i[2].setComponents(c+a,d+u,m+x,S+b).normalize(),i[3].setComponents(c-a,d-u,m-x,S-b).normalize(),n)i[4].setComponents(l,p,f,_).normalize(),i[5].setComponents(c-l,d-p,m-f,S-_).normalize();else if(i[4].setComponents(c-l,d-p,m-f,S-_).normalize(),t===xn)i[5].setComponents(c+l,d+p,m+f,S+_).normalize();else if(t===ts)i[5].setComponents(l,p,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Bd.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends Nt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ms=class extends Nt{constructor(e,t,n=fi,i,s,o,a=$t,l=$t,c,h=lr,u=1){if(h!==lr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gs=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xs=class r extends Rt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],p=[],d=[],g=0,x=[],f=n/2,m=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(d,2));function w(){let _=new F,S=new F,A=0,P=(t-e)/n;for(let I=0;I<=s;I++){let M=[],y=I/s,E=y*(t-e)+e;for(let N=0;N<=i;N++){let G=N/i,X=G*l+a,W=Math.sin(X),U=Math.cos(X);S.x=E*W,S.y=-y*n+f,S.z=E*U,u.push(S.x,S.y,S.z),_.set(W,P,U).normalize(),p.push(_.x,_.y,_.z),d.push(G,1-y),M.push(g++)}x.push(M)}for(let I=0;I<i;I++)for(let M=0;M<s;M++){let y=x[M][I],E=x[M+1][I],N=x[M+1][I+1],G=x[M][I+1];(e>0||M!==0)&&(h.push(y,E,G),A+=3),(t>0||M!==s-1)&&(h.push(E,N,G),A+=3)}c.addGroup(m,A,0),m+=A}function b(_){let S=g,A=new we,P=new F,I=0,M=_===!0?e:t,y=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,f*y,0),p.push(0,y,0),d.push(.5,.5),g++;let E=g;for(let N=0;N<=i;N++){let X=N/i*l+a,W=Math.cos(X),U=Math.sin(X);P.x=M*U,P.y=f*y,P.z=M*W,u.push(P.x,P.y,P.z),p.push(0,y,0),A.x=W*.5+.5,A.y=U*.5*y+.5,d.push(A.x,A.y),g++}for(let N=0;N<i;N++){let G=S+N,X=E+N;_===!0?h.push(X,X+1,G):h.push(X+1,X,G),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],p=n[i+1]-h,d=(o-h)/p;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new we:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],s=[],o=[],a=new F,l=new tt;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends nn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends _r{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,i(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var xo=new F,Dl=new dc,Ul=new dc,Nl=new dc,ai=class extends nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(xo.subVectors(i[0],i[1]).add(i[0]),c=xo);let u=i[a%s],p=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(xo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),f=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Dl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,f),Ul.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,f),Nl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Ul.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Nl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Dl.calc(l),Ul.calc(l),Nl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function kd(r,e){let t=1-r;return t*t*e}function zd(r,e){return 2*(1-r)*r*e}function Vd(r,e){return r*r*e}function Kr(r,e,t,n){return kd(r,e)+zd(r,t)+Vd(r,n)}function Hd(r,e){let t=1-r;return t*t*t*e}function Gd(r,e){let t=1-r;return 3*t*t*r*e}function Wd(r,e){return 3*(1-r)*r*r*e}function Xd(r,e){return r*r*r*e}function jr(r,e,t,n,i){return Hd(r,e)+Gd(r,t)+Wd(r,n)+Xd(r,i)}var _s=class extends nn{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,s.x,o.x,a.x),jr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends nn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,s.x,o.x,a.x),jr(e,i.y,s.y,o.y,a.y),jr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vs=class extends nn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends nn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends nn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Kr(e,i.x,s.x,o.x),Kr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends nn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Kr(e,i.x,s.x,o.x),Kr(e,i.y,s.y,o.y),Kr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Uh(a,l.x,c.x,h.x,u.x),Uh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:ai,CubicBezierCurve:_s,CubicBezierCurve3:Do,EllipseCurve:_r,LineCurve:vs,LineCurve3:Uo,QuadraticBezierCurve:ys,QuadraticBezierCurve3:Ms,SplineCurve:bs}),Fo=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new No[i.type]().fromJSON(i))}return this}},Ts=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vs(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ys(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new _s(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new _r(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends Ts{constructor(e){super(e),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ts().fromJSON(i))}return this}};function qd(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Du(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Kd(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<i;p+=t){let d=r[p],g=r[p+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ws(s,o,t,a,l,c,0),o}function Du(r,e,t,n,i){let s;if(i===lp(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nh(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nh(o/n|0,r[o],r[o+1],s);return s&&vr(s,s.next)&&(Es(s),s=s.next),s}function Ii(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||bt(t.prev,t,t.next)===0)){if(Es(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ws(r,e,t,n,i,s,o){if(!r)return;!o&&s&&np(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Zd(r,n,i,s):Yd(r)){e.push(l.i,r.i,c.i),Es(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Jd(Ii(r),e),ws(r,e,t,n,i,s,2)):o===2&&$d(r,e,t,n,i,s):ws(Ii(r),e,t,n,i,s,1);break}}}function Yd(r){let e=r.prev,t=r,n=r.next;if(bt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),p=Math.max(i,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&Zr(i,a,s,l,o,c,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zd(r,e,t,n){let i=r.prev,s=r,o=r.next;if(bt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,p=o.y,d=Math.min(a,l,c),g=Math.min(h,u,p),x=Math.max(a,l,c),f=Math.max(h,u,p),m=Gl(d,g,e,t,n),w=Gl(x,f,e,t,n),b=r.prevZ,_=r.nextZ;for(;b&&b.z>=m&&_&&_.z<=w;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=f&&b!==i&&b!==o&&Zr(a,h,l,u,c,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&Zr(a,h,l,u,c,p,_.x,_.y)&&bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=f&&b!==i&&b!==o&&Zr(a,h,l,u,c,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&Zr(a,h,l,u,c,p,_.x,_.y)&&bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jd(r,e){let t=r;do{let n=t.prev,i=t.next.next;!vr(n,i)&&Nu(n,t,t.next,i)&&Ss(n,i)&&Ss(i,n)&&(e.push(n.i,t.i,i.i),Es(t),Es(t.next),t=r=i),t=t.next}while(t!==r);return Ii(t)}function $d(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sp(o,a)){let l=Fu(o,a);o=Ii(o,o.next),l=Ii(l,l.next),ws(o,e,t,n,i,s,0),ws(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Kd(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Du(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(rp(c))}i.sort(jd);for(let s=0;s<i.length;s++)t=Qd(i[s],t);return t}function jd(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Qd(r,e){let t=ep(r,e);if(!t)return e;let n=Fu(t,r);return Ii(n,n.next),Ii(t,t.next)}function ep(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(vr(r,t))return t;do{if(vr(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Uu(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ss(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&tp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function tp(r,e){return bt(r.prev,r,e.prev)<0&&bt(e.next,r,r.next)<0}function np(r,e,t,n){let i=r;do i.z===0&&(i.z=Gl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,ip(i)}function ip(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Gl(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function rp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Uu(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Zr(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Uu(r,e,t,n,i,s,o,a)}function sp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!op(r,e)&&(Ss(r,e)&&Ss(e,r)&&ap(r,e)&&(bt(r.prev,r,e.prev)||bt(r,e.prev,e))||vr(r,e)&&bt(r.prev,r,r.next)>0&&bt(e.prev,e,e.next)>0)}function bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function vr(r,e){return r.x===e.x&&r.y===e.y}function Nu(r,e,t,n){let i=vo(bt(r,e,t)),s=vo(bt(r,e,n)),o=vo(bt(t,n,r)),a=vo(bt(t,n,e));return!!(i!==s&&o!==a||i===0&&_o(r,t,e)||s===0&&_o(r,n,e)||o===0&&_o(t,r,n)||a===0&&_o(t,e,n))}function _o(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function vo(r){return r>0?1:r<0?-1:0}function op(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Nu(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ss(r,e){return bt(r.prev,r,r.next)<0?bt(r,e,r.next)>=0&&bt(r,r.prev,e)>=0:bt(r,e,r.prev)<0||bt(r,r.next,e)<0}function ap(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Fu(r,e){let t=Wl(r.i,r.x,r.y),n=Wl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nh(r,e,t,n){let i=Wl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Es(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Wl(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Xl=class{static triangulate(e,t,n=2){return qd(e,t,n)}},Ti=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Fh(e),Oh(n,e);let o=e.length;t.forEach(Fh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Oh(n,t[l]);let a=Xl.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Fh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Oh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var li=class r extends Rt{constructor(e=new Wn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:cp,b,_=!1,S,A,P,I;m&&(b=m.getSpacedPoints(h),_=!0,p=!1,S=m.computeFrenetFrames(h,!1),A=new F,P=new F,I=new F),p||(f=0,d=0,g=0,x=0);let M=a.extractPoints(c),y=M.shape,E=M.holes;if(!Ti.isClockWise(y)){y=y.reverse();for(let ae=0,O=E.length;ae<O;ae++){let Q=E[ae];Ti.isClockWise(Q)&&(E[ae]=Q.reverse())}}function G(ae){let Q=10000000000000001e-36,j=ae[0];for(let de=1;de<=ae.length;de++){let ce=de%ae.length,ge=ae[ce],Xe=ge.x-j.x,Ve=ge.y-j.y,D=Xe*Xe+Ve*Ve,T=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(j.x),Math.abs(j.y)),$=Q*T*T;if(D<=$){ae.splice(ce,1),de--;continue}j=ge}}G(y),E.forEach(G);let X=E.length,W=y;for(let ae=0;ae<X;ae++){let O=E[ae];y=y.concat(O)}function U(ae,O,Q){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(O,Q)}let k=y.length;function C(ae,O,Q){let j,de,ce,ge=ae.x-O.x,Xe=ae.y-O.y,Ve=Q.x-ae.x,D=Q.y-ae.y,T=ge*ge+Xe*Xe,$=ge*D-Xe*Ve;if(Math.abs($)>Number.EPSILON){let ie=Math.sqrt(T),fe=Math.sqrt(Ve*Ve+D*D),se=O.x-Xe/ie,De=O.y+ge/ie,Me=Q.x-D/fe,Ue=Q.y+Ve/fe,Be=((Me-se)*D-(Ue-De)*Ve)/(ge*D-Xe*Ve);j=se+ge*Be-ae.x,de=De+Xe*Be-ae.y;let _e=j*j+de*de;if(_e<=2)return new we(j,de);ce=Math.sqrt(_e/2)}else{let ie=!1;ge>Number.EPSILON?Ve>Number.EPSILON&&(ie=!0):ge<-Number.EPSILON?Ve<-Number.EPSILON&&(ie=!0):Math.sign(Xe)===Math.sign(D)&&(ie=!0),ie?(j=-Xe,de=ge,ce=Math.sqrt(T)):(j=ge,de=Xe,ce=Math.sqrt(T/2))}return new we(j/ce,de/ce)}let B=[];for(let ae=0,O=W.length,Q=O-1,j=ae+1;ae<O;ae++,Q++,j++)Q===O&&(Q=0),j===O&&(j=0),B[ae]=C(W[ae],W[Q],W[j]);let z=[],V,ne=B.concat();for(let ae=0,O=X;ae<O;ae++){let Q=E[ae];V=[];for(let j=0,de=Q.length,ce=de-1,ge=j+1;j<de;j++,ce++,ge++)ce===de&&(ce=0),ge===de&&(ge=0),V[j]=C(Q[j],Q[ce],Q[ge]);z.push(V),ne=ne.concat(V)}let oe;if(f===0)oe=Ti.triangulateShape(W,E);else{let ae=[],O=[];for(let Q=0;Q<f;Q++){let j=Q/f,de=d*Math.cos(j*Math.PI/2),ce=g*Math.sin(j*Math.PI/2)+x;for(let ge=0,Xe=W.length;ge<Xe;ge++){let Ve=U(W[ge],B[ge],ce);xe(Ve.x,Ve.y,-de),j===0&&ae.push(Ve)}for(let ge=0,Xe=X;ge<Xe;ge++){let Ve=E[ge];V=z[ge];let D=[];for(let T=0,$=Ve.length;T<$;T++){let ie=U(Ve[T],V[T],ce);xe(ie.x,ie.y,-de),j===0&&D.push(ie)}j===0&&O.push(D)}}oe=Ti.triangulateShape(ae,O)}let re=oe.length,pe=g+x;for(let ae=0;ae<k;ae++){let O=p?U(y[ae],ne[ae],pe):y[ae];_?(P.copy(S.normals[0]).multiplyScalar(O.x),A.copy(S.binormals[0]).multiplyScalar(O.y),I.copy(b[0]).add(P).add(A),xe(I.x,I.y,I.z)):xe(O.x,O.y,0)}for(let ae=1;ae<=h;ae++)for(let O=0;O<k;O++){let Q=p?U(y[O],ne[O],pe):y[O];_?(P.copy(S.normals[ae]).multiplyScalar(Q.x),A.copy(S.binormals[ae]).multiplyScalar(Q.y),I.copy(b[ae]).add(P).add(A),xe(I.x,I.y,I.z)):xe(Q.x,Q.y,u/h*ae)}for(let ae=f-1;ae>=0;ae--){let O=ae/f,Q=d*Math.cos(O*Math.PI/2),j=g*Math.sin(O*Math.PI/2)+x;for(let de=0,ce=W.length;de<ce;de++){let ge=U(W[de],B[de],j);xe(ge.x,ge.y,u+Q)}for(let de=0,ce=E.length;de<ce;de++){let ge=E[de];V=z[de];for(let Xe=0,Ve=ge.length;Xe<Ve;Xe++){let D=U(ge[Xe],V[Xe],j);_?xe(D.x,D.y+b[h-1].y,b[h-1].x+Q):xe(D.x,D.y,u+Q)}}}q(),J();function q(){let ae=i.length/3;if(p){let O=0,Q=k*O;for(let j=0;j<re;j++){let de=oe[j];he(de[2]+Q,de[1]+Q,de[0]+Q)}O=h+f*2,Q=k*O;for(let j=0;j<re;j++){let de=oe[j];he(de[0]+Q,de[1]+Q,de[2]+Q)}}else{for(let O=0;O<re;O++){let Q=oe[O];he(Q[2],Q[1],Q[0])}for(let O=0;O<re;O++){let Q=oe[O];he(Q[0]+k*h,Q[1]+k*h,Q[2]+k*h)}}n.addGroup(ae,i.length/3-ae,0)}function J(){let ae=i.length/3,O=0;le(W,O),O+=W.length;for(let Q=0,j=E.length;Q<j;Q++){let de=E[Q];le(de,O),O+=de.length}n.addGroup(ae,i.length/3-ae,1)}function le(ae,O){let Q=ae.length;for(;--Q>=0;){let j=Q,de=Q-1;de<0&&(de=ae.length-1);for(let ce=0,ge=h+f*2;ce<ge;ce++){let Xe=k*ce,Ve=k*(ce+1),D=O+j+Xe,T=O+de+Xe,$=O+de+Ve,ie=O+j+Ve;Se(D,T,$,ie)}}}function xe(ae,O,Q){l.push(ae),l.push(O),l.push(Q)}function he(ae,O,Q){K(ae),K(O),K(Q);let j=i.length/3,de=w.generateTopUV(n,i,j-3,j-2,j-1);L(de[0]),L(de[1]),L(de[2])}function Se(ae,O,Q,j){K(ae),K(O),K(j),K(O),K(Q),K(j);let de=i.length/3,ce=w.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);L(ce[0]),L(ce[1]),L(ce[3]),L(ce[1]),L(ce[2]),L(ce[3])}function K(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function L(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new No[i.type]().fromJSON(i)),new r(n,e.options)}},cp={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new we(s,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[s*3],f=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(p,1-g),new we(x,1-m)]:[new we(a,1-l),new we(h,1-u),new we(d,1-g),new we(f,1-m)]}};function hp(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var As=class r extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,p=t/l,d=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let w=m*p-o;for(let b=0;b<c;b++){let _=b*u-s;g.push(_,-w,0),x.push(0,0,1),f.push(b/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,_=w+c*(m+1),S=w+1+c*(m+1),A=w+1+c*m;d.push(b,_,A),d.push(_,S,A)}this.setIndex(d),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var yr=class r extends Rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,p=new F,d=[],g=[],x=[],f=[];for(let m=0;m<=n;m++){let w=[],b=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let A=S/t;u.x=-e*Math.cos(i+A*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+A*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),f.push(A+_,1-b),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let b=h[m][w+1],_=h[m][w],S=h[m+1][w],A=h[m+1][w+1];(m!==0||o>0)&&d.push(b,_,A),(m!==n-1||l<Math.PI)&&d.push(_,S,A)}this.setIndex(d),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class r extends Rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new F,u=new F,p=new F;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*s,f=d/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,f=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,w=(i+1)*d+g;o.push(x,f,w),o.push(f,m,w)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rs=class r extends Rt{constructor(e=new Ms(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new we,h=new F,u=[],p=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(d,2));function x(){for(let b=0;b<t;b++)f(b);f(s===!1?t:0),w(),m()}function f(b){h=e.getPointAt(b/t,h);let _=o.normals[b],S=o.binormals[b];for(let A=0;A<=i;A++){let P=A/i*Math.PI*2,I=Math.sin(P),M=-Math.cos(P);l.x=M*_.x+I*S.x,l.y=M*_.y+I*S.y,l.z=M*_.z+I*S.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=i;_++){let S=(i+1)*(b-1)+(_-1),A=(i+1)*b+(_-1),P=(i+1)*b+_,I=(i+1)*(b-1)+_;g.push(S,A,I),g.push(A,P,I)}}function w(){for(let b=0;b<=t;b++)for(let _=0;_<=i;_++)c.x=b/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new No[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pi=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new v(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new v(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mr=class extends Cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new v(16777215),this.specular=new v(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new v(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oo=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function up(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends Li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:s=e,a=2*t-n;break;case Vl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:o=e,l=2*n-t;break;case Vl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,f=x*g,m=-p*f+2*p*x-p*g,w=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,b=(-1-d)*f+(1.5+d)*x+.5*g,_=d*f-d*x;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+w*o[c+S]+b*o[l+S]+_*o[u+S];return s}},zo=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*h;return s}},Vo=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&up(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=So;var ci=class extends rn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Qr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Ho.prototype.ValueTypeName="color";var Go=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Go.prototype.ValueTypeName="number";var Wo=class extends Li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Is=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends rn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Qr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ou=new qo,Yo=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new v(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ps=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new v(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fl=new tt,Bh=new F,kh=new F,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zh=new tt,Yr=new F,Ol=new F,ql=class extends Zo{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yr),Ol.copy(n.position),Ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ol),n.updateMatrixWorld(),i.makeTranslation(-Yr.x,-Yr.y,-Yr.z),zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,n.coordinateSystem,n.reversedDepth)}},Ls=class extends br{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Di=class extends as{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends Zo{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jo=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pc="\\[\\]\\.:\\/",fp=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",dp="[^"+pc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",mc),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),_p=new RegExp("^"+pp+mp+gp+xp+"$"),vp=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);vp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Zl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);function gc(r,e,t,n){let i=yp(n);switch(t){case rc:return r*e;case ua:return r*e/i.components*i.byteLength;case fa:return r*e/i.components*i.byteLength;case oc:return r*e*2/i.components*i.byteLength;case da:return r*e*2/i.components*i.byteLength;case sc:return r*e*3/i.components*i.byteLength;case sn:return r*e*4/i.components*i.byteLength;case pa:return r*e*4/i.components*i.byteLength;case Fs:case Os:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bs:case ks:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ga:case _a:return Math.max(r,16)*Math.max(e,8)/4;case ma:case xa:return Math.max(r,8)*Math.max(e,8)/2;case va:case ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ma:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Oa:case Ba:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ka:case za:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Va:case Ha:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(r){switch(r){case bn:case ec:return{byteLength:1,components:1};case wr:case tc:case Sr:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case fi:case la:case un:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lf(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Sp(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=r.createBuffer();r.bindBuffer(l,p),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,N0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ym=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ym=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$m=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Ip,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Up,batching_vertex:Np,begin_vertex:Fp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:kp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Kp,displacementmap_pars_vertex:jp,displacementmap_vertex:Qp,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:r0,envmap_common_pars_fragment:s0,envmap_pars_fragment:o0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:v0,lights_toon_pars_fragment:y0,lights_phong_fragment:M0,lights_phong_pars_fragment:b0,lights_physical_fragment:T0,lights_physical_pars_fragment:w0,lights_fragment_begin:S0,lights_fragment_maps:E0,lights_fragment_end:A0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:U0,map_particle_pars_fragment:N0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:O0,morphinstance_vertex:B0,morphcolor_vertex:k0,morphnormal_vertex:z0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:rm,roughnessmap_fragment:sm,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:am,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:fm,skinning_vertex:dm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:_m,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:bm,uv_vertex:Tm,worldpos_vertex:wm,background_vert:Sm,background_frag:Em,backgroundCube_vert:Am,backgroundCube_frag:Cm,cube_vert:Rm,cube_frag:Im,depth_vert:Pm,depth_frag:Lm,distanceRGBA_vert:Dm,distanceRGBA_frag:Um,equirect_vert:Nm,equirect_frag:Fm,linedashed_vert:Om,linedashed_frag:Bm,meshbasic_vert:km,meshbasic_frag:zm,meshlambert_vert:Vm,meshlambert_frag:Hm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:Ym,meshphong_frag:Zm,meshphysical_vert:Jm,meshphysical_frag:$m,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:r1},Ae={common:{diffuse:{value:new v(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new v(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new v(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new v(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},In={basic:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new v(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new v(0)},specular:{value:new v(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Ht([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new v(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Ht([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new v(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Ht([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Ht([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Ht([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Ht([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Ht([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Ht([Ae.lights,Ae.fog,{color:{value:new v(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};In.physical={uniforms:Ht([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new v(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new v(0)},specularColor:{value:new v(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Wa={r:0,b:0,g:0},Oi=new hn,s1=new tt;function o1(r,e,t,n,i,s,o){let a=new v(0),l=s===!0?0:1,c,h,u=null,p=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,S=g(b);S===null?m(a,l):S&&S.isColor&&(m(S,1),_=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function f(b,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Us)?(h===void 0&&(h=new Bt(new oi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Fi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Oi.copy(_.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(Oi)),h.material.toneMapped=ot.getTransfer(S.colorSpace)!==ut,(u!==S||p!==S.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,d=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Bt(new As(2,2),new Mn({name:"BackgroundMaterial",uniforms:Fi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ot.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,d=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Wa,fc(r)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:f,dispose:w}}function a1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=p(null),s=i,o=!1;function a(y,E,N,G,X){let W=!1,U=u(G,N,E);s!==U&&(s=U,c(s.object)),W=d(y,G,N,X),W&&g(y,G,N,X),X!==null&&e.update(X,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(y,E,N,G),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,E,N){let G=N.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let W=X[E.id];W===void 0&&(W={},X[E.id]=W);let U=W[G];return U===void 0&&(U=p(l()),W[G]=U),U}function p(y){let E=[],N=[],G=[];for(let X=0;X<t;X++)E[X]=0,N[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:G,object:y,attributes:{},index:null}}function d(y,E,N,G){let X=s.attributes,W=E.attributes,U=0,k=N.getAttributes();for(let C in k)if(k[C].location>=0){let z=X[C],V=W[C];if(V===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),z===void 0||z.attribute!==V||V&&z.data!==V.data)return!0;U++}return s.attributesNum!==U||s.index!==G}function g(y,E,N,G){let X={},W=E.attributes,U=0,k=N.getAttributes();for(let C in k)if(k[C].location>=0){let z=W[C];z===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(z=y.instanceColor));let V={};V.attribute=z,z&&z.data&&(V.data=z.data),X[C]=V,U++}s.attributes=X,s.attributesNum=U,s.index=G}function x(){let y=s.newAttributes;for(let E=0,N=y.length;E<N;E++)y[E]=0}function f(y){m(y,0)}function m(y,E){let N=s.newAttributes,G=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,G[y]===0&&(r.enableVertexAttribArray(y),G[y]=1),X[y]!==E&&(r.vertexAttribDivisor(y,E),X[y]=E)}function w(){let y=s.newAttributes,E=s.enabledAttributes;for(let N=0,G=E.length;N<G;N++)E[N]!==y[N]&&(r.disableVertexAttribArray(N),E[N]=0)}function b(y,E,N,G,X,W,U){U===!0?r.vertexAttribIPointer(y,E,N,X,W):r.vertexAttribPointer(y,E,N,G,X,W)}function _(y,E,N,G){x();let X=G.attributes,W=N.getAttributes(),U=E.defaultAttributeValues;for(let k in W){let C=W[k];if(C.location>=0){let B=X[k];if(B===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){let z=B.normalized,V=B.itemSize,ne=e.get(B);if(ne===void 0)continue;let oe=ne.buffer,re=ne.type,pe=ne.bytesPerElement,q=re===r.INT||re===r.UNSIGNED_INT||B.gpuType===la;if(B.isInterleavedBufferAttribute){let J=B.data,le=J.stride,xe=B.offset;if(J.isInstancedInterleavedBuffer){for(let he=0;he<C.locationSize;he++)m(C.location+he,J.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<C.locationSize;he++)f(C.location+he);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let he=0;he<C.locationSize;he++)b(C.location+he,V/C.locationSize,re,z,le*pe,(xe+V/C.locationSize*he)*pe,q)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<C.locationSize;J++)m(C.location+J,B.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<C.locationSize;J++)f(C.location+J);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let J=0;J<C.locationSize;J++)b(C.location+J,V/C.locationSize,re,z,V*pe,V/C.locationSize*J*pe,q)}}else if(U!==void 0){let z=U[k];if(z!==void 0)switch(z.length){case 2:r.vertexAttrib2fv(C.location,z);break;case 3:r.vertexAttrib3fv(C.location,z);break;case 4:r.vertexAttrib4fv(C.location,z);break;default:r.vertexAttrib1fv(C.location,z)}}}}w()}function S(){I();for(let y in n){let E=n[y];for(let N in E){let G=E[N];for(let X in G)h(G[X].object),delete G[X];delete E[N]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let N in E){let G=E[N];for(let X in G)h(G[X].object),delete G[X];delete E[N]}delete n[y.id]}function P(y){for(let E in n){let N=n[E];if(N[y.id]===void 0)continue;let G=N[y.id];for(let X in G)h(G[X].object),delete G[X];delete N[y.id]}}function I(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:f,disableUnusedAttributes:w}}function l1(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==sn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==bn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==un&&!I)}function l(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:A}}function h1(r){let e=this,t=null,n=0,i=!1,s=!1,o=new En,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!f)s?h(null):c();else{let w=s?0:n,b=w*4,_=m.clippingState||null;l.value=_,_=h(g,p,b,d);for(let S=0;S!==b;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=d+x*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function u1(r){let e=new WeakMap;function t(o,a){return a===sa?o.mapping=Ui:a===oa&&(o.mapping=Ni),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===oa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Po(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Rr=4,Bu=[.125,.215,.35,.446,.526,.582],zi=20,xc=new Di,ku=new v,_c=null,vc=0,yc=0,Mc=!1,ki=(1+Math.sqrt(5))/2,Cr=1/ki,zu=[new F(-ki,Cr,0),new F(ki,Cr,0),new F(-Cr,0,ki),new F(Cr,0,ki),new F(0,ki,-Cr),new F(0,ki,Cr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],f1=new F,Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=f1}=s;_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,vc,yc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Sr,format:sn,colorSpace:Ei,depthBuffer:!1},i=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(s)),this._blurMaterial=p1(s,e,t)}return i}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,xc)}_sceneToCubeUV(e,t,n,i,s){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new si({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),f=new Bt(new oi,x),m=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,m=!0):(x.color.copy(ku),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let S=this._cubeSize;Xa(i,_*S,b>2?S:0,S,S),u.setRenderTarget(i),m&&u.render(f,l),u.render(e,l)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ui||e.mapping===Ni;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Xa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,xc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zu[(i-s-1)%zu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Bt(this._lodPlanes[i],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zi-1),x=s/g,f=isFinite(s)?1+Math.floor(h*x):zi;f>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${zi}`);let m=[],w=0;for(let P=0;P<zi;++P){let I=P/x,M=Math.exp(-I*I/2);m.push(M),P===0?w+=M:P<f&&(w+=2*M)}for(let P=0;P<m.length;P++)m[P]=m[P]/w;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;let _=this._sizeLods[i],S=3*_*(i>b-Rr?i-b+Rr:0),A=4*(this._cubeSize-_);Xa(t,S,A,3*_,2*_),l.setRenderTarget(t),l.render(u,xc)}};function d1(r){let e=[],t=[],n=[],i=r,s=r-Rr+1+Bu.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Rr?l=Bu[o-r+Rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,f=2,m=1,w=new Float32Array(x*g*d),b=new Float32Array(f*g*d),_=new Float32Array(m*g*d);for(let A=0;A<d;A++){let P=A%3*2/3-1,I=A>2?0:-1,M=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];w.set(M,x*g*A),b.set(p,f*g*A);let y=[A,A,A,A,A,A];_.set(y,m*g*A)}let S=new Rt;S.setAttribute("position",new wt(w,x)),S.setAttribute("uv",new wt(b,f)),S.setAttribute("faceIndex",new wt(_,m)),e.push(S),i>Rr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(r,e,t){let n=new An(r,e,t);return n.texture.mapping=Us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function p1(r,e,t){let n=new Float32Array(zi),i=new F(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Hu(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Gu(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m1(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sa||l===oa,h=l===Ui||l===Ni;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ya(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Ya(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function g1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function x1(r,e,t,n){let i={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],r.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let b=0,_=w.length;b<_;b+=3){let S=w[b+0],A=w[b+1],P=w[b+2];p.push(S,A,A,P,P,S)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,_=w.length/3-1;b<_;b+=3){let S=b+0,A=b+1,P=b+2;p.push(S,A,A,P,P,S)}}else return;let f=new(uc(p)?os:Ai)(p,1);f.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,f)}function h(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _1(r,e,t){let n;function i(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){r.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,p*o,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,g);let f=0;for(let m=0;m<g;m++)f+=d[m];t.update(f,n,1)}function u(p,d,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],x[m]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=d[w]*x[w];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function y1(r,e,t){let n=new WeakMap,i=new lt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*u),P=new is(A,_,S,u);P.type=un,P.needsUpdate=!0;let I=b*4;for(let y=0;y<u;y++){let E=f[y],N=m[y],G=w[y],X=_*S*4*y;for(let W=0;W<E.count;W++){let U=W*I;d===!0&&(i.fromBufferAttribute(E,W),A[X+U+0]=i.x,A[X+U+1]=i.y,A[X+U+2]=i.z,A[X+U+3]=0),g===!0&&(i.fromBufferAttribute(N,W),A[X+U+4]=i.x,A[X+U+5]=i.y,A[X+U+6]=i.z,A[X+U+7]=0),x===!0&&(i.fromBufferAttribute(G,W),A[X+U+8]=i.x,A[X+U+9]=i.y,A[X+U+10]=i.z,A[X+U+11]=G.itemSize===4?i.w:1)}}p={count:u,texture:P,size:new we(_,S)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:s}}function M1(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cf=new Nt,Wu=new ms(1,1),hf=new is,uf=new Ro,ff=new ls,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function Pr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Xu[i];if(s===void 0&&(s=new Float32Array(i),Xu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Lt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ja(r,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function b1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function T1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),Lt(t,e)}}function w1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),Lt(t,e)}}function S1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),Lt(t,e)}}function E1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Ju.set(n),r.uniformMatrix2fv(this.addr,!1,Ju),Lt(t,n)}}function A1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Zu.set(n),r.uniformMatrix3fv(this.addr,!1,Zu),Lt(t,n)}}function C1(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Yu.set(n),r.uniformMatrix4fv(this.addr,!1,Yu),Lt(t,n)}}function R1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function I1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),Lt(t,e)}}function P1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),Lt(t,e)}}function L1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),Lt(t,e)}}function D1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function U1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),Lt(t,e)}}function N1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),Lt(t,e)}}function F1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),Lt(t,e)}}function O1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Wu.compareFunction=ac,s=Wu):s=cf,t.setTexture2D(e||s,i)}function B1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||uf,i)}function k1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ff,i)}function z1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hf,i)}function V1(r){switch(r){case 5126:return b1;case 35664:return T1;case 35665:return w1;case 35666:return S1;case 35674:return E1;case 35675:return A1;case 35676:return C1;case 5124:case 35670:return R1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return U1;case 36295:return N1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return z1}}function H1(r,e){r.uniform1fv(this.addr,e)}function G1(r,e){let t=Pr(e,this.size,2);r.uniform2fv(this.addr,t)}function W1(r,e){let t=Pr(e,this.size,3);r.uniform3fv(this.addr,t)}function X1(r,e){let t=Pr(e,this.size,4);r.uniform4fv(this.addr,t)}function q1(r,e){let t=Pr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Y1(r,e){let t=Pr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Z1(r,e){let t=Pr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function J1(r,e){r.uniform1iv(this.addr,e)}function $1(r,e){r.uniform2iv(this.addr,e)}function K1(r,e){r.uniform3iv(this.addr,e)}function j1(r,e){r.uniform4iv(this.addr,e)}function Q1(r,e){r.uniform1uiv(this.addr,e)}function eg(r,e){r.uniform2uiv(this.addr,e)}function tg(r,e){r.uniform3uiv(this.addr,e)}function ng(r,e){r.uniform4uiv(this.addr,e)}function ig(r,e,t){let n=this.cache,i=e.length,s=Ja(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||cf,s[o])}function rg(r,e,t){let n=this.cache,i=e.length,s=Ja(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||uf,s[o])}function sg(r,e,t){let n=this.cache,i=e.length,s=Ja(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ff,s[o])}function og(r,e,t){let n=this.cache,i=e.length,s=Ja(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||hf,s[o])}function ag(r){switch(r){case 5126:return H1;case 35664:return G1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return K1;case 35669:case 35673:return j1;case 5125:return Q1;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return og}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V1(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function $u(r,e){r.seq.push(e),r.map[e.id]=e}function lg(r,e,t){let n=r.name,i=n.length;for(bc.lastIndex=0;;){let s=bc.exec(n),o=bc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){$u(t,c===void 0?new Tc(a,r,e):new wc(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Sc(a),$u(t,u)),t=u}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);lg(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ku(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var cg=37297,hg=0;function ug(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ju=new Ke;function fg(r){ot._getMatrix(ju,ot.workingColorSpace,r);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case es:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Qu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ug(r.getShaderSource(e),a)}else return s}function dg(r,e){let t=fg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pg(r,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case fu:t="ACESFilmic";break;case pu:t="AgX";break;case mu:t="Neutral";break;case du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qa=new F;function mg(){ot.getLuminanceCoefficients(qa);let r=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function xg(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _g(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function zs(r){return r!==""}function ef(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(r){return r.replace(vg,Mg)}var yg=new Map;function Mg(r,e){let t=et[e];if(t===void 0){let n=yg.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ec(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(r){return r.replace(bg,Tg)}function Tg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wg(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ui:case Ni:e="ENVMAP_TYPE_CUBE";break;case Us:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Eg(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ni&&(e="ENVMAP_MODE_REFRACTION"),e}function Ag(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ra:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function Cg(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rg(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wg(t),c=Sg(t),h=Eg(t),u=Ag(t),p=Cg(t),d=gg(t),g=xg(s),x=i.createProgram(),f,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`)):(f=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),m=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?et.tonemapping_pars_fragment:"",t.toneMapping!==qn?pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,dg("linearToOutputTexel",t.outputColorSpace),mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),o=Ec(o),o=ef(o,t),o=tf(o,t),a=Ec(a),a=ef(a,t),a=tf(a,t),o=nf(o),a=nf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+f+o,_=w+m+a,S=Ku(i,i.VERTEX_SHADER,b),A=Ku(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(E){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",G=i.getShaderInfoLog(S)||"",X=i.getShaderInfoLog(A)||"",W=N.trim(),U=G.trim(),k=X.trim(),C=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(C=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,S,A);else{let z=Qu(i,S,"vertex"),V=Qu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+z+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(U===""||k==="")&&(B=!1);B&&(E.diagnostics={runnable:C,programLog:W,vertexShader:{log:U,prefix:f},fragmentShader:{log:k,prefix:m}})}i.deleteShader(S),i.deleteShader(A),I=new Ir(i,x),M=_g(i,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,cg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var Ig=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=Ig++,this.code=e,this.usedTimes=0}};function Pg(r,e,t,n,i,s,o){let a=new ss,l=new Ac,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,y,E,N,G){let X=N.fog,W=G.geometry,U=M.isMeshStandardMaterial?N.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),C=k&&k.mapping===Us?k.image.height:null,B=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,V=z!==void 0?z.length:0,ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let oe,re,pe,q;if(B){let ct=In[B];oe=ct.vertexShader,re=ct.fragmentShader}else oe=M.vertexShader,re=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let J=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),xe=G.isInstancedMesh===!0,he=G.isBatchedMesh===!0,Se=!!M.map,K=!!M.matcap,L=!!k,ae=!!M.aoMap,O=!!M.lightMap,Q=!!M.bumpMap,j=!!M.normalMap,de=!!M.displacementMap,ce=!!M.emissiveMap,ge=!!M.metalnessMap,Xe=!!M.roughnessMap,Ve=M.anisotropy>0,D=M.clearcoat>0,T=M.dispersion>0,$=M.iridescence>0,ie=M.sheen>0,fe=M.transmission>0,se=Ve&&!!M.anisotropyMap,De=D&&!!M.clearcoatMap,Me=D&&!!M.clearcoatNormalMap,Ue=D&&!!M.clearcoatRoughnessMap,Be=$&&!!M.iridescenceMap,_e=$&&!!M.iridescenceThicknessMap,Ie=ie&&!!M.sheenColorMap,Ze=ie&&!!M.sheenRoughnessMap,He=!!M.specularMap,Ce=!!M.specularColorMap,Qe=!!M.specularIntensityMap,H=fe&&!!M.transmissionMap,be=fe&&!!M.thicknessMap,Ee=!!M.gradientMap,Ne=!!M.alphaMap,ve=M.alphaTest>0,ue=!!M.alphaHash,ke=!!M.extensions,$e=qn;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=r.toneMapping);let gt={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:re,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&G._colorsTexture!==null,instancing:xe,instancingColor:xe&&G.instanceColor!==null,instancingMorph:xe&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ei,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:K,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:O,bumpMap:Q,normalMap:j,displacementMap:p&&de,emissiveMap:ce,normalMapObjectSpace:j&&M.normalMapType===yu,normalMapTangentSpace:j&&M.normalMapType===Ga,metalnessMap:ge,roughnessMap:Xe,anisotropy:Ve,anisotropyMap:se,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ue,dispersion:T,iridescence:$,iridescenceMap:Be,iridescenceThicknessMap:_e,sheen:ie,sheenColorMap:Ie,sheenRoughnessMap:Ze,specularMap:He,specularColorMap:Ce,specularIntensityMap:Qe,transmission:fe,transmissionMap:H,thicknessMap:be,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===wi&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ve,alphaHash:ue,combine:M.combine,mapUv:Se&&x(M.map.channel),aoMapUv:ae&&x(M.aoMap.channel),lightMapUv:O&&x(M.lightMap.channel),bumpMapUv:Q&&x(M.bumpMap.channel),normalMapUv:j&&x(M.normalMap.channel),displacementMapUv:de&&x(M.displacementMap.channel),emissiveMapUv:ce&&x(M.emissiveMap.channel),metalnessMapUv:ge&&x(M.metalnessMap.channel),roughnessMapUv:Xe&&x(M.roughnessMap.channel),anisotropyMapUv:se&&x(M.anisotropyMap.channel),clearcoatMapUv:De&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(M.sheenRoughnessMap.channel),specularMapUv:He&&x(M.specularMap.channel),specularColorMapUv:Ce&&x(M.specularColorMap.channel),specularIntensityMapUv:Qe&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:be&&x(M.thicknessMap.channel),alphaMapUv:Ne&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(j||Ve),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(Se||Ne),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:$e,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)y.push(E),y.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(w(y,M),b(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],E;if(y){let N=In[y];E=Pu.clone(N.uniforms)}else E=M.uniforms;return E}function S(M,y){let E;for(let N=0,G=h.length;N<G;N++){let X=h[N];if(X.cacheKey===y){E=X,++E.usedTimes;break}}return E===void 0&&(E=new Rg(r,y,M,s),h.push(E)),E}function A(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function I(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:I}}function Lg(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Dg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function of(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,p,d,g,x,f){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},r[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),e++,m}function a(u,p,d,g,x,f){let m=o(u,p,d,g,x,f);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,p,d,g,x,f){let m=o(u,p,d,g,x,f);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,p){t.length>1&&t.sort(u||Dg),n.length>1&&n.sort(p||sf),i.length>1&&i.sort(p||sf)}function h(){for(let u=e,p=r.length;u<p;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Ug(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new of,r.set(n,[o])):i>=s.length?(o=new of,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ng(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new v};break;case"SpotLight":t={position:new F,direction:new F,color:new v,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new v,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new v,groundColor:new v};break;case"RectAreaLight":t={color:new v,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function Fg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Og=0;function Bg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function kg(r){let e=new Ng,t=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,s=new tt,o=new tt;function a(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,f=0,m=0,w=0,b=0,_=0,S=0,A=0,P=0;c.sort(Bg);for(let M=0,y=c.length;M<y;M++){let E=c[M],N=E.color,G=E.intensity,X=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*G,u+=N.g*G,p+=N.b*G;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],G);P++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,C=t.get(E);C.shadowIntensity=k.intensity,C.shadowBias=k.bias,C.shadowNormalBias=k.normalBias,C.shadowRadius=k.radius,C.shadowMapSize=k.mapSize,n.directionalShadow[d]=C,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=E.shadow.matrix,w++}n.directional[d]=U,d++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(N).multiplyScalar(G),U.distance=X,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[x]=U;let k=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,k.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[x]=k.matrix,E.castShadow){let C=t.get(E);C.shadowIntensity=k.intensity,C.shadowBias=k.bias,C.shadowNormalBias=k.normalBias,C.shadowRadius=k.radius,C.shadowMapSize=k.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=W,_++}x++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(N).multiplyScalar(G),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=U,f++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let k=E.shadow,C=t.get(E);C.shadowIntensity=k.intensity,C.shadowBias=k.bias,C.shadowNormalBias=k.normalBias,C.shadowRadius=k.radius,C.shadowMapSize=k.mapSize,C.shadowCameraNear=k.camera.near,C.shadowCameraFar=k.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(G),U.groundColor.copy(E.groundColor).multiplyScalar(G),n.hemi[m]=U,m++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==f||I.hemiLength!==m||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=f,I.hemiLength=m,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=P,n.version=Og++)}function l(c,h){let u=0,p=0,d=0,g=0,x=0,f=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),d++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),o.identity(),s.copy(b.matrixWorld),s.premultiply(f),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function af(r){let e=new kg(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function zg(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new af(r),e.set(i,[a])):s>=o.length?(a=new af(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gg(r,e,t){let n=new xr,i=new we,s=new we,o=new lt,a=new Oo({depthPacking:vu}),l=new Bo,c={},h=t.maxTextureSize,u={[Vn]:Yt,[Yt]:Vn,[Zt]:Zt},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Vg,fragmentShader:Hg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(A,P,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Xn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=m!==Rn&&this.type===Rn,X=m===Rn&&this.type!==Rn;for(let W=0,U=A.length;W<U;W++){let k=A[W],C=k.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let B=C.getFrameExtents();if(i.multiply(B),s.copy(C.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/B.x),i.x=s.x*B.x,C.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/B.y),i.y=s.y*B.y,C.mapSize.y=s.y)),C.map===null||G===!0||X===!0){let V=this.type!==Rn?{minFilter:$t,magFilter:$t}:{};C.map!==null&&C.map.dispose(),C.map=new An(i.x,i.y,V),C.map.texture.name=k.name+".shadowMap",C.camera.updateProjectionMatrix()}r.setRenderTarget(C.map),r.clear();let z=C.getViewportCount();for(let V=0;V<z;V++){let ne=C.getViewport(V);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(o),C.updateMatrices(k,V),n=C.getFrustum(),_(P,I,C.camera,k,this.type)}C.isPointLightShadow!==!0&&this.type===Rn&&w(C,I),C.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(M,y,E)};function w(A,P){let I=e.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(i.x,i.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(P,null,I,p,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(P,null,I,d,x,null)}function b(A,P,I,M){let y=null,E=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)y=E;else if(y=I.isPointLight===!0?l:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let N=y.uuid,G=P.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let W=X[G];W===void 0&&(W=y.clone(),X[G]=W,P.addEventListener("dispose",S)),y=W}if(y.visible=P.visible,y.wireframe=P.wireframe,M===Rn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=r.properties.get(y);N.light=I}return y}function _(A,P,I,M,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Rn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let G=e.update(A),X=A.material;if(Array.isArray(X)){let W=G.groups;for(let U=0,k=W.length;U<k;U++){let C=W[U],B=X[C.materialIndex];if(B&&B.visible){let z=b(A,B,M,y);A.onBeforeShadow(r,A,P,I,G,z,C),r.renderBufferDirect(I,null,G,z,A,C),A.onAfterShadow(r,A,P,I,G,z,C)}}}else if(X.visible){let W=b(A,X,M,y);A.onBeforeShadow(r,A,P,I,G,W,null),r.renderBufferDirect(I,null,G,W,A,null),A.onAfterShadow(r,A,P,I,G,W,null)}}let N=A.children;for(let G=0,X=N.length;G<X;G++)_(N[G],P,I,M,y)}function S(A){A.target.removeEventListener("dispose",S);for(let I in c){let M=c[I],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Wg={[Ko]:jo,[Qo]:na,[ea]:ia,[Si]:ta,[jo]:Ko,[na]:Qo,[ia]:ea,[ta]:Si};function Xg(r,e){function t(){let H=!1,be=new lt,Ee=null,Ne=new lt(0,0,0,0);return{setMask:function(ve){Ee!==ve&&!H&&(r.colorMask(ve,ve,ve,ve),Ee=ve)},setLocked:function(ve){H=ve},setClear:function(ve,ue,ke,$e,gt){gt===!0&&(ve*=$e,ue*=$e,ke*=$e),be.set(ve,ue,ke,$e),Ne.equals(be)===!1&&(r.clearColor(ve,ue,ke,$e),Ne.copy(be))},reset:function(){H=!1,Ee=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,be=!1,Ee=null,Ne=null,ve=null;return{setReversed:function(ue){if(be!==ue){let ke=e.get("EXT_clip_control");ue?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),be=ue;let $e=ve;ve=null,this.setClear($e)}},getReversed:function(){return be},setTest:function(ue){ue?J(r.DEPTH_TEST):le(r.DEPTH_TEST)},setMask:function(ue){Ee!==ue&&!H&&(r.depthMask(ue),Ee=ue)},setFunc:function(ue){if(be&&(ue=Wg[ue]),Ne!==ue){switch(ue){case Ko:r.depthFunc(r.NEVER);break;case jo:r.depthFunc(r.ALWAYS);break;case Qo:r.depthFunc(r.LESS);break;case Si:r.depthFunc(r.LEQUAL);break;case ea:r.depthFunc(r.EQUAL);break;case ta:r.depthFunc(r.GEQUAL);break;case na:r.depthFunc(r.GREATER);break;case ia:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ne=ue}},setLocked:function(ue){H=ue},setClear:function(ue){ve!==ue&&(be&&(ue=1-ue),r.clearDepth(ue),ve=ue)},reset:function(){H=!1,Ee=null,Ne=null,ve=null,be=!1}}}function i(){let H=!1,be=null,Ee=null,Ne=null,ve=null,ue=null,ke=null,$e=null,gt=null;return{setTest:function(ct){H||(ct?J(r.STENCIL_TEST):le(r.STENCIL_TEST))},setMask:function(ct){be!==ct&&!H&&(r.stencilMask(ct),be=ct)},setFunc:function(ct,Ln,Sn){(Ee!==ct||Ne!==Ln||ve!==Sn)&&(r.stencilFunc(ct,Ln,Sn),Ee=ct,Ne=Ln,ve=Sn)},setOp:function(ct,Ln,Sn){(ue!==ct||ke!==Ln||$e!==Sn)&&(r.stencilOp(ct,Ln,Sn),ue=ct,ke=Ln,$e=Sn)},setLocked:function(ct){H=ct},setClear:function(ct){gt!==ct&&(r.clearStencil(ct),gt=ct)},reset:function(){H=!1,be=null,Ee=null,Ne=null,ve=null,ue=null,ke=null,$e=null,gt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,x=!1,f=null,m=null,w=null,b=null,_=null,S=null,A=null,P=new v(0,0,0),I=0,M=!1,y=null,E=null,N=null,G=null,X=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,C=r.getParameter(r.VERSION);C.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(C)[1]),U=k>=1):C.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),U=k>=2);let B=null,z={},V=r.getParameter(r.SCISSOR_BOX),ne=r.getParameter(r.VIEWPORT),oe=new lt().fromArray(V),re=new lt().fromArray(ne);function pe(H,be,Ee,Ne){let ve=new Uint8Array(4),ue=r.createTexture();r.bindTexture(H,ue),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ke=0;ke<Ee;ke++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(be,0,r.RGBA,1,1,Ne,0,r.RGBA,r.UNSIGNED_BYTE,ve):r.texImage2D(be+ke,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ve);return ue}let q={};q[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(r.DEPTH_TEST),o.setFunc(Si),Q(!1),j(Jl),J(r.CULL_FACE),ae(Xn);function J(H){h[H]!==!0&&(r.enable(H),h[H]=!0)}function le(H){h[H]!==!1&&(r.disable(H),h[H]=!1)}function xe(H,be){return u[H]!==be?(r.bindFramebuffer(H,be),u[H]=be,H===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=be),H===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=be),!0):!1}function he(H,be){let Ee=d,Ne=!1;if(H){Ee=p.get(be),Ee===void 0&&(Ee=[],p.set(be,Ee));let ve=H.textures;if(Ee.length!==ve.length||Ee[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,ke=ve.length;ue<ke;ue++)Ee[ue]=r.COLOR_ATTACHMENT0+ue;Ee.length=ve.length,Ne=!0}}else Ee[0]!==r.BACK&&(Ee[0]=r.BACK,Ne=!0);Ne&&r.drawBuffers(Ee)}function Se(H){return g!==H?(r.useProgram(H),g=H,!0):!1}let K={[ri]:r.FUNC_ADD,[Wh]:r.FUNC_SUBTRACT,[Xh]:r.FUNC_REVERSE_SUBTRACT};K[qh]=r.MIN,K[Yh]=r.MAX;let L={[Zh]:r.ZERO,[Jh]:r.ONE,[$h]:r.SRC_COLOR,[bo]:r.SRC_ALPHA,[nu]:r.SRC_ALPHA_SATURATE,[eu]:r.DST_COLOR,[jh]:r.DST_ALPHA,[Kh]:r.ONE_MINUS_SRC_COLOR,[To]:r.ONE_MINUS_SRC_ALPHA,[tu]:r.ONE_MINUS_DST_COLOR,[Qh]:r.ONE_MINUS_DST_ALPHA,[iu]:r.CONSTANT_COLOR,[ru]:r.ONE_MINUS_CONSTANT_COLOR,[su]:r.CONSTANT_ALPHA,[ou]:r.ONE_MINUS_CONSTANT_ALPHA};function ae(H,be,Ee,Ne,ve,ue,ke,$e,gt,ct){if(H===Xn){x===!0&&(le(r.BLEND),x=!1);return}if(x===!1&&(J(r.BLEND),x=!0),H!==Gh){if(H!==f||ct!==M){if((m!==ri||_!==ri)&&(r.blendEquation(r.FUNC_ADD),m=ri,_=ri),ct)switch(H){case wi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ds:r.blendFunc(r.ONE,r.ONE);break;case Kl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case jl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case wi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}w=null,b=null,S=null,A=null,P.set(0,0,0),I=0,f=H,M=ct}return}ve=ve||be,ue=ue||Ee,ke=ke||Ne,(be!==m||ve!==_)&&(r.blendEquationSeparate(K[be],K[ve]),m=be,_=ve),(Ee!==w||Ne!==b||ue!==S||ke!==A)&&(r.blendFuncSeparate(L[Ee],L[Ne],L[ue],L[ke]),w=Ee,b=Ne,S=ue,A=ke),($e.equals(P)===!1||gt!==I)&&(r.blendColor($e.r,$e.g,$e.b,gt),P.copy($e),I=gt),f=H,M=!1}function O(H,be){H.side===Zt?le(r.CULL_FACE):J(r.CULL_FACE);let Ee=H.side===Yt;be&&(Ee=!Ee),Q(Ee),H.blending===wi&&H.transparent===!1?ae(Xn):ae(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ne=H.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ce(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):le(r.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){y!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),y=H)}function j(H){H!==Vh?(J(r.CULL_FACE),H!==E&&(H===Jl?r.cullFace(r.BACK):H===Hh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):le(r.CULL_FACE),E=H}function de(H){H!==N&&(U&&r.lineWidth(H),N=H)}function ce(H,be,Ee){H?(J(r.POLYGON_OFFSET_FILL),(G!==be||X!==Ee)&&(r.polygonOffset(be,Ee),G=be,X=Ee)):le(r.POLYGON_OFFSET_FILL)}function ge(H){H?J(r.SCISSOR_TEST):le(r.SCISSOR_TEST)}function Xe(H){H===void 0&&(H=r.TEXTURE0+W-1),B!==H&&(r.activeTexture(H),B=H)}function Ve(H,be,Ee){Ee===void 0&&(B===null?Ee=r.TEXTURE0+W-1:Ee=B);let Ne=z[Ee];Ne===void 0&&(Ne={type:void 0,texture:void 0},z[Ee]=Ne),(Ne.type!==H||Ne.texture!==be)&&(B!==Ee&&(r.activeTexture(Ee),B=Ee),r.bindTexture(H,be||q[H]),Ne.type=H,Ne.texture=be)}function D(){let H=z[B];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{r.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{r.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{r.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{r.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{r.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{r.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{r.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{r.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{r.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(H){oe.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),oe.copy(H))}function Ze(H){re.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),re.copy(H))}function He(H,be){let Ee=c.get(be);Ee===void 0&&(Ee=new WeakMap,c.set(be,Ee));let Ne=Ee.get(H);Ne===void 0&&(Ne=r.getUniformBlockIndex(be,H.name),Ee.set(H,Ne))}function Ce(H,be){let Ne=c.get(be).get(H);l.get(be)!==Ne&&(r.uniformBlockBinding(be,Ne,H.__bindingPointIndex),l.set(be,Ne))}function Qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},B=null,z={},u={},p=new WeakMap,d=[],g=null,x=!1,f=null,m=null,w=null,b=null,_=null,S=null,A=null,P=new v(0,0,0),I=0,M=!1,y=null,E=null,N=null,G=null,X=null,oe.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:le,bindFramebuffer:xe,drawBuffers:he,useProgram:Se,setBlending:ae,setMaterial:O,setFlipSided:Q,setCullFace:j,setLineWidth:de,setPolygonOffset:ce,setScissorTest:ge,activeTexture:Xe,bindTexture:Ve,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:Be,texImage3D:_e,updateUBOMapping:He,uniformBlockBinding:Ce,texStorage2D:Me,texStorage3D:Ue,texSubImage2D:ie,texSubImage3D:fe,compressedTexSubImage2D:se,compressedTexSubImage3D:De,scissor:Ie,viewport:Ze,reset:Qe}}function qg(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return d?new OffscreenCanvas(D,T):ns("canvas")}function x(D,T,$){let ie=1,fe=Ve(D);if((fe.width>$||fe.height>$)&&(ie=$/Math.max(fe.width,fe.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let se=Math.floor(ie*fe.width),De=Math.floor(ie*fe.height);u===void 0&&(u=g(se,De));let Me=T?g(se,De):u;return Me.width=se,Me.height=De,Me.getContext("2d").drawImage(D,0,0,se,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+se+"x"+De+")."),Me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),D;return D}function f(D){return D.generateMipmaps}function m(D){r.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(D,T,$,ie,fe=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let se=T;if(T===r.RED&&($===r.FLOAT&&(se=r.R32F),$===r.HALF_FLOAT&&(se=r.R16F),$===r.UNSIGNED_BYTE&&(se=r.R8)),T===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.R8UI),$===r.UNSIGNED_SHORT&&(se=r.R16UI),$===r.UNSIGNED_INT&&(se=r.R32UI),$===r.BYTE&&(se=r.R8I),$===r.SHORT&&(se=r.R16I),$===r.INT&&(se=r.R32I)),T===r.RG&&($===r.FLOAT&&(se=r.RG32F),$===r.HALF_FLOAT&&(se=r.RG16F),$===r.UNSIGNED_BYTE&&(se=r.RG8)),T===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RG8UI),$===r.UNSIGNED_SHORT&&(se=r.RG16UI),$===r.UNSIGNED_INT&&(se=r.RG32UI),$===r.BYTE&&(se=r.RG8I),$===r.SHORT&&(se=r.RG16I),$===r.INT&&(se=r.RG32I)),T===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RGB8UI),$===r.UNSIGNED_SHORT&&(se=r.RGB16UI),$===r.UNSIGNED_INT&&(se=r.RGB32UI),$===r.BYTE&&(se=r.RGB8I),$===r.SHORT&&(se=r.RGB16I),$===r.INT&&(se=r.RGB32I)),T===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(se=r.RGBA16UI),$===r.UNSIGNED_INT&&(se=r.RGBA32UI),$===r.BYTE&&(se=r.RGBA8I),$===r.SHORT&&(se=r.RGBA16I),$===r.INT&&(se=r.RGBA32I)),T===r.RGB&&($===r.UNSIGNED_INT_5_9_9_9_REV&&(se=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(se=r.R11F_G11F_B10F)),T===r.RGBA){let De=fe?es:ot.getTransfer(ie);$===r.FLOAT&&(se=r.RGBA32F),$===r.HALF_FLOAT&&(se=r.RGBA16F),$===r.UNSIGNED_BYTE&&(se=De===ut?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(se=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(se=r.RGB5_A1)}return(se===r.R16F||se===r.R32F||se===r.RG16F||se===r.RG32F||se===r.RGBA16F||se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(D,T){let $;return D?T===null||T===fi||T===Er?$=r.DEPTH24_STENCIL8:T===un?$=r.DEPTH32F_STENCIL8:T===wr&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Er?$=r.DEPTH_COMPONENT24:T===un?$=r.DEPTH_COMPONENT32F:T===wr&&($=r.DEPTH_COMPONENT16),$}function S(D,T){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==$t&&D.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){let T=D.target;T.removeEventListener("dispose",A),I(T),T.isVideoTexture&&h.delete(T)}function P(D){let T=D.target;T.removeEventListener("dispose",P),y(T)}function I(D){let T=n.get(D);if(T.__webglInit===void 0)return;let $=D.source,ie=p.get($);if(ie){let fe=ie[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(D),Object.keys(ie).length===0&&p.delete($)}n.remove(D)}function M(D){let T=n.get(D);r.deleteTexture(T.__webglTexture);let $=D.source,ie=p.get($);delete ie[T.__cacheKey],o.memory.textures--}function y(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let fe=0;fe<T.__webglFramebuffer[ie].length;fe++)r.deleteFramebuffer(T.__webglFramebuffer[ie][fe]);else r.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)r.deleteFramebuffer(T.__webglFramebuffer[ie]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=D.textures;for(let ie=0,fe=$.length;ie<fe;ie++){let se=n.get($[ie]);se.__webglTexture&&(r.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove($[ie])}n.remove(D)}let E=0;function N(){E=0}function G(){let D=E;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),E+=1,D}function X(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function W(D,T){let $=n.get(D);if(D.isVideoTexture&&ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,D,T);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+T)}function U(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){q($,D,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+T)}function k(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){q($,D,T);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+T)}function C(D,T){let $=n.get(D);if(D.version>0&&$.__version!==D.version){J($,D,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+T)}let B={[ar]:r.REPEAT,[ii]:r.CLAMP_TO_EDGE,[wo]:r.MIRRORED_REPEAT},z={[$t]:r.NEAREST,[xu]:r.NEAREST_MIPMAP_NEAREST,[Ns]:r.NEAREST_MIPMAP_LINEAR,[vn]:r.LINEAR,[aa]:r.LINEAR_MIPMAP_NEAREST,[ui]:r.LINEAR_MIPMAP_LINEAR},V={[Mu]:r.NEVER,[Au]:r.ALWAYS,[bu]:r.LESS,[ac]:r.LEQUAL,[Tu]:r.EQUAL,[Eu]:r.GEQUAL,[wu]:r.GREATER,[Su]:r.NOTEQUAL};function ne(D,T){if(T.type===un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===aa||T.magFilter===Ns||T.magFilter===ui||T.minFilter===vn||T.minFilter===aa||T.minFilter===Ns||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,B[T.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,B[T.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,B[T.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,z[T.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,z[T.minFilter]),T.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==Ns&&T.minFilter!==ui||T.type===un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function oe(D,T){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));let ie=T.source,fe=p.get(ie);fe===void 0&&(fe={},p.set(ie,fe));let se=X(T);if(se!==D.__cacheKey){fe[se]===void 0&&(fe[se]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,$=!0),fe[se].usedTimes++;let De=fe[D.__cacheKey];De!==void 0&&(fe[D.__cacheKey].usedTimes--,De.usedTimes===0&&M(T)),D.__cacheKey=se,D.__webglTexture=fe[se].texture}return $}function re(D,T,$){return Math.floor(Math.floor(D/$)/T)}function pe(D,T,$,ie){let se=D.updateRanges;if(se.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,$,ie,T.data);else{se.sort((_e,Ie)=>_e.start-Ie.start);let De=0;for(let _e=1;_e<se.length;_e++){let Ie=se[De],Ze=se[_e],He=Ie.start+Ie.count,Ce=re(Ze.start,T.width,4),Qe=re(Ie.start,T.width,4);Ze.start<=He+1&&Ce===Qe&&re(Ze.start+Ze.count-1,T.width,4)===Ce?Ie.count=Math.max(Ie.count,Ze.start+Ze.count-Ie.start):(++De,se[De]=Ze)}se.length=De+1;let Me=r.getParameter(r.UNPACK_ROW_LENGTH),Ue=r.getParameter(r.UNPACK_SKIP_PIXELS),Be=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let _e=0,Ie=se.length;_e<Ie;_e++){let Ze=se[_e],He=Math.floor(Ze.start/4),Ce=Math.ceil(Ze.count/4),Qe=He%T.width,H=Math.floor(He/T.width),be=Ce,Ee=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,H),t.texSubImage2D(r.TEXTURE_2D,0,Qe,H,be,Ee,$,ie,T.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Me),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,Be)}}function q(D,T,$){let ie=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=r.TEXTURE_3D);let fe=oe(D,T),se=T.source;t.bindTexture(ie,D.__webglTexture,r.TEXTURE0+$);let De=n.get(se);if(se.version!==De.__version||fe===!0){t.activeTexture(r.TEXTURE0+$);let Me=ot.getPrimaries(ot.workingColorSpace),Ue=T.colorSpace===Yn?null:ot.getPrimaries(T.colorSpace),Be=T.colorSpace===Yn||Me===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=x(T.image,!1,i.maxTextureSize);_e=Xe(T,_e);let Ie=s.convert(T.format,T.colorSpace),Ze=s.convert(T.type),He=b(T.internalFormat,Ie,Ze,T.colorSpace,T.isVideoTexture);ne(ie,T);let Ce,Qe=T.mipmaps,H=T.isVideoTexture!==!0,be=De.__version===void 0||fe===!0,Ee=se.dataReady,Ne=S(T,_e);if(T.isDepthTexture)He=_(T.format===Ar,T.type),be&&(H?t.texStorage2D(r.TEXTURE_2D,1,He,_e.width,_e.height):t.texImage2D(r.TEXTURE_2D,0,He,_e.width,_e.height,0,Ie,Ze,null));else if(T.isDataTexture)if(Qe.length>0){H&&be&&t.texStorage2D(r.TEXTURE_2D,Ne,He,Qe[0].width,Qe[0].height);for(let ve=0,ue=Qe.length;ve<ue;ve++)Ce=Qe[ve],H?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ie,Ze,Ce.data):t.texImage2D(r.TEXTURE_2D,ve,He,Ce.width,Ce.height,0,Ie,Ze,Ce.data);T.generateMipmaps=!1}else H?(be&&t.texStorage2D(r.TEXTURE_2D,Ne,He,_e.width,_e.height),Ee&&pe(T,_e,Ie,Ze)):t.texImage2D(r.TEXTURE_2D,0,He,_e.width,_e.height,0,Ie,Ze,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,He,Qe[0].width,Qe[0].height,_e.depth);for(let ve=0,ue=Qe.length;ve<ue;ve++)if(Ce=Qe[ve],T.format!==sn)if(Ie!==null)if(H){if(Ee)if(T.layerUpdates.size>0){let ke=gc(Ce.width,Ce.height,T.format,T.type);for(let $e of T.layerUpdates){let gt=Ce.data.subarray($e*ke/Ce.data.BYTES_PER_ELEMENT,($e+1)*ke/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,$e,Ce.width,Ce.height,1,Ie,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,Ce.width,Ce.height,_e.depth,Ie,Ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,He,Ce.width,Ce.height,_e.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ee&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,Ce.width,Ce.height,_e.depth,Ie,Ze,Ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,He,Ce.width,Ce.height,_e.depth,0,Ie,Ze,Ce.data)}else{H&&be&&t.texStorage2D(r.TEXTURE_2D,Ne,He,Qe[0].width,Qe[0].height);for(let ve=0,ue=Qe.length;ve<ue;ve++)Ce=Qe[ve],T.format!==sn?Ie!==null?H?Ee&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ie,Ce.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,He,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Ce.width,Ce.height,Ie,Ze,Ce.data):t.texImage2D(r.TEXTURE_2D,ve,He,Ce.width,Ce.height,0,Ie,Ze,Ce.data)}else if(T.isDataArrayTexture)if(H){if(be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,He,_e.width,_e.height,_e.depth),Ee)if(T.layerUpdates.size>0){let ve=gc(_e.width,_e.height,T.format,T.type);for(let ue of T.layerUpdates){let ke=_e.data.subarray(ue*ve/_e.data.BYTES_PER_ELEMENT,(ue+1)*ve/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ue,_e.width,_e.height,1,Ie,Ze,ke)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ie,Ze,_e.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,He,_e.width,_e.height,_e.depth,0,Ie,Ze,_e.data);else if(T.isData3DTexture)H?(be&&t.texStorage3D(r.TEXTURE_3D,Ne,He,_e.width,_e.height,_e.depth),Ee&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ie,Ze,_e.data)):t.texImage3D(r.TEXTURE_3D,0,He,_e.width,_e.height,_e.depth,0,Ie,Ze,_e.data);else if(T.isFramebufferTexture){if(be)if(H)t.texStorage2D(r.TEXTURE_2D,Ne,He,_e.width,_e.height);else{let ve=_e.width,ue=_e.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(r.TEXTURE_2D,ke,He,ve,ue,0,Ie,Ze,null),ve>>=1,ue>>=1}}else if(Qe.length>0){if(H&&be){let ve=Ve(Qe[0]);t.texStorage2D(r.TEXTURE_2D,Ne,He,ve.width,ve.height)}for(let ve=0,ue=Qe.length;ve<ue;ve++)Ce=Qe[ve],H?Ee&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Ie,Ze,Ce):t.texImage2D(r.TEXTURE_2D,ve,He,Ie,Ze,Ce);T.generateMipmaps=!1}else if(H){if(be){let ve=Ve(_e);t.texStorage2D(r.TEXTURE_2D,Ne,He,ve.width,ve.height)}Ee&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ie,Ze,_e)}else t.texImage2D(r.TEXTURE_2D,0,He,Ie,Ze,_e);f(T)&&m(ie),De.__version=se.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function J(D,T,$){if(T.image.length!==6)return;let ie=oe(D,T),fe=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+$);let se=n.get(fe);if(fe.version!==se.__version||ie===!0){t.activeTexture(r.TEXTURE0+$);let De=ot.getPrimaries(ot.workingColorSpace),Me=T.colorSpace===Yn?null:ot.getPrimaries(T.colorSpace),Ue=T.colorSpace===Yn||De===Me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Be=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let ue=0;ue<6;ue++)!Be&&!_e?Ie[ue]=x(T.image[ue],!0,i.maxCubemapSize):Ie[ue]=_e?T.image[ue].image:T.image[ue],Ie[ue]=Xe(T,Ie[ue]);let Ze=Ie[0],He=s.convert(T.format,T.colorSpace),Ce=s.convert(T.type),Qe=b(T.internalFormat,He,Ce,T.colorSpace),H=T.isVideoTexture!==!0,be=se.__version===void 0||ie===!0,Ee=fe.dataReady,Ne=S(T,Ze);ne(r.TEXTURE_CUBE_MAP,T);let ve;if(Be){H&&be&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,Qe,Ze.width,Ze.height);for(let ue=0;ue<6;ue++){ve=Ie[ue].mipmaps;for(let ke=0;ke<ve.length;ke++){let $e=ve[ke];T.format!==sn?He!==null?H?Ee&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke,0,0,$e.width,$e.height,He,$e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke,Qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke,0,0,$e.width,$e.height,He,Ce,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke,Qe,$e.width,$e.height,0,He,Ce,$e.data)}}}else{if(ve=T.mipmaps,H&&be){ve.length>0&&Ne++;let ue=Ve(Ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,Qe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(_e){H?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie[ue].width,Ie[ue].height,He,Ce,Ie[ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Ie[ue].width,Ie[ue].height,0,He,Ce,Ie[ue].data);for(let ke=0;ke<ve.length;ke++){let gt=ve[ke].image[ue].image;H?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke+1,0,0,gt.width,gt.height,He,Ce,gt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke+1,Qe,gt.width,gt.height,0,He,Ce,gt.data)}}else{H?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,He,Ce,Ie[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,He,Ce,Ie[ue]);for(let ke=0;ke<ve.length;ke++){let $e=ve[ke];H?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke+1,0,0,He,Ce,$e.image[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ke+1,Qe,He,Ce,$e.image[ue])}}}f(T)&&m(r.TEXTURE_CUBE_MAP),se.__version=fe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function le(D,T,$,ie,fe,se){let De=s.convert($.format,$.colorSpace),Me=s.convert($.type),Ue=b($.internalFormat,De,Me,$.colorSpace),Be=n.get(T),_e=n.get($);if(_e.__renderTarget=T,!Be.__hasExternalTextures){let Ie=Math.max(1,T.width>>se),Ze=Math.max(1,T.height>>se);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,se,Ue,Ie,Ze,T.depth,0,De,Me,null):t.texImage2D(fe,se,Ue,Ie,Ze,0,De,Me,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),ce(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ie,fe,_e.__webglTexture,0,de(T)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ie,fe,_e.__webglTexture,se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(D,T,$){if(r.bindRenderbuffer(r.RENDERBUFFER,D),T.depthBuffer){let ie=T.depthTexture,fe=ie&&ie.isDepthTexture?ie.type:null,se=_(T.stencilBuffer,fe),De=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=de(T);ce(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me,se,T.width,T.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me,se,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,se,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,D)}else{let ie=T.textures;for(let fe=0;fe<ie.length;fe++){let se=ie[fe],De=s.convert(se.format,se.colorSpace),Me=s.convert(se.type),Ue=b(se.internalFormat,De,Me,se.colorSpace),Be=de(T);$&&ce(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,Ue,T.width,T.height):ce(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be,Ue,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function he(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let fe=ie.__webglTexture,se=de(T);if(T.depthTexture.format===lr)ce(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,fe,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,fe,0);else if(T.depthTexture.format===Ar)ce(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,fe,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Se(D){let T=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",fe)};ie.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=ie}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ie=D.texture.mipmaps;ie&&ie.length>0?he(T.__webglFramebuffer[0],D):he(T.__webglFramebuffer,D)}else if($){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=r.createRenderbuffer(),xe(T.__webglDepthbuffer[ie],D,!1);else{let fe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[ie];r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,se)}}else{let ie=D.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),xe(T.__webglDepthbuffer,D,!1);else{let fe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,se),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,se)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(D,T,$){let ie=n.get(D);T!==void 0&&le(ie.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&Se(D)}function L(D){let T=D.texture,$=n.get(D),ie=n.get(T);D.addEventListener("dispose",P);let fe=D.textures,se=D.isWebGLCubeRenderTarget===!0,De=fe.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture()),ie.__version=T.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Me]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)$.__webglFramebuffer[Me][Ue]=r.createFramebuffer()}else $.__webglFramebuffer[Me]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)$.__webglFramebuffer[Me]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(De)for(let Me=0,Ue=fe.length;Me<Ue;Me++){let Be=n.get(fe[Me]);Be.__webglTexture===void 0&&(Be.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&ce(D)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Me=0;Me<fe.length;Me++){let Ue=fe[Me];$.__webglColorRenderbuffer[Me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[Me]);let Be=s.convert(Ue.format,Ue.colorSpace),_e=s.convert(Ue.type),Ie=b(Ue.internalFormat,Be,_e,Ue.colorSpace,D.isXRRenderTarget===!0),Ze=de(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Ie,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,$.__webglColorRenderbuffer[Me])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),xe($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(se){t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(r.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)le($.__webglFramebuffer[Me][Ue],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ue);else le($.__webglFramebuffer[Me],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);f(T)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Me=0,Ue=fe.length;Me<Ue;Me++){let Be=fe[Me],_e=n.get(Be),Ie=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ie=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ie,_e.__webglTexture),ne(Ie,Be),le($.__webglFramebuffer,D,Be,r.COLOR_ATTACHMENT0+Me,Ie,0),f(Be)&&m(Ie)}t.unbindTexture()}else{let Me=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Me=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Me,ie.__webglTexture),ne(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)le($.__webglFramebuffer[Ue],D,T,r.COLOR_ATTACHMENT0,Me,Ue);else le($.__webglFramebuffer,D,T,r.COLOR_ATTACHMENT0,Me,0);f(T)&&m(Me),t.unbindTexture()}D.depthBuffer&&Se(D)}function ae(D){let T=D.textures;for(let $=0,ie=T.length;$<ie;$++){let fe=T[$];if(f(fe)){let se=w(D),De=n.get(fe).__webglTexture;t.bindTexture(se,De),m(se),t.unbindTexture()}}}let O=[],Q=[];function j(D){if(D.samples>0){if(ce(D)===!1){let T=D.textures,$=D.width,ie=D.height,fe=r.COLOR_BUFFER_BIT,se=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=n.get(D),Me=T.length>1;if(Me)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ue=D.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),Me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[Be]);let _e=n.get(T[Be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0)}r.blitFramebuffer(0,0,$,ie,0,0,$,ie,fe,r.NEAREST),l===!0&&(O.length=0,Q.length=0,O.push(r.COLOR_ATTACHMENT0+Be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(O.push(se),Q.push(se),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Me)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,De.__webglColorRenderbuffer[Be]);let _e=n.get(T[Be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,_e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function de(D){return Math.min(i.maxSamples,D.samples)}function ce(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ge(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Xe(D,T){let $=D.colorSpace,ie=D.format,fe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Ei&&$!==Yn&&(ot.getTransfer($)===ut?(ie!==sn||fe!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=C,this.rebindTextures=K,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ce}function Yg(r,e){function t(n,i=Yn){let s,o=ot.getTransfer(i);if(n===bn)return r.UNSIGNED_BYTE;if(n===ca)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return r.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return r.BYTE;if(n===tc)return r.SHORT;if(n===wr)return r.UNSIGNED_SHORT;if(n===la)return r.INT;if(n===fi)return r.UNSIGNED_INT;if(n===un)return r.FLOAT;if(n===Sr)return r.HALF_FLOAT;if(n===rc)return r.ALPHA;if(n===sc)return r.RGB;if(n===sn)return r.RGBA;if(n===lr)return r.DEPTH_COMPONENT;if(n===Ar)return r.DEPTH_STENCIL;if(n===ua)return r.RED;if(n===fa)return r.RED_INTEGER;if(n===oc)return r.RG;if(n===da)return r.RG_INTEGER;if(n===pa)return r.RGBA_INTEGER;if(n===Fs||n===Os||n===Bs||n===ks)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===_a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===ya||n===Ma)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===va||n===ya)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ma)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ta||n===wa||n===Sa||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ba)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Oa||n===Ba)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fa)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===za||n===Va||n===Ha)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Hn{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,x=typeof XRWebGLBinding<"u",f=new Rc,m={},w=t.getContextAttributes(),b=null,_=null,S=[],A=[],P=new we,I=null,M=new qt;M.viewport=new lt;let y=new qt;y.viewport=new lt;let E=[M,y],N=new Jo,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=S[q];return J===void 0&&(J=new fr,S[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=S[q];return J===void 0&&(J=new fr,S[q]=J),J.getGripSpace()},this.getHand=function(q){let J=S[q];return J===void 0&&(J=new fr,S[q]=J),J.getHandSpace()};function W(q){let J=A.indexOf(q.inputSource);if(J===-1)return;let le=S[J];le!==void 0&&(le.update(q.inputSource,q.frame,c||o),le.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",k);for(let q=0;q<S.length;q++){let J=A[q];J!==null&&(A[q]=null,S[q].disconnect(J))}G=null,X=null,f.reset();for(let q in m)delete m[q];e.setRenderTarget(b),d=null,p=null,u=null,i=null,_=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",U),i.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,xe=null,he=null;w.depth&&(he=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=w.stencil?Ar:lr,xe=w.stencil?Er:fi);let Se={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Se),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new An(p.textureWidth,p.textureHeight,{format:sn,type:bn,depthTexture:new ms(p.textureWidth,p.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new An(d.framebufferWidth,d.framebufferHeight,{format:sn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k(q){for(let J=0;J<q.removed.length;J++){let le=q.removed[J],xe=A.indexOf(le);xe>=0&&(A[xe]=null,S[xe].disconnect(le))}for(let J=0;J<q.added.length;J++){let le=q.added[J],xe=A.indexOf(le);if(xe===-1){for(let Se=0;Se<S.length;Se++)if(Se>=A.length){A.push(le),xe=Se;break}else if(A[Se]===null){A[Se]=le,xe=Se;break}if(xe===-1)break}let he=S[xe];he&&he.connect(le)}}let C=new F,B=new F;function z(q,J,le){C.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(le.matrixWorld);let xe=C.distanceTo(B),he=J.projectionMatrix.elements,Se=le.projectionMatrix.elements,K=he[14]/(he[10]-1),L=he[14]/(he[10]+1),ae=(he[9]+1)/he[5],O=(he[9]-1)/he[5],Q=(he[8]-1)/he[0],j=(Se[8]+1)/Se[0],de=K*Q,ce=K*j,ge=xe/(-Q+j),Xe=ge*-Q;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Xe),q.translateZ(ge),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ve=K+ge,D=L+ge,T=de-Xe,$=ce+(xe-Xe),ie=ae*L/D*Ve,fe=O*L/D*Ve;q.projectionMatrix.makePerspective(T,$,ie,fe,Ve,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function V(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let J=q.near,le=q.far;f.texture!==null&&(f.depthNear>0&&(J=f.depthNear),f.depthFar>0&&(le=f.depthFar)),N.near=y.near=M.near=J,N.far=y.far=M.far=le,(G!==N.near||X!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,X=N.far),N.layers.mask=q.layers.mask|6,M.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let xe=q.parent,he=N.cameras;V(N,xe);for(let Se=0;Se<he.length;Se++)V(he[Se],xe);he.length===2?z(N,M,y):N.projectionMatrix.copy(M.projectionMatrix),ne(q,N,xe)};function ne(q,J,le){le===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(q){return m[q]};let oe=null;function re(q,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let xe=!1;le.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let L=0;L<le.length;L++){let ae=le[L],O=null;if(d!==null)O=d.getViewport(ae);else{let j=u.getViewSubImage(p,ae);O=j.viewport,L===0&&(e.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(_))}let Q=E[L];Q===void 0&&(Q=new qt,Q.layers.enable(L),Q.viewport=new lt,E[L]=Q),Q.matrix.fromArray(ae.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ae.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(O.x,O.y,O.width,O.height),L===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(Q)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(le[0]);L&&L.isValid&&L.texture&&f.init(L,i.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<le.length;L++){let ae=le[L].camera;if(ae){let O=m[ae];O||(O=new gs,m[ae]=O);let Q=u.getCameraImage(ae);O.sourceTexture=Q}}}}for(let le=0;le<S.length;le++){let xe=A[le],he=S[le];xe!==null&&he!==void 0&&he.update(xe,J,c||o)}oe&&oe(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let pe=new lf;pe.setAnimationLoop(re),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},Bi=new hn,$g=new tt;function Kg(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,fc(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,w,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(f,m):m.isMeshToonMaterial?(s(f,m),u(f,m)):m.isMeshPhongMaterial?(s(f,m),h(f,m)):m.isMeshStandardMaterial?(s(f,m),p(f,m),m.isMeshPhysicalMaterial&&d(f,m,_)):m.isMeshMatcapMaterial?(s(f,m),g(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),x(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,w,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Yt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Yt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,_=w.envMapRotation;b&&(f.envMap.value=b,Bi.copy(_),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),f.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Bi)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,w,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*w,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,w){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let w=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jg(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let _=b.program;n.uniformBlockBinding(w,_)}function c(w,b){let _=i[w.id];_===void 0&&(g(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",f));let S=b.program;n.updateUBOMapping(w,S);let A=e.render.frame;s[w.id]!==A&&(p(w),s[w.id]=A)}function h(w){let b=u();w.__bindingPointIndex=b;let _=r.createBuffer(),S=w.__size,A=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,S,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let b=i[w.id],_=w.uniforms,S=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let A=0,P=_.length;A<P;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,y=I.length;M<y;M++){let E=I[M];if(d(E,A,M,S)===!0){let N=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],X=0;for(let W=0;W<G.length;W++){let U=G[W],k=x(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,N+X,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,X),X+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(w,b,_,S){let A=w.value,P=b+"_"+_;if(S[P]===void 0)return typeof A=="number"||typeof A=="boolean"?S[P]=A:S[P]=A.clone(),!0;{let I=S[P];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return S[P]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(w){let b=w.uniforms,_=0,S=16;for(let P=0,I=b.length;P<I;P++){let M=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,E=M.length;y<E;y++){let N=M[y],G=Array.isArray(N.value)?N.value:[N.value];for(let X=0,W=G.length;X<W;X++){let U=G[X],k=x(U),C=_%S,B=C%k.boundary,z=C+B;_+=B,z!==0&&S-z<k.storage&&(_+=S-z),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=k.storage}}}let A=_%S;return A>0&&(_+=S-A),w.__size=_,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function f(w){let b=w.target;b.removeEventListener("dispose",f);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function m(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Za=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,m=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ot;let A=0,P=0,I=null,M=-1,y=null,E=new lt,N=new lt,G=null,X=new v(0),W=0,U=t.width,k=t.height,C=1,B=null,z=null,V=new lt(0,0,U,k),ne=new lt(0,0,U,k),oe=!1,re=new xr,pe=!1,q=!1,J=new tt,le=new F,xe=new lt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function K(){return I===null?C:1}let L=n;function ae(R,Y){return t.getContext(R,Y)}try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let Y="webgl2";if(L=ae(Y,R),L===null)throw ae(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let O,Q,j,de,ce,ge,Xe,Ve,D,T,$,ie,fe,se,De,Me,Ue,Be,_e,Ie,Ze,He,Ce,Qe;function H(){O=new g1(L),O.init(),He=new Yg(L,O),Q=new c1(L,O,e,He),j=new Xg(L,O),Q.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),de=new v1(L),ce=new Lg,ge=new qg(L,O,j,ce,Q,He,de),Xe=new u1(_),Ve=new m1(_),D=new Sp(L),Ce=new a1(L,D),T=new x1(L,D,de,Ce),$=new M1(L,T,D,de),_e=new y1(L,Q,ge),Me=new h1(ce),ie=new Pg(_,Xe,Ve,O,Q,Ce,Me),fe=new Kg(_,ce),se=new Ug,De=new zg(O),Be=new o1(_,Xe,Ve,j,$,d,l),Ue=new Gg(_,$,Q),Qe=new jg(L,de,Q,j),Ie=new l1(L,O,de),Ze=new _1(L,O,de),de.programs=ie.programs,_.capabilities=Q,_.extensions=O,_.properties=ce,_.renderLists=se,_.shadowMap=Ue,_.state=j,_.info=de}H();let be=new Ic(_,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=O.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=O.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(R){R!==void 0&&(C=R,this.setSize(U,k,!1))},this.getSize=function(R){return R.set(U,k)},this.setSize=function(R,Y,ee=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,k=Y,t.width=Math.floor(R*C),t.height=Math.floor(Y*C),ee===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(U*C,k*C).floor()},this.setDrawingBufferSize=function(R,Y,ee){U=R,k=Y,C=ee,t.width=Math.floor(R*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,Y,ee,te){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,Y,ee,te),j.viewport(E.copy(V).multiplyScalar(C).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,Y,ee,te){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,Y,ee,te),j.scissor(N.copy(ne).multiplyScalar(C).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){j.setScissorTest(oe=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){z=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ee=!0){let te=0;if(R){let Z=!1;if(I!==null){let ye=I.texture.format;Z=ye===pa||ye===da||ye===fa}if(Z){let ye=I.texture.type,Re=ye===bn||ye===fi||ye===wr||ye===Er||ye===ca||ye===ha,Fe=Be.getClearColor(),Pe=Be.getClearAlpha(),qe=Fe.r,Je=Fe.g,Ge=Fe.b;Re?(g[0]=qe,g[1]=Je,g[2]=Ge,g[3]=Pe,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=qe,x[1]=Je,x[2]=Ge,x[3]=Pe,L.clearBufferiv(L.COLOR,0,x))}else te|=L.COLOR_BUFFER_BIT}Y&&(te|=L.DEPTH_BUFFER_BIT),ee&&(te|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be.dispose(),se.dispose(),De.dispose(),ce.dispose(),Xe.dispose(),Ve.dispose(),$.dispose(),Ce.dispose(),Qe.dispose(),ie.dispose(),be.dispose(),be.removeEventListener("sessionstart",Sn),be.removeEventListener("sessionend",Xc),gi.stop()};function Ee(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=de.autoReset,Y=Ue.enabled,ee=Ue.autoUpdate,te=Ue.needsUpdate,Z=Ue.type;H(),de.autoReset=R,Ue.enabled=Y,Ue.autoUpdate=ee,Ue.needsUpdate=te,Ue.type=Z}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let Y=R.target;Y.removeEventListener("dispose",ue),ke(Y)}function ke(R){$e(R),ce.remove(R)}function $e(R){let Y=ce.get(R).programs;Y!==void 0&&(Y.forEach(function(ee){ie.releaseProgram(ee)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ee,te,Z,ye){Y===null&&(Y=he);let Re=Z.isMesh&&Z.matrixWorld.determinant()<0,Fe=qf(R,Y,ee,te,Z);j.setMaterial(te,Re);let Pe=ee.index,qe=1;if(te.wireframe===!0){if(Pe=T.getWireframeAttribute(ee),Pe===void 0)return;qe=2}let Je=ee.drawRange,Ge=ee.attributes.position,rt=Je.start*qe,dt=(Je.start+Je.count)*qe;ye!==null&&(rt=Math.max(rt,ye.start*qe),dt=Math.min(dt,(ye.start+ye.count)*qe)),Pe!==null?(rt=Math.max(rt,0),dt=Math.min(dt,Pe.count)):Ge!=null&&(rt=Math.max(rt,0),dt=Math.min(dt,Ge.count));let Tt=dt-rt;if(Tt<0||Tt===1/0)return;Ce.setup(Z,te,Fe,ee,Pe);let xt,mt=Ie;if(Pe!==null&&(xt=D.get(Pe),mt=Ze,mt.setIndex(xt)),Z.isMesh)te.wireframe===!0?(j.setLineWidth(te.wireframeLinewidth*K()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(Z.isLine){let We=te.linewidth;We===void 0&&(We=1),j.setLineWidth(We*K()),Z.isLineSegments?mt.setMode(L.LINES):Z.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else Z.isPoints?mt.setMode(L.POINTS):Z.isSprite&&mt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let We=Z._multiDrawStarts,yt=Z._multiDrawCounts,at=Z._multiDrawCount,Kt=Pe?D.get(Pe).bytesPerElement:1,Hi=ce.get(te).currentProgram.getUniforms();for(let jt=0;jt<at;jt++)Hi.setValue(L,"_gl_DrawID",jt),mt.render(We[jt]/Kt,yt[jt])}else if(Z.isInstancedMesh)mt.renderInstances(rt,Tt,Z.count);else if(ee.isInstancedBufferGeometry){let We=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,yt=Math.min(ee.instanceCount,We);mt.renderInstances(rt,Tt,yt)}else mt.render(rt,Tt)};function gt(R,Y,ee){R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,qs(R,Y,ee),R.side=Vn,R.needsUpdate=!0,qs(R,Y,ee),R.side=Zt):qs(R,Y,ee)}this.compile=function(R,Y,ee=null){ee===null&&(ee=R),m=De.get(ee),m.init(Y),b.push(m),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==ee&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let te=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ye=Z.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let Fe=ye[Re];gt(Fe,ee,Z),te.add(Fe)}else gt(ye,ee,Z),te.add(ye)}),m=b.pop(),te},this.compileAsync=function(R,Y,ee=null){let te=this.compile(R,Y,ee);return new Promise(Z=>{function ye(){if(te.forEach(function(Re){ce.get(Re).currentProgram.isReady()&&te.delete(Re)}),te.size===0){Z(R);return}setTimeout(ye,10)}O.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ct=null;function Ln(R){ct&&ct(R)}function Sn(){gi.stop()}function Xc(){gi.start()}let gi=new lf;gi.setAnimationLoop(Ln),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){ct=R,be.setAnimationLoop(R),R===null?gi.stop():gi.start()},be.addEventListener("sessionstart",Sn),be.addEventListener("sessionend",Xc),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(Y),Y=be.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Y,I),m=De.get(R,b.length),m.init(Y),b.push(m),J.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),re.setFromProjectionMatrix(J,xn,Y.reversedDepth),q=this.localClippingEnabled,pe=Me.init(this.clippingPlanes,q),f=se.get(R,w.length),f.init(),w.push(f),be.enabled===!0&&be.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&sl(ye,Y,-1/0,_.sortObjects)}sl(R,Y,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(B,z),Se=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Se&&Be.addToRenderList(f,R),this.info.render.frame++,pe===!0&&Me.beginShadows();let ee=m.state.shadowsArray;Ue.render(ee,R,Y),pe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=f.opaque,Z=f.transmissive;if(m.setupLights(),Y.isArrayCamera){let ye=Y.cameras;if(Z.length>0)for(let Re=0,Fe=ye.length;Re<Fe;Re++){let Pe=ye[Re];Yc(te,Z,R,Pe)}Se&&Be.render(R);for(let Re=0,Fe=ye.length;Re<Fe;Re++){let Pe=ye[Re];qc(f,R,Pe,Pe.viewport)}}else Z.length>0&&Yc(te,Z,R,Y),Se&&Be.render(R),qc(f,R,Y);I!==null&&P===0&&(ge.updateMultisampleRenderTarget(I),ge.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(_,R,Y),Ce.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(m=b[b.length-1],pe===!0&&Me.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function sl(R,Y,ee,te){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){te&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(J);let Re=$.update(R),Fe=R.material;Fe.visible&&f.push(R,Re,Fe,ee,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let Re=$.update(R),Fe=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),xe.copy(Re.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4(J)),Array.isArray(Fe)){let Pe=Re.groups;for(let qe=0,Je=Pe.length;qe<Je;qe++){let Ge=Pe[qe],rt=Fe[Ge.materialIndex];rt&&rt.visible&&f.push(R,Re,rt,ee,xe.z,Ge)}}else Fe.visible&&f.push(R,Re,Fe,ee,xe.z,null)}}let ye=R.children;for(let Re=0,Fe=ye.length;Re<Fe;Re++)sl(ye[Re],Y,ee,te)}function qc(R,Y,ee,te){let Z=R.opaque,ye=R.transmissive,Re=R.transparent;m.setupLightsView(ee),pe===!0&&Me.setGlobalState(_.clippingPlanes,ee),te&&j.viewport(E.copy(te)),Z.length>0&&Xs(Z,Y,ee),ye.length>0&&Xs(ye,Y,ee),Re.length>0&&Xs(Re,Y,ee),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Yc(R,Y,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new An(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Sr:bn,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ye=m.state.transmissionRenderTarget[te.id],Re=te.viewport||E;ye.setSize(Re.z*_.transmissionResolutionScale,Re.w*_.transmissionResolutionScale);let Fe=_.getRenderTarget(),Pe=_.getActiveCubeFace(),qe=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(X),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Se&&Be.render(ee);let Je=_.toneMapping;_.toneMapping=qn;let Ge=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),pe===!0&&Me.setGlobalState(_.clippingPlanes,te),Xs(R,ee,te),ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye),O.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let dt=0,Tt=Y.length;dt<Tt;dt++){let xt=Y[dt],mt=xt.object,We=xt.geometry,yt=xt.material,at=xt.group;if(yt.side===Zt&&mt.layers.test(te.layers)){let Kt=yt.side;yt.side=Yt,yt.needsUpdate=!0,Zc(mt,ee,te,We,yt,at),yt.side=Kt,yt.needsUpdate=!0,rt=!0}}rt===!0&&(ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye))}_.setRenderTarget(Fe,Pe,qe),_.setClearColor(X,W),Ge!==void 0&&(te.viewport=Ge),_.toneMapping=Je}function Xs(R,Y,ee){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,ye=R.length;Z<ye;Z++){let Re=R[Z],Fe=Re.object,Pe=Re.geometry,qe=Re.group,Je=Re.material;Je.allowOverride===!0&&te!==null&&(Je=te),Fe.layers.test(ee.layers)&&Zc(Fe,Y,ee,Pe,Je,qe)}}function Zc(R,Y,ee,te,Z,ye){R.onBeforeRender(_,Y,ee,te,Z,ye),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(_,Y,ee,te,R,ye),Z.transparent===!0&&Z.side===Zt&&Z.forceSinglePass===!1?(Z.side=Yt,Z.needsUpdate=!0,_.renderBufferDirect(ee,Y,te,Z,R,ye),Z.side=Vn,Z.needsUpdate=!0,_.renderBufferDirect(ee,Y,te,Z,R,ye),Z.side=Zt):_.renderBufferDirect(ee,Y,te,Z,R,ye),R.onAfterRender(_,Y,ee,te,Z,ye)}function qs(R,Y,ee){Y.isScene!==!0&&(Y=he);let te=ce.get(R),Z=m.state.lights,ye=m.state.shadowsArray,Re=Z.state.version,Fe=ie.getParameters(R,Z.state,ye,Y,ee),Pe=ie.getProgramCacheKey(Fe),qe=te.programs;te.environment=R.isMeshStandardMaterial?Y.environment:null,te.fog=Y.fog,te.envMap=(R.isMeshStandardMaterial?Ve:Xe).get(R.envMap||te.environment),te.envMapRotation=te.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",ue),qe=new Map,te.programs=qe);let Je=qe.get(Pe);if(Je!==void 0){if(te.currentProgram===Je&&te.lightsStateVersion===Re)return $c(R,Fe),Je}else Fe.uniforms=ie.getUniforms(R),R.onBeforeCompile(Fe,_),Je=ie.acquireProgram(Fe,Pe),qe.set(Pe,Je),te.uniforms=Fe.uniforms;let Ge=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=Me.uniform),$c(R,Fe),te.needsLights=Zf(R),te.lightsStateVersion=Re,te.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.directionalShadowMap.value=Z.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotShadowMap.value=Z.state.spotShadowMap,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMap.value=Z.state.pointShadowMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),te.currentProgram=Je,te.uniformsList=null,Je}function Jc(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function $c(R,Y){let ee=ce.get(R);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function qf(R,Y,ee,te,Z){Y.isScene!==!0&&(Y=he),ge.resetTextureUnits();let ye=Y.fog,Re=te.isMeshStandardMaterial?Y.environment:null,Fe=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ei,Pe=(te.isMeshStandardMaterial?Ve:Xe).get(te.envMap||Re),qe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Je=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ge=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,dt=!!ee.morphAttributes.color,Tt=qn;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let xt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,mt=xt!==void 0?xt.length:0,We=ce.get(te),yt=m.state.lights;if(pe===!0&&(q===!0||R!==y)){let Wt=R===y&&te.id===M;Me.setState(te,R,Wt)}let at=!1;te.version===We.__version?(We.needsLights&&We.lightsStateVersion!==yt.state.version||We.outputColorSpace!==Fe||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==Pe||te.fog===!0&&We.fog!==ye||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Me.numPlanes||We.numIntersection!==Me.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==Je||We.morphTargets!==Ge||We.morphNormals!==rt||We.morphColors!==dt||We.toneMapping!==Tt||We.morphTargetsCount!==mt)&&(at=!0):(at=!0,We.__version=te.version);let Kt=We.currentProgram;at===!0&&(Kt=qs(te,Y,Z));let Hi=!1,jt=!1,Fr=!1,Mt=Kt.getUniforms(),on=We.uniforms;if(j.useProgram(Kt.program)&&(Hi=!0,jt=!0,Fr=!0),te.id!==M&&(M=te.id,jt=!0),Hi||y!==R){j.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",R.projectionMatrix),Mt.setValue(L,"viewMatrix",R.matrixWorldInverse);let Jt=Mt.map.cameraPosition;Jt!==void 0&&Jt.setValue(L,le.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,jt=!0,Fr=!0)}if(Z.isSkinnedMesh){Mt.setOptional(L,Z,"bindMatrix"),Mt.setOptional(L,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Wt.boneTexture,ge))}Z.isBatchedMesh&&(Mt.setOptional(L,Z,"batchingTexture"),Mt.setValue(L,"batchingTexture",Z._matricesTexture,ge),Mt.setOptional(L,Z,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",Z._indirectTexture,ge),Mt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",Z._colorsTexture,ge));let an=ee.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&_e.update(Z,ee,Kt),(jt||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,Mt.setValue(L,"receiveShadow",Z.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(on.envMap.value=Pe,on.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),jt&&(Mt.setValue(L,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&Yf(on,Fr),ye&&te.fog===!0&&fe.refreshFogUniforms(on,ye),fe.refreshMaterialUniforms(on,te,C,k,m.state.transmissionRenderTarget[R.id]),Ir.upload(L,Jc(We),on,ge)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ir.upload(L,Jc(We),on,ge),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Mt.setValue(L,"center",Z.center),Mt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(L,"normalMatrix",Z.normalMatrix),Mt.setValue(L,"modelMatrix",Z.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Wt=te.uniformsGroups;for(let Jt=0,ol=Wt.length;Jt<ol;Jt++){let xi=Wt[Jt];Qe.update(xi,Kt),Qe.bind(xi,Kt)}}return Kt}function Yf(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Zf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,Y,ee){let te=ce.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=Y,ce.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let ee=ce.get(R);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};let Jf=L.createFramebuffer();this.setRenderTarget=function(R,Y=0,ee=0){I=R,A=Y,P=ee;let te=!0,Z=null,ye=!1,Re=!1;if(R){let Pe=ce.get(R);if(Pe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),te=!1;else if(Pe.__webglFramebuffer===void 0)ge.setupRenderTarget(R);else if(Pe.__hasExternalTextures)ge.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&ce.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Re=!0);let Je=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[Y])?Z=Je[Y][ee]:Z=Je[Y],ye=!0):R.samples>0&&ge.useMultisampledRTT(R)===!1?Z=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[ee]:Z=Je,E.copy(R.viewport),N.copy(R.scissor),G=R.scissorTest}else E.copy(V).multiplyScalar(C).floor(),N.copy(ne).multiplyScalar(C).floor(),G=oe;if(ee!==0&&(Z=Jf),j.bindFramebuffer(L.FRAMEBUFFER,Z)&&te&&j.drawBuffers(R,Z),j.viewport(E),j.scissor(N),j.setScissorTest(G),ye){let Pe=ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,ee)}else if(Re){let Pe=Y;for(let qe=0;qe<R.textures.length;qe++){let Je=ce.get(R.textures[qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qe,Je.__webglTexture,ee,Pe)}}else if(R!==null&&ee!==0){let Pe=ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(R,Y,ee,te,Z,ye,Re,Fe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){j.bindFramebuffer(L.FRAMEBUFFER,Pe);try{let qe=R.textures[Fe],Je=qe.format,Ge=qe.type;if(!Q.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-te&&ee>=0&&ee<=R.height-Z&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(Y,ee,te,Z,He.convert(Je),He.convert(Ge),ye))}finally{let qe=I!==null?ce.get(I).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ee,te,Z,ye,Re,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if(Y>=0&&Y<=R.width-te&&ee>=0&&ee<=R.height-Z){j.bindFramebuffer(L.FRAMEBUFFER,Pe);let qe=R.textures[Fe],Je=qe.format,Ge=qe.type;if(!Q.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(Y,ee,te,Z,He.convert(Je),He.convert(Ge),0);let dt=I!==null?ce.get(I).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,dt);let Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ru(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.deleteBuffer(rt),L.deleteSync(Tt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ee=0){let te=Math.pow(2,-ee),Z=Math.floor(R.image.width*te),ye=Math.floor(R.image.height*te),Re=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;ge.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,ee,0,0,Re,Fe,Z,ye),j.unbindTexture()};let $f=L.createFramebuffer(),Kf=L.createFramebuffer();this.copyTextureToTexture=function(R,Y,ee=null,te=null,Z=0,ye=null){ye===null&&(Z!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Z,Z=0):ye=0);let Re,Fe,Pe,qe,Je,Ge,rt,dt,Tt,xt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(ee!==null)Re=ee.max.x-ee.min.x,Fe=ee.max.y-ee.min.y,Pe=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,Je=ee.min.y,Ge=ee.isBox3?ee.min.z:0;else{let an=Math.pow(2,-Z);Re=Math.floor(xt.width*an),Fe=Math.floor(xt.height*an),R.isDataArrayTexture?Pe=xt.depth:R.isData3DTexture?Pe=Math.floor(xt.depth*an):Pe=1,qe=0,Je=0,Ge=0}te!==null?(rt=te.x,dt=te.y,Tt=te.z):(rt=0,dt=0,Tt=0);let mt=He.convert(Y.format),We=He.convert(Y.type),yt;Y.isData3DTexture?(ge.setTexture3D(Y,0),yt=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ge.setTexture2DArray(Y,0),yt=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(Y,0),yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let at=L.getParameter(L.UNPACK_ROW_LENGTH),Kt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Hi=L.getParameter(L.UNPACK_SKIP_PIXELS),jt=L.getParameter(L.UNPACK_SKIP_ROWS),Fr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Mt=R.isDataArrayTexture||R.isData3DTexture,on=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let an=ce.get(R),Wt=ce.get(Y),Jt=ce.get(an.__renderTarget),ol=ce.get(Wt.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,Jt.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,ol.__webglFramebuffer);for(let xi=0;xi<Pe;xi++)Mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,Z,Ge+xi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(Y).__webglTexture,ye,Tt+xi)),L.blitFramebuffer(qe,Je,Re,Fe,rt,dt,Re,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||ce.has(R)){let an=ce.get(R),Wt=ce.get(Y);j.bindFramebuffer(L.READ_FRAMEBUFFER,$f),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kf);for(let Jt=0;Jt<Pe;Jt++)Mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,Z,Ge+Jt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,Z),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Tt+Jt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,ye),Z!==0?L.blitFramebuffer(qe,Je,Re,Fe,rt,dt,Re,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(yt,ye,rt,dt,Tt+Jt,qe,Je,Re,Fe):L.copyTexSubImage2D(yt,ye,rt,dt,qe,Je,Re,Fe);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(yt,ye,rt,dt,Tt,Re,Fe,Pe,mt,We,xt.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,ye,rt,dt,Tt,Re,Fe,Pe,mt,xt.data):L.texSubImage3D(yt,ye,rt,dt,Tt,Re,Fe,Pe,mt,We,xt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,rt,dt,Re,Fe,mt,We,xt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,rt,dt,xt.width,xt.height,mt,xt.data):L.texSubImage2D(L.TEXTURE_2D,ye,rt,dt,Re,Fe,mt,We,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,at),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fr),ye===0&&Y.generateMipmaps&&L.generateMipmap(yt),j.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ge.setTextureCube(R,0):R.isData3DTexture?ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ge.setTexture2DArray(R,0):ge.setTexture2D(R,0),j.unbindTexture()},this.resetState=function(){A=0,P=0,I=null,j.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Zn=Math.PI,df={},Qg=null,pf=[[null,"\u0424\u0440\u0435\u0437\u0438\u044F",3474,"freesia",[960,1280,259,476,395,472,344,578]],[null,"\u0422\u043E\u043B\u0438\u043A",4175,"tolik",[344,232,224,91,255,86,248,112]],[null,"\u0410\u043B\u044C\u0444\u0430",2916,"alfa",[207,344,87,135,138,136,111,178]]];function ex(r,e,t,n,i,s=[],o=1,a=.317){return{size:r,type:e,ear:t,hair:n,colors:i.split(" ").map(l=>parseInt(l,16)),marks:s,width:o,nose:a}}var Lc={\u0424\u0440\u0435\u0437\u0438\u044F:ex(.76,"sable","fold",.024,"4c392d 987452 d5a872 492b21")};function Uc(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var $a;function mf(){if(typeof document>"u")return null;if($a)return $a;let r=Uc(4729);return $a=tx(512,256,(e,t,n)=>{e.fillStyle="#bababa",e.fillRect(0,0,t,n),e.lineCap="round";for(let i=0;i<32e3;i++){let s=r()*t,o=r()*(n+36)-36,a=i>=3500,l=a?5+r()*15:13+r()*22,c=l*(.15*Math.sin(s*Zn/64+o*.019)+.13*(r()-.5));e.strokeStyle=r()<.46?"#463f393e":"#ffffff53",e.lineWidth=a?.42+r()*.72:1.9+r()*2.9,e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo(s+c*.22,o+l*.58,s+c,o+l),e.stroke()}}),$a}function tx(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new ps(n);return i.colorSpace=Ot,i.wrapS=i.wrapT=ar,i.anisotropy=4,i}function nx(r,e=!1){let t=[],n=[],i=[],s=[],o=[],a=[],l=[],c=[],h=[],u=[],p=[],d=[],g=r?gx(r,c):null,x=new Ci;c.push(x);function f(A,P,I,M){let y=new Ci;return y.position.set(P,I,M).sub(A.pivot||new F),y.pivot=new F(P,I,M),A.add(y),y.slot=c.length,c.push(y),y}function m(A,P,I,M,y,E,N,G,X){let W=n.length/3;n.push(A,P,I),i.push(M.r,M.g,M.b),s.push(y,E);let[U,k,C]=N.isBone?[N,N,0]:N;return a.push(U.slot||0,k.slot||0,0,0),l.push(1-C,C,0,0),p.push(G>0?1:G,0,0),u.push(...X||[0,0,0]),W}function w(A,P,I,M,y=18,E=2,N=0,G){let X=n.length/3,W=(P.length-1)*E;if(e&&y>=8){let U=N>0?y+1:y,k=y>=32?4:y>=12?2:1,C=E>1?E:2;for(let B=0;B<W;B+=C){let z=X+B*U,V=X+Math.min(B+C,W)*U;for(let ne=0;ne<y;ne+=k){let oe=ne+k<y?ne+k:N>0?y:0;t.push(z+ne,z+oe,V+oe,z+ne,V+oe,V+ne)}}}for(let U=0;U<=W;U++){let k=Math.min(P.length-2,Math.floor(U/E)),C=U/E-k,B=P[Math.max(0,k-1)],z=P[k],V=P[k+1],ne=P[Math.min(k+2,P.length-1)],[oe,re,pe,q,J]=z.map((xe,he)=>.5*(2*xe+C*(V[he]-B[he]+C*(2*B[he]-5*xe+4*V[he]-ne[he]+C*(3*xe-3*V[he]+ne[he]-B[he]))))),le=N>0?y+1:y;for(let xe=0;xe<le;xe++){let he=2*Math.PI*xe/y,Se=Math.sin(he),K=Math.cos(he),L=A==="z"?[re+Math.max(q,2e-4)*K,pe+Math.max(J,2e-4)*Se,oe]:[re+Math.max(q,2e-4)*K,oe,pe-Math.max(J,2e-4)*Se],ae=G?.(L,K,Se,U/W),O=typeof I=="function"?I(...L,K,Se,U/W):I,Q=typeof M=="function"?M(...L,K,Se,U/W):M,j=g?g(L,O,Q,N,ae):O,de=m(...L,j,xe/y,U/W,Q,N,ae);if(xe===y){d.push([de-y,de]);continue}if(N>0&&h.push([de,N,A,V[0]<z[0]]),U){let ce=X+(U-1)*le+xe,ge=X+(U-1)*le+(xe+1)%le;o.push(ce,ge,ge+le,ce,ge+le,ce+le)}}}}function b(A,P,I,M,y,E,N,G,X=12){let W=[];for(let U=0;U<=6;U++){let k=Math.PI*U/6;W.push([M-Math.cos(k)*N,P,I,Math.sin(k)*y,Math.sin(k)*E])}w("z",W,G,A,X,1)}function _(A,P,I,M){for(let y=0;y<P;y++)for(let E=0;E<=A;E++){let{p:N,color:G,bind:X}=M(2*E/A-1,y),W=g?g(N,G,X,-1):G,U=m(...N,W,.21*E/A,.11*y/(P-1),X,y<2?-1:1);if(y&&E){let k=U-A-2,C=k+1,B=U-1;if(e&&y%2===0&&E%2===0){let z=U-2*(A+1)-2;I?t.push(z,z+2,U,z,U,U-2):t.push(z,U,z+2,z,U-2,U)}I?o.push(k,C,U,k,U,B):o.push(k,U,C,k,B,U)}}}function S(A,P){let I=new Rt,M=(U,k,C)=>I.setAttribute(U,new ft(k,C));M("position",n,3),I.setIndex(o),I.computeVertexNormals(),I.userData.smoothCount=o.length;let y=Array.from(I.attributes.normal.array),E=Uc(P),N=new F,G=new F,X=new F;for(let[U,k]of d)N.fromArray(y,U*3).add(G.fromArray(y,k*3)).normalize(),N.toArray(y,U*3),N.toArray(y,k*3);for(let[U,k,C,B]of h){if(E()>.64)continue;let z=U*3,V=U*4,ne=n[z],oe=n[z+1],re=n[z+2],pe=C==="z"&&re>.5&&oe>.765;if(pe&&Math.abs(Math.abs(ne)-.073)<.036&&Math.abs(oe-.955)<.023)continue;N.fromArray(y,z),B&&N.negate(),G.set((E()-.5)*.24+(pe?ne*4:0),pe&&oe>.99?.42:C==="y"?-.95:-.56,C==="y"?-.18:-.86),G.addScaledVector(N,-N.dot(G)).normalize(),X.crossVectors(N,G).normalize();let q=k*(.4+E()*.66),J=q*(.1+E()*.09),le=n.length/3;G.multiplyScalar(q*.88).addScaledVector(N,q*(.21+E()*.22));for(let xe=-1;xe<=1;xe++){let he=xe===0,Se=he?G:X,K=he?1:xe*J;n.push(ne+K*Se.x,oe+K*Se.y,re+K*Se.z),y.push(N.x,N.y,N.z),p.push(1,xe,he?1:0);let L=he?1.26:.85;i.push(i[z]*L,i[z+1]*L,i[z+2]*L),s.push(s[U*2]+xe*.014,s[U*2+1]-(he?.064:0)),u.push(...u.slice(z,z+3)),a.push(...a.slice(V,V+4)),l.push(...l.slice(V,V+4))}o.push(le,le+1,le+2)}M("coatSurface",p,3),M("position",n,3),M("normal",y,3),M("color",i,3),M("uv",s,2),M("portrait",u,3),I.setIndex(o),I.setAttribute("skinIndex",new Ai(a,4)),M("skinWeight",l,4),e&&(I.userData.far=t);let W=new fs(I,A);return W.add(x),W.bind(new ds(c)),W.boundingSphere=new cn(new F(0,.69,0),1.52),W.receiveShadow=!0,W}return{root:x,joint:f,loft:w,ell:b,lidStrip:_,finish:S}}var Ka={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};for(let[,r,,e]of pf)!Ka[e]&&Lc[r]&&(Ka[e]=Ka[Lc[r].type]);function ix(r,e){let t=r.portrait,n=t?.[3]||r.type||(r===Qg?"pepper":r.ground?"snow":r.i<0?"honey":r.i===3?"ice":["brindle","soot","fawn","sable","pepper"][e%5]),[i,s,o,a,l,c,h,u,p]=Ka[n],{colors:d=[i,s,o,a],hair:g=l,ear:x=c,nose:f=h,width:m=u,marks:w=[]}=r.look||{},[b,_,S,A]=d,P=z=>new v(z),I=(z,V,ne)=>z.clone().lerp(V,Math.min(1,Math.max(0,ne))),M=(z,V,ne)=>vt.smoothstep(z,V,ne),y=P(b),E=P(_),N=P(S),G=P(A),X=P(2629918),W=w.includes("tanPoints")?P(15655114):null,U=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function k(z,V,ne,oe,re){let pe=.014*Math.sin(47*z+13*V)*Math.sin(68*ne)+.007*Math.cos(52*V+58*z),q=n==="justin"||n==="sable"||n==="alma"||n==="pepper",J=I(E,y,M(V+pe,(q?.49:.65)+.16*ne,(q?.64:.84)+.13*ne));if(n==="justin"&&ne>.1&&(J=I(J,y,M(V,.32,.54))),n==="klepa")return I(y,E,Math.max(1-M(V,.32,.49),M(ne,.38,.46)*(1-M(V,.6,.77))));if(n==="alfa"||n==="kira"){let le=n==="alfa"?.072:.049;return I(J,N,(1-M(Math.abs(z)+pe,le*.35,le))*M(ne,.348,.451)*(1-M(V,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&(J=I(E,y,M(V+pe,.57,.765)*(1-M(ne,.19,.4)))),n==="sanni"&&(J=I(N,y,M(V+pe,.43,.69)*(1-M(ne,.24,.43)))),n==="brindle"&&(J=I(J,y,.24+.19*Math.sin(75*ne+24*V+5*Math.sin(11*V)))),n==="alma"&&(J=I(J,y,(1-M(ne,.27,.39))*M(V+pe*.9,.422,.542))),n==="mars"){let le=.09+.04*Math.cos(36*V)+.018*Math.cos(64*z)-Math.abs(z-.014);return I(J,N,M(le+pe,-.007,.019)*M(ne,.34,.45)*(1-M(V,.81,.88)))}if(n==="pirate"){let le=1-M(Math.abs(z-.015)+pe,.022,.103);return I(J,N,le*M(ne,.38,.48)*(1-M(V,.72,.84)))}if(n==="justin")return I(J,N,(1-M(V+pe,.346,.438))*.91);if(w.includes("bib")&&(J=I(J,N,M(ne,.28,.434)*(1-M(Math.abs(z),.054,.155)))),w.includes("star")){let le=1-M(Math.abs(z+.009+pe*.46),.007,.029+.024*(1-M(V,.56,.63)));J=I(J,P(16249319),le*M(ne,.365,.436)*M(V,.46,.535)*(1-M(V,.665,.72)))}return w.includes("tan")&&(J=I(J,N,1-M(V+pe,.24,.44))),U||(J=I(J,N,Math.max(1-M(V+pe,.34,.49),M(ne+pe,.32,.46)*(1-M(Math.abs(z),.025,.165))))),J}function C(z,V,ne){let oe=Math.abs(z),re=I(E,y,M(V+.032*Math.sin(z*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(re=I(re,N,Math.max((1-M(V,-.075,.012))*M(oe,.025,.085),1-M(oe,.012,.052))),re=I(re,y,M(V,.025,.125)*M(oe,.015,.11))),n==="kira"&&(re=I(re,N,(1-M(oe,.004,.042))*(1-M(V,-.04,.024)))),n==="klepa"&&(re=I(y,E,Math.max(1-M(V,-.065,.001),1-M(Math.hypot(oe-.052,V-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(re=I(E,y,M(oe,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(re=I(re,N,.82*(1-M(Math.hypot(oe-.071,V-.042),.028,.07))),re=I(re,G,M(oe,.111,.149)*.82)),n==="sanni"&&(re=I(re,N,Math.max(1-M(oe,.018,.052),1-M(V,-.02,.04)))),n==="alma"&&(re=I(re,E,M(V,.04,.109)*.68)),n==="snow"&&(re=I(re,G,M(oe,.065,.132)*M(V,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(re=I(re,X,M(ne,.09,.235))),!U&&n!=="pirate"&&(re=I(re,N,(1-M(V,-.102,-.043))*.8)),w.includes("mask")&&(re=I(re,X,M(ne,.09,.19))),w.includes("cap")&&(re=I(re,G,M(V,-.045,.085))),w.includes("brows")&&(re=I(re,N,1-M(Math.hypot(oe-.074,V-.069),.013,.033))),W){let q=1-M(Math.hypot((oe-.041)/.023,(V-.062)/.022),.39,1),J=M(oe,.03,.063)*(1-M(V,-.064,-.012))*M(ne,-.016,.075);re=I(re,N,Math.max(q*M(ne,.066,.115),J)),re=I(re,W,J*(1-M(ne,.19,.305))),re=I(re,y,(1-M(oe,.027,.059))*M(ne,.09,.19)*M(V,-.101,-.048)),re=I(re,W,(1-M(V,-.115,-.072))*M(ne,.06,.169))}w.includes("blaze")&&(re=I(re,N,1-M(oe,.013,.043))),w.includes("grey")&&(re=I(re,P(12236208),M(ne,.09,.21)*.93)),w.includes("tan")&&(re=I(re,N,(1-M(V,-.08,-.013))*.76));let pe=Math.hypot((oe-.073)/.055,(V-.027)/.038);return re=I(re,X,.68*(1-M(pe,.42,1.26))*M(ne,.035,.115)),re}function B(z,V,ne){if(!t)return;let[oe,re,pe,q,J,le,xe,he]=t[4],Se=z/.146,K=(.026-V)/.083,L=M(ne,.137,f),ae=xe-(pe+J)*.5,O=he-(le+q)*.5,Q=(pe+J)*.5+Se*(J-pe)+ae*L,j=(q+le)*.5+Se*(le-q)+Math.max(0,K)*O*.46+Math.min(0,K)*(J-pe)*(n==="charlie"?.68:.49)+O*.54*L,de=Math.hypot((Math.abs(z)-.073)/.033,(V-.027)/.019),ce=(n==="mars"?1-.8*M(ne,.19,.28):1)*M(de,.91,1.69)*(1-M(Math.abs(z),.101,.15))*M(V,-.097,-.04)*(1-M(V,.084,.144))*M(ne,.035,.115);return[Q/oe,1-j/re,ce]}return{type:n,marks:w,portrait:t,dark:y,tan:E,pale:N,tip:G,hair:g,ear:x,nose:f,width:m,build:p,coat:k,face:C,projection:B,black:U}}function Dc(r){let e=r.portrait,t=new Mr({vertexColors:!0,side:Zt,map:mf(),specular:3420728,shininess:28}),n=e&&new Nt(df["dog"+e[2]]);return n&&(n.colorSpace=Ot,n.needsUpdate=!0),t.onBeforeCompile=i=>{n&&(i.uniforms.picture={value:n});let s=`varying vec3 dogUV; varying vec3 coatData;
`;i.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+s+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`);let o=r.type==="mila"?.18:r.type==="belyash"?.4:.92,a=n?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.08,dogUV.z*"+o+");":"";i.fragmentShader=s+(n?`uniform sampler2D picture;
`:"")+i.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
    #include <color_fragment>
    ${a}
    if(coatData.x>0.5){
     float grain=texture2D(map,vMapUv).g;
     float fine=texture2D(map,vMapUv*vec2(2.9,1.8)).g;
     // \u0420\u0430\u0437\u043D\u0430\u044F \u0434\u043B\u0438\u043D\u0430 \u0432\u043E\u043B\u043E\u0441\u043A\u043E\u0432 \u0432 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u043F\u0440\u044F\u0434\u0438, \u0431\u0435\u0437 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438.
     float tip=coatData.z;
     if(tip>0.0 && tip>0.28+0.58*grain+0.18*sin(14.0*coatData.y))discard;
     diffuseColor.rgb*=0.26+grain*1.02+fine*.36;
    }
   `).replace("#include <specularmap_fragment>",`
    #include <specularmap_fragment>
    specularStrength*=coatData.x<0.0?1.8:coatData.x>0.5?0.065:0.21;
   `)},t.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",t}function rx(r,e,t){let{joint:n,loft:i,ell:s}=r,{width:o,nose:a,type:l,hair:c,ear:h,face:u,projection:p,tip:d,pale:g,black:x}=e,f=C=>new v(C),m=f(1512726),w=f(592138),b=f(16447469),_=.928,S=.441,A=l==="charlie"||l==="milly"||e.marks.includes("beard"),I=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([C,B,z,V])=>[S+C,0,_+B,z*o,V]);i("z",I,(C,B,z)=>u(C/o,B-_,z-S),t,e.marks.includes("tanPoints")?40:36,3,A?.034:c*.48,C=>{let B=C[0]/o,z=C[1]-_,V=C[2]-S,ne=Math.exp(-((V-.137)**2)/.0011-(z-.028)**2/.0011);return A&&(C[1]+=.019*Math.exp(-((Math.abs(B)-.071)**2)/.0016-(z-.062)**2/7e-4)),C[2]-=ne*.011*Math.exp(-((Math.abs(B)-.073)**2)/65e-5),p(B,z,V)});let M=n(t,0,_-.085,S+.096),y=e.marks.includes("tanPoints")?f(14273465):x?e.tan:l==="pirate"?f(10194049):g,E=(C,B,z,V)=>[S+C,0,_+z,B*o,V],N=[E(.056,.026,-.086,.026),E(.114,.09,-.093,.052),E(.168,.077,-.114,.039),E(a*.81,.062,-.122,.027),E(a*.937,.049,-.12,.025),E(a*.97,.006,-.119,.005)];i("z",N,(C,B,z)=>B>_-.122?m:y,M,18,2,A?.04:.009),i("z",[E(.117,.017,-.082,.011),E(.165,.079,-.09,.023),E(a*.86,.067,-.104,.022),E(a,.026,-.093,.016)],f(e.motion?2168858:3481121),t,16,2),e.motion&&i("z",[E(.117,.052,-.079,.024),E(.166,.062,-.09,.021),E(a*.65,.05,-.099,.02),E(a*.794,.023,-.102,.015),E(a*.84,.002,-.103,.01)],(C,B,z,V,ne)=>f(2693404).multiplyScalar(.69+.19*ne+.12*Math.abs(V)),(C,B,z,V,ne)=>[t,M,.5-.5*ne],12,1);let G=n(M,0,_-.093,S+.146),X=e.motion?_f(n,G,a):G,W=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:A?.028:.024;i("z",[E(.125,.021,-.085,.009),E(.189,.051,-.088,.015),E(a*.88,.049,-.092,.014),E(a+.006,.046,-.104,.012),E(a+W+.005,.042,-.118-W*.24,.013),E(a+W+.009,.029,-.134-W*.35,.009),E(a+W+.01,.001,-.142-W*.37,.001)],(C,B,z,V,ne,oe)=>{let re=e.motion?.21+.89*vt.smoothstep(oe,.29,.82):.54+.52*oe;return f(13138051).multiplyScalar(re*(1-.24*Math.exp(-V*V*65)+.13*ne))},X,20,3,-1,(C,B,z,V)=>{e.motion||(C[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*V*V),C[1]+=.008*B*B*V+.006*B*V,C[2]-=.003*Math.exp(-B*B*38)}),i("z",[E(a-.044,.014,-.014,.01),E(a-.027,.041,-.022,.027),E(a-.004,.046,-.023,.031),E(a+.017,.041,-.024,.028),E(a+.024,.022,-.021,.021),E(a+.026,.001,-.026,.002)],(C,B,z)=>{if(l==="simon"){let V=1-vt.smoothstep(Math.abs(C+.004)+.15*Math.abs(B-_),.016,.046);return f(5652029).lerp(f(13864841),V)}if(l==="belyash"){let V=Math.max(0,1-Math.abs(C)*21+.15*Math.sin(245*C+180*B));return f(4733497).lerp(f(13340034),V*(B>_-.032?.9:.35))}return e.look?f(e.look.nose).multiplyScalar(B>_-.012?1.54:.83):B>_-.012?f(4407105):f(2367779)},t,22,2,-1,(C,B,z)=>{C[0]*=1+.22*z,C[2]-=.003*Math.exp(-B*B*70)*Math.max(0,-z)});let U=[],k=[];for(let C of[-1,1]){s(t,C*.024,_-.022,S+a+.022,.011,.007,.0045,w),s(t,C*.024,_-.014,S+a+.022,.01,.0015,.002,f(5722712));let B=C*.073*o,z=n(t,B,_+.027,S+.129),V=l==="ice"||l==="sanni",ne=l==="pirate"&&C===-1;if(U.push({eye:z,pirate:ne}),e.look&&gf[l])xf(r,e,U.at(-1),C,B,_,S);else if(ne)i("z",[[S+.123,B,_+.027,.033,.004],[S+.14,B,_+.026,.028,.003],[S+.148,B,_+.027,.014,.002]],m,t,14,1,0,(K,L)=>{K[1]+=.008*L*L,K[2]-=.011*L*C});else{let K=n(z,B,_+.027,S+.147);U.at(-1).pupilBone=K;let L=e.look?f(e.look.iris):f(V?10077142:l==="mars"||l==="justin"?10050341:A?5781811:7685418),ae=e.look?.0082:V?.0068:.0091,O=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,ae+8e-4,ae+8e-4],[.1515,ae,ae],[.153,2e-4,2e-4]];i("z",O.map(([Q,j,de])=>[S+Q,B,_+.027,j,de]),(Q,j,de,ce,ge,Xe)=>{let Ve=Math.round(Xe*(O.length-1));return Ve===0?u(Q/o,j-_,de-S):Ve===1?m.clone().lerp(u(Q/o,j-_,de-S),.23):Ve===2?ge<0?f(4536113):w:Ve<6?f(2169114):Ve<8?L.clone().multiplyScalar((.81-.43*ge+.17*Math.sin(ce*32+ge*19))*(Ve===6?1:.64)):w.clone().lerp(f(3225152),Math.max(0,ge)*.52)},(Q,j,de,ce,ge,Xe)=>[z,K,vt.smoothstep(Xe,.38,.77)],26,1,-1,(Q,j,de,ce)=>{let ge=Math.max(0,1-ce*2);Q[1]+=(Q[0]-B)*C*(e.look?.19:.13)-.005*de*Math.abs(j)*ge,e.look&&(Q[2]+=.0048,Q[1]+=.0013*de),Q[2]-=(Q[0]-B)*C*.44}),s(K,B-.004,_+.032,S+.153+C*.0018,.0032,.0026,.0014,b,8),s(K,B+.006,_+.025,S+.152-C*.0026,.0014,.001,9e-4,f(11844801),6)}for(let[K,L]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])s(t,C*K*.084*o,_-.064+(L-.24)*.29,S+L*(a/.317),.0025,.0029,.003,f(3615781),6);if(e.look){let K=f(12167312);i("y",[[_-.119,C*.051,S+a-.063,5e-4,.001],[_-.11,C*.054,S+a-.064,.004,.004],[_-.093,C*.054,S+a-.069,.006,.007]],K,t,8,2);for(let L=0;L<5;L++){let ae=_-.061-.003*L,O=S+a-.06+.004*L;i("z",[[O-.077,C*(.133-.004*L)*o,ae+.023-.01*L,1e-4,1e-4],[O-.025,C*.097*o,ae+.007-.004*L,37e-5,37e-5],[O,C*.058*o,ae,55e-5,55e-5]],f(L%2?5654847:14274243),t,5,2)}}let oe=n(t,C*.107*o,_+.085,S-.052),re=h==="prick"||(e.marks.includes("odd")||!e.look&&l==="justin")&&(l==="bublik"?C<0:C>0),pe=h==="drop",q=h==="rose",J=e.motion?l==="skay"?n(oe,C*.178*o,_+.186,S-.058):vf(n,oe,C,re):null;k.push({node:oe,s:C,foldBone:J,pointed:re}),l==="skay"&&J&&C>0&&s(J,.169*o,_+.177,S-.008,.024,.007,.015,f(14987835),8);let le=J?(K,L,ae,O,Q,j)=>[oe,J,vt.smoothstep(j,.55,.84)]:oe,xe=pe?l==="mars"?1:A?.91:.81:q?.385:l==="ginger"?.38:.5,he=re?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,q?.158:.157,-.012,.037,.058],[.128-xe*.088,q?.173:.177,.006,.038,.077],[.128-xe*.178,q?.183:.18,.025,.031,.067],[.128-xe*.224,q?.188:.168,.054,.021,.043],[.128-xe*.241,q?.193:.157,.078,.003,.006]],Se=l==="stanley"&&e.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&e.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:e.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?he.map(([K,L,ae,O,Q])=>[.07+(K-.07)*.77,.09+(L-.09)*.75,-.055+(ae+.055)*.69,O*.82,Q*.72]):he;i("y",Se.map(([K,L,ae,O,Q])=>[_+K*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),C*L*o*(l==="klepa"||l==="mila"?1.23:1),S+ae,O,Q]),(K,L,ae,O,Q,j)=>{if(re&&Q<0){let de=Math.max(0,1-1.6*O*O)*Math.sin(Zn*j),ce=f(l==="alma"?6570546:5584693).lerp(g,.26*Math.abs(O));if(e.marks.includes("wideEars")||l==="skay"){let ge=f(l==="skay"?5786439:9797998);return d.clone().lerp(ge,de*(1-.64*j)*(.77+.21*Math.sin(17*O+10*j)))}return d.clone().lerp(ce,de)}return!re&&j>.44&&Q<-.4?d.clone().lerp(e.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*O*C+.22*Math.cos(8*O+4*j)):d.clone().multiplyScalar(.78+.36*j)},le,18,3,c*(A?.79:.54),(K,L,ae,O)=>{if(e.marks.includes("wideEars")&&(K[0]+=C*.099*O,K[1]+=(C>0?.033:.041)*O),e.look){let Q=e.look;if(K[0]=C*.107*o+(K[0]-C*.107*o)*Q.earW+C*.15*(Q.earSpread-1)*O,K[1]=_+.083+(K[1]-_-.083)*Q.earH,l==="shannon"){let j=vt.smoothstep(O,.49,1);K[0]+=C*.022*j,K[1]-=(C<0?.038:.021)*j,K[2]+=.062*j}if(l==="ember"&&C>0&&(K[0]+=.046*O,K[1]-=.028*O),l==="judy"&&(K[1]-=.022*O,K[2]-=.104*O,K[0]-=C*.021*O),l==="gladiolus"&&(K[1]+=.019*O,K[0]-=C*.021*O,K[2]-=.035*O),l==="shannon"&&(K[0]+=C*.013*O,K[2]+=.021*O),l==="michael"&&(K[1]-=C*.019*O,K[0]+=C*.019*O),l==="bublik"&&C>0&&(K[1]+=.024*O,K[0]+=.02*O),(l==="lilu"||l==="umka"||l==="michael")&&(K[0]+=C*.062*O),l==="stanley"){let j=vt.smoothstep(O,.49,1);K[0]-=C*.019*O,K[1]+=j*(C<0?.042+.022*L:.016+.014*L-.026*Math.exp(-32*(L-.14)**2)),K[2]+=.022*j}if(l==="rudik"&&(K[0]+=C*.052*O,K[1]-=.03*O),l==="adel"&&(K[0]-=C*.019*O,K[2]+=.021*O),l==="veterok"&&C<0){let j=vt.smoothstep(O,.6,1);K[1]-=.044*j,K[2]+=.056*j}if(l==="dimon"&&(K[0]+=C*.023*O,K[1]+=(C<0?.041:.026)*O+.019*Math.sin(Math.PI*O),K[2]-=.034*O),l==="milly"&&(K[0]-=C*.018*O,K[1]+=(C<0?.009:-.026)*O,K[2]-=.048*O),l==="freesia"&&(K[0]-=C*.009*O,K[1]+=.024*O,K[2]+=.021*O),l==="roy"&&(K[1]-=(C<0?.016:.029)*O),l==="tolik"&&(K[0]-=C*.027*O,K[1]+=.024*O),l==="belyash"&&(K[0]+=C*(C>0?.041:.009)*O,K[1]-=(C>0?.013:.056)*O),l==="justin"&&(K[1]-=C*.028*O+.012,K[2]+=.022*O,K[0]+=C*(C<0?.003:-.044)*O,K[1]+=(C<0?.044:.011)*O,K[2]+=(C>0?.022:-.04)*O),l==="alfa"&&(K[1]+=(C<0?.019:.031)*O),l==="leya"&&(K[2]-=.115*O,K[0]-=C*.016*O),l==="alya"&&(K[0]+=C*.022*O,K[1]-=(C>0?.015:.004)*O,K[2]-=.055*O),l==="alma"&&(K[1]+=C*.009*O),l==="ginger"&&(K[0]+=C*(C<0?.045:.008)*O,K[1]+=(C<0?.039:-.019)*O+.022*Math.sin(Math.PI*O),K[2]+=(C<0?-.018:.008)*O),l==="fiona"&&(K[0]+=C*.035*O,K[1]+=(.049-.013*C)*O-.028*Math.sin(Math.PI*O)),l==="klepa"&&(K[0]+=C*.025*O),(l==="klepa"||l==="mila")&&(K[1]+=.032*O,K[0]+=C*.022*O),l==="skay"){let j=vt.smoothstep(O,.62,1);K[0]+=C*(.026*j+.005*O),K[1]-=(C>0?.011:.022)*j+(C>0?0:.011*O),K[2]+=.066*j}}re?(K[0]-=C*.024*O,K[1]-=.028*O,K[2]-=.018*Math.max(0,-ae)*(1-L*L)):(K[1]+=.011*C*O-.016*L*C+(q?.014:0)*Math.sin(O*Zn),K[2]+=.009*Math.cos(L*4+C*O*3)*Math.sin(O*Zn)+.022*Math.sin(O*Zn)*L*C+.038*O*(q?1:.4),K[0]-=C*.012*O*O)})}return{ears:k,eyes:U,jaw:M,tongue:G}}var sx={justin:{traits:"4266, 4269, 4271 \u0438 4378. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E, \u043B\u0435\u0432\u043E\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u043E \u0432\u043F\u0435\u0440\u0451\u0434. \u0422\u0451\u043C\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435.",skull:1.03,muzzle:.94,length:1.06,earW:1.12,earH:1.08,earSpread:1.07,eyes:.98,chest:1.03,legs:1.04,body:1,iris:10047516,nose:1512728,photo:.81,ear:"rose",fur:1.29,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=o((a-.058)/.059,(e-.071+.34*(a-.058))/.036);i.lerp(new v(2434865),.96*s(e,.044,.123)),i.lerp(new v(16179643),.92*l*s(t,-.025,.075)),i.lerp(new v(3420984),.95*o(r/(.022+.03*s(t,.121,.24)),(e+.013)/.083)*s(t,.055,.15)),i.lerp(new v(15255195),.72*o((a-.114)/.042,(e+.035)/.05))}if(n==="ear"&&(i.lerp(new v(2435122),r>0?.89:.68),r<0&&i.lerp(new v(12494212),.52*o((r+.145)/.036,(e-.105)/.042)*s(t,-.057,.015))),n==="body"){let l=Math.sin(87*t+4*Math.sin(52*r)+32*e);i.lerp(new v(5461082),(.15+.13*l)*s(e,.57,.72));let c=s(t,.245,.434);i.lerp(new v(1974310),.95*c*s(e,.462+.45*a,.565+.45*a)),i.lerp(new v(14924938),.9*c*s(e,.738,.865)*(1-s(a,.044,.126)))}n==="tail"&&i.lerp(new v(14337445),.85*s(-t,.495,.665)*(1-s(e,.697,.793))),n==="leg"&&i.lerp(new v(15653305),.84*(1-s(e,.235,.427)))}},belyash:{traits:"4367. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0432\u0438\u0441\u0430\u0435\u0442, \u043D\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u043E\u043C \u043B\u0435\u0432\u043E\u043C \u0440\u044B\u0436\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0440\u043E\u0437\u043E\u0432\u0430\u0442\u044B\u0439 \u043D\u043E\u0441. \u0413\u043E\u043B\u043E\u0432\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430, \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0449\u0451\u043A\u0443 \u0432\u0438\u0434\u043D\u043E \u043F\u043B\u043E\u0445\u043E.",skull:.97,muzzle:.94,length:1.06,earW:.93,earH:1.15,earSpread:.9,eyes:.97,chest:1.04,legs:1.03,body:1,iris:3744796,nose:9000026,photo:.29,ear:"rose",fur:1.09,paint(r,e,t,n,i,s,o){n==="ear"&&(i.lerp(new v(16248543),.86),r>0&&i.lerp(new v(12550216),.94*o((r-.133)/.059,(e-.098)/.05))),n==="face"&&(i.lerp(new v(14929833),.43*o(r/.039,(e-.047)/.063)),i.lerp(new v(16776438),.84*s(t,.158,.24))),(n==="body"||n==="leg")&&i.lerp(new v(16448246),.53),n==="chin"&&i.lerp(new v(4863795),.86*s(t,.221,.313))}},mila:{traits:"4325. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0441\u0435\u0440\u044B\u0439 \u043B\u043E\u0431 \u0438 \u043A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0443 \u0438 \u0447\u0430\u0441\u0442\u044C \u0449\u0451\u043A.",skull:1.02,muzzle:.95,length:1,earW:1.12,earH:.85,earSpread:1.28,eyes:1.05,chest:1,legs:1,body:1,iris:4401436,nose:2236195,photo:0,ear:"prick",fur:1.16,paint(r,e,t,n,i,s,o){let a=Math.abs(r);n==="face"&&(i.lerp(new v(7366750),.85*s(e,.055,.113)),i.lerp(new v(7560007),.55*o(r/.019,(e-.055)/.056)),i.lerp(new v(15385752),.86*o((a-.072)/.044,(e-.063)/.028)),i.lerp(new v(16180936),.88*s(a,.071,.122)*(1-s(e,-.045,.017))),i.lerp(new v(4797227),.47*o((a-.072)/.037,(e-.016)/.036)*s(t,.04,.109))),n==="ear"&&i.lerp(new v(13279091),.59*s(e,.072,.16)),n==="body"&&i.lerp(new v(16772558),.91*s(t,.232,.387)*(1-s(e,.776,.957)))}},alfa:{traits:"2916 \u0438 4360. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043A\u0440\u0430\u043F \u043D\u0430 \u0433\u043E\u0440\u043B\u0435. \u0423 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F \u0432\u0435\u0442\u0432\u044C. \u0427\u0430\u0441\u0442\u044C \u043F\u044F\u0442\u043D\u0430 \u0441\u043A\u0440\u044B\u0442\u0430 \u0440\u0435\u043C\u043D\u0451\u043C.",skull:1.02,muzzle:.99,length:1.1,earW:1.02,earH:.84,earSpread:1.04,eyes:.93,chest:1.02,legs:1,body:1,iris:5649706,nose:1710363,photo:.72,ear:"drop",fur:.84,paint(r,e,t,n,i,s,o){if(n==="face"&&i.lerp(new v(3618361),.57*o(r/.061,(e+.017)/.06)*s(t,.077,.204)),n==="chin"&&i.lerp(new v(10393235),.52*o(r/.048,(t-.209)/.077)),n==="body"){let a=s(t,.315,.413),l=o((r+.066-.62*(e-.546))/.04,(e-.546)/.071),c=o((r-.057+.95*(e-.578))/.032,(e-.578)/.038),h=o((r+.009)/.027,(e-.635)/.065),u=o((r+.006)/.069,(e-.782)/.101),p=.69+.3*Math.sin(177*r+49*e)*Math.sin(194*e-87*t);i.lerp(new v(1644827),a),i.lerp(new v(14934236),a*p*s(Math.max(c,l,h,u),.08,.82))}}},leya:{traits:"4355, 4356 \u0438 2249. \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0443\u0448\u0438 \u043E\u0442\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0430\u0437\u0430\u0434. \u0417\u0430 \u0441\u0432\u0435\u0442\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0441\u043F\u0438\u043D\u0430. \u0425\u0432\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u0443\u0447\u0435\u043D \u0432\u0432\u0435\u0440\u0445.",skull:.97,muzzle:.91,length:1.09,earW:.81,earH:.8,earSpread:.84,eyes:1.03,chest:.98,legs:1.02,body:1,iris:3745053,nose:1644829,photo:.32,ear:"rose",fur:1.12,paint(r,e,t,n,i,s,o){n==="face"&&(i.lerp(new v(16775660),.75*s(Math.abs(r),.019,.063)*(1-s(e,.05,.101))),i.lerp(new v(13215605),.51*o((r+.009)/.024,(e-.085)/.066)),i.lerp(new v(5851203),.73*o((Math.abs(r)-.073)/.037,(e-.026)/.022)*s(t,.054,.105)),i.lerp(new v(16379612),.79*s(t,.15,.25))),n==="ear"&&i.lerp(new v(15387807),.63),n==="body"&&(i.lerp(new v(14268294),.89*s(e,.45,.71)*(1-s(t,.118,.296))),i.lerp(new v(16775663),.91*s(t,.146,.338))),n==="tail"&&i.lerp(new v(16774107),.84*s(e,.715,.918))}},kira:{traits:"3971. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A. \u0414\u043B\u0438\u043D\u0430 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0430 \u043F\u043E \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u0443 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",skull:.96,muzzle:.92,length:1,earW:1.18,earH:1.23,earSpread:1.13,eyes:1.07,chest:.95,legs:1,body:1,iris:7750956,nose:1578522,photo:.88,ear:"prick",fur:.91,paint(r,e,t,n,i,s,o){if(n==="face"){let a=s(t,.147,.251),l=.006+.027*a;i.lerp(new v(2236451),.96*(1-s(Math.abs(r),.025,.053))),i.lerp(new v(16183784),s(t,.129,.232)*(1-s(Math.abs(r-.003),l*.32,l))*(1-s(e,-.007,.019))),i.lerp(new v(12170673),.43*o(r/.061,(e+.082)/.025)*a)}n==="chin"&&i.lerp(new v(16118249),.96*s(t,.147,.227)),n==="body"&&(i.lerp(new v(1578779),.94*s(t,.32,.42)*(1-s(e,.62,.765))),i.lerp(new v(15722974),.86*o((r+.009)/.046,(e-.761)/.079)*s(t,.322,.431)))}},klepa:{traits:"3909\u20133913 \u0438 4377. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u0440\u043E\u0432\u044C \u0432\u044B\u0448\u0435 \u043B\u0435\u0432\u043E\u0439. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E, \u043F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0430 \u043B\u0430\u043F\u0430\u0445.",skull:.99,muzzle:.92,length:1.01,earW:1.11,earH:.71,earSpread:1.1,eyes:1.03,chest:1.06,legs:1.02,body:1.02,iris:8865316,nose:1972768,photo:.79,ear:"prick",fur:1.11,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"&&(i.lerp(new v(1841697),.95*s(t,.068,.151)*(1-s(a,.026,.057))),i.lerp(new v(15706720),.97*o((a-.047)/.022,(e-(r<0?.075:.065))/.019)*s(t,.018,.079)),i.lerp(new v(14521171),.88*o((a-.057)/.032,(e+.059)/.045)*s(t,.097,.18)),i.lerp(new v(9734019),.8*s(t,.17,.241)*(1-s(e,-.098,-.049)))),n==="chin"&&i.lerp(new v(11379610),.91*s(t,.126,.22)),n==="body"){let l=s(t,.276,.402);i.lerp(new v(1513244),.99*l),i.lerp(new v(15915699),.93*o(r/.078,(e-.806)/.107)*l),i.lerp(new v(14328168),.97*o((a-.093)/.066,(e-.515+.18*a)/.049)*l),i.lerp(new v(15656923),.93*o((r+.005)/.025,(e-.472)/.059)*l)}n==="leg"&&(i.lerp(new v(14394212),.97*(1-s(e,.273,.407))),t>0&&i.lerp(new v(1775901),.98*s(e,.135,.269)*s(a,.089,.129)))}},alya:{traits:"3593\u20133596, 4127 \u0438 4295. \u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438 \u0438 \u0441\u0435\u0434\u043B\u043E. \u0412 \u043F\u043E\u043A\u043E\u0435 \u0443\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041D\u0430 3596 \u0438\u0445 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",skull:.98,muzzle:.91,length:1.07,earW:1.15,earH:1,earSpread:1.21,eyes:1.03,chest:1.03,legs:.97,body:1.025,iris:11692588,nose:2170144,photo:.87,ear:"rose",fur:.98,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"&&(i.lerp(new v(14990726),.85*s(t,-.032,.091)),i.lerp(new v(2104863),.91*s(a,.102,.136)*s(e,-.031,.049)),i.lerp(new v(5323058),.87*o(r/(.011+.038*s(e,.065,.129)),(e-.126)/.064)),i.lerp(new v(15385999),.86*o((a-.057)/.044,(e-.067)/.042)),i.lerp(new v(7491644),.67*o(r/.032,(e+.006)/.028)*s(t,.148,.247)),i.lerp(new v(15259846),.83*(1-s(e,-.078,-.027))*s(t,.123,.23))),n==="ear"&&(i.lerp(new v(3746856),.93*(1-s(a,.109,.154))),i.lerp(new v(14200185),.89*s(a,.134,.206))),n==="body"){let l=s(e,.435+.14*t,.566+.14*t),c=o(r/.074,(e-.696)/.181)*s(t,.315,.448);i.lerp(new v(2104866),.97*l),i.lerp(new v(15719353),.91*c)}n==="leg"&&(i.lerp(new v(14660987),.91*(1-s(e,.328,.522))),i.lerp(new v(16114370),.9*(1-s(e,.067,.145))))}}},ox={skay:{traits:"\u0413\u0443\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u043E\u0442\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A\u043E\u043D\u0446\u044B \u0443\u0448\u0435\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E 4375. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u043D\u0430 \u0444\u043E\u0442\u043E 4162.",skull:1.04,muzzle:.95,length:1.02,earW:1.14,earH:1.02,earSpread:1.22,eyes:1.03,chest:1.03,legs:1,body:1,iris:10640180,nose:1644313,photo:.89,ear:"prick",fur:1.13,paint(r,e,t,n,i,s,o){if(n==="face"){let a=Math.abs(r),l=s(t,.025,.11);i.lerp(new v(855569),.88*l*o((a-.078)/.044,(e-.041)/.049)),i.lerp(new v(4209978),.46*l*o(r/.052,(e-.04)/.109)),i.lerp(new v(5788498),.24*s(t,.17,.26)*o((a-.05)/.024,(e+.077)/.032))}n==="ear"&&i.lerp(new v(1644570),.69*s(e,.187,.251)),n==="body"&&(i.lerp(new v(1184535),.61*s(e,.48,.77)),i.lerp(new v(15657183),s(t,.372,.444)*o((r-.009)/.038,(e-.575)/.049)))}},fiona:{traits:"\u0428\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0449\u0451\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A \u043D\u0430 4376. \u041D\u0430 3941 \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043C\u0435\u0436\u0434\u0443 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0438 \u0440\u044B\u0436\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.02,muzzle:.98,length:1.05,earW:1.18,earH:.84,earSpread:1.29,eyes:1.07,chest:.97,legs:1,body:1,iris:6897697,nose:1906969,photo:.92,ear:"drop",fur:1.06,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,.003,.085);i.lerp(new v(3679260),.86*l*o((a-.116+.25*e)/.022,(e-.082)/.075)),i.lerp(new v(15316075),.73*l*o((a-.057)/.034,(e-.073)/.039)),i.lerp(new v(7557696),.49*l*o(r/.023,(e-.117)/.072)),i.lerp(new v(3680032),.76*l*o((a-.066)/.032,(e-.023)/.033)),i.lerp(new v(15058845),.77*l*o((a-.082)/.069,(e+.067)/.051))}if(n==="chin"&&i.lerp(new v(16050904),.9*s(t,.14,.26)),n==="ear"&&(i.lerp(new v(13341015),.76*s(e,-.045,.124)),i.lerp(new v(5255717),.75*o((a-.15)/.036,(e-.054)/.027))),n==="body"){let l=s(t,.2,.39)*s(e,.45,.69);i.lerp(new v(2695969),.91*Math.max(l,s(e-.09*t,.52,.7)));let c=1-s(Math.abs(r-.006*Math.sin(32*e)),.009,.029+.033*s(e,.56,.81));i.lerp(new v(16182236),s(t,.36,.435)*c*s(e,.49,.59))}n==="leg"&&i.lerp(new v(14063961),.91*(1-s(e,.41,.62)))}},ginger:{traits:"\u041D\u0430 3889 \u0438 3890 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u043E\u0442\u0432\u0451\u0440\u043D\u0443\u0442\u043E \u043D\u0430\u0440\u0443\u0436\u0443, \u043B\u0435\u0432\u043E\u0435 \u043D\u0438\u0436\u0435. \u041D\u0430 3893 \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0445\u0432\u043E\u0441\u0442\u0430 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E 3881.",skull:1.05,muzzle:.97,length:.96,earW:.91,earH:1.04,earSpread:.9,eyes:.98,chest:1,legs:1,body:1.045,iris:7946785,nose:2169884,photo:.63,ear:"rose",fur:.87,paint(r,e,t,n,i,s,o){if(n==="face"){let a=s(t,.005,.087);i.lerp(new v(13994566),.68*s(e,.03,.107)),i.lerp(new v(7684135),.85*a*o((r+.005-.04*e)/.014,(e-.098)/.063)),i.lerp(new v(9063462),.65*s(t,.143,.218)*s(e,-.068,-.014)),i.lerp(new v(15384964),.6*a*o((Math.abs(r)-.098)/.041,(e+.051)/.055)),i.lerp(new v(12952961),.72*s(t,.19,.24)*(1-s(e,-.088,-.049)))}if(n==="chin"&&i.lerp(new v(15784640),.84*s(t,.14,.24)),n==="ear"){let a=o((Math.abs(r)-.139-.28*e)/.02,(e-.082)/.062);i.lerp(new v(7617567),.86*a),i.lerp(new v(14992541),.76*(1-s(e,r<0?.035:.003,r<0?.062:.026)))}(n==="body"||n==="leg")&&(i.lerp(new v(13732419),.85*(1-s(e,.38,.76))),i.lerp(new v(14986601),.65*s(t,.33,.45)*o(r/.11,(e-.62)/.18))),n==="tail"&&i.lerp(new v(15844739),.92*s(e+.23*t,.59,.87))}},mars:{traits:"\u041D\u0430 3857 \u0438 3860 \u0431\u0435\u043B\u044B\u0439 \u043A\u0440\u0430\u043F \u0441\u043B\u0435\u0432\u0430 \u043D\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0435. \u041D\u0430 \u0432\u0438\u0434\u0435\u043E 4313 \u0431\u0435\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u043E \u043E\u0442 \u043F\u044F\u0442\u0435\u043D \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u0421\u043F\u0440\u0430\u0432\u0430 \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043E.",skull:.99,muzzle:1,length:1.03,earW:1.05,earH:.75,earSpread:1.07,eyes:.98,chest:.98,legs:1.065,body:1.02,iris:10313772,nose:1381913,photo:.43,ear:"drop",fur:.91,paint(r,e,t,n,i,s,o){if(n==="body"){let a=s(t,.311,.392),l=o((r+.012-.11*(e-.77))/.056,(e-.795)/.079),c=o((r-.079)/.067,(e-.536-.32*r)/.044),h=o((r+.079)/.065,(e-.533+.33*r)/.023),u=o((r+.083)/.054,(e-.524-.2*r)/.021),p=o((r+.052)/.024,(e-.589)/.036);i.lerp(new v(1710362),a),i.lerp(new v(16117989),a*s(Math.max(l,c,h,u,p),.16,.63))}if(n==="leg"){let a=(t>0?.083:.05)+.009*Math.sin(101*r+23*t);i.lerp(new v(16118501),1-s(e,a-.018,a+.014))}n==="face"&&(i.lerp(new v(1184277),.69*s(t,.102,.193)),i.lerp(new v(15065561),.94*o((r-.027)/.017,(t-.247)/.021)*s(e,-.026,.003)),i.lerp(new v(11314327),.39*s(t,.18,.27)*o((r-.055)/.033,(e+.087)/.02))),n==="chin"&&i.lerp(new v(14736079),.72*s(t,.215,.28)*(1-s(e,-.13,-.11)))}},alma:{traits:"\u0410\u043B\u044C\u043C\u0430 \u0441 \u0413\u0443\u0434\u0432\u0438\u043D\u043E\u043C, \u0432\u0438\u0434\u0435\u043E 894. \u041D\u0430 4251 \u0438 4259 \u0441\u0442\u043E\u044F\u0442 \u043E\u0431\u0430 \u0443\u0445\u0430. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A \u0441 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430, \u0440\u044B\u0436\u0438\u0435 \u0431\u0451\u0434\u0440\u0430 \u0438 \u043F\u044B\u0448\u043D\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.02,muzzle:.92,length:1.075,earW:1.1,earH:1.075,earSpread:1.09,eyes:.94,chest:1.055,legs:.97,body:1.06,iris:5255970,nose:2301471,photo:.54,ear:"prick",fur:1.22,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,.012,.097);i.lerp(new v(13670748),.82*s(e,.02,.095)),i.lerp(new v(8671793),.78*l*o(r/.021,(e-.086)/.064)),i.lerp(new v(16180934),.89*l*o((a-.105)/.059,(e+.018)/.058)),i.lerp(new v(4207149),.81*l*o((a-.091)/.044,(e-.031)/.014)),i.lerp(new v(6444362),.72*s(t,.15,.289)*s(e,-.078,-.027))}if(n==="ear"&&(i.lerp(new v(5846823),.75*o((a-.144)/.027,(e-.152)/.065)),i.lerp(new v(14928546),.72*s(a,.157,.186))),n==="body"){let l=s(t+.024*Math.cos(43*r+29*e),.23,.41)*s(e,.39,.66);i.lerp(new v(1644827),.87*(1-s(t,.12,.27))*s(e,.45,.63)),i.lerp(new v(15586739),.92*l);let c=o((a-.081-.34*(e-.59))/.038,(e-.706)/.151);i.lerp(new v(4207403),l*c*(.7+.23*Math.sin(112*r+43*e)))}n==="leg"&&(i.lerp(new v(12814931),.92*(1-s(t,-.24,-.1))*s(e,.09,.28)*(1-s(e,.45,.65))),i.lerp(new v(16050125),.85*(1-s(e,.13,t>0?.48:.29)))),n==="tail"&&(i.lerp(new v(11828297),.93*(1-s(t,-.71,-.43))),i.lerp(new v(15124380),.84*(1-s(e+.16*t,.55,.68))))}},charlie:{traits:"\u0427\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0433\u0443\u0441\u0442\u044B\u0435 \u0431\u0440\u043E\u0432\u0438 \u043D\u0430 1956. \u0411\u043E\u0440\u043E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0441\u0431\u043E\u043A\u0443 \u043D\u0430 4247. \u0427\u0451\u0440\u043D\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442 \u043D\u0430 2567.",skull:1.04,muzzle:1.11,length:1.045,earW:1.07,earH:.79,earSpread:1,eyes:.97,chest:1.07,legs:.99,body:1.025,iris:5453351,nose:1776414,photo:.54,ear:"drop",fur:1.13,paint(r,e,t,n,i,s,o){if(n==="face"){let a=Math.abs(r),l=s(t,.031,.115),c=o((a-.077)/.054,(e-.066+.29*(a-.07))/.023);i.lerp(new v(4341825),.71*c*l),i.lerp(new v(1118741),.72*o(r/.019,(e-.084)/.077)*l),i.lerp(new v(5325627),.55*s(t,.157,.239)*o((a-.057)/.04,(e+.076)/.038))}n==="chin"&&i.lerp(new v(4997179),(.53+.21*Math.cos(128*r+25*e))*s(t,.135,.229)),(n==="body"||n==="ear"||n==="leg")&&(i.lerp(new v(1250069),.75),n==="body"&&i.lerp(new v(3287334),.47*s(t,.332,.439)*o(r/.134,(e-.626)/.18)))}},tolik:{traits:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0432\u043E\u043B\u043E\u0441\u043A\u0438 \u043F\u043E\u0434 \u043D\u043E\u0441\u043E\u043C \u043D\u0430 \u0444\u043E\u0442\u043E 4374. \u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0436\u0438\u0432\u043E\u0442\u0430 \u043D\u0430 3579.",skull:1.04,muzzle:.98,length:.95,earW:1.17,earH:1.05,earSpread:1.1,eyes:1.04,chest:1,legs:.95,body:.96,iris:5255207,nose:2170400,photo:.34,ear:"drop",fur:.82,paint(r,e,t,n,i,s,o){if(n==="face"){let a=Math.abs(r),l=s(t,.033,.115);i.lerp(new v(1118227),.82*l*o((a-.074)/.051,(e-.035)/.047)),i.lerp(new v(4144187),.44*l*o(r/.053,(e-.066)/.11)),i.lerp(new v(10064522),.36*s(t,.188,.29)*o((a-.042)/.036,(e+.089)/.024))}n==="chin"&&i.lerp(new v(10393742),.42*s(t,.205,.29)),n==="body"&&i.lerp(new v(12168348),.7*s(t,.37,.45)*o(r/.061,(e-.559)/.016)),n==="ear"&&i.lerp(new v(3157808),.52*(1-s(e,-.04,.132)))}}},ax={stanley:{traits:"3288, 3289, 3293 \u0438 3508. \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0443\u0448\u0435\u0439, \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u0441\u0435\u0434\u044B\u0435 \u0449\u0451\u043A\u0438. \u041D\u0430 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u043B\u0430\u043F\u0435 \u0431\u0435\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0432\u044B\u0448\u0435.",skull:1.02,muzzle:.94,length:1.11,earW:1.04,earH:.82,earSpread:1.03,eyes:.98,chest:1.04,legs:1.04,body:1.06,iris:6305828,nose:1776416,photo:.22,ear:"prick",fur:1.14,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.012,.091);i.lerp(new v(1118230),.98*s(e,-.031,.02));let c=o((a-.063)/.044,(e-.066+.39*(a-.063))/.029);i.lerp(new v(13865298),.92*c*l),i.lerp(new v(14066028),.79*o((a-.093)/.052,(e+.012)/.035)*l),i.lerp(new v(15590614),.94*s(a,.048,.095)*(1-s(e,-.057,-.009))),i.lerp(new v(2367782),.96*s(t,.104,.21)*o(r/(.029+.047*s(t,.153,.245)),(e+.013)/.071)),i.lerp(new v(12236207),.71*o((a-.061)/.039,(e+.078)/.025)*s(t,.188,.24))}if(n==="chin"&&i.lerp(new v(12499377),.83*s(t,.135,.234)),n==="ear"){i.lerp(new v(1973020),.78);let l=o((a-.13)/.048,(e-.145)/.068)*s(t,-.062,-.035);i.lerp(new v(14393232),.62*l)}if(n==="body"){i.lerp(new v(1776416),.97*s(e,.357,.54));let l=o(r/.077,(e-.828)/.083),c=o(r/.116,(e-.478+.33*a)/.137);i.lerp(new v(15656923),.96*s(t,.254,.41)*Math.max(l,c))}if(n==="leg"){let l=r<0;i.lerp(new v(2565414),.92*s(e,.314,.54)),i.lerp(new v(12552282),.9*(1-s(e,.25,.44)));let c=t>0?l?.32:.094:l?.25:.12;i.lerp(new v(15854562),.97*(1-s(e+.011*Math.sin(52*r+22*t),c-.044,c+.042)))}n==="tail"&&i.lerp(new v(6906201),.68*(1-s(e,.575,.7))*s(-t,.427,.64))}},simon:{traits:"2544, 2546 \u0438 2549. \u0421\u0442\u043E\u044F\u0447\u0438\u0435 \u0440\u044B\u0436\u0435\u0432\u0430\u0442\u044B\u0435 \u0443\u0448\u0438, \u0440\u043E\u0437\u043E\u0432\u044B\u0439 \u043D\u043E\u0441 \u0438 \u0431\u0435\u043B\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u041F\u0430\u043B\u0435\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0435 \u0438 \u0431\u0435\u0434\u0440\u0435, \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:.97,muzzle:.91,length:1.09,earW:1.1,earH:1.11,earSpread:1.08,eyes:.95,chest:.99,legs:1.05,body:1.02,iris:7947814,nose:11630964,photo:.84,ear:"prick",fur:1.32,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){i.lerp(new v(16776436),.84);let l=o((a-.078)/.038,(e-.068)/.051),c=o((a-.121)/.044,(e-.058)/.056);i.lerp(new v(14653790),.94*Math.max(l,c)*s(t,-.12,.049)),i.lerp(new v(15127752),.54*o(r/.068,(e+.015)/.052)*s(t,.205,.28))}if(n==="ear"&&(i.lerp(new v(14195037),.91*s(e,.051,.172)),i.lerp(new v(14065806),.92*o((a-.138)/.053,(e-.17)/.076)*s(t,-.056,-.033)),i.lerp(new v(16773079),.68*(1-s(e,.056,.124)))),n==="body"||n==="leg"){let l=.012*Math.sin(63*t+19*r)*Math.cos(57*e),c=o((t-.125-.39*(e-.74))/.077,(e+l-.738)/.118),h=o((t+.354+.28*(e-.62))/.102,(e+l-.598)/.159);i.lerp(new v(16776435),.79),i.lerp(new v(14790004),(r>0?.89:.62)*Math.max(c,h)),n==="leg"&&i.lerp(new v(15784388),.52*(1-s(e,.041,.107)))}n==="tail"&&(i.lerp(new v(16775660),.84),i.lerp(new v(15651757),.62*(1-s(-t,.417,.541)))),n==="chin"&&i.lerp(new v(16775663),.8*(1-s(e,-.126,-.106)))}},freesia:{traits:"3474\u20133477. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043B\u0431\u0443, \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445 \u0438 \u0433\u043E\u0440\u043B\u0435. \u0421\u043F\u0438\u043D\u0430 \u0441 \u0440\u044B\u0436\u0438\u043C \u043F\u043E\u0434\u0448\u0451\u0440\u0441\u0442\u043A\u043E\u043C, \u043B\u0430\u043F\u044B \u0440\u044B\u0436\u0438\u0435 \u0434\u043E \u043F\u0430\u043B\u044C\u0446\u0435\u0432.",skull:1.06,muzzle:1.02,length:.98,earW:1.05,earH:.96,earSpread:1.14,eyes:1.03,chest:1.08,legs:.97,body:1.025,iris:8803631,nose:1644570,photo:.69,ear:"fold",fur:1.27,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.031,.076);i.lerp(new v(1775381),.98*s(e,-.054,.051)),i.lerp(new v(10840375),.77*o((a-.061)/.041,(e-.06+.42*(a-.061))/.033)*l),i.lerp(new v(12814929),.89*o((a-.108)/.055,(e+.049-.32*(a-.1))/.052)),i.lerp(new v(4468776),.84*o((a-.08)/.026,(e+.002)/.049)*l),i.lerp(new v(2169883),.92*o(r/.022,(e-.095)/.09)*l),i.lerp(new v(3483171),.94*s(t,.113,.202)),i.lerp(new v(2629147),.75*s(t,.225,.298)*(1-s(e,-.074,-.021)))}if(n==="ear"&&i.lerp(new v(2431511),.86*(1-s(e,.051,.15))),n==="chin"&&i.lerp(new v(4272939),.89),n==="body"||n==="leg"){let l=.5+.5*Math.sin(104*t+68*e+21*r)*Math.sin(79*e-36*t),c=s(e-.12*t+.035*l,.372,.606);i.lerp(new v(10118715),.91),i.lerp(new v(1512726),(.99-.11*l)*c),n==="body"?(i.lerp(new v(3680545),.76*o((t-.264)/.068,(e-.721)/.176)),i.lerp(new v(13802081),.89*s(t,.338,.478)*o(r/.095,(e-.771)/.135))):i.lerp(new v(8998956),.72*(1-s(e,.061,.215)))}n==="tail"&&i.lerp(new v(2301726),.85*s(-t,.428,.706))}},gelya:{traits:"565, 566 \u0438 3478\u20133480. \u0428\u0438\u0440\u043E\u043A\u0430\u044F \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430, \u043C\u044F\u0433\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0433\u0443\u0431. \u0413\u0440\u0443\u0434\u044C \u0438 \u043D\u0438\u0437 \u0445\u0432\u043E\u0441\u0442\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u0441\u043F\u0438\u043D\u044B.",skull:1.07,muzzle:1.12,length:1.02,earW:1.04,earH:1.07,earSpread:.98,eyes:.96,chest:1.055,legs:.98,body:1.045,iris:5255457,nose:1644827,photo:.35,ear:"drop",fur:1.19,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){i.lerp(new v(15123864),.8),i.lerp(new v(16048062),.87*o((a-.095)/.073,(e+.044)/.066)),i.lerp(new v(12488799),.46*o((a-.086)/.043,(e-.063)/.025)*s(t,.02,.092)),i.lerp(new v(16246221),.82*s(t,.142,.222));let l=o((a-.053)/.039,(e+.09-.18*(a-.05))/.017);i.lerp(new v(3681061),.94*l*s(t,.135,.192))}n==="chin"&&i.lerp(new v(3746856),.93*s(e,-.134,-.102)),n==="ear"&&(i.lerp(new v(11830356),.82),i.lerp(new v(15057559),.84*s(e,-.013,.129))),(n==="body"||n==="leg")&&(i.lerp(new v(13606245),.86),i.lerp(new v(15583635),.73*(1-s(e,.349,.712))),n==="body"?(i.lerp(new v(15981754),.83*s(t,.271,.451)*(1-s(a,.04,.161))),i.lerp(new v(16772046),.63*(1-s(e,.339,.451)))):i.lerp(new v(12290136),.78*(1-s(e,.091,.34)))),n==="tail"&&i.lerp(new v(15979689),.77*(1-s(e,.48,.631)))}},milly:{traits:"4273, 2932, 895 \u0438 948. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0438 \u0443\u0448\u0430\u0445, \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u0440\u044F\u0434\u0438 \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445. \u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.03,muzzle:.91,length:1.065,earW:1.19,earH:1.1,earSpread:1.14,eyes:1.055,chest:1.06,legs:.98,body:1.015,iris:8472357,nose:1644828,photo:.43,ear:"fold",fur:1.16,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"&&(i.lerp(new v(2170656),.87),i.lerp(new v(8614754),.55*o((a-.096)/.042,(e+.019)/.052)*s(t,.023,.099)),i.lerp(new v(1184277),.84*o((a-.073)/.044,(e-.034)/.039)*s(t,.023,.099)),i.lerp(new v(7628638),.62*o(r/.041,(e-.039)/.09)*s(t,.064,.148)),i.lerp(new v(1644828),.87*s(t,.175,.273))),n==="ear"&&i.lerp(new v(5983813),.59*s(a,.127,.218)),n==="chin"&&i.lerp(new v(2499624),.87),n==="body"||n==="tail"||n==="leg"){let l=Math.sin(58*t+38*e+3*Math.sin(47*r))*Math.cos(57*e-18*t);i.lerp(new v(1842208),.92),i.lerp(new v(5457732),(.27+.22*l)*s(e,.34,.648)),n==="body"&&i.lerp(new v(1315864),.72*s(t,.218,.441)*(1-s(e,.48,.744))),n==="leg"&&i.lerp(new v(3157296),.53*(1-s(e,.058,.197)))}}}},lx={adel:{traits:"4023, 4027 \u0438 \u0432\u0438\u0434\u0435\u043E 4031. \u0423\u0437\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0441\u0435\u0434\u0438\u043D\u0430 \u043F\u043E \u043E\u0431\u0435\u0438\u043C \u0441\u0442\u043E\u0440\u043E\u043D\u0430\u043C \u043C\u043E\u0440\u0434\u044B, \u0431\u0435\u043B\u0430\u044F \u0448\u0435\u044F \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0431\u0435\u043B\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.09,muzzle:1.18,length:.84,earW:.77,earH:.82,earSpread:.78,eyes:.96,chest:1.09,legs:.97,body:1,iris:4795425,nose:1446935,photo:.71,ear:"prick",fur:.87,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){i.lerp(new v(3618619),.92),i.lerp(new v(1184278),.94*o((a-.061)/.041,(e-.045)/.057)*s(t,.016,.095)),i.lerp(new v(6776167),.57*o(r/.04,(e-.024)/.085)*s(t,.058,.17)),i.lerp(new v(11841449),.48*o(r/.035,(t-.213)/.017)*s(e,-.04,.002));let l=s(t,.156,.23)*(1-s(e+.004*Math.sin(185*t),-.097,-.037));i.lerp(new v(14999254),l*(.63+.36*s(a,.013,.067)))}if(n==="chin"&&i.lerp(new v(12828346),.79*s(t,.166,.243)*(1-s(e,-.129,-.106))),n==="ear"&&i.lerp(new v(1644828),.46+.47*s(e,.124,.211)),n==="body"){let l=s(e,.66,.79)*s(t+.019*Math.sin(r*31),.209,.278),c=s(t,.258,.407)*(1-s(a,.102,.164));i.lerp(new v(2105382),.98),i.lerp(new v(16051944),Math.max(l,c))}if(n==="leg"){let l=t>0?.36+.08*(t-.25):.089;i.lerp(new v(2302502),.98),i.lerp(new v(15920872),1-s(e+.009*Math.sin(57*r+32*t),l-.028,l+.028))}n==="tail"&&i.lerp(new v(2302502),.79)}},dimon:{traits:"4033, 4034, 4038 \u0438 \u0432\u0438\u0434\u0435\u043E 4041. \u0421\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430 \u043B\u0431\u0443, \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u0430\u0441\u043A\u0430 \u0441 \u0431\u0435\u043B\u044B\u043C \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043A\u043E\u043C. \u0423\u0448\u0438 \u0441\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",skull:1.14,muzzle:1.27,length:.78,earW:1.07,earH:1.02,earSpread:1.18,eyes:1.01,chest:1.12,legs:.96,body:1.01,iris:10771239,nose:1578265,photo:.79,ear:"rose",fur:.92,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,.005,.089);i.lerp(new v(14132851),.92);let c=o((a-.009-.11*e-.004*Math.sin(75*e))/.012,(e-.105)/.059),h=o((a-.049-.3*(e-.084))/.012,(e-.099)/.068);i.lerp(new v(4993057),.85*Math.max(c,h)*l),i.lerp(new v(3548704),.94*l*o((a-.075+.38*(e-.025))/.031,(e-.042)/.052)),i.lerp(new v(3353128),.96*s(t-.34*e,.134,.21)),i.lerp(new v(15062725),.76*o(r/.012,(t-.202)/.017)*s(e,-.03,.004))}if(n==="chin"&&(i.lerp(new v(2170397),.97),i.lerp(new v(16116703),.95*s(t,.166,.223)*(1-s(a,.022,.052))*(1-s(e,-.128,-.102)))),n==="ear"&&(i.lerp(new v(12685411),.82),i.lerp(new v(6437174),.88*o((a-.163)/.047,(e-.106)/.047)*s(t,-.057,.008))),n==="body"){i.lerp(new v(9856834),.65*s(e,.654,.81)*(1-s(t,.086,.319)));let l=s(t,.295,.413)*(1-s(a,.095,.154));i.lerp(new v(16774631),l)}n==="leg"&&(i.lerp(new v(12882273),.94*(1-s(e,.375,.63))),i.lerp(new v(16445666),1-s(e,t>0?.092:.056,t>0?.155:.097))),n==="tail"&&i.lerp(new v(12618843),.84*s(-t,.45,.69))}},veterok:{traits:"3388, 3389 \u0438 3392. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043B\u043E\u0431, \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0433\u043E\u043B\u043A\u0438 \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u0440\u043E\u0432\u0430\u0442\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0441\u0433\u0438\u0431\u0430\u0435\u0442 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E. \u0425\u0432\u043E\u0441\u0442 \u043F\u043E\u0434\u043D\u044F\u0442 \u043A\u0440\u044E\u0447\u043A\u043E\u043C.",skull:.97,muzzle:.93,length:1.05,earW:1.04,earH:1.14,earSpread:1.12,eyes:.97,chest:.98,legs:1.04,body:1.06,iris:6306341,nose:2301990,photo:.45,ear:"prick",fur:1.04,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.014,.099);i.lerp(new v(16050125),.85*s(e,.035,.126)),i.lerp(new v(13149561),.68*o(r/.042,(e-.039)/.056)*l),i.lerp(new v(5390907),.87*l*o((a-.069)/.037,(e-.019)/.039)),i.lerp(new v(16772557),.73*o((a-.106)/.047,(e+.032)/.029)*l),i.lerp(new v(4997952),.88*s(t,.17,.312))}n==="chin"&&i.lerp(new v(5719098),.87*s(t,.125,.25)),n==="ear"&&(i.lerp(new v(15058846),.7),i.lerp(new v(9857363),.72*o((a-.153)/.042,(e-.16)/.079)*s(t,-.062,-.026))),n==="body"&&(i.lerp(new v(11900788),.54*s(e,.58,.797)*(1-s(t,.13,.34))),i.lerp(new v(15785406),.81*s(t,.249,.404))),n==="leg"&&i.lerp(new v(14599068),.91*(1-s(e,.38,.69))),n==="tail"&&i.lerp(new v(10782309),.74*s(e,.77,.94)*s(-t,.47,.628))}},rudik:{traits:"3401, 3404, 3405 \u0438 3407. \u0423\u0448\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0440\u044B\u0436\u0438\u0435 \u0449\u0451\u043A\u0438, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u043A\u0440\u0430\u043F \u043D\u0430 \u043B\u0430\u043F\u0430\u0445, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0438\u0441\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u0430. \u041D\u0430 3404 \u043C\u043E\u0440\u0434\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430.",skull:.94,muzzle:.89,length:1.13,earW:1.06,earH:1.03,earSpread:1.43,eyes:.96,chest:.97,legs:1.08,body:1.035,iris:7816229,nose:1447193,photo:0,ear:"prick",fur:1.05,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){i.lerp(new v(5324853),.92);let l=s(t,-.027,.073);i.lerp(new v(3353128),.92*l*o((a-.071)/.053,(e-.017)/.045)),i.lerp(new v(11894096),.81*l*o((a-.059)/.033,(e-.062)/.023)),i.lerp(new v(14198129),.96*l*(1-s(e+.14*t,-.026,.018))),i.lerp(new v(3156523),.95*l*(1-s(a,.011,.036+.05*t))*s(e,-.062,.019)),i.lerp(new v(3945521),.87*s(t,.247,.322))}if(n==="chin"&&i.lerp(new v(12554858),.72*(1-s(t,.166,.303))),n==="ear"&&(i.lerp(new v(3944492),.88),i.lerp(new v(11830899),.88*o((a-.139-.61*(e-.132))/.049,(e-.159)/.068)*s(t,-.066,-.03))),n==="body"){let l=.43+.027*Math.sin(17*t+6*r)+.105*s(t,.102,.293);i.lerp(new v(3813936),.95*s(e,l-.047,l+.067)),i.lerp(new v(16248547),Math.max(1-s(e,l-.067,l),s(t,.248,.391)*(1-s(a,.118,.165))))}if(n==="leg"){let l=t>0?.484+.58*(t-.22):.455+.43*(t+.313),c=s(Math.sin(131*r+66*t)*Math.cos(99*e+39*r),.55,.97);i.lerp(new v(4470834),.93),i.lerp(new v(16249065),1-s(e,l-.036,l+.022)),i.lerp(new v(8871493),.61*c*(1-s(e,.16,.383)))}n==="tail"&&i.lerp(new v(15524042),.98*s(-t,.513,.69))}},roy:{traits:"2969, 3310 \u0438 3311. \u0422\u0451\u043C\u043D\u044B\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0443 \u0433\u043B\u0430\u0437, \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0433\u0430\u043B\u0441\u0442\u0443\u043A \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u041B\u0435\u0432\u0430\u044F \u043F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043B\u0430\u043F\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u043F\u0440\u0430\u0432\u043E\u0439.",skull:1.01,muzzle:.98,length:1.01,earW:1.02,earH:1.07,earSpread:1.02,eyes:1.02,chest:1,legs:1,body:1.025,iris:6766890,nose:1775382,photo:.34,ear:"fold",fur:.91,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){i.lerp(new v(13804141),.94);let l=s(t,.016,.098),c=.072-.4*(e-.028);i.lerp(new v(2432284),.98*l*o((a-c)/(.016+.026*(1-s(e,.021,.078))),(e-.042)/.054)),i.lerp(new v(8739127),.56*l*o(r/.018,(e-.093)/.045)),i.lerp(new v(15783083),.82*l*o((a-.114)/.052,(e+.069)/.046)),i.lerp(new v(3352869),.96*Math.max(s(t,.127,.242),l*o((a-.093)/.043,(e+.036)/.027)))}if(n==="chin"&&i.lerp(new v(15851463),.94*s(t,.177,.288)*(1-s(e,-.13,-.11))),n==="ear"&&(i.lerp(new v(3154720),.93),i.lerp(new v(8871997),.82*o((a-.11)/.058,(e-.132)/.038))),n==="body"){let l=s(e+.023*Math.sin(13*t),.487,.617)*(1-s(t,.076,.31));i.lerp(new v(3485226),.92*l);let c=.029+.041*o((e-.542)/.085,0);i.lerp(new v(16378058),s(t,.325,.41)*(1-s(a,c*.54,c+.019)))}if(n==="leg"){let l=t>0?r>0?.337:.092:.161;i.lerp(new v(12816219),.92*(1-s(e,.31,.565))),i.lerp(new v(15785152),.95*(1-s(e,l-.042,l+.042)))}n==="tail"&&i.lerp(new v(12026453),.91*s(-t,.46,.59))}}},cx={vincent:{traits:"3408, 3410, 3411, 3413. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0439 \u043B\u043E\u0431, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0434\u0443\u0433\u0438 \u043D\u0430\u0434 \u0443\u0437\u043A\u0438\u043C\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0438 \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u043A\u0430. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445.",skull:1.04,muzzle:.98,length:1.13,earW:1.01,earH:1.04,earSpread:1.19,eyes:.94,chest:1.04,legs:1.06,body:1.09,iris:6569513,nose:1513244,photo:.49,ear:"prick",fur:1.2,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.04,.086);i.lerp(new v(4539466),.84),i.lerp(new v(12631738),.9*s(e,.042,.149));let c=o((a-.065)/.056,(e-.063+.42*(a-.065))/.023);i.lerp(new v(14999510),.9*c*l),i.lerp(new v(10394263),.88*o((a-.124)/.039,(e+.012)/.072)),i.lerp(new v(2631471),.88*o(r/.024,(e-.031)/.066)*l),i.lerp(new v(1579296),.85*o((a-.079)/.052,(e-.038+.27*(a-.079))/.013)*l),i.lerp(new v(2565678),.99*s(t,.104,.191)),i.lerp(new v(14998989),.93*c*l),i.lerp(new v(1118486),.92*s(t,.165,.26)*(1-s(e,-.087,-.048)))}if(n==="chin"&&i.lerp(new v(2236709),.95),n==="ear"&&(i.lerp(new v(3157296),.81),i.lerp(new v(10054756),.8*o((a-.139)/.047,(e-.15)/.086)*s(t,-.065,-.031))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(61*e-33*t+18*r)*Math.cos(73*t+39*r);i.lerp(new v(9934229),.84),i.lerp(new v(3749950),(.59+.36*l)*s(e,.45,.77)),i.lerp(new v(2368555),.86*o((t-.183-.46*(e-.66))/.076,(e-.643)/.227)),i.lerp(new v(12565168),.78*o((t-.397)/.13,(e-.798)/.084)),n==="leg"&&i.lerp(new v(15328991),.95*(1-s(e,.088,.192)))}n==="tail"&&(i.lerp(new v(10920090),.81*(1-s(e+.47*-t,.849,.934))),i.lerp(new v(1908003),.9*s(-t,.71,.874)))}},shannon:{traits:"3362, 3364\u20133367, 3369. \u0417\u0430\u0433\u043D\u0443\u0442\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438 \u0443\u0448\u0435\u0439, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043E\u0432\u0430\u043B\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u0442\u0451\u043C\u043D\u044B\u0445 \u0433\u043B\u0430\u0437 \u0438 \u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043D\u043E\u0441\u043A\u0438.",skull:.97,muzzle:.91,length:1.07,earW:1.04,earH:.8,earSpread:1.02,eyes:1.08,chest:.94,legs:1.06,body:1.04,iris:5781029,nose:1381399,photo:.65,ear:"prick",fur:1.03,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.023,.074);i.lerp(new v(4802121),.84),i.lerp(new v(11182491),.63*o(r/.071,(e-.121)/.058)),i.lerp(new v(12431005),.76*o((a-.115)/.046,(e+.039)/.058));let c=o((a-.074)/.043,(e-.031+.29*(a-.074))/.049);i.lerp(new v(15851464),.99*l*c),i.lerp(new v(2170401),.88*o((a-.081)/.05,(e-.045-.15*(a-.081))/.012)*l),i.lerp(new v(2433830),.93*o(r/(.018+.032*s(t,.113,.191)),(e-.026)/.089)*l),i.lerp(new v(2697003),.98*s(t,.132,.209)),i.lerp(new v(1381399),.83*s(t,.18,.251)*(1-s(e,-.079,-.027)))}if(n==="ear"&&(i.lerp(new v(3353127),.8),i.lerp(new v(10645593),.87*o((a-.135)/.05,(e-.14)/.052)*s(t,-.062,-.023)),i.lerp(new v(6574154),.77*s(e,.176,.208))),n==="chin"&&i.lerp(new v(2697002),.92*s(t,.095,.163)),n==="body"||n==="leg"){let l=.5+.5*Math.cos(e*82+t*38)*Math.sin(t*61-r*59);i.lerp(new v(10853521),.73),i.lerp(new v(2960432),(.98-.25*l)*s(e+.029*l-.13*t,.457,.65)),i.lerp(new v(14929846),.89*o((e-.783-.4*(t-.351))/.096,(t-.374)/.142)),n==="leg"&&i.lerp(new v(15787220),.96*(1-s(e+.01*Math.sin(t*55),.123,t>0?.266:.194)))}n==="tail"&&i.lerp(new v(9603457),.66*(1-s(e+.49*-t,.838,.924))*(1-s(-t,.69,.8)))}},ember:{traits:"3393, 3396\u20133398. \u041F\u044B\u0448\u043D\u044B\u0435 \u0442\u0451\u043C\u043D\u044B\u0435 \u0449\u0451\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0438\u0437 \u043C\u043E\u0440\u0434\u044B, \u0440\u044B\u0436\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u044F\u0442\u043D\u043E \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:1.12,muzzle:.93,length:1.04,earW:1.07,earH:.93,earSpread:1.25,eyes:1.04,chest:1.09,legs:.96,body:1.05,iris:9588777,nose:2366748,photo:.52,ear:"prick",fur:1.38,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.037,.089);i.lerp(new v(2367781),.95),i.lerp(new v(9206898),.62*o((a-.119)/.045,(e+.012-.51*(a-.119))/.029)),i.lerp(new v(15122321),.91*l*o((a-.064)/.037,(e-.039+.36*(a-.064))/.051)),i.lerp(new v(3350557),.85*l*o((a-.081)/.044,(e-.035-.29*(a-.081))/.014)),i.lerp(new v(1644573),.89*l*o(r/.019,(e-.076)/.078)),i.lerp(new v(6965302),.92*s(t,.127,.209)),i.lerp(new v(15785406),.92*s(a,.022,.069)*(1-s(e,-.082,-.012))*s(t,.076,.155)),i.lerp(new v(3548968),.83*o(r/.047,(e+.023)/.048)*s(t,.16,.265))}if(n==="chin"&&i.lerp(new v(15060920),.94),n==="ear"&&(i.lerp(new v(3154467),.81),i.lerp(new v(13736803),.88*o((a-.139)/.055,(e-.143)/.067)*s(t,-.062,-.028))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(62*e+53*t)*Math.cos(37*r-38*t+21*e);i.lerp(new v(2170659),.92),i.lerp(new v(9466460),(.15+.46*l)*o((e-.56)/.228,(t+.18)/.5)),i.lerp(new v(11766114),(.31+.48*l)*o((e-.769)/.082,(t-.391)/.16)),i.lerp(new v(15849137),.92*o(r/.046,(e-.468)/.053)*s(t,.351,.42)),n==="leg"&&i.lerp(new v(13933150),.96*(1-s(e,.231,.394)))}n==="tail"&&i.lerp(new v(9859670),.7*(1-s(e-.43*t,.83,.917)))}},gladiolus:{traits:"67, 3470\u20133473. \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0432\u0438\u0441\u043A\u0430\u043C, \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0431\u043E\u0440\u043E\u0434\u0430 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u043B\u0435\u0432\u044B\u043C\u0438 \u0431\u043E\u043A\u0430\u043C\u0438.",skull:1.08,muzzle:1.08,length:1.05,earW:.87,earH:.91,earSpread:.98,eyes:.97,chest:1.12,legs:1.01,body:1.12,iris:6305055,nose:1512982,photo:.74,ear:"fold",fur:1.22,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.026,.091);i.lerp(new v(11764301),.92),i.lerp(new v(6109472),.88*o(r/.019,(e-.114)/.078)),i.lerp(new v(5059878),.89*s(a,.097,.149)*s(e,.019,.082)),i.lerp(new v(14793089),.93*o((a-.097)/.064,(e+.028)/.054)),i.lerp(new v(14397300),.81*o((a-.067)/.051,(e-.066)/.029)*l);let c=o((a-.073)/.039,(e-.025-.24*(a-.073))/.024),h=o((a-.118)/.051,(e-.026+.1*(a-.118))/.008);i.lerp(new v(2496785),.98*Math.max(c,h)*s(t,.009,.078)),i.lerp(new v(7492405),.83*s(t,.142,.252)*o(r/.034,(e+.017)/.079)),i.lerp(new v(2958881),.94*s(t,.221,.313))}if(n==="chin"&&i.lerp(new v(9007187),.78*s(t,.114,.241)),n==="ear"&&(i.lerp(new v(4270103),.94),i.lerp(new v(9921329),.83*s(e,.062,.16))),n==="body"||n==="leg"){let l=.5+.5*Math.cos(56*e-29*r)*Math.sin(66*t+21*e);i.lerp(new v(12817760),.85),i.lerp(new v(3748394),(.97-.31*l)*s(e-.19*t+.046*l,.458,.672)),i.lerp(new v(14336667),.92*s(t,.239,.441)),n==="leg"&&i.lerp(new v(12949857),.94*(1-s(e,.25,.48)))}n==="tail"&&(i.lerp(new v(5522486),.91),i.lerp(new v(13937264),.9*s(e,.784,.97)))}},johnny:{traits:"3453, 3455, 3456 \u0438 3459. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043B\u0438\u043D \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0441\u043A\u0443\u043B\u044B.",skull:1.01,muzzle:.98,length:1.16,earW:1.06,earH:1.08,earSpread:.97,eyes:.93,chest:1.06,legs:1.04,body:1.03,iris:5846816,nose:1644828,photo:.8,ear:"prick",fur:1.05,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.021,.096);i.lerp(new v(12618843),.91);let c=s(e+.48*Math.max(0,a-.063),.041,.097);i.lerp(new v(1843242),.99*c),i.lerp(new v(15384728),.94*o((a-.061)/.044,(e-.064+.39*(a-.061))/.036)*l),i.lerp(new v(1381916),.99*o(r/.015,(e-.078)/.065)*l),i.lerp(new v(15056017),.9*o((a-.122)/.047,(e+.012)/.053)),i.lerp(new v(1842210),.95*o((a-.084)/.057,(e-.029-.12*(a-.084))/.02)*l),i.lerp(new v(3552058),.97*s(t,.113,.19)),i.lerp(new v(15847852),.93*o((a-.06)/.037,(e-.065+.35*(a-.06))/.023)*l),i.lerp(new v(1776160),.97*s(t,.174,.259)*(1-s(e,-.086,-.043)))}if(n==="chin"&&i.lerp(new v(2564903),.87*s(t,.103,.19)),n==="ear"){i.lerp(new v(10050612),.85);let l=o((a-.127)/.049,(e-.181)/.098)*s(t,-.073,-.031);i.lerp(new v(3941158),.97*l),i.lerp(new v(2038556),.76*s(e,.197,.278))}if(n==="body"||n==="leg"){i.lerp(new v(13671785),.85);let l=s(e-.19*t+.019*Math.cos(31*t+15*e),.391,.543);i.lerp(new v(1909033),.98*l),i.lerp(new v(14860692),.88*o((e-.754+.49*a)/.078,(t-.414)/.158)),i.lerp(new v(15783601),.87*o(r/.09,(e-.479)/.091)*s(t,.328,.405)),n==="leg"&&i.lerp(new v(14859406),.87*(1-s(e,.133,.322)))}n==="tail"&&i.lerp(new v(14134907),.76*(1-s(e+.36*-t,.81,1.01)))}}},hx={bublik:{traits:"2528 \u0438 2530. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0442\u043E\u0438\u0442, \u043B\u0435\u0432\u043E\u0435 \u0441\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0422\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0443\u0448\u0430\u043C, \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:.97,muzzle:.93,length:1.04,earW:1.07,earH:1.04,earSpread:1.14,eyes:1.02,chest:.92,legs:1.05,body:1.03,iris:8999725,nose:1907488,photo:.45,ear:"fold",fur:1.12,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.067,.065);i.lerp(new v(4273973),.95),i.lerp(new v(14326625),l*(1-s(e,.052,.145))),i.lerp(new v(15580291),.77*o((a-.093)/.066,(e+.041)/.048)*l);let c=o((e-.026+.24*(a-.073))/.012,(a-.103)/.063),h=o(r/(.01+.23*Math.max(0,e)),(e-.09)/.063);i.lerp(new v(2432542),.89*Math.max(c,h)*l),i.lerp(new v(8543296),.7*o(r/.043,(t-.211)/.072)*s(e,-.045,.003));let u=o((e+.075-.34*(.25-t))/.02,(t-.195)/.061);i.lerp(new v(3156267),.92*Math.max(u,s(t,.222,.298)))}if(n==="chin"&&i.lerp(new v(3024164),s(t,.168,.261)),n==="ear"){i.lerp(new v(3155238),.84);let l=r<0?o((a-.151)/.041,(e-.177)/.057):o((a-.132)/.049,(e-.134)/.043);i.lerp(new v(12356445),.88*l)}if(n==="body"){let l=.485+.07*Math.sin(10*t)+.014*Math.cos(52*t+9*r),c=s(t,.254,.413),h=e-.87*a,u=o((h-.63)/.063,0)+.72*o((h-.496)/.026,0);i.lerp(new v(12882788),.93),i.lerp(new v(3419177),.96*Math.max(s(e,l-.054,l+.13)*(1-c),Math.min(1,u)*c)),i.lerp(new v(16182236),.96*c*o(r/.037,(e-.427)/.063))}n==="leg"&&(i.lerp(new v(14001005),.95),i.lerp(new v(4668210),.92*s(e+.25*t,.378,.679))),n==="tail"&&i.lerp(new v(14003324),.74*s(-t,.495,.656)*(1-s(e,.82,.993)))}},lilu:{traits:"1382, 1384 \u0438 1385. \u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438 \u043D\u0430\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430 \u0438 \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u041D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0447\u0451\u0440\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E.",skull:1.02,muzzle:1.06,length:.98,earW:1.2,earH:1.04,earSpread:1.19,eyes:1.08,chest:1.02,legs:1.02,body:1.02,iris:7882016,nose:1644315,photo:.73,ear:"prick",fur:1.23,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.016,.087);i.lerp(new v(14001522),.96),i.lerp(new v(16049873),.98*(1-s(e,-.067,.014))*s(a,.037,.106));let c=o((a-.055+.29*(e-.055))/.018,(e-.052)/.032),h=o((e-.03+.2*(a-.073))/.014,(a-.078)/.044);i.lerp(new v(3943206),.98*l*Math.max(c,h));let u=s(t-.39*e,.112,.209),p=o((a-.078)/.031,(e+.046)/.039)*l;i.lerp(new v(2104866),Math.max(u,.97*p))}if(n==="chin"&&i.lerp(new v(2170144),.97*s(t,.121,.189)),n==="ear"){i.lerp(new v(9200714),.88);let l=.148+.61*(e-.128);i.lerp(new v(14992575),.87*o((a-l)/.053,(e-.172)/.081)*s(t,-.089,-.035))}if(n==="body"){i.lerp(new v(13935214),.93);let l=s(e+.032*Math.sin(15*t),.391,.557)*(1-s(t,.023,.274));i.lerp(new v(2104865),.98*l);let c=Math.max(1-s(e,.35,.437),s(t,.278,.449)*(1-s(a,.071,.149)));i.lerp(new v(16775404),.98*c)}n==="leg"&&(i.lerp(new v(14528383),.97),i.lerp(new v(16775145),.94*Math.max(1-s(e,.093,.184),1-s(a,.049,.097)))),n==="tail"&&(i.lerp(new v(3484198),.94),i.lerp(new v(16379612),.99*Math.max(s(-t,.71,.83),1-s(e,.448,.62))))}},judy:{traits:"2361 \u0438 2367\u20132369. \u041C\u044F\u0433\u043A\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0435\u043A\u0438 \u0438 \u0443\u0433\u043E\u043B\u043A\u0438 \u043F\u0430\u0441\u0442\u0438. \u0411\u0435\u043B\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u043F\u0430\u043B\u044C\u0446\u0430\u0445 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0445 \u043B\u0430\u043F \u0438 \u043A\u043E\u043D\u0446\u0435 \u0445\u0432\u043E\u0441\u0442\u0430.",skull:.98,muzzle:.93,length:1.08,earW:.94,earH:.83,earSpread:.91,eyes:1.04,chest:1.04,legs:.97,body:1.045,iris:5516314,nose:1644058,photo:.47,ear:"fold",fur:1.05,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.065,.055);i.lerp(new v(5849651),.94),i.lerp(new v(13142355),l*(1-s(e,.075,.155))),i.lerp(new v(15582348),.89*l*o((a-.112)/.047,(e+.049)/.066));let c=o((e-.029+.45*(a-.071))/.014,(a-.101)/.055);i.lerp(new v(3416867),.95*c*l),i.lerp(new v(9789497),.74*o(r/.034,(t-.18)/.074)*s(e,-.036,.01));let h=s(t-.73*e,.188,.236);i.lerp(new v(3745570),.96*Math.max(h,l*o((a-.082)/.028,(e+.043)/.035)))}if(n==="chin"&&i.lerp(new v(3548712),.95*s(t,.123,.204)),n==="ear"&&(i.lerp(new v(3746596),.83),i.lerp(new v(11696456),.82*o((a-.144)/.049,(e-.116)/.042))),n==="body"){let l=.496+.079*s(t,-.14,.229)+.019*Math.sin(54*t+19*r);i.lerp(new v(12157261),.89),i.lerp(new v(3615528),.98*s(e,l-.072,l+.083)*(1-s(t,.245,.455)));let c=o((r-.009)/.062,(e-.495)/.092),h=o((r+.005)/.026,(e-.624)/.156);i.lerp(new v(16774625),s(t,.312,.411)*Math.min(1,1.56*c+h))}n==="leg"&&(i.lerp(new v(12946263),.95),i.lerp(new v(4600874),.94*s(e,.47,.671)),t>0&&i.lerp(new v(16775144),1-s(e+.013*Math.sin(52*r),.05,.109))),n==="tail"&&(i.lerp(new v(4206891),.91),i.lerp(new v(16774371),s(e,.965,1.035)))}},umka:{traits:"2994\u20132998. \u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u044B\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0442\u0451\u043C\u043D\u0430\u044F \u043E\u0431\u0432\u043E\u0434\u043A\u0430 \u043A\u0430\u0440\u0438\u0445 \u0433\u043B\u0430\u0437, \u043A\u0440\u0435\u043C\u043E\u0432\u044B\u0435 \u0449\u0451\u043A\u0438, \u0433\u0443\u0441\u0442\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0448\u0435\u0435.",skull:1.1,muzzle:1.04,length:1.025,earW:.95,earH:.83,earSpread:1.24,eyes:.98,chest:1.06,legs:1.02,body:1.03,iris:7685153,nose:2104606,photo:.45,ear:"prick",fur:1.1,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.04,.086);i.lerp(new v(4276028),.96);let c=1-s(e+.13*(a-.089),-.033,.036);i.lerp(new v(16050386),.99*c);let h=o(r/.055,(e-.018)/.087),u=o((a-.052)/.047,(e-.051)/.057);i.lerp(new v(13080677),l*Math.min(1,h+u)),i.lerp(new v(16047032),.9*l*o((a-.044)/.025,(e-.072)/.035));let p=o(r/(.01+.22*Math.max(e-.035,0)),(e-.119)/.076),d=o((a-.073)/.037,(e-.027-.16*(a-.073))/.024);i.lerp(new v(2104862),.99*l*Math.max(p,d)),i.lerp(new v(6444104),.78*o(r/.039,(t-.245)/.062)*s(e,-.05,.014))}if(n==="chin"&&i.lerp(new v(16050648),.92),n==="ear"&&(i.lerp(new v(12888455),.92),i.lerp(new v(6509129),.84*o((a-.143-.86*(e-.115))/.039,(e-.139)/.049))),n==="body"){let l=s(t,.238,.48),c=.39+.058*Math.sin(11*t);i.lerp(new v(2105122),.98),i.lerp(new v(15655630),.98*Math.max(1-s(e,c-.044,c+.063),l));let h=o((e-.539-.91*a)/.062,0)+.63*o((e-.686-.8*a)/.058,0);i.lerp(new v(2499877),Math.min(.97,h)*l)}n==="leg"&&(i.lerp(new v(15325370),.98),i.lerp(new v(2828327),.97*s(e,t>0?.48:.35,t>0?.64:.63))),n==="tail"&&(i.lerp(new v(2170656),.96),i.lerp(new v(15126443),.85*s(-t,.468,.642)*(1-s(e,.656,.81))))}},michael:{traits:"\u0412\u0438\u0434\u0435\u043E 4334, 46, 58 \u0438 61 \u0441. \u0428\u0438\u0440\u043E\u043A\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043F\u0430\u0440\u043D\u044B\u0435 \u0440\u044B\u0436\u0438\u0435 \u0431\u0440\u043E\u0432\u0438, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0435\u0434\u0430\u044F \u043A\u0430\u0439\u043C\u0430 \u0433\u0443\u0431.",skull:.98,muzzle:.95,length:1.13,earW:1.09,earH:1.02,earSpread:1.21,eyes:1.07,chest:.97,legs:1.03,body:1.04,iris:4728091,nose:1578522,photo:.63,ear:"prick",fur:1.23,paint(r,e,t,n,i,s,o){let a=Math.abs(r);if(n==="face"){let l=s(t,-.018,.084);i.lerp(new v(2236453),.96);let c=o((a-.047-.23*(e-.069))/.017,(e-.069)/.026),h=o((a-.114)/.05,(e+.054)/.044);i.lerp(new v(13999458),l*Math.min(1,1.25*c+1.18*h)),i.lerp(new v(1380885),.88*l*o((a-.073)/.035,(e-.028)/.024));let u=s(t,.178,.277)*(1-s(e,-.088,-.032));i.lerp(new v(13287863),.93*u);let p=o((r+.004)/(.011+.022*s(t,.201,.276)),(t-.264)/.036);i.lerp(new v(14729902),.93*p*s(e,-.035,.001))}if(n==="chin"&&i.lerp(new v(14143168),.95*s(t,.167,.236)),n==="ear"&&(i.lerp(new v(1644315),.97),i.lerp(new v(10385499),.94*o((a-.158-.71*(e-.132))/.044,(e-.163)/.075)*s(t,-.089,-.038))),n==="body"){i.lerp(new v(2170658),.98);let l=s(t,.313,.455)*(1-s(a,.06,.134));i.lerp(new v(14796450),.97*Math.max(l,1-s(e,.348,.43)))}if(n==="leg"){i.lerp(new v(2433316),.96);let l=t>0?.391:.346;i.lerp(new v(13080160),.98*(1-s(e+.015*Math.sin(42*r+53*t),l-.084,l+.062))),i.lerp(new v(15984598),1-s(e,.074,.148))}n==="tail"&&(i.lerp(new v(2367005),.93),i.lerp(new v(13804918),.91*s(-t,.51,.66)*(1-s(e,.82,1.02))))}}},gf={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function xf(r,e,t,n,i,s,o,a){let{joint:l,loft:c,ell:h,lidStrip:u}=r,{eye:p}=t,[d,g,x,f,m]=gf[e.type],w=p.pivot.y,b=e.look?.eyes??1,_=new v(a?.iris??e.look.iris),S=a?.mask??((E,N,G)=>e.face(E/e.width,N,G)),A=l(p,i,w,o+.151),P=l(p,i,w,o+.155),I=l(p,i,w,o+.155);P.name="upperLid",I.name="lowerLid",A.name="pupil",Object.assign(t,{pupilBone:A,upper:P,lower:I,period:f,scan:m,s:n,scale:b,height:d});let M=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,x+7e-4,x+7e-4],[.1523,x,x],[.153,2e-4,2e-4]];c("z",M.map(([E,N,G])=>[o+E,i,w,N,G]),(E,N,G,X,W,U)=>{let k=Math.round(U*8);if(!k)return S(E,N-s,G-o);if(k<4)return new v(k===1?2169882:1512983);if(k===4)return _.clone().multiplyScalar(.25);if(k<7){let C=Math.atan2(W,X),B=1+.14*Math.sin(9*C)+.075*Math.cos(11*C+.7);return _.clone().multiplyScalar(B*(.82-.38*W)*(k===5?1:.74))}return new v(526089).lerp(new v(3160644),.33*Math.max(0,W))},(E,N,G,X,W,U)=>[p,A,vt.smoothstep(U,.29,.51)],24,1,-1,(E,N,G,X)=>{let W=1-vt.smoothstep(X,.25,.5);E[1]+=W*((E[0]-i)*n*g*.68-.004*G*Math.abs(N)),E[2]-=(E[0]-i)*n*.44+.012*(1-vt.smoothstep(X,.125,.29))*vt.smoothstep(N*n,.6,.98)});let y=o+(e.look?0:.0058);h(p,i-.0046,w+.0053,y+.1485+n*.002,.0028,.00175,.001,new v(13228515),8),h(p,i+.004,w-.005,y+.1475-n*.0018,.00145,75e-5,65e-5,new v(8814452),6);for(let E of[1,-1]){let N=E>0?P:I,G=E>0?.014:.01;u(12,5,E>0,(X,W)=>{let U=Math.max(0,1-X*X)**.81,k=i+X*(.023+.0024*W),C=w+(k-i)*n*g*.68+E*U*(G*d+[0,.0016,.0036,.008,.016][W]),B=o+[.156,.157,.156,.154,.117][W]-.008*X*X-(k-i)*n*.44,z=S(k,C-s,B-o).clone();e.look?.paint(k,C-s,B-o,"face",z,vt.smoothstep,(ne,oe)=>Math.exp(-ne*ne-oe*oe));let V=W<2?new v(E<0&&W===0?7492938:1446932):z.multiplyScalar([0,0,.32,.72,1][W]);return{p:[k,C,B],color:V,bind:[p,N,U*[1,.99,.9,.51,0][W]]}})}}var ux={justin:[.28,1.05,.04,1.59,.96,-1],belyash:[.05,0,0,1.19,.67,1],alfa:[.12,.24,-.02,1.45,.74,1],leya:[.31,.41,.01,1.68,.78,-1],klepa:[0,0,0,1.38,1.08,-1],alya:[0,0,0,1.16,1.15,1],skay:[.19,.4,-.01,1.43,.93,1],fiona:[0,0,0,1.69,1.04,-1],sanni:[.28,.97,-.34,1.58,1.1,1],ginger:[.15,.22,.02,1.37,.81,-1],mars:[.3,1.12,.15,1.71,.84,1],alma:[.23,.7,-.08,1.32,.89,-1],charlie:[.14,.36,-.03,1.42,.71,1],stanley:[.06,.12,-.06,1.35,.49,-1],simon:[.16,.45,-.04,1.34,1.05,1],freesia:[0,0,0,1.14,.68,-1],gelya:[0,0,0,1.2,.64,1],milly:[.19,.53,-.09,1.63,.74,-1],adel:[0,0,0,1.42,.73,1],dimon:[0,0,0,1.36,.84,-1],veterok:[.23,.81,-.14,1.62,1.14,-1],rudik:[.27,1.01,.13,1.73,1.19,1],roy:[.15,.47,.04,1.31,.7,-1],tolik:[.17,.41,.05,1.58,.65,1],vincent:[.07,0,0,1.28,1.02,1],shannon:[0,0,0,1.56,1.15,-1],ember:[0,0,0,1.19,1.08,1],gladiolus:[0,0,0,1.04,.56,1],johnny:[.27,1.08,.04,1.68,.98,-1],bublik:[0,0,0,1.5,1.06,-1],lilu:[.23,.21,0,1.52,1.12,1],judy:[.32,1.1,.38,1.87,.78,1],umka:[.055,.14,-.04,1.22,1.17,1],michael:[0,0,0,1.16,.97,-1]};function _f(r,e,t){let n=r(e,0,.812,.441+t-.014);return n.name="tongueTip",(i,s,o,a,l,c)=>[e,n,vt.smoothstep(c,.42,.8)]}function vf(r,e,t,n){let i=e.pivot;return r(e,i.x+t*(n?.024:.043),i.y+(n?.086:.029),i.z+(n?0:.044))}function fx(r,e,t,n,i,s){let o=e(t,0,.596,.116);o.name="ribs",i.name="jaw",s.name="tongue";for(let{node:S,foldBone:A}of n)S.name="ear",A.name="earTip";let[a,l,c,h,u,p]=r.motion,{smoothstep:d,lerp:g}=vt,x=s.children[0],f,m=0,w=0,b=h*3.1+p;function _(S,A,P,I,M,y,E,N,G){let X=S.visit,W=S.pet||0,U=S.pickup||0,k=S.nap?.front||0,C=f===void 0?0:Math.min(.2,Math.max(0,A-f));f=A;let B=Math.max(S.moving?.65+.35*d(S.speed??1.5,1.3,3.8):0,W,.75*E,G);m+=(B-m)*(1-Math.exp(-C*(B>m?5:1.05))),w+=((S.moving?1:0)-w)*(1-Math.exp(-C*12));let z=d(Math.sin(P*.76+h)+.28*Math.sin(P*1.41),-.81,-.22),V=X?.partLips||0,ne=Math.max(m,d(a,.075,.22)*z,.68*V)*(1-k),oe=g((.17+.115*h)*(1-.24*k),h*(.86+.25*m),ne);b=(b+2*Zn*C*oe*(1+.064*Math.sin(.93*P)))%(2*Zn);let pe=(.5-.5*Math.cos(b+.17*Math.sin(b)))*(1-.43*ne);o.scale.set(1+.036*pe,1+.019*pe,1),o.position.y=o.pivot.y-t.pivot.y+.0045*pe;let q=Math.max(N,X?.close||0,k),J=Math.max(m,V),xe=g(1.07*a*z,Math.max(a,.104+.095*h),J)*(1+.096*Math.sin(b-.48))+.026*W;i.rotation.x=S.carry?.21:g(-.024+xe*(1-q),.24,U);let Se=(S.carry?0:(1-d(U,0,.57))*(1-d(q,.06,.88)))*g(l,Math.max(.29+.346*h,l),J),K=d(i.rotation.x,.025,l>0&&l<.2?.042:.112),L=Math.sin(b-1.11),ae=w*Math.sin(4*Zn*y-.76),O=K*d(Se,0,.135),Q=(.824+.149*Se+.013*L)*O;s.scale.set(O*(.85+.11*Se),O*(.57+.32*Se),Q),s.position.y=-.008+.003*Se,s.rotation.x=-i.rotation.x*.175+.019*L,s.rotation.y=c*.78*Se,x.rotation.set(Se*(.145+.11*L+.099*ae*m),Se*(.65*c+.047*Math.sin(P*2.7)),Se*(.37*c-.055*M));let j=1-(S.nap?.eyes||0);for(let{node:de,s:ce,foldBone:ge,pointed:Xe}of n){let Ve=ce===p,D=Xe?.38:1,T=(X?.time??-1)-(Ve?0:.124),$=(X?.weight||0)*d(T,0,.18)*(1-d(T,.31,.78)),ie=(P+(Ve?.07:0))%(4.1+h*1.2),fe=d(ie,1.4,1.51)*(1-d(ie,1.51,1.83))*(Ve?1:.32),se=($+.63*fe)*u*j,De=4*Zn*y+(Ve?0:.73),Me=w*D*u*j,Ue=.12*E+.19*W+.14*G;de.rotation.set(.16*N-.1*I*j-.16*se+.082*Me*Math.sin(De),j*I*M*(ce*M>0?.23:.09)-ce*.11*se,ce*((X?.ears||0)-Ue+.103*se+.084*Me*Math.cos(De))+(X?.listen||0)*(ce>0?1:.27)),ge.rotation.set(.19*Me*Math.sin(De-1.06)+D*(.068*se-.11*W),-.12*ce*se,ce*(.13*Me*Math.cos(De-.95)-.1*N-.08*Ue-.091*se))}}return{pose:_,skin:(S,A,P)=>[t,o,d(P,-.24,.088)*(1-d(P,.23,.439))]}}function dx(r,e){return function(n,i,s){let{loft:o,joint:a,ell:l}=n,c=.928,h=.441,u=.302,p=[],d=[],g=U=>new v(U),x=vt.smoothstep,f=(U,k)=>Math.exp(-U*U-k*k),m=g(16183783),w=g(2633267),b=g(1117714),_=g(13678488),S=r===3,A=r>=2,P=(U,k,C,B)=>[h+U,0,c+k,C,B],I=[[-.198,-.016,.005,.006],[-.17,-.017,.104,.116],[-.112,-.01,.161,.156],[-.047,-.008,.169,.162],[.014,-.006,.175,.156],[.061,-.008,.165,.139],[.094,-.009,.15,.121],[.123,-.01,.124,.097],[.148,-.014,.098,.073],[.169,-.025,.078,.061],[.205,-.039,.068,.054],[.248,-.051,.064,.053],[.276,-.056,.059,.049],[.296,-.054,.05,.043],[.306,-.056,.034,.033],[.311,-.055,.002,.003]];function M(U,k,C){let B=Math.abs(U),z=f((B-.071)/.049,(k-.058)/.031),V=x(k+.48*B+.003*Math.sin(183*U+49*C),.062,.104),ne=(1-x(Math.abs(U-.004*Math.sin(33*k)),.003,.014))*x(k,.033,.1),oe=Math.max(1-x(C,-.092,.047),V*(1-z),ne),re=f((B-.07)/.037,(k-.028-.27*(B-.07))/.023)*x(C,.055,.094);return m.clone().lerp(_,.6*f(B/.077,(k-.042)/.086)).lerp(w,oe).lerp(b,Math.min(1,re*1.19)).multiplyScalar((.54+.46*x(k,-.15,-.045))*(1-.64*x(C,.264,.307)*x(k,-.1,-.046)))}let y=(U,k,C)=>[(499+177*U+44*k)/1024,1-(476-44*U+177*k)/1280,C];o("z",I.map(U=>P(...U)),(U,k,C)=>M(U,k-c,C-h),s,[0,32,52,64][r],Math.min(r+1,3),.014,U=>{let k=U[0],C=Math.abs(k),B=U[1]-c,z=U[2]-h,V=f((C-.07)/.035,(B-.028)/.027),ne=x(z,.042,.098),oe=x(z,.13,.298);U[2]+=ne*(.01*f((C-.07)/.045,(B-.063)/.021)-.009*V),U[1]-=.024*oe+.019*x(-B,.055,.15)*(1-x(z,.08,.17)),U[1]+=.011*x(C,.065,.114)*(1-x(B,-.071,.019))*ne,U[0]*=1-.21*x(-B,.018,.151)*(1-x(z,.086,.16))+.018*f((B+.018)/.031,(z-.084)/.052)+.075*f((B+.05)/.045,(z-.211)/.072);let re=k/.14-.117*oe,pe=(.028-B)/.14+.32*oe,q=ne*(1-x(C,.112,.166))*(1-x(pe,.38,.76))*(1-x(z,.211,.285))*x(Math.hypot((C-.07)/.03,(B-.028-.25*(C-.07))/.02),1.05,1.6);return y(re,pe,q)});let E=a(s,0,c-.069,h+.095),N=a(E,0,c-.077,h+.14),G=i.motion?_f(a,N,u):N,X=g(2628384),W=(U,k,C,B=18,z)=>o("z",U.map(V=>P(...V)),k,C,B,2,0,z);W([[.083,-.06,.07,.042],[.132,-.068,.076,.04],[.18,-.099,.065,.028],[.246,-.129,.052,.022],[.278,-.142,.042,.017],[.289,-.14,.002,.003]],(U,k,C,B,z)=>X.clone().lerp(m,.57*x(-z,.55,1)),E),W([[.1,-.047,.074,.022],[.154,-.062,.078,.024],[.2,-.09,.07,.017],[.263,-.114,.056,.014],[.294,-.114,.039,.008],[.3,-.112,.002,.003]],X,s),W([[.105,-.061,.074,.021],[.157,-.072,.081,.036],[.201,-.085,.06,.034],[.251,-.115,.049,.03],[.278,-.119,.025,.022]],g(3151903),E),W([[.128,-.068,.021,.005],[.176,-.081,.043,.012],[.237,-.084,.041,.013],[.289,-.119,.037,.011],[.315,-.144,.032,.011],[.334,-.168,.03,.009],[.339,-.18,.023,.006],[.343,-.188,.013,.003],[.344,-.19,.001,.001]],(U,k,C,B,z,V)=>g(13662087).multiplyScalar((.12+.9*x(V,.45,.86))*(1-.29*Math.exp(-B*B*65)+.1*z)),G,22,(U,k,C,B)=>{i.motion||(U[0]-=.058*x(B,.32,.94));let z=x(B,.46,1);U[1]+=(.007*k*k*B-.007*k*B)*(1-x(B,.81,1))-.007*C*z,U[2]+=.009*C*z-.003*Math.exp(-k*k*45)*(1-z)}),o("z",[[u-.042,-.052,.02,.014],[u-.022,-.054,.036,.027],[u,-.056,.037,.031],[u+.014,-.058,.032,.028],[u+.02,-.06,.023,.02],[u+.022,-.061,.001,.001]].map(U=>P(...U)),(U,k,C,B,z)=>g(2499625).multiplyScalar(.55+.55*z+.42*Math.abs(B)),s,A?32:20,2,-1,(U,k,C)=>(U[0]*=1+.17*C,U[2]-=.002*Math.exp(-k*k*68)*Math.max(0,-C),[(510+1280*U[0]+310*(-.056-U[1]+c))/1024,1-(636-320*U[0]+1270*(-.056-U[1]+c))/1280,.78]));for(let U of[-1,1]){if(l(s,U*.0155,c-.064,h+u+.019,.008,.006,.003,b,10),A){l(s,U*.014,c-.07,h+u+.02,.004,9e-4,.001,g(7564656),8);let oe=g(13285785);o("y",[[c-.143,U*.051,h+.248,.001,.002],[c-.131,U*.054,h+.247,.004,.005],[c-.1,U*.054,h+.241,.006,.009]],oe,s,10,2);for(let re=0;re<4;re++)l(E,U*(.009+re*.009),c-.12,h+.275-re*.004,.004,.005,.004,oe,8)}if(S)for(let oe=0;oe<6;oe++){let re=c-.064-.004*oe,pe=h+.244+.004*oe;o("z",[[pe-.084,U*(.142-.005*oe),re+.025-.011*oe,12e-5,12e-5],[pe-.025,U*.099,re+.007-.004*oe,43e-5,43e-5],[pe,U*.061,re,63e-5,63e-5]],g(oe%2?5589059:15326930),s,5,3)}let k=U*.071,C=a(s,k,c+.028,h+.132);if(e)p.push({eye:C}),e(n,i,p.at(-1),U,k,c,h,{mask:M,iris:10077148});else{let oe=a(C,k,c+.028,h+.15);p.push({eye:C,pupilBone:oe});let re=g(10077148);o("z",[[.109,.035,.025],[.13,.03,.018],[.144,.025,.016],[.149,.021,.014],[.152,.019,.0135],[.153,.016,.013],[.154,.014,.0125],[.155,.011,.011],[.156,.0059,.0059],[.157,.0052,.0052],[.158,2e-4,2e-4]].map(([q,J,le])=>[h+q,k,c+.028,J,le]),(q,J,le,xe,he,Se)=>{let K=Math.round(Se*10);return K===0?M(q,J-c,le-h):K===1?g(4863795):K<6?he<0?g(2301473):b:K<9?re.clone().multiplyScalar((K===6?.58:K===7?1:.72)*(.84-.52*he+.14*Math.cos(32*xe+11*he))):g(1187110)},(q,J,le,xe,he,Se)=>[C,oe,x(Se,.42,.8)],A?36:20,1,-1,(q,J,le,xe)=>{let he=1-x(xe,.28,.7),Se=U*(q[0]-k);q[1]+=.23*Se*he-.005*le*Math.abs(J)*he,q[2]-=Se*.39+.001*J*J}),l(oe,k-.003,c+.032,h+.158+U*.002,.0021,.0015,.001,g(16383231),8),S&&l(oe,k+.006,c+.025,h+.156-U*.003,.001,7e-4,7e-4,g(10137523),6)}let B=a(s,U*.103,c+.09,h-.041),z=i.motion?vf(a,B,U,!0):null;d.push({node:B,s:U,foldBone:z,pointed:!0});let V=z?(oe,re,pe,q,J,le)=>[B,z,x(le,.55,.84)]:B;o("y",[[.054,.097,-.045,.055,.035],[.107,.11,-.04,.065,.041],[.16,.119,-.039,.062,.032],[.218,.13,-.042,.042,.027],[.263,.141,-.043,.021,.015],[.272,.142,-.043,.008,.006],[.273,.143,-.045,.001,.002]].map(([oe,re,pe,q,J])=>[c+oe*.922,U*re*.948,h+pe,q*1.04,J]),(oe,re,pe,q,J,le)=>{let xe=x(-J,.32,.92)*(1-x(le,.54,.91));return g(10851457).lerp(m,(1-Math.abs(q))*.58).lerp(g(4532770),xe)},V,A?32:18,r+1,.017,(oe,re,pe,q)=>(oe[2]-=.023*Math.max(0,-pe)*(1-re*re)*Math.sin(q*Math.PI),oe[0]+=U*.004*q*(U===1?1:-1),y(oe[0]/.14,(.028+c-oe[1])/.14,x(-pe,.12,.65)*(1-x(q,.54,.78))*.88)))}if(A){let U=[s.parent,s,.37],k=g(4995117),C=g(9201210);o("y",[[.754,0,.332,.183,.212],[.759,0,.332,.185,.215],[.782,0,.337,.182,.208],[.786,0,.337,.179,.205]],(B,z,V,ne,oe,re)=>re<.22||re>.78?C:k,U,48,1,0,B=>{B[1]-=.033*x(B[2],.32,.52)}),l(U,.024,.732,.546,.012,.014,.005,C),l(U,.024,.708,.546,.018,.018,.004,C,18)}return{jaw:E,tongue:N,eyes:p,ears:d}}}function px(r,e){let t=new Mr({vertexColors:!0,side:Zt,map:mf(),specular:3420728,shininess:39});return t.customProgramCacheKey=()=>"sanni-"+r,t.onBeforeCompile=n=>{let i=`varying vec3 dogUV; varying vec3 coatData;
`;n.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+i+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`),r>1&&(n.uniforms.picture={value:e}),n.fragmentShader=i+(r>1?`uniform sampler2D picture;
`:"")+n.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
    #include <color_fragment>
    ${r>1?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.12,dogUV.z*.97);":""}
    if(coatData.x>0.5){
     float grain=texture2D(map,vMapUv*vec2(2.0,1.3)).g;
     if(coatData.z>0.0 && coatData.z>0.38+0.74*grain)discard;
     diffuseColor.rgb*=0.52+grain*.92;
     ${r===3?"diffuseColor.rgb*=.51+.95*texture2D(map,vMapUv*vec2(5.4,2.2)).g;":""}
    }`).replace("#include <specularmap_fragment>",`
    #include <specularmap_fragment>
    specularStrength*=coatData.x<0.0?1.6:coatData.x>0.5?0.035:0.14;`)},t}function mx(r,e){let t=r.geometry,n=t.attributes,i=n.position,s=n.color,o=n.coatSurface,a=r.skeleton.bones,l=vt.smoothstep,c=new v(1909030),h=new v(16381161),u=new v;for(let p=0;p<i.count;p++){let d=a[n.skinIndex.getX(p)],g=i.getX(p),x=i.getY(p),f=i.getZ(p);if(o.getX(p)<.5)continue;if(o.getZ(p)===1){let b=d===a[1]?.28:.58,_=S=>(i.array[3*p-3+S]+i.array[3*p+3+S])*.5;i.setXYZ(p,_(0)*(1-b)+b*g,_(1)*(1-b)+b*x,_(2)*(1-b)+b*f)}if(d.pivot?.z===-.415){let b=l(x,.906,1.06)*l(f,-.668,-.46);u.copy(c).lerp(h,b),s.setXYZ(p,u.r,u.g,u.b)}if(d!==a[1])continue;if(e>1&&x<.83&&x>.37&&f>.386){let b=l(f,.386,.485)*l(x,.37,.53)*(1-l(x,.67,.78));n.portrait.setXYZ(p,.431+g*1.07,1-(.787+(.609-x)*.77),b*.9)}let m=l(f,.286,.474)*(1-l(Math.abs(g),.086,.2)),w=1-l(Math.abs(x-.678-.54*Math.abs(g)),.008,.032);u.copy(h).lerp(c,l(x+.015*Math.sin(48*f+17*g),.43,.633)*(1-m*.99*(1-w*.89))),u.multiplyScalar((.6+.4*l(.84-x,.04,.16))*(.92+.08*Math.sin(40*g+17*f))),s.setXYZ(p,u.r,u.g,u.b)}if(e===1){t.setIndex(Array.from(t.index.array.subarray(0,t.userData.smoothCount)));return}e===3&&yf(r)}function yf(r,e=1,t=4300){let n=r.geometry,i=n.attributes,s=i.position,o=i.coatSurface,a=r.skeleton.bones,l=Object.fromEntries(Object.entries(i).map(([f,m])=>[f,Array.from(m.array)])),c=Array.from(n.index.array),h=Uc(t),u=new F,p=new F,d=new F;function g(f,m,w,b,_=1){let S=l.position.length/3;u.fromBufferAttribute(i.normal,f),p.copy(b).normalize(),d.crossVectors(p,u).normalize();for(let A of[-1,0,1]){for(let[I,M]of Object.entries(i))for(let y=0;y<M.itemSize;y++)l[I].push(M.array[f*M.itemSize+y]);let P=l.position.length-3;for(let I=0;I<3;I++)l.position[P+I]+=A?A*w*d.getComponent(I):m*p.getComponent(I),l.color[P+I]*=_*(A?.84:1.19);l.coatSurface[P+1]=A,l.coatSurface[P+2]=A?0:1,l.uv[l.uv.length-1]-=A?0:.034}c.push(S,S+1,S+2)}let x=new F;for(let f=0;f<s.count;f++){if(o.getX(f)<.5||o.getZ(f)||o.getY(f))continue;let m=s.getX(f),w=s.getY(f),b=s.getZ(f),_=a[i.skinIndex.getX(f)],S=_===a[2]&&Math.abs(m)>.096&&b<.56,A=_===a[1]&&w>.52,P=_.parent===a[2]&&_.pivot.y>1,I=_.pivot?.z===-.415;if(!(!S&&!A&&!P&&!I)&&!(A&&b<.14||S&&b<.31))for(let M=0;M<(P||A?2:3);M++)x.set(m*(P?1.8:4.7)+h()*.42-.21,P?.85:S?(w-.95)*6-.24:-.94,h()*.58-.41),I&&x.set(m*7,1,h()-.6),g(f,e*(P?.008:S?.014:.034)*(.51+h()*.81),22e-5+h()*39e-5,x,.69+h()*.56)}for(let[f,m]of Object.entries(i))n.setAttribute(f,new wt(new m.array.constructor(l[f]),m.itemSize));n.setIndex(c)}function gx(r,e){let t=vt.smoothstep,n=(i,s)=>Math.exp(-i*i-s*s);return(i,s,o,a,l)=>{let c=o.isBone?o:o[0],h=e[2],u=e[3],[p,d,g]=i,x=Math.abs(p),f=d-.928,m=g-.441,w=s.clone(),b=c.parent===h&&c!==u&&c.pivot.y>1||c.parent?.parent===h&&c.parent.pivot.y>1,_=c.parent===h&&c!==u&&!b?c:!b&&c.parent?.parent===h&&c.parent!==u?c.parent:null;if(_)return a===0&&(i[2]+=.0058),i[0]=_.pivot.x+(p-_.pivot.x)*r.eyes,i[1]=_.pivot.y+(d-_.pivot.y)*r.eyes,w;if(c===h||c===u||c.parent===u){let S=t(m,.137,.218),A=1+(r.skull-1)*(1-t(m,.045,.112));i[0]*=A+(r.muzzle*.93-A)*S,i[1]-=.013*t(m,.152,.298),c===u&&(i[0]*=.86),c===h&&a===0&&f<-.042&&(i[0]*=.9),c===h&&a<0&&(i[0]*=.89,i[1]=.887+(d-.9)*1.06),c===h&&a===0&&m>.268&&f>-.04&&(i[0]*=.89),c===h&&a>0&&(i[0]*=1-.102*t(-f,.022,.13)*(1-S)),c.parent===u&&(i[0]*=.81,i[0]-=.016*t(m,.2,.34),i[1]-=.014*t(m,.21,.33),w.multiplyScalar(.24+.67*t(m,.22,.33))),a>0&&(r.paint(p,f,m,c===u?"chin":"face",w,t,n),w.multiplyScalar((.57+.43*t(f,-.148,-.064))*(1-.46*n((x-.073)/.037,(f-.027)/.026)*t(m,.05,.101))),l&&(l[2]*=r.photo))}else if(b&&a>0)r.paint(p,f,m,"ear",w,t,n),r.ear==="prick"&&w.multiplyScalar(.86+.14*Math.sin(74*p+12*f));else if(c===e[1]||c.pivot?.z===-.415){let S=c!==e[1];!S&&a>0&&(i[0]*=1+(r.chest-1)*t(g,-.12,.14)),a>0&&(r.paint(p,d,g,S?"tail":"body",w,t,n),w.multiplyScalar(1-.48*n((d-.79)/.097,(g-.46)/.14)))}else!b&&(a>0||d>.03)&&r.paint(p,d,g,"leg",w,t,n);return w}}function xx(r,e){return r<(e===3?2.12:e===2?1.94:2)?3:r<=(e===1?7.85:e?8.15:8)?2:1}var _x={looks:{...sx,...ox,...ax,...lx,...cx,...hx,sanni:{traits:"\u0413\u043E\u043B\u0443\u0431\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0431\u0435\u043B\u044B\u0435 \u0449\u0451\u043A\u0438, \u0443\u0437\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443.",photo:1}},prepare(r){if(!r.portrait||(r.motion=ux[r.type],r.type==="sanni"))return;let e=this.looks[r.type];if(!e)throw Error("\u041D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F "+r.type);r.look=e,r.hair*=e.fur,r.ear=e.ear,r.nose=.15+(r.nose-.15)*e.length},material(r){let e=r.portrait&&df["dog"+r.portrait[2]];if(!e||r.look?.photo===0)return Dc({...r,portrait:null});let t=new Nt(e);return t.colorSpace=Ot,t.needsUpdate=!0,px(3,t)},levels(r,e){let t=r.geometry,n=t.index.count;e.type==="sanni"?mx(r,3):yf(r,Math.min(1.48,e.hair/.036),e.portrait?.[2]||211);let i=t.index.count,s=t.userData.far,o=new t.index.array.constructor(i+s.length);o.set(t.index.array),o.set(s,i),t.setIndex(new wt(o,1)),delete t.userData.far;let a=r.material,l=Dc({...e,portrait:null}),c=[null,[i,s.length],[0,n],[0,i]];return h=>{let u=xx(h,r.userData.level);return u===r.userData.level?!1:(r.userData.level=u,t.setDrawRange(...c[u]),r.material=u===1?l:a,!0)}}},vx={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function Mf(r,e=0){let t=_x,n=pf.find(B=>B[3]===r);if(!n)throw Error("\u041D\u0435\u0442 \u0441\u043E\u0431\u0430\u043A\u0438 \u0432 \u0441\u0445\u0435\u043C\u0435: "+r);let i={portrait:n,look:Lc[n[1]]},s=ix(i,e);t&&t.prepare(s);let o=nx(s.look,!!t),{root:a,joint:l,ell:c,loft:h}=o,{type:u,build:p,hair:d,dark:g,pale:x,tan:f,coat:m}=s,w=l(a,0,.59,-.302),b=l(w,0,.928,.441),{ears:_,eyes:S,jaw:A,tongue:P}=(t&&u==="sanni"?dx(3,xf):rx)(o,s,b),I=s.motion?fx(s,l,w,_,A,P):null;i.mouthAnchor=new St,i.mouthAnchor.position.set(0,-.123,s.nose*.965),b.add(i.mouthAnchor);let M=(B,z,V)=>vt.smoothstep(B,z,V);h("z",(u==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([B,z,V,ne])=>[B,0,z,V*p,ne]),m,I?.skin??w,24,2,d);let E=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],N=u==="alma"||u==="justin"||u==="milly"?1.14:u==="skay"||u==="tolik"?1.09:1;if(h("y",E.map(([B,z,V,ne])=>[B,0,z,V*p*N,ne]),m,(B,z)=>[w,b,M(z,.726,.948)],24,2,d*1.35),["ice","charlie","tolik","pirate"].includes(u)||i.i<0||s.marks.includes("tanPoints")){let B=s.marks.includes("tanPoints")?624775:u==="ice"?12134444:u==="charlie"?3815731:u==="tolik"?4278131:3690832;h("y",[[.787,0,.337,.157*p,.185],[.793,0,.337,.161*p,.19],[.827,0,.35,.157*p,.181],[.832,0,.35,.15*p,.172]],(z,V,ne,oe,re)=>u==="tolik"&&Math.cos(14*Math.atan2(oe,re))>Math.abs(V-.809)*47?new v(11375211):new v(B),[w,b,.35],24,1),u==="ice"&&h("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new v(B),[w,b,.35],10,1),(u==="tolik"||u==="pirate")&&c(w,0,.771,.533,.026,.032,.006,new v(13151859))}let G=l(w,0,.705,-.415),X=s.marks.includes("curl")||["leya","sanni","kira"].includes(u)||u==="ginger"||u==="ice"||u==="snow",W={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[u]??(X?1.49:1),U=vx[u]??(u==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:u==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:u==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:u==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:X?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);h("z",U.map(([B,z,V])=>[-B,0,z,V*W,V*W]),(B,z,V,ne,oe,re)=>re>.8&&u==="pepper"?x:g,G,14,2,d*1.45);let k=[];for(let B of[-1,1])for(let z of[!0,!1]){let V=B*(z?.102:.111)*p,ne=z?.263:-.317,oe=l(a,V,.318,ne),re=l(a,V,.052,ne),pe=z?l(a,V,.052,ne):re,q=z?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],J=(he,Se,K)=>{if(s.marks.includes("tanPoints"))return x.clone().lerp(m(he,Se,K),M(Se,z?.163:.135,z?.294:.268));let L=u==="mars"?z?.076:.04:u==="justin"?.39:.255;return(s.black&&u!=="mars"?f:x).clone().lerp(m(he,Se,K),M(Se,L-.035,L+.075))};h("y",q.map(([he,Se,K,L])=>[he,V,ne+Se,K,L]),J,(he,Se)=>Se<.3?[pe,oe,M(Se,.064,.305)]:[oe,w,M(Se,.3,.565)],14,2,d*.47);let le=J(V,.04,ne);c(re,V,.048,ne+.015,.053,.044,.071,le);let xe=u==="skay"||s.marks.includes("toes")?new v(15656923):le;for(let he=-1;he<=1;he++)c(re,V+he*.029,.032,ne+.064-.01*Math.abs(he),.024,.029,.045,xe,8),c(re,V+he*.029,.021,ne+.102-.01*Math.abs(he),.009,.008,.015,new v(4472632),6);k.push({front:z,s:B,knee:oe,paw:re,wrist:pe,x:V,z:ne})}let C=o.finish(t?t.material(s):Dc(s),e*81+323);return t.levels(C,s)(1),C.userData.resident=r,{mesh:C,body:w,head:b,tail:G,ears:_,eyes:S,jaw:A,tongue:P,legs:k,P:s}}function Tf(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Rt,c=0;for(let h=0;h<r.length;++h){let u=r[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<r.length;++p){let d=r[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=bf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][p]);let g=bf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function bf(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new wt(o,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<t;g++){let x=h.getComponent(p,g);a.setComponent(p+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}var Hs=new F;function fn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Hs.copy(e),Hs[n]=0,Hs.normalize();let c=.5*o/(o+a),h=1-Hs.angleTo(r)/l;return Math.sign(Hs[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ja=class r extends oi{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new F,f=.5/o;for(let m=0,w=0;m<u.length;m+=3,w+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*s,u[m+1]=h.y*Math.sign(l.y)+c.y*s,u[m+2]=h.z*Math.sign(l.z)+c.z*s,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[w+0]=fn(x,c,"z","y",s,n),d[w+1]=1-fn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[w+0]=1-fn(x,c,"z","y",s,n),d[w+1]=1-fn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[w+0]=1-fn(x,c,"x","z",s,e),d[w+1]=fn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[w+0]=1-fn(x,c,"x","z",s,e),d[w+1]=1-fn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[w+0]=1-fn(x,c,"x","y",s,e),d[w+1]=1-fn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[w+0]=fn(x,c,"x","y",s,e),d[w+1]=1-fn(x,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:me,cos:Le,PI:Ye}=Math,yx=(...r)=>new F(...r);function Lr(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function Oe(r,e=0,t=0,n=0){let i=new kn;return r?.add(i),i.position.set(e,t,n),i}var el=new Map,Nc=new Map;function tl(r,e){return Nc.has(r)||Nc.set(r,e()),Nc.get(r)}function nt(r,e=!1){if(r.isMaterial)return r;let t=r+"-"+e;return el.has(t)||el.set(t,e?new si({color:r}):new Pi({color:r,roughness:.72})),el.get(t)}function Tn(r,e,t,n,i,s){let o=new Bt(e,nt(t));return o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial,o.position.set(n,i,s),r.add(o),o}var Mx=new yr(1,16,10),wf=new yr(1,8,6);function Te(r,e,t,n,i,s,o=s,a=s){let l=Tn(r,Math.max(s,o,a)>.23?Mx:wf,e,t,n,i);return l.scale.set(s,o,a),l}function ze(r,e,t,n,i,s,o,a,l=.025){let c=tl([s,o,a,l].join(),()=>new ja(s,o,a,1,Math.min(s/2,o/2,a/2,l)));return Tn(r,c,e,t,n,i)}function je(r,e,t,n,i,s,o,a=s,l=40){let c=tl("c"+[a/s,l].join(),()=>new xs(1,a/s,1,l)),h=Tn(r,c,e,t,n,i);return h.scale.set(s,o,s),h}function kt(r,e,t,n,i,s,o){return Tn(r,tl("tor"+[s,o],()=>new Cs(s,o,10,64)),e,t,n,i)}function Et(r,e,t,n,i=24){let s=new ai(t.map(o=>yx(...o)));return Tn(r,new Rs(s,i,n,8,!1),e,0,0,0)}function It(r,e,t,n,i,s,o){let a=tl(e,()=>{let c=new Wn;if(e==="heart")c.moveTo(0,-.86),c.bezierCurveTo(-.3,-.56,-1,.02,-.88,.5),c.bezierCurveTo(-.79,.98,-.25,1,0,.59),c.bezierCurveTo(.25,1,.79,.98,.88,.5),c.bezierCurveTo(1,.02,.3,-.56,0,-.86);else{let u=e==="star"?5:4;for(let p=0;p<u*2;p++){let d=p*Ye/u,g=p%2?u===4?.28:.49:1;c[p?"lineTo":"moveTo"](me(d)*g,Le(d)*g)}}return c.closePath(),new li(c,{depth:.2,steps:1,bevelThickness:.075,bevelSize:.06,bevelSegments:3}).center()}),l=Tn(r,a,t,n,i,s);return l.scale.setScalar(o),l}var Qa;function pt(r,e,t,n,i,s,o=.7){if(!Qa){let l=new Uint8Array(16384);for(let c=0;c<4096;c++){let h=Math.hypot(c%64-31.5,Math.floor(c/64)-31.5)/32;l.set([255,255,255,255*Math.max(0,1-h)**2.4],4*c)}Qa=new Ri(l,64,64),Qa.needsUpdate=!0}let a=new us(new pr({map:Qa,color:e,depthWrite:!1,blending:Ds,opacity:o}));return a.position.set(t,n,i),a.scale.set(s,s,1),r.add(a),a}function At(r,e=!1){r.updateWorldMatrix(!0,!0);let t=r.matrixWorld.clone().invert(),n=new Map;r.traverse(i=>{if(!i.isMesh||i.isSkinnedMesh||i.isInstancedMesh)return;let s=[i.geometry.id,i.material.type].join();n.has(s)||n.set(s,[]),n.get(s).push(i)});for(let i of n.values()){if(i.length<3)continue;let s=i[0],o=new gr(s.geometry,nt(16777215,s.material.isMeshBasicMaterial),i.length);o.castShadow=s.castShadow,o.receiveShadow=s.receiveShadow,i.forEach((a,l)=>{o.setMatrixAt(l,new tt().multiplyMatrices(t,a.matrixWorld)),o.setColorAt(l,a.material.color),a.removeFromParent()}),r.add(o)}if(e)for(let i of[!1,!0]){let s=[];if(r.traverse(l=>{!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||l.material===el.get(l.material.color.getHex()+"-"+i)&&s.push(l)}),s.length<2)continue;let o=s.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(new tt().multiplyMatrices(t,l.matrixWorld));let h=new Float32Array(3*c.attributes.position.count);for(let u=0;u<h.length;u+=3)l.material.color.toArray(h,u);return c.setAttribute("color",new wt(h,3)),l.removeFromParent(),c}),a=nt(16777215,i).clone();a.vertexColors=!0,Tn(r,Tf(o),a,0,0,0)}}function Sf(r,e){let t=[],n=new v(10265002),i=new v;r.traverse(o=>{if(o.isSprite){let a=o.material.opacity;t.push(l=>{o.material.opacity=l*a,o.visible=l>0})}if(o.isMesh)if(o.userData.indicator=e,o.isInstancedMesh){let a=Array.from({length:o.count},(l,c)=>{let h=new v;return o.getColorAt(c,h),h});t.push(l=>{a.forEach((c,h)=>o.setColorAt(h,i.lerpColors(n,c,l))),o.instanceColor.needsUpdate=!0})}else{let a=o.material.color;o.material=o.material.clone(),t.push(l=>o.material.color.lerpColors(n,a,l))}});let s;return o=>{if(o!==s){s=o;for(let a of t)a(o)}}}function Pn(r,e,t){let n=new gr(wf,nt(16777215,!0),e),i=new St;n.frustumCulled=!1,n.instanceMatrix.setUsage(lc);for(let s=0;s<e;s++)n.setColorAt(s,new v(t[s%t.length]));return r.add(n),s=>{for(let o=0;o<e;o++)s(i,o),i.updateMatrix(),n.setMatrixAt(o,i.matrix);n.instanceMatrix.needsUpdate=!0}}function nl(r,e,t,n,i=1){let s=Oe(r,e,t,n);s.scale.setScalar(i),Te(s,nt(16763761,!0),0,0,0,.117,.152,.117),Te(s,nt(16773564,!0),0,0,.012,.123,.119,.122);for(let o of[-1,1])je(s,11557431,0,.148*o,0,.067,.036,.076,12);return Te(s,16035670,0,-.196,0,.029,.052,.029),pt(s,16750138,0,0,.121,1.12,.85),s}function bx(r){let e=Oe(r),t=1472401;Te(e,t,0,0,0,.235,.166,.149),Te(e,16749630,-.065,-.022,.075,.161,.132,.097),Te(e,t,-.141,.135,0,.154,.146,.15),Te(e,16770748,-.17,.102,.083,.115,.083,.058),Te(e,1910081,-.194,.164,.128,.034),Te(e,nt(16773598,!0),-.203,.177,.155,.01),je(e,15633476,-.358,.117,0,.006,.198,.056,8).rotation.z=Ye*.5,Te(e,1393524,.243,.023,0,.176,.052,.085).rotation.z=.23,At(e);let n=[-1,1].map(i=>{let s=Oe(e,0,.055,.118*i);for(let o=0;o<3;o++){let a=Te(s,[4576471,1748158,1864090][o],.061+o*.061,.14-o*.038,0,.068,.181,.039);a.rotation.z=-.43-o*.27}return At(s),s});return(i,s,o)=>{let a=1.44*i,l=me(4.5*i);e.position.set(1.33+.36*me(a)-.5*s,2.01+.28*Le(a)+.075*l+.73*s,-.47+.41*Le(a)),e.rotation.set(.11*l,.26+.36*Le(a),-.13*Le(a)-.28*s),n.forEach((c,h)=>c.rotation.x=(h?1:-1)*(.99+.95*me(i*(o?21:17))))}}function Ef(r,e){let n=nt(10942445,!0);je(e,1455960,0,-.726,0,2.957,.287,2.72,80),je(e,2195092,0,-.59,0,2.938,.096,2.91,80);for(let[l,c,h,u]of[[-.578,2.92,16757337,.054],[-.773,2.82,12154695,.031],[-.53,2.85,2863034,.018]])kt(e,h,0,l,0,c,u).rotation.x=Ye/2;for(let l=0;l<45;l++){let c=l*2.4,h=2.41+.38*(.5+.5*me(l*7.1)),u=Oe(e,h*me(c),-.536,h*Le(c));u.rotation.y=c,Te(u,l%2?6016963:3645101,0,0,0,.06+.123*(l%3),.007,.014)}for(let l of[-1.77,-1.47,-1.15,-.93,.48,.66,1.26,1.48,1.92,2.6,3]){let c=Oe(e,2.636*me(l),-.524,2.636*Le(l));c.rotation.y=l,Te(c,5482615,0,.006,0,.247,.037,.173);for(let h=0;h<7;h++){let u=Oe(c);u.rotation.y=2*Ye*h/7,Te(u,h%2?16737416:16756378,.089,.092,0,.107,.041,.067).rotation.z=.64}Te(c,nt(16768909,!0),0,.136,0,.072)}let i=Oe(e);i.rotation.y=-.632;for(let l of[-1,1])for(let c=0;c<4;c++)Te(i,c%2?4418931:6850430,l*(.365+.078*me(c*4.77)),.034-c*.174,2.22+c*.099,.183,.143,.18),Te(i,8106060,l*.367,.14-c*.173,2.2+c*.096,.147,.069,.151);for(let l=0;l<11;l++){let c=(l-5)*.064;Et(i,[2863034,5625555,8510433][l%3],[[c,.03,1.47],[c,.061,2.23],[c,.016,2.403],[c,-.185,2.511],[c,-.54,2.587]],.061,12),Te(i,n,c,-.485,2.611+.063*me(l),.105,.068+.035*Le(l*1.7),.118)}pt(i,6485501,0,-.374,2.72,1.53,.39);let s=Pn(r,38,[14090235,8774390,16775920]),o=[16740667,16768128].map(l=>{let c=Oe(r);Te(c,l,0,0,0,.145,.05,.058),Te(c,16772557,.042,.024,0,.043,.037,.054);for(let h of[-1,1])Te(c,l,-.153,.014,.032*h,.068,.023,.027).rotation.y=h*.56;return At(c),c}),a=bx(r);return(l,c,h)=>{a(l,c,h),s((u,p)=>{let d=(p*.636+l*(1.17+.088*(p%3)))%1,g=.29*me(p*5.15),x=2.35+.32*d,f=p%3?.104-.59*d*d:-.461+.18*me(Ye*d);u.position.set(g*Le(.632)-x*me(.632),f,x*Le(.632)+g*me(.632)),u.scale.set(.019,.024+.048*(p%3?d:0),.018)}),o.forEach((u,p)=>{let d=l*.41+p*2.15+.18*c,g=2.635+.095*me(l*2.7+p);u.position.set(g*me(d),-.517,g*Le(d)),u.rotation.y=d+.21*me(7*l+p)})}}function Fc(r,e,t,n,i,s,o=7){let a=Oe(r,t,n,i);for(let l=0;l<o;l++){let c=2*Ye*l/o;Te(a,e,s*.56*me(c),s*.56*Le(c),0,.28*s,.49*s,.18*s).rotation.z=-c}return Te(a,16759591,0,0,.17*s,.41*s,.41*s,.24*s),a}function Oc(r,e,t){for(let i=1;i<e.length;i++){let[s,o,a]=e[i],[l,c,h]=e[i-1],u=Math.hypot(s-l,o-c,a-h),p=t*(1-.65*i/e.length),d=je(r,10377537,(s+l)/2,(o+c)/2,(a+h)/2,p,u,p*1.35,12);d.quaternion.setFromUnitVectors(d.position.clone().set(0,1,0),d.position.clone().set(s-l,o-c,a-h).normalize()),Te(r,10377537,s,o,a,p*1.05)}}function Bc(r,e){let t=Oe(r),n=Oe(t);Te(n,5515828,0,0,0,.032,.13,.037);let i=[-1,1].map(s=>{let o=Oe(t);return Te(o,e,.122*s,.071,0,.135,.09,.024).rotation.z=s*.51,Te(o,e,.09*s,-.067,0,.085,.068,.025).rotation.z=-s*.41,Te(o,16775375,.16*s,.089,.023,.04,.034,.012),Et(n,5977146,[[0,.11,0],[.015*s,.15,0],[.046*s,.175,0]],.006,5),At(o),o});return At(n,!0),t.traverse(s=>{s.castShadow=!1}),{g:t,wings:i}}function Af(){let r=Oe(),e=Oe(r),t=Lr(891),n=[],i=15354473,s=2720614;je(e,11821130,0,-.415,0,2.38,.54,2.06,72),je(e,14850915,0,-.68,0,2.11,.085,2.08,72),je(e,2521450,0,-.25,0,2.42,.26,2.4,72),je(e,7777636,0,-.07,0,2.38,.15,2.38,72);for(let[_,S,A,P]of[[-.175,2.4,.046,16104811],[-.37,2.38,.038,16761191],[-.08,2.365,.056,3834978]])kt(e,P,0,_,0,S,A).rotation.x=Ye/2;for(let _=0;_<50;_++){let S=2*Ye*_/50;Te(e,16764040,2.414*me(S),-.273,2.414*Le(S),.037,.053,.037)}for(let _=0;_<19;_++){let S=1.49+_*.18,A=Oe(e,2.14*me(S),0,2.14*Le(S));A.rotation.y=S,ze(A,15975053,0,.33,0,.24,.68,.095,.044),ze(A,15975053,0,.645,0,.17,.17,.086,.016).rotation.z=Ye/4;for(let P of[.23,.52])ze(A,13469794,0,P,-.066,.408,.075,.05)}Oc(e,[[-1.28,-.02,-.88],[-1.47,.85,-.95],[-1.26,1.66,-1.03],[-1.54,2.26,-1.05],[-1.43,2.86,-1.1]],.198),Oc(e,[[-1.38,1.45,-1],[-.95,2.13,-1.06],[-.47,2.33,-1.14],[.04,2.86,-1.23]],.116),Oc(e,[[-1.36,1.7,-1],[-2,2.05,-.79],[-2.15,2.44,-.71]],.106);let o=Ef(r,e),a=[15548770,16349560,16753551,16761772,12465499];for(let[_,S,A,P]of[[-2.02,2.45,-.76,.49],[-1.43,2.83,-1.06,.73],[-.75,2.71,-1.21,.56],[-.09,2.94,-1.49,.49],[-.64,3.21,-1.29,.44]]){for(let I=0;I<21;I++){let M=I*2.4,y=t()*2-1,E=P*.74*Math.sqrt(1-y*y),N=P*(.33+.27*t());Te(e,a[(I+2)%5],_+E*Le(M),S+y*P*.57,A+E*me(M),N,N*.86,N)}for(let I=0;I<9;I++){let M=I*2.4;Fc(e,I%2?16773088:16751216,_+P*.87*Le(M),S+P*.58*me(M),A+P*.94,.072+.032*(I%2),5)}}for(let[_,S,A,P]of[[-2.04,2.38,-.64,.67],[-1.65,2.54,-.27,.39],[-.83,2.69,-.55,.61],[-.39,2.8,-.81,.42],[.12,2.96,-1.17,.73]])je(e,9455157,_,S-P/2,A,.011,P,.011,7),nl(e,_,S-P,A);for(let[_,S,A]of[[-1.8,.99,1],[-1.52,1.15,.66],[1.68,.74,.96],[1.94,.57,.67]]){let P=Oe(e,_,.04,S);P.scale.setScalar(A),je(P,16768945,0,.164,0,.074,.318,.118,12),Te(P,15485e3,0,.346,0,.235,.151,.235);for(let I=0;I<5;I++)Te(P,16773071,.168*me(I*1.257),.432,.168*Le(I*1.257),.037)}for(let _=0;_<8;_++){let S=_*2.4;Te(e,14338459,.6*me(S)+.32,.014,.72+.154*_,.22,.027,.16).rotation.y=S}let l=[1398599,3378273,7978590,2528628,10144343];for(let _=0;_<142;_++){let S=t()*2*Ye,A=1.62+t()*.61,P=A*me(S),I=A*Le(S);if(!(I>1&&Math.abs(P-.36)<.77)){for(let M=0;M<3;M++){let y=(.07+t()*.15)*(I<0?1.52:1);Te(e,l[(_+M)%5],P,.65*y,I,y*.42,y,y*.23).rotation.set(.45+t()*.8,S+t()*3,t()-.5)}_%4===0&&(Fc(e,_%8?16764732:16774623,P,.32+t()*.13,I,.093,5).rotation.x=-.48)}}Et(e,s,[[2.04,0,.29],[2.25,1.35,.04],[2.25,2.44,-.1],[1.87,3.18,-.21],[.61,3.59,-.41]],.031);let h=Array.from({length:24/2},(_,S)=>{let A=-2.07+S*4.14/11;return[A,.47+Math.abs(A)*.04,Math.sqrt(2.22**2-A*A)]});h.push([2.17,.9,.13],[2.24,1.25,.04],[2.26,1.61,0],[2.26,1.97,-.04],[2.26,2.33,-.09],[2.18,2.68,-.13],[2.04,3,-.17],[1.81,3.25,-.23],[1.5,3.4,-.27],[1.17,3.51,-.32],[.82,3.57,-.38],[.47,3.61,-.43]),h.forEach(([_,S,A],P)=>{P<24/2&&Et(e,s,[[_,0,A],[_+.03,S*.68,A],[_,S,A]],.015,7);for(let M of[-1,1])Te(e,s,_+.084*M,S-.19,A-.07,.061,.14,.03).rotation.z=-M*.87;let I=Oe(r,_,S,A);Fc(I,[16276360,16755234,i,16774622,12221652][P%5],0,0,0,.17).rotation.x=-.33,At(I),n.push(I)}),je(e,11560521,-1.69,.55,.44,.024,1.1);let u=Oe(r,-1.69,1.13,.53);for(let _=0;_<6;_++){let S=Oe(u);S.rotation.z=Ye*_/3,Te(S,_%2?3129010:16759353,.07,.17,0,.098,.192,.036).rotation.z=-.66}Te(u,16772820,0,0,.052,.082);let p=Bc(r,5623004),d=Bc(r,16751139),g=Pn(r,44,a),x=Pn(r,41,[16765044,16775833,16773070]),f=Array.from({length:8},()=>pt(r,16757815,0,0,0,.45)),m=Array.from({length:6},(_,S)=>Bc(r,[16742484,16761395,5699034][S%3])),w=pt(r,16757601,-1.2,2.5,-1.87,4,.65),b=pt(r,6344366,1.31,1.8,-1.75,4,.42);return At(u),At(e,!0),{root:r,marks:n,span:6.74,center:1.13,pitch:.304,light:[-1.3,2.49,.73],pet:[.32,.005,.16,2.2,-.68],angle:.095,animate(_,S,A,P,I){o(_,S,A),u.rotation.z=-_*1.35-S*4.3-I*Ye,p.g.visible=!0,p.g.position.set(-.42+.39*Le(_*1.7)-.45*S,2.72+.21*me(_*3)-.77*S,.65+.64*S),p.g.rotation.z=-.37*Le(_*1.7),p.wings.forEach((M,y)=>M.rotation.y=(y-.5)*(.9+me(_*16+1))),d.g.position.set(1.51+.21*Le(_*.85)-1.75*S,1.11+.28*me(_*1.9)+.51*S,.69+.42*me(_)+1.16*S),d.g.rotation.z=.29*me(_*1.9),d.wings.forEach((M,y)=>M.rotation.y=(y-.5)*(.9+me(_*16))),w.material.opacity=.6+.1*Le(_),b.material.opacity=.33+.07*me(_)+.21*S,m.forEach(({g:M,wings:y},E)=>{let N=E*Ye/3+_*.88;M.visible=A||S>.01,M.position.set(.03+2.39*Le(N),1.81+1.23*me(N),.77+.85*Le(N*.9)),M.scale.setScalar((A?.77:S*.75)*(1+.054*me(6*_+E))),M.rotation.z=.33*me(_*3+E),y.forEach((G,X)=>G.rotation.y=(X-.5)*(1.08+me(_*16+E)))}),x((M,y)=>{let E=y*2.39+.32*_,N=.5+.5*me(3*_+y);M.position.set(2.44*me(E),1.37+1.14*me(.75*_+3.1*y)+.1*Le(2*_+y),.29+1.2*Le(E)),M.scale.setScalar(.011+.024*N),y<f.length&&(f[y].position.copy(M.position),f[y].material.opacity=.45+N*.52)}),g((M,y)=>{let E=(_*.46+y*1.71)%4.5;M.position.set(-1.35+y%7*.42+.67*me(y*3+E*1.6)+S*.5+.26*P,3.56-E,-1+1.52*Le(y*27+E)),M.rotation.set(_+y,.3*y,_*.88),M.scale.set(.051,.022,.035).multiplyScalar(E<3.51?1:0)})}}}var Jn=16101724,Tx=12795972,Vi=16772817,Cf=3744054,wx=1600630;function Rf(r,e,t,n,i){let s=Oe(r,e,t,n),o=Oe(s),a=i?Vi:12941628;Te(o,i?15561314:2397340,0,.219,0,.187,.198,.155),Te(o,a,0,.479,0,.237,.217,.202),Te(o,Vi,0,.421,.172,.12,.082,.051),Te(o,Cf,0,.449,.214,.04,.027,.02);for(let c of[-1,1]){let h=Oe(o,c*.157,.637,0);h.rotation.z=-c*.25,Te(h,a,0,i?.114:0,0,.085,i?.218:.093,.056),Te(h,15832448,0,i?.125:0,.031,.053,i?.151:.06,.032),Te(o,Cf,.096*c,.513,.186,.024,.031,.022),Te(o,Vi,.096*c-.006,.527,.203,.009),Te(o,a,.136*c,.079,.092,.098,.077,.108),Te(o,a,.196*c,.235,0,.076,.121,.072).rotation.z=c*.48,Te(o,16163476,.151*c,.442,.15,.043,.023,.013)}return It(o,"heart",nt(16764006,!0),0,.237,.158,.061),At(o),(c,h,u,p)=>{let d=3.1*c+(i?0:Ye),g=Math.max(0,me(d))**2;s.position.y=t+(.054+.19*h+(u?.157:0))*g,s.rotation.set(.062*Le(d)-.12*h,(i?-.46:.53)+.22*Le(d*.5),.107*me(d)+.21*p)}}function If(r,e){ze(e,1591128,0,-.301,0,4.96,.29,3.61,.14),ze(e,Jn,0,-.215,0,4.962,.067,3.64,.033),ze(e,wx,0,3.291,-1.62,5.02,.216,.51,.099),ze(e,Jn,0,3.337,-1.345,5.09,.071,.089,.032);for(let c=0;c<20;c++)ze(e,c%2?16742756:Vi,-2.36+c*.248,3.245,-1.34,.25,.147,.175,.064);let t=Oe(e,0,3.33,-1.235);je(t,Tx,0,0,0,.452,.128,.452,48).rotation.x=Ye/2,kt(t,Jn,0,0,.074,.439,.042);for(let c of[0,Ye/2])ze(t,nt(16773335,!0),0,0,.094,.582,.19,.074,.041).rotation.z=c;pt(t,16750148,0,0,.159,1.66,.35);for(let c of[-1,1]){ze(e,2454658,c*2.365,1.675,-1.396,.162,3.17,.145,.05),ze(e,Jn,c*2.365,1.675,-1.313,.035,3.17,.031),nl(e,c*2.347,2.677,-1.147,1.19),je(e,Jn,c*2.347,3.01,-1.147,.016,.32);for(let h=0;h<4;h++){let u=-1.24+c*(.425+h*.108);Et(e,h%2?16286056:13390157,[[u,2.932,-1.184],[u+c*.124,2.658,-1.184],[-1.24+c*(.688+h*.043),1.944,-1.163],[u+c*.083,1.495,-1.157]],.072,12)}ze(e,Jn,-1.24+c*.75,1.957,-1.066,.241,.077,.064)}ze(e,Jn,-1.239,2.961,-1.184,1.87,.058,.094);for(let c=0;c<6;c++)Te(e,nt(16768135,!0),-1.773+c*.207,2.44+.109*me(2.4*c),-1.315,.021);for(let c=0;c<10;c++)ze(e,2980224,-2.435,.798,-1.39+c*.277,.085,1.427,.267);let n=Oe(e,-2.49,.767,.23);n.rotation.y=-Ye/2,je(n,Jn,0,0,0,.411,.059).rotation.x=Ye/2,Te(n,Vi,0,-.088,.043,.181,.14,.037);for(let c=0;c<4;c++)Te(n,Vi,(c-1.5)*.136,.174-.04*(c-1.5)**2,.043,.059,.079,.034);for(let c=0;c<3;c++)ze(e,[Vi,16748656,16763508][c],1.382,1.318+c*.137,-.676,.577,.144,.58,.067),ze(e,15571810,1.225,1.318+c*.137,-.382,.064,.125,.018);for(let c=0;c<25;c++)Te(e,nt(16761710,!0),-2.27+c*.189,-.333,1.802,.026,.026,.015);let i=Rf(r,1.36,1.647,-.548,!0),s=Rf(r,-1.71,.075,.306,!1),o=Oe(r);Te(o,15882575,0,0,0,.161);for(let c of[0,Ye/2])kt(o,Jn,0,0,0,.156,.016).rotation.y=c;It(o,"star",nt(16774350,!0),0,0,.163,.077),pt(o,16748103,0,0,.164,.62,.48);let a=Pn(r,40,[16766072,16772257,16755063]),l=pt(r,16760166,-.72,1.56,.36,2.44,.36);return(c,h,u,p)=>{i(c,h,u,p),s(c,h,u,p);let d=2.24*c;o.position.set(-1.61+.28*Le(d)+.68*h,.237+.56*Math.abs(me(d))+.83*h,1.28+.07*Le(d)),o.rotation.z=3*Le(d)+p,l.material.opacity=.31+.08*Le(2*c)+.18*h,a((g,x)=>{let f=(x*.382+.19*c)%1,m=-1.06+.45*f+(.37+.62*f)*Le(x*13+c);g.position.set(m,1.948-1.2*f,.272+.52*me(x+c)),(u||h>.01)&&(g.position.x+=1.38*(u?1:h)*(1+me(x*2.33))),g.scale.setScalar((.009+.016*(u?1:h))*me(Ye*f))})}}var di=1805453,Pf=7000775,Gt=16774365,kc=13007694,Dr=16741979,$n=2311002;function Sx(r,e,t,n,i,s){let o=i*.285;je(r,Gt,e,t+i*.435,n,o,i*.87),je(r,s,e,t+i*.925,n,o*.84,i*.15),je(r,s,e,t+i*.41,n,o*1.025,i*.33),ze(r,Gt,e,t+i*.41,n+o,.08,.04,.01)}function Ex(r,e,t,n){je(r,15300951,e,t+.155,n,.21,.31,.149),je(r,16759178,e,t+.29,n,.224,.059);for(let i=0;i<8;i++){let s=2.4*i,o=i%2?.13:.079;Te(r,[4291672,6861939,4036729][i%3],e+o*Le(s),t+.45+i*.016,n+o*me(s),.089,.27,.043).rotation.set(0,-s,-o*5.7,"YXZ")}}function Ax(r,e,t,n){kt(r,di,e,t,n,.29,.04),je(r,Gt,e,t,n,.29,.04).rotation.x=Ye/2;for(let i=0;i<12;i++){let s=i*Ye/6;ze(r,$n,e+.242*me(s),t+.242*Le(s),n+.025,.015,.037,.014).rotation.z=-s}Et(r,$n,[[e-.1,t+.093,n+.03],[e,t,n+.03],[e+.173,t+.112,n+.03]],.014,15),Te(r,Dr,e,t,n+.04,.031)}function Lf(){let r=Oe(),e=Oe(r),t=[],n=If(r,e);ze(e,di,0,-.17,0,4.87,.35,3.54,.168),ze(e,Gt,0,-.039,0,4.83,.14,3.51,.062);for(let g=-4;g<=4;g++)for(let x=-3;x<=3;x++)ze(e,(g+x)%2?5742494:16768426,g*.53,.043,x*.485,.522,.04,.477,.012);ze(e,di,0,1.58,-1.62,4.85,3.45,.29,.14),ze(e,3373444,0,1.65,-1.48,4.62,3.17,.085,.043);for(let g=0;g<10;g++)for(let x=0;x<3;x++)ze(e,8436140,-2.066+g*.459,.28+x*.468,-1.41,.448,.46,.046,.023);ze(e,Gt,0,1.418,-1.352,4.658,.105,.18,.039),ze(e,3572103,-2.34,.81,-.14,.19,1.52,3.08,.06),ze(e,16106121,-2.34,1.56,-.14,.218,.088,3.13);let i=-1.24,s=2.163;kt(e,Gt,i,s,-1.3,.646,.077),je(e,nt(4278664,!0),i,s,-1.379,.643,.088).rotation.x=Ye/2,Te(e,nt(16768669,!0),i-.21,s+.163,-1.314,.175,.175,.016);for(let[g,x,f]of[[.135,-.19,.25],[.265,-.11,.196],[.37,-.18,.167],[-.32,-.21,.17]])Te(e,Gt,i+g,s+x,-1.316,f,f*.49,.04);ze(e,Gt,i,s,-1.269,.052,1.232,.057),ze(e,Gt,i,s,-1.266,1.24,.052,.059),Ax(e,.05,2.29,-1.32);let o=Oe(r,.05,2.29,-1.24);ze(o,Dr,0,.088,0,.019,.205,.018);let a=Oe(r,.05,2.29,-1.218);ze(a,$n,0,.083,0,.011,.217,.016);let l=Oe(r,1.657,.976,-.178);ze(l,Gt,0,0,0,1.095,.32,.067,.028),ze(l,di,0,.012,.059,.28,.044,.064),ze(l,kc,0,-.092,-.304,.99,.049,.56);let c=Oe(r,1.66,1.38,.33);ze(c,16761416,0,0,0,.47,.13,.12,.06);for(let g of[-1,1])for(let x of[-1,1])Te(c,16761416,.216*g,.066*x,0,.096);It(c,"heart",Dr,0,0,.071,.058);for(let g=0;g<2;g++){ze(e,kc,1.4,1.76+g*.482,-1.151,1.48,.089,.51);for(let x=0;x<5;x++)Sx(e,.86+x*.257,1.806+g*.482,-1.132,x%2?.31:.377,[Dr,di,15707968,6326460,Pf][(x+g)%5])}ze(e,Pf,1.657,.627,-.708,1.199,1.11,1.04,.063);for(let g=0;g<2;g++)ze(e,Gt,1.657,.29+g*.343,-.178,1.095,.32,.067,.028),ze(e,di,1.657,.301+g*.343,-.119,.28,.044,.064);ze(e,kc,1.654,1.192,-.69,1.302,.112,1.139,.048),Ex(e,1.933,1.249,-.511),ze(e,di,-.157,.295,.33,1.918,.463,1.119,.117),ze(e,Gt,-.157,.552,.33,2.66,.237,1.945,.118),ze(e,5347486,-.157,.679,.33,2.586,.139,1.897,.067),ze(e,16283993,-.157,.757,.323,2.317,.07,1.742,.028);for(let g=0;g<14;g++)ze(e,Gt,-1.22+g*.164,.795,.32,.033,.008,1.71);let h=Oe(e,1.617,.073,.971);h.rotation.y=-.31,ze(h,Dr,0,.382,0,1.018,.725,.502,.085),ze(h,Gt,0,.74,0,.472,.312,.126,.055),ze(h,Dr,0,.731,.005,.32,.177,.14);for(let g of[-1,1])ze(h,15096137,.368*g,.379,.008,.075,.74,.503,.023);for(let g of[0,Ye/2])ze(h,Gt,0,.387,.26,.401,.128,.046).rotation.z=g;let u=Oe(e,-1.616,.081,.873);Et(u,$n,[[-.27,.004,-.26],[-.424,.011,.13],[-.164,.012,.39],[.292,.012,.38],[.359,.013,.13],[.141,.011,.067]],.034);for(let g of[-1,1])Et(u,6656921,[[.146,.01,.067],[.146+.125*g,.012,-.051],[.146+.155*g,.012,-.26],[.146+.106*g,.012,-.344]],.019),Te(u,$n,.146+.106*g,.013,-.344,.042);je(u,$n,-.27,.023,-.26,.105,.063),je(u,Gt,-.27,.061,-.26,.081,.017),je(e,di,-1.873,.14,-.329,.346,.155),Et(e,$n,[[-1.873,.14,-.329],[-1.873,1.74,-.329],[-1.774,2.418,-.329],[-1.367,2.54,-.304],[-1.159,2.29,-.19]],.046);let p=Oe(r,-1.161,2.294,-.19);je(p,16758582,0,-.092,0,.144,.312,.351),Te(p,nt(16773045,!0),0,-.26,0,.31,.082,.31),pt(p,16768669,0,-.34,.06,.86,.75);let d=g=>[4.42*(g-.5),3.24-.321*me(Ye*g)**2,-1.04+.04*me(g*4)];Et(e,$n,Array.from({length:15},(g,x)=>d(x/14)),.017,32);for(let g=0;g<24;g++){let[x,f,m]=d((g+.5)/24),w=Oe(r,x,f,m);je(e,$n,x,f-.04,m,.008,.08,.008,6);let b=Oe(w,0,-.126,0);It(b,"heart",nt(g%2?16742243:16769413,!0),0,0,0,.087),pt(b,16761171,0,0,.03,.43,.84),t.push(b)}return At(e,!0),{root:r,marks:t,light:[-1.1,2.05,.26],span:6.46,center:1.592,pitch:.264,angle:.294,pet:[-.172,.8,.336,1.59,.44],animate(g,x,f,m,w){n(g,x,f,m),a.rotation.z=-.66*g,p.rotation.z=.53+.073*Le(g*1.6)+x*.22,o.rotation.z=-2*Ye*w-.52*x;let b=f?1:x;l.position.z=-.178+.57*b,c.visible=b>.25,c.scale.setScalar(b),c.position.y=.99+.69*b+.06*me(4*g)+.18*m,c.rotation.z=.16*me(4*g)+.36*m,t.forEach((_,S)=>_.rotation.z=.19*me(S*.88-5*g)*(f?1:.45+.55*x))}}}var pi=15570770,Df=2110036,Nf=16742243,mi=nt(16768656,!0);function Uf(r,e,t){let n=Oe(r),i=Oe(n);n.scale.setScalar(e),Te(i,t,0,0,0,.544,.266,.271);for(let o of[-1,1])Te(i,16766871,.277*o,0,0,.085,.24,.247),Te(i,pi,.315*o,0,0,.04,.221,.23),Et(i,Df,[[o*.29,-.149,0],[o*.158,-.386,0]],.01,4),Te(i,Nf,-.492,.166*o,0,.149,.055,.036).rotation.z=-.66*o;Te(i,pi,0,0,0,.041,.271,.274),Te(i,Df,0,-.353,0,.269,.127,.106),ze(i,pi,0,-.324,0,.567,.039,.216);for(let o=-1;o<=1;o++)Te(i,mi,.129*o,-.369,.098,.032);It(i,"star",mi,0,.011,.268,.108),pt(i,16757107,0,-.344,.153,.85,.66),At(i,!0);let s=Oe(n,-.292,-.365,0);return Te(s,pi,0,0,0,.029,.145,.045),(o,a,l,c)=>{n.position.set(o,a,l),n.rotation.set(.045*Le(c),-.26+.19*Le(.44*c),.086*me(c)),s.rotation.x=c*11}}function Cx(r,e,t,n,i,s){let o=Oe(r,e,t,n);o.scale.setScalar(i),o.rotation.z=.31,Te(o,s,0,0,0,.438);for(let[c,h]of[[-.17,pi],[.072,16758149],[.145,16752484],[.246,pi]]){let u=Math.sqrt(.191844-c**2);je(o,h,0,c,0,u+.01,.058,u+.009,36)}let a=Oe(o);a.rotation.x=.195;for(let[c,h,u]of[[.62,.054,mi],[.726,.018,pi],[.787,.009,mi]])kt(a,u,0,0,0,c,h).rotation.x=Ye/2;pt(o,16746067,0,0,-.268,2.4,.65);let l=Te(o,mi,0,0,0,.047);return c=>{o.rotation.z=.31+.086*Le(c*.62),l.position.set(.901*Le(c),-.167*me(c),.901*me(c))}}function Ff(r,e){let t=Lr(797),n=Cx(r,2.072,3.051,-1.77,.892,15033443),i=Uf(r,.665,3390132),s=Uf(r,.957,Nf),o=Pn(r,140,[16767127,16777208,12564735]),a=Array.from({length:140},()=>[(t()-.5)*6.32,-1.32+4.82*t(),-2.41+1.6*t()]),l=Pn(r,38,[16763764,16746619,16772018]),c=pt(e,16753749,-1.375,2.39,-1.816,4.7,.54);pt(e,8483583,.8,1.22,-1.945,5.27,.55);let h=Array.from({length:3},(d,g)=>{let x=Oe(r);for(let f=0;f<9;f++){let m=.103+t()*.19;Te(x,[16095897,15312839,11247335][g],.178*f-.72,.11*me(f),t()*.16,m*1.53,m*.78,m)}return At(x),x}),u=[];for(let d=-3;d<=3;d++){let g=Oe(r,d*.567,-.93+.026*d*d,.71),x=.675-Math.abs(d)*.089;je(g,pi,0,-x/2,0,.008,x,.008,6),Te(g,mi,0,-x+.166,0,.027),It(g,d%2?"spark":"star",mi,0,-x,0,d===0?.146:.098),pt(g,16751188,0,-x,.016,.79,.78),u.push(g)}let p=Oe(r);return It(p,"star",mi,0,0,0,.177),pt(p,16758076,0,0,.06,1.35,.96),(d,g,x)=>{c.material.opacity=.48+.063*me(d)+.32*g,n(d),s(-2.28+.248*me(.65*d),1.916+.138*Le(1.7*d)+.18*g,-.44+.183*me(d),d),i(-1.22+1.516*Le(d*.62),.548+.138*me(d*2.3)+g*.65,-1.91,d+3),h.forEach((w,b)=>{w.position.set([-1.91,1.82,-1.77][b]+.19*me(d*.71+b),[.21,.48,-.245][b]+.072*Le(d+b),-1.772+b*.356)}),u.forEach((w,b)=>w.rotation.z=.14*me(2*d+.48*b)+.28*g),o((w,b)=>{w.position.set(...a[b]);let _=.003+(.011+.007*(b%3))*(.5+.5*Le(d*2.3+b));w.scale.set(_,_*1.14,_)});let f=1.114+.16*Le(d),m=1.815+.25*me(2.31*d);p.position.set(f+(.555-f)*g,m+(2.51-m)*g,.416+1.05*g),p.rotation.z=.34*me(2.31*d)+2*Ye*g,l((w,b)=>{let _=(b/38+d*.51)%1,S=.1+_*(x?1.95:.56+.66*g),A=b*2.4+d;w.position.set(p.position.x+S*Le(A),p.position.y+S*me(A)-.733*_,p.position.z-_),w.scale.setScalar((.024+.018*g)*(1-_))})}}function Of(r,e,t,n,i){let s=new Wn;s.moveTo(-2.51,t),s.bezierCurveTo(-2.22,t-.96,-1.23,-.76,0,-.76),s.bezierCurveTo(1.23,-.76,2.18,t-.88,2.46,t+.098),s.bezierCurveTo(1.02,-.13,-1.02,-.13,-2.51,t);let o=new li(s,{depth:n,bevelThickness:.062,bevelSize:.069,bevelSegments:4,curveSegments:26});Tn(r,o,i,0,e,-n/2)}function Rx(r){let e=new Wn;e.moveTo(.224,.83),e.bezierCurveTo(-.91,.73,-1.126,-.76,-.028,-.857),e.bezierCurveTo(.271,-.887,.633,-.788,.78,-.468),e.bezierCurveTo(-.086,-.757,-.555,.343,.224,.83);let t=new li(e,{depth:.112,bevelThickness:.039,bevelSize:.031,bevelSegments:5,curveSegments:27}),n=Tn(r,t,nt(16770721,!0),-1.383,2.53,-1.207);n.rotation.z=.137,pt(r,16763755,-1.544,2.547,-1.58,3.8,.61)}function Bf(){let r=Oe(),e=Oe(r),t=[],n=Lr(386),i=16692577,s=11821633;Rx(e);let o=Ff(r,e);Of(e,-.033,.333,1.42,6897710),Of(e,.022,.333,1.498,2115447),ze(e,s,0,.019,0,3.85,.097,1.464,.038);for(let f=0;f<8;f++)ze(e,f%2?12875587:13667149,0,.078,-.633+f*.18,3.79,.047,.171);for(let f of[-1,1]){for(let m of[0,-.108])Et(e,m?12152894:i,[[-2.544,.357+m,f*.788],[-1.42,.133+m,f*.803],[.02,.087+m,f*.805],[1.433,.165+m,f*.804],[2.537,.451+m,f*.788]],m?.035:.054);for(let m=-2;m<=2;m++){let w=-.318+.051*m*m;kt(e,i,m*.675,w,f*.823,.122,.028),je(e,nt(16764517,!0),m*.675,w,f*.826,.105,.044).rotation.x=Ye/2,pt(e,16749625,m*.675,w,f*.91,.485,.46)}}for(let f of[-2.174,2.161]){let m=Oe(e,f,.327,0);je(m,s,0,-.023,0,.066,.401);for(let w of[.15,.544])je(m,i,0,w,0,.205,.068);je(m,3429744,0,.651,0,.032,.157,.232),je(m,nt(16768909,!0),0,.347,0,.161,.337);for(let w=0;w<4;w++)je(m,6966081,.159*me(w*Ye/2),.333,.159*Le(w*Ye/2),.018,.356);pt(m,16751942,0,.377,.162,1.19,.93)}je(e,s,1.518,1.565,-.353,.043,3.01),Te(e,i,1.518,3.061,-.353,.088);let a=new Rt,l=[],c=[];for(let f=0;f<=12;f++)for(let m=0;m<=12;m++){let w=f/12,b=m/12,_=13*f+m;l.push(1.56+b*(1-w)*.948+.12*me(Ye*b),.769+w*1.877+.22*b*(1-w),-.31+.247*me(Ye*b)*(1-w)),f<12&&m<12&&c.push(_,_+1,_+13,_+13,_+1,_+14)}a.setAttribute("position",new ft(l,3)),a.setIndex(c),a.computeVertexNormals(),Tn(e,a,new Pi({color:16746870,side:Zt}),0,0,0),Et(e,i,[[1.524,.79,-.335],[2.003,.867,-.103],[2.494,1.006,-.305]],.035),Et(e,i,[[1.542,2.642,-.31],[2.075,1.817,-.305],[2.489,1.018,-.302]],.022);for(let f=0;f<32;f++){let m=-2.24+f*.144;Te(e,i,m,-.116+.038*m*m,.817,.021)}for(let f of[-1,1]){let m=f*1.815;It(e,"spark",nt(16768906,!0),m,-.034,.833,.13);for(let w=0;w<3;w++)Te(e,i,m+f*(.137+.082*w),.027+.044*w,.837,.038,.071,.023).rotation.z=-f*.749}let h=f=>[-2.159+3.68*f,.91+1.69*f-.795*me(Ye*f),-.49];Et(e,14125894,Array.from({length:16},(f,m)=>h(m/15)),.014);for(let f=1;f<18;f++){let[m,w,b]=h(f/18);Te(e,nt(f%2?16764782:16751490,!0),m,w-.041,b,.046,.069,.046),f%3===0&&pt(e,16756306,m,w-.041,b+.054,.574,.72)}let u=Oe(r,1.527,2.873,-.332);ze(u,15290974,.256,0,0,.51,.239,.047,.016),It(u,"heart",nt(16772308,!0),.212,-.01,.04,.083);let p=Oe(r);for(let f=0;f<26;f++){let m=2*Ye*f/26,w=.25+.21*n(),b=1.96+.38*n();Te(p,[7828930,15120603,6312610,9736156][f%4],b*me(m),-.8+.118*me(f*2.39),1.126*Le(m),w*1.35,w,w*1.24)}for(let f=0;f<11;f++)Te(p,7764687,(n()-.5)*3.46,-.979,.442*me(f),.66,.431,.84);At(p);let d=new ai([[-2.4,1.183,-.558],[-1.806,1.648,-.751],[-.963,1.63,-.641],[-.43,2.081,-.748],[-.345,3.12,-.674],[.338,3.49,-.766],[.873,2.868,-.686],[1.523,3.225,-.33]].map(f=>new F(...f)));for(let f=0;f<24;f++){let m=d.getPointAt(f/23),w=Oe(r,...m.toArray()),b=Oe(w);if(f>0){let _=d.getPointAt((f-1)/23).sub(m);Et(b,nt(16767620,!0),[_.toArray(),[0,0,0]],.009,3)}It(b,f%3&&f!==23?"spark":"star",nt(16772533,!0),0,0,0,f%3&&f!==23?.093:.143),pt(b,16761180,0,0,.05,.668,.72),t.push(b)}for(let f=0;f<82;f++){let m=(n()-.5)*6.46,w=n()*4-.15;f%13===0?It(e,"spark",nt(16180735,!0),m,w,-1.8,.074):Te(e,nt(16575452,!0),m,w,-1.8,n()*.014+.006)}let g=Oe(r,1.28,.63,.435);kt(g,i,0,0,0,.305,.039);for(let f=0;f<4;f++)ze(g,s,0,0,0,.045,.838,.048).rotation.z=f*Ye/4;Te(g,i,0,0,.04,.108),It(g,"spark",nt(16773842,!0),0,0,.15,.082);let x=Oe(r);It(x,"star",nt(16770692,!0),0,0,0,.139);for(let f=1;f<=7;f++)Te(x,nt(f%2?16764520:16749190,!0),-.117*f,.039*f,.01,.063-f*.006);return pt(x,16752457,0,0,.04,.82),At(g,!0),At(x),At(e,!0),{root:r,marks:t,light:[-1.41,1.96,.28],span:6.86,center:1.012,pitch:.182,angle:-.149,pet:[-.288,.087,.014,1.911,.813],animate(f,m,w,b,_){o(f,m,w),g.rotation.z=-.47*me(f*1.33)-m*2.7-_*Ye;let S=f*.42%1;x.visible=w,x.position.set(-2.31+4.8*S,3.38-.95*S+.28*me(Ye*S),.69),x.scale.setScalar(me(Ye*S));for(let A=0;A<l.length;A+=3)a.attributes.position.array[A+2]=l[A+2]+(l[A]-1.56)*(.078*me(3*f+l[A+1]*4)+.24*m);a.attributes.position.needsUpdate=!0,a.computeVertexNormals(),r.position.y=.069*me(1.48*f),r.rotation.z=.035*me(1.15*f)+.06*m,p.position.y=.037*Le(1.88*f),p.rotation.z=-r.rotation.z,u.rotation.y=.371*Le(2*f)+.41*b}}}var Ix={garden:Af,clinic:Lf,sky:Bf},Px={garden:[16772571,10530272,16770762,16758688],clinic:[16772825,12624302,16771010,11330303],sky:[12110591,14519982,16768709,10739455]};function kf(r){let e=new cs,t=Ix[r](),{root:n,pet:i,marks:s}=t,[o,a,l,c,h]=i;e.add(n);let u=Mf(Ys.care[r][0]),p=u.mesh;p.castShadow=!0,p.frustumCulled=!1,p.position.set(o,a,l),p.scale.setScalar(c),p.rotation.y=h,n.add(p);let d=Oe(u.body,0,.178,.633);d.rotation.x=.279;let g=kt(d,13446208,0,0,0,.177,.034);g.rotation.x=Ye/2,g.scale.set(1,1.08,1),It(d,"heart",16431944,0,-.045,.217,.048);let[x,f,m,w]=Px[r],b=new Ps(x,f,1.46),_=new Tr(m,1.96);_.position.set(-3.88,6.24,4.811),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:.25,far:16}),_.shadow.mapSize.set(1024,1024),_.shadow.normalBias=.014,_.shadow.bias=-38e-5;let S=new Tr(w,2.4);S.position.set(1.42,2.37,-3.69);let A=new Ls(16757598,1,4.7,1.75);A.position.set(...t.light),e.add(b,_,S),n.add(A);let P=s.map(Sf),I=Array.from({length:14},(y,E)=>It(n,E%3?"heart":"spark",nt(E%3?16732772:16768087,!0),0,0,0,.1));function M({time:y,age:E=10,total:N,yaw:G=0,tilt:X=0,celebrating:W=!1}){let k=Math.min(1,E/(W?2.16:1.55)),C=me(k*Ye)**1.4;n.rotation.y=t.angle+G,n.rotation.x=X;let B=N===25e3,z=B&&W,V=me(k*Ye*4)*C;A.intensity=1.5+.13*me(y*2.7)+.4*N/25e3+C*1.1,t.animate(y,C,B,V,N/25e3),s.forEach((pe,q)=>{let J=Or(N,q);P[q](J);let le=J>0&&(q===s.length-1||Or(N,q+1)===0);pe.scale.setScalar(1+(le?.36:z?.11:0)*C)});let ne=r==="garden"?C:0,oe=r==="clinic"?C:0,re=r==="sky"?C:0;p.position.y=a+(r==="sky"?.18:0)*C*(z?1.7:1),p.rotation.y=h+(r==="garden"?.23:0)*C,u.body.rotation.x=.22*ne-.11*re,u.body.position.y=.59+.007*me(y*3)-.073*ne-.013*oe,u.head.rotation.set(-.084+.044*me(y*1.7)+.12*ne-.28*re-.12*oe,-h*.766+.122*me(y*1.21)-.21*me(G)+.22*ne,.09*Le(y*1.31)+.33*oe+.15*re+.12*V),u.jaw.rotation.x=.092+.027*Le(y*5)+.095*C,u.tongue.rotation.x=-u.jaw.rotation.x*.33,u.tail.rotation.set(.16*Le(y*4.5)+.27*C,.29+.57*me(y*6.37)+C*.38*me(y*11),0);for(let{s:pe,node:q}of u.ears)q.rotation.z=pe*(.098+.047*Le(y*4.7)+C*.124);for(let{eye:pe}of u.eyes)pe.scale.y=1-.94*Math.pow(Math.max(0,Le(y*1.55+.47)),155);for(let{s:pe,front:q,knee:J,paw:le,wrist:xe,x:he,z:Se}of u.legs){let K=q?(pe===-1?.2*oe+.036*V*oe:0)+re*(pe===1?.12:.06):0;le.position.set(he,.052+K,Se+K*.709),xe.position.copy(le.position),J.position.set(he,.318+K*.4,Se+K*.19),le.rotation.x=.34*K}I.forEach((pe,q)=>{if(pe.visible=k<1&&(W||q<4),!pe.visible)return;let J=q*2.3998,le=.22+k*(B?2.65:1.82);pe.position.set(o+le*me(J),a+c*.79+k*(1.56+q%4*.273),l+.517+.74*Le(J)),pe.scale.setScalar((q%3?.132:.103)*C*(B?1.38:1)),pe.rotation.set(0,-n.rotation.y,.23*me(y*5+q))})}return{...t,scene:e,update:M,dog:p}}function zf(r,e,t=1){let{span:n,center:i,pitch:s}=r,o=Math.max(n/e,n*.883)/t,a=new Di(-e*o/2,e*o/2,o/2,-o/2,.01,50);return a.position.set(0,i+10*me(s),10*Le(s)),a.lookAt(0,i,0),a.updateMatrixWorld(),a}function Vf(r,e){let t=new Za({canvas:r,antialias:!0,alpha:!0,powerPreference:"low-power"});t.shadowMap.enabled=!0,t.shadowMap.type=$o;let n={},i=matchMedia("(prefers-reduced-motion: reduce)"),s,o,a,l=0,c=10,h=i.matches,u=14e3,p=!1,d=1,g=0,x=0,f=0,m=!0,w=new Map;function b(){let y=r.clientWidth,E=r.clientHeight;!y||!E||!o||(t.setPixelRatio(Math.min(1.8,window.devicePixelRatio,1350/Math.max(y,E))),t.setSize(y,E,!1),a=zf(o,y/E,d),s=e.bind(o.scene,a,()=>{m=!0}),m=!0)}function _(){g=x=0,d=1,b()}function S(y){n[y]||(n[y]=kf(y)),o=n[y],c=10,_()}function A(y=!1){c=h?.63:0,p=y,m=!0}function P(y){if(requestAnimationFrame(P),!o||!a||document.hidden||!m&&(h||y-f<30))return;let E=Math.min(.09,(y-f)/1e3);f=y,h||(l+=E,c+=E),o.update({time:l,age:c,yaw:g,tilt:x,total:u,celebrating:p}),t.render(o.scene,a),s(),m=!1}let I=vt.clamp;function M(){let[y,E]=w.values();return Math.hypot(y.x-E.x,y.y-E.y)}return r.addEventListener("pointerdown",y=>{if(y.button===0&&(r.setPointerCapture(y.pointerId),w.set(y.pointerId,{x:y.clientX,y:y.clientY,moved:!1}),w.size>1))for(let E of w.values())E.moved=!0}),r.addEventListener("pointermove",y=>{let E=w.get(y.pointerId);if(!E)return;let N=y.clientX-E.x,G=y.clientY-E.y;if(!E.moved&&Math.hypot(N,G)<4)return;let X=w.size===2?M():0;E.x=y.clientX,E.y=y.clientY,E.moved=!0,X>1?(d=I(d*M()/X,.79,1.84),b()):(g+=N*.009,x=I(x+G*.004,-.21,.39),m=!0)}),r.addEventListener("pointerup",y=>{w.get(y.pointerId)?.moved===!1&&A(),w.delete(y.pointerId)}),r.addEventListener("lostpointercapture",y=>w.delete(y.pointerId)),r.addEventListener("keydown",y=>{if(y.key==="ArrowLeft")g-=.18;else if(y.key==="ArrowRight")g+=.18;else if(y.key==="Home")_();else if(y.key==="Enter"||y.key===" ")A();else return;m=!0,y.preventDefault()}),new ResizeObserver(b).observe(r),requestAnimationFrame(P),{choose:S,home:_,react:A,get paused(){return h},scrub(y){let E=y===25e3&&u!==25e3;u=y,p=!1,c=10,m=!0,E&&!h&&A(!0)},setTotal(y,E=!1){u=y,E?(c=10,m=!0):A(!0)},pause(){h=!h,c=10,m=!0}}}var st=r=>document.getElementById(r),Wf=[...document.querySelectorAll("[data-scene]")],zc=[...document.querySelectorAll("[data-amount]")],rl=st("amount"),Gs=st("dialog"),Nr=r=>r.toLocaleString("ru-RU")+" \u20BD",Lx={garden:"\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0431\u0430\u0431\u043E\u0447\u0435\u043A",clinic:"\u0414\u0430\u0439 \u043B\u0430\u043F\u0443",sky:"\u041F\u043E\u0439\u043C\u0430\u0442\u044C \u0437\u0432\u0435\u0437\u0434\u0443"},Dx={garden:["\u0421\u0430\u0434","\u0437\u0430\u0431\u043E\u0442\u044B","\u041F\u0451\u0441 \u0432 \u0446\u0432\u0435\u0442\u0443\u0449\u0435\u043C \u0441\u0430\u0434\u0443","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421\u0435\u0440\u044B\u0435 \u0446\u0432\u0435\u0442\u044B \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u043E \u0441\u043E\u0431\u0440\u0430\u0442\u044C.","\u0421\u0430\u0434 \u0440\u0430\u0441\u0446\u0432\u0451\u043B!"],clinic:["\u0414\u043E\u0431\u0440\u044B\u0439","\u0434\u043E\u043A\u0442\u043E\u0440","\u041F\u0451\u0441 \u0432 \u0432\u0435\u0442\u0435\u0440\u0438\u043D\u0430\u0440\u043D\u043E\u043C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0435","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043F\u0440\u0438\u0451\u043C \u0432\u0435\u0442\u0435\u0440\u0438\u043D\u0430\u0440\u0430 \u0438 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421\u0435\u0440\u044B\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438 \u0437\u0430\u0433\u043E\u0440\u0430\u044E\u0442\u0441\u044F \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043D\u043E\u0441\u043E\u043C.","\u0412\u0441\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438 \u0433\u043E\u0440\u044F\u0442!"],sky:["\u041A\u0443\u0440\u0441 \u043D\u0430","\u0437\u0432\u0451\u0437\u0434\u044B","\u041F\u0451\u0441 \u043D\u0430 \u043F\u0430\u0440\u0443\u0441\u043D\u0438\u043A\u0435 \u0441\u0440\u0435\u0434\u0438 \u043E\u0431\u043B\u0430\u043A\u043E\u0432","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043D\u043E\u0441\u043E\u043C \u0441\u0435\u0440\u044B\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u043D\u0430\u0434 \u043B\u043E\u0434\u043A\u043E\u0439 \u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438.","\u0412\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u0437\u0430\u0436\u0433\u043B\u0438\u0441\u044C!"]},Ur="garden",Ft=14e3,Hf,wn,Xf=eh(st("view"),"care"),Ux=th(25e3,r=>{Ft=r,st("thanks").hidden=!0,wn?.scrub(r),Vc()}),Ws=()=>Ft===25e3;function Vc(){let[r,e,t,n,i]=Dx[Ur];st("title").replaceChildren(r+" ",Object.assign(document.createElement("em"),{textContent:e})),st("copy").textContent=Ws()?i+" \u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u043E\u0431\u0440\u0430\u043D\u0430. \u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0432 \u0434\u0435\u043C\u043E.":n,st("raised").textContent=Nr(Ft),st("remaining").textContent=Ws()?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0431\u0440\u0430\u0442\u044C "+Nr(25e3-Ft),st("percent").textContent=ih(Ft)+"%",Ux(Ft),document.querySelector(".care-meter .fill").style.width=Ft*100/25e3+"%",st("help").querySelector("span").textContent=Ws()?"\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043C\u043E \u0437\u0430\u043D\u043E\u0432\u043E":"\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u043B\u0435\u0447\u0435\u043D\u0438\u0435\u043C";let s=Lx[Ur];st("pet-action").textContent=s,st("view").setAttribute("aria-label",t+". \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u0446\u0435\u043D\u0443 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0432\u043F\u0440\u0430\u0432\u043E \u0438 \u0432\u043B\u0435\u0432\u043E. \u041F\u0440\u043E\u0431\u0435\u043B \u2014 \xAB"+s+"\xBB."),wn||(st("fallback").setAttribute("aria-label",t),sh(st("fallback"),Ur,Ft))}function Hc(r){Ur=r,Xf.select(r),document.body.dataset.theme=r,Wf.forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.scene===r))),st("thanks").hidden=!0,wn?.choose(r),Vc()}function Gf(){let r=wn.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E":"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E";st("pause").title=r,st("pause").setAttribute("aria-label",r),st("pause-icon").setAttribute("d",wn.paused?"M7 5v14l11-7z":"M8 6v12m8-12v12")}function Gc(){let r=nh(rl.value,Ft);for(let e of zc)e.disabled=+e.dataset.amount>25e3-Ft,e.setAttribute("aria-pressed",String(+e.dataset.amount===r));return st("error").textContent=r?"":"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E "+Nr(25e3-Ft)+".",rl.setAttribute("aria-invalid",String(!r)),st("confirm").disabled=!r,st("confirm").textContent=r?"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C "+Nr(r):"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",r}function Wc(r){rl.value=r,Gc()}for(let r of Wf)r.addEventListener("click",()=>Hc(r.dataset.scene));for(let r of zc)r.addEventListener("click",()=>Wc(r.dataset.amount));rl.addEventListener("input",Gc);st("rest").addEventListener("click",()=>Wc(25e3-Ft));st("close").addEventListener("click",()=>Gs.close());st("help").addEventListener("click",()=>{if(Ws()){Ft=14e3,wn?.setTotal(Ft,!0),Hc(Ur);return}st("rest").textContent="\u0412\u043D\u0435\u0441\u0442\u0438 \u043E\u0441\u0442\u0430\u0442\u043E\u043A \xB7 "+Nr(25e3-Ft),Wc(Math.min(500,25e3-Ft)),Gs.showModal(),zc.find(r=>r.getAttribute("aria-pressed")==="true")?.focus()});Gs.querySelector("form").addEventListener("submit",r=>{r.preventDefault();let e=Gc();!e||!Gs.open||(Gs.close(),Ft+=e,wn?.setTotal(Ft),Vc(),clearTimeout(Hf),st("thanks").textContent=Ws()?"\u0423\u0440\u0430! \u0426\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! +"+Nr(e),st("thanks").hidden=!1,Hf=setTimeout(()=>{st("thanks").hidden=!0},3200))});st("view").getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})?(wn=Vf(st("view"),Xf),st("pet").addEventListener("click",()=>wn.react()),st("pause").addEventListener("click",()=>{wn.pause(),Gf()}),st("home").addEventListener("click",wn.home),Gf()):(st("view").hidden=!0,st("fallback").hidden=!1,document.querySelector(".tools").hidden=!0,document.querySelector(".hint").textContent="\u0414\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 WebGL 2.");Hc(Ur);})();
