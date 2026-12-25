(()=>{function Wc(s){let e=s.closest(".visual,.art"),t=e.querySelector(".tools,.controls,#tools"),n=document.createElement("button");n.type="button",n.className="enlarge";let i=[document.querySelector("header"),...e.parentElement.children].filter(v=>v&&v!==e),r=new Set,o=document.createElement("div");o.className="zoom-tools",o.innerHTML='<strong></strong><div role="group" aria-label="\u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043D\u044B"></div>';let a=[1,1.3,1.65],l,c,h=1;function u(){l&&(l.zoom=h,l.updateProjectionMatrix(),c?.())}function p(v){h=v,o.querySelectorAll("button").forEach((d,f)=>d.setAttribute("aria-pressed",String(a[f]===h))),u()}for(let v of a){let d=document.createElement("button");d.type="button",d.textContent=v.toLocaleString("ru-RU")+"\xD7",d.addEventListener("click",()=>p(v)),o.lastElementChild.append(d)}e.prepend(o),e.querySelector("#home,#reset-view")?.addEventListener("click",()=>p(1));function m(v){let d=v?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443":"\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443";n.setAttribute("aria-label",d),n.title=d,n.setAttribute("aria-expanded",String(v));let f=v?"M9 3v6H3M15 3v6h6M3 15h6v6M15 21v-6h6":"M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6";n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+f+'"/></svg>'}function x(){let v=e.classList.toggle("wide-scene");if(v){o.firstElementChild.textContent=document.querySelector("nav [aria-pressed=true]").textContent.trim(),p(1);for(let d of i)d.inert||(r.add(d),d.inert=!0)}else{for(let d of r)d.inert=!1;r.clear(),p(1)}m(v),n.focus({preventScroll:v})}return n.addEventListener("click",x),document.addEventListener("keydown",v=>{v.key==="Escape"&&e.classList.contains("wide-scene")&&!document.querySelector("dialog[open]")&&x()}),m(!1),t.append(n),(v,d)=>{l=v,c=d,l.zoom!==h&&u()}}var Xc=[{slug:"sanni",id:"dca50498",name:"\u0421\u0430\u043D\u043D\u0438",who:"\u0421\u0430\u043D\u043D\u0438",model:4300,intro:"\u0414\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043B\u044E\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",story:"\u0421\u0430\u043D\u043D\u0438 \u043F\u0440\u0438\u0432\u0435\u0437\u043B\u0438 \u0438\u0437 \u0411\u0430\u0448\u043A\u0438\u0440\u0438\u0438. \u0421\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u043E\u0431\u0430\u043A \u0435\u0451 \u043B\u0435\u0433\u043A\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E \u0433\u043E\u043B\u0443\u0431\u044B\u043C \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u0448\u0430\u043F\u043E\u0447\u043A\u0435. \u041E\u043D\u0430 \u043B\u044E\u0431\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u043B\u044E\u0434\u0435\u0439.",post:4299,date:"17 \u043D\u043E\u044F\u0431\u0440\u044F 2026",focus:"50% 31%",wish:{label:"\u041A\u043E\u0440\u043C \u043D\u0430 \u043C\u0435\u0441\u044F\u0446",rub:2500,closed:!0}},{slug:"alfa",id:"dec8fc2a",name:"\u0410\u043B\u044C\u0444\u0430",who:"\u0410\u043B\u044C\u0444\u044B",model:2916,intro:"\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432 \u043A \u0438\u0433\u0440\u0435",story:"\u0410\u043B\u044C\u0444\u0430 \u043B\u044E\u0431\u0438\u0442 \u0431\u0435\u0433\u0430\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C. \u041D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0432\u043E\u0434\u043E\u043A. \u0421 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0441\u043E\u0431\u0430\u043A\u0430\u043C\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0441\u044F \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.",post:4360,date:"7 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"50% 46%",wish:{label:"\u0411\u0430\u043D\u043A\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:259,closed:!1}},{slug:"justin",id:"dad77ae7",name:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",who:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430",model:4271,intro:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C",story:"\u0423 \u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430 \u043E\u0434\u043D\u043E \u0443\u0445\u043E \u0437\u0430\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E, \u0430 \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0432\u044C\u0451\u0442\u0441\u044F. \u041E\u043D \u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u043C \u0443\u0447\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u043C\u0443 \u0438 \u0443\u0436\u0435 \u0443\u043C\u0435\u0435\u0442 \u043A\u0440\u0443\u0436\u0438\u0442\u044C\u0441\u044F \u0432 \u0442\u0430\u043D\u0446\u0435.",post:4378,date:"15 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"38% 38%",wish:{label:"\u0414\u0432\u0435 \u043C\u0438\u0441\u043A\u0438 \u0438\u0437 \u043D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0435\u0439 \u0441\u0442\u0430\u043B\u0438",details:"\u041E\u0431\u044A\u0451\u043C \u043A\u0430\u0436\u0434\u043E\u0439 \u043C\u0438\u0441\u043A\u0438 \u043E\u0442 2 \u043B.",rub:1e3,closed:!1}},{slug:"tolik",id:"df4b4347",name:"\u0422\u043E\u043B\u0438\u043A",who:"\u0422\u043E\u043B\u0438\u043A\u0430",model:4175,intro:"\u0412 \u043F\u0440\u0438\u044E\u0442\u0435 \u0435\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u043C\u0438\u043A\u0440\u043E-\u043B\u0430\u0431\u0440\u0430\u0434\u043E\u0440\u043E\u043C",story:"\u0422\u043E\u043B\u0438\u043A\u0430 \u043D\u0430\u0448\u043B\u0438 \u043D\u0430 \u0434\u0430\u0447\u0430\u0445. \u0423 \u043D\u0435\u0433\u043E \u0433\u043B\u0430\u0434\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438. \u0412\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u044B \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u043E\u043D \u0440\u0430\u0434\u0443\u0435\u0442\u0441\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0435 \u0441 \u043B\u044E\u0434\u044C\u043C\u0438.",post:4211,date:"20 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026",focus:"49% 49%",wish:{label:"\u0428\u043B\u0435\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 M",rub:3600,closed:!0}},{slug:"freesia",id:"dcc97d5b",name:"\u0424\u0440\u0435\u0437\u0438\u044F",who:"\u0424\u0440\u0435\u0437\u0438\u0438",model:3474,intro:"\u0421\u0430\u043C\u0430 \u043D\u0430\u0448\u043B\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u043F\u0440\u0438\u044E\u0442\u0443",story:"\u041E\u0434\u043D\u0430\u0436\u0434\u044B \u0437\u0438\u043C\u043E\u0439 \u0424\u0440\u0435\u0437\u0438\u044F \u0441\u0430\u043C\u0430 \u043F\u0440\u0438\u0448\u043B\u0430 \u043A \u0432\u043E\u0440\u043E\u0442\u0430\u043C \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430. \u041F\u043E \u0441\u043B\u043E\u0432\u0430\u043C \u0432\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u043E\u0432, \u0441\u0442\u043E\u0438\u0442 \u0441 \u043D\u0435\u0439 \u0437\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C, \u0438 \u043E\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0432\u0438\u043B\u044F\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u043E\u043C \u0438 \u043B\u0430\u0441\u0442\u0438\u0442\u044C\u0441\u044F.",post:3474,date:"6 \u043C\u0430\u0440\u0442\u0430 2026",focus:"40% 30%",wish:{label:"\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0438\u0437 \u0433\u043E\u0432\u044F\u0436\u044C\u0435\u0433\u043E \u043B\u0451\u0433\u043A\u043E\u0433\u043E",rub:400,closed:!1}},{slug:"gelya",id:"dfac97cb",name:"\u0413\u0435\u043B\u044F",who:"\u0413\u0435\u043B\u0438",model:3478,intro:"\u041F\u043E\u0447\u0435\u0448\u0438\u0442\u0435 \u0437\u0430 \u0443\u0448\u043A\u043E\u043C. \u0418 \u0437\u0430 \u0432\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0436\u0435!",story:"\u0413\u0435\u043B\u044F \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0451 \u0433\u043B\u0430\u0434\u044F\u0442 \u0438 \u0447\u0435\u0448\u0443\u0442. \u041D\u0430 \u0437\u0438\u043C\u043D\u0435\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D\u0430 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0432\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u043E\u0433\u0440\u0430\u0434\u044B.",post:3478,date:"10 \u043C\u0430\u0440\u0442\u0430 2026",focus:"35% 36%",wish:{label:"\u0414\u0432\u0435 \u0431\u0430\u043D\u043A\u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:1040,closed:!1}}];var rl={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function qc(s,e,t){if(!rl[e]?.includes(t)||!/^[a-z]+$/.test(s))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+s+"/?from="+e+"-"+t}var Hr={food:{road:["sanni","tolik"],kitchen:["justin"],mill:["freesia"]},kennels:{yard:["alfa"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};function Yc(s,e){let t=Wc(s),n=document.createElement("div");n.className="residents",s.parentNode.append(n);let i=document.createElement("dialog");i.className="resident-card",i.setAttribute("aria-labelledby","dog-name"),i.innerHTML='<img alt=""><button type="button" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\xD7</button><section><h2 id="dog-name"></h2><p></p><small></small><a class="to-tail">\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A <span aria-hidden="true">\u2192</span></a></section>',document.body.append(i),i.querySelector("button").onclick=()=>i.close(),i.onclick=m=>{m.target===i&&i.close()};let r;if(e==="kennels"||e==="care"){let m=function(){let x=location.hash.slice(1);if(!rl[e].includes(x))return;let v=e==="kennels"?"view":"scene";document.querySelector("nav button[data-"+v+'="'+x+'"]')?.click()};queueMicrotask(m),window.addEventListener("hashchange",m)}function o(m){let x=i.querySelector("img");x.alt=m.name,x.style.objectPosition=m.focus,x.src="./dogs/"+m.slug+".webp",i.querySelector("h2").textContent=m.name,i.querySelector("p").textContent=m.story,i.querySelector("small").textContent="\u0418\u0437 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430 \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430 \xB7 "+m.date+(e==="care"?". \u042D\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u0440 \u0441\u0431\u043E\u0440\u0430. \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u0439 \u043E \u043B\u0435\u0447\u0435\u043D\u0438\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442.":"");let v=i.querySelector(".to-tail");v.href=qc(m.slug,e,r),v.setAttribute("aria-label","\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A \xB7 "+m.name),i.showModal()}let a=[],l=0,c=0,h=()=>{l=n.clientWidth,c=n.clientHeight};new ResizeObserver(h).observe(n);function u(m){r=m,n.replaceChildren(),h(),a=Hr[e][m].map(x=>{let v=Xc.find(f=>f.slug===x),d=document.createElement("button");return d.type="button",d.className="resident",d.textContent=v.name,d.dataset.dog=v.id,d.setAttribute("aria-haspopup","dialog"),d.setAttribute("aria-label",v.name+" \u2014 \u0444\u043E\u0442\u043E \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F"),d.onclick=()=>o(v),n.append(d),{slug:x,b:d}})}function p(m,x,v){t(x,v);for(let d of a){if(d.pet=null,m.traverse(f=>{f.userData.resident===d.slug&&(d.pet=f)}),!d.pet)throw Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C "+d.slug);d.pos=d.pet.position.clone()}return n.classList.add("projected"),()=>{let d;for(let{pet:f,b,pos:A}of a){A.set(0,0,.24).applyMatrix4(f.matrixWorld).project(x);let y=Math.round(Math.max(42,Math.min(l-42,(1+A.x)*l/2))),w=Math.round(Math.max(25,Math.min(c-23,(1-A.y)*c/2+21)));d&&Math.abs(y-d.x)<89&&Math.abs(w-d.y)<36&&(w=d.y<c-63?d.y+37:d.y-37),b.style.transform="translate3d("+y+"px,"+w+"px,0) translate(-50%,-50%)",d={x:y,y:w}}}}return{select:u,bind:p}}function Zc(s,e){let t=document.querySelector("#range");return t.max=s,t.oninput=()=>e(t.valueAsNumber),n=>{t.value=n,t.setAttribute("aria-valuetext",n.toLocaleString("ru-RU")+" \u20BD \u0438\u0437 "+s.toLocaleString("ru-RU")+" \u20BD")}}var Lh=0,Gl=1,Dh=2;var Wl=1,Jo=2,In=3,Vn=0,zt=1,Vt=2,Gn=0,mi=1,Ai=2,Xl=3,ql=4,Uh=5,ti=100,Nh=101,Fh=102,Oh=103,Bh=104,kh=200,zh=201,Vh=202,Hh=203,Mo=204,bo=205,Gh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Jh=212,$h=213,Kh=214,$o=0,Ko=1,jo=2,gi=3,Qo=4,ea=5,ta=6,na=7,ia=0,jh=1,Qh=2,Wn=0,eu=1,tu=2,nu=3,iu=4,su=5,ru=6,ou=7,Ul="attached",au="detached",Yl=300,Ci=301,Ri=302,sa=303,ra=304,Tr=306,as=1e3,ei=1001,To=1002,Wt=1003,lu=1004;var wr=1005;var gn=1006,oa=1007;var si=1008;var yn=1009,Zl=1010,Jl=1011,Ms=1012,aa=1013,ri=1014,an=1015,bs=1016,la=1017,ca=1018,Ts=1020,$l=35902,Kl=35899,jl=1021,Ql=1022,Qt=1023,ls=1026,ws=1027,ha=1028,ua=1029,ec=1030,fa=1031;var da=1033,Sr=33776,Er=33777,Ar=33778,Cr=33779,pa=35840,ma=35841,ga=35842,xa=35843,_a=36196,va=37492,ya=37496,Ma=37808,ba=37809,Ta=37810,wa=37811,Sa=37812,Ea=37813,Aa=37814,Ca=37815,Ra=37816,Ia=37817,Pa=37818,La=37819,Da=37820,Ua=37821,Na=36492,Fa=36494,Oa=36495,Ba=36283,ka=36284,za=36285,Va=36286;var Js=2300,wo=2301,yo=2302,Nl=2400,Fl=2401,Ol=2402;var cu=3200,hu=3201;var Ha=0,uu=1,Xn="",It="srgb",xi="srgb-linear",$s="linear",ot="srgb";var pi=7680;var Bl=519,fu=512,du=513,pu=514,tc=515,mu=516,gu=517,xu=518,_u=519,So=35044;var nc="300 es",mn=2e3,Ks=2001;var Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jc=1234567,rs=Math.PI/180,cs=180/Math.PI;function Cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function ic(s,e){return(s%e+e)%e}function Pf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Lf(s,e,t){return s!==e?(t-s)/(e-s):0}function Zs(s,e,t){return(1-t)*s+t*e}function Df(s,e,t,n){return Zs(s,e,1-Math.exp(-t*n))}function Uf(s,e=1){return e-Math.abs(ic(s,e*2)-e)}function Nf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ff(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Of(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bf(s,e){return s+Math.random()*(e-s)}function kf(s){return s*(.5-Math.random())}function zf(s){s!==void 0&&(Jc=s);let e=Jc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vf(s){return s*rs}function Hf(s){return s*cs}function Gf(s){return(s&s-1)===0&&s!==0}function Wf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*p,a*c);break;case"YZY":s.set(l*p,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*p,a*h,a*c);break;case"XZX":s.set(a*h,l*x,l*m,a*c);break;case"YXY":s.set(l*m,a*h,l*x,a*c);break;case"ZYZ":s.set(l*x,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:rs,RAD2DEG:cs,generateUUID:Cn,clamp:Qe,euclideanModulo:ic,mapLinear:Pf,inverseLerp:Lf,lerp:Zs,damp:Df,pingpong:Uf,smoothstep:Nf,smootherstep:Ff,randInt:Of,randFloat:Bf,randFloatSpread:kf,seededRandom:zf,degToRad:Vf,radToDeg:Hf,isPowerOfTwo:Gf,ceilPowerOfTwo:Wf,floorPowerOfTwo:Xf,setQuaternionFromProperEuler:qf,normalize:rt,denormalize:pn},Ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],m=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==p||c!==m||h!==x){let d=1-a,f=l*p+c*m+h*x+u*v,b=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let w=Math.sqrt(A),S=Math.atan2(w,f*b);d=Math.sin(d*S)/w,a=Math.sin(a*S)/w}let y=a*b;if(l=l*d+p*y,c=c*d+m*y,h=h*d+x*y,u=u*d+v*y,d===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*m-c*p,e[t+1]=l*x+h*p+c*u-a*m,e[t+2]=c*x+h*m+a*p-l*u,e[t+3]=h*x-a*u-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),m=l(i/2),x=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u-p*m*x;break;case"YXZ":this._x=p*h*u+c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u+p*m*x;break;case"ZXY":this._x=p*h*u-c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u-p*m*x;break;case"ZYX":this._x=p*h*u-c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u+p*m*x;break;case"YZX":this._x=p*h*u+c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u-p*m*x;break;case"XZY":this._x=p*h*u-c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u+p*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new B,$c=new xn,qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],x=n[8],v=i[0],d=i[3],f=i[6],b=i[1],A=i[4],y=i[7],w=i[2],S=i[5],C=i[8];return r[0]=o*v+a*b+l*w,r[3]=o*d+a*A+l*S,r[6]=o*f+a*y+l*C,r[1]=c*v+h*b+u*w,r[4]=c*d+h*A+u*S,r[7]=c*f+h*y+u*C,r[2]=p*v+m*b+x*w,r[5]=p*d+m*A+x*S,r[8]=p*f+m*y+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,m=c*r-o*l,x=t*u+n*p+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=p*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new qe;function sc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vu(){let s=js("canvas");return s.style.display="block",s}var Kc={};function hs(s){s in Kc||(Kc[s]=!0,console.warn(s))}function yu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let s={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?$s:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xi]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var et=Yf();function zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hi,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=js("canvas")),Hi.width=e.width,Hi.height=e.height;let i=Hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zf=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ll(i[o].image)):r.push(ll(i[o]))}else r=ll(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jf=0,cl=new B,Et=class s extends Hn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=gn,o=si,a=Qt,l=yn,c=s.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Cn(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Yl;Et.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],x=l[9],v=l[2],d=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(m+1)/2,w=(f+1)/2,S=(h+p)/4,C=(u+v)/4,R=(x+d)/4;return A>y&&A>w?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=S/n,r=C/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=R/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=R/r),this.set(n,i,r,t),this}let b=Math.sqrt((d-x)*(d-x)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(d-x)/b,this.y=(u-v)/b,this.z=(p-h)/b,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Et(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new us(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Wr.subVectors(this.max,Os),Gi.subVectors(e.a,Os),Wi.subVectors(e.b,Os),Xi.subVectors(e.c,Os),Zn.subVectors(Wi,Gi),Jn.subVectors(Xi,Wi),hi.subVectors(Gi,Xi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!hl(t,Gi,Wi,Xi,Wr)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,Gi,Wi,Xi,Wr))?!1:(Xr.crossVectors(Zn,Jn),t=[Xr.x,Xr.y,Xr.z],hl(t,Gi,Wi,Xi,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new B,new B,new B,new B,new B,new B,new B,new B],un=new B,Gr=new _n,Gi=new B,Wi=new B,Xi=new B,Zn=new B,Jn=new B,hi=new B,Os=new B,Wr=new B,Xr=new B,ui=new B;function hl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ui.fromArray(s,r);let a=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),l=e.dot(ui),c=t.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $f=new _n,Bs=new B,ul=new B,Xt=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$f.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(ul)),this.expandByPoint(Bs.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fn=new B,fl=new B,qr=new B,$n=new B,dl=new B,Yr=new B,pl=new B,_i=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fl.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qr),a=$n.dot(this.direction),l=-$n.dot(qr),c=$n.lengthSq(),h=Math.abs(1-o*o),u,p,m,x;if(h>0)if(u=o*l-a,p=o*a-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let v=1/h;u*=v,p*=v,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fl).addScaledVector(qr,p),m}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,r){dl.subVectors(t,e),Yr.subVectors(n,e),pl.crossVectors(dl,Yr);let o=this.direction.dot(pl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,e);let l=a*this.direction.dot(Yr.crossVectors($n,Yr));if(l<0)return null;let c=a*this.direction.dot(dl.cross($n));if(c<0||l+c>o)return null;let h=-a*$n.dot(pl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,p,m,x,v,d){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,p,m,x,v,d)}set(e,t,n,i,r,o,a,l,c,h,u,p,m,x,v,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=x,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+x*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*u,x=c*h,v=c*u;t[0]=p+v*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*u,x=c*h,v=c*u;t[0]=p-v*a,t[4]=-o*u,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-m,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-p*u,t[8]=x*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+x,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*l,m=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=o*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,jf)}lookAt(e,t,n){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Kn.crossVectors(n,$t),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Kn.crossVectors(n,$t)),Kn.normalize(),Zr.crossVectors($t,Kn),i[0]=Kn.x,i[4]=Zr.x,i[8]=$t.x,i[1]=Kn.y,i[5]=Zr.y,i[9]=$t.y,i[2]=Kn.z,i[6]=Zr.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],x=n[2],v=n[6],d=n[10],f=n[14],b=n[3],A=n[7],y=n[11],w=n[15],S=i[0],C=i[4],R=i[8],_=i[12],M=i[1],L=i[5],N=i[9],Z=i[13],K=i[2],j=i[6],U=i[10],W=i[14],P=i[3],z=i[7],q=i[11],J=i[15];return r[0]=o*S+a*M+l*K+c*P,r[4]=o*C+a*L+l*j+c*z,r[8]=o*R+a*N+l*U+c*q,r[12]=o*_+a*Z+l*W+c*J,r[1]=h*S+u*M+p*K+m*P,r[5]=h*C+u*L+p*j+m*z,r[9]=h*R+u*N+p*U+m*q,r[13]=h*_+u*Z+p*W+m*J,r[2]=x*S+v*M+d*K+f*P,r[6]=x*C+v*L+d*j+f*z,r[10]=x*R+v*N+d*U+f*q,r[14]=x*_+v*Z+d*W+f*J,r[3]=b*S+A*M+y*K+w*P,r[7]=b*C+A*L+y*j+w*z,r[11]=b*R+A*N+y*U+w*q,r[15]=b*_+A*Z+y*W+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],m=e[14],x=e[3],v=e[7],d=e[11],f=e[15];return x*(+r*l*u-i*c*u-r*a*p+n*c*p+i*a*m-n*l*m)+v*(+t*l*m-t*c*p+r*o*p-i*o*m+i*c*h-r*l*h)+d*(+t*c*u-t*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-i*a*h-t*l*u+t*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],m=e[11],x=e[12],v=e[13],d=e[14],f=e[15],b=u*d*c-v*p*c+v*l*m-a*d*m-u*l*f+a*p*f,A=x*p*c-h*d*c-x*l*m+o*d*m+h*l*f-o*p*f,y=h*v*c-x*u*c+x*a*m-o*v*m-h*a*f+o*u*f,w=x*u*l-h*v*l-x*a*p+o*v*p+h*a*d-o*u*d,S=t*b+n*A+i*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=b*C,e[1]=(v*p*r-u*d*r-v*i*m+n*d*m+u*i*f-n*p*f)*C,e[2]=(a*d*r-v*l*r+v*i*c-n*d*c-a*i*f+n*l*f)*C,e[3]=(u*l*r-a*p*r-u*i*c+n*p*c+a*i*m-n*l*m)*C,e[4]=A*C,e[5]=(h*d*r-x*p*r+x*i*m-t*d*m-h*i*f+t*p*f)*C,e[6]=(x*l*r-o*d*r-x*i*c+t*d*c+o*i*f-t*l*f)*C,e[7]=(o*p*r-h*l*r+h*i*c-t*p*c-o*i*m+t*l*m)*C,e[8]=y*C,e[9]=(x*u*r-h*v*r-x*n*m+t*v*m+h*n*f-t*u*f)*C,e[10]=(o*v*r-x*a*r+x*n*c-t*v*c-o*n*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*m-t*a*m)*C,e[12]=w*C,e[13]=(h*v*i-x*u*i+x*n*p-t*v*p-h*n*d+t*u*d)*C,e[14]=(x*a*i-o*v*i-x*n*l+t*v*l+o*n*d-t*a*d)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*p+t*a*p)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,m=r*h,x=r*u,v=o*h,d=o*u,f=a*u,b=l*c,A=l*h,y=l*u,w=n.x,S=n.y,C=n.z;return i[0]=(1-(v+f))*w,i[1]=(m+y)*w,i[2]=(x-A)*w,i[3]=0,i[4]=(m-y)*S,i[5]=(1-(p+f))*S,i[6]=(d+b)*S,i[7]=0,i[8]=(x+A)*C,i[9]=(d-b)*C,i[10]=(1-(p+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=qi.set(i[0],i[1],i[2]).length(),o=qi.set(i[4],i[5],i[6]).length(),a=qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let c=1/r,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=mn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),p=(t+e)/(t-e),m=(n+i)/(n-i),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===mn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ks)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=mn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),m=-(n+i)/(n-i),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===mn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ks)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new B,fn=new $e,Kf=new B(0,0,0),jf=new B(1,1,1),Kn=new B,Zr=new B,$t=new B,eh=new $e,th=new xn,qt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return th.setFromEuler(this),this.setFromQuaternion(th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qf=0,nh=new B,Yi=new xn,On=new $e,Jr=new B,ks=new B,ed=new B,td=new xn,ih=new B(1,0,0),sh=new B(0,1,0),rh=new B(0,0,1),oh={type:"added"},nd={type:"removed"},Zi={type:"childadded",child:null},ml={type:"childremoved",child:null},mt=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new qt,n=new xn,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(ih,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return nh.copy(e).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ih,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ks,Jr,this.up):On.lookAt(Jr,ks,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(On),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new B(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new B,Bn=new B,gl=new B,kn=new B,Ji=new B,$i=new B,ah=new B,xl=new B,_l=new B,vl=new B,yl=new it,Ml=new it,bl=new it,En=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Bn.subVectors(n,t),gl.subVectors(e,t);let o=dn.dot(dn),a=dn.dot(Bn),l=dn.dot(gl),c=Bn.dot(Bn),h=Bn.dot(gl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-a*h)*p,x=(o*h-a*l)*p;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return yl.setScalar(0),Ml.setScalar(0),bl.setScalar(0),yl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Bn.subVectors(e,t),dn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),dn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ji.subVectors(i,n),$i.subVectors(r,n),xl.subVectors(e,n);let l=Ji.dot(xl),c=$i.dot(xl);if(l<=0&&c<=0)return t.copy(n);_l.subVectors(e,i);let h=Ji.dot(_l),u=$i.dot(_l);if(h>=0&&u<=h)return t.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ji,o);vl.subVectors(e,r);let m=Ji.dot(vl),x=$i.dot(vl);if(x>=0&&m<=x)return t.copy(r);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector($i,a);let d=h*x-m*u;if(d<=0&&u-h>=0&&m-x>=0)return ah.subVectors(r,i),a=(u-h)/(u-h+(m-x)),t.copy(i).addScaledVector(ah,a);let f=1/(d+v+p);return o=v*f,a=p*f,t.copy(n).addScaledVector(Ji,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Tl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var g=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=ic(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tl(o,r,e+1/3),this.g=Tl(o,r,e),this.b=Tl(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return et.workingToColorSpace(Lt.copy(this),e),Math.round(Qe(Lt.r*255,0,255))*65536+Math.round(Qe(Lt.g*255,0,255))*256+Math.round(Qe(Lt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,i=Lt.g,r=Lt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=It){et.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,i=Lt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL($r);let n=Zs(jn.h,$r.h,t),i=Zs(jn.s,$r.s,t),r=Zs(jn.l,$r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new g;g.NAMES=Mu;var id=0,rn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=mi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=bo,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new g(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new g(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new B,Kr=new Ge,sd=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=So,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==So&&(e.usage=this.usage),e}};var vi=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},rd=0,sn=new $e,wl=new mt,Ki=new B,Kt=new _n,zs=new _n,wt=new B,ft=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sc(e)?tr:vi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(Kt.min,zs.min),Kt.expandByPoint(wt),wt.addVectors(Kt.max,zs.max),Kt.expandByPoint(wt)):(Kt.expandByPoint(zs.min),Kt.expandByPoint(zs.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wt.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(e,c),wt.add(Ki)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;let c=new B,h=new B,u=new B,p=new Ge,m=new Ge,x=new Ge,v=new B,d=new B;function f(R,_,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,_),x.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(p),x.sub(p);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(L),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(L),a[R].add(v),a[_].add(v),a[M].add(v),l[R].add(d),l[_].add(d),l[M].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,_=b.length;R<_;++R){let M=b[R],L=M.start,N=M.count;for(let Z=L,K=L+N;Z<K;Z+=3)f(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let A=new B,y=new B,w=new B,S=new B;function C(R){w.fromBufferAttribute(i,R),S.copy(w);let _=a[R];A.copy(_),A.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);let L=y.dot(l[R])<0?-1:1;o.setXYZW(R,A.x,A.y,A.z,L)}for(let R=0,_=b.length;R<_;++R){let M=b[R],L=M.start,N=M.count;for(let Z=L,K=L+N;Z<K;Z+=3)C(e.getX(Z+0)),C(e.getX(Z+1)),C(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let p=0,m=e.count;p<m;p+=3){let x=e.getX(p+0),v=e.getX(p+1),d=e.getX(p+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),m=0,x=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let f=0;f<h;f++)p[x++]=c[m++]}return new St(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lh=new $e,fi=new _i,jr=new Xt,ch=new B,Qr=new B,eo=new B,to=new B,Sl=new B,no=new B,hh=new B,io=new B,vt=class extends mt{constructor(e=new ft,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Sl.fromBufferAttribute(u,e),o?no.addScaledVector(Sl,h):no.addScaledVector(Sl.sub(t),h))}t.add(no)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(jr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(jr,ch)===null||fi.origin.distanceToSquared(ch)>(e.far-e.near)**2))&&(lh.copy(r).invert(),fi.copy(e.ray).applyMatrix4(lh),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let d=p[x],f=o[d.materialIndex],b=Math.max(d.start,m.start),A=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=b,w=A;y<w;y+=3){let S=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);i=so(this,f,e,n,c,h,u,S,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let x=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=x,f=v;d<f;d+=3){let b=a.getX(d),A=a.getX(d+1),y=a.getX(d+2);i=so(this,o,e,n,c,h,u,b,A,y),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let d=p[x],f=o[d.materialIndex],b=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let y=b,w=A;y<w;y+=3){let S=y,C=y+1,R=y+2;i=so(this,f,e,n,c,h,u,S,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=d.materialIndex,t.push(i))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=x,f=v;d<f;d+=3){let b=d,A=d+1,y=d+2;i=so(this,o,e,n,c,h,u,b,A,y),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}}}};function od(s,e,t,n,i,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Vn,a),l===null)return null;io.copy(a),io.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:s}}function so(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Qr),s.getVertexPosition(l,eo),s.getVertexPosition(c,to);let h=od(s,e,t,n,Qr,eo,to,hh);if(h){let u=new B;En.getBarycoord(hh,Qr,eo,to,u),i&&(h.uv=En.getInterpolatedAttribute(i,a,l,c,u,new Ge)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,l,c,u,new Ge)),o&&(h.normal=En.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};En.getNormal(Qr,eo,to,p.normal),h.face=p,h.barycoord=u}return h}var on=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function x(v,d,f,b,A,y,w,S,C,R,_){let M=y/C,L=w/R,N=y/2,Z=w/2,K=S/2,j=C+1,U=R+1,W=0,P=0,z=new B;for(let q=0;q<U;q++){let J=q*L-Z;for(let V=0;V<j;V++){let te=V*M-N;z[v]=te*b,z[d]=J*A,z[f]=K,c.push(z.x,z.y,z.z),z[v]=0,z[d]=0,z[f]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(V/C),u.push(1-q/R),W+=1}}for(let q=0;q<R;q++)for(let J=0;J<C;J++){let V=p+J+j*q,te=p+J+j*(q+1),O=p+(J+1)+j*(q+1),ce=p+(J+1)+j*q;l.push(V,te,ce),l.push(te,O,ce),P+=6}a.addGroup(m,P,_),m+=P,p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dt(s){let e={};for(let t=0;t<s.length;t++){let n=Ii(s[t]);for(let i in n)e[i]=n[i]}return e}function ad(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var bu={clone:Ii,merge:Dt},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new B,uh=new Ge,fh=new Ge,Bt=class extends nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,uh,fh),t.subVectors(fh,uh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Qi=1,Ro=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(ji,Qi,e,t);i.layers=this.layers,this.add(i);let r=new Bt(ji,Qi,e,t);r.layers=this.layers,this.add(r);let o=new Bt(ji,Qi,e,t);o.layers=this.layers,this.add(o);let a=new Bt(ji,Qi,e,t);a.layers=this.layers,this.add(a);let l=new Bt(ji,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ir=class extends Et{constructor(e=[],t=Ci,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ir(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Gn});r.uniforms.tEquirect.value=t;let o=new vt(i,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=gn),new Ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},An=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hd={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),f=this._getHandJoint(c,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,x=.005;c.inputState.pinching&&p>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var sr=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=So,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new B,rr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new g(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,Vs=new B,ts=new B,ns=new B,is=new Ge,Hs=new Ge,Tu=new $e,ro=new B,Gs=new B,oo=new B,dh=new Ge,El=new Ge,ph=new Ge,or=class extends mt{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Po(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new rr(n,3,0,!1)),es.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ao(ro.set(-.5,-.5,0),ns,o,ts,i,r),ao(Gs.set(.5,-.5,0),ns,o,ts,i,r),ao(oo.set(.5,.5,0),ns,o,ts,i,r),dh.set(0,0),El.set(1,0),ph.set(1,1);let a=e.ray.intersectTriangle(ro,Gs,oo,!1,Vs);if(a===null&&(ao(Gs.set(-.5,.5,0),ns,o,ts,i,r),El.set(0,1),a=e.ray.intersectTriangle(ro,oo,Gs,!1,Vs),a===null))return;let l=e.ray.origin.distanceTo(Vs);l<e.near||l>e.far||t.push({distance:l,point:Vs.clone(),uv:En.getInterpolation(Vs,ro,Gs,oo,dh,El,ph,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ao(s,e,t,n,i,r){is.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Hs.x=r*is.x-i*is.y,Hs.y=i*is.x+r*is.y):Hs.copy(is),s.copy(e),s.x+=Hs.x,s.y+=Hs.y,s.applyMatrix4(Tu)}var mh=new B,gh=new it,xh=new it,ud=new B,_h=new $e,lo=new B,Al=new Xt,vh=new $e,Cl=new _i,ar=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(i),e.ray.intersectsSphere(Al)!==!1&&(vh.copy(i).invert(),Cl.copy(e.ray).applyMatrix4(vh),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===au?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;gh.fromBufferAttribute(i.attributes.skinIndex,e),xh.fromBufferAttribute(i.attributes.skinWeight,e),mh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=xh.getComponent(r);if(o!==0){let a=gh.getComponent(r);_h.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ud.copy(mh).applyMatrix4(_h),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},yi=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},lr=class extends Et{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Wt,h=Wt,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yh=new $e,fd=new $e,cr=class s{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:fd;yh.multiplyMatrices(a,t[r]),yh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new lr(t,e,e,Qt,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new yi),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},hr=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new $e,Mh=new $e,co=[],bh=new _n,dd=new $e,Ws=new vt,Xs=new Xt,Mi=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),bh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Xs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ss),Mh.multiplyMatrices(n,ss),Ws.matrixWorld=Mh,Ws.raycast(e,co);for(let o=0,a=co.length;o<a;o++){let l=co[o];l.instanceId=r,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(i*this.count),i,this.count,ha,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new B,pd=new B,md=new qe,Sn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rl.subVectors(n,t).cross(pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||md.getNormalMatrix(e),i=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Xt,gd=new Ge(.5,.5),ho=new B,ps=class{constructor(e=new Sn,t=new Sn,n=new Sn,i=new Sn,r=new Sn,o=new Sn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],m=r[7],x=r[8],v=r[9],d=r[10],f=r[11],b=r[12],A=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,m-h,f-x,w-b).normalize(),i[1].setComponents(c+o,m+h,f+x,w+b).normalize(),i[2].setComponents(c+a,m+u,f+v,w+A).normalize(),i[3].setComponents(c-a,m-u,f-v,w-A).normalize(),n)i[4].setComponents(l,p,d,y).normalize(),i[5].setComponents(c-l,m-p,f-d,w-y).normalize();else if(i[4].setComponents(c-l,m-p,f-d,w-y).normalize(),t===mn)i[5].setComponents(c+l,m+p,f+d,w+y).normalize();else if(t===Ks)i[5].setComponents(l,p,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=gd.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new g(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lo=new B,Do=new B,Th=new $e,qs=new _i,uo=new Xt,Il=new B,wh=new B,Uo=class extends mt{constructor(e=new ft,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lo.fromBufferAttribute(t,i-1),Do.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(Do);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;Th.copy(i).invert(),qs.copy(e.ray).applyMatrix4(Th);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=m,d=x-1;v<d;v+=c){let f=h.getX(v),b=h.getX(v+1),A=fo(this,e,qs,l,f,b,v);A&&t.push(A)}if(this.isLineLoop){let v=h.getX(x-1),d=h.getX(m),f=fo(this,e,qs,l,v,d,x-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let v=m,d=x-1;v<d;v+=c){let f=fo(this,e,qs,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=fo(this,e,qs,l,x-1,m,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Lo.fromBufferAttribute(a,i),Do.fromBufferAttribute(a,r),t.distanceSqToSegment(Lo,Do,Il,wh)>n)return;Il.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Il);if(!(c<e.near||c>e.far))return{distance:c,point:wh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Sh=new B,Eh=new B,ur=class extends Uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sh.fromBufferAttribute(t,i),Eh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sh.distanceTo(Eh);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gs=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new g(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new $e,kl=new _i,po=new Xt,mo=new B,fr=class extends mt{constructor(e=new ft,t=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Ah.copy(i).invert(),kl.copy(e.ray).applyMatrix4(Ah);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=p,v=m;x<v;x++){let d=c.getX(x);mo.fromBufferAttribute(u,d),Ch(mo,d,l,i,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,v=m;x<v;x++)mo.fromBufferAttribute(u,x),Ch(mo,x,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ch(s,e,t,n,i,r,o){let a=kl.distanceSqToPoint(s);if(a<t){let l=new B;kl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bi=class extends Et{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends Et{constructor(e,t,n=ri,i,r,o,a=Wt,l=Wt,c,h=ls,u=1){if(h!==ls&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pr=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ti=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],m=[],x=0,v=[],d=n/2,f=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(m,2));function b(){let y=new B,w=new B,S=0,C=(t-e)/n;for(let R=0;R<=r;R++){let _=[],M=R/r,L=M*(t-e)+e;for(let N=0;N<=i;N++){let Z=N/i,K=Z*l+a,j=Math.sin(K),U=Math.cos(K);w.x=L*j,w.y=-M*n+d,w.z=L*U,u.push(w.x,w.y,w.z),y.set(j,C,U).normalize(),p.push(y.x,y.y,y.z),m.push(Z,1-M),_.push(x++)}v.push(_)}for(let R=0;R<i;R++)for(let _=0;_<r;_++){let M=v[_][R],L=v[_+1][R],N=v[_+1][R+1],Z=v[_][R+1];(e>0||_!==0)&&(h.push(M,L,Z),S+=3),(t>0||_!==r-1)&&(h.push(L,N,Z),S+=3)}c.addGroup(f,S,0),f+=S}function A(y){let w=x,S=new Ge,C=new B,R=0,_=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,d*M,0),p.push(0,M,0),m.push(.5,.5),x++;let L=x;for(let N=0;N<=i;N++){let K=N/i*l+a,j=Math.cos(K),U=Math.sin(K);C.x=_*U,C.y=d*M,C.z=_*j,u.push(C.x,C.y,C.z),p.push(0,M,0),S.x=j*.5+.5,S.y=U*.5*M+.5,m.push(S.x,S.y),x++}for(let N=0;N<i;N++){let Z=w+N,K=L+N;y===!0?h.push(K,K+1,Z):h.push(K+1,K,Z),R+=3}c.addGroup(f,R,y===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class s extends Ti{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let A=new B,y=new B,w=new B;for(let S=0;S<t.length;S+=3)m(t[S+0],A),m(t[S+1],y),m(t[S+2],w),l(A,y,w,b)}function l(b,A,y,w){let S=w+1,C=[];for(let R=0;R<=S;R++){C[R]=[];let _=b.clone().lerp(y,R/S),M=A.clone().lerp(y,R/S),L=S-R;for(let N=0;N<=L;N++)N===0&&R===S?C[R][N]=_:C[R][N]=_.clone().lerp(M,N/L)}for(let R=0;R<S;R++)for(let _=0;_<2*(S-R)-1;_++){let M=Math.floor(_/2);_%2===0?(p(C[R][M+1]),p(C[R+1][M]),p(C[R][M])):(p(C[R][M+1]),p(C[R+1][M+1]),p(C[R+1][M]))}}function c(b){let A=new B;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(b),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let b=new B;for(let A=0;A<r.length;A+=3){b.x=r[A+0],b.y=r[A+1],b.z=r[A+2];let y=d(b)/2/Math.PI+.5,w=f(b)/Math.PI+.5;o.push(y,1-w)}x(),u()}function u(){for(let b=0;b<o.length;b+=6){let A=o[b+0],y=o[b+2],w=o[b+4],S=Math.max(A,y,w),C=Math.min(A,y,w);S>.9&&C<.1&&(A<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function m(b,A){let y=b*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function x(){let b=new B,A=new B,y=new B,w=new B,S=new Ge,C=new Ge,R=new Ge;for(let _=0,M=0;_<r.length;_+=9,M+=6){b.set(r[_+0],r[_+1],r[_+2]),A.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),S.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),w.copy(b).add(A).add(y).divideScalar(3);let L=d(w);v(S,M+0,b,L),v(C,M+2,A,L),v(R,M+4,y,L)}}function v(b,A,y,w){w<0&&b.x===1&&(o[A]=b.x-1),y.x===0&&y.z===0&&(o[A]=w/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},gr=class s extends No{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},go=new B,xo=new B,Pl=new B,_o=new En,xr=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(rs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},m=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:v,b:d,c:f}=_o;if(v.fromBufferAttribute(a,c[0]),d.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),_o.getNormal(Pl),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let A=(b+1)%3,y=u[b],w=u[A],S=_o[h[b]],C=_o[h[A]],R=`${y}_${w}`,_=`${w}_${y}`;_ in p&&p[_]?(Pl.dot(p[_].normal)<=r&&(m.push(S.x,S.y,S.z),m.push(C.x,C.y,C.z)),p[_]=null):R in p||(p[R]={index0:c[b],index1:c[A],normal:Pl.clone()})}}for(let x in p)if(p[x]){let{index0:v,index1:d}=p[x];go.fromBufferAttribute(a,v),xo.fromBufferAttribute(a,d),m.push(go.x,go.y,go.z),m.push(xo.x,xo.y,xo.z)}this.setAttribute("position",new Ke(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var wi=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,p=t/l,m=[],x=[],v=[],d=[];for(let f=0;f<h;f++){let b=f*p-o;for(let A=0;A<c;A++){let y=A*u-r;x.push(y,-b,0),v.push(0,0,1),d.push(A/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let A=b+c*f,y=b+c*(f+1),w=b+1+c*(f+1),S=b+1+c*f;m.push(A,y,S),m.push(y,w,S)}this.setIndex(m),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,p=new B,m=[],x=[],v=[],d=[];for(let f=0;f<=n;f++){let b=[],A=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+A*a),u.y=e*Math.cos(o+A*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+A*a),x.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),d.push(S+y,1-A),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let A=h[f][b+1],y=h[f][b],w=h[f+1][b],S=h[f+1][b+1];(f!==0||o>0)&&m.push(A,y,S),(f!==n-1||l<Math.PI)&&m.push(y,w,S)}this.setIndex(m),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vr=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new B,u=new B,p=new B;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){let v=x/i*r,d=m/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(v),u.y=(e+t*Math.cos(d))*Math.sin(v),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(x/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){let v=(i+1)*m+x-1,d=(i+1)*(m-1)+x-1,f=(i+1)*(m-1)+x,b=(i+1)*m+x;o.push(v,d,b),o.push(d,f,b)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yr=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new g(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new g(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xs=class extends rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new g(16777215),this.specular=new g(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new g(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fo=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,a=2*t-n;break;case Ol:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=e,l=2*n-t;break;case Ol:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),v=x*x,d=v*x,f=-p*d+2*p*v-p*x,b=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*x+1,A=(-1-m)*d+(1.5+m)*v+.5*x,y=m*d-m*v;for(let w=0;w!==a;++w)r[w]=f*o[h+w]+b*o[c+w]+A*o[l+w]+y*o[u+w];return r}},ko=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},zo=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&xd(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,p=u-n,m=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[p+x]||v!==t[m+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=wo;var ni=class extends jt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Js;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Vo.prototype.ValueTypeName="color";var Ho=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Ho.prototype.ValueTypeName="number";var Go=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends jt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Js;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],x=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wu=new Xo,qo=class{constructor(e){this.manager=e!==void 0?e:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new g(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new g(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new $e,Rh=new B,Ih=new B,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ih),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ph=new $e,Ys=new B,Dl=new B,zl=class extends Yo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ys),Dl.copy(n.position),Dl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dl),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,n.coordinateSystem,n.reversedDepth)}},vs=class extends _s{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ei=class extends nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vl=class extends Yo{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zo=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oc="\\[\\]\\.:\\/",_d=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",vd="[^"+oc.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",ac),Md=/(WCOD+)?/.source.replace("WCOD",vd),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),wd=new RegExp("^"+yd+Md+bd+Td+"$"),Sd=["material","materials","bones","map"],Hl=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(e){let t=wd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Hl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);function lc(s,e,t,n){let i=Ed(n);switch(t){case jl:return s*e;case ha:return s*e/i.components*i.byteLength;case ua:return s*e/i.components*i.byteLength;case ec:return s*e*2/i.components*i.byteLength;case fa:return s*e*2/i.components*i.byteLength;case Ql:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case da:return s*e*4/i.components*i.byteLength;case Sr:case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Cr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ma:case xa:return Math.max(s,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(s,8)*Math.max(e,8)/2;case _a:case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Na:case Fa:case Oa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ba:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*8;case za:case Va:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(s){switch(s){case yn:case Zl:return{byteLength:1,components:1};case Ms:case Jl:case bs:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case ri:case aa:case an:return{byteLength:4,components:1};case $l:case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cd(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((m,x)=>m.start-x.start);let p=0;for(let m=1;m<u.length;m++){let x=u[p],v=u[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,u[p]=v)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let v=u[m];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,Qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Rd,alphahash_pars_fragment:Id,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Ud,aomap_fragment:Nd,aomap_pars_fragment:Fd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:kd,beginnormal_vertex:zd,bsdfs:Vd,iridescence_fragment:Hd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:$d,color_vertex:Kd,common:jd,cube_uv_reflection_fragment:Qd,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:op,envmap_fragment:ap,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:fp,fog_pars_vertex:dp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Tp,lights_phong_fragment:wp,lights_phong_pars_fragment:Sp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Ap,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Up,map_fragment:Np,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:zp,morphinstance_vertex:Vp,morphcolor_vertex:Hp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:o0,dithering_pars_fragment:a0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:h0,shadowmap_pars_vertex:u0,shadowmap_vertex:f0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:x0,specularmap_fragment:_0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:M0,transmission_fragment:b0,transmission_pars_fragment:T0,uv_pars_fragment:w0,uv_pars_vertex:S0,uv_vertex:E0,worldpos_vertex:A0,background_vert:C0,background_frag:R0,backgroundCube_vert:I0,backgroundCube_frag:P0,cube_vert:L0,cube_frag:D0,depth_vert:U0,depth_frag:N0,distanceRGBA_vert:F0,distanceRGBA_frag:O0,equirect_vert:B0,equirect_frag:k0,linedashed_vert:z0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:K0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},Ce={common:{diffuse:{value:new g(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new g(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new g(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new g(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Pn={basic:{uniforms:Dt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Dt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new g(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Dt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new g(0)},specular:{value:new g(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Dt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new g(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Dt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new g(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Dt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Dt([Ce.points,Ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Dt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Dt([Ce.common,Ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Dt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Dt([Ce.sprite,Ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Dt([Ce.common,Ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Dt([Ce.lights,Ce.fog,{color:{value:new g(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Pn.physical={uniforms:Dt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new g(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new g(0)},specularColor:{value:new g(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Ga={r:0,b:0,g:0},Pi=new qt,lm=new $e;function cm(s,e,t,n,i,r,o){let a=new g(0),l=r===!0?0:1,c,h,u=null,p=0,m=null;function x(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?t:e).get(y)),y}function v(A){let y=!1,w=x(A);w===null?f(a,l):w&&w.isColor&&(f(w,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function d(A,y){let w=x(y);w&&(w.isCubeTexture||w.mapping===Tr)?(h===void 0&&(h=new vt(new on(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ii(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(y.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(Pi)),h.material.toneMapped=et.getTransfer(w.colorSpace)!==ot,(u!==w||p!==w.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,p=w.version,m=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new vt(new wi(2,2),new vn({name:"BackgroundMaterial",uniforms:Ii(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(w.colorSpace)!==ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,m=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,y){A.getRGB(Ga,rc(s)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(a,l)},render:v,addToRenderList:d,dispose:b}}function hm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(M,L,N,Z,K){let j=!1,U=u(Z,N,L);r!==U&&(r=U,c(r.object)),j=m(M,Z,N,K),j&&x(M,Z,N,K),K!==null&&e.update(K,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(M,L,N,Z),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,N){let Z=N.wireframe===!0,K=n[M.id];K===void 0&&(K={},n[M.id]=K);let j=K[L.id];j===void 0&&(j={},K[L.id]=j);let U=j[Z];return U===void 0&&(U=p(l()),j[Z]=U),U}function p(M){let L=[],N=[],Z=[];for(let K=0;K<t;K++)L[K]=0,N[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:Z,object:M,attributes:{},index:null}}function m(M,L,N,Z){let K=r.attributes,j=L.attributes,U=0,W=N.getAttributes();for(let P in W)if(W[P].location>=0){let q=K[P],J=j[P];if(J===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==Z}function x(M,L,N,Z){let K={},j=L.attributes,U=0,W=N.getAttributes();for(let P in W)if(W[P].location>=0){let q=j[P];q===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),K[P]=J,U++}r.attributes=K,r.attributesNum=U,r.index=Z}function v(){let M=r.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function d(M){f(M,0)}function f(M,L){let N=r.newAttributes,Z=r.enabledAttributes,K=r.attributeDivisors;N[M]=1,Z[M]===0&&(s.enableVertexAttribArray(M),Z[M]=1),K[M]!==L&&(s.vertexAttribDivisor(M,L),K[M]=L)}function b(){let M=r.newAttributes,L=r.enabledAttributes;for(let N=0,Z=L.length;N<Z;N++)L[N]!==M[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function A(M,L,N,Z,K,j,U){U===!0?s.vertexAttribIPointer(M,L,N,K,j):s.vertexAttribPointer(M,L,N,Z,K,j)}function y(M,L,N,Z){v();let K=Z.attributes,j=N.getAttributes(),U=L.defaultAttributeValues;for(let W in j){let P=j[W];if(P.location>=0){let z=K[W];if(z===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),z!==void 0){let q=z.normalized,J=z.itemSize,V=e.get(z);if(V===void 0)continue;let te=V.buffer,O=V.type,ce=V.bytesPerElement,G=O===s.INT||O===s.UNSIGNED_INT||z.gpuType===aa;if(z.isInterleavedBufferAttribute){let $=z.data,ue=$.stride,xe=z.offset;if($.isInstancedInterleavedBuffer){for(let de=0;de<P.locationSize;de++)f(P.location+de,$.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let de=0;de<P.locationSize;de++)d(P.location+de);s.bindBuffer(s.ARRAY_BUFFER,te);for(let de=0;de<P.locationSize;de++)A(P.location+de,J/P.locationSize,O,q,ue*ce,(xe+J/P.locationSize*de)*ce,G)}else{if(z.isInstancedBufferAttribute){for(let $=0;$<P.locationSize;$++)f(P.location+$,z.meshPerAttribute);M.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<P.locationSize;$++)d(P.location+$);s.bindBuffer(s.ARRAY_BUFFER,te);for(let $=0;$<P.locationSize;$++)A(P.location+$,J/P.locationSize,O,q,J*ce,J/P.locationSize*$*ce,G)}}else if(U!==void 0){let q=U[W];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(P.location,q);break;case 3:s.vertexAttrib3fv(P.location,q);break;case 4:s.vertexAttrib4fv(P.location,q);break;default:s.vertexAttrib1fv(P.location,q)}}}}b()}function w(){R();for(let M in n){let L=n[M];for(let N in L){let Z=L[N];for(let K in Z)h(Z[K].object),delete Z[K];delete L[N]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let N in L){let Z=L[N];for(let K in Z)h(Z[K].object),delete Z[K];delete L[N]}delete n[M.id]}function C(M){for(let L in n){let N=n[L];if(N[M.id]===void 0)continue;let Z=N[M.id];for(let K in Z)h(Z[K].object),delete Z[K];delete N[M.id]}}function R(){_(),o=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:d,disableUnusedAttributes:b}}function um(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];t.update(m,n,1)}function l(c,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)o(c[x],h[x],p[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*p[v];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Qt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==an&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function dm(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Sn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||i;return i=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let x=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,f=s.get(u);if(!i||x===null||x.length===0||r&&!d)r?h(null):c();else{let b=r?0:n,A=b*4,y=f.clippingState||null;l.value=y,y=h(x,p,A,m);for(let w=0;w!==A;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,x){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,x!==!0||d===null){let f=m+v*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<f)&&(d=new Float32Array(f));for(let A=0,y=m;A!==v;++A,y+=4)o.copy(u[A]).applyMatrix4(b,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function pm(s){let e=new WeakMap;function t(o,a){return a===sa?o.mapping=Ci:a===ra&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===ra)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Io(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=4,Su=[.125,.215,.35,.446,.526,.582],Ui=20,cc=new Ei,Eu=new g,hc=null,uc=0,fc=0,dc=!1,Di=(1+Math.sqrt(5))/2,Ss=1/Di,Au=[new B(-Di,Ss,0),new B(Di,Ss,0),new B(-Ss,0,Di),new B(Ss,0,Di),new B(0,Di,-Ss),new B(0,Di,Ss),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],mm=new B,qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=mm}=r;hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hc,uc,fc),this._renderer.xr.enabled=dc,e.scissorTest=!1,Wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:bs,format:Qt,colorSpace:xi,depthBuffer:!1},i=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=xm(r,e,t)}return i}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,cc)}_sceneToCubeUV(e,t,n,i,r){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(Eu),u.toneMapping=Wn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new kt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),d=new vt(new on,v),f=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,f=!0):(v.color.copy(Eu),f=!0);for(let A=0;A<6;A++){let y=A%3;y===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):y===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));let w=this._cubeSize;Wa(i,y*w,A>2?w:0,w,w),u.setRenderTarget(i),f&&u.render(d,l),u.render(e,l)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ci||e.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Au[(i-r-1)%Au.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new vt(this._lodPlanes[i],c),p=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ui-1),v=r/x,d=isFinite(r)?1+Math.floor(h*v):Ui;d>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ui}`);let f=[],b=0;for(let C=0;C<Ui;++C){let R=C/v,_=Math.exp(-R*R/2);f.push(_),C===0?b+=_:C<d&&(b+=2*_)}for(let C=0;C<f.length;C++)f[C]=f[C]/b;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:A}=this;p.dTheta.value=x,p.mipInt.value=A-n;let y=this._sizeLods[i],w=3*y*(i>A-Es?i-A+Es:0),S=4*(this._cubeSize-y);Wa(t,w,S,3*y,2*y),l.setRenderTarget(t),l.render(u,cc)}};function gm(s){let e=[],t=[],n=[],i=s,r=s-Es+1+Su.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Es?l=Su[o-s+Es-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,v=3,d=2,f=1,b=new Float32Array(v*x*m),A=new Float32Array(d*x*m),y=new Float32Array(f*x*m);for(let S=0;S<m;S++){let C=S%3*2/3-1,R=S>2?0:-1,_=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(_,v*x*S),A.set(p,d*x*S);let M=[S,S,S,S,S,S];y.set(M,f*x*S)}let w=new ft;w.setAttribute("position",new St(b,v)),w.setAttribute("uv",new St(A,d)),w.setAttribute("faceIndex",new St(y,f)),e.push(w),i>Es&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(s,e,t){let n=new Rn(s,e,t);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function xm(s,e,t){let n=new Float32Array(Ui),i=new B(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ru(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Iu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function _m(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sa||l===ra,h=l===Ci||l===Ri;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new qa(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new qa(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ym(s,e,t,n){let i={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete i[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)e.update(p[m],s.ARRAY_BUFFER)}function c(u){let p=[],m=u.index,x=u.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let A=0,y=b.length;A<y;A+=3){let w=b[A+0],S=b[A+1],C=b[A+2];p.push(w,S,S,C,C,w)}}else if(x!==void 0){let b=x.array;v=x.version;for(let A=0,y=b.length/3-1;A<y;A+=3){let w=A+0,S=A+1,C=A+2;p.push(w,S,S,C,C,w)}}else return;let d=new(sc(p)?tr:vi)(p,1);d.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,d)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mm(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){s.drawElements(n,m,r,p*o),t.update(m,n,1)}function c(p,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,p*o,x),t.update(m,n,x))}function h(p,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,x);let d=0;for(let f=0;f<x;f++)d+=m[f];t.update(d,n,1)}function u(p,m,x,v){if(x===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)c(p[f]/o,m[f],v[f]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,x);let f=0;for(let b=0;b<x;b++)f+=m[b]*v[b];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Tm(s,e,t){let n=new WeakMap,i=new it;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;m===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let y=a.attributes.position.count*A,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*u),C=new Qs(S,y,w,u);C.type=an,C.needsUpdate=!0;let R=A*4;for(let M=0;M<u;M++){let L=d[M],N=f[M],Z=b[M],K=y*w*4*M;for(let j=0;j<L.count;j++){let U=j*R;m===!0&&(i.fromBufferAttribute(L,j),S[K+U+0]=i.x,S[K+U+1]=i.y,S[K+U+2]=i.z,S[K+U+3]=0),x===!0&&(i.fromBufferAttribute(N,j),S[K+U+4]=i.x,S[K+U+5]=i.y,S[K+U+6]=i.z,S[K+U+7]=0),v===!0&&(i.fromBufferAttribute(Z,j),S[K+U+8]=i.x,S[K+U+9]=i.y,S[K+U+10]=i.z,S[K+U+11]=Z.itemSize===4?i.w:1)}}p={count:u,texture:C,size:new Ge(y,w)},n.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function wm(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ju=new Et,Pu=new dr(1,1),$u=new Qs,Ku=new Co,ju=new ir,Lu=[],Du=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function Cs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Lu[i];if(r===void 0&&(r=new Float32Array(i),Lu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Za(s,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Sm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Em(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2fv(this.addr,e),Tt(t,e)}}function Am(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;s.uniform3fv(this.addr,e),Tt(t,e)}}function Cm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4fv(this.addr,e),Tt(t,e)}}function Rm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Fu.set(n),s.uniformMatrix2fv(this.addr,!1,Fu),Tt(t,n)}}function Im(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Tt(t,n)}}function Pm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Uu.set(n),s.uniformMatrix4fv(this.addr,!1,Uu),Tt(t,n)}}function Lm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2iv(this.addr,e),Tt(t,e)}}function Um(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3iv(this.addr,e),Tt(t,e)}}function Nm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4iv(this.addr,e),Tt(t,e)}}function Fm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Om(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2uiv(this.addr,e),Tt(t,e)}}function Bm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3uiv(this.addr,e),Tt(t,e)}}function km(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4uiv(this.addr,e),Tt(t,e)}}function zm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pu.compareFunction=tc,r=Pu):r=Ju,t.setTexture2D(e||r,i)}function Vm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ku,i)}function Hm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ju,i)}function Gm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$u,i)}function Wm(s){switch(s){case 5126:return Sm;case 35664:return Em;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Xm(s,e){s.uniform1fv(this.addr,e)}function qm(s,e){let t=Cs(e,this.size,2);s.uniform2fv(this.addr,t)}function Ym(s,e){let t=Cs(e,this.size,3);s.uniform3fv(this.addr,t)}function Zm(s,e){let t=Cs(e,this.size,4);s.uniform4fv(this.addr,t)}function Jm(s,e){let t=Cs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $m(s,e){let t=Cs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Km(s,e){let t=Cs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jm(s,e){s.uniform1iv(this.addr,e)}function Qm(s,e){s.uniform2iv(this.addr,e)}function e1(s,e){s.uniform3iv(this.addr,e)}function t1(s,e){s.uniform4iv(this.addr,e)}function n1(s,e){s.uniform1uiv(this.addr,e)}function i1(s,e){s.uniform2uiv(this.addr,e)}function s1(s,e){s.uniform3uiv(this.addr,e)}function r1(s,e){s.uniform4uiv(this.addr,e)}function o1(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ju,r[o])}function a1(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ku,r[o])}function l1(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ju,r[o])}function c1(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||$u,r[o])}function h1(s){switch(s){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Ou(s,e){s.seq.push(e),s.map[e.id]=e}function u1(s,e,t){let n=s.name,i=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ou(t,c===void 0?new mc(a,s,e):new gc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new xc(a),Ou(t,u)),t=u}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);u1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Bu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var f1=37297,d1=0;function p1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ku=new qe;function m1(s){et._getMatrix(ku,et.workingColorSpace,s);let e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case $s:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p1(s.getShaderSource(e),a)}else return r}function g1(s,e){let t=m1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x1(s,e){let t;switch(e){case eu:t="Linear";break;case tu:t="Reinhard";break;case nu:t="Cineon";break;case iu:t="ACESFilmic";break;case ru:t="AgX";break;case ou:t="Neutral";break;case su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xa=new B;function _1(){et.getLuminanceCoefficients(Xa);let s=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function y1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Rr(s){return s!==""}function Vu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(s){return s.replace(b1,w1)}var T1=new Map;function w1(s,e){let t=Ye[e];if(t===void 0){let n=T1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(s){return s.replace(S1,E1)}function E1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ci:case Ri:e="ENVMAP_TYPE_CUBE";break;case Tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ri&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ia:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Qh:e="ENVMAP_BLENDING_ADD";break}return e}function P1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=A1(t),c=C1(t),h=R1(t),u=I1(t),p=P1(t),m=v1(t),x=y1(r),v=i.createProgram(),d,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rr).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rr).join(`
`),f.length>0&&(f+=`
`)):(d=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),f=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Wn?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,g1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),o=_c(o),o=Vu(o,t),o=Hu(o,t),a=_c(a),a=Vu(a,t),a=Hu(a,t),o=Gu(o),a=Gu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=b+d+o,y=b+f+a,w=Bu(i,i.VERTEX_SHADER,A),S=Bu(i,i.FRAGMENT_SHADER,y);i.attachShader(v,w),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(v)||"",Z=i.getShaderInfoLog(w)||"",K=i.getShaderInfoLog(S)||"",j=N.trim(),U=Z.trim(),W=K.trim(),P=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,S);else{let q=zu(i,w,"vertex"),J=zu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+q+`
`+J)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(U===""||W==="")&&(z=!1);z&&(L.diagnostics={runnable:P,programLog:j,vertexShader:{log:U,prefix:d},fragmentShader:{log:W,prefix:f}})}i.deleteShader(w),i.deleteShader(S),R=new As(i,v),_=M1(i,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,f1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var D1=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}};function U1(s,e,t,n,i,r,o){let a=new er,l=new vc,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function d(_,M,L,N,Z){let K=N.fog,j=Z.geometry,U=_.isMeshStandardMaterial?N.environment:null,W=(_.isMeshStandardMaterial?t:e).get(_.envMap||U),P=W&&W.mapping===Tr?W.image.height:null,z=x[_.type];_.precision!==null&&(m=i.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let q=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,J=q!==void 0?q.length:0,V=0;j.morphAttributes.position!==void 0&&(V=1),j.morphAttributes.normal!==void 0&&(V=2),j.morphAttributes.color!==void 0&&(V=3);let te,O,ce,G;if(z){let st=Pn[z];te=st.vertexShader,O=st.fragmentShader}else te=_.vertexShader,O=_.fragmentShader,l.update(_),ce=l.getVertexShaderID(_),G=l.getFragmentShaderID(_);let $=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),xe=Z.isInstancedMesh===!0,de=Z.isBatchedMesh===!0,we=!!_.map,oe=!!_.matcap,D=!!W,ke=!!_.aoMap,se=!!_.lightMap,F=!!_.bumpMap,k=!!_.normalMap,ae=!!_.displacementMap,H=!!_.emissiveMap,ne=!!_.metalnessMap,ge=!!_.roughnessMap,pe=_.anisotropy>0,E=_.clearcoat>0,T=_.dispersion>0,Y=_.iridescence>0,ie=_.sheen>0,fe=_.transmission>0,re=pe&&!!_.anisotropyMap,Ie=E&&!!_.clearcoatMap,ve=E&&!!_.clearcoatNormalMap,Le=E&&!!_.clearcoatRoughnessMap,Te=Y&&!!_.iridescenceMap,_e=Y&&!!_.iridescenceThicknessMap,Se=ie&&!!_.sheenColorMap,Be=ie&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ee=!!_.specularColorMap,We=!!_.specularIntensityMap,X=fe&&!!_.transmissionMap,ye=fe&&!!_.thicknessMap,Ae=!!_.gradientMap,Ue=!!_.alphaMap,Me=_.alphaTest>0,me=!!_.alphaHash,Fe=!!_.extensions,Xe=Wn;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Xe=s.toneMapping);let ut={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:O,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:G,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:de,batchingColor:de&&Z._colorsTexture!==null,instancing:xe,instancingColor:xe&&Z.instanceColor!==null,instancingMorph:xe&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xi,alphaToCoverage:!!_.alphaToCoverage,map:we,matcap:oe,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:P,aoMap:ke,lightMap:se,bumpMap:F,normalMap:k,displacementMap:p&&ae,emissiveMap:H,normalMapObjectSpace:k&&_.normalMapType===uu,normalMapTangentSpace:k&&_.normalMapType===Ha,metalnessMap:ne,roughnessMap:ge,anisotropy:pe,anisotropyMap:re,clearcoat:E,clearcoatMap:Ie,clearcoatNormalMap:ve,clearcoatRoughnessMap:Le,dispersion:T,iridescence:Y,iridescenceMap:Te,iridescenceThicknessMap:_e,sheen:ie,sheenColorMap:Se,sheenRoughnessMap:Be,specularMap:De,specularColorMap:Ee,specularIntensityMap:We,transmission:fe,transmissionMap:X,thicknessMap:ye,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===mi&&_.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Me,alphaHash:me,combine:_.combine,mapUv:we&&v(_.map.channel),aoMapUv:ke&&v(_.aoMap.channel),lightMapUv:se&&v(_.lightMap.channel),bumpMapUv:F&&v(_.bumpMap.channel),normalMapUv:k&&v(_.normalMap.channel),displacementMapUv:ae&&v(_.displacementMap.channel),emissiveMapUv:H&&v(_.emissiveMap.channel),metalnessMapUv:ne&&v(_.metalnessMap.channel),roughnessMapUv:ge&&v(_.roughnessMap.channel),anisotropyMapUv:re&&v(_.anisotropyMap.channel),clearcoatMapUv:Ie&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ve&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(_.sheenRoughnessMap.channel),specularMapUv:De&&v(_.specularMap.channel),specularColorMapUv:Ee&&v(_.specularColorMap.channel),specularIntensityMapUv:We&&v(_.specularIntensityMap.channel),transmissionMapUv:X&&v(_.transmissionMap.channel),thicknessMapUv:ye&&v(_.thicknessMap.channel),alphaMapUv:Ue&&v(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(k||pe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(we||Ue),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:Z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:V,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xe,decodeVideoTexture:we&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:H&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vt,flipSided:_.side===zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Fe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&_.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(b(M,_),A(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function A(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=x[_.type],L;if(M){let N=Pn[M];L=bu.clone(N.uniforms)}else L=_.uniforms;return L}function w(_,M){let L;for(let N=0,Z=h.length;N<Z;N++){let K=h[N];if(K.cacheKey===M){L=K,++L.usedTimes;break}}return L===void 0&&(L=new L1(s,M,_,r),h.push(L)),L}function S(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function C(_){l.remove(_)}function R(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:R}}function N1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function F1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,p,m,x,v,d){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:x,renderOrder:u.renderOrder,z:v,group:d},s[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=d),e++,f}function a(u,p,m,x,v,d){let f=o(u,p,m,x,v,d);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):t.push(f)}function l(u,p,m,x,v,d){let f=o(u,p,m,x,v,d);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||F1),n.length>1&&n.sort(p||Xu),i.length>1&&i.sort(p||Xu)}function h(){for(let u=e,p=s.length;u<p;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function O1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new qu,s.set(n,[o])):i>=r.length?(o=new qu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function B1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new g};break;case"SpotLight":t={position:new B,direction:new B,color:new g,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new g,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new g,groundColor:new g};break;case"RectAreaLight":t={color:new g,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function k1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var z1=0;function V1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function H1(s){let e=new B1,t=k1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let i=new B,r=new $e,o=new $e;function a(c){let h=0,u=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,x=0,v=0,d=0,f=0,b=0,A=0,y=0,w=0,S=0,C=0;c.sort(V1);for(let _=0,M=c.length;_<M;_++){let L=c[_],N=L.color,Z=L.intensity,K=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*Z,u+=N.g*Z,p+=N.b*Z;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],Z);C++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,P=t.get(L);P.shadowIntensity=W.intensity,P.shadowBias=W.bias,P.shadowNormalBias=W.normalBias,P.shadowRadius=W.radius,P.shadowMapSize=W.mapSize,n.directionalShadow[m]=P,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=U,m++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(N).multiplyScalar(Z),U.distance=K,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[v]=U;let W=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,W.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[v]=W.matrix,L.castShadow){let P=t.get(L);P.shadowIntensity=W.intensity,P.shadowBias=W.bias,P.shadowNormalBias=W.normalBias,P.shadowRadius=W.radius,P.shadowMapSize=W.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=j,y++}v++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(N).multiplyScalar(Z),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[d]=U,d++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let W=L.shadow,P=t.get(L);P.shadowIntensity=W.intensity,P.shadowBias=W.bias,P.shadowNormalBias=W.normalBias,P.shadowRadius=W.radius,P.shadowMapSize=W.mapSize,P.shadowCameraNear=W.camera.near,P.shadowCameraFar=W.camera.far,n.pointShadow[x]=P,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=L.shadow.matrix,A++}n.point[x]=U,x++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(Z),U.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[f]=U,f++}}d>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==d||R.hemiLength!==f||R.numDirectionalShadows!==b||R.numPointShadows!==A||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=d,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=d,R.hemiLength=f,R.numDirectionalShadows=b,R.numPointShadows=A,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=C,n.version=z1++)}function l(c,h){let u=0,p=0,m=0,x=0,v=0,d=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let A=c[f];if(A.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(d),u++}else if(A.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(d),m++}else if(A.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(A.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(A.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:n}}function Yu(s){let e=new H1(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Yu(s),e.set(i,[a])):r>=o.length?(a=new Yu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function q1(s,e,t){let n=new ps,i=new Ge,r=new Ge,o=new it,a=new Fo({depthPacking:hu}),l=new Oo,c={},h=t.maxTextureSize,u={[Vn]:zt,[zt]:Vn,[Vt]:Vt},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let x=new ft;x.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(x,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let f=this.type;this.render=function(S,C,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Gn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Z=f!==In&&this.type===In,K=f===In&&this.type!==In;for(let j=0,U=S.length;j<U;j++){let W=S[j],P=W.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let z=P.getFrameExtents();if(i.multiply(z),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,P.mapSize.y=r.y)),P.map===null||Z===!0||K===!0){let J=this.type!==In?{minFilter:Wt,magFilter:Wt}:{};P.map!==null&&P.map.dispose(),P.map=new Rn(i.x,i.y,J),P.map.texture.name=W.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let q=P.getViewportCount();for(let J=0;J<q;J++){let V=P.getViewport(J);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o),P.updateMatrices(W,J),n=P.getFrustum(),y(C,R,P.camera,W,this.type)}P.isPointLightShadow!==!0&&this.type===In&&b(P,R),P.needsUpdate=!1}f=this.type,d.needsUpdate=!1,s.setRenderTarget(_,M,L)};function b(S,C){let R=e.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Rn(i.x,i.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(C,null,R,p,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(C,null,R,m,v,null)}function A(S,C,R,_){let M=null,L=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,Z=C.uuid,K=c[N];K===void 0&&(K={},c[N]=K);let j=K[Z];j===void 0&&(j=M.clone(),K[Z]=j,C.addEventListener("dispose",w)),M=j}if(M.visible=C.visible,M.wireframe=C.wireframe,_===In?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=R}return M}function y(S,C,R,_,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===In)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let Z=e.update(S),K=S.material;if(Array.isArray(K)){let j=Z.groups;for(let U=0,W=j.length;U<W;U++){let P=j[U],z=K[P.materialIndex];if(z&&z.visible){let q=A(S,z,_,M);S.onBeforeShadow(s,S,C,R,Z,q,P),s.renderBufferDirect(R,null,Z,q,S,P),S.onAfterShadow(s,S,C,R,Z,q,P)}}}else if(K.visible){let j=A(S,K,_,M);S.onBeforeShadow(s,S,C,R,Z,j,null),s.renderBufferDirect(R,null,Z,j,S,null),S.onAfterShadow(s,S,C,R,Z,j,null)}}let N=S.children;for(let Z=0,K=N.length;Z<K;Z++)y(N[Z],C,R,_,M)}function w(S){S.target.removeEventListener("dispose",w);for(let R in c){let _=c[R],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var Y1={[$o]:Ko,[jo]:ta,[Qo]:na,[gi]:ea,[Ko]:$o,[ta]:jo,[na]:Qo,[ea]:gi};function Z1(s,e){function t(){let X=!1,ye=new it,Ae=null,Ue=new it(0,0,0,0);return{setMask:function(Me){Ae!==Me&&!X&&(s.colorMask(Me,Me,Me,Me),Ae=Me)},setLocked:function(Me){X=Me},setClear:function(Me,me,Fe,Xe,ut){ut===!0&&(Me*=Xe,me*=Xe,Fe*=Xe),ye.set(Me,me,Fe,Xe),Ue.equals(ye)===!1&&(s.clearColor(Me,me,Fe,Xe),Ue.copy(ye))},reset:function(){X=!1,Ae=null,Ue.set(-1,0,0,0)}}}function n(){let X=!1,ye=!1,Ae=null,Ue=null,Me=null;return{setReversed:function(me){if(ye!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ye=me;let Xe=Me;Me=null,this.setClear(Xe)}},getReversed:function(){return ye},setTest:function(me){me?$(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(me){Ae!==me&&!X&&(s.depthMask(me),Ae=me)},setFunc:function(me){if(ye&&(me=Y1[me]),Ue!==me){switch(me){case $o:s.depthFunc(s.NEVER);break;case Ko:s.depthFunc(s.ALWAYS);break;case jo:s.depthFunc(s.LESS);break;case gi:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case ea:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ue=me}},setLocked:function(me){X=me},setClear:function(me){Me!==me&&(ye&&(me=1-me),s.clearDepth(me),Me=me)},reset:function(){X=!1,Ae=null,Ue=null,Me=null,ye=!1}}}function i(){let X=!1,ye=null,Ae=null,Ue=null,Me=null,me=null,Fe=null,Xe=null,ut=null;return{setTest:function(st){X||(st?$(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(st){ye!==st&&!X&&(s.stencilMask(st),ye=st)},setFunc:function(st,Un,wn){(Ae!==st||Ue!==Un||Me!==wn)&&(s.stencilFunc(st,Un,wn),Ae=st,Ue=Un,Me=wn)},setOp:function(st,Un,wn){(me!==st||Fe!==Un||Xe!==wn)&&(s.stencilOp(st,Un,wn),me=st,Fe=Un,Xe=wn)},setLocked:function(st){X=st},setClear:function(st){ut!==st&&(s.clearStencil(st),ut=st)},reset:function(){X=!1,ye=null,Ae=null,Ue=null,Me=null,me=null,Fe=null,Xe=null,ut=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,m=[],x=null,v=!1,d=null,f=null,b=null,A=null,y=null,w=null,S=null,C=new g(0,0,0),R=0,_=!1,M=null,L=null,N=null,Z=null,K=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=W>=1):P.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=W>=2);let z=null,q={},J=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),te=new it().fromArray(J),O=new it().fromArray(V);function ce(X,ye,Ae,Ue){let Me=new Uint8Array(4),me=s.createTexture();s.bindTexture(X,me),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Ae;Fe++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ye+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return me}let G={};G[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(gi),F(!1),k(Gl),$(s.CULL_FACE),ke(Gn);function $(X){h[X]!==!0&&(s.enable(X),h[X]=!0)}function ue(X){h[X]!==!1&&(s.disable(X),h[X]=!1)}function xe(X,ye){return u[X]!==ye?(s.bindFramebuffer(X,ye),u[X]=ye,X===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ye),X===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function de(X,ye){let Ae=m,Ue=!1;if(X){Ae=p.get(ye),Ae===void 0&&(Ae=[],p.set(ye,Ae));let Me=X.textures;if(Ae.length!==Me.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Fe=Me.length;me<Fe;me++)Ae[me]=s.COLOR_ATTACHMENT0+me;Ae.length=Me.length,Ue=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Ue=!0);Ue&&s.drawBuffers(Ae)}function we(X){return x!==X?(s.useProgram(X),x=X,!0):!1}let oe={[ti]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};oe[Oh]=s.MIN,oe[Bh]=s.MAX;let D={[kh]:s.ZERO,[zh]:s.ONE,[Vh]:s.SRC_COLOR,[Mo]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Gh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[bo]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Zh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function ke(X,ye,Ae,Ue,Me,me,Fe,Xe,ut,st){if(X===Gn){v===!0&&(ue(s.BLEND),v=!1);return}if(v===!1&&($(s.BLEND),v=!0),X!==Uh){if(X!==d||st!==_){if((f!==ti||y!==ti)&&(s.blendEquation(s.FUNC_ADD),f=ti,y=ti),st)switch(X){case mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFunc(s.ONE,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,A=null,w=null,S=null,C.set(0,0,0),R=0,d=X,_=st}return}Me=Me||ye,me=me||Ae,Fe=Fe||Ue,(ye!==f||Me!==y)&&(s.blendEquationSeparate(oe[ye],oe[Me]),f=ye,y=Me),(Ae!==b||Ue!==A||me!==w||Fe!==S)&&(s.blendFuncSeparate(D[Ae],D[Ue],D[me],D[Fe]),b=Ae,A=Ue,w=me,S=Fe),(Xe.equals(C)===!1||ut!==R)&&(s.blendColor(Xe.r,Xe.g,Xe.b,ut),C.copy(Xe),R=ut),d=X,_=!1}function se(X,ye){X.side===Vt?ue(s.CULL_FACE):$(s.CULL_FACE);let Ae=X.side===zt;ye&&(Ae=!Ae),F(Ae),X.blending===mi&&X.transparent===!1?ke(Gn):ke(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ue=X.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),H(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function F(X){M!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),M=X)}function k(X){X!==Lh?($(s.CULL_FACE),X!==L&&(X===Gl?s.cullFace(s.BACK):X===Dh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),L=X}function ae(X){X!==N&&(U&&s.lineWidth(X),N=X)}function H(X,ye,Ae){X?($(s.POLYGON_OFFSET_FILL),(Z!==ye||K!==Ae)&&(s.polygonOffset(ye,Ae),Z=ye,K=Ae)):ue(s.POLYGON_OFFSET_FILL)}function ne(X){X?$(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function ge(X){X===void 0&&(X=s.TEXTURE0+j-1),z!==X&&(s.activeTexture(X),z=X)}function pe(X,ye,Ae){Ae===void 0&&(z===null?Ae=s.TEXTURE0+j-1:Ae=z);let Ue=q[Ae];Ue===void 0&&(Ue={type:void 0,texture:void 0},q[Ae]=Ue),(Ue.type!==X||Ue.texture!==ye)&&(z!==Ae&&(s.activeTexture(Ae),z=Ae),s.bindTexture(X,ye||G[X]),Ue.type=X,Ue.texture=ye)}function E(){let X=q[z];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(X){te.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),te.copy(X))}function Be(X){O.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),O.copy(X))}function De(X,ye){let Ae=c.get(ye);Ae===void 0&&(Ae=new WeakMap,c.set(ye,Ae));let Ue=Ae.get(X);Ue===void 0&&(Ue=s.getUniformBlockIndex(ye,X.name),Ae.set(X,Ue))}function Ee(X,ye){let Ue=c.get(ye).get(X);l.get(ye)!==Ue&&(s.uniformBlockBinding(ye,Ue,X.__bindingPointIndex),l.set(ye,Ue))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,q={},u={},p=new WeakMap,m=[],x=null,v=!1,d=null,f=null,b=null,A=null,y=null,w=null,S=null,C=new g(0,0,0),R=0,_=!1,M=null,L=null,N=null,Z=null,K=null,te.set(0,0,s.canvas.width,s.canvas.height),O.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:xe,drawBuffers:de,useProgram:we,setBlending:ke,setMaterial:se,setFlipSided:F,setCullFace:k,setLineWidth:ae,setPolygonOffset:H,setScissorTest:ne,activeTexture:ge,bindTexture:pe,unbindTexture:E,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:Te,texImage3D:_e,updateUBOMapping:De,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:Le,texSubImage2D:ie,texSubImage3D:fe,compressedTexSubImage2D:re,compressedTexSubImage3D:Ie,scissor:Se,viewport:Be,reset:We}}function J1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,T){return m?new OffscreenCanvas(E,T):js("canvas")}function v(E,T,Y){let ie=1,fe=pe(E);if((fe.width>Y||fe.height>Y)&&(ie=Y/Math.max(fe.width,fe.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(ie*fe.width),Ie=Math.floor(ie*fe.height);u===void 0&&(u=x(re,Ie));let ve=T?x(re,Ie):u;return ve.width=re,ve.height=Ie,ve.getContext("2d").drawImage(E,0,0,re,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+re+"x"+Ie+")."),ve}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),E;return E}function d(E){return E.generateMipmaps}function f(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(E,T,Y,ie,fe=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let re=T;if(T===s.RED&&(Y===s.FLOAT&&(re=s.R32F),Y===s.HALF_FLOAT&&(re=s.R16F),Y===s.UNSIGNED_BYTE&&(re=s.R8)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(re=s.R8UI),Y===s.UNSIGNED_SHORT&&(re=s.R16UI),Y===s.UNSIGNED_INT&&(re=s.R32UI),Y===s.BYTE&&(re=s.R8I),Y===s.SHORT&&(re=s.R16I),Y===s.INT&&(re=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(re=s.RG32F),Y===s.HALF_FLOAT&&(re=s.RG16F),Y===s.UNSIGNED_BYTE&&(re=s.RG8)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(re=s.RG8UI),Y===s.UNSIGNED_SHORT&&(re=s.RG16UI),Y===s.UNSIGNED_INT&&(re=s.RG32UI),Y===s.BYTE&&(re=s.RG8I),Y===s.SHORT&&(re=s.RG16I),Y===s.INT&&(re=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(re=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(re=s.RGB16UI),Y===s.UNSIGNED_INT&&(re=s.RGB32UI),Y===s.BYTE&&(re=s.RGB8I),Y===s.SHORT&&(re=s.RGB16I),Y===s.INT&&(re=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),Y===s.UNSIGNED_INT&&(re=s.RGBA32UI),Y===s.BYTE&&(re=s.RGBA8I),Y===s.SHORT&&(re=s.RGBA16I),Y===s.INT&&(re=s.RGBA32I)),T===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(re=s.R11F_G11F_B10F)),T===s.RGBA){let Ie=fe?$s:et.getTransfer(ie);Y===s.FLOAT&&(re=s.RGBA32F),Y===s.HALF_FLOAT&&(re=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(re=Ie===ot?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(E,T){let Y;return E?T===null||T===ri||T===Ts?Y=s.DEPTH24_STENCIL8:T===an?Y=s.DEPTH32F_STENCIL8:T===Ms&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ri||T===Ts?Y=s.DEPTH_COMPONENT24:T===an?Y=s.DEPTH_COMPONENT32F:T===Ms&&(Y=s.DEPTH_COMPONENT16),Y}function w(E,T){return d(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wt&&E.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function S(E){let T=E.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function C(E){let T=E.target;T.removeEventListener("dispose",C),M(T)}function R(E){let T=n.get(E);if(T.__webglInit===void 0)return;let Y=E.source,ie=p.get(Y);if(ie){let fe=ie[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&_(E),Object.keys(ie).length===0&&p.delete(Y)}n.remove(E)}function _(E){let T=n.get(E);s.deleteTexture(T.__webglTexture);let Y=E.source,ie=p.get(Y);delete ie[T.__cacheKey],o.memory.textures--}function M(E){let T=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let fe=0;fe<T.__webglFramebuffer[ie].length;fe++)s.deleteFramebuffer(T.__webglFramebuffer[ie][fe]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=E.textures;for(let ie=0,fe=Y.length;ie<fe;ie++){let re=n.get(Y[ie]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Y[ie])}n.remove(E)}let L=0;function N(){L=0}function Z(){let E=L;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),L+=1,E}function K(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function j(E,T){let Y=n.get(E);if(E.isVideoTexture&&ne(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let ie=E.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,E,T);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function U(E,T){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){G(Y,E,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function W(E,T){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){G(Y,E,T);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function P(E,T){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){$(Y,E,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}let z={[as]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[To]:s.MIRRORED_REPEAT},q={[Wt]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[oa]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},J={[fu]:s.NEVER,[_u]:s.ALWAYS,[du]:s.LESS,[tc]:s.LEQUAL,[pu]:s.EQUAL,[xu]:s.GEQUAL,[mu]:s.GREATER,[gu]:s.NOTEQUAL};function V(E,T){if(T.type===an&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===oa||T.magFilter===wr||T.magFilter===si||T.minFilter===gn||T.minFilter===oa||T.minFilter===wr||T.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,z[T.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,z[T.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,z[T.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,q[T.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wt||T.minFilter!==wr&&T.minFilter!==si||T.type===an&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(E,T){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",S));let ie=T.source,fe=p.get(ie);fe===void 0&&(fe={},p.set(ie,fe));let re=K(T);if(re!==E.__cacheKey){fe[re]===void 0&&(fe[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[re].usedTimes++;let Ie=fe[E.__cacheKey];Ie!==void 0&&(fe[E.__cacheKey].usedTimes--,Ie.usedTimes===0&&_(T)),E.__cacheKey=re,E.__webglTexture=fe[re].texture}return Y}function O(E,T,Y){return Math.floor(Math.floor(E/Y)/T)}function ce(E,T,Y,ie){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Y,ie,T.data);else{re.sort((_e,Se)=>_e.start-Se.start);let Ie=0;for(let _e=1;_e<re.length;_e++){let Se=re[Ie],Be=re[_e],De=Se.start+Se.count,Ee=O(Be.start,T.width,4),We=O(Se.start,T.width,4);Be.start<=De+1&&Ee===We&&O(Be.start+Be.count-1,T.width,4)===Ee?Se.count=Math.max(Se.count,Be.start+Be.count-Se.start):(++Ie,re[Ie]=Be)}re.length=Ie+1;let ve=s.getParameter(s.UNPACK_ROW_LENGTH),Le=s.getParameter(s.UNPACK_SKIP_PIXELS),Te=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let _e=0,Se=re.length;_e<Se;_e++){let Be=re[_e],De=Math.floor(Be.start/4),Ee=Math.ceil(Be.count/4),We=De%T.width,X=Math.floor(De/T.width),ye=Ee,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,We,X,ye,Ae,Y,ie,T.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function G(E,T,Y){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);let fe=te(E,T),re=T.source;t.bindTexture(ie,E.__webglTexture,s.TEXTURE0+Y);let Ie=n.get(re);if(re.version!==Ie.__version||fe===!0){t.activeTexture(s.TEXTURE0+Y);let ve=et.getPrimaries(et.workingColorSpace),Le=T.colorSpace===Xn?null:et.getPrimaries(T.colorSpace),Te=T.colorSpace===Xn||ve===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let _e=v(T.image,!1,i.maxTextureSize);_e=ge(T,_e);let Se=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),De=A(T.internalFormat,Se,Be,T.colorSpace,T.isVideoTexture);V(ie,T);let Ee,We=T.mipmaps,X=T.isVideoTexture!==!0,ye=Ie.__version===void 0||fe===!0,Ae=re.dataReady,Ue=w(T,_e);if(T.isDepthTexture)De=y(T.format===ws,T.type),ye&&(X?t.texStorage2D(s.TEXTURE_2D,1,De,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,De,_e.width,_e.height,0,Se,Be,null));else if(T.isDataTexture)if(We.length>0){X&&ye&&t.texStorage2D(s.TEXTURE_2D,Ue,De,We[0].width,We[0].height);for(let Me=0,me=We.length;Me<me;Me++)Ee=We[Me],X?Ae&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Se,Be,Ee.data):t.texImage2D(s.TEXTURE_2D,Me,De,Ee.width,Ee.height,0,Se,Be,Ee.data);T.generateMipmaps=!1}else X?(ye&&t.texStorage2D(s.TEXTURE_2D,Ue,De,_e.width,_e.height),Ae&&ce(T,_e,Se,Be)):t.texImage2D(s.TEXTURE_2D,0,De,_e.width,_e.height,0,Se,Be,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,De,We[0].width,We[0].height,_e.depth);for(let Me=0,me=We.length;Me<me;Me++)if(Ee=We[Me],T.format!==Qt)if(Se!==null)if(X){if(Ae)if(T.layerUpdates.size>0){let Fe=lc(Ee.width,Ee.height,T.format,T.type);for(let Xe of T.layerUpdates){let ut=Ee.data.subarray(Xe*Fe/Ee.data.BYTES_PER_ELEMENT,(Xe+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,Xe,Ee.width,Ee.height,1,Se,ut)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,_e.depth,Se,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,De,Ee.width,Ee.height,_e.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,_e.depth,Se,Be,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,De,Ee.width,Ee.height,_e.depth,0,Se,Be,Ee.data)}else{X&&ye&&t.texStorage2D(s.TEXTURE_2D,Ue,De,We[0].width,We[0].height);for(let Me=0,me=We.length;Me<me;Me++)Ee=We[Me],T.format!==Qt?Se!==null?X?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,De,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ae&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Se,Be,Ee.data):t.texImage2D(s.TEXTURE_2D,Me,De,Ee.width,Ee.height,0,Se,Be,Ee.data)}else if(T.isDataArrayTexture)if(X){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,De,_e.width,_e.height,_e.depth),Ae)if(T.layerUpdates.size>0){let Me=lc(_e.width,_e.height,T.format,T.type);for(let me of T.layerUpdates){let Fe=_e.data.subarray(me*Me/_e.data.BYTES_PER_ELEMENT,(me+1)*Me/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,_e.width,_e.height,1,Se,Be,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Se,Be,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,_e.width,_e.height,_e.depth,0,Se,Be,_e.data);else if(T.isData3DTexture)X?(ye&&t.texStorage3D(s.TEXTURE_3D,Ue,De,_e.width,_e.height,_e.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Se,Be,_e.data)):t.texImage3D(s.TEXTURE_3D,0,De,_e.width,_e.height,_e.depth,0,Se,Be,_e.data);else if(T.isFramebufferTexture){if(ye)if(X)t.texStorage2D(s.TEXTURE_2D,Ue,De,_e.width,_e.height);else{let Me=_e.width,me=_e.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,De,Me,me,0,Se,Be,null),Me>>=1,me>>=1}}else if(We.length>0){if(X&&ye){let Me=pe(We[0]);t.texStorage2D(s.TEXTURE_2D,Ue,De,Me.width,Me.height)}for(let Me=0,me=We.length;Me<me;Me++)Ee=We[Me],X?Ae&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Se,Be,Ee):t.texImage2D(s.TEXTURE_2D,Me,De,Se,Be,Ee);T.generateMipmaps=!1}else if(X){if(ye){let Me=pe(_e);t.texStorage2D(s.TEXTURE_2D,Ue,De,Me.width,Me.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Be,_e)}else t.texImage2D(s.TEXTURE_2D,0,De,Se,Be,_e);d(T)&&f(ie),Ie.__version=re.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function $(E,T,Y){if(T.image.length!==6)return;let ie=te(E,T),fe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+Y);let re=n.get(fe);if(fe.version!==re.__version||ie===!0){t.activeTexture(s.TEXTURE0+Y);let Ie=et.getPrimaries(et.workingColorSpace),ve=T.colorSpace===Xn?null:et.getPrimaries(T.colorSpace),Le=T.colorSpace===Xn||Ie===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let me=0;me<6;me++)!Te&&!_e?Se[me]=v(T.image[me],!0,i.maxCubemapSize):Se[me]=_e?T.image[me].image:T.image[me],Se[me]=ge(T,Se[me]);let Be=Se[0],De=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),We=A(T.internalFormat,De,Ee,T.colorSpace),X=T.isVideoTexture!==!0,ye=re.__version===void 0||ie===!0,Ae=fe.dataReady,Ue=w(T,Be);V(s.TEXTURE_CUBE_MAP,T);let Me;if(Te){X&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,We,Be.width,Be.height);for(let me=0;me<6;me++){Me=Se[me].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let Xe=Me[Fe];T.format!==Qt?De!==null?X?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,Xe.width,Xe.height,De,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,We,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,Xe.width,Xe.height,De,Ee,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,We,Xe.width,Xe.height,0,De,Ee,Xe.data)}}}else{if(Me=T.mipmaps,X&&ye){Me.length>0&&Ue++;let me=pe(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,We,me.width,me.height)}for(let me=0;me<6;me++)if(_e){X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Se[me].width,Se[me].height,De,Ee,Se[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,We,Se[me].width,Se[me].height,0,De,Ee,Se[me].data);for(let Fe=0;Fe<Me.length;Fe++){let ut=Me[Fe].image[me].image;X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,ut.width,ut.height,De,Ee,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,We,ut.width,ut.height,0,De,Ee,ut.data)}}else{X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,De,Ee,Se[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,We,De,Ee,Se[me]);for(let Fe=0;Fe<Me.length;Fe++){let Xe=Me[Fe];X?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,De,Ee,Xe.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,We,De,Ee,Xe.image[me])}}}d(T)&&f(s.TEXTURE_CUBE_MAP),re.__version=fe.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ue(E,T,Y,ie,fe,re){let Ie=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),Le=A(Y.internalFormat,Ie,ve,Y.colorSpace),Te=n.get(T),_e=n.get(Y);if(_e.__renderTarget=T,!Te.__hasExternalTextures){let Se=Math.max(1,T.width>>re),Be=Math.max(1,T.height>>re);fe===s.TEXTURE_3D||fe===s.TEXTURE_2D_ARRAY?t.texImage3D(fe,re,Le,Se,Be,T.depth,0,Ie,ve,null):t.texImage2D(fe,re,Le,Se,Be,0,Ie,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),H(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,fe,_e.__webglTexture,0,ae(T)):(fe===s.TEXTURE_2D||fe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,fe,_e.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(E,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,E),T.depthBuffer){let ie=T.depthTexture,fe=ie&&ie.isDepthTexture?ie.type:null,re=y(T.stencilBuffer,fe),Ie=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=ae(T);H(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,re,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,re,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,E)}else{let ie=T.textures;for(let fe=0;fe<ie.length;fe++){let re=ie[fe],Ie=r.convert(re.format,re.colorSpace),ve=r.convert(re.type),Le=A(re.internalFormat,Ie,ve,re.colorSpace),Te=ae(T);Y&&H(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Le,T.width,T.height):H(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,Le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Le,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(E,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let fe=ie.__webglTexture,re=ae(T);if(T.depthTexture.format===ls)H(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0);else if(T.depthTexture.format===ws)H(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function we(E){let T=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",fe)};ie.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=ie}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ie=E.texture.mipmaps;ie&&ie.length>0?de(T.__webglFramebuffer[0],E):de(T.__webglFramebuffer,E)}else if(Y){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),xe(T.__webglDepthbuffer[ie],E,!1);else{let fe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,re)}}else{let ie=E.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),xe(T.__webglDepthbuffer,E,!1);else{let fe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(E,T,Y){let ie=n.get(E);T!==void 0&&ue(ie.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&we(E)}function D(E){let T=E.texture,Y=n.get(E),ie=n.get(T);E.addEventListener("dispose",C);let fe=E.textures,re=E.isWebGLCubeRenderTarget===!0,Ie=fe.length>1;if(Ie||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,o.memory.textures++),re){Y.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[ve]=[];for(let Le=0;Le<T.mipmaps.length;Le++)Y.__webglFramebuffer[ve][Le]=s.createFramebuffer()}else Y.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)Y.__webglFramebuffer[ve]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let ve=0,Le=fe.length;ve<Le;ve++){let Te=n.get(fe[ve]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&H(E)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ve=0;ve<fe.length;ve++){let Le=fe[ve];Y.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ve]);let Te=r.convert(Le.format,Le.colorSpace),_e=r.convert(Le.type),Se=A(Le.internalFormat,Te,_e,Le.colorSpace,E.isXRRenderTarget===!0),Be=ae(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Se,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(Y.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),V(s.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)ue(Y.__webglFramebuffer[ve][Le],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le);else ue(Y.__webglFramebuffer[ve],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);d(T)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ve=0,Le=fe.length;ve<Le;ve++){let Te=fe[ve],_e=n.get(Te),Se=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Se=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,_e.__webglTexture),V(Se,Te),ue(Y.__webglFramebuffer,E,Te,s.COLOR_ATTACHMENT0+ve,Se,0),d(Te)&&f(Se)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ve=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,ie.__webglTexture),V(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)ue(Y.__webglFramebuffer[Le],E,T,s.COLOR_ATTACHMENT0,ve,Le);else ue(Y.__webglFramebuffer,E,T,s.COLOR_ATTACHMENT0,ve,0);d(T)&&f(ve),t.unbindTexture()}E.depthBuffer&&we(E)}function ke(E){let T=E.textures;for(let Y=0,ie=T.length;Y<ie;Y++){let fe=T[Y];if(d(fe)){let re=b(E),Ie=n.get(fe).__webglTexture;t.bindTexture(re,Ie),f(re),t.unbindTexture()}}}let se=[],F=[];function k(E){if(E.samples>0){if(H(E)===!1){let T=E.textures,Y=E.width,ie=E.height,fe=s.COLOR_BUFFER_BIT,re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(E),ve=T.length>1;if(ve)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Le=E.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(fe|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(fe|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let _e=n.get(T[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,fe,s.NEAREST),l===!0&&(se.length=0,F.length=0,se.push(s.COLOR_ATTACHMENT0+Te),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push(re),F.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let _e=n.get(T[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ae(E){return Math.min(i.maxSamples,E.samples)}function H(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ne(E){let T=o.render.frame;h.get(E)!==T&&(h.set(E,T),E.update())}function ge(E,T){let Y=E.colorSpace,ie=E.format,fe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==xi&&Y!==Xn&&(et.getTransfer(Y)===ot?(ie!==Qt||fe!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=P,this.rebindTextures=oe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=H}function $1(s,e){function t(n,i=Xn){let r,o=et.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===la)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return s.BYTE;if(n===Jl)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===aa)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===bs)return s.HALF_FLOAT;if(n===jl)return s.ALPHA;if(n===Ql)return s.RGB;if(n===Qt)return s.RGBA;if(n===ls)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===ha)return s.RED;if(n===ua)return s.RED_INTEGER;if(n===ec)return s.RG;if(n===fa)return s.RG_INTEGER;if(n===da)return s.RGBA_INTEGER;if(n===Sr||n===Er||n===Ar||n===Cr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===va||n===ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===va)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===ba||n===Ta||n===wa||n===Sa||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Fa||n===Oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===ka||n===za||n===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:K1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Hn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,x=null,v=typeof XRWebGLBinding<"u",d=new Mc,f={},b=t.getContextAttributes(),A=null,y=null,w=[],S=[],C=new Ge,R=null,_=new Bt;_.viewport=new it;let M=new Bt;M.viewport=new it;let L=[_,M],N=new Zo,Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=w[G];return $===void 0&&($=new fs,w[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=w[G];return $===void 0&&($=new fs,w[G]=$),$.getGripSpace()},this.getHand=function(G){let $=w[G];return $===void 0&&($=new fs,w[G]=$),$.getHandSpace()};function j(G){let $=S.indexOf(G.inputSource);if($===-1)return;let ue=w[$];ue!==void 0&&(ue.update(G.inputSource,G.frame,c||o),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",W);for(let G=0;G<w.length;G++){let $=S[G];$!==null&&(S[G]=null,w[G].disconnect($))}Z=null,K=null,d.reset();for(let G in f)delete f[G];e.setRenderTarget(A),m=null,p=null,u=null,i=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",U),i.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,xe=null,de=null;b.depth&&(de=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?ws:ls,xe=b.stencil?Ts:ri);let we={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(we),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Rn(p.textureWidth,p.textureHeight,{format:Qt,type:yn,depthTexture:new dr(p.textureWidth,p.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Rn(m.framebufferWidth,m.framebufferHeight,{format:Qt,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(G){for(let $=0;$<G.removed.length;$++){let ue=G.removed[$],xe=S.indexOf(ue);xe>=0&&(S[xe]=null,w[xe].disconnect(ue))}for(let $=0;$<G.added.length;$++){let ue=G.added[$],xe=S.indexOf(ue);if(xe===-1){for(let we=0;we<w.length;we++)if(we>=S.length){S.push(ue),xe=we;break}else if(S[we]===null){S[we]=ue,xe=we;break}if(xe===-1)break}let de=w[xe];de&&de.connect(ue)}}let P=new B,z=new B;function q(G,$,ue){P.setFromMatrixPosition($.matrixWorld),z.setFromMatrixPosition(ue.matrixWorld);let xe=P.distanceTo(z),de=$.projectionMatrix.elements,we=ue.projectionMatrix.elements,oe=de[14]/(de[10]-1),D=de[14]/(de[10]+1),ke=(de[9]+1)/de[5],se=(de[9]-1)/de[5],F=(de[8]-1)/de[0],k=(we[8]+1)/we[0],ae=oe*F,H=oe*k,ne=xe/(-F+k),ge=ne*-F;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ge),G.translateZ(ne),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),de[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let pe=oe+ne,E=D+ne,T=ae-ge,Y=H+(xe-ge),ie=ke*D/E*pe,fe=se*D/E*pe;G.projectionMatrix.makePerspective(T,Y,ie,fe,pe,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function J(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let $=G.near,ue=G.far;d.texture!==null&&(d.depthNear>0&&($=d.depthNear),d.depthFar>0&&(ue=d.depthFar)),N.near=M.near=_.near=$,N.far=M.far=_.far=ue,(Z!==N.near||K!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),Z=N.near,K=N.far),N.layers.mask=G.layers.mask|6,_.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let xe=G.parent,de=N.cameras;J(N,xe);for(let we=0;we<de.length;we++)J(de[we],xe);de.length===2?q(N,_,M):N.projectionMatrix.copy(_.projectionMatrix),V(G,N,xe)};function V(G,$,ue){ue===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=cs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(G){return f[G]};let te=null;function O(G,$){if(h=$.getViewerPose(c||o),x=$,h!==null){let ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let xe=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let D=0;D<ue.length;D++){let ke=ue[D],se=null;if(m!==null)se=m.getViewport(ke);else{let k=u.getViewSubImage(p,ke);se=k.viewport,D===0&&(e.setRenderTargetTextures(y,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(y))}let F=L[D];F===void 0&&(F=new Bt,F.layers.enable(D),F.viewport=new it,L[D]=F),F.matrix.fromArray(ke.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(ke.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(se.x,se.y,se.width,se.height),D===0&&(N.matrix.copy(F.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(F)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let D=u.getDepthInformation(ue[0]);D&&D.isValid&&D.texture&&d.init(D,i.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ue.length;D++){let ke=ue[D].camera;if(ke){let se=f[ke];se||(se=new pr,f[ke]=se);let F=u.getCameraImage(ke);se.sourceTexture=F}}}}for(let ue=0;ue<w.length;ue++){let xe=S[ue],de=w[ue];xe!==null&&de!==void 0&&de.update(xe,$,c||o)}te&&te(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let ce=new Zu;ce.setAnimationLoop(O),this.setAnimationLoop=function(G){te=G},this.dispose=function(){}}},Li=new qt,Q1=new $e;function eg(s,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,rc(s)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function i(d,f,b,A,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),u(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,y)):f.isMeshMatcapMaterial?(r(d,f),x(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),v(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,b,A):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===zt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===zt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let b=e.get(f),A=b.envMap,y=b.envMapRotation;A&&(d.envMap.value=A,Li.copy(y),Li.x*=-1,Li.y*=-1,Li.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),d.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(Li)),d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,b,A){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*b,d.scale.value=A*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,b){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let b=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tg(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){let y=A.program;n.uniformBlockBinding(b,y)}function c(b,A){let y=i[b.id];y===void 0&&(x(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",d));let w=A.program;n.updateUBOMapping(b,w);let S=e.render.frame;r[b.id]!==S&&(p(b),r[b.id]=S)}function h(b){let A=u();b.__bindingPointIndex=A;let y=s.createBuffer(),w=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let A=i[b.id],y=b.uniforms,w=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let S=0,C=y.length;S<C;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,M=R.length;_<M;_++){let L=R[_];if(m(L,S,_,w)===!0){let N=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],K=0;for(let j=0;j<Z.length;j++){let U=Z[j],W=v(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,N+K,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,K),K+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(b,A,y,w){let S=b.value,C=A+"_"+y;if(w[C]===void 0)return typeof S=="number"||typeof S=="boolean"?w[C]=S:w[C]=S.clone(),!0;{let R=w[C];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[C]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(b){let A=b.uniforms,y=0,w=16;for(let C=0,R=A.length;C<R;C++){let _=Array.isArray(A[C])?A[C]:[A[C]];for(let M=0,L=_.length;M<L;M++){let N=_[M],Z=Array.isArray(N.value)?N.value:[N.value];for(let K=0,j=Z.length;K<j;K++){let U=Z[K],W=v(U),P=y%w,z=P%W.boundary,q=P+z;y+=z,q!==0&&w-q<W.storage&&(y+=w-q),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=W.storage}}}let S=y%w;return S>0&&(y+=w-S),b.__size=y,b.__cache={},this}function v(b){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),A}function d(b){let A=b.target;A.removeEventListener("dispose",d);let y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function f(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var Ya=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),v=new Int32Array(4),d=null,f=null,b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=It;let S=0,C=0,R=null,_=-1,M=null,L=new it,N=new it,Z=null,K=new g(0),j=0,U=t.width,W=t.height,P=1,z=null,q=null,J=new it(0,0,U,W),V=new it(0,0,U,W),te=!1,O=new ps,ce=!1,G=!1,$=new $e,ue=new B,xe=new it,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function oe(){return R===null?P:1}let D=n;function ke(I,Q){return t.getContext(I,Q)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),D===null){let Q="webgl2";if(D=ke(Q,I),D===null)throw ke(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,F,k,ae,H,ne,ge,pe,E,T,Y,ie,fe,re,Ie,ve,Le,Te,_e,Se,Be,De,Ee,We;function X(){se=new vm(D),se.init(),De=new $1(D,se),F=new fm(D,se,e,De),k=new Z1(D,se),F.reversedDepthBuffer&&p&&k.buffers.depth.setReversed(!0),ae=new bm(D),H=new N1,ne=new J1(D,se,k,H,F,De,ae),ge=new pm(y),pe=new _m(y),E=new Cd(D),Ee=new hm(D,E),T=new ym(D,E,ae,Ee),Y=new wm(D,T,E,ae),_e=new Tm(D,F,ne),ve=new dm(H),ie=new U1(y,ge,pe,se,F,Ee,ve),fe=new eg(y,H),re=new O1,Ie=new G1(se),Te=new cm(y,ge,pe,k,Y,m,l),Le=new q1(y,Y,F),We=new tg(D,ae,F,k),Se=new um(D,se,ae),Be=new Mm(D,se,ae),ae.programs=ie.programs,y.capabilities=F,y.extensions=se,y.properties=H,y.renderLists=re,y.shadowMap=Le,y.state=k,y.info=ae}X();let ye=new bc(y,D);this.xr=ye,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(I){I!==void 0&&(P=I,this.setSize(U,W,!1))},this.getSize=function(I){return I.set(U,W)},this.setSize=function(I,Q,le=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,W=Q,t.width=Math.floor(I*P),t.height=Math.floor(Q*P),le===!0&&(t.style.width=I+"px",t.style.height=Q+"px"),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(U*P,W*P).floor()},this.setDrawingBufferSize=function(I,Q,le){U=I,W=Q,P=le,t.width=Math.floor(I*le),t.height=Math.floor(Q*le),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,Q,le,he){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,Q,le,he),k.viewport(L.copy(J).multiplyScalar(P).round())},this.getScissor=function(I){return I.copy(V)},this.setScissor=function(I,Q,le,he){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,Q,le,he),k.scissor(N.copy(V).multiplyScalar(P).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){k.setScissorTest(te=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,le=!0){let he=0;if(I){let ee=!1;if(R!==null){let be=R.texture.format;ee=be===da||be===fa||be===ua}if(ee){let be=R.texture.type,Re=be===yn||be===ri||be===Ms||be===Ts||be===la||be===ca,Ne=Te.getClearColor(),Pe=Te.getClearAlpha(),Ve=Ne.r,He=Ne.g,Oe=Ne.b;Re?(x[0]=Ve,x[1]=He,x[2]=Oe,x[3]=Pe,D.clearBufferuiv(D.COLOR,0,x)):(v[0]=Ve,v[1]=He,v[2]=Oe,v[3]=Pe,D.clearBufferiv(D.COLOR,0,v))}else he|=D.COLOR_BUFFER_BIT}Q&&(he|=D.DEPTH_BUFFER_BIT),le&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Te.dispose(),re.dispose(),Ie.dispose(),H.dispose(),ge.dispose(),pe.dispose(),Y.dispose(),Ee.dispose(),We.dispose(),ie.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",wn),ye.removeEventListener("sessionend",Bc),li.stop()};function Ae(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=ae.autoReset,Q=Le.enabled,le=Le.autoUpdate,he=Le.needsUpdate,ee=Le.type;X(),ae.autoReset=I,Le.enabled=Q,Le.autoUpdate=le,Le.needsUpdate=he,Le.type=ee}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){let Q=I.target;Q.removeEventListener("dispose",me),Fe(Q)}function Fe(I){Xe(I),H.remove(I)}function Xe(I){let Q=H.get(I).programs;Q!==void 0&&(Q.forEach(function(le){ie.releaseProgram(le)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,le,he,ee,be){Q===null&&(Q=de);let Re=ee.isMesh&&ee.matrixWorld.determinant()<0,Ne=Sf(I,Q,le,he,ee);k.setMaterial(he,Re);let Pe=le.index,Ve=1;if(he.wireframe===!0){if(Pe=T.getWireframeAttribute(le),Pe===void 0)return;Ve=2}let He=le.drawRange,Oe=le.attributes.position,je=He.start*Ve,lt=(He.start+He.count)*Ve;be!==null&&(je=Math.max(je,be.start*Ve),lt=Math.min(lt,(be.start+be.count)*Ve)),Pe!==null?(je=Math.max(je,0),lt=Math.min(lt,Pe.count)):Oe!=null&&(je=Math.max(je,0),lt=Math.min(lt,Oe.count));let _t=lt-je;if(_t<0||_t===1/0)return;Ee.setup(ee,he,Ne,le,Pe);let dt,ct=Se;if(Pe!==null&&(dt=E.get(Pe),ct=Be,ct.setIndex(dt)),ee.isMesh)he.wireframe===!0?(k.setLineWidth(he.wireframeLinewidth*oe()),ct.setMode(D.LINES)):ct.setMode(D.TRIANGLES);else if(ee.isLine){let ze=he.linewidth;ze===void 0&&(ze=1),k.setLineWidth(ze*oe()),ee.isLineSegments?ct.setMode(D.LINES):ee.isLineLoop?ct.setMode(D.LINE_LOOP):ct.setMode(D.LINE_STRIP)}else ee.isPoints?ct.setMode(D.POINTS):ee.isSprite&&ct.setMode(D.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ze=ee._multiDrawStarts,gt=ee._multiDrawCounts,nt=ee._multiDrawCount,Zt=Pe?E.get(Pe).bytesPerElement:1,Vi=H.get(he).currentProgram.getUniforms();for(let Jt=0;Jt<nt;Jt++)Vi.setValue(D,"_gl_DrawID",Jt),ct.render(ze[Jt]/Zt,gt[Jt])}else if(ee.isInstancedMesh)ct.renderInstances(je,_t,ee.count);else if(le.isInstancedBufferGeometry){let ze=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,gt=Math.min(le.instanceCount,ze);ct.renderInstances(je,_t,gt)}else ct.render(je,_t)};function ut(I,Q,le){I.transparent===!0&&I.side===Vt&&I.forceSinglePass===!1?(I.side=zt,I.needsUpdate=!0,Vr(I,Q,le),I.side=Vn,I.needsUpdate=!0,Vr(I,Q,le),I.side=Vt):Vr(I,Q,le)}this.compile=function(I,Q,le=null){le===null&&(le=I),f=Ie.get(le),f.init(Q),A.push(f),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(f.pushLight(ee),ee.castShadow&&f.pushShadow(ee))}),I!==le&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(f.pushLight(ee),ee.castShadow&&f.pushShadow(ee))}),f.setupLights();let he=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let be=ee.material;if(be)if(Array.isArray(be))for(let Re=0;Re<be.length;Re++){let Ne=be[Re];ut(Ne,le,ee),he.add(Ne)}else ut(be,le,ee),he.add(be)}),f=A.pop(),he},this.compileAsync=function(I,Q,le=null){let he=this.compile(I,Q,le);return new Promise(ee=>{function be(){if(he.forEach(function(Re){H.get(Re).currentProgram.isReady()&&he.delete(Re)}),he.size===0){ee(I);return}setTimeout(be,10)}se.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let st=null;function Un(I){st&&st(I)}function wn(){li.stop()}function Bc(){li.start()}let li=new Zu;li.setAnimationLoop(Un),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(I){st=I,ye.setAnimationLoop(I),I===null?li.stop():li.start()},ye.addEventListener("sessionstart",wn),ye.addEventListener("sessionend",Bc),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Q),Q=ye.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Q,R),f=Ie.get(I,A.length),f.init(Q),A.push(f),$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O.setFromProjectionMatrix($,mn,Q.reversedDepth),G=this.localClippingEnabled,ce=ve.init(this.clippingPlanes,G),d=re.get(I,b.length),d.init(),b.push(d),ye.enabled===!0&&ye.isPresenting===!0){let be=y.xr.getDepthSensingMesh();be!==null&&il(be,Q,-1/0,y.sortObjects)}il(I,Q,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(z,q),we=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,we&&Te.addToRenderList(d,I),this.info.render.frame++,ce===!0&&ve.beginShadows();let le=f.state.shadowsArray;Le.render(le,I,Q),ce===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=d.opaque,ee=d.transmissive;if(f.setupLights(),Q.isArrayCamera){let be=Q.cameras;if(ee.length>0)for(let Re=0,Ne=be.length;Re<Ne;Re++){let Pe=be[Re];zc(he,ee,I,Pe)}we&&Te.render(I);for(let Re=0,Ne=be.length;Re<Ne;Re++){let Pe=be[Re];kc(d,I,Pe,Pe.viewport)}}else ee.length>0&&zc(he,ee,I,Q),we&&Te.render(I),kc(d,I,Q);R!==null&&C===0&&(ne.updateMultisampleRenderTarget(R),ne.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,Q),Ee.resetDefaultState(),_=-1,M=null,A.pop(),A.length>0?(f=A[A.length-1],ce===!0&&ve.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?d=b[b.length-1]:d=null};function il(I,Q,le,he){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)le=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||O.intersectsSprite(I)){he&&xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);let Re=Y.update(I),Ne=I.material;Ne.visible&&d.push(I,Re,Ne,le,xe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||O.intersectsObject(I))){let Re=Y.update(I),Ne=I.material;if(he&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),xe.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),xe.copy(Re.boundingSphere.center)),xe.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Ne)){let Pe=Re.groups;for(let Ve=0,He=Pe.length;Ve<He;Ve++){let Oe=Pe[Ve],je=Ne[Oe.materialIndex];je&&je.visible&&d.push(I,Re,je,le,xe.z,Oe)}}else Ne.visible&&d.push(I,Re,Ne,le,xe.z,null)}}let be=I.children;for(let Re=0,Ne=be.length;Re<Ne;Re++)il(be[Re],Q,le,he)}function kc(I,Q,le,he){let ee=I.opaque,be=I.transmissive,Re=I.transparent;f.setupLightsView(le),ce===!0&&ve.setGlobalState(y.clippingPlanes,le),he&&k.viewport(L.copy(he)),ee.length>0&&zr(ee,Q,le),be.length>0&&zr(be,Q,le),Re.length>0&&zr(Re,Q,le),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function zc(I,Q,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[he.id]===void 0&&(f.state.transmissionRenderTarget[he.id]=new Rn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?bs:yn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let be=f.state.transmissionRenderTarget[he.id],Re=he.viewport||L;be.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(be),y.getClearColor(K),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),we&&Te.render(le);let He=y.toneMapping;y.toneMapping=Wn;let Oe=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),f.setupLightsView(he),ce===!0&&ve.setGlobalState(y.clippingPlanes,he),zr(I,le,he),ne.updateMultisampleRenderTarget(be),ne.updateRenderTargetMipmap(be),se.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let lt=0,_t=Q.length;lt<_t;lt++){let dt=Q[lt],ct=dt.object,ze=dt.geometry,gt=dt.material,nt=dt.group;if(gt.side===Vt&&ct.layers.test(he.layers)){let Zt=gt.side;gt.side=zt,gt.needsUpdate=!0,Vc(ct,le,he,ze,gt,nt),gt.side=Zt,gt.needsUpdate=!0,je=!0}}je===!0&&(ne.updateMultisampleRenderTarget(be),ne.updateRenderTargetMipmap(be))}y.setRenderTarget(Ne,Pe,Ve),y.setClearColor(K,j),Oe!==void 0&&(he.viewport=Oe),y.toneMapping=He}function zr(I,Q,le){let he=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,be=I.length;ee<be;ee++){let Re=I[ee],Ne=Re.object,Pe=Re.geometry,Ve=Re.group,He=Re.material;He.allowOverride===!0&&he!==null&&(He=he),Ne.layers.test(le.layers)&&Vc(Ne,Q,le,Pe,He,Ve)}}function Vc(I,Q,le,he,ee,be){I.onBeforeRender(y,Q,le,he,ee,be),I.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(y,Q,le,he,I,be),ee.transparent===!0&&ee.side===Vt&&ee.forceSinglePass===!1?(ee.side=zt,ee.needsUpdate=!0,y.renderBufferDirect(le,Q,he,ee,I,be),ee.side=Vn,ee.needsUpdate=!0,y.renderBufferDirect(le,Q,he,ee,I,be),ee.side=Vt):y.renderBufferDirect(le,Q,he,ee,I,be),I.onAfterRender(y,Q,le,he,ee,be)}function Vr(I,Q,le){Q.isScene!==!0&&(Q=de);let he=H.get(I),ee=f.state.lights,be=f.state.shadowsArray,Re=ee.state.version,Ne=ie.getParameters(I,ee.state,be,Q,le),Pe=ie.getProgramCacheKey(Ne),Ve=he.programs;he.environment=I.isMeshStandardMaterial?Q.environment:null,he.fog=Q.fog,he.envMap=(I.isMeshStandardMaterial?pe:ge).get(I.envMap||he.environment),he.envMapRotation=he.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",me),Ve=new Map,he.programs=Ve);let He=Ve.get(Pe);if(He!==void 0){if(he.currentProgram===He&&he.lightsStateVersion===Re)return Gc(I,Ne),He}else Ne.uniforms=ie.getUniforms(I),I.onBeforeCompile(Ne,y),He=ie.acquireProgram(Ne,Pe),Ve.set(Pe,He),he.uniforms=Ne.uniforms;let Oe=he.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=ve.uniform),Gc(I,Ne),he.needsLights=Af(I),he.lightsStateVersion=Re,he.needsLights&&(Oe.ambientLightColor.value=ee.state.ambient,Oe.lightProbe.value=ee.state.probe,Oe.directionalLights.value=ee.state.directional,Oe.directionalLightShadows.value=ee.state.directionalShadow,Oe.spotLights.value=ee.state.spot,Oe.spotLightShadows.value=ee.state.spotShadow,Oe.rectAreaLights.value=ee.state.rectArea,Oe.ltc_1.value=ee.state.rectAreaLTC1,Oe.ltc_2.value=ee.state.rectAreaLTC2,Oe.pointLights.value=ee.state.point,Oe.pointLightShadows.value=ee.state.pointShadow,Oe.hemisphereLights.value=ee.state.hemi,Oe.directionalShadowMap.value=ee.state.directionalShadowMap,Oe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Oe.spotShadowMap.value=ee.state.spotShadowMap,Oe.spotLightMatrix.value=ee.state.spotLightMatrix,Oe.spotLightMap.value=ee.state.spotLightMap,Oe.pointShadowMap.value=ee.state.pointShadowMap,Oe.pointShadowMatrix.value=ee.state.pointShadowMatrix),he.currentProgram=He,he.uniformsList=null,He}function Hc(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=As.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Gc(I,Q){let le=H.get(I);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function Sf(I,Q,le,he,ee){Q.isScene!==!0&&(Q=de),ne.resetTextureUnits();let be=Q.fog,Re=he.isMeshStandardMaterial?Q.environment:null,Ne=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xi,Pe=(he.isMeshStandardMaterial?pe:ge).get(he.envMap||Re),Ve=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,He=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Oe=!!le.morphAttributes.position,je=!!le.morphAttributes.normal,lt=!!le.morphAttributes.color,_t=Wn;he.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_t=y.toneMapping);let dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,ct=dt!==void 0?dt.length:0,ze=H.get(he),gt=f.state.lights;if(ce===!0&&(G===!0||I!==M)){let Ft=I===M&&he.id===_;ve.setState(he,I,Ft)}let nt=!1;he.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==gt.state.version||ze.outputColorSpace!==Ne||ee.isBatchedMesh&&ze.batching===!1||!ee.isBatchedMesh&&ze.batching===!0||ee.isBatchedMesh&&ze.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&ze.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&ze.instancing===!1||!ee.isInstancedMesh&&ze.instancing===!0||ee.isSkinnedMesh&&ze.skinning===!1||!ee.isSkinnedMesh&&ze.skinning===!0||ee.isInstancedMesh&&ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ze.instancingMorph===!1&&ee.morphTexture!==null||ze.envMap!==Pe||he.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ve.numPlanes||ze.numIntersection!==ve.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==He||ze.morphTargets!==Oe||ze.morphNormals!==je||ze.morphColors!==lt||ze.toneMapping!==_t||ze.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,ze.__version=he.version);let Zt=ze.currentProgram;nt===!0&&(Zt=Vr(he,Q,ee));let Vi=!1,Jt=!1,Fs=!1,xt=Zt.getUniforms(),tn=ze.uniforms;if(k.useProgram(Zt.program)&&(Vi=!0,Jt=!0,Fs=!0),he.id!==_&&(_=he.id,Jt=!0),Vi||M!==I){k.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xt.setValue(D,"projectionMatrix",I.projectionMatrix),xt.setValue(D,"viewMatrix",I.matrixWorldInverse);let Gt=xt.map.cameraPosition;Gt!==void 0&&Gt.setValue(D,ue.setFromMatrixPosition(I.matrixWorld)),F.logarithmicDepthBuffer&&xt.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xt.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Jt=!0,Fs=!0)}if(ee.isSkinnedMesh){xt.setOptional(D,ee,"bindMatrix"),xt.setOptional(D,ee,"bindMatrixInverse");let Ft=ee.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(D,"boneTexture",Ft.boneTexture,ne))}ee.isBatchedMesh&&(xt.setOptional(D,ee,"batchingTexture"),xt.setValue(D,"batchingTexture",ee._matricesTexture,ne),xt.setOptional(D,ee,"batchingIdTexture"),xt.setValue(D,"batchingIdTexture",ee._indirectTexture,ne),xt.setOptional(D,ee,"batchingColorTexture"),ee._colorsTexture!==null&&xt.setValue(D,"batchingColorTexture",ee._colorsTexture,ne));let nn=le.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&_e.update(ee,le,Zt),(Jt||ze.receiveShadow!==ee.receiveShadow)&&(ze.receiveShadow=ee.receiveShadow,xt.setValue(D,"receiveShadow",ee.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(tn.envMap.value=Pe,tn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&Q.environment!==null&&(tn.envMapIntensity.value=Q.environmentIntensity),Jt&&(xt.setValue(D,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&Ef(tn,Fs),be&&he.fog===!0&&fe.refreshFogUniforms(tn,be),fe.refreshMaterialUniforms(tn,he,P,W,f.state.transmissionRenderTarget[I.id]),As.upload(D,Hc(ze),tn,ne)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(As.upload(D,Hc(ze),tn,ne),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xt.setValue(D,"center",ee.center),xt.setValue(D,"modelViewMatrix",ee.modelViewMatrix),xt.setValue(D,"normalMatrix",ee.normalMatrix),xt.setValue(D,"modelMatrix",ee.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Ft=he.uniformsGroups;for(let Gt=0,sl=Ft.length;Gt<sl;Gt++){let ci=Ft[Gt];We.update(ci,Zt),We.bind(ci,Zt)}}return Zt}function Ef(I,Q){I.ambientLightColor.needsUpdate=Q,I.lightProbe.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function Af(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,Q,le){let he=H.get(I);he.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),H.get(I.texture).__webglTexture=Q,H.get(I.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let le=H.get(I);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0};let Cf=D.createFramebuffer();this.setRenderTarget=function(I,Q=0,le=0){R=I,S=Q,C=le;let he=!0,ee=null,be=!1,Re=!1;if(I){let Pe=H.get(I);if(Pe.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(D.FRAMEBUFFER,null),he=!1;else if(Pe.__webglFramebuffer===void 0)ne.setupRenderTarget(I);else if(Pe.__hasExternalTextures)ne.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Oe=I.depthTexture;if(Pe.__boundDepthTexture!==Oe){if(Oe!==null&&H.has(Oe)&&(I.width!==Oe.image.width||I.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Re=!0);let He=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(He[Q])?ee=He[Q][le]:ee=He[Q],be=!0):I.samples>0&&ne.useMultisampledRTT(I)===!1?ee=H.get(I).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[le]:ee=He,L.copy(I.viewport),N.copy(I.scissor),Z=I.scissorTest}else L.copy(J).multiplyScalar(P).floor(),N.copy(V).multiplyScalar(P).floor(),Z=te;if(le!==0&&(ee=Cf),k.bindFramebuffer(D.FRAMEBUFFER,ee)&&he&&k.drawBuffers(I,ee),k.viewport(L),k.scissor(N),k.setScissorTest(Z),be){let Pe=H.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe.__webglTexture,le)}else if(Re){let Pe=Q;for(let Ve=0;Ve<I.textures.length;Ve++){let He=H.get(I.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,He.__webglTexture,le,Pe)}}else if(I!==null&&le!==0){let Pe=H.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,le)}_=-1},this.readRenderTargetPixels=function(I,Q,le,he,ee,be,Re,Ne=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){k.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let Ve=I.textures[Ne],He=Ve.format,Oe=Ve.type;if(!F.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-he&&le>=0&&le<=I.height-ee&&(I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(Q,le,he,ee,De.convert(He),De.convert(Oe),be))}finally{let Ve=R!==null?H.get(R).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,Q,le,he,ee,be,Re,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if(Q>=0&&Q<=I.width-he&&le>=0&&le<=I.height-ee){k.bindFramebuffer(D.FRAMEBUFFER,Pe);let Ve=I.textures[Ne],He=Ve.format,Oe=Ve.type;if(!F.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(Q,le,he,ee,De.convert(He),De.convert(Oe),0);let lt=R!==null?H.get(R).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,lt);let _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yu(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.deleteBuffer(je),D.deleteSync(_t),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,le=0){let he=Math.pow(2,-le),ee=Math.floor(I.image.width*he),be=Math.floor(I.image.height*he),Re=Q!==null?Q.x:0,Ne=Q!==null?Q.y:0;ne.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,le,0,0,Re,Ne,ee,be),k.unbindTexture()};let Rf=D.createFramebuffer(),If=D.createFramebuffer();this.copyTextureToTexture=function(I,Q,le=null,he=null,ee=0,be=null){be===null&&(ee!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=ee,ee=0):be=0);let Re,Ne,Pe,Ve,He,Oe,je,lt,_t,dt=I.isCompressedTexture?I.mipmaps[be]:I.image;if(le!==null)Re=le.max.x-le.min.x,Ne=le.max.y-le.min.y,Pe=le.isBox3?le.max.z-le.min.z:1,Ve=le.min.x,He=le.min.y,Oe=le.isBox3?le.min.z:0;else{let nn=Math.pow(2,-ee);Re=Math.floor(dt.width*nn),Ne=Math.floor(dt.height*nn),I.isDataArrayTexture?Pe=dt.depth:I.isData3DTexture?Pe=Math.floor(dt.depth*nn):Pe=1,Ve=0,He=0,Oe=0}he!==null?(je=he.x,lt=he.y,_t=he.z):(je=0,lt=0,_t=0);let ct=De.convert(Q.format),ze=De.convert(Q.type),gt;Q.isData3DTexture?(ne.setTexture3D(Q,0),gt=D.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ne.setTexture2DArray(Q,0),gt=D.TEXTURE_2D_ARRAY):(ne.setTexture2D(Q,0),gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Q.unpackAlignment);let nt=D.getParameter(D.UNPACK_ROW_LENGTH),Zt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Vi=D.getParameter(D.UNPACK_SKIP_PIXELS),Jt=D.getParameter(D.UNPACK_SKIP_ROWS),Fs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let xt=I.isDataArrayTexture||I.isData3DTexture,tn=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let nn=H.get(I),Ft=H.get(Q),Gt=H.get(nn.__renderTarget),sl=H.get(Ft.__renderTarget);k.bindFramebuffer(D.READ_FRAMEBUFFER,Gt.__webglFramebuffer),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let ci=0;ci<Pe;ci++)xt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(I).__webglTexture,ee,Oe+ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,H.get(Q).__webglTexture,be,_t+ci)),D.blitFramebuffer(Ve,He,Re,Ne,je,lt,Re,Ne,D.DEPTH_BUFFER_BIT,D.NEAREST);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||H.has(I)){let nn=H.get(I),Ft=H.get(Q);k.bindFramebuffer(D.READ_FRAMEBUFFER,Rf),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,If);for(let Gt=0;Gt<Pe;Gt++)xt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,ee,Oe+Gt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,ee),tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,be,_t+Gt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,be),ee!==0?D.blitFramebuffer(Ve,He,Re,Ne,je,lt,Re,Ne,D.COLOR_BUFFER_BIT,D.NEAREST):tn?D.copyTexSubImage3D(gt,be,je,lt,_t+Gt,Ve,He,Re,Ne):D.copyTexSubImage2D(gt,be,je,lt,Ve,He,Re,Ne);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tn?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(gt,be,je,lt,_t,Re,Ne,Pe,ct,ze,dt.data):Q.isCompressedArrayTexture?D.compressedTexSubImage3D(gt,be,je,lt,_t,Re,Ne,Pe,ct,dt.data):D.texSubImage3D(gt,be,je,lt,_t,Re,Ne,Pe,ct,ze,dt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,je,lt,Re,Ne,ct,ze,dt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,je,lt,dt.width,dt.height,ct,dt.data):D.texSubImage2D(D.TEXTURE_2D,be,je,lt,Re,Ne,ct,ze,dt);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fs),be===0&&Q.generateMipmaps&&D.generateMipmap(gt),k.unbindTexture()},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&ne.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ne.setTextureCube(I,0):I.isData3DTexture?ne.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ne.setTexture2DArray(I,0):ne.setTexture2D(I,0),k.unbindTexture()},this.resetState=function(){S=0,C=0,R=null,k.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Ir=new B;function ln(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();let c=.5*o/(o+a),h=1-Ir.angleTo(s)/l;return Math.sign(Ir[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ja=class s extends on{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,x=u.length/6,v=new B,d=.5/o;for(let f=0,b=0;f<u.length;f+=3,b+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/x)){case 0:v.set(1,0,0),m[b+0]=ln(v,c,"z","y",r,n),m[b+1]=1-ln(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),m[b+0]=1-ln(v,c,"z","y",r,n),m[b+1]=1-ln(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),m[b+0]=1-ln(v,c,"x","z",r,e),m[b+1]=ln(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),m[b+0]=1-ln(v,c,"x","z",r,e),m[b+1]=1-ln(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),m[b+0]=1-ln(v,c,"x","y",r,e),m[b+1]=1-ln(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),m[b+0]=ln(v,c,"x","y",r,e),m[b+1]=1-ln(v,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var qn=Math.PI,Qu={},ng=null,ef=[[null,"\u0410\u043B\u044C\u0444\u0430",2916,"alfa",[207,344,87,135,138,136,111,178]],[null,"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",4271,"justin",[344,229,119,61,156,59,138,88]],[null,"\u0421\u0430\u043D\u043D\u0438",4300,"sanni",[275,344,110,134,158,121,138,171]]];function ig(s,e,t,n,i,r=[],o=1,a=.317){return{size:s,type:e,ear:t,hair:n,colors:i.split(" ").map(l=>parseInt(l,16)),marks:r,width:o,nose:a}}var wc={\u0424\u0440\u0435\u0437\u0438\u044F:ig(.76,"sable","fold",.024,"4c392d 987452 d5a872 492b21")};function Ec(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var $a;function tf(){if(typeof document>"u")return null;if($a)return $a;let s=Ec(4729);return $a=sg(512,256,(e,t,n)=>{e.fillStyle="#bababa",e.fillRect(0,0,t,n),e.lineCap="round";for(let i=0;i<32e3;i++){let r=s()*t,o=s()*(n+36)-36,a=i>=3500,l=a?5+s()*15:13+s()*22,c=l*(.15*Math.sin(r*qn/64+o*.019)+.13*(s()-.5));e.strokeStyle=s()<.46?"#463f393e":"#ffffff53",e.lineWidth=a?.42+s()*.72:1.9+s()*2.9,e.beginPath(),e.moveTo(r,o),e.quadraticCurveTo(r+c*.22,o+l*.58,r+c,o+l),e.stroke()}}),$a}function sg(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new bi(n);return i.colorSpace=It,i.wrapS=i.wrapT=as,i.anisotropy=4,i}function rg(s,e=!1){let t=[],n=[],i=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[],p=[],m=[],x=s?vg(s,c):null,v=new yi;c.push(v);function d(S,C,R,_){let M=new yi;return M.position.set(C,R,_).sub(S.pivot||new B),M.pivot=new B(C,R,_),S.add(M),M.slot=c.length,c.push(M),M}function f(S,C,R,_,M,L,N,Z,K){let j=n.length/3;n.push(S,C,R),i.push(_.r,_.g,_.b),r.push(M,L);let[U,W,P]=N.isBone?[N,N,0]:N;return a.push(U.slot||0,W.slot||0,0,0),l.push(1-P,P,0,0),p.push(Z>0?1:Z,0,0),u.push(...K||[0,0,0]),j}function b(S,C,R,_,M=18,L=2,N=0,Z){let K=n.length/3,j=(C.length-1)*L;if(e&&M>=8){let U=N>0?M+1:M,W=M>=32?4:M>=12?2:1,P=L>1?L:2;for(let z=0;z<j;z+=P){let q=K+z*U,J=K+Math.min(z+P,j)*U;for(let V=0;V<M;V+=W){let te=V+W<M?V+W:N>0?M:0;t.push(q+V,q+te,J+te,q+V,J+te,J+V)}}}for(let U=0;U<=j;U++){let W=Math.min(C.length-2,Math.floor(U/L)),P=U/L-W,z=C[Math.max(0,W-1)],q=C[W],J=C[W+1],V=C[Math.min(W+2,C.length-1)],[te,O,ce,G,$]=q.map((xe,de)=>.5*(2*xe+P*(J[de]-z[de]+P*(2*z[de]-5*xe+4*J[de]-V[de]+P*(3*xe-3*J[de]+V[de]-z[de]))))),ue=N>0?M+1:M;for(let xe=0;xe<ue;xe++){let de=2*Math.PI*xe/M,we=Math.sin(de),oe=Math.cos(de),D=S==="z"?[O+Math.max(G,2e-4)*oe,ce+Math.max($,2e-4)*we,te]:[O+Math.max(G,2e-4)*oe,te,ce-Math.max($,2e-4)*we],ke=Z?.(D,oe,we,U/j),se=typeof R=="function"?R(...D,oe,we,U/j):R,F=typeof _=="function"?_(...D,oe,we,U/j):_,k=x?x(D,se,F,N,ke):se,ae=f(...D,k,xe/M,U/j,F,N,ke);if(xe===M){m.push([ae-M,ae]);continue}if(N>0&&h.push([ae,N,S,J[0]<q[0]]),U){let H=K+(U-1)*ue+xe,ne=K+(U-1)*ue+(xe+1)%ue;o.push(H,ne,ne+ue,H,ne+ue,H+ue)}}}}function A(S,C,R,_,M,L,N,Z,K=12){let j=[];for(let U=0;U<=6;U++){let W=Math.PI*U/6;j.push([_-Math.cos(W)*N,C,R,Math.sin(W)*M,Math.sin(W)*L])}b("z",j,Z,S,K,1)}function y(S,C,R,_){for(let M=0;M<C;M++)for(let L=0;L<=S;L++){let{p:N,color:Z,bind:K}=_(2*L/S-1,M),j=x?x(N,Z,K,-1):Z,U=f(...N,j,.21*L/S,.11*M/(C-1),K,M<2?-1:1);if(M&&L){let W=U-S-2,P=W+1,z=U-1;if(e&&M%2===0&&L%2===0){let q=U-2*(S+1)-2;R?t.push(q,q+2,U,q,U,U-2):t.push(q,U,q+2,q,U-2,U)}R?o.push(W,P,U,W,U,z):o.push(W,U,P,W,z,U)}}}function w(S,C){let R=new ft,_=(U,W,P)=>R.setAttribute(U,new Ke(W,P));_("position",n,3),R.setIndex(o),R.computeVertexNormals(),R.userData.smoothCount=o.length;let M=Array.from(R.attributes.normal.array),L=Ec(C),N=new B,Z=new B,K=new B;for(let[U,W]of m)N.fromArray(M,U*3).add(Z.fromArray(M,W*3)).normalize(),N.toArray(M,U*3),N.toArray(M,W*3);for(let[U,W,P,z]of h){if(L()>.64)continue;let q=U*3,J=U*4,V=n[q],te=n[q+1],O=n[q+2],ce=P==="z"&&O>.5&&te>.765;if(ce&&Math.abs(Math.abs(V)-.073)<.036&&Math.abs(te-.955)<.023)continue;N.fromArray(M,q),z&&N.negate(),Z.set((L()-.5)*.24+(ce?V*4:0),ce&&te>.99?.42:P==="y"?-.95:-.56,P==="y"?-.18:-.86),Z.addScaledVector(N,-N.dot(Z)).normalize(),K.crossVectors(N,Z).normalize();let G=W*(.4+L()*.66),$=G*(.1+L()*.09),ue=n.length/3;Z.multiplyScalar(G*.88).addScaledVector(N,G*(.21+L()*.22));for(let xe=-1;xe<=1;xe++){let de=xe===0,we=de?Z:K,oe=de?1:xe*$;n.push(V+oe*we.x,te+oe*we.y,O+oe*we.z),M.push(N.x,N.y,N.z),p.push(1,xe,de?1:0);let D=de?1.26:.85;i.push(i[q]*D,i[q+1]*D,i[q+2]*D),r.push(r[U*2]+xe*.014,r[U*2+1]-(de?.064:0)),u.push(...u.slice(q,q+3)),a.push(...a.slice(J,J+4)),l.push(...l.slice(J,J+4))}o.push(ue,ue+1,ue+2)}_("coatSurface",p,3),_("position",n,3),_("normal",M,3),_("color",i,3),_("uv",r,2),_("portrait",u,3),R.setIndex(o),R.setAttribute("skinIndex",new vi(a,4)),_("skinWeight",l,4),e&&(R.userData.far=t);let j=new ar(R,S);return j.add(v),j.bind(new cr(c)),j.boundingSphere=new Xt(new B(0,.69,0),1.52),j.receiveShadow=!0,j}return{root:v,joint:d,loft:b,ell:A,lidStrip:y,finish:w}}var Ka={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};for(let[,s,,e]of ef)!Ka[e]&&wc[s]&&(Ka[e]=Ka[wc[s].type]);function og(s,e){let t=s.portrait,n=t?.[3]||s.type||(s===ng?"pepper":s.ground?"snow":s.i<0?"honey":s.i===3?"ice":["brindle","soot","fawn","sable","pepper"][e%5]),[i,r,o,a,l,c,h,u,p]=Ka[n],{colors:m=[i,r,o,a],hair:x=l,ear:v=c,nose:d=h,width:f=u,marks:b=[]}=s.look||{},[A,y,w,S]=m,C=q=>new g(q),R=(q,J,V)=>q.clone().lerp(J,Math.min(1,Math.max(0,V))),_=(q,J,V)=>ht.smoothstep(q,J,V),M=C(A),L=C(y),N=C(w),Z=C(S),K=C(2629918),j=b.includes("tanPoints")?C(15655114):null,U=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function W(q,J,V,te,O){let ce=.014*Math.sin(47*q+13*J)*Math.sin(68*V)+.007*Math.cos(52*J+58*q),G=n==="justin"||n==="sable"||n==="alma"||n==="pepper",$=R(L,M,_(J+ce,(G?.49:.65)+.16*V,(G?.64:.84)+.13*V));if(n==="justin"&&V>.1&&($=R($,M,_(J,.32,.54))),n==="klepa")return R(M,L,Math.max(1-_(J,.32,.49),_(V,.38,.46)*(1-_(J,.6,.77))));if(n==="alfa"||n==="kira"){let ue=n==="alfa"?.072:.049;return R($,N,(1-_(Math.abs(q)+ce,ue*.35,ue))*_(V,.348,.451)*(1-_(J,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&($=R(L,M,_(J+ce,.57,.765)*(1-_(V,.19,.4)))),n==="sanni"&&($=R(N,M,_(J+ce,.43,.69)*(1-_(V,.24,.43)))),n==="brindle"&&($=R($,M,.24+.19*Math.sin(75*V+24*J+5*Math.sin(11*J)))),n==="alma"&&($=R($,M,(1-_(V,.27,.39))*_(J+ce*.9,.422,.542))),n==="mars"){let ue=.09+.04*Math.cos(36*J)+.018*Math.cos(64*q)-Math.abs(q-.014);return R($,N,_(ue+ce,-.007,.019)*_(V,.34,.45)*(1-_(J,.81,.88)))}if(n==="pirate"){let ue=1-_(Math.abs(q-.015)+ce,.022,.103);return R($,N,ue*_(V,.38,.48)*(1-_(J,.72,.84)))}if(n==="justin")return R($,N,(1-_(J+ce,.346,.438))*.91);if(b.includes("bib")&&($=R($,N,_(V,.28,.434)*(1-_(Math.abs(q),.054,.155)))),b.includes("star")){let ue=1-_(Math.abs(q+.009+ce*.46),.007,.029+.024*(1-_(J,.56,.63)));$=R($,C(16249319),ue*_(V,.365,.436)*_(J,.46,.535)*(1-_(J,.665,.72)))}return b.includes("tan")&&($=R($,N,1-_(J+ce,.24,.44))),U||($=R($,N,Math.max(1-_(J+ce,.34,.49),_(V+ce,.32,.46)*(1-_(Math.abs(q),.025,.165))))),$}function P(q,J,V){let te=Math.abs(q),O=R(L,M,_(J+.032*Math.sin(q*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(O=R(O,N,Math.max((1-_(J,-.075,.012))*_(te,.025,.085),1-_(te,.012,.052))),O=R(O,M,_(J,.025,.125)*_(te,.015,.11))),n==="kira"&&(O=R(O,N,(1-_(te,.004,.042))*(1-_(J,-.04,.024)))),n==="klepa"&&(O=R(M,L,Math.max(1-_(J,-.065,.001),1-_(Math.hypot(te-.052,J-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(O=R(L,M,_(te,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(O=R(O,N,.82*(1-_(Math.hypot(te-.071,J-.042),.028,.07))),O=R(O,Z,_(te,.111,.149)*.82)),n==="sanni"&&(O=R(O,N,Math.max(1-_(te,.018,.052),1-_(J,-.02,.04)))),n==="alma"&&(O=R(O,L,_(J,.04,.109)*.68)),n==="snow"&&(O=R(O,Z,_(te,.065,.132)*_(J,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(O=R(O,K,_(V,.09,.235))),!U&&n!=="pirate"&&(O=R(O,N,(1-_(J,-.102,-.043))*.8)),b.includes("mask")&&(O=R(O,K,_(V,.09,.19))),b.includes("cap")&&(O=R(O,Z,_(J,-.045,.085))),b.includes("brows")&&(O=R(O,N,1-_(Math.hypot(te-.074,J-.069),.013,.033))),j){let G=1-_(Math.hypot((te-.041)/.023,(J-.062)/.022),.39,1),$=_(te,.03,.063)*(1-_(J,-.064,-.012))*_(V,-.016,.075);O=R(O,N,Math.max(G*_(V,.066,.115),$)),O=R(O,j,$*(1-_(V,.19,.305))),O=R(O,M,(1-_(te,.027,.059))*_(V,.09,.19)*_(J,-.101,-.048)),O=R(O,j,(1-_(J,-.115,-.072))*_(V,.06,.169))}b.includes("blaze")&&(O=R(O,N,1-_(te,.013,.043))),b.includes("grey")&&(O=R(O,C(12236208),_(V,.09,.21)*.93)),b.includes("tan")&&(O=R(O,N,(1-_(J,-.08,-.013))*.76));let ce=Math.hypot((te-.073)/.055,(J-.027)/.038);return O=R(O,K,.68*(1-_(ce,.42,1.26))*_(V,.035,.115)),O}function z(q,J,V){if(!t)return;let[te,O,ce,G,$,ue,xe,de]=t[4],we=q/.146,oe=(.026-J)/.083,D=_(V,.137,d),ke=xe-(ce+$)*.5,se=de-(ue+G)*.5,F=(ce+$)*.5+we*($-ce)+ke*D,k=(G+ue)*.5+we*(ue-G)+Math.max(0,oe)*se*.46+Math.min(0,oe)*($-ce)*(n==="charlie"?.68:.49)+se*.54*D,ae=Math.hypot((Math.abs(q)-.073)/.033,(J-.027)/.019),H=(n==="mars"?1-.8*_(V,.19,.28):1)*_(ae,.91,1.69)*(1-_(Math.abs(q),.101,.15))*_(J,-.097,-.04)*(1-_(J,.084,.144))*_(V,.035,.115);return[F/te,1-k/O,H]}return{type:n,marks:b,portrait:t,dark:M,tan:L,pale:N,tip:Z,hair:x,ear:v,nose:d,width:f,build:p,coat:W,face:P,projection:z,black:U}}function Sc(s){let e=s.portrait,t=new xs({vertexColors:!0,side:Vt,map:tf(),specular:3420728,shininess:28}),n=e&&new Et(Qu["dog"+e[2]]);return n&&(n.colorSpace=It,n.needsUpdate=!0),t.onBeforeCompile=i=>{n&&(i.uniforms.picture={value:n});let r=`varying vec3 dogUV; varying vec3 coatData;
`;i.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+r+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`);let o=s.type==="mila"?.18:s.type==="belyash"?.4:.92,a=n?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.08,dogUV.z*"+o+");":"";i.fragmentShader=r+(n?`uniform sampler2D picture;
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
   `)},t.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",t}function ag(s,e,t){let{joint:n,loft:i,ell:r}=s,{width:o,nose:a,type:l,hair:c,ear:h,face:u,projection:p,tip:m,pale:x,black:v}=e,d=P=>new g(P),f=d(1512726),b=d(592138),A=d(16447469),y=.928,w=.441,S=l==="charlie"||l==="milly"||e.marks.includes("beard"),R=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([P,z,q,J])=>[w+P,0,y+z,q*o,J]);i("z",R,(P,z,q)=>u(P/o,z-y,q-w),t,e.marks.includes("tanPoints")?40:36,3,S?.034:c*.48,P=>{let z=P[0]/o,q=P[1]-y,J=P[2]-w,V=Math.exp(-((J-.137)**2)/.0011-(q-.028)**2/.0011);return S&&(P[1]+=.019*Math.exp(-((Math.abs(z)-.071)**2)/.0016-(q-.062)**2/7e-4)),P[2]-=V*.011*Math.exp(-((Math.abs(z)-.073)**2)/65e-5),p(z,q,J)});let _=n(t,0,y-.085,w+.096),M=e.marks.includes("tanPoints")?d(14273465):v?e.tan:l==="pirate"?d(10194049):x,L=(P,z,q,J)=>[w+P,0,y+q,z*o,J],N=[L(.056,.026,-.086,.026),L(.114,.09,-.093,.052),L(.168,.077,-.114,.039),L(a*.81,.062,-.122,.027),L(a*.937,.049,-.12,.025),L(a*.97,.006,-.119,.005)];i("z",N,(P,z,q)=>z>y-.122?f:M,_,18,2,S?.04:.009),i("z",[L(.117,.017,-.082,.011),L(.165,.079,-.09,.023),L(a*.86,.067,-.104,.022),L(a,.026,-.093,.016)],d(e.motion?2168858:3481121),t,16,2),e.motion&&i("z",[L(.117,.052,-.079,.024),L(.166,.062,-.09,.021),L(a*.65,.05,-.099,.02),L(a*.794,.023,-.102,.015),L(a*.84,.002,-.103,.01)],(P,z,q,J,V)=>d(2693404).multiplyScalar(.69+.19*V+.12*Math.abs(J)),(P,z,q,J,V)=>[t,_,.5-.5*V],12,1);let Z=n(_,0,y-.093,w+.146),K=e.motion?rf(n,Z,a):Z,j=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:S?.028:.024;i("z",[L(.125,.021,-.085,.009),L(.189,.051,-.088,.015),L(a*.88,.049,-.092,.014),L(a+.006,.046,-.104,.012),L(a+j+.005,.042,-.118-j*.24,.013),L(a+j+.009,.029,-.134-j*.35,.009),L(a+j+.01,.001,-.142-j*.37,.001)],(P,z,q,J,V,te)=>{let O=e.motion?.21+.89*ht.smoothstep(te,.29,.82):.54+.52*te;return d(13138051).multiplyScalar(O*(1-.24*Math.exp(-J*J*65)+.13*V))},K,20,3,-1,(P,z,q,J)=>{e.motion||(P[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*J*J),P[1]+=.008*z*z*J+.006*z*J,P[2]-=.003*Math.exp(-z*z*38)}),i("z",[L(a-.044,.014,-.014,.01),L(a-.027,.041,-.022,.027),L(a-.004,.046,-.023,.031),L(a+.017,.041,-.024,.028),L(a+.024,.022,-.021,.021),L(a+.026,.001,-.026,.002)],(P,z,q)=>{if(l==="simon"){let J=1-ht.smoothstep(Math.abs(P+.004)+.15*Math.abs(z-y),.016,.046);return d(5652029).lerp(d(13864841),J)}if(l==="belyash"){let J=Math.max(0,1-Math.abs(P)*21+.15*Math.sin(245*P+180*z));return d(4733497).lerp(d(13340034),J*(z>y-.032?.9:.35))}return e.look?d(e.look.nose).multiplyScalar(z>y-.012?1.54:.83):z>y-.012?d(4407105):d(2367779)},t,22,2,-1,(P,z,q)=>{P[0]*=1+.22*q,P[2]-=.003*Math.exp(-z*z*70)*Math.max(0,-q)});let U=[],W=[];for(let P of[-1,1]){r(t,P*.024,y-.022,w+a+.022,.011,.007,.0045,b),r(t,P*.024,y-.014,w+a+.022,.01,.0015,.002,d(5722712));let z=P*.073*o,q=n(t,z,y+.027,w+.129),J=l==="ice"||l==="sanni",V=l==="pirate"&&P===-1;if(U.push({eye:q,pirate:V}),e.look&&nf[l])sf(s,e,U.at(-1),P,z,y,w);else if(V)i("z",[[w+.123,z,y+.027,.033,.004],[w+.14,z,y+.026,.028,.003],[w+.148,z,y+.027,.014,.002]],f,t,14,1,0,(oe,D)=>{oe[1]+=.008*D*D,oe[2]-=.011*D*P});else{let oe=n(q,z,y+.027,w+.147);U.at(-1).pupilBone=oe;let D=e.look?d(e.look.iris):d(J?10077142:l==="mars"||l==="justin"?10050341:S?5781811:7685418),ke=e.look?.0082:J?.0068:.0091,se=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,ke+8e-4,ke+8e-4],[.1515,ke,ke],[.153,2e-4,2e-4]];i("z",se.map(([F,k,ae])=>[w+F,z,y+.027,k,ae]),(F,k,ae,H,ne,ge)=>{let pe=Math.round(ge*(se.length-1));return pe===0?u(F/o,k-y,ae-w):pe===1?f.clone().lerp(u(F/o,k-y,ae-w),.23):pe===2?ne<0?d(4536113):b:pe<6?d(2169114):pe<8?D.clone().multiplyScalar((.81-.43*ne+.17*Math.sin(H*32+ne*19))*(pe===6?1:.64)):b.clone().lerp(d(3225152),Math.max(0,ne)*.52)},(F,k,ae,H,ne,ge)=>[q,oe,ht.smoothstep(ge,.38,.77)],26,1,-1,(F,k,ae,H)=>{let ne=Math.max(0,1-H*2);F[1]+=(F[0]-z)*P*(e.look?.19:.13)-.005*ae*Math.abs(k)*ne,e.look&&(F[2]+=.0048,F[1]+=.0013*ae),F[2]-=(F[0]-z)*P*.44}),r(oe,z-.004,y+.032,w+.153+P*.0018,.0032,.0026,.0014,A,8),r(oe,z+.006,y+.025,w+.152-P*.0026,.0014,.001,9e-4,d(11844801),6)}for(let[oe,D]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])r(t,P*oe*.084*o,y-.064+(D-.24)*.29,w+D*(a/.317),.0025,.0029,.003,d(3615781),6);if(e.look){let oe=d(12167312);i("y",[[y-.119,P*.051,w+a-.063,5e-4,.001],[y-.11,P*.054,w+a-.064,.004,.004],[y-.093,P*.054,w+a-.069,.006,.007]],oe,t,8,2);for(let D=0;D<5;D++){let ke=y-.061-.003*D,se=w+a-.06+.004*D;i("z",[[se-.077,P*(.133-.004*D)*o,ke+.023-.01*D,1e-4,1e-4],[se-.025,P*.097*o,ke+.007-.004*D,37e-5,37e-5],[se,P*.058*o,ke,55e-5,55e-5]],d(D%2?5654847:14274243),t,5,2)}}let te=n(t,P*.107*o,y+.085,w-.052),O=h==="prick"||(e.marks.includes("odd")||!e.look&&l==="justin")&&(l==="bublik"?P<0:P>0),ce=h==="drop",G=h==="rose",$=e.motion?l==="skay"?n(te,P*.178*o,y+.186,w-.058):of(n,te,P,O):null;W.push({node:te,s:P,foldBone:$,pointed:O}),l==="skay"&&$&&P>0&&r($,.169*o,y+.177,w-.008,.024,.007,.015,d(14987835),8);let ue=$?(oe,D,ke,se,F,k)=>[te,$,ht.smoothstep(k,.55,.84)]:te,xe=ce?l==="mars"?1:S?.91:.81:G?.385:l==="ginger"?.38:.5,de=O?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,G?.158:.157,-.012,.037,.058],[.128-xe*.088,G?.173:.177,.006,.038,.077],[.128-xe*.178,G?.183:.18,.025,.031,.067],[.128-xe*.224,G?.188:.168,.054,.021,.043],[.128-xe*.241,G?.193:.157,.078,.003,.006]],we=l==="stanley"&&e.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&e.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:e.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?de.map(([oe,D,ke,se,F])=>[.07+(oe-.07)*.77,.09+(D-.09)*.75,-.055+(ke+.055)*.69,se*.82,F*.72]):de;i("y",we.map(([oe,D,ke,se,F])=>[y+oe*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),P*D*o*(l==="klepa"||l==="mila"?1.23:1),w+ke,se,F]),(oe,D,ke,se,F,k)=>{if(O&&F<0){let ae=Math.max(0,1-1.6*se*se)*Math.sin(qn*k),H=d(l==="alma"?6570546:5584693).lerp(x,.26*Math.abs(se));if(e.marks.includes("wideEars")||l==="skay"){let ne=d(l==="skay"?5786439:9797998);return m.clone().lerp(ne,ae*(1-.64*k)*(.77+.21*Math.sin(17*se+10*k)))}return m.clone().lerp(H,ae)}return!O&&k>.44&&F<-.4?m.clone().lerp(e.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*se*P+.22*Math.cos(8*se+4*k)):m.clone().multiplyScalar(.78+.36*k)},ue,18,3,c*(S?.79:.54),(oe,D,ke,se)=>{if(e.marks.includes("wideEars")&&(oe[0]+=P*.099*se,oe[1]+=(P>0?.033:.041)*se),e.look){let F=e.look;if(oe[0]=P*.107*o+(oe[0]-P*.107*o)*F.earW+P*.15*(F.earSpread-1)*se,oe[1]=y+.083+(oe[1]-y-.083)*F.earH,l==="shannon"){let k=ht.smoothstep(se,.49,1);oe[0]+=P*.022*k,oe[1]-=(P<0?.038:.021)*k,oe[2]+=.062*k}if(l==="ember"&&P>0&&(oe[0]+=.046*se,oe[1]-=.028*se),l==="judy"&&(oe[1]-=.022*se,oe[2]-=.104*se,oe[0]-=P*.021*se),l==="gladiolus"&&(oe[1]+=.019*se,oe[0]-=P*.021*se,oe[2]-=.035*se),l==="shannon"&&(oe[0]+=P*.013*se,oe[2]+=.021*se),l==="michael"&&(oe[1]-=P*.019*se,oe[0]+=P*.019*se),l==="bublik"&&P>0&&(oe[1]+=.024*se,oe[0]+=.02*se),(l==="lilu"||l==="umka"||l==="michael")&&(oe[0]+=P*.062*se),l==="stanley"){let k=ht.smoothstep(se,.49,1);oe[0]-=P*.019*se,oe[1]+=k*(P<0?.042+.022*D:.016+.014*D-.026*Math.exp(-32*(D-.14)**2)),oe[2]+=.022*k}if(l==="rudik"&&(oe[0]+=P*.052*se,oe[1]-=.03*se),l==="adel"&&(oe[0]-=P*.019*se,oe[2]+=.021*se),l==="veterok"&&P<0){let k=ht.smoothstep(se,.6,1);oe[1]-=.044*k,oe[2]+=.056*k}if(l==="dimon"&&(oe[0]+=P*.023*se,oe[1]+=(P<0?.041:.026)*se+.019*Math.sin(Math.PI*se),oe[2]-=.034*se),l==="milly"&&(oe[0]-=P*.018*se,oe[1]+=(P<0?.009:-.026)*se,oe[2]-=.048*se),l==="freesia"&&(oe[0]-=P*.009*se,oe[1]+=.024*se,oe[2]+=.021*se),l==="roy"&&(oe[1]-=(P<0?.016:.029)*se),l==="tolik"&&(oe[0]-=P*.027*se,oe[1]+=.024*se),l==="belyash"&&(oe[0]+=P*(P>0?.041:.009)*se,oe[1]-=(P>0?.013:.056)*se),l==="justin"&&(oe[1]-=P*.028*se+.012,oe[2]+=.022*se,oe[0]+=P*(P<0?.003:-.044)*se,oe[1]+=(P<0?.044:.011)*se,oe[2]+=(P>0?.022:-.04)*se),l==="alfa"&&(oe[1]+=(P<0?.019:.031)*se),l==="leya"&&(oe[2]-=.115*se,oe[0]-=P*.016*se),l==="alya"&&(oe[0]+=P*.022*se,oe[1]-=(P>0?.015:.004)*se,oe[2]-=.055*se),l==="alma"&&(oe[1]+=P*.009*se),l==="ginger"&&(oe[0]+=P*(P<0?.045:.008)*se,oe[1]+=(P<0?.039:-.019)*se+.022*Math.sin(Math.PI*se),oe[2]+=(P<0?-.018:.008)*se),l==="fiona"&&(oe[0]+=P*.035*se,oe[1]+=(.049-.013*P)*se-.028*Math.sin(Math.PI*se)),l==="klepa"&&(oe[0]+=P*.025*se),(l==="klepa"||l==="mila")&&(oe[1]+=.032*se,oe[0]+=P*.022*se),l==="skay"){let k=ht.smoothstep(se,.62,1);oe[0]+=P*(.026*k+.005*se),oe[1]-=(P>0?.011:.022)*k+(P>0?0:.011*se),oe[2]+=.066*k}}O?(oe[0]-=P*.024*se,oe[1]-=.028*se,oe[2]-=.018*Math.max(0,-ke)*(1-D*D)):(oe[1]+=.011*P*se-.016*D*P+(G?.014:0)*Math.sin(se*qn),oe[2]+=.009*Math.cos(D*4+P*se*3)*Math.sin(se*qn)+.022*Math.sin(se*qn)*D*P+.038*se*(G?1:.4),oe[0]-=P*.012*se*se)})}return{ears:W,eyes:U,jaw:_,tongue:Z}}var lg={justin:{traits:"4266, 4269, 4271 \u0438 4378. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E, \u043B\u0435\u0432\u043E\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u043E \u0432\u043F\u0435\u0440\u0451\u0434. \u0422\u0451\u043C\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435.",skull:1.03,muzzle:.94,length:1.06,earW:1.12,earH:1.08,earSpread:1.07,eyes:.98,chest:1.03,legs:1.04,body:1,iris:10047516,nose:1512728,photo:.81,ear:"rose",fur:1.29,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=o((a-.058)/.059,(e-.071+.34*(a-.058))/.036);i.lerp(new g(2434865),.96*r(e,.044,.123)),i.lerp(new g(16179643),.92*l*r(t,-.025,.075)),i.lerp(new g(3420984),.95*o(s/(.022+.03*r(t,.121,.24)),(e+.013)/.083)*r(t,.055,.15)),i.lerp(new g(15255195),.72*o((a-.114)/.042,(e+.035)/.05))}if(n==="ear"&&(i.lerp(new g(2435122),s>0?.89:.68),s<0&&i.lerp(new g(12494212),.52*o((s+.145)/.036,(e-.105)/.042)*r(t,-.057,.015))),n==="body"){let l=Math.sin(87*t+4*Math.sin(52*s)+32*e);i.lerp(new g(5461082),(.15+.13*l)*r(e,.57,.72));let c=r(t,.245,.434);i.lerp(new g(1974310),.95*c*r(e,.462+.45*a,.565+.45*a)),i.lerp(new g(14924938),.9*c*r(e,.738,.865)*(1-r(a,.044,.126)))}n==="tail"&&i.lerp(new g(14337445),.85*r(-t,.495,.665)*(1-r(e,.697,.793))),n==="leg"&&i.lerp(new g(15653305),.84*(1-r(e,.235,.427)))}},belyash:{traits:"4367. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0432\u0438\u0441\u0430\u0435\u0442, \u043D\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u043E\u043C \u043B\u0435\u0432\u043E\u043C \u0440\u044B\u0436\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0440\u043E\u0437\u043E\u0432\u0430\u0442\u044B\u0439 \u043D\u043E\u0441. \u0413\u043E\u043B\u043E\u0432\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430, \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0449\u0451\u043A\u0443 \u0432\u0438\u0434\u043D\u043E \u043F\u043B\u043E\u0445\u043E.",skull:.97,muzzle:.94,length:1.06,earW:.93,earH:1.15,earSpread:.9,eyes:.97,chest:1.04,legs:1.03,body:1,iris:3744796,nose:9000026,photo:.29,ear:"rose",fur:1.09,paint(s,e,t,n,i,r,o){n==="ear"&&(i.lerp(new g(16248543),.86),s>0&&i.lerp(new g(12550216),.94*o((s-.133)/.059,(e-.098)/.05))),n==="face"&&(i.lerp(new g(14929833),.43*o(s/.039,(e-.047)/.063)),i.lerp(new g(16776438),.84*r(t,.158,.24))),(n==="body"||n==="leg")&&i.lerp(new g(16448246),.53),n==="chin"&&i.lerp(new g(4863795),.86*r(t,.221,.313))}},mila:{traits:"4325. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0441\u0435\u0440\u044B\u0439 \u043B\u043E\u0431 \u0438 \u043A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0443 \u0438 \u0447\u0430\u0441\u0442\u044C \u0449\u0451\u043A.",skull:1.02,muzzle:.95,length:1,earW:1.12,earH:.85,earSpread:1.28,eyes:1.05,chest:1,legs:1,body:1,iris:4401436,nose:2236195,photo:0,ear:"prick",fur:1.16,paint(s,e,t,n,i,r,o){let a=Math.abs(s);n==="face"&&(i.lerp(new g(7366750),.85*r(e,.055,.113)),i.lerp(new g(7560007),.55*o(s/.019,(e-.055)/.056)),i.lerp(new g(15385752),.86*o((a-.072)/.044,(e-.063)/.028)),i.lerp(new g(16180936),.88*r(a,.071,.122)*(1-r(e,-.045,.017))),i.lerp(new g(4797227),.47*o((a-.072)/.037,(e-.016)/.036)*r(t,.04,.109))),n==="ear"&&i.lerp(new g(13279091),.59*r(e,.072,.16)),n==="body"&&i.lerp(new g(16772558),.91*r(t,.232,.387)*(1-r(e,.776,.957)))}},alfa:{traits:"2916 \u0438 4360. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043A\u0440\u0430\u043F \u043D\u0430 \u0433\u043E\u0440\u043B\u0435. \u0423 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F \u0432\u0435\u0442\u0432\u044C. \u0427\u0430\u0441\u0442\u044C \u043F\u044F\u0442\u043D\u0430 \u0441\u043A\u0440\u044B\u0442\u0430 \u0440\u0435\u043C\u043D\u0451\u043C.",skull:1.02,muzzle:.99,length:1.1,earW:1.02,earH:.84,earSpread:1.04,eyes:.93,chest:1.02,legs:1,body:1,iris:5649706,nose:1710363,photo:.72,ear:"drop",fur:.84,paint(s,e,t,n,i,r,o){if(n==="face"&&i.lerp(new g(3618361),.57*o(s/.061,(e+.017)/.06)*r(t,.077,.204)),n==="chin"&&i.lerp(new g(10393235),.52*o(s/.048,(t-.209)/.077)),n==="body"){let a=r(t,.315,.413),l=o((s+.066-.62*(e-.546))/.04,(e-.546)/.071),c=o((s-.057+.95*(e-.578))/.032,(e-.578)/.038),h=o((s+.009)/.027,(e-.635)/.065),u=o((s+.006)/.069,(e-.782)/.101),p=.69+.3*Math.sin(177*s+49*e)*Math.sin(194*e-87*t);i.lerp(new g(1644827),a),i.lerp(new g(14934236),a*p*r(Math.max(c,l,h,u),.08,.82))}}},leya:{traits:"4355, 4356 \u0438 2249. \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0443\u0448\u0438 \u043E\u0442\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0430\u0437\u0430\u0434. \u0417\u0430 \u0441\u0432\u0435\u0442\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0441\u043F\u0438\u043D\u0430. \u0425\u0432\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u0443\u0447\u0435\u043D \u0432\u0432\u0435\u0440\u0445.",skull:.97,muzzle:.91,length:1.09,earW:.81,earH:.8,earSpread:.84,eyes:1.03,chest:.98,legs:1.02,body:1,iris:3745053,nose:1644829,photo:.32,ear:"rose",fur:1.12,paint(s,e,t,n,i,r,o){n==="face"&&(i.lerp(new g(16775660),.75*r(Math.abs(s),.019,.063)*(1-r(e,.05,.101))),i.lerp(new g(13215605),.51*o((s+.009)/.024,(e-.085)/.066)),i.lerp(new g(5851203),.73*o((Math.abs(s)-.073)/.037,(e-.026)/.022)*r(t,.054,.105)),i.lerp(new g(16379612),.79*r(t,.15,.25))),n==="ear"&&i.lerp(new g(15387807),.63),n==="body"&&(i.lerp(new g(14268294),.89*r(e,.45,.71)*(1-r(t,.118,.296))),i.lerp(new g(16775663),.91*r(t,.146,.338))),n==="tail"&&i.lerp(new g(16774107),.84*r(e,.715,.918))}},kira:{traits:"3971. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A. \u0414\u043B\u0438\u043D\u0430 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0430 \u043F\u043E \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u0443 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",skull:.96,muzzle:.92,length:1,earW:1.18,earH:1.23,earSpread:1.13,eyes:1.07,chest:.95,legs:1,body:1,iris:7750956,nose:1578522,photo:.88,ear:"prick",fur:.91,paint(s,e,t,n,i,r,o){if(n==="face"){let a=r(t,.147,.251),l=.006+.027*a;i.lerp(new g(2236451),.96*(1-r(Math.abs(s),.025,.053))),i.lerp(new g(16183784),r(t,.129,.232)*(1-r(Math.abs(s-.003),l*.32,l))*(1-r(e,-.007,.019))),i.lerp(new g(12170673),.43*o(s/.061,(e+.082)/.025)*a)}n==="chin"&&i.lerp(new g(16118249),.96*r(t,.147,.227)),n==="body"&&(i.lerp(new g(1578779),.94*r(t,.32,.42)*(1-r(e,.62,.765))),i.lerp(new g(15722974),.86*o((s+.009)/.046,(e-.761)/.079)*r(t,.322,.431)))}},klepa:{traits:"3909\u20133913 \u0438 4377. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u0440\u043E\u0432\u044C \u0432\u044B\u0448\u0435 \u043B\u0435\u0432\u043E\u0439. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E, \u043F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0430 \u043B\u0430\u043F\u0430\u0445.",skull:.99,muzzle:.92,length:1.01,earW:1.11,earH:.71,earSpread:1.1,eyes:1.03,chest:1.06,legs:1.02,body:1.02,iris:8865316,nose:1972768,photo:.79,ear:"prick",fur:1.11,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new g(1841697),.95*r(t,.068,.151)*(1-r(a,.026,.057))),i.lerp(new g(15706720),.97*o((a-.047)/.022,(e-(s<0?.075:.065))/.019)*r(t,.018,.079)),i.lerp(new g(14521171),.88*o((a-.057)/.032,(e+.059)/.045)*r(t,.097,.18)),i.lerp(new g(9734019),.8*r(t,.17,.241)*(1-r(e,-.098,-.049)))),n==="chin"&&i.lerp(new g(11379610),.91*r(t,.126,.22)),n==="body"){let l=r(t,.276,.402);i.lerp(new g(1513244),.99*l),i.lerp(new g(15915699),.93*o(s/.078,(e-.806)/.107)*l),i.lerp(new g(14328168),.97*o((a-.093)/.066,(e-.515+.18*a)/.049)*l),i.lerp(new g(15656923),.93*o((s+.005)/.025,(e-.472)/.059)*l)}n==="leg"&&(i.lerp(new g(14394212),.97*(1-r(e,.273,.407))),t>0&&i.lerp(new g(1775901),.98*r(e,.135,.269)*r(a,.089,.129)))}},alya:{traits:"3593\u20133596, 4127 \u0438 4295. \u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438 \u0438 \u0441\u0435\u0434\u043B\u043E. \u0412 \u043F\u043E\u043A\u043E\u0435 \u0443\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041D\u0430 3596 \u0438\u0445 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",skull:.98,muzzle:.91,length:1.07,earW:1.15,earH:1,earSpread:1.21,eyes:1.03,chest:1.03,legs:.97,body:1.025,iris:11692588,nose:2170144,photo:.87,ear:"rose",fur:.98,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new g(14990726),.85*r(t,-.032,.091)),i.lerp(new g(2104863),.91*r(a,.102,.136)*r(e,-.031,.049)),i.lerp(new g(5323058),.87*o(s/(.011+.038*r(e,.065,.129)),(e-.126)/.064)),i.lerp(new g(15385999),.86*o((a-.057)/.044,(e-.067)/.042)),i.lerp(new g(7491644),.67*o(s/.032,(e+.006)/.028)*r(t,.148,.247)),i.lerp(new g(15259846),.83*(1-r(e,-.078,-.027))*r(t,.123,.23))),n==="ear"&&(i.lerp(new g(3746856),.93*(1-r(a,.109,.154))),i.lerp(new g(14200185),.89*r(a,.134,.206))),n==="body"){let l=r(e,.435+.14*t,.566+.14*t),c=o(s/.074,(e-.696)/.181)*r(t,.315,.448);i.lerp(new g(2104866),.97*l),i.lerp(new g(15719353),.91*c)}n==="leg"&&(i.lerp(new g(14660987),.91*(1-r(e,.328,.522))),i.lerp(new g(16114370),.9*(1-r(e,.067,.145))))}}},cg={skay:{traits:"\u0413\u0443\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u043E\u0442\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A\u043E\u043D\u0446\u044B \u0443\u0448\u0435\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E 4375. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u043D\u0430 \u0444\u043E\u0442\u043E 4162.",skull:1.04,muzzle:.95,length:1.02,earW:1.14,earH:1.02,earSpread:1.22,eyes:1.03,chest:1.03,legs:1,body:1,iris:10640180,nose:1644313,photo:.89,ear:"prick",fur:1.13,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.025,.11);i.lerp(new g(855569),.88*l*o((a-.078)/.044,(e-.041)/.049)),i.lerp(new g(4209978),.46*l*o(s/.052,(e-.04)/.109)),i.lerp(new g(5788498),.24*r(t,.17,.26)*o((a-.05)/.024,(e+.077)/.032))}n==="ear"&&i.lerp(new g(1644570),.69*r(e,.187,.251)),n==="body"&&(i.lerp(new g(1184535),.61*r(e,.48,.77)),i.lerp(new g(15657183),r(t,.372,.444)*o((s-.009)/.038,(e-.575)/.049)))}},fiona:{traits:"\u0428\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0449\u0451\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A \u043D\u0430 4376. \u041D\u0430 3941 \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043C\u0435\u0436\u0434\u0443 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0438 \u0440\u044B\u0436\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.02,muzzle:.98,length:1.05,earW:1.18,earH:.84,earSpread:1.29,eyes:1.07,chest:.97,legs:1,body:1,iris:6897697,nose:1906969,photo:.92,ear:"drop",fur:1.06,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.003,.085);i.lerp(new g(3679260),.86*l*o((a-.116+.25*e)/.022,(e-.082)/.075)),i.lerp(new g(15316075),.73*l*o((a-.057)/.034,(e-.073)/.039)),i.lerp(new g(7557696),.49*l*o(s/.023,(e-.117)/.072)),i.lerp(new g(3680032),.76*l*o((a-.066)/.032,(e-.023)/.033)),i.lerp(new g(15058845),.77*l*o((a-.082)/.069,(e+.067)/.051))}if(n==="chin"&&i.lerp(new g(16050904),.9*r(t,.14,.26)),n==="ear"&&(i.lerp(new g(13341015),.76*r(e,-.045,.124)),i.lerp(new g(5255717),.75*o((a-.15)/.036,(e-.054)/.027))),n==="body"){let l=r(t,.2,.39)*r(e,.45,.69);i.lerp(new g(2695969),.91*Math.max(l,r(e-.09*t,.52,.7)));let c=1-r(Math.abs(s-.006*Math.sin(32*e)),.009,.029+.033*r(e,.56,.81));i.lerp(new g(16182236),r(t,.36,.435)*c*r(e,.49,.59))}n==="leg"&&i.lerp(new g(14063961),.91*(1-r(e,.41,.62)))}},ginger:{traits:"\u041D\u0430 3889 \u0438 3890 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u043E\u0442\u0432\u0451\u0440\u043D\u0443\u0442\u043E \u043D\u0430\u0440\u0443\u0436\u0443, \u043B\u0435\u0432\u043E\u0435 \u043D\u0438\u0436\u0435. \u041D\u0430 3893 \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0445\u0432\u043E\u0441\u0442\u0430 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E 3881.",skull:1.05,muzzle:.97,length:.96,earW:.91,earH:1.04,earSpread:.9,eyes:.98,chest:1,legs:1,body:1.045,iris:7946785,nose:2169884,photo:.63,ear:"rose",fur:.87,paint(s,e,t,n,i,r,o){if(n==="face"){let a=r(t,.005,.087);i.lerp(new g(13994566),.68*r(e,.03,.107)),i.lerp(new g(7684135),.85*a*o((s+.005-.04*e)/.014,(e-.098)/.063)),i.lerp(new g(9063462),.65*r(t,.143,.218)*r(e,-.068,-.014)),i.lerp(new g(15384964),.6*a*o((Math.abs(s)-.098)/.041,(e+.051)/.055)),i.lerp(new g(12952961),.72*r(t,.19,.24)*(1-r(e,-.088,-.049)))}if(n==="chin"&&i.lerp(new g(15784640),.84*r(t,.14,.24)),n==="ear"){let a=o((Math.abs(s)-.139-.28*e)/.02,(e-.082)/.062);i.lerp(new g(7617567),.86*a),i.lerp(new g(14992541),.76*(1-r(e,s<0?.035:.003,s<0?.062:.026)))}(n==="body"||n==="leg")&&(i.lerp(new g(13732419),.85*(1-r(e,.38,.76))),i.lerp(new g(14986601),.65*r(t,.33,.45)*o(s/.11,(e-.62)/.18))),n==="tail"&&i.lerp(new g(15844739),.92*r(e+.23*t,.59,.87))}},mars:{traits:"\u041D\u0430 3857 \u0438 3860 \u0431\u0435\u043B\u044B\u0439 \u043A\u0440\u0430\u043F \u0441\u043B\u0435\u0432\u0430 \u043D\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0435. \u041D\u0430 \u0432\u0438\u0434\u0435\u043E 4313 \u0431\u0435\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u043E \u043E\u0442 \u043F\u044F\u0442\u0435\u043D \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u0421\u043F\u0440\u0430\u0432\u0430 \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043E.",skull:.99,muzzle:1,length:1.03,earW:1.05,earH:.75,earSpread:1.07,eyes:.98,chest:.98,legs:1.065,body:1.02,iris:10313772,nose:1381913,photo:.43,ear:"drop",fur:.91,paint(s,e,t,n,i,r,o){if(n==="body"){let a=r(t,.311,.392),l=o((s+.012-.11*(e-.77))/.056,(e-.795)/.079),c=o((s-.079)/.067,(e-.536-.32*s)/.044),h=o((s+.079)/.065,(e-.533+.33*s)/.023),u=o((s+.083)/.054,(e-.524-.2*s)/.021),p=o((s+.052)/.024,(e-.589)/.036);i.lerp(new g(1710362),a),i.lerp(new g(16117989),a*r(Math.max(l,c,h,u,p),.16,.63))}if(n==="leg"){let a=(t>0?.083:.05)+.009*Math.sin(101*s+23*t);i.lerp(new g(16118501),1-r(e,a-.018,a+.014))}n==="face"&&(i.lerp(new g(1184277),.69*r(t,.102,.193)),i.lerp(new g(15065561),.94*o((s-.027)/.017,(t-.247)/.021)*r(e,-.026,.003)),i.lerp(new g(11314327),.39*r(t,.18,.27)*o((s-.055)/.033,(e+.087)/.02))),n==="chin"&&i.lerp(new g(14736079),.72*r(t,.215,.28)*(1-r(e,-.13,-.11)))}},alma:{traits:"\u0410\u043B\u044C\u043C\u0430 \u0441 \u0413\u0443\u0434\u0432\u0438\u043D\u043E\u043C, \u0432\u0438\u0434\u0435\u043E 894. \u041D\u0430 4251 \u0438 4259 \u0441\u0442\u043E\u044F\u0442 \u043E\u0431\u0430 \u0443\u0445\u0430. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A \u0441 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430, \u0440\u044B\u0436\u0438\u0435 \u0431\u0451\u0434\u0440\u0430 \u0438 \u043F\u044B\u0448\u043D\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.02,muzzle:.92,length:1.075,earW:1.1,earH:1.075,earSpread:1.09,eyes:.94,chest:1.055,legs:.97,body:1.06,iris:5255970,nose:2301471,photo:.54,ear:"prick",fur:1.22,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.012,.097);i.lerp(new g(13670748),.82*r(e,.02,.095)),i.lerp(new g(8671793),.78*l*o(s/.021,(e-.086)/.064)),i.lerp(new g(16180934),.89*l*o((a-.105)/.059,(e+.018)/.058)),i.lerp(new g(4207149),.81*l*o((a-.091)/.044,(e-.031)/.014)),i.lerp(new g(6444362),.72*r(t,.15,.289)*r(e,-.078,-.027))}if(n==="ear"&&(i.lerp(new g(5846823),.75*o((a-.144)/.027,(e-.152)/.065)),i.lerp(new g(14928546),.72*r(a,.157,.186))),n==="body"){let l=r(t+.024*Math.cos(43*s+29*e),.23,.41)*r(e,.39,.66);i.lerp(new g(1644827),.87*(1-r(t,.12,.27))*r(e,.45,.63)),i.lerp(new g(15586739),.92*l);let c=o((a-.081-.34*(e-.59))/.038,(e-.706)/.151);i.lerp(new g(4207403),l*c*(.7+.23*Math.sin(112*s+43*e)))}n==="leg"&&(i.lerp(new g(12814931),.92*(1-r(t,-.24,-.1))*r(e,.09,.28)*(1-r(e,.45,.65))),i.lerp(new g(16050125),.85*(1-r(e,.13,t>0?.48:.29)))),n==="tail"&&(i.lerp(new g(11828297),.93*(1-r(t,-.71,-.43))),i.lerp(new g(15124380),.84*(1-r(e+.16*t,.55,.68))))}},charlie:{traits:"\u0427\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0433\u0443\u0441\u0442\u044B\u0435 \u0431\u0440\u043E\u0432\u0438 \u043D\u0430 1956. \u0411\u043E\u0440\u043E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0441\u0431\u043E\u043A\u0443 \u043D\u0430 4247. \u0427\u0451\u0440\u043D\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442 \u043D\u0430 2567.",skull:1.04,muzzle:1.11,length:1.045,earW:1.07,earH:.79,earSpread:1,eyes:.97,chest:1.07,legs:.99,body:1.025,iris:5453351,nose:1776414,photo:.54,ear:"drop",fur:1.13,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.031,.115),c=o((a-.077)/.054,(e-.066+.29*(a-.07))/.023);i.lerp(new g(4341825),.71*c*l),i.lerp(new g(1118741),.72*o(s/.019,(e-.084)/.077)*l),i.lerp(new g(5325627),.55*r(t,.157,.239)*o((a-.057)/.04,(e+.076)/.038))}n==="chin"&&i.lerp(new g(4997179),(.53+.21*Math.cos(128*s+25*e))*r(t,.135,.229)),(n==="body"||n==="ear"||n==="leg")&&(i.lerp(new g(1250069),.75),n==="body"&&i.lerp(new g(3287334),.47*r(t,.332,.439)*o(s/.134,(e-.626)/.18)))}},tolik:{traits:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0432\u043E\u043B\u043E\u0441\u043A\u0438 \u043F\u043E\u0434 \u043D\u043E\u0441\u043E\u043C \u043D\u0430 \u0444\u043E\u0442\u043E 4374. \u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0436\u0438\u0432\u043E\u0442\u0430 \u043D\u0430 3579.",skull:1.04,muzzle:.98,length:.95,earW:1.17,earH:1.05,earSpread:1.1,eyes:1.04,chest:1,legs:.95,body:.96,iris:5255207,nose:2170400,photo:.34,ear:"drop",fur:.82,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.033,.115);i.lerp(new g(1118227),.82*l*o((a-.074)/.051,(e-.035)/.047)),i.lerp(new g(4144187),.44*l*o(s/.053,(e-.066)/.11)),i.lerp(new g(10064522),.36*r(t,.188,.29)*o((a-.042)/.036,(e+.089)/.024))}n==="chin"&&i.lerp(new g(10393742),.42*r(t,.205,.29)),n==="body"&&i.lerp(new g(12168348),.7*r(t,.37,.45)*o(s/.061,(e-.559)/.016)),n==="ear"&&i.lerp(new g(3157808),.52*(1-r(e,-.04,.132)))}}},hg={stanley:{traits:"3288, 3289, 3293 \u0438 3508. \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0443\u0448\u0435\u0439, \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u0441\u0435\u0434\u044B\u0435 \u0449\u0451\u043A\u0438. \u041D\u0430 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u043B\u0430\u043F\u0435 \u0431\u0435\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0432\u044B\u0448\u0435.",skull:1.02,muzzle:.94,length:1.11,earW:1.04,earH:.82,earSpread:1.03,eyes:.98,chest:1.04,legs:1.04,body:1.06,iris:6305828,nose:1776416,photo:.22,ear:"prick",fur:1.14,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.012,.091);i.lerp(new g(1118230),.98*r(e,-.031,.02));let c=o((a-.063)/.044,(e-.066+.39*(a-.063))/.029);i.lerp(new g(13865298),.92*c*l),i.lerp(new g(14066028),.79*o((a-.093)/.052,(e+.012)/.035)*l),i.lerp(new g(15590614),.94*r(a,.048,.095)*(1-r(e,-.057,-.009))),i.lerp(new g(2367782),.96*r(t,.104,.21)*o(s/(.029+.047*r(t,.153,.245)),(e+.013)/.071)),i.lerp(new g(12236207),.71*o((a-.061)/.039,(e+.078)/.025)*r(t,.188,.24))}if(n==="chin"&&i.lerp(new g(12499377),.83*r(t,.135,.234)),n==="ear"){i.lerp(new g(1973020),.78);let l=o((a-.13)/.048,(e-.145)/.068)*r(t,-.062,-.035);i.lerp(new g(14393232),.62*l)}if(n==="body"){i.lerp(new g(1776416),.97*r(e,.357,.54));let l=o(s/.077,(e-.828)/.083),c=o(s/.116,(e-.478+.33*a)/.137);i.lerp(new g(15656923),.96*r(t,.254,.41)*Math.max(l,c))}if(n==="leg"){let l=s<0;i.lerp(new g(2565414),.92*r(e,.314,.54)),i.lerp(new g(12552282),.9*(1-r(e,.25,.44)));let c=t>0?l?.32:.094:l?.25:.12;i.lerp(new g(15854562),.97*(1-r(e+.011*Math.sin(52*s+22*t),c-.044,c+.042)))}n==="tail"&&i.lerp(new g(6906201),.68*(1-r(e,.575,.7))*r(-t,.427,.64))}},simon:{traits:"2544, 2546 \u0438 2549. \u0421\u0442\u043E\u044F\u0447\u0438\u0435 \u0440\u044B\u0436\u0435\u0432\u0430\u0442\u044B\u0435 \u0443\u0448\u0438, \u0440\u043E\u0437\u043E\u0432\u044B\u0439 \u043D\u043E\u0441 \u0438 \u0431\u0435\u043B\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u041F\u0430\u043B\u0435\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0435 \u0438 \u0431\u0435\u0434\u0440\u0435, \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:.97,muzzle:.91,length:1.09,earW:1.1,earH:1.11,earSpread:1.08,eyes:.95,chest:.99,legs:1.05,body:1.02,iris:7947814,nose:11630964,photo:.84,ear:"prick",fur:1.32,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new g(16776436),.84);let l=o((a-.078)/.038,(e-.068)/.051),c=o((a-.121)/.044,(e-.058)/.056);i.lerp(new g(14653790),.94*Math.max(l,c)*r(t,-.12,.049)),i.lerp(new g(15127752),.54*o(s/.068,(e+.015)/.052)*r(t,.205,.28))}if(n==="ear"&&(i.lerp(new g(14195037),.91*r(e,.051,.172)),i.lerp(new g(14065806),.92*o((a-.138)/.053,(e-.17)/.076)*r(t,-.056,-.033)),i.lerp(new g(16773079),.68*(1-r(e,.056,.124)))),n==="body"||n==="leg"){let l=.012*Math.sin(63*t+19*s)*Math.cos(57*e),c=o((t-.125-.39*(e-.74))/.077,(e+l-.738)/.118),h=o((t+.354+.28*(e-.62))/.102,(e+l-.598)/.159);i.lerp(new g(16776435),.79),i.lerp(new g(14790004),(s>0?.89:.62)*Math.max(c,h)),n==="leg"&&i.lerp(new g(15784388),.52*(1-r(e,.041,.107)))}n==="tail"&&(i.lerp(new g(16775660),.84),i.lerp(new g(15651757),.62*(1-r(-t,.417,.541)))),n==="chin"&&i.lerp(new g(16775663),.8*(1-r(e,-.126,-.106)))}},freesia:{traits:"3474\u20133477. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043B\u0431\u0443, \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445 \u0438 \u0433\u043E\u0440\u043B\u0435. \u0421\u043F\u0438\u043D\u0430 \u0441 \u0440\u044B\u0436\u0438\u043C \u043F\u043E\u0434\u0448\u0451\u0440\u0441\u0442\u043A\u043E\u043C, \u043B\u0430\u043F\u044B \u0440\u044B\u0436\u0438\u0435 \u0434\u043E \u043F\u0430\u043B\u044C\u0446\u0435\u0432.",skull:1.06,muzzle:1.02,length:.98,earW:1.05,earH:.96,earSpread:1.14,eyes:1.03,chest:1.08,legs:.97,body:1.025,iris:8803631,nose:1644570,photo:.69,ear:"fold",fur:1.27,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.031,.076);i.lerp(new g(1775381),.98*r(e,-.054,.051)),i.lerp(new g(10840375),.77*o((a-.061)/.041,(e-.06+.42*(a-.061))/.033)*l),i.lerp(new g(12814929),.89*o((a-.108)/.055,(e+.049-.32*(a-.1))/.052)),i.lerp(new g(4468776),.84*o((a-.08)/.026,(e+.002)/.049)*l),i.lerp(new g(2169883),.92*o(s/.022,(e-.095)/.09)*l),i.lerp(new g(3483171),.94*r(t,.113,.202)),i.lerp(new g(2629147),.75*r(t,.225,.298)*(1-r(e,-.074,-.021)))}if(n==="ear"&&i.lerp(new g(2431511),.86*(1-r(e,.051,.15))),n==="chin"&&i.lerp(new g(4272939),.89),n==="body"||n==="leg"){let l=.5+.5*Math.sin(104*t+68*e+21*s)*Math.sin(79*e-36*t),c=r(e-.12*t+.035*l,.372,.606);i.lerp(new g(10118715),.91),i.lerp(new g(1512726),(.99-.11*l)*c),n==="body"?(i.lerp(new g(3680545),.76*o((t-.264)/.068,(e-.721)/.176)),i.lerp(new g(13802081),.89*r(t,.338,.478)*o(s/.095,(e-.771)/.135))):i.lerp(new g(8998956),.72*(1-r(e,.061,.215)))}n==="tail"&&i.lerp(new g(2301726),.85*r(-t,.428,.706))}},gelya:{traits:"565, 566 \u0438 3478\u20133480. \u0428\u0438\u0440\u043E\u043A\u0430\u044F \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430, \u043C\u044F\u0433\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0433\u0443\u0431. \u0413\u0440\u0443\u0434\u044C \u0438 \u043D\u0438\u0437 \u0445\u0432\u043E\u0441\u0442\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u0441\u043F\u0438\u043D\u044B.",skull:1.07,muzzle:1.12,length:1.02,earW:1.04,earH:1.07,earSpread:.98,eyes:.96,chest:1.055,legs:.98,body:1.045,iris:5255457,nose:1644827,photo:.35,ear:"drop",fur:1.19,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new g(15123864),.8),i.lerp(new g(16048062),.87*o((a-.095)/.073,(e+.044)/.066)),i.lerp(new g(12488799),.46*o((a-.086)/.043,(e-.063)/.025)*r(t,.02,.092)),i.lerp(new g(16246221),.82*r(t,.142,.222));let l=o((a-.053)/.039,(e+.09-.18*(a-.05))/.017);i.lerp(new g(3681061),.94*l*r(t,.135,.192))}n==="chin"&&i.lerp(new g(3746856),.93*r(e,-.134,-.102)),n==="ear"&&(i.lerp(new g(11830356),.82),i.lerp(new g(15057559),.84*r(e,-.013,.129))),(n==="body"||n==="leg")&&(i.lerp(new g(13606245),.86),i.lerp(new g(15583635),.73*(1-r(e,.349,.712))),n==="body"?(i.lerp(new g(15981754),.83*r(t,.271,.451)*(1-r(a,.04,.161))),i.lerp(new g(16772046),.63*(1-r(e,.339,.451)))):i.lerp(new g(12290136),.78*(1-r(e,.091,.34)))),n==="tail"&&i.lerp(new g(15979689),.77*(1-r(e,.48,.631)))}},milly:{traits:"4273, 2932, 895 \u0438 948. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0438 \u0443\u0448\u0430\u0445, \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u0440\u044F\u0434\u0438 \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445. \u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.03,muzzle:.91,length:1.065,earW:1.19,earH:1.1,earSpread:1.14,eyes:1.055,chest:1.06,legs:.98,body:1.015,iris:8472357,nose:1644828,photo:.43,ear:"fold",fur:1.16,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new g(2170656),.87),i.lerp(new g(8614754),.55*o((a-.096)/.042,(e+.019)/.052)*r(t,.023,.099)),i.lerp(new g(1184277),.84*o((a-.073)/.044,(e-.034)/.039)*r(t,.023,.099)),i.lerp(new g(7628638),.62*o(s/.041,(e-.039)/.09)*r(t,.064,.148)),i.lerp(new g(1644828),.87*r(t,.175,.273))),n==="ear"&&i.lerp(new g(5983813),.59*r(a,.127,.218)),n==="chin"&&i.lerp(new g(2499624),.87),n==="body"||n==="tail"||n==="leg"){let l=Math.sin(58*t+38*e+3*Math.sin(47*s))*Math.cos(57*e-18*t);i.lerp(new g(1842208),.92),i.lerp(new g(5457732),(.27+.22*l)*r(e,.34,.648)),n==="body"&&i.lerp(new g(1315864),.72*r(t,.218,.441)*(1-r(e,.48,.744))),n==="leg"&&i.lerp(new g(3157296),.53*(1-r(e,.058,.197)))}}}},ug={adel:{traits:"4023, 4027 \u0438 \u0432\u0438\u0434\u0435\u043E 4031. \u0423\u0437\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0441\u0435\u0434\u0438\u043D\u0430 \u043F\u043E \u043E\u0431\u0435\u0438\u043C \u0441\u0442\u043E\u0440\u043E\u043D\u0430\u043C \u043C\u043E\u0440\u0434\u044B, \u0431\u0435\u043B\u0430\u044F \u0448\u0435\u044F \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0431\u0435\u043B\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.09,muzzle:1.18,length:.84,earW:.77,earH:.82,earSpread:.78,eyes:.96,chest:1.09,legs:.97,body:1,iris:4795425,nose:1446935,photo:.71,ear:"prick",fur:.87,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new g(3618619),.92),i.lerp(new g(1184278),.94*o((a-.061)/.041,(e-.045)/.057)*r(t,.016,.095)),i.lerp(new g(6776167),.57*o(s/.04,(e-.024)/.085)*r(t,.058,.17)),i.lerp(new g(11841449),.48*o(s/.035,(t-.213)/.017)*r(e,-.04,.002));let l=r(t,.156,.23)*(1-r(e+.004*Math.sin(185*t),-.097,-.037));i.lerp(new g(14999254),l*(.63+.36*r(a,.013,.067)))}if(n==="chin"&&i.lerp(new g(12828346),.79*r(t,.166,.243)*(1-r(e,-.129,-.106))),n==="ear"&&i.lerp(new g(1644828),.46+.47*r(e,.124,.211)),n==="body"){let l=r(e,.66,.79)*r(t+.019*Math.sin(s*31),.209,.278),c=r(t,.258,.407)*(1-r(a,.102,.164));i.lerp(new g(2105382),.98),i.lerp(new g(16051944),Math.max(l,c))}if(n==="leg"){let l=t>0?.36+.08*(t-.25):.089;i.lerp(new g(2302502),.98),i.lerp(new g(15920872),1-r(e+.009*Math.sin(57*s+32*t),l-.028,l+.028))}n==="tail"&&i.lerp(new g(2302502),.79)}},dimon:{traits:"4033, 4034, 4038 \u0438 \u0432\u0438\u0434\u0435\u043E 4041. \u0421\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430 \u043B\u0431\u0443, \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u0430\u0441\u043A\u0430 \u0441 \u0431\u0435\u043B\u044B\u043C \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043A\u043E\u043C. \u0423\u0448\u0438 \u0441\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",skull:1.14,muzzle:1.27,length:.78,earW:1.07,earH:1.02,earSpread:1.18,eyes:1.01,chest:1.12,legs:.96,body:1.01,iris:10771239,nose:1578265,photo:.79,ear:"rose",fur:.92,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.005,.089);i.lerp(new g(14132851),.92);let c=o((a-.009-.11*e-.004*Math.sin(75*e))/.012,(e-.105)/.059),h=o((a-.049-.3*(e-.084))/.012,(e-.099)/.068);i.lerp(new g(4993057),.85*Math.max(c,h)*l),i.lerp(new g(3548704),.94*l*o((a-.075+.38*(e-.025))/.031,(e-.042)/.052)),i.lerp(new g(3353128),.96*r(t-.34*e,.134,.21)),i.lerp(new g(15062725),.76*o(s/.012,(t-.202)/.017)*r(e,-.03,.004))}if(n==="chin"&&(i.lerp(new g(2170397),.97),i.lerp(new g(16116703),.95*r(t,.166,.223)*(1-r(a,.022,.052))*(1-r(e,-.128,-.102)))),n==="ear"&&(i.lerp(new g(12685411),.82),i.lerp(new g(6437174),.88*o((a-.163)/.047,(e-.106)/.047)*r(t,-.057,.008))),n==="body"){i.lerp(new g(9856834),.65*r(e,.654,.81)*(1-r(t,.086,.319)));let l=r(t,.295,.413)*(1-r(a,.095,.154));i.lerp(new g(16774631),l)}n==="leg"&&(i.lerp(new g(12882273),.94*(1-r(e,.375,.63))),i.lerp(new g(16445666),1-r(e,t>0?.092:.056,t>0?.155:.097))),n==="tail"&&i.lerp(new g(12618843),.84*r(-t,.45,.69))}},veterok:{traits:"3388, 3389 \u0438 3392. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043B\u043E\u0431, \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0433\u043E\u043B\u043A\u0438 \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u0440\u043E\u0432\u0430\u0442\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0441\u0433\u0438\u0431\u0430\u0435\u0442 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E. \u0425\u0432\u043E\u0441\u0442 \u043F\u043E\u0434\u043D\u044F\u0442 \u043A\u0440\u044E\u0447\u043A\u043E\u043C.",skull:.97,muzzle:.93,length:1.05,earW:1.04,earH:1.14,earSpread:1.12,eyes:.97,chest:.98,legs:1.04,body:1.06,iris:6306341,nose:2301990,photo:.45,ear:"prick",fur:1.04,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.014,.099);i.lerp(new g(16050125),.85*r(e,.035,.126)),i.lerp(new g(13149561),.68*o(s/.042,(e-.039)/.056)*l),i.lerp(new g(5390907),.87*l*o((a-.069)/.037,(e-.019)/.039)),i.lerp(new g(16772557),.73*o((a-.106)/.047,(e+.032)/.029)*l),i.lerp(new g(4997952),.88*r(t,.17,.312))}n==="chin"&&i.lerp(new g(5719098),.87*r(t,.125,.25)),n==="ear"&&(i.lerp(new g(15058846),.7),i.lerp(new g(9857363),.72*o((a-.153)/.042,(e-.16)/.079)*r(t,-.062,-.026))),n==="body"&&(i.lerp(new g(11900788),.54*r(e,.58,.797)*(1-r(t,.13,.34))),i.lerp(new g(15785406),.81*r(t,.249,.404))),n==="leg"&&i.lerp(new g(14599068),.91*(1-r(e,.38,.69))),n==="tail"&&i.lerp(new g(10782309),.74*r(e,.77,.94)*r(-t,.47,.628))}},rudik:{traits:"3401, 3404, 3405 \u0438 3407. \u0423\u0448\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0440\u044B\u0436\u0438\u0435 \u0449\u0451\u043A\u0438, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u043A\u0440\u0430\u043F \u043D\u0430 \u043B\u0430\u043F\u0430\u0445, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0438\u0441\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u0430. \u041D\u0430 3404 \u043C\u043E\u0440\u0434\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430.",skull:.94,muzzle:.89,length:1.13,earW:1.06,earH:1.03,earSpread:1.43,eyes:.96,chest:.97,legs:1.08,body:1.035,iris:7816229,nose:1447193,photo:0,ear:"prick",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new g(5324853),.92);let l=r(t,-.027,.073);i.lerp(new g(3353128),.92*l*o((a-.071)/.053,(e-.017)/.045)),i.lerp(new g(11894096),.81*l*o((a-.059)/.033,(e-.062)/.023)),i.lerp(new g(14198129),.96*l*(1-r(e+.14*t,-.026,.018))),i.lerp(new g(3156523),.95*l*(1-r(a,.011,.036+.05*t))*r(e,-.062,.019)),i.lerp(new g(3945521),.87*r(t,.247,.322))}if(n==="chin"&&i.lerp(new g(12554858),.72*(1-r(t,.166,.303))),n==="ear"&&(i.lerp(new g(3944492),.88),i.lerp(new g(11830899),.88*o((a-.139-.61*(e-.132))/.049,(e-.159)/.068)*r(t,-.066,-.03))),n==="body"){let l=.43+.027*Math.sin(17*t+6*s)+.105*r(t,.102,.293);i.lerp(new g(3813936),.95*r(e,l-.047,l+.067)),i.lerp(new g(16248547),Math.max(1-r(e,l-.067,l),r(t,.248,.391)*(1-r(a,.118,.165))))}if(n==="leg"){let l=t>0?.484+.58*(t-.22):.455+.43*(t+.313),c=r(Math.sin(131*s+66*t)*Math.cos(99*e+39*s),.55,.97);i.lerp(new g(4470834),.93),i.lerp(new g(16249065),1-r(e,l-.036,l+.022)),i.lerp(new g(8871493),.61*c*(1-r(e,.16,.383)))}n==="tail"&&i.lerp(new g(15524042),.98*r(-t,.513,.69))}},roy:{traits:"2969, 3310 \u0438 3311. \u0422\u0451\u043C\u043D\u044B\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0443 \u0433\u043B\u0430\u0437, \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0433\u0430\u043B\u0441\u0442\u0443\u043A \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u041B\u0435\u0432\u0430\u044F \u043F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043B\u0430\u043F\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u043F\u0440\u0430\u0432\u043E\u0439.",skull:1.01,muzzle:.98,length:1.01,earW:1.02,earH:1.07,earSpread:1.02,eyes:1.02,chest:1,legs:1,body:1.025,iris:6766890,nose:1775382,photo:.34,ear:"fold",fur:.91,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new g(13804141),.94);let l=r(t,.016,.098),c=.072-.4*(e-.028);i.lerp(new g(2432284),.98*l*o((a-c)/(.016+.026*(1-r(e,.021,.078))),(e-.042)/.054)),i.lerp(new g(8739127),.56*l*o(s/.018,(e-.093)/.045)),i.lerp(new g(15783083),.82*l*o((a-.114)/.052,(e+.069)/.046)),i.lerp(new g(3352869),.96*Math.max(r(t,.127,.242),l*o((a-.093)/.043,(e+.036)/.027)))}if(n==="chin"&&i.lerp(new g(15851463),.94*r(t,.177,.288)*(1-r(e,-.13,-.11))),n==="ear"&&(i.lerp(new g(3154720),.93),i.lerp(new g(8871997),.82*o((a-.11)/.058,(e-.132)/.038))),n==="body"){let l=r(e+.023*Math.sin(13*t),.487,.617)*(1-r(t,.076,.31));i.lerp(new g(3485226),.92*l);let c=.029+.041*o((e-.542)/.085,0);i.lerp(new g(16378058),r(t,.325,.41)*(1-r(a,c*.54,c+.019)))}if(n==="leg"){let l=t>0?s>0?.337:.092:.161;i.lerp(new g(12816219),.92*(1-r(e,.31,.565))),i.lerp(new g(15785152),.95*(1-r(e,l-.042,l+.042)))}n==="tail"&&i.lerp(new g(12026453),.91*r(-t,.46,.59))}}},fg={vincent:{traits:"3408, 3410, 3411, 3413. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0439 \u043B\u043E\u0431, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0434\u0443\u0433\u0438 \u043D\u0430\u0434 \u0443\u0437\u043A\u0438\u043C\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0438 \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u043A\u0430. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445.",skull:1.04,muzzle:.98,length:1.13,earW:1.01,earH:1.04,earSpread:1.19,eyes:.94,chest:1.04,legs:1.06,body:1.09,iris:6569513,nose:1513244,photo:.49,ear:"prick",fur:1.2,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.04,.086);i.lerp(new g(4539466),.84),i.lerp(new g(12631738),.9*r(e,.042,.149));let c=o((a-.065)/.056,(e-.063+.42*(a-.065))/.023);i.lerp(new g(14999510),.9*c*l),i.lerp(new g(10394263),.88*o((a-.124)/.039,(e+.012)/.072)),i.lerp(new g(2631471),.88*o(s/.024,(e-.031)/.066)*l),i.lerp(new g(1579296),.85*o((a-.079)/.052,(e-.038+.27*(a-.079))/.013)*l),i.lerp(new g(2565678),.99*r(t,.104,.191)),i.lerp(new g(14998989),.93*c*l),i.lerp(new g(1118486),.92*r(t,.165,.26)*(1-r(e,-.087,-.048)))}if(n==="chin"&&i.lerp(new g(2236709),.95),n==="ear"&&(i.lerp(new g(3157296),.81),i.lerp(new g(10054756),.8*o((a-.139)/.047,(e-.15)/.086)*r(t,-.065,-.031))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(61*e-33*t+18*s)*Math.cos(73*t+39*s);i.lerp(new g(9934229),.84),i.lerp(new g(3749950),(.59+.36*l)*r(e,.45,.77)),i.lerp(new g(2368555),.86*o((t-.183-.46*(e-.66))/.076,(e-.643)/.227)),i.lerp(new g(12565168),.78*o((t-.397)/.13,(e-.798)/.084)),n==="leg"&&i.lerp(new g(15328991),.95*(1-r(e,.088,.192)))}n==="tail"&&(i.lerp(new g(10920090),.81*(1-r(e+.47*-t,.849,.934))),i.lerp(new g(1908003),.9*r(-t,.71,.874)))}},shannon:{traits:"3362, 3364\u20133367, 3369. \u0417\u0430\u0433\u043D\u0443\u0442\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438 \u0443\u0448\u0435\u0439, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043E\u0432\u0430\u043B\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u0442\u0451\u043C\u043D\u044B\u0445 \u0433\u043B\u0430\u0437 \u0438 \u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043D\u043E\u0441\u043A\u0438.",skull:.97,muzzle:.91,length:1.07,earW:1.04,earH:.8,earSpread:1.02,eyes:1.08,chest:.94,legs:1.06,body:1.04,iris:5781029,nose:1381399,photo:.65,ear:"prick",fur:1.03,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.023,.074);i.lerp(new g(4802121),.84),i.lerp(new g(11182491),.63*o(s/.071,(e-.121)/.058)),i.lerp(new g(12431005),.76*o((a-.115)/.046,(e+.039)/.058));let c=o((a-.074)/.043,(e-.031+.29*(a-.074))/.049);i.lerp(new g(15851464),.99*l*c),i.lerp(new g(2170401),.88*o((a-.081)/.05,(e-.045-.15*(a-.081))/.012)*l),i.lerp(new g(2433830),.93*o(s/(.018+.032*r(t,.113,.191)),(e-.026)/.089)*l),i.lerp(new g(2697003),.98*r(t,.132,.209)),i.lerp(new g(1381399),.83*r(t,.18,.251)*(1-r(e,-.079,-.027)))}if(n==="ear"&&(i.lerp(new g(3353127),.8),i.lerp(new g(10645593),.87*o((a-.135)/.05,(e-.14)/.052)*r(t,-.062,-.023)),i.lerp(new g(6574154),.77*r(e,.176,.208))),n==="chin"&&i.lerp(new g(2697002),.92*r(t,.095,.163)),n==="body"||n==="leg"){let l=.5+.5*Math.cos(e*82+t*38)*Math.sin(t*61-s*59);i.lerp(new g(10853521),.73),i.lerp(new g(2960432),(.98-.25*l)*r(e+.029*l-.13*t,.457,.65)),i.lerp(new g(14929846),.89*o((e-.783-.4*(t-.351))/.096,(t-.374)/.142)),n==="leg"&&i.lerp(new g(15787220),.96*(1-r(e+.01*Math.sin(t*55),.123,t>0?.266:.194)))}n==="tail"&&i.lerp(new g(9603457),.66*(1-r(e+.49*-t,.838,.924))*(1-r(-t,.69,.8)))}},ember:{traits:"3393, 3396\u20133398. \u041F\u044B\u0448\u043D\u044B\u0435 \u0442\u0451\u043C\u043D\u044B\u0435 \u0449\u0451\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0438\u0437 \u043C\u043E\u0440\u0434\u044B, \u0440\u044B\u0436\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u044F\u0442\u043D\u043E \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:1.12,muzzle:.93,length:1.04,earW:1.07,earH:.93,earSpread:1.25,eyes:1.04,chest:1.09,legs:.96,body:1.05,iris:9588777,nose:2366748,photo:.52,ear:"prick",fur:1.38,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.037,.089);i.lerp(new g(2367781),.95),i.lerp(new g(9206898),.62*o((a-.119)/.045,(e+.012-.51*(a-.119))/.029)),i.lerp(new g(15122321),.91*l*o((a-.064)/.037,(e-.039+.36*(a-.064))/.051)),i.lerp(new g(3350557),.85*l*o((a-.081)/.044,(e-.035-.29*(a-.081))/.014)),i.lerp(new g(1644573),.89*l*o(s/.019,(e-.076)/.078)),i.lerp(new g(6965302),.92*r(t,.127,.209)),i.lerp(new g(15785406),.92*r(a,.022,.069)*(1-r(e,-.082,-.012))*r(t,.076,.155)),i.lerp(new g(3548968),.83*o(s/.047,(e+.023)/.048)*r(t,.16,.265))}if(n==="chin"&&i.lerp(new g(15060920),.94),n==="ear"&&(i.lerp(new g(3154467),.81),i.lerp(new g(13736803),.88*o((a-.139)/.055,(e-.143)/.067)*r(t,-.062,-.028))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(62*e+53*t)*Math.cos(37*s-38*t+21*e);i.lerp(new g(2170659),.92),i.lerp(new g(9466460),(.15+.46*l)*o((e-.56)/.228,(t+.18)/.5)),i.lerp(new g(11766114),(.31+.48*l)*o((e-.769)/.082,(t-.391)/.16)),i.lerp(new g(15849137),.92*o(s/.046,(e-.468)/.053)*r(t,.351,.42)),n==="leg"&&i.lerp(new g(13933150),.96*(1-r(e,.231,.394)))}n==="tail"&&i.lerp(new g(9859670),.7*(1-r(e-.43*t,.83,.917)))}},gladiolus:{traits:"67, 3470\u20133473. \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0432\u0438\u0441\u043A\u0430\u043C, \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0431\u043E\u0440\u043E\u0434\u0430 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u043B\u0435\u0432\u044B\u043C\u0438 \u0431\u043E\u043A\u0430\u043C\u0438.",skull:1.08,muzzle:1.08,length:1.05,earW:.87,earH:.91,earSpread:.98,eyes:.97,chest:1.12,legs:1.01,body:1.12,iris:6305055,nose:1512982,photo:.74,ear:"fold",fur:1.22,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.026,.091);i.lerp(new g(11764301),.92),i.lerp(new g(6109472),.88*o(s/.019,(e-.114)/.078)),i.lerp(new g(5059878),.89*r(a,.097,.149)*r(e,.019,.082)),i.lerp(new g(14793089),.93*o((a-.097)/.064,(e+.028)/.054)),i.lerp(new g(14397300),.81*o((a-.067)/.051,(e-.066)/.029)*l);let c=o((a-.073)/.039,(e-.025-.24*(a-.073))/.024),h=o((a-.118)/.051,(e-.026+.1*(a-.118))/.008);i.lerp(new g(2496785),.98*Math.max(c,h)*r(t,.009,.078)),i.lerp(new g(7492405),.83*r(t,.142,.252)*o(s/.034,(e+.017)/.079)),i.lerp(new g(2958881),.94*r(t,.221,.313))}if(n==="chin"&&i.lerp(new g(9007187),.78*r(t,.114,.241)),n==="ear"&&(i.lerp(new g(4270103),.94),i.lerp(new g(9921329),.83*r(e,.062,.16))),n==="body"||n==="leg"){let l=.5+.5*Math.cos(56*e-29*s)*Math.sin(66*t+21*e);i.lerp(new g(12817760),.85),i.lerp(new g(3748394),(.97-.31*l)*r(e-.19*t+.046*l,.458,.672)),i.lerp(new g(14336667),.92*r(t,.239,.441)),n==="leg"&&i.lerp(new g(12949857),.94*(1-r(e,.25,.48)))}n==="tail"&&(i.lerp(new g(5522486),.91),i.lerp(new g(13937264),.9*r(e,.784,.97)))}},johnny:{traits:"3453, 3455, 3456 \u0438 3459. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043B\u0438\u043D \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0441\u043A\u0443\u043B\u044B.",skull:1.01,muzzle:.98,length:1.16,earW:1.06,earH:1.08,earSpread:.97,eyes:.93,chest:1.06,legs:1.04,body:1.03,iris:5846816,nose:1644828,photo:.8,ear:"prick",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.021,.096);i.lerp(new g(12618843),.91);let c=r(e+.48*Math.max(0,a-.063),.041,.097);i.lerp(new g(1843242),.99*c),i.lerp(new g(15384728),.94*o((a-.061)/.044,(e-.064+.39*(a-.061))/.036)*l),i.lerp(new g(1381916),.99*o(s/.015,(e-.078)/.065)*l),i.lerp(new g(15056017),.9*o((a-.122)/.047,(e+.012)/.053)),i.lerp(new g(1842210),.95*o((a-.084)/.057,(e-.029-.12*(a-.084))/.02)*l),i.lerp(new g(3552058),.97*r(t,.113,.19)),i.lerp(new g(15847852),.93*o((a-.06)/.037,(e-.065+.35*(a-.06))/.023)*l),i.lerp(new g(1776160),.97*r(t,.174,.259)*(1-r(e,-.086,-.043)))}if(n==="chin"&&i.lerp(new g(2564903),.87*r(t,.103,.19)),n==="ear"){i.lerp(new g(10050612),.85);let l=o((a-.127)/.049,(e-.181)/.098)*r(t,-.073,-.031);i.lerp(new g(3941158),.97*l),i.lerp(new g(2038556),.76*r(e,.197,.278))}if(n==="body"||n==="leg"){i.lerp(new g(13671785),.85);let l=r(e-.19*t+.019*Math.cos(31*t+15*e),.391,.543);i.lerp(new g(1909033),.98*l),i.lerp(new g(14860692),.88*o((e-.754+.49*a)/.078,(t-.414)/.158)),i.lerp(new g(15783601),.87*o(s/.09,(e-.479)/.091)*r(t,.328,.405)),n==="leg"&&i.lerp(new g(14859406),.87*(1-r(e,.133,.322)))}n==="tail"&&i.lerp(new g(14134907),.76*(1-r(e+.36*-t,.81,1.01)))}}},dg={bublik:{traits:"2528 \u0438 2530. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0442\u043E\u0438\u0442, \u043B\u0435\u0432\u043E\u0435 \u0441\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0422\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0443\u0448\u0430\u043C, \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:.97,muzzle:.93,length:1.04,earW:1.07,earH:1.04,earSpread:1.14,eyes:1.02,chest:.92,legs:1.05,body:1.03,iris:8999725,nose:1907488,photo:.45,ear:"fold",fur:1.12,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.067,.065);i.lerp(new g(4273973),.95),i.lerp(new g(14326625),l*(1-r(e,.052,.145))),i.lerp(new g(15580291),.77*o((a-.093)/.066,(e+.041)/.048)*l);let c=o((e-.026+.24*(a-.073))/.012,(a-.103)/.063),h=o(s/(.01+.23*Math.max(0,e)),(e-.09)/.063);i.lerp(new g(2432542),.89*Math.max(c,h)*l),i.lerp(new g(8543296),.7*o(s/.043,(t-.211)/.072)*r(e,-.045,.003));let u=o((e+.075-.34*(.25-t))/.02,(t-.195)/.061);i.lerp(new g(3156267),.92*Math.max(u,r(t,.222,.298)))}if(n==="chin"&&i.lerp(new g(3024164),r(t,.168,.261)),n==="ear"){i.lerp(new g(3155238),.84);let l=s<0?o((a-.151)/.041,(e-.177)/.057):o((a-.132)/.049,(e-.134)/.043);i.lerp(new g(12356445),.88*l)}if(n==="body"){let l=.485+.07*Math.sin(10*t)+.014*Math.cos(52*t+9*s),c=r(t,.254,.413),h=e-.87*a,u=o((h-.63)/.063,0)+.72*o((h-.496)/.026,0);i.lerp(new g(12882788),.93),i.lerp(new g(3419177),.96*Math.max(r(e,l-.054,l+.13)*(1-c),Math.min(1,u)*c)),i.lerp(new g(16182236),.96*c*o(s/.037,(e-.427)/.063))}n==="leg"&&(i.lerp(new g(14001005),.95),i.lerp(new g(4668210),.92*r(e+.25*t,.378,.679))),n==="tail"&&i.lerp(new g(14003324),.74*r(-t,.495,.656)*(1-r(e,.82,.993)))}},lilu:{traits:"1382, 1384 \u0438 1385. \u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438 \u043D\u0430\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430 \u0438 \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u041D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0447\u0451\u0440\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E.",skull:1.02,muzzle:1.06,length:.98,earW:1.2,earH:1.04,earSpread:1.19,eyes:1.08,chest:1.02,legs:1.02,body:1.02,iris:7882016,nose:1644315,photo:.73,ear:"prick",fur:1.23,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.016,.087);i.lerp(new g(14001522),.96),i.lerp(new g(16049873),.98*(1-r(e,-.067,.014))*r(a,.037,.106));let c=o((a-.055+.29*(e-.055))/.018,(e-.052)/.032),h=o((e-.03+.2*(a-.073))/.014,(a-.078)/.044);i.lerp(new g(3943206),.98*l*Math.max(c,h));let u=r(t-.39*e,.112,.209),p=o((a-.078)/.031,(e+.046)/.039)*l;i.lerp(new g(2104866),Math.max(u,.97*p))}if(n==="chin"&&i.lerp(new g(2170144),.97*r(t,.121,.189)),n==="ear"){i.lerp(new g(9200714),.88);let l=.148+.61*(e-.128);i.lerp(new g(14992575),.87*o((a-l)/.053,(e-.172)/.081)*r(t,-.089,-.035))}if(n==="body"){i.lerp(new g(13935214),.93);let l=r(e+.032*Math.sin(15*t),.391,.557)*(1-r(t,.023,.274));i.lerp(new g(2104865),.98*l);let c=Math.max(1-r(e,.35,.437),r(t,.278,.449)*(1-r(a,.071,.149)));i.lerp(new g(16775404),.98*c)}n==="leg"&&(i.lerp(new g(14528383),.97),i.lerp(new g(16775145),.94*Math.max(1-r(e,.093,.184),1-r(a,.049,.097)))),n==="tail"&&(i.lerp(new g(3484198),.94),i.lerp(new g(16379612),.99*Math.max(r(-t,.71,.83),1-r(e,.448,.62))))}},judy:{traits:"2361 \u0438 2367\u20132369. \u041C\u044F\u0433\u043A\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0435\u043A\u0438 \u0438 \u0443\u0433\u043E\u043B\u043A\u0438 \u043F\u0430\u0441\u0442\u0438. \u0411\u0435\u043B\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u043F\u0430\u043B\u044C\u0446\u0430\u0445 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0445 \u043B\u0430\u043F \u0438 \u043A\u043E\u043D\u0446\u0435 \u0445\u0432\u043E\u0441\u0442\u0430.",skull:.98,muzzle:.93,length:1.08,earW:.94,earH:.83,earSpread:.91,eyes:1.04,chest:1.04,legs:.97,body:1.045,iris:5516314,nose:1644058,photo:.47,ear:"fold",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.065,.055);i.lerp(new g(5849651),.94),i.lerp(new g(13142355),l*(1-r(e,.075,.155))),i.lerp(new g(15582348),.89*l*o((a-.112)/.047,(e+.049)/.066));let c=o((e-.029+.45*(a-.071))/.014,(a-.101)/.055);i.lerp(new g(3416867),.95*c*l),i.lerp(new g(9789497),.74*o(s/.034,(t-.18)/.074)*r(e,-.036,.01));let h=r(t-.73*e,.188,.236);i.lerp(new g(3745570),.96*Math.max(h,l*o((a-.082)/.028,(e+.043)/.035)))}if(n==="chin"&&i.lerp(new g(3548712),.95*r(t,.123,.204)),n==="ear"&&(i.lerp(new g(3746596),.83),i.lerp(new g(11696456),.82*o((a-.144)/.049,(e-.116)/.042))),n==="body"){let l=.496+.079*r(t,-.14,.229)+.019*Math.sin(54*t+19*s);i.lerp(new g(12157261),.89),i.lerp(new g(3615528),.98*r(e,l-.072,l+.083)*(1-r(t,.245,.455)));let c=o((s-.009)/.062,(e-.495)/.092),h=o((s+.005)/.026,(e-.624)/.156);i.lerp(new g(16774625),r(t,.312,.411)*Math.min(1,1.56*c+h))}n==="leg"&&(i.lerp(new g(12946263),.95),i.lerp(new g(4600874),.94*r(e,.47,.671)),t>0&&i.lerp(new g(16775144),1-r(e+.013*Math.sin(52*s),.05,.109))),n==="tail"&&(i.lerp(new g(4206891),.91),i.lerp(new g(16774371),r(e,.965,1.035)))}},umka:{traits:"2994\u20132998. \u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u044B\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0442\u0451\u043C\u043D\u0430\u044F \u043E\u0431\u0432\u043E\u0434\u043A\u0430 \u043A\u0430\u0440\u0438\u0445 \u0433\u043B\u0430\u0437, \u043A\u0440\u0435\u043C\u043E\u0432\u044B\u0435 \u0449\u0451\u043A\u0438, \u0433\u0443\u0441\u0442\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0448\u0435\u0435.",skull:1.1,muzzle:1.04,length:1.025,earW:.95,earH:.83,earSpread:1.24,eyes:.98,chest:1.06,legs:1.02,body:1.03,iris:7685153,nose:2104606,photo:.45,ear:"prick",fur:1.1,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.04,.086);i.lerp(new g(4276028),.96);let c=1-r(e+.13*(a-.089),-.033,.036);i.lerp(new g(16050386),.99*c);let h=o(s/.055,(e-.018)/.087),u=o((a-.052)/.047,(e-.051)/.057);i.lerp(new g(13080677),l*Math.min(1,h+u)),i.lerp(new g(16047032),.9*l*o((a-.044)/.025,(e-.072)/.035));let p=o(s/(.01+.22*Math.max(e-.035,0)),(e-.119)/.076),m=o((a-.073)/.037,(e-.027-.16*(a-.073))/.024);i.lerp(new g(2104862),.99*l*Math.max(p,m)),i.lerp(new g(6444104),.78*o(s/.039,(t-.245)/.062)*r(e,-.05,.014))}if(n==="chin"&&i.lerp(new g(16050648),.92),n==="ear"&&(i.lerp(new g(12888455),.92),i.lerp(new g(6509129),.84*o((a-.143-.86*(e-.115))/.039,(e-.139)/.049))),n==="body"){let l=r(t,.238,.48),c=.39+.058*Math.sin(11*t);i.lerp(new g(2105122),.98),i.lerp(new g(15655630),.98*Math.max(1-r(e,c-.044,c+.063),l));let h=o((e-.539-.91*a)/.062,0)+.63*o((e-.686-.8*a)/.058,0);i.lerp(new g(2499877),Math.min(.97,h)*l)}n==="leg"&&(i.lerp(new g(15325370),.98),i.lerp(new g(2828327),.97*r(e,t>0?.48:.35,t>0?.64:.63))),n==="tail"&&(i.lerp(new g(2170656),.96),i.lerp(new g(15126443),.85*r(-t,.468,.642)*(1-r(e,.656,.81))))}},michael:{traits:"\u0412\u0438\u0434\u0435\u043E 4334, 46, 58 \u0438 61 \u0441. \u0428\u0438\u0440\u043E\u043A\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043F\u0430\u0440\u043D\u044B\u0435 \u0440\u044B\u0436\u0438\u0435 \u0431\u0440\u043E\u0432\u0438, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0435\u0434\u0430\u044F \u043A\u0430\u0439\u043C\u0430 \u0433\u0443\u0431.",skull:.98,muzzle:.95,length:1.13,earW:1.09,earH:1.02,earSpread:1.21,eyes:1.07,chest:.97,legs:1.03,body:1.04,iris:4728091,nose:1578522,photo:.63,ear:"prick",fur:1.23,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.018,.084);i.lerp(new g(2236453),.96);let c=o((a-.047-.23*(e-.069))/.017,(e-.069)/.026),h=o((a-.114)/.05,(e+.054)/.044);i.lerp(new g(13999458),l*Math.min(1,1.25*c+1.18*h)),i.lerp(new g(1380885),.88*l*o((a-.073)/.035,(e-.028)/.024));let u=r(t,.178,.277)*(1-r(e,-.088,-.032));i.lerp(new g(13287863),.93*u);let p=o((s+.004)/(.011+.022*r(t,.201,.276)),(t-.264)/.036);i.lerp(new g(14729902),.93*p*r(e,-.035,.001))}if(n==="chin"&&i.lerp(new g(14143168),.95*r(t,.167,.236)),n==="ear"&&(i.lerp(new g(1644315),.97),i.lerp(new g(10385499),.94*o((a-.158-.71*(e-.132))/.044,(e-.163)/.075)*r(t,-.089,-.038))),n==="body"){i.lerp(new g(2170658),.98);let l=r(t,.313,.455)*(1-r(a,.06,.134));i.lerp(new g(14796450),.97*Math.max(l,1-r(e,.348,.43)))}if(n==="leg"){i.lerp(new g(2433316),.96);let l=t>0?.391:.346;i.lerp(new g(13080160),.98*(1-r(e+.015*Math.sin(42*s+53*t),l-.084,l+.062))),i.lerp(new g(15984598),1-r(e,.074,.148))}n==="tail"&&(i.lerp(new g(2367005),.93),i.lerp(new g(13804918),.91*r(-t,.51,.66)*(1-r(e,.82,1.02))))}}},nf={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function sf(s,e,t,n,i,r,o,a){let{joint:l,loft:c,ell:h,lidStrip:u}=s,{eye:p}=t,[m,x,v,d,f]=nf[e.type],b=p.pivot.y,A=e.look?.eyes??1,y=new g(a?.iris??e.look.iris),w=a?.mask??((L,N,Z)=>e.face(L/e.width,N,Z)),S=l(p,i,b,o+.151),C=l(p,i,b,o+.155),R=l(p,i,b,o+.155);C.name="upperLid",R.name="lowerLid",S.name="pupil",Object.assign(t,{pupilBone:S,upper:C,lower:R,period:d,scan:f,s:n,scale:A,height:m});let _=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,v+7e-4,v+7e-4],[.1523,v,v],[.153,2e-4,2e-4]];c("z",_.map(([L,N,Z])=>[o+L,i,b,N,Z]),(L,N,Z,K,j,U)=>{let W=Math.round(U*8);if(!W)return w(L,N-r,Z-o);if(W<4)return new g(W===1?2169882:1512983);if(W===4)return y.clone().multiplyScalar(.25);if(W<7){let P=Math.atan2(j,K),z=1+.14*Math.sin(9*P)+.075*Math.cos(11*P+.7);return y.clone().multiplyScalar(z*(.82-.38*j)*(W===5?1:.74))}return new g(526089).lerp(new g(3160644),.33*Math.max(0,j))},(L,N,Z,K,j,U)=>[p,S,ht.smoothstep(U,.29,.51)],24,1,-1,(L,N,Z,K)=>{let j=1-ht.smoothstep(K,.25,.5);L[1]+=j*((L[0]-i)*n*x*.68-.004*Z*Math.abs(N)),L[2]-=(L[0]-i)*n*.44+.012*(1-ht.smoothstep(K,.125,.29))*ht.smoothstep(N*n,.6,.98)});let M=o+(e.look?0:.0058);h(p,i-.0046,b+.0053,M+.1485+n*.002,.0028,.00175,.001,new g(13228515),8),h(p,i+.004,b-.005,M+.1475-n*.0018,.00145,75e-5,65e-5,new g(8814452),6);for(let L of[1,-1]){let N=L>0?C:R,Z=L>0?.014:.01;u(12,5,L>0,(K,j)=>{let U=Math.max(0,1-K*K)**.81,W=i+K*(.023+.0024*j),P=b+(W-i)*n*x*.68+L*U*(Z*m+[0,.0016,.0036,.008,.016][j]),z=o+[.156,.157,.156,.154,.117][j]-.008*K*K-(W-i)*n*.44,q=w(W,P-r,z-o).clone();e.look?.paint(W,P-r,z-o,"face",q,ht.smoothstep,(V,te)=>Math.exp(-V*V-te*te));let J=j<2?new g(L<0&&j===0?7492938:1446932):q.multiplyScalar([0,0,.32,.72,1][j]);return{p:[W,P,z],color:J,bind:[p,N,U*[1,.99,.9,.51,0][j]]}})}}var pg={justin:[.28,1.05,.04,1.59,.96,-1],belyash:[.05,0,0,1.19,.67,1],alfa:[.12,.24,-.02,1.45,.74,1],leya:[.31,.41,.01,1.68,.78,-1],klepa:[0,0,0,1.38,1.08,-1],alya:[0,0,0,1.16,1.15,1],skay:[.19,.4,-.01,1.43,.93,1],fiona:[0,0,0,1.69,1.04,-1],sanni:[.28,.97,-.34,1.58,1.1,1],ginger:[.15,.22,.02,1.37,.81,-1],mars:[.3,1.12,.15,1.71,.84,1],alma:[.23,.7,-.08,1.32,.89,-1],charlie:[.14,.36,-.03,1.42,.71,1],stanley:[.06,.12,-.06,1.35,.49,-1],simon:[.16,.45,-.04,1.34,1.05,1],freesia:[0,0,0,1.14,.68,-1],gelya:[0,0,0,1.2,.64,1],milly:[.19,.53,-.09,1.63,.74,-1],adel:[0,0,0,1.42,.73,1],dimon:[0,0,0,1.36,.84,-1],veterok:[.23,.81,-.14,1.62,1.14,-1],rudik:[.27,1.01,.13,1.73,1.19,1],roy:[.15,.47,.04,1.31,.7,-1],tolik:[.17,.41,.05,1.58,.65,1],vincent:[.07,0,0,1.28,1.02,1],shannon:[0,0,0,1.56,1.15,-1],ember:[0,0,0,1.19,1.08,1],gladiolus:[0,0,0,1.04,.56,1],johnny:[.27,1.08,.04,1.68,.98,-1],bublik:[0,0,0,1.5,1.06,-1],lilu:[.23,.21,0,1.52,1.12,1],judy:[.32,1.1,.38,1.87,.78,1],umka:[.055,.14,-.04,1.22,1.17,1],michael:[0,0,0,1.16,.97,-1]};function rf(s,e,t){let n=s(e,0,.812,.441+t-.014);return n.name="tongueTip",(i,r,o,a,l,c)=>[e,n,ht.smoothstep(c,.42,.8)]}function of(s,e,t,n){let i=e.pivot;return s(e,i.x+t*(n?.024:.043),i.y+(n?.086:.029),i.z+(n?0:.044))}function mg(s,e,t,n,i,r){let o=e(t,0,.596,.116);o.name="ribs",i.name="jaw",r.name="tongue";for(let{node:w,foldBone:S}of n)w.name="ear",S.name="earTip";let[a,l,c,h,u,p]=s.motion,{smoothstep:m,lerp:x}=ht,v=r.children[0],d,f=0,b=0,A=h*3.1+p;function y(w,S,C,R,_,M,L,N,Z){let K=w.visit,j=w.pet||0,U=w.pickup||0,W=w.nap?.front||0,P=d===void 0?0:Math.min(.2,Math.max(0,S-d));d=S;let z=Math.max(w.moving?.65+.35*m(w.speed??1.5,1.3,3.8):0,j,.75*L,Z);f+=(z-f)*(1-Math.exp(-P*(z>f?5:1.05))),b+=((w.moving?1:0)-b)*(1-Math.exp(-P*12));let q=m(Math.sin(C*.76+h)+.28*Math.sin(C*1.41),-.81,-.22),J=K?.partLips||0,V=Math.max(f,m(a,.075,.22)*q,.68*J)*(1-W),te=x((.17+.115*h)*(1-.24*W),h*(.86+.25*f),V);A=(A+2*qn*P*te*(1+.064*Math.sin(.93*C)))%(2*qn);let ce=(.5-.5*Math.cos(A+.17*Math.sin(A)))*(1-.43*V);o.scale.set(1+.036*ce,1+.019*ce,1),o.position.y=o.pivot.y-t.pivot.y+.0045*ce;let G=Math.max(N,K?.close||0,W),$=Math.max(f,J),xe=x(1.07*a*q,Math.max(a,.104+.095*h),$)*(1+.096*Math.sin(A-.48))+.026*j;i.rotation.x=w.carry?.21:x(-.024+xe*(1-G),.24,U);let we=(w.carry?0:(1-m(U,0,.57))*(1-m(G,.06,.88)))*x(l,Math.max(.29+.346*h,l),$),oe=m(i.rotation.x,.025,l>0&&l<.2?.042:.112),D=Math.sin(A-1.11),ke=b*Math.sin(4*qn*M-.76),se=oe*m(we,0,.135),F=(.824+.149*we+.013*D)*se;r.scale.set(se*(.85+.11*we),se*(.57+.32*we),F),r.position.y=-.008+.003*we,r.rotation.x=-i.rotation.x*.175+.019*D,r.rotation.y=c*.78*we,v.rotation.set(we*(.145+.11*D+.099*ke*f),we*(.65*c+.047*Math.sin(C*2.7)),we*(.37*c-.055*_));let k=1-(w.nap?.eyes||0);for(let{node:ae,s:H,foldBone:ne,pointed:ge}of n){let pe=H===p,E=ge?.38:1,T=(K?.time??-1)-(pe?0:.124),Y=(K?.weight||0)*m(T,0,.18)*(1-m(T,.31,.78)),ie=(C+(pe?.07:0))%(4.1+h*1.2),fe=m(ie,1.4,1.51)*(1-m(ie,1.51,1.83))*(pe?1:.32),re=(Y+.63*fe)*u*k,Ie=4*qn*M+(pe?0:.73),ve=b*E*u*k,Le=.12*L+.19*j+.14*Z;ae.rotation.set(.16*N-.1*R*k-.16*re+.082*ve*Math.sin(Ie),k*R*_*(H*_>0?.23:.09)-H*.11*re,H*((K?.ears||0)-Le+.103*re+.084*ve*Math.cos(Ie))+(K?.listen||0)*(H>0?1:.27)),ne.rotation.set(.19*ve*Math.sin(Ie-1.06)+E*(.068*re-.11*j),-.12*H*re,H*(.13*ve*Math.cos(Ie-.95)-.1*N-.08*Le-.091*re))}}return{pose:y,skin:(w,S,C)=>[t,o,m(C,-.24,.088)*(1-m(C,.23,.439))]}}function gg(s,e){return function(n,i,r){let{loft:o,joint:a,ell:l}=n,c=.928,h=.441,u=.302,p=[],m=[],x=U=>new g(U),v=ht.smoothstep,d=(U,W)=>Math.exp(-U*U-W*W),f=x(16183783),b=x(2633267),A=x(1117714),y=x(13678488),w=s===3,S=s>=2,C=(U,W,P,z)=>[h+U,0,c+W,P,z],R=[[-.198,-.016,.005,.006],[-.17,-.017,.104,.116],[-.112,-.01,.161,.156],[-.047,-.008,.169,.162],[.014,-.006,.175,.156],[.061,-.008,.165,.139],[.094,-.009,.15,.121],[.123,-.01,.124,.097],[.148,-.014,.098,.073],[.169,-.025,.078,.061],[.205,-.039,.068,.054],[.248,-.051,.064,.053],[.276,-.056,.059,.049],[.296,-.054,.05,.043],[.306,-.056,.034,.033],[.311,-.055,.002,.003]];function _(U,W,P){let z=Math.abs(U),q=d((z-.071)/.049,(W-.058)/.031),J=v(W+.48*z+.003*Math.sin(183*U+49*P),.062,.104),V=(1-v(Math.abs(U-.004*Math.sin(33*W)),.003,.014))*v(W,.033,.1),te=Math.max(1-v(P,-.092,.047),J*(1-q),V),O=d((z-.07)/.037,(W-.028-.27*(z-.07))/.023)*v(P,.055,.094);return f.clone().lerp(y,.6*d(z/.077,(W-.042)/.086)).lerp(b,te).lerp(A,Math.min(1,O*1.19)).multiplyScalar((.54+.46*v(W,-.15,-.045))*(1-.64*v(P,.264,.307)*v(W,-.1,-.046)))}let M=(U,W,P)=>[(499+177*U+44*W)/1024,1-(476-44*U+177*W)/1280,P];o("z",R.map(U=>C(...U)),(U,W,P)=>_(U,W-c,P-h),r,[0,32,52,64][s],Math.min(s+1,3),.014,U=>{let W=U[0],P=Math.abs(W),z=U[1]-c,q=U[2]-h,J=d((P-.07)/.035,(z-.028)/.027),V=v(q,.042,.098),te=v(q,.13,.298);U[2]+=V*(.01*d((P-.07)/.045,(z-.063)/.021)-.009*J),U[1]-=.024*te+.019*v(-z,.055,.15)*(1-v(q,.08,.17)),U[1]+=.011*v(P,.065,.114)*(1-v(z,-.071,.019))*V,U[0]*=1-.21*v(-z,.018,.151)*(1-v(q,.086,.16))+.018*d((z+.018)/.031,(q-.084)/.052)+.075*d((z+.05)/.045,(q-.211)/.072);let O=W/.14-.117*te,ce=(.028-z)/.14+.32*te,G=V*(1-v(P,.112,.166))*(1-v(ce,.38,.76))*(1-v(q,.211,.285))*v(Math.hypot((P-.07)/.03,(z-.028-.25*(P-.07))/.02),1.05,1.6);return M(O,ce,G)});let L=a(r,0,c-.069,h+.095),N=a(L,0,c-.077,h+.14),Z=i.motion?rf(a,N,u):N,K=x(2628384),j=(U,W,P,z=18,q)=>o("z",U.map(J=>C(...J)),W,P,z,2,0,q);j([[.083,-.06,.07,.042],[.132,-.068,.076,.04],[.18,-.099,.065,.028],[.246,-.129,.052,.022],[.278,-.142,.042,.017],[.289,-.14,.002,.003]],(U,W,P,z,q)=>K.clone().lerp(f,.57*v(-q,.55,1)),L),j([[.1,-.047,.074,.022],[.154,-.062,.078,.024],[.2,-.09,.07,.017],[.263,-.114,.056,.014],[.294,-.114,.039,.008],[.3,-.112,.002,.003]],K,r),j([[.105,-.061,.074,.021],[.157,-.072,.081,.036],[.201,-.085,.06,.034],[.251,-.115,.049,.03],[.278,-.119,.025,.022]],x(3151903),L),j([[.128,-.068,.021,.005],[.176,-.081,.043,.012],[.237,-.084,.041,.013],[.289,-.119,.037,.011],[.315,-.144,.032,.011],[.334,-.168,.03,.009],[.339,-.18,.023,.006],[.343,-.188,.013,.003],[.344,-.19,.001,.001]],(U,W,P,z,q,J)=>x(13662087).multiplyScalar((.12+.9*v(J,.45,.86))*(1-.29*Math.exp(-z*z*65)+.1*q)),Z,22,(U,W,P,z)=>{i.motion||(U[0]-=.058*v(z,.32,.94));let q=v(z,.46,1);U[1]+=(.007*W*W*z-.007*W*z)*(1-v(z,.81,1))-.007*P*q,U[2]+=.009*P*q-.003*Math.exp(-W*W*45)*(1-q)}),o("z",[[u-.042,-.052,.02,.014],[u-.022,-.054,.036,.027],[u,-.056,.037,.031],[u+.014,-.058,.032,.028],[u+.02,-.06,.023,.02],[u+.022,-.061,.001,.001]].map(U=>C(...U)),(U,W,P,z,q)=>x(2499625).multiplyScalar(.55+.55*q+.42*Math.abs(z)),r,S?32:20,2,-1,(U,W,P)=>(U[0]*=1+.17*P,U[2]-=.002*Math.exp(-W*W*68)*Math.max(0,-P),[(510+1280*U[0]+310*(-.056-U[1]+c))/1024,1-(636-320*U[0]+1270*(-.056-U[1]+c))/1280,.78]));for(let U of[-1,1]){if(l(r,U*.0155,c-.064,h+u+.019,.008,.006,.003,A,10),S){l(r,U*.014,c-.07,h+u+.02,.004,9e-4,.001,x(7564656),8);let te=x(13285785);o("y",[[c-.143,U*.051,h+.248,.001,.002],[c-.131,U*.054,h+.247,.004,.005],[c-.1,U*.054,h+.241,.006,.009]],te,r,10,2);for(let O=0;O<4;O++)l(L,U*(.009+O*.009),c-.12,h+.275-O*.004,.004,.005,.004,te,8)}if(w)for(let te=0;te<6;te++){let O=c-.064-.004*te,ce=h+.244+.004*te;o("z",[[ce-.084,U*(.142-.005*te),O+.025-.011*te,12e-5,12e-5],[ce-.025,U*.099,O+.007-.004*te,43e-5,43e-5],[ce,U*.061,O,63e-5,63e-5]],x(te%2?5589059:15326930),r,5,3)}let W=U*.071,P=a(r,W,c+.028,h+.132);if(e)p.push({eye:P}),e(n,i,p.at(-1),U,W,c,h,{mask:_,iris:10077148});else{let te=a(P,W,c+.028,h+.15);p.push({eye:P,pupilBone:te});let O=x(10077148);o("z",[[.109,.035,.025],[.13,.03,.018],[.144,.025,.016],[.149,.021,.014],[.152,.019,.0135],[.153,.016,.013],[.154,.014,.0125],[.155,.011,.011],[.156,.0059,.0059],[.157,.0052,.0052],[.158,2e-4,2e-4]].map(([G,$,ue])=>[h+G,W,c+.028,$,ue]),(G,$,ue,xe,de,we)=>{let oe=Math.round(we*10);return oe===0?_(G,$-c,ue-h):oe===1?x(4863795):oe<6?de<0?x(2301473):A:oe<9?O.clone().multiplyScalar((oe===6?.58:oe===7?1:.72)*(.84-.52*de+.14*Math.cos(32*xe+11*de))):x(1187110)},(G,$,ue,xe,de,we)=>[P,te,v(we,.42,.8)],S?36:20,1,-1,(G,$,ue,xe)=>{let de=1-v(xe,.28,.7),we=U*(G[0]-W);G[1]+=.23*we*de-.005*ue*Math.abs($)*de,G[2]-=we*.39+.001*$*$}),l(te,W-.003,c+.032,h+.158+U*.002,.0021,.0015,.001,x(16383231),8),w&&l(te,W+.006,c+.025,h+.156-U*.003,.001,7e-4,7e-4,x(10137523),6)}let z=a(r,U*.103,c+.09,h-.041),q=i.motion?of(a,z,U,!0):null;m.push({node:z,s:U,foldBone:q,pointed:!0});let J=q?(te,O,ce,G,$,ue)=>[z,q,v(ue,.55,.84)]:z;o("y",[[.054,.097,-.045,.055,.035],[.107,.11,-.04,.065,.041],[.16,.119,-.039,.062,.032],[.218,.13,-.042,.042,.027],[.263,.141,-.043,.021,.015],[.272,.142,-.043,.008,.006],[.273,.143,-.045,.001,.002]].map(([te,O,ce,G,$])=>[c+te*.922,U*O*.948,h+ce,G*1.04,$]),(te,O,ce,G,$,ue)=>{let xe=v(-$,.32,.92)*(1-v(ue,.54,.91));return x(10851457).lerp(f,(1-Math.abs(G))*.58).lerp(x(4532770),xe)},J,S?32:18,s+1,.017,(te,O,ce,G)=>(te[2]-=.023*Math.max(0,-ce)*(1-O*O)*Math.sin(G*Math.PI),te[0]+=U*.004*G*(U===1?1:-1),M(te[0]/.14,(.028+c-te[1])/.14,v(-ce,.12,.65)*(1-v(G,.54,.78))*.88)))}if(S){let U=[r.parent,r,.37],W=x(4995117),P=x(9201210);o("y",[[.754,0,.332,.183,.212],[.759,0,.332,.185,.215],[.782,0,.337,.182,.208],[.786,0,.337,.179,.205]],(z,q,J,V,te,O)=>O<.22||O>.78?P:W,U,48,1,0,z=>{z[1]-=.033*v(z[2],.32,.52)}),l(U,.024,.732,.546,.012,.014,.005,P),l(U,.024,.708,.546,.018,.018,.004,P,18)}return{jaw:L,tongue:N,eyes:p,ears:m}}}function xg(s,e){let t=new xs({vertexColors:!0,side:Vt,map:tf(),specular:3420728,shininess:39});return t.customProgramCacheKey=()=>"sanni-"+s,t.onBeforeCompile=n=>{let i=`varying vec3 dogUV; varying vec3 coatData;
`;n.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+i+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`),s>1&&(n.uniforms.picture={value:e}),n.fragmentShader=i+(s>1?`uniform sampler2D picture;
`:"")+n.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
    #include <color_fragment>
    ${s>1?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.12,dogUV.z*.97);":""}
    if(coatData.x>0.5){
     float grain=texture2D(map,vMapUv*vec2(2.0,1.3)).g;
     if(coatData.z>0.0 && coatData.z>0.38+0.74*grain)discard;
     diffuseColor.rgb*=0.52+grain*.92;
     ${s===3?"diffuseColor.rgb*=.51+.95*texture2D(map,vMapUv*vec2(5.4,2.2)).g;":""}
    }`).replace("#include <specularmap_fragment>",`
    #include <specularmap_fragment>
    specularStrength*=coatData.x<0.0?1.6:coatData.x>0.5?0.035:0.14;`)},t}function _g(s,e){let t=s.geometry,n=t.attributes,i=n.position,r=n.color,o=n.coatSurface,a=s.skeleton.bones,l=ht.smoothstep,c=new g(1909030),h=new g(16381161),u=new g;for(let p=0;p<i.count;p++){let m=a[n.skinIndex.getX(p)],x=i.getX(p),v=i.getY(p),d=i.getZ(p);if(o.getX(p)<.5)continue;if(o.getZ(p)===1){let A=m===a[1]?.28:.58,y=w=>(i.array[3*p-3+w]+i.array[3*p+3+w])*.5;i.setXYZ(p,y(0)*(1-A)+A*x,y(1)*(1-A)+A*v,y(2)*(1-A)+A*d)}if(m.pivot?.z===-.415){let A=l(v,.906,1.06)*l(d,-.668,-.46);u.copy(c).lerp(h,A),r.setXYZ(p,u.r,u.g,u.b)}if(m!==a[1])continue;if(e>1&&v<.83&&v>.37&&d>.386){let A=l(d,.386,.485)*l(v,.37,.53)*(1-l(v,.67,.78));n.portrait.setXYZ(p,.431+x*1.07,1-(.787+(.609-v)*.77),A*.9)}let f=l(d,.286,.474)*(1-l(Math.abs(x),.086,.2)),b=1-l(Math.abs(v-.678-.54*Math.abs(x)),.008,.032);u.copy(h).lerp(c,l(v+.015*Math.sin(48*d+17*x),.43,.633)*(1-f*.99*(1-b*.89))),u.multiplyScalar((.6+.4*l(.84-v,.04,.16))*(.92+.08*Math.sin(40*x+17*d))),r.setXYZ(p,u.r,u.g,u.b)}if(e===1){t.setIndex(Array.from(t.index.array.subarray(0,t.userData.smoothCount)));return}e===3&&af(s)}function af(s,e=1,t=4300){let n=s.geometry,i=n.attributes,r=i.position,o=i.coatSurface,a=s.skeleton.bones,l=Object.fromEntries(Object.entries(i).map(([d,f])=>[d,Array.from(f.array)])),c=Array.from(n.index.array),h=Ec(t),u=new B,p=new B,m=new B;function x(d,f,b,A,y=1){let w=l.position.length/3;u.fromBufferAttribute(i.normal,d),p.copy(A).normalize(),m.crossVectors(p,u).normalize();for(let S of[-1,0,1]){for(let[R,_]of Object.entries(i))for(let M=0;M<_.itemSize;M++)l[R].push(_.array[d*_.itemSize+M]);let C=l.position.length-3;for(let R=0;R<3;R++)l.position[C+R]+=S?S*b*m.getComponent(R):f*p.getComponent(R),l.color[C+R]*=y*(S?.84:1.19);l.coatSurface[C+1]=S,l.coatSurface[C+2]=S?0:1,l.uv[l.uv.length-1]-=S?0:.034}c.push(w,w+1,w+2)}let v=new B;for(let d=0;d<r.count;d++){if(o.getX(d)<.5||o.getZ(d)||o.getY(d))continue;let f=r.getX(d),b=r.getY(d),A=r.getZ(d),y=a[i.skinIndex.getX(d)],w=y===a[2]&&Math.abs(f)>.096&&A<.56,S=y===a[1]&&b>.52,C=y.parent===a[2]&&y.pivot.y>1,R=y.pivot?.z===-.415;if(!(!w&&!S&&!C&&!R)&&!(S&&A<.14||w&&A<.31))for(let _=0;_<(C||S?2:3);_++)v.set(f*(C?1.8:4.7)+h()*.42-.21,C?.85:w?(b-.95)*6-.24:-.94,h()*.58-.41),R&&v.set(f*7,1,h()-.6),x(d,e*(C?.008:w?.014:.034)*(.51+h()*.81),22e-5+h()*39e-5,v,.69+h()*.56)}for(let[d,f]of Object.entries(i))n.setAttribute(d,new St(new f.array.constructor(l[d]),f.itemSize));n.setIndex(c)}function vg(s,e){let t=ht.smoothstep,n=(i,r)=>Math.exp(-i*i-r*r);return(i,r,o,a,l)=>{let c=o.isBone?o:o[0],h=e[2],u=e[3],[p,m,x]=i,v=Math.abs(p),d=m-.928,f=x-.441,b=r.clone(),A=c.parent===h&&c!==u&&c.pivot.y>1||c.parent?.parent===h&&c.parent.pivot.y>1,y=c.parent===h&&c!==u&&!A?c:!A&&c.parent?.parent===h&&c.parent!==u?c.parent:null;if(y)return a===0&&(i[2]+=.0058),i[0]=y.pivot.x+(p-y.pivot.x)*s.eyes,i[1]=y.pivot.y+(m-y.pivot.y)*s.eyes,b;if(c===h||c===u||c.parent===u){let w=t(f,.137,.218),S=1+(s.skull-1)*(1-t(f,.045,.112));i[0]*=S+(s.muzzle*.93-S)*w,i[1]-=.013*t(f,.152,.298),c===u&&(i[0]*=.86),c===h&&a===0&&d<-.042&&(i[0]*=.9),c===h&&a<0&&(i[0]*=.89,i[1]=.887+(m-.9)*1.06),c===h&&a===0&&f>.268&&d>-.04&&(i[0]*=.89),c===h&&a>0&&(i[0]*=1-.102*t(-d,.022,.13)*(1-w)),c.parent===u&&(i[0]*=.81,i[0]-=.016*t(f,.2,.34),i[1]-=.014*t(f,.21,.33),b.multiplyScalar(.24+.67*t(f,.22,.33))),a>0&&(s.paint(p,d,f,c===u?"chin":"face",b,t,n),b.multiplyScalar((.57+.43*t(d,-.148,-.064))*(1-.46*n((v-.073)/.037,(d-.027)/.026)*t(f,.05,.101))),l&&(l[2]*=s.photo))}else if(A&&a>0)s.paint(p,d,f,"ear",b,t,n),s.ear==="prick"&&b.multiplyScalar(.86+.14*Math.sin(74*p+12*d));else if(c===e[1]||c.pivot?.z===-.415){let w=c!==e[1];!w&&a>0&&(i[0]*=1+(s.chest-1)*t(x,-.12,.14)),a>0&&(s.paint(p,m,x,w?"tail":"body",b,t,n),b.multiplyScalar(1-.48*n((m-.79)/.097,(x-.46)/.14)))}else!A&&(a>0||m>.03)&&s.paint(p,m,x,"leg",b,t,n);return b}}function yg(s,e){return s<(e===3?2.12:e===2?1.94:2)?3:s<=(e===1?7.85:e?8.15:8)?2:1}var Mg={looks:{...lg,...cg,...hg,...ug,...fg,...dg,sanni:{traits:"\u0413\u043E\u043B\u0443\u0431\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0431\u0435\u043B\u044B\u0435 \u0449\u0451\u043A\u0438, \u0443\u0437\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443.",photo:1}},prepare(s){if(!s.portrait||(s.motion=pg[s.type],s.type==="sanni"))return;let e=this.looks[s.type];if(!e)throw Error("\u041D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F "+s.type);s.look=e,s.hair*=e.fur,s.ear=e.ear,s.nose=.15+(s.nose-.15)*e.length},material(s){let e=s.portrait&&Qu["dog"+s.portrait[2]];if(!e||s.look?.photo===0)return Sc({...s,portrait:null});let t=new Et(e);return t.colorSpace=It,t.needsUpdate=!0,xg(3,t)},levels(s,e){let t=s.geometry,n=t.index.count;e.type==="sanni"?_g(s,3):af(s,Math.min(1.48,e.hair/.036),e.portrait?.[2]||211);let i=t.index.count,r=t.userData.far,o=new t.index.array.constructor(i+r.length);o.set(t.index.array),o.set(r,i),t.setIndex(new St(o,1)),delete t.userData.far;let a=s.material,l=Sc({...e,portrait:null}),c=[null,[i,r.length],[0,n],[0,i]];return h=>{let u=yg(h,s.userData.level);return u===s.userData.level?!1:(s.userData.level=u,t.setDrawRange(...c[u]),s.material=u===1?l:a,!0)}}},bg={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function lf(s,e=0){let t=Mg,n=ef.find(z=>z[3]===s);if(!n)throw Error("\u041D\u0435\u0442 \u0441\u043E\u0431\u0430\u043A\u0438 \u0432 \u0441\u0445\u0435\u043C\u0435: "+s);let i={portrait:n,look:wc[n[1]]},r=og(i,e);t&&t.prepare(r);let o=rg(r.look,!!t),{root:a,joint:l,ell:c,loft:h}=o,{type:u,build:p,hair:m,dark:x,pale:v,tan:d,coat:f}=r,b=l(a,0,.59,-.302),A=l(b,0,.928,.441),{ears:y,eyes:w,jaw:S,tongue:C}=(t&&u==="sanni"?gg(3,sf):ag)(o,r,A),R=r.motion?mg(r,l,b,y,S,C):null;i.mouthAnchor=new mt,i.mouthAnchor.position.set(0,-.123,r.nose*.965),A.add(i.mouthAnchor);let _=(z,q,J)=>ht.smoothstep(z,q,J);h("z",(u==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([z,q,J,V])=>[z,0,q,J*p,V]),f,R?.skin??b,24,2,m);let L=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],N=u==="alma"||u==="justin"||u==="milly"?1.14:u==="skay"||u==="tolik"?1.09:1;if(h("y",L.map(([z,q,J,V])=>[z,0,q,J*p*N,V]),f,(z,q)=>[b,A,_(q,.726,.948)],24,2,m*1.35),["ice","charlie","tolik","pirate"].includes(u)||i.i<0||r.marks.includes("tanPoints")){let z=r.marks.includes("tanPoints")?624775:u==="ice"?12134444:u==="charlie"?3815731:u==="tolik"?4278131:3690832;h("y",[[.787,0,.337,.157*p,.185],[.793,0,.337,.161*p,.19],[.827,0,.35,.157*p,.181],[.832,0,.35,.15*p,.172]],(q,J,V,te,O)=>u==="tolik"&&Math.cos(14*Math.atan2(te,O))>Math.abs(J-.809)*47?new g(11375211):new g(z),[b,A,.35],24,1),u==="ice"&&h("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new g(z),[b,A,.35],10,1),(u==="tolik"||u==="pirate")&&c(b,0,.771,.533,.026,.032,.006,new g(13151859))}let Z=l(b,0,.705,-.415),K=r.marks.includes("curl")||["leya","sanni","kira"].includes(u)||u==="ginger"||u==="ice"||u==="snow",j={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[u]??(K?1.49:1),U=bg[u]??(u==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:u==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:u==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:u==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:K?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);h("z",U.map(([z,q,J])=>[-z,0,q,J*j,J*j]),(z,q,J,V,te,O)=>O>.8&&u==="pepper"?v:x,Z,14,2,m*1.45);let W=[];for(let z of[-1,1])for(let q of[!0,!1]){let J=z*(q?.102:.111)*p,V=q?.263:-.317,te=l(a,J,.318,V),O=l(a,J,.052,V),ce=q?l(a,J,.052,V):O,G=q?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],$=(de,we,oe)=>{if(r.marks.includes("tanPoints"))return v.clone().lerp(f(de,we,oe),_(we,q?.163:.135,q?.294:.268));let D=u==="mars"?q?.076:.04:u==="justin"?.39:.255;return(r.black&&u!=="mars"?d:v).clone().lerp(f(de,we,oe),_(we,D-.035,D+.075))};h("y",G.map(([de,we,oe,D])=>[de,J,V+we,oe,D]),$,(de,we)=>we<.3?[ce,te,_(we,.064,.305)]:[te,b,_(we,.3,.565)],14,2,m*.47);let ue=$(J,.04,V);c(O,J,.048,V+.015,.053,.044,.071,ue);let xe=u==="skay"||r.marks.includes("toes")?new g(15656923):ue;for(let de=-1;de<=1;de++)c(O,J+de*.029,.032,V+.064-.01*Math.abs(de),.024,.029,.045,xe,8),c(O,J+de*.029,.021,V+.102-.01*Math.abs(de),.009,.008,.015,new g(4472632),6);W.push({front:q,s:z,knee:te,paw:O,wrist:ce,x:J,z:V})}let P=o.finish(t?t.material(r):Sc(r),e*81+323);return t.levels(P,r)(1),P.userData.resident=s,{mesh:P,body:b,head:A,tail:Z,ears:y,eyes:w,jaw:S,tongue:C,legs:W,P:r}}function cf(s,e,t,n){let i=new Map(e.map(f=>[f.node,f])),r=new xr(new on).attributes.position,o=[],a=new Map,l=new B,c=new kt({color:n?12240851:8950939,opacity:.24,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:1});for(let{p:f,geo:b,rows:A}of t.values()){let y=i.get(f);if(y){f.updateMatrix(),a.has(b)||a.set(b,[]);for(let[w]of A){let S=f.matrix.clone().multiply(w);if(a.get(b).push({end:y.b,matrix:S}),b.type!=="BoxGeometry"&&b.type!=="RoundedBoxGeometry")continue;let C=[];for(let R=0;R<r.count;R++)l.fromBufferAttribute(r,R).applyMatrix4(S),C.push(l.x,l.y,l.z);o.push({end:y.b,points:C})}}}let h=(f,b)=>b.end-f.end,u=new ft;u.setAttribute("position",new Ke(o.sort(h).flatMap(f=>f.points),3));let p=new ur(u,new ms({color:n?15199730:4674397,opacity:.57,transparent:!0,depthWrite:!1}));p.renderOrder=1,s.add(p);let m=[];for(let[f,b]of a){let A=new Mi(f,c,b.length);b.sort(h).forEach(({matrix:y},w)=>A.setMatrixAt(w,y)),A.frustumCulled=!1,s.add(A),m.push({mesh:A,rows:b})}function x(f,b){let A=f.findIndex(y=>y.end<=b);return A===-1?f.length:A}let v;function d(f){if(f!==v){v=f,u.setDrawRange(0,x(o,f)*r.count),p.visible=u.drawRange.count>0;for(let{mesh:b,rows:A}of m)b.count=x(A,f),b.visible=b.count>0}}return{update:d,outline:p,groups:m}}function hf(s){let t=new ft,n=[],i=[],r=new Ke(new Float32Array(294),3),o=new g(2228141),a=new g(11305471);for(let c=0;c<=48;c++){let h=c/48,u=o.clone().lerp(a,h*h);n.push(u.r,u.g,u.b,Math.sin(Math.PI*h),u.r,u.g,u.b,0);let p=c*2;c<48&&i.push(p,p+1,p+2,p+2,p+1,p+3)}t.setAttribute("position",r),t.setAttribute("color",new Ke(n,4)),t.setIndex(i);let l=new vt(t,new kt({vertexColors:!0,transparent:!0,side:Vt,depthWrite:!1,blending:Ai}));return l.frustumCulled=!1,l.name="aurora",s.add(l),(c,h)=>{if(l.visible=h>0,!!l.visible){l.material.opacity=h;for(let u=0;u<=48;u++){let p=u/48,m=p*6.86-3.43,x=.52+.08*Math.cos(8*p+c),v=Math.sin(Math.PI*p),d=4.03+v*(.81+.27*Math.sin(12*p+1.1*c));r.setXYZ(u*2,m,d,x),r.setXYZ(u*2+1,m+.12,d+.26+v*(.68+.21*Math.sin(24*p+c)),x)}r.needsUpdate=!0}}}var{PI:Ni,sin:Ut,cos:cn,sqrt:uf}=Math,Ac=2*Ni,Ln=(...s)=>new B(...s);function ff({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,cone:c,rock:h,rand:u,moving:p,wood:m,winter:x,yard:v}){let d=e(s),f=e(d);d.name="horizon",f.rotation.x=-Math.atan((v?6.62:5.06)/13);let b=e(f,0,0,-10),A=m?6.43:v?6.23:6.16,y=1.69,w=A-y,S=x?1053757:m?6303822:1397610,C=x?1528699:m?16286032:5611420,R=x?4295087:m?16760405:16765588,_=x?1454674:m?6895179:1196889,M=[],L=[],N=[],Z=96;for(let[V,te]of[0,.38,.72,.92,.975,.994,1].entries())for(let O=0;O<Z;O++){let ce=O*Ac/Z,G=te*cn(ce),$=te*Ut(ce);M.push(w*G,y+w*$*($<0?.54:1),0);let ue=new g(R).lerp(new g(C),Math.min(1,te+.23*$));if(ue.lerp(new g(S),Math.max(0,$)).lerp(new g(_),Math.max(0,-$)),ue.lerp(new g(x?11131391:16767636),V===5?.18:V===6?.87:0),L.push(ue.r,ue.g,ue.b),V){let xe=(V-1)*Z+O,de=(V-1)*Z+(O+1)%Z;N.push(xe,xe+Z,de+Z,xe,de+Z,de)}}let K=new ft;K.setAttribute("position",new Ke(M,3)),K.setAttribute("color",new Ke(L,3)),K.setIndex(N),b.add(new vt(K,new kt({vertexColors:!0})));let j=m?-2.29:x?1.26:2.01,U=m?4.66:x?5.25:4.97;if(i(b,x?16773576:16771743,j,U,.28,.54,.54,.04,0,0,0,!0),l(b,j,U,.35,3.54,x?10280703:16756798),x){let V=hf(b);p.push((te,O,ce,G,$,ue)=>{V(te,.38+.1*ue+.084*Ut(te*.9)+.43*Math.max($?.67:0,ce,O))})}for(let V=0;V<104;V++){let te=Ni*u(),O=uf(u())*.978,ce=cn(te)*O*w,G=y+Ut(te)*O*w,$=V%9===0?.045:.012+u()*.015;if(V%9===0)for(let ue of[0,Ni/2])i(b,16774333,ce,G,.68,$*.42,$*2.35,.012,0,0,ue,!0);else i(b,16773581,ce,G,.68,$,$,.01,0,0,0,!0)}for(let V=0;V<2;V++){let te=1+V*1.45;for(let O=-5;O<=5;O++){let ce=O*.72,G=y+uf(w*w-ce*ce),$=Math.min(G-.92,3.15+.41*cn(O*1.52+V)+u()*.72-.76*V),ue=V?_:x?3499148:m?11359825:3372917;i(b,ue,ce,$-1.6,te,.9,1.6,.33,0,0,0,!0);for(let xe=0;xe<4;xe++){let de=.24+u()*.46;t(b,c,ue,ce+xe*.18-.27,$-.08,te+.13,de*.26,de,de*.3,0,0,0,!0)}}}let W=16767865,P=14806271;function z(V,te,O,ce){n(b,ce,V,te+.34*O,2.88,.91*O,.68*O,.59*O);for(let G of[-1,1])n(b,x?P:7417930,V+G*.265*O,te+.803*O,2.88,.73*O,.115*O,.88*O,0,0,-G*.588),n(b,W,V+G*.228*O,te+.36*O,2.88+.311*O,.196*O,.291*O,.048*O,0,0,0,!0);a(b,ce,Ln(V,te+.67*O,2.88),Ln(V,te+.888*O,2.88),.288),n(b,7616326,V+.311*O,te+.92*O,2.86,.159*O,.405*O,.162*O),l(b,V,te+.35*O,2.93+O*.322,O*1.33,16753194)}(x?[[-3.13,3.01,.92],[-2.31,3.35,.65],[-1.55,3.06,1.02],[-.7,3.09,.73],[.12,3,.62],[1.11,3.46,.92],[1.98,3.21,.68],[2.98,3.01,1.03]]:[[-3.23,2.65,.83],[-2.46,2.59,.66],[1.18,2.71,.78],[2,2.8,.85],[3.07,2.76,.86]]).forEach(([V,te,O],ce)=>z(V,te,O,[11293509,3310722,8469058,3563897][ce%4]));for(let V=0;V<43;V++){let te=V*.195-4.1,O=.33+u()*.51;t(b,c,V%2?1655898:1925739,te,2.49+.36*cn(V*.45),3.54,O*.28,O,O*.28)}if(v){let V=e(b,-1.34,4.87,2.9);V.name="balloon";for(let te=0;te<12;te++){let O=te*Ac/12;i(V,[14891335,16758596,16772320,2533028][te%4],.34*cn(O),0,.34*Ut(O),.28,.701,.28)}r(V,15091266,0,-.55,0,.306,.23,.306);for(let te of[-1,1])a(V,5121841,Ln(te*.266,-.63,0),Ln(te*.149,-1,0),.02);o(V,12151347,0,-1.076,0,.424,.27,.39),n(V,W,0,-.968,0,.48,.058,.427),l(V,0,-.72,.05,.64,16752418),p.push((te,O,ce)=>{V.position.set(-1.32+.67*Ut(te*.45),4.97+.16*cn(te*.81)+.19*ce,2.9),V.rotation.set(.05*cn(te),te*.48,.094*Ut(te*1.12)+.19*O)})}else if(x){let V=e(b,0,4.54,3.55);V.name="sleigh";for(let O of[-1,1]){let ce=O*.204;a(V,W,Ln(-.69,0,ce),Ln(.63,0,ce),.038),a(V,W,Ln(.63,0,ce),Ln(.8,.158,ce),.038);for(let G of[-.42,.42])a(V,W,Ln(G,0,ce),Ln(G,.19,ce),.035)}o(V,14826038,0,.22,0,1.17,.23,.59),o(V,16141884,-.548,.39,0,.165,.586,.56,0,0,.23);for(let O of[-1,1])n(V,O<0?2272928:16747056,O*.22,.493,0,.39,.39,.388),n(V,W,O*.22,.502,0,.084,.423,.406);l(V,.59,.403,0,.92,16759100);let te=e(V);for(let O=0;O<28;O++){let ce=u()*.04+.013;i(te,W,-.72-O*.05,u()*.26-.03,u()*.28,ce,ce,ce,0,0,0,!0)}p.push((O,ce,G,$)=>{let ue=2.92*Ut(.49*O);V.position.set(ue,5.02-.089*ue*ue+.1*Ut(3*O)+.18*G,3.55),V.rotation.y=.5*Ni*(1-Math.tanh(5*cn(.49*O))),V.rotation.z=-.16*ue*cn(.49*O)+.083*Ut(3*O),V.scale.setScalar(.81+.1*G),te.rotation.z=.09*Ut(O*6)+.14*G*Ut(5*$)})}else for(let[V,te,O]of[[-2.95,3.77,.91],[-1.68,3.89,.63]]){t(b,c,16765067,V,te-.66,3.36,.41*O,2.03,.39*O);let ce=e(b,V,te,3.77);ce.name="windmill";for(let G=0;G<4;G++){let $=G*Ni/2;n(ce,16771793,.497*cn($)*O,.497*Ut($)*O,0,.84*O,.174*O,.061*O,0,0,$),n(ce,14763056,.782*cn($)*O,.782*Ut($)*O,.034*O,.055*O,.17*O,.01*O,0,0,$)}i(ce,12273455,0,0,.05,.14*O,.14*O,.117*O),p.push(G=>{ce.rotation.z=G*O*.84})}let J=e(b,0,0,4);J.name="fireworks";for(let V=0;V<3;V++){let te=e(J,(V-1)*2.68,V===1?5.12:4.23,0);for(let O=0;O<64;O++){let ce=O*Ac/16,G=.92-Math.floor(O/16)*.154;i(te,[W,16745331,6946783][V],cn(ce)*G,Ut(ce)*G,0,.058,.026,.023,0,0,ce,!0)}p.push((O,ce,G,$,ue)=>{J.visible=ue;let xe=(O*.57+V/3)%1;te.scale.setScalar(.01+Ut(Ni*xe)*.883),te.rotation.z=xe*.29,te.position.y=(V===1?5.12:4.23)+.46*Ut(Ni*xe)})}return V=>{d.rotation.y=V}}var Is=(...s)=>new B(...s),{PI:Pr,sin:Yt,cos:Fi}=Math;function df({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,rock:c,rings:h,rand:u,moving:p}){r(s,2131328,-3.48,.053,.87,.943,.12,1.55),r(s,4442828,-3.48,.116,.87,.848,.028,1.422);for(let S=0;S<32;S++){let C=2*Pr*S/32;t(s,c,[15842433,13862740,16766109][S%3],-3.48+.927*Fi(C),.12,.87+1.49*Yt(C),.157,.101+.07*u(),.173,C)}for(let[S,C]of[[-.42,-.75],[-.64,-.26],[.44,.78],[.12,.98]]){r(s,4425827,-3.48+S,.141,.87+C,.182,.032,.205);for(let R=0;R<5;R++){let _=R*Pr*.4;i(s,16753834,-3.48+S+.061*Fi(_),.19,.87+C+.061*Yt(_),.054,.08,.054)}i(s,16761419,-3.48+S,.227,.87+C,.051,.056,.055)}let b=e(s,-3.48,.14,.87);b.name="duck",i(b,16761419,0,.135,0,.206,.179,.28),i(b,16768853,0,.366,.154,.172,.181,.172),i(b,16741403,0,.328,.315,.115,.057,.12);for(let S of[-1,1])i(b,1385272,S*.106,.396,.275,.032,.036,.026),i(b,16771968,S*.161,.167,-.027,.073,.088,.192);let A=e(s,-3.48,.154,.87);for(let S of[.32,.474])t(A,h,12253946,0,0,0,S,S*1.14,.091,Pr/2,0,0,!0);p.push((S,C,R)=>{b.position.set(-3.48+.29*Fi(S*1.36),.138+.032*Yt(3*S),.87+.53*Yt(S*1.36)),b.rotation.y=Math.atan2(-.29*Yt(S*1.36),.53*Fi(S*1.36)),b.rotation.x=.066*Yt(5*S)+R*.2,A.position.set(b.position.x,.154,b.position.z),A.scale.setScalar(.78+.14*Yt(S*3)+C*.27)});let y=e(s,3.54,.02,.28);y.rotation.y=-.23;for(let S of[-1,1]){for(let C of[-1,1])a(y,10836274,Is(S*.69,0,C*.69),Is(S*.69,2.38,0),.09),r(y,3560025,S*.69,.09,C*.66,.144,.186,.144);n(y,10836274,S*.69,.77,0,.094,.132,.962)}o(y,10836274,0,2.41,0,1.93,.18,.224);for(let S=0;S<17;S++){let C=(S-8)*.111;t(y,c,S%2?6071901:4425827,C,2.53+.049*Yt(S),.04,.159,.151,.194),S%3===0&&i(y,S%2?16740465:16761419,C,2.518,.19,.107,.099,.085)}let w=e(y,0,2.323,0);w.name="swing";for(let S of[-1,1]){for(let C of[-1,1])a(w,16765834,Is(S*.483,0,0),Is(S*.483,-1.69,C*.201),.024);n(w,10836274,S*.46,-1.51,-.22,.079,.55,.09)}o(w,16143680,0,-1.688,0,1.127,.138,.562),o(w,16751448,0,-1.343,-.208,1.13,.185,.111),p.push((S,C,R)=>{w.rotation.x=(.31+R*.19+C*.08)*Yt(2.31*S)});for(let S=0;S<3;S++){let C=e(s),R=[-1,1].map(_=>{let M=e(C);return i(M,[16746805,16765009,4781522][S],_*.114,0,.02,.123,.039,.127),i(M,16773283,_*.093,0,-.109,.089,.03,.082),M});p.push((_,M,L)=>{let N=_*(.84+S*.12)+S*2.7;C.position.set(2.79*Fi(N),2.17+.59*Yt(N*2)+L*.48,2.52+.47*Yt(N)),C.rotation.y=-N,R[0].rotation.z=.58+.92*Yt(14*_+S),R[1].rotation.z=-R[0].rotation.z})}for(let S=0;S<14;S++){let C=S*Pr/13,R=4.57*Fi(C),_=3.63*Yt(C);for(let L=0;L<5;L++){let N=.128*(L-2);i(s,L%2?4425827:8698177,R+N,.171,_,.062,.28,.064,0,0,-N*2)}let M=.38+.21*u();a(s,4425827,Is(R,.04,_),Is(R,M,_),.023);for(let L=0;L<6;L++){let N=Pr*L/3;i(s,[16737628,16770758,16758837][S%3],R+.108*Fi(N),M+.108*Yt(N),_,.083,.089,.054)}i(s,16761419,R,M,_+.064,.082,.084,.061,0,0,0,!0),S%2===0&&l(s,R,M,_+.091,.646,16757566)}}var Tg=(...s)=>new B(...s),{PI:Mn,sin:Ps,cos:pf,atan2:wg}=Math;function mf({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,moving:c,rock:h}){let b=(y,w=0,S=.119)=>Tg((4.62+w)*pf(y),S,(3.92+w)*Ps(y)),A=y=>wg(-3.92*pf(y),-4.62*Ps(y));for(let y=0;y<80;y++){let w=2*Mn*y/80,{x:S,z:C}=b(w);n(s,7617582,S,.066,C,.154,.094,.788,0,A(w));for(let R of[-.244,.244])a(s,3753802,b(w,R),b(w+Mn/40,R),.047)}for(let y=0;y<3;y++){let w=e(s);w.name=["engine","timber","bricks"][y],o(w,y?1602935:13908272,0,.37,0,1.321,.154,.675),n(w,2372161,0,.283,0,1.582,.079,.161);let S=[];for(let C of[-.402,.402]){let R=e(w,C,.298,0);S.push(R);for(let _ of[-1,1])r(R,2372161,0,0,_*.255,.158,.136,.158,Mn/2),r(R,16760124,0,0,_*.325,.115,.029,.115,Mn/2),n(R,13908272,0,0,_*.346,.191,.043,.033)}if(y===0){o(w,1602935,-.398,.67,0,.492,.53,.556);for(let C of[-1,1])n(w,16773045,-.403,.74,C*.283,.304,.227,.038,0,0,0,!0),n(w,2372161,-.403,.74,C*.309,.036,.227,.022);o(w,13908272,-.4,.986,0,.684,.111,.677),r(w,13908272,.218,.622,0,.234,.727,.234,0,0,Mn/2);for(let C of[-.076,.41])r(w,16760124,C,.622,0,.251,.049,.251,0,0,Mn/2);r(w,2372161,.432,.958,0,.093,.303,.093),r(w,16760124,.432,1.079,0,.132,.066,.132),r(w,16773045,.601,.633,0,.144,.059,.144,0,0,Mn/2,!0),l(w,.701,.633,0,1.23,16755767);for(let C=0;C<6;C++){let R=e(w);t(R,h,16772044,0,0,0,1,.92,1),c.push(_=>{let M=(_*1.12+C/6)%1;R.position.set(.428-1.42*M,1.12+.659*M+.12*Ps(Mn*M),.062*Ps(9*M)),R.scale.setScalar(.012+.123*Ps(Mn*M)),R.rotation.y=4*M})}}else{for(let C of[-1,1])n(w,12338730,0,.51,C*.311,1.18,.198,.064);if(y===1){for(let C of[-.151,.151,0]){let R=C===0?.752:.55;r(w,10770992,0,R,C,.135,1.152,.135,0,0,Mn/2);for(let _ of[-1,1])r(w,16764040,_*.578,R,C,.112,.014,.112,0,0,Mn/2)}for(let C of[-1,1])n(w,16760124,C*.338,.736,0,.067,.301,.402)}else for(let C=0;C<3;C++)for(let R=0;R<2;R++)n(w,C===1?16759891:15689543,(C-1)*.35,.545+R*.188,0,.329,.166,.528)}c.push((C,R,_)=>{let M=.39+.524*C-.339*y;w.position.copy(b(M,0,0)),w.rotation.y=A(M),w.position.y=.006*Ps(18*C+y)+.021*_;for(let L of S)L.rotation.z=-C*14.15})}}var tt=(...s)=>new B(...s),{PI:Ct,sin:Je,cos:At,min:Cc,max:Yn}=Math,ja=2*Ct,Rc=new on,Sg=new Ja(1,1,1,1,.12),Lr=new gr(1,0),Eg=new _r(1,12,8),Ic=new Ti(1,1,1,24),Ls=new mr(1,1,10),Pc=new vr(1,.08,6,40),Ag=new yr({roughness:.88}),Cg=new kt;function en(s,e=0,t=0,n=0){let i=new An;return i.position.set(e,t,n),s.add(i),i}function Rg(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);for(let[n,i]of[[0,1],[.3,.52],[.75,.09],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new bi(s)}function gf(s){let e=s==="snow",t=s==="wood",n=s==="yard",i=new An,r=[],o=[],a=new Map,l=t?11092010:e?2975093:1478278,c=t?2447718:e?10305070:13978936,h=16760118,u=11491634,p=15308627,m=16772548,x=2639442,v=9103,d=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,f=new mt,b=Rg();function A(F,k,ae,H,ne,ge,pe,E,T,Y=0,ie=0,fe=0,re=!1){let Ie=F.id+"/"+k.id+"/"+re;a.has(Ie)||a.set(Ie,{p:F,geo:k,lit:re,rows:[]}),f.position.set(H,ne,ge),f.rotation.set(Y,ie,fe,"YXZ"),f.scale.set(pe,E,T),f.updateMatrix(),a.get(Ie).rows.push([f.matrix.clone(),new g(ae)])}let y=(F,...k)=>A(F,Rc,...k),w=(F,...k)=>A(F,Sg,...k),S=(F,...k)=>A(F,Eg,...k),C=(F,...k)=>A(F,Ic,...k);function R(F,k,ae,H,ne=.04,ge=!1){let pe=ae.clone().lerp(H,.5),E=H.clone().sub(ae),T=new qt().setFromQuaternion(new xn().setFromUnitVectors(tt(0,1,0),E.clone().normalize()),"YXZ");A(F,ge?Rc:Ic,k,pe.x,pe.y,pe.z,ne,E.length(),ne,T.x,T.y,T.z)}function _(F,k,ae,H,ne,ge){let pe=new or(new ds({map:b,color:ge,depthWrite:!1,transparent:!0,opacity:.56,blending:Ai}));return pe.position.set(k,ae,H),pe.scale.setScalar(ne),F.add(pe),pe}function M(F,k,ae,H,ne,ge){let pe=new vt(new wi(ne,ge),new kt({map:b,color:1122874,depthWrite:!1,transparent:!0,opacity:.57}));pe.rotation.x=-Ct/2,pe.position.set(k,ae,H),F.add(pe)}function L(F,k,ae=0,H=0,ne=0,ge="y"){let pe=en(i,ae,H,ne);return r.push({a:F,b:k,node:pe,axis:ge,y:H}),pe}function N(F,k,ae,H=!1){C(i,6898995,F,.22*ae,k,ae*.045,.44*ae,ae*.045);for(let ne=0;ne<4;ne++){let ge=ae*(.25-ne*.038),pe=ae*(.28+ne*.178);A(i,Ls,(H?[1065561,1594219,2383993,4359570]:[479317,1537401,3773315,7057783])[ne],F,pe,k,ge,.46*ae,ge,.01,ne*.35),H&&A(i,Ls,14873599,F,pe+ae*.05,k,ge*.88,.39*ae,ge*.88,.015,ne*.35)}}function Z(F,k,ae,H){let ne=H?[12731733,15628675,16753825,16763320]:[3172425,4228181,7712599,11458665];R(i,7948081,tt(F,0,k),tt(F+.1,.66*ae,k),.14);for(let ge=0;ge<8;ge++){let pe=ge*2.4,E=ae*.195*(ge===7?0:1),T=F+E*At(pe),Y=k+E*Je(pe),ie=ae*(.55+ge*.052);R(i,7948081,tt(F,.32*ae,k),tt(T,ie,Y),.066),A(i,Lr,ne[Math.floor(ge/2)],T,ie,Y,.217*ae,.212*ae,.206*ae,ge,ge*.8);for(let fe=0;fe<7;fe++){let re=d()*6.28;A(i,Lr,ne[Cc(3,Math.floor(ge/2)+1)],T+.16*ae*At(re),ie+d()*.16*ae,Y+.16*ae*Je(re),.13,.14,.13,re)}}}function K(F,k,ae,H,ne){let ge=k;for(let pe=1;pe<=ne;pe++){let E=k.clone().lerp(ae,pe/ne);if(E.y-=H*Je(pe/ne*Ct),R(F,x,ge,E,.017),pe<ne)if(C(F,x,E.x,E.y-.03,E.z,.032,.08,.032),n){let T=[16737874,16762165,16773051,3123102][pe%4];A(F,Ls,T,E.x,E.y-.18,E.z,.158,.29,.028,Ct,0,.06*Je(pe))}else S(F,16770705,E.x,E.y-.123,E.z,.078,.099,.078,0,0,0,!0),pe%2&&_(F,E.x,E.y-.124,E.z,.76,16759609);ge=E}}function j(F,k,ae,H){C(F,l,k,ae+.09,H,.29,.175,.29),C(F,8903662,k,ae+.18,H,.251,.015,.251),A(F,Pc,m,k,ae+.18,H,.28,.28,.28,Ct/2)}function U(F,k,ae){let H=en(i,F,.195,k);H.scale.setScalar(ae),w(H,16035682,0,.65,0,1.66,1.3,1.62);for(let ne=0;ne<7;ne++)y(H,ne%2?16302202:16036708,0,.11+ne*.196,.82,1.64,.185,.05);for(let ne of[-1,1]){y(H,m,ne*.79,.69,.85,.13,1.38,.1),y(H,c,ne*.492,1.59,0,1.21,.16,2.1,0,0,-ne*.57),y(H,m,ne*.492,1.59,1.07,1.21,.165,.075,0,0,-ne*.57);for(let ge=0;ge<6;ge++)y(H,c,ne*.493,1.659,ge*.353-.88,1.23,.092,.057,0,0,-ne*.57)}for(let ne=0;ne<6;ne++)y(H,u,0,1.32+ne*.094,.8,1.6-ne*.29,.104,.06);for(let[ne,ge,pe]of[[m,.477,.887],[3677986,.396,.927]])y(H,ne,0,.318,pe,2*ge,.636,.045),C(H,ne,0,.623,pe,ge,.044,ge,Ct/2);w(H,m,0,1.35,.96,.46,.115,.065);for(let ne of[-1,1])for(let ge of[-1,1])S(H,m,ne*.245,1.35+ge*.067,.96,.093,.092,.048);M(H,0,.01,0,3.8,3.8)}let W={root:i,group:en,place:A,box:y,oval:S,pipe:C,slab:w,beam:R,glow:_,cone:Ls,rock:Lr,rings:Pc,rand:d,moving:o,wood:t,winter:e,yard:n},P=ff(W),z=t?5.23:5.06,q=t?4.51:4.24,J=new Ti(1,1,1,80);for(let[F,k,ae,H]of[[3480363,-.78,.169,1.04],[14060867,-.663,.084,1.032],[6435127,-.432,.397,1.014],[16232537,-.23,.079,1.018],[9916982,-.157,.112,1.008],[e?13494015:t?13666641:7710292,-.047,.149,1]])A(i,J,F,0,k,0,z*H,ae,q*H);for(let F=0;F<64;F++){let k=ja*F/64,ae=z*1.012*At(k),H=q*1.012*Je(k),ne=F%4?.04:.074;S(i,F%4?h:16772252,ae,-.43,H,ne,ne,ne,0,0,0,!0),F%4===0&&_(i,ae,-.43,H,.687,16747052)}if(n){df(W),Z(-3.33,-1.69,3.56,!0),Z(3.15,-2.14,3.07,!1),w(i,u,-1.38,.096,-.7,1.97,.192,1.96),U(-1.38,-.7,1.08);for(let k=0;k<8;k++)w(i,[15652001,16244398,14861201][k%3],.3+k%2*.74+k*.1,.057,1.57+Math.floor(k/2)*.498,.68,.102,.456,0,.08*Je(k));K(i,tt(-3.23,3.11,-1.48),tt(3.32,2.88,-1.48),.43,15);let F=en(i);F.name="flowers";for(let k=0;k<14;k++){let ae=(k<7?-1:1)*(1.68+k%7*.25),H=2.67+.17*Je(k*3),ne=.39+.14*At(k);C(F,3566134,ae,ne*.5,H,.025,ne,.025);for(let ge=0;ge<5;ge++)S(F,[m,16744580,16759879][k%3],ae+.105*At(ja*ge/5),ne+.105*Je(ja*ge/5),H,.084,.085,.064);S(F,h,ae,ne,H+.055,.087,.089,.057)}o.push((k,ae,H,ne,ge,pe)=>{let E=Yn(H*.55,pe);F.visible=E>0,F.scale.y=E*(1+.07*Je(5*k)),F.rotation.z=.022*Je(k*4)*H,ge&&(F.scale.y*=1.35)})}else if(t){mf(W);for(let[E,T,Y]of[[-3.68,-.54,2.05],[-2.8,-1.98,2.8],[.49,-2.86,3.48],[1.76,-2.36,2.45]])N(E,T,Y);let F=en(i,3.18,0,-.66);w(F,x,0,.185,0,1.23,.42,1.29);for(let E of[-1,1])for(let T of[-1,1])y(F,h,E*.26,2.16,T*.26,.096,4.12,.096);for(let E=0;E<6;E++)for(let T of[-1,1]){let Y=E%2?.26:-.26,ie=.32+E*.64;R(F,h,tt(Y,ie,T*.262),tt(-Y,ie+.64,T*.262),.052),R(F,h,tt(T*.26,ie,Y),tt(T*.26,ie+.64,-Y),.052)}w(F,h,0,4.06,0,1.07,.75,1.16),w(F,x,-.045,4.126,.04,1.066,.411,1.14),y(F,h,0,4.124,.622,.073,.48,.05);for(let E of[4.5,4.92])y(F,h,-1.5,E,0,5.55,.106,.288);for(let E=0;E<11;E++)R(F,h,tt(E*.492-4.19,E%2?4.5:4.92,0),tt((E+1)*.492-4.19,E%2?4.92:4.5,0),.06);w(F,x,.91,4.39,0,.82,.59,.79),R(F,x,tt(-4.18,4.95,0),tt(0,5.66,0),.026),R(F,x,tt(0,5.66,0),tt(1.18,4.95,0),.026),C(F,h,0,5.22,0,.061,.9,.061);let k=en(F,-3.18,4.52,0);k.name="lift",w(k,x,0,-.075,0,.39,.189,.347);for(let E of[-1,1])C(k,h,E*.113,-.054,.185,.069,.061,.069,Ct/2);S(F,16746293,0,5.71,0,.082,.113,.082,0,0,0,!0);let ae=_(F,0,5.73,0,.85,16751399);for(let E=0;E<11;E++)S(F,16772252,-4.06+E*.487,4.51,.173,.055,.055,.054,0,0,0,!0);R(k,x,tt(0,0,0),tt(0,-.78,0),.022),w(k,h,0,-.78,0,.24,.25,.19);for(let E of[-1,1])R(k,x,tt(0,-.86,0),tt(E*.79,-1.37,0),.02);w(k,u,0,-1.37,0,2.34,.235,.21);for(let E of[-1,1])y(k,h,E*.79,-1.37,0,.109,.254,.236);let H=en(F,0,5.56,0);H.name="pennant";for(let E=0;E<10;E++)y(H,15813682,-.05-.1*E,-.19,.04*Je(E),.103,.46-.042*E,.05);o.push((E,T,Y,ie,fe)=>{k.rotation.z=.066*Je(1.77*E)+.18*Y*Je(5*ie),k.position.x=-2.83+1.074*Je(E*.71)+.29*Y,k.scale.y=.847+.111*At(E*1.42)+.038*T,ae.material.opacity=.52+.36*Je(E*4.77),H.visible=fe,H.rotation.y=.27*Je(E*4),H.rotation.z=.11*Je(E*5)});for(let E=0;E<3;E++)for(let T=0;T<3-E;T++){let Y=-2.9+T*.408+E*.202,ie=.2+E*.34;C(i,u,Y,ie,1.43,.2,1.54,.2,Ct/2),C(i,16765322,Y,ie,2.206,.17,.028,.17,Ct/2),C(i,p,Y,ie,2.222,.104,.01,.104,Ct/2)}let ne=en(i,2.47,.025,1.82);for(let E of[-1,1])for(let T of[-1,1])y(ne,u,E*.54,.32,T*.245,.097,.72,.102,T*.26);w(ne,16107648,0,.71,0,1.66,.14,.697);let ge=en(ne,-.48,.88,.057);ge.name="hammer",y(ge,x,.81,0,0,.168,.184,.452),y(ge,11752744,.371,0,0,.795,.12,.099);let pe=en(ne,.33,.89,.057);for(let E=0;E<12;E++)y(pe,E%2?m:h,.44*At(E*2.4),.15+.45*d(),.43*Je(E*2.4),.072,.095,.044,E,E*.8);o.push((E,T,Y,ie)=>{let fe=(Y>0?ie:E)*1.5%1,re=Je(Ct*fe);ge.rotation.z=(.31+Y*.9)*re+.45*T,pe.visible=fe<.52,pe.scale.setScalar((.35+Y*.65)*(1-fe*.9)),pe.position.y=.89+fe*.66});for(let E of[-1,1])C(i,x,E*2.51,1.29,-1.6,.045,2.58,.045);K(i,tt(-2.51,2.56,-1.6),tt(2.51,2.56,-1.6),.32,12)}else{for(let[H,ne,ge]of[[-3.6,.38,2.69],[-3.13,-1.69,4.1],[-1.95,-2.39,3.3],[2.98,-2.2,4.19],[3.56,-.92,2.45]])N(H,ne,ge,!0);for(let[H,ne,ge]of[[-3.6,.38,2.69],[-3.13,-1.69,4.1],[2.98,-2.2,4.19]])for(let pe=0;pe<21;pe++){let E=pe*.86,T=ge*(.257-pe*.008),Y=H+T*At(E),ie=ge*(.141+.035*pe),fe=ne+T*Je(E);S(i,[16758049,16767861,16745299][pe%3],Y,ie,fe,.062,.062,.062,0,0,0,!0),pe%5===1&&_(i,Y,ie,fe,.67,16754743)}let F=en(i,3.83,.012,.67);F.rotation.y=-.71;for(let[H,ne]of[[.386,.475],[.966,.359]])S(F,15924223,0,H,0,ne,ne,ne);for(let H of[-1,1])S(F,x,H*.128,1.017,.328,.04,.045,.033),R(F,u,tt(H*.32,.539,0),tt(H*.741,.955,0),.043);A(F,Ls,16742691,0,.957,.464,.073,.291,.073,Ct/2),C(F,14428729,0,.745,0,.365,.124,.365),w(F,14428729,-.147,.581,.388,.134,.418,.072),C(F,x,0,1.242,0,.41,.076,.41),C(F,x,0,1.407,0,.266,.333,.266),C(F,h,0,1.331,0,.269,.089,.269);for(let H=0;H<8;H++){let ne=-2.51+.356*H,ge=2.63+.078*H+.129*At(H*Ct);S(i,8957902,ne,.035,ge,.107,.008,.077);for(let pe=-1;pe<2;pe++)S(i,8957902,ne+.114,.035,ge+pe*.068,.043,.009,.038)}let k=L(.56,.6,0,0,0,"x");for(let H of[-1,1])y(k,u,H*2.48,1.09,-1.938,.145,2.18,.15);for(let H=0;H<10;H++)y(k,H%2?12014642:12938046,0,2.15+H*.19,-1.86,5.15-H*.517,.187,.134);for(let H of[-1,1])R(k,m,tt(0,4.09,-1.7),tt(H*2.68,2.084,-1.7),.135,!0),R(k,15727615,tt(0,4.18,-1.74),tt(H*2.76,2.124,-1.74),.121),K(k,tt(0,4.06,-1.58),tt(H*2.59,2.11,-1.58),.099,8);C(k,m,0,2.819,-1.735,.56,.14,.56,Ct/2),A(k,Ic,16763479,0,2.819,-1.648,.465,.064,.465,Ct/2,0,0,!0);for(let H of[0,Ct/2])y(k,u,0,2.819,-1.568,.083,1.006,.077,0,0,H);_(k,0,2.82,-1.453,2.56,16756276);let ae=new vs(16753991,9.3,6,1.84);ae.position.set(.13,2.33,-.57),i.add(ae),o.push((H,ne,ge,pe,E,T)=>{ae.intensity=2.2+T*7.1+ge*8+ne*3}),w(i,u,-1.24,.096,-.53,1.65,.192,1.4),w(i,12004655,-1.24,.33,-.53,1.65,.28,1.4),w(i,m,-1.24,.462,-.53,1.55,.186,1.3);for(let H=0;H<6;H++)w(i,H%2?13452600:14909266,-1.954+H*.181,.567,-.53,.174,.075,1.31);for(let H of[-2.97,3.09]){let ne=H<0?1.69:1.934;C(i,x,H,ne*.5,1.67,.065,ne,.065),w(i,x,H,ne,1.67,.442,.132,.43),A(i,Rc,16767603,H,ne+.285,1.67,.319,.46,.319,0,0,0,!0);for(let ge of[-1,1])for(let pe of[-1,1])y(i,x,H+ge*.166,ne+.285,1.67+pe*.166,.029,.489,.029);A(i,Ls,x,H,ne+.672,1.67,.382,.317,.382),_(i,H,ne+.266,1.67,1.97,16752447)}}for(let F=0;F<78;F++){let k=ja*(F+d()*.45)/78,ae=.93+d()*.078,H=At(k)*(e?4.65:n?4.81:3.96),ne=Je(k)*(e?4.04:n?3.92:3.26),ge=H*ae,pe=ne*ae;if(!(pe>1.3&&Math.abs(ge)<1.9||n&&Math.abs(ge)>2.49&&pe>-.84&&pe<2.48)){if(e)S(i,F%3?15398399:14282751,ge,.069,pe,.23+d()*.285,.12+d()*.265,.35);else if(t)A(i,Lr,[8734259,10508859,11758147,13599569][F%4],ge,.005,pe,.14+d()*.18,.12+d()*.21,.184,d(),d());else if(A(i,Lr,[3696965,5474610,7513660,9815641][F%4],ge,.082,pe,.213+d()*.18,.14+d()*.29,.292,d()),F%3===0)for(let E=0;E<4;E++)S(i,[16767029,16740701,m][E%3],ge+.213*At(E*2),.34+.096*d(),pe+.177*Je(E*2),.066,.071,.066)}}for(let F=0;F<12;F++){let k=L(F*.015,(F+1)*.015,-2.31+F*.42,.067,-.237,"z");w(k,[15310167,16760182,15708014][F%3],0,.066,0,.416,.129,3.349);for(let ae of[-1,1])C(k,u,0,.136,ae*1.522,.028,.01,.028)}for(let F of[-1,1])for(let k of[-1.86,1.34]){let ae=L(.18,.22,F*2.52,.05,k);w(ae,l,0,1.058,0,.244,2.117,.244),w(ae,m,0,2.162,0,.298,.128,.3),w(ae,x,0,.22,0,.293,.386,.292)}for(let F=0;F<10;F++){let k=L(.22+F*.017,.237+F*.017,0,.174+F*.194,-1.855,"x");y(k,[u,t?13662517:e?12806460:13598022][F%2],0,.092,0,4.963,.19,.146);for(let ae of[-1,1])S(k,x,ae*2.245,.09,.078,.028,.028,.019)}for(let F of[-1,1]){let k=L(.39,.42,F*2.52,.18,-.266,"z");for(let ae of[.098,1.702])y(k,l,0,ae,0,.157,.142,3.126);for(let ae=0;ae<12;ae++){let H=.42+ae*.015,ne=L(H,H+.015,F*2.52,.326,-1.594+ae*.239);n?w(ne,ae%2?16370561:16234092,0,.737,0,.088,1.496,.152):(C(ne,e?4158076:x,0,.739,0,.041,1.504,.041),ae%3===0&&w(ne,h,0,.741,0,.105,.135,.11))}}for(let F=0;F<10;F++){let k=L(.6+F*.034,.634+F*.034,0,2.198,-1.996+F*.359,"x");if(t)w(k,c,0,.287+F*.035,0,5.632,.144,.364,-.095),y(k,4625813,0,.37+F*.035,0,5.6,.035,.057,-.095);else{let ae=e?.64:.333;for(let H of[-1,1]){let ne=1.409*Math.tan(ae),ge=2.835/At(ae);w(k,c,H*1.409,ne,0,ge,.162,.378,0,0,-H*ae),e?w(k,15399167,H*1.409,ne+.152,0,ge,.17,.391,0,0,-H*ae):y(k,15035200,H*1.409,ne+.074,0,ge,.055,.077,0,0,-H*ae),F===9&&y(k,m,H*1.409,ne,.187,ge,.209,.106,0,0,-H*ae)}}}if(t)for(let F of[-1,1])for(let k of[-1.86,1.34]){let ae=L(.595,.6,F*2.52,2.165,k);y(ae,l,0,k>0?.27:.115,0,.214,k>0?.54:.23,.214)}let V=L(.94,.97,1.72,.202,.548);j(V,0,0,0);let te=L(.97,1,0,0,0);K(te,tt(-2.51,2.138,1.35),tt(2.51,2.138,1.35),.313,14);let O=new vs(16756564,4.25,5.7,1.72);O.position.set(t?-1.41:1.75,2.45,3.18),i.add(O),o.push((F,k,ae,H,ne)=>{O.intensity=(e?5.7:3.67)+.39*Je(2*F)+ae*1.72+k*2+(ne?1.57:0)});let ce=lf(Hr.kennels[n?"yard":t?"wood":"snow"][0]),G=ce.mesh;i.add(G),G.frustumCulled=!1,G.castShadow=!0,G.scale.setScalar(1.57),G.rotation.y=n?1.06:t?-.94:.85;let $=n?-.44:t?.27:-.09;M(i,$,.119,2.112,2.68,1.31),M(i,$,.039,2.112,2.89,1.51);let ue=en(i,t?-1.378:1.55,.252,2.51);ue.name="ball",S(ue,14826029,0,0,0,.228,.228,.228),A(ue,Pc,m,0,0,0,.219,.219,.219,.863,.322);let xe=new ft,de=[],we=e?310:50;for(let F=0;F<we;F++)de.push(d()*8-4,d()*5.6,d()*6.6-3.3);xe.setAttribute("position",new Ke(de,3));let oe=new fr(xe,new gs({color:e?16777215:t?16768101:16768172,size:e?.12:.153,map:b,transparent:!0,opacity:.93,depthWrite:!1}));oe.frustumCulled=!1,i.add(oe);let D=en(i);for(let F=0;F<30;F++){let k=F*2.4,ae=.7+d()*1.7;y(D,[h,15223877,2144406,m][F%4],At(k)*ae,d()*2.38,Je(k)*ae,.068,.168,.034,k,F,F*1.36)}for(let{p:F,geo:k,lit:ae,rows:H}of a.values()){let ne=new Mi(k,ae?Cg:Ag,H.length);H.forEach(([pe,E],T)=>{ne.setMatrixAt(T,pe),ne.setColorAt(T,E)});let ge=!0;for(let pe=F;pe;pe=pe.parent)pe.name==="horizon"&&(ge=!1);ne.castShadow=ne.receiveShadow=ge&&!ae,F.add(ne)}let ke=cf(i,r,a,e);function se(F,k,ae=10,H=10,ne=!1){ke.update(k);for(let{a:Te,b:_e,node:Se,axis:Be,y:De}of r){let Ee=ht.smoothstep(k,Te,_e);Se.visible=Ee>0,Se.scale[Be]=Yn(.002,Ee),Se.position.y=De}let ge=e?5.4:t?2.67:2.4,pe=ne&&H<ge?.44:Cc(1,Yn(0,H/ge)),E=pe===1?0:Je(Ct*pe),T=pe*ge,Y=Math.pow(Yn(0,Je(.89*F-.4)),6)*(1-E),ie=Yn(0,1-ae/2.5),fe=n?Math.abs(Je(Ct*pe*3))*E+Y*.4:0,re=Yn(Yn(0,Je(ae*8))*ie,fe*.85),Ie=e?E*Je(T*18)+Y*.41*Je(F*11):0,ve=t?E+Y*.62:0;for(let Te of o)Te(F,ie,E,T,k===1,k);ue.position.x=t?-1.378:1.55-(n?.5*E+.25*Y:0),ue.position.y=.252+Yn(re*.61,fe*1.62),ue.rotation.y=F*.23+ie*6+E*8,G.position.set($+(n?.24*E+.087*Y:0),.046+re*.481,2.112),ce.body.position.y=.59+.013*Je(3*F),ce.body.rotation.x=-re*.235-.12*ve+.06*Y,ce.body.rotation.z=.105*Ie,ce.head.rotation.set(-.178+.05*Je(2*F)-.38*fe,-G.rotation.y*.56-.34+.185*Je(F*1.61)+.47*Ie+.44*E*(n?1:0),.106*At(F*1.411)+.28*ve+.13*Ie),ce.tail.rotation.y=(.68+ie*.46+E*.37)*Je(F*6.9+E*5),ce.tail.rotation.x=.175*At(F*5),ce.jaw.rotation.x=.149+.041*Je(F*6)+ie*.124,ce.tongue.rotation.x=-ce.jaw.rotation.x*.33;for(let{s:Te,node:_e}of ce.ears)_e.rotation.z=Te*(.084+.072*At(F*6)+re*.31);for(let{eye:Te}of ce.eyes)Te.scale.y=1-.93*Math.pow(Yn(0,At(F*1.63+.8)),170);for(let{front:Te,knee:_e,paw:Se,wrist:Be,x:De,z:Ee}of ce.legs){let We=Te&&De>0?ve*(.32+.068*Je(T*9))+(e?.225*Y:0):0,X=re*(Te?.22:.104)+We,ye=re*(Te?.15:-.128)+We*.7;Se.position.set(De,.052+X,Ee+ye),Be.position.copy(Se.position),_e.position.set(De,.318+X*.45,Ee+.51*ye-(Te?1:-1)*X*.32),Se.rotation.x=re*(Te?-.26:.46)}let Le=xe.attributes.position;for(let Te=0;Te<we;Te++)Le.setXYZ(Te,de[Te*3]+.28*Je(F*.71+Te)+E*.86*At(T*3+Te),5.6-(de[Te*3+1]+F*(.33+.113*(Te%4)))%5.6,de[Te*3+2]+E*.81*Je(T*3+Te));Le.needsUpdate=!0,D.visible=ie>0,D.position.y=.115+(1-ie)*3.49,D.rotation.y=ae*1.3,D.scale.setScalar(Cc(1,ie*3))}return{root:i,parts:r,tick:se,pet:ce,plan:ke,faceCamera:P}}var Ds=s=>new Intl.NumberFormat("ru-RU").format(s)+" \u20BD";function xf(s,e){let t=s.trim().replace(/[ \u00a0\u202f]/g,"");if(!/^\d+$/.test(t))return null;let n=Number(t);return n>0&&n<=2e4-e?n:null}function Qa(s){return s===2e4?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E\u0441\u0431\u043E\u0440\u0430 \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":s<3600?"\u042D\u0442\u0430\u043F 1 \u0438\u0437 4 \xB7 \u041D\u0430\u0441\u0442\u0438\u043B":s<12e3?"\u042D\u0442\u0430\u043F 2 \u0438\u0437 4 \xB7 \u041E\u0433\u0440\u0430\u0434\u0430":s<18800?"\u042D\u0442\u0430\u043F 3 \u0438\u0437 4 \xB7 \u041A\u0440\u044B\u0448\u0430":"\u042D\u0442\u0430\u043F 4 \u0438\u0437 4 \xB7 \u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E"}var Ze=s=>document.querySelector(s),Br=s=>[...document.querySelectorAll(s)],Ht=Ze("#scene"),Nc=Ze("dialog"),Fr=Ze("#amount"),Rt="yard",at=8400,oi=8400,Us=8400,kr=-10,Nt=matchMedia("(prefers-reduced-motion: reduce)").matches,Tn=.4,_f=performance.now(),Or,Bi,ki,bn,Dr,Ur,Oi,Nr,ai=0,Dn=0,hn=!0,Lc=new Map,Dc=Yc(Ht,"kennels"),Ig={yard:"\u0411\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u044F\u0447",wood:"\u0412\u0437\u044F\u0442\u044C \u043C\u043E\u043B\u043E\u0442\u043E\u043A",snow:"\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0438\u044F\u043D\u0438\u0435"},yf,Fc=!1,zi=-10,Ns=-10;function el(s){Fc=s,Ze("#plan-note").hidden=!s,Ze("#preview").setAttribute("aria-pressed",String(s)),Ze("#preview").textContent=s?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0431\u043E\u0440":"\u0413\u043E\u0442\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442",hn=!0}function Oc(){zi=Nt&&zi===Tn?-10:Tn,hn=!0}Ze("#play").onclick=Oc;Ze("#preview").onclick=()=>el(!Fc);var Pg=Zc(2e4,s=>{s===2e4&&at!==s&&(Ns=Tn),s!==2e4&&(Ns=-10),s===0?zi=-10:!Nt&&s>at&&Qa(s)!==Qa(at)&&Oc(),el(!1),at=oi=Us=s,kr=-10,hn=!0,Ze("#reaction").textContent="",tl()});function tl(){Ze("#total").textContent=Ds(at),Ze("#percent").textContent=Math.floor(at*100/2e4)+" %",Pg(at),Ze(".bar div").style.width=at*100/2e4+"%",Ze("#phase").textContent=Qa(at),Ze("#remaining").textContent=at===2e4?"\u0412\u0441\u044F \u0441\u0443\u043C\u043C\u0430 \u0441\u043E\u0431\u0440\u0430\u043D\u0430":"\u0414\u043E \u0446\u0435\u043B\u0438 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+Ds(2e4-at),Ze("#preview").hidden=at===2e4,Ze("#notice").textContent=at===2e4?"\u0414\u0435\u043C\u043E \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0431\u043E\u0440 \u0441\u0440\u0435\u0434\u0441\u0442\u0432. \u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.":"\u0412\u0441\u0435 \u0441\u0443\u043C\u043C\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0414\u0435\u043D\u044C\u0433\u0438 \u043D\u0435 \u0441\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F.",Ze("#help span").textContent=at===2e4?"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E":"\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u0432\u043E\u043B\u044C\u0435\u0440\u043E\u043C"}function Mf(s){Rt=s,zi=-10,Ze("#play").textContent=Ig[Rt],Dc.select(Rt),document.body.dataset.scene=Rt;for(let t of Br("[data-view]"))t.setAttribute("aria-pressed",t.dataset.view===Rt);if(!Bi)return;Oi&&Or.remove(Oi.root),Lc.has(s)||Lc.set(s,gf(s)),Oi=Lc.get(s),Or.add(Oi.root),yf=Dc.bind(Oi.root,ki,()=>{hn=!0});let e=Rt==="snow";bn.color.set(e?12048639:Rt==="yard"?16768942:16759937),bn.intensity=e?1.52:Rt==="yard"?2.39:2.68,Dr.color.set(e?10340095:14285823),Dr.groundColor.set(e?6189455:6397083),Dr.intensity=e?1.37:1.55,Ur.color.set(e?6744308:Rt==="yard"?9303530:7728619),Ur.intensity=e?1.88:1.52,ai=Dn=0,hn=!0,bf()}function bf(){let s=Ht.clientWidth/Math.max(1,Ht.clientHeight);Bi.setSize(Ht.clientWidth,Ht.clientHeight,!1);let e=Math.max(Rt==="yard"?11.92:11.24,(Rt==="wood"?9.91:Rt==="yard"?10.46:9.85)*s);Object.assign(ki,{left:-e/2,right:e/2,top:e/(2*s),bottom:-e/(2*s)}),ki.updateProjectionMatrix(),hn=!0}function Tf(s){let e=Math.min(.09,(s-_f)*.001);_f=s,Nt||(Tn+=e);let t=Tn-kr;oi=Nt||t>1.75?at:Us+(at-Us)*ht.smoothstep(t,0,1.75);let i=Math.abs(Dn-ai)>1e-4;if(ai=Nt||!i?Dn:ht.lerp(ai,Dn,1-Math.exp(-e*12)),hn||!Nt||i){let r=Rt==="wood"?2.09:Rt==="yard"?1.77:1.82,o=(Rt==="wood"?.38:-.419)+ai+.046*Math.sin(Tn*.39);ki.position.set(13*Math.sin(o),r+(Rt==="yard"?6.62:5.06),13*Math.cos(o)),ki.lookAt(0,r,0),Oi.faceCamera(o);let a=at===2e4&&oi===2e4?Tn-Ns:10;Oi.tick(Tn,Fc?1:oi/2e4,Nt?10:Math.min(t,a),Math.min(Tn-zi,a),Nt),Bi.render(Or,ki),yf(),Ht.dataset.progress=String(Math.round(oi)),hn=!1}requestAnimationFrame(Tf)}function Lg(){let s=Ht.getContext("webgl2",{alpha:!0,antialias:!0});if(!s){Ze("#playback").hidden=!0,Dc.select(Rt),Ze("#fallback").hidden=!1,Ze("#tools").hidden=!0,Ze("#tools").style.display="none";return}Bi=new Ya({canvas:Ht,context:s,alpha:!0,antialias:!0}),Bi.setPixelRatio(Math.min(2,devicePixelRatio)),Bi.shadowMap.enabled=!0,Bi.shadowMap.type=Jo,Or=new sr,ki=new Ei(-6,6,5,-5,.1,80),Dr=new br(16776175,15060691,1.7),bn=new ys(16772308,2.4),bn.position.set(-5,9,4),bn.castShadow=!0,Object.assign(bn.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:28}),bn.shadow.camera.updateProjectionMatrix(),bn.shadow.mapSize.set(1024,1024),bn.shadow.normalBias=.023,bn.shadow.bias=-32e-5,Ur=new ys(16640705,1.47),Ur.position.set(4,4,-5),Or.add(bn,Dr,Ur),Mf(Rt),new ResizeObserver(bf).observe(Ht),requestAnimationFrame(Tf)}function wf(){Ze("#motion").setAttribute("aria-label",Nt?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435":"\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435"),Ze("#motion path").setAttribute("d",Nt?"M7 4v16l12-8Z":"M8 5v14m8-14v14"),hn=!0}for(let s of Br("[data-view]"))s.onclick=()=>Mf(s.dataset.view);Ze("#left").onclick=()=>Dn-=.52;Ze("#right").onclick=()=>Dn+=.52;Ze("#home").onclick=()=>{Dn=ai%(Math.PI*2),ai=Dn,Dn=0,hn=!0};Ze("#motion").onclick=()=>{Nt=!Nt,Nt&&(oi=Us=at,kr=zi=Ns=-10),wf()};Ht.onpointerdown=s=>{!s.isPrimary||s.button!==0||(Ht.setPointerCapture(s.pointerId),Nr={id:s.pointerId,x:s.clientX,turn:ai})};Ht.onpointermove=s=>{Nr?.id===s.pointerId&&(Dn=Nr.turn-(s.clientX-Nr.x)*6/Ht.clientWidth)};Ht.onlostpointercapture=()=>Nr=null;Ht.onkeydown=s=>{let e={ArrowLeft:"#left",ArrowRight:"#right",Home:"#home"," ":"#home"}[s.key];e&&(s.preventDefault(),Ze(e).click())};function nl(s){Fr.value=s,Ze("#error").textContent="";for(let e of Br("[data-amount]"))e.setAttribute("aria-pressed",Number(e.dataset.amount)===Number(s))}for(let s of Br("[data-amount]"))s.onclick=()=>nl(s.dataset.amount);Fr.oninput=()=>nl(Fr.value);Ze("#rest").onclick=()=>nl(2e4-at);Ze("#close").onclick=()=>Nc.close();var vf;Ze("#help").onclick=()=>{if(at===2e4){el(!1),at=oi=Us=0,kr=zi=Ns=-10,hn=!0,Ze("#reaction").textContent="",tl();return}for(let s of Br("[data-amount]"))s.disabled=Number(s.dataset.amount)>2e4-at;nl(Math.min(1500,2e4-at)),Ze("#rest").textContent="\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043E\u0441\u0442\u0430\u0442\u043E\u043A \xB7 "+Ds(2e4-at),Nc.showModal()};Ze("form").onsubmit=s=>{s.preventDefault();let e=xf(Fr.value,at);if(!e){Ze("#error").textContent="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u043E\u0442 1 \u0434\u043E "+Ds(2e4-at),Fr.focus();return}el(!1),Us=oi,at+=e,kr=Nt?-10:Tn,hn=!0,at===2e4?Ns=Tn+(Nt?0:1.75):Nt||Oc(),Nc.close(),tl(),Ze("#reaction").textContent=at===2e4?"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0426\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430.":"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! +"+Ds(e),clearTimeout(vf),vf=setTimeout(()=>Ze("#reaction").textContent="",3200)};tl();wf();Lg();})();
