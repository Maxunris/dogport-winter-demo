(()=>{var dn={food:{road:["sanni","tolik","justin","freesia"],kitchen:["justin","sanni","tolik","freesia"],mill:["freesia","sanni","justin"]},kennels:{yard:["alfa","justin","sanni"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};var ld={road:["\u0421\u0430\u043D\u043D\u0438 \u0438 \u0422\u043E\u043B\u0438\u043A","\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u043C\u0438\u0441\u043A\u0430\u043C","842f49"],kitchen:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u0423\u0436\u0438\u043D \u0443 \u0448\u0435\u0444\u0430","833943"],mill:["\u0424\u0440\u0435\u0437\u0438\u044F","\u041D\u0430 \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0435","623776"],yard:["\u0410\u043B\u044C\u0444\u0430","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438","266675"],wood:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u041C\u043E\u0439 \u0442\u0451\u043F\u043B\u044B\u0439 \u0443\u0433\u043E\u043B\u043E\u043A","813744"],snow:["\u0421\u0430\u043D\u043D\u0438","\u041F\u043E\u0434 \u0441\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0441\u0438\u044F\u043D\u0438\u0435\u043C","235778"],garden:["\u0424\u0440\u0435\u0437\u0438\u044F","\u0412 \u0441\u0430\u0434\u0443 \u0443 \u0431\u0430\u0431\u043E\u0447\u0435\u043A","8d365b"],clinic:["\u0422\u043E\u043B\u0438\u043A","\u0421\u0435\u0440\u0434\u0446\u0435 \u0440\u044F\u0434\u043E\u043C","336272"],sky:["\u0410\u043B\u044C\u0444\u0430","\u041A\u0443\u0440\u0441 \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B","443486"]};function cd(s){let e=Array.from(s.trim().replace(/\s+/gu," ")).slice(0,18).join("");return e?e+", \u0441\u043F\u0430\u0441\u0438\u0431\u043E!":"\u041B\u043E\u0432\u0438 \u043B\u0430\u043F\u0443!"}function hd(s,e){let t=Math.min(1,Math.max(0,(e-.24)*2.8));s.save(),s.translate(360,1022),s.rotate(-.16);let n=1+.32*Math.sin(Math.PI*t);s.scale(n,n),s.globalAlpha=.12+.88*t,s.strokeStyle=s.fillStyle="#ffcb9c",s.lineWidth=3,s.beginPath(),s.arc(0,0,66,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(-26,12),s.bezierCurveTo(-7,-19,7,-19,26,12),s.bezierCurveTo(49,44,12,30,0,30),s.bezierCurveTo(-12,30,-49,44,-26,12),s.fill();for(let[i,r,o]of[[-32,-10,-.5],[-11,-28,-.16],[11,-28,.16],[32,-10,.5]])s.beginPath(),s.ellipse(i,r,9,13,o,0,Math.PI*2),s.fill();for(let i=0;i<10;i++)s.rotate(Math.PI/5),s.globalAlpha=Math.sin(Math.PI*t),s.beginPath(),s.moveTo(0,70+44*t),s.lineTo(0,76+78*t),s.stroke();s.restore()}function rh(s,e,t,n,i){let[r,o,a]=ld[e],l=s.createRadialGradient(360,580,80,360,600,720);l.addColorStop(0,"#"+a),l.addColorStop(.83,"#211b40"),l.addColorStop(1,"#14152c"),s.fillStyle=l,s.fillRect(0,0,720,1280),s.save();for(let u=0;u<72;u++){let h=(u*173+57)%717,d=(97*u+1278-i*12%1280+1280)%1280,m=Math.sin(i*2+u*51);s.globalAlpha=.5+m*.33,s.fillStyle="#ffebc0";let g=u%7===0?6+m*2:1+u%3;s.fillRect(h-g,d-1,g*2,2),s.fillRect(h-1,d-g,2,g*2)}s.restore();function c(u,h,d,m,g="Rubik",v=600){s.fillStyle=m,s.textAlign="center",s.font=v+" "+d+"px "+g+", sans-serif";let p=634/Math.max(1,s.measureText(u).width);p<1&&(s.font=v+" "+Math.floor(d*p)+"px "+g+", sans-serif"),s.fillText(u,360,h,640)}if(c("\u0414 \u041E \u0413 \u041F \u041E \u0420 \u0422",127,26,"#ffcb9c"),c(cd(t),244,86,"#fff7e6","Caveat",700),c(o,311,34,"#ffe7d7","Rubik",450),n?.width&&n.height){let u=n.naturalWidth||n.width,h=n.naturalHeight||n.height,d=Math.min(720/u,618/h),m=u*d,g=h*d;s.save(),s.roundRect&&(s.beginPath(),s.roundRect(360-m/2,634-g/2,m,g,34),s.clip()),s.drawImage(n,360-m/2,634-g/2,m,g),s.restore()}hd(s,i),c(r,1150,53,"#ffce99","Caveat",700),c("\u0414\u0435\u043C\u043E \u0441\u0431\u043E\u0440\u0430  \xB7  \u0411\u0435\u0437 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439",1222,25,"#f9eaf4","Rubik",450)}var oh=7e3;function ud(s){return["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp8","video/webm"].find(t=>s?.isTypeSupported?.(t))}function ah(s,e){let t=document.createElement("dialog");t.className="postcard",t.setAttribute("aria-labelledby","card-title"),t.innerHTML=`
    <button class="dismiss-card" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C" type="button" autofocus>\xD7</button>
    <canvas width="720" height="1280" role="img" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430 \u0441 \u0441\u043E\u0431\u0430\u043A\u043E\u0439"></canvas>
    <div class="card-tools">
      <h2 id="card-title">\u041C\u043E\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430</h2>
      <label>\u0418\u043C\u044F \u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0435 <span>\u043F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E</span>
      <input maxlength="18" autocomplete="off" spellcheck="false" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0421\u0430\u0448\u0430"></label>
      <button class="record-card" type="button">\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E \xB7 7 \u0441</button>
      <a class="download-card" hidden>\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E</a>
      <button class="send-card" type="button" hidden>\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F</button>
      <button class="save-card" type="button">\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443</button>
      <small role="status">\u0418\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435</small>
    </div>`,document.body.append(t);let n=S=>t.querySelector(S),i=n("canvas"),r=i.getContext("2d",{alpha:!1}),o=n("input"),a=n(".record-card"),l=n("a"),c=n(".send-card"),u=n("small"),h=n(".save-card"),d=document.createElement("canvas"),m=d.getContext("2d"),g=i.captureStream&&ud(window.MediaRecorder),v=matchMedia("(prefers-reduced-motion: reduce)"),p,f,y,T,M,A,w,C,L,x;function b(S){if(!t.open||!S.width||!S.height)return;let O=performance.now();if(O-x<30)return;x=O;let k=Math.min(1,1080/S.width,1080/S.height),P=Math.round(S.width*k),J=Math.round(S.height*k);(d.width!==P||d.height!==J)&&(d.width=P,d.height=J),m.clearRect(0,0,P,J),m.drawImage(S,0,0,P,J),y=d}function R(S){let O=(y instanceof HTMLImageElement&&!y.naturalWidth?null:y)||(T?.naturalWidth?T:null);rh(r,p,o.value,O,v.matches?1:(S-C)/1e3),a.disabled=!O||!!A,h.disabled=!O||!!A}function N(S){t.open&&(S-L>36&&(R(S),L=S,A&&(u.textContent="\u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E \u0432\u0438\u0434\u0435\u043E \xB7 "+Math.max(1,Math.ceil((oh-S+C)/1e3))+" \u0441")),w=requestAnimationFrame(N))}function Z(){M&&URL.revokeObjectURL(l.href),M=null,l.removeAttribute("href"),c.hidden=l.hidden=!0,a.hidden=!g,u.textContent=g?"\u0418\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435":"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443"}function X(){if(!A)return;let{recorder:S,stream:O,timer:k}=A;A=null,clearTimeout(k),S?.state==="recording"&&S.stop(),O.getTracks().forEach(P=>P.stop()),o.disabled=!1}function V(){X(),Z(),u.textContent="\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443."}a.onclick=()=>{if(!(!g||A||!t.open)){Z();try{let S=i.captureStream(24),O=A={stream:S},k=O.recorder=new MediaRecorder(S,{mimeType:g,videoBitsPerSecond:42e5}),P=[];k.ondataavailable=J=>{J.data.size&&P.push(J.data)},k.onerror=()=>{A===O&&V()},k.onstop=()=>{if(A!==O)return;if(!O.ended||!P.length){V();return}X();let J=g.split(";")[0],q=J.split("/")[1];M=new File(P,["dogport",p].join("-")+"."+q,{type:J}),l.href=URL.createObjectURL(M),l.download=M.name,l.hidden=!1,l.textContent="\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E \xB7 "+q.toUpperCase(),a.hidden=!0,u.textContent="\u0413\u043E\u0442\u043E\u0432\u043E. \u0412\u0438\u0434\u0435\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",c.hidden=!navigator.canShare?.({files:[M]})},a.disabled=h.disabled=o.disabled=!0,C=performance.now(),f&&s.dispatchEvent(new Event("dogport-replay")),k.start(),R(C),O.timer=setTimeout(()=>{A===O&&k.state==="recording"&&(O.ended=!0,k.stop())},oh)}catch{V()}}},c.onclick=async()=>{if(M)try{await navigator.share({files:[M]})}catch(S){S.name!=="AbortError"&&(u.textContent="\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0444\u0430\u0439\u043B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.")}},h.onclick=()=>{R(performance.now()),i.toBlob(S=>{if(!S||!t.open)return;let O=document.createElement("a");O.href=URL.createObjectURL(S),O.download="dogport-"+p+".png",O.click(),setTimeout(()=>URL.revokeObjectURL(O.href),3e4)})},o.oninput=()=>{Z(),R(performance.now())};let U=()=>{document.hidden&&A&&V()};function B(){cancelAnimationFrame(w),X(),Z(),o.value="",document.removeEventListener("visibilitychange",U),d.width=d.height=1,y=T=null}return t.onclose=()=>{t.open||B()},n(".dismiss-card").onclick=()=>t.close(),t.onclick=S=>{if(S.target!==t)return;let O=t.getBoundingClientRect();(S.clientX<O.left||S.clientX>O.right||S.clientY<O.top||S.clientY>O.bottom)&&t.close()},{frame:b,open(S,O){B(),p=S,f=O,C=performance.now(),L=x=-1/0;let k=document.querySelector("canvas#fallback:not([hidden]),img#preview:not([hidden])");k&&(y=k),T=new Image,T.src="./dogs/"+dn[e][S][0]+".webp",t.showModal(),document.addEventListener("visibilitychange",U),s.dispatchEvent(new Event("dogport-capture")),N(C)},close(){t.open&&t.close()}}}function fd(s,e,t){let n=t*t*(3-2*t),i=(s.x>e.x?-1:1)*Math.min(92,Math.abs(e.y-s.y)*.31);return{x:s.x+(e.x-s.x)*n+i*Math.sin(Math.PI*n),y:s.y+(e.y-s.y)*n-28*Math.sin(Math.PI*n)}}function dd(s,e){if(!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches||!s.width)return;let t=e.parentElement.querySelector(".resident:not([hidden])"),n=(t||e).getBoundingClientRect(),i={x:s.x+s.width*.5,y:s.y+s.height*.5},r={x:n.x+n.width*.5,y:t?n.y-8:n.y+n.height*.74};if(!n.width||r.y<0)return;let o=document.createElement("div");o.className="gift-flight",o.setAttribute("aria-hidden","true"),document.body.append(o);for(let a=0;a<10;a++){let l=document.createElement("i");a||(l.innerHTML='<svg viewBox="0 0 34 31"><path fill="#ffda79" stroke="#fff5c8" stroke-width="1.8" d="M17 29C15 27 2 19 2 10Q2 3 10 2Q14 2 17 7Q20 2 24 2Q32 3 32 10C32 19 19 27 17 29Z"/></svg>'),o.append(l);let c=Array.from({length:29},(u,h)=>{let d=h/28,m=fd(i,r,d),g=Math.sin(Math.PI*d),v=a?Math.sin(a*17)*g*8:0;return{opacity:Math.min(d*10,1,(1-d)*6)*(a?1-a*.075:1),transform:"translate("+Math.round(m.x+v)+"px,"+Math.round(m.y)+"px) translate(-50%,-50%) scale("+(a?.25+g*.85:.65+g*.52)+")"}});l.animate(c,{duration:950,delay:a*24,fill:"both"})}setTimeout(()=>o.remove(),1250)}function lh(s,e){let t=document.getElementById("help"),n=t.closest(".fund"),i=document.createElement("div");i.className="scene-rewards",i.hidden=!0,i.innerHTML='<button type="button" class="play-ending">\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0444\u0438\u043D\u0430\u043B</button><button type="button" class="get-card">\u041C\u043E\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430</button>',t.before(i);let r=i.firstChild,o=i.lastChild,a,l=!1,c=!1,u,h,d=()=>{clearTimeout(u);let g=l&&!s.hidden;r.hidden=!g,o.hidden=!c,i.hidden=!g&&!c,n.classList.toggle("is-complete",l),l?t.before(i):t.after(i),t.hidden=g,g&&(u=setTimeout(()=>{t.hidden=!1},7200))};r.onclick=()=>{s.dispatchEvent(new Event("dogport-replay")),d()},o.onclick=()=>{h??(h=ah(s,e)),h.open(a,l)};let m;return t.addEventListener("click",()=>{m=t.getBoundingClientRect(),l&&(c=!1,o.hidden=!0)},!0),{select(g){a!==g&&(a=g,c=!1,h?.close(),d())},goal(g){l!==g&&(l=g,d())},gift(g){g>0&&(c=!0,d(),dd(m||t.getBoundingClientRect(),s))},frame(g){h?.frame(g)}}}function ch(s){let e=s.closest(".visual,.art"),t=e.querySelector(".tools,.controls,#tools"),n=document.createElement("button");n.type="button",n.className="enlarge";let i=[document.querySelector("header"),...e.parentElement.children].filter(v=>v&&v!==e),r=new Set,o=document.createElement("div");o.className="zoom-tools",o.innerHTML='<strong></strong><div role="group" aria-label="\u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043D\u044B"></div>';let a=[1,1.3,1.65],l,c,u=1;function h(){l&&(l.zoom=u,l.updateProjectionMatrix(),c?.())}function d(v){u=v,o.querySelectorAll("button").forEach((p,f)=>p.setAttribute("aria-pressed",String(a[f]===u))),h()}for(let v of a){let p=document.createElement("button");p.type="button",p.textContent=v.toLocaleString("ru-RU")+"\xD7",p.addEventListener("click",()=>d(v)),o.lastElementChild.append(p)}e.prepend(o),e.querySelector("#home,#reset-view")?.addEventListener("click",()=>d(1));function m(v){let p=v?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443":"\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443";n.setAttribute("aria-label",p),n.title=p,n.setAttribute("aria-expanded",String(v));let f=v?"M9 3v6H3M15 3v6h6M3 15h6v6M15 21v-6h6":"M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6";n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+f+'"/></svg>'}function g(){let v=e.classList.toggle("wide-scene");if(v){o.firstElementChild.textContent=document.querySelector("nav [aria-pressed=true]").textContent.trim(),d(1);for(let p of i)p.inert||(r.add(p),p.inert=!0)}else{for(let p of r)p.inert=!1;r.clear(),d(1)}m(v),n.focus({preventScroll:v})}return n.addEventListener("click",g),document.addEventListener("keydown",v=>{v.key==="Escape"&&e.classList.contains("wide-scene")&&!document.querySelector("dialog[open]")&&g()}),m(!1),t.append(n),(v,p)=>{l=v,c=p,l.zoom!==u&&h()}}var hh=[{slug:"sanni",id:"dca50498",name:"\u0421\u0430\u043D\u043D\u0438",who:"\u0421\u0430\u043D\u043D\u0438",model:4300,intro:"\u0414\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043B\u044E\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",story:"\u0421\u0430\u043D\u043D\u0438 \u043F\u0440\u0438\u0432\u0435\u0437\u043B\u0438 \u0438\u0437 \u0411\u0430\u0448\u043A\u0438\u0440\u0438\u0438. \u0421\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u043E\u0431\u0430\u043A \u0435\u0451 \u043B\u0435\u0433\u043A\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E \u0433\u043E\u043B\u0443\u0431\u044B\u043C \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u0448\u0430\u043F\u043E\u0447\u043A\u0435. \u041E\u043D\u0430 \u043B\u044E\u0431\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u043B\u044E\u0434\u0435\u0439.",post:4299,date:"17 \u043D\u043E\u044F\u0431\u0440\u044F 2026",focus:"50% 31%",wish:{label:"\u041A\u043E\u0440\u043C \u043D\u0430 \u043C\u0435\u0441\u044F\u0446",rub:2500,closed:!0}},{slug:"alfa",id:"dec8fc2a",name:"\u0410\u043B\u044C\u0444\u0430",who:"\u0410\u043B\u044C\u0444\u044B",model:2916,intro:"\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432 \u043A \u0438\u0433\u0440\u0435",story:"\u0410\u043B\u044C\u0444\u0430 \u043B\u044E\u0431\u0438\u0442 \u0431\u0435\u0433\u0430\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C. \u041D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0432\u043E\u0434\u043E\u043A. \u0421 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0441\u043E\u0431\u0430\u043A\u0430\u043C\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0441\u044F \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.",post:4360,date:"7 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"50% 46%",wish:{label:"\u0411\u0430\u043D\u043A\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:259,closed:!1}},{slug:"justin",id:"dad77ae7",name:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",who:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430",model:4271,intro:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C",story:"\u0423 \u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430 \u043E\u0434\u043D\u043E \u0443\u0445\u043E \u0437\u0430\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E, \u0430 \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0432\u044C\u0451\u0442\u0441\u044F. \u041E\u043D \u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u043C \u0443\u0447\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u043C\u0443 \u0438 \u0443\u0436\u0435 \u0443\u043C\u0435\u0435\u0442 \u043A\u0440\u0443\u0436\u0438\u0442\u044C\u0441\u044F \u0432 \u0442\u0430\u043D\u0446\u0435.",post:4378,date:"15 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"38% 38%",wish:{label:"\u0414\u0432\u0435 \u043C\u0438\u0441\u043A\u0438 \u0438\u0437 \u043D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0435\u0439 \u0441\u0442\u0430\u043B\u0438",details:"\u041E\u0431\u044A\u0451\u043C \u043A\u0430\u0436\u0434\u043E\u0439 \u043C\u0438\u0441\u043A\u0438 \u043E\u0442 2 \u043B.",rub:1e3,closed:!1}},{slug:"tolik",id:"df4b4347",name:"\u0422\u043E\u043B\u0438\u043A",who:"\u0422\u043E\u043B\u0438\u043A\u0430",model:4175,intro:"\u0412 \u043F\u0440\u0438\u044E\u0442\u0435 \u0435\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u043C\u0438\u043A\u0440\u043E-\u043B\u0430\u0431\u0440\u0430\u0434\u043E\u0440\u043E\u043C",story:"\u0422\u043E\u043B\u0438\u043A\u0430 \u043D\u0430\u0448\u043B\u0438 \u043D\u0430 \u0434\u0430\u0447\u0430\u0445. \u0423 \u043D\u0435\u0433\u043E \u0433\u043B\u0430\u0434\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438. \u0412\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u044B \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u043E\u043D \u0440\u0430\u0434\u0443\u0435\u0442\u0441\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0435 \u0441 \u043B\u044E\u0434\u044C\u043C\u0438.",post:4211,date:"20 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026",focus:"49% 49%",wish:{label:"\u0428\u043B\u0435\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 M",rub:3600,closed:!0}},{slug:"freesia",id:"dcc97d5b",name:"\u0424\u0440\u0435\u0437\u0438\u044F",who:"\u0424\u0440\u0435\u0437\u0438\u0438",model:3474,intro:"\u0421\u0430\u043C\u0430 \u043D\u0430\u0448\u043B\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u043F\u0440\u0438\u044E\u0442\u0443",story:"\u041E\u0434\u043D\u0430\u0436\u0434\u044B \u0437\u0438\u043C\u043E\u0439 \u0424\u0440\u0435\u0437\u0438\u044F \u0441\u0430\u043C\u0430 \u043F\u0440\u0438\u0448\u043B\u0430 \u043A \u0432\u043E\u0440\u043E\u0442\u0430\u043C \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430. \u041F\u043E \u0441\u043B\u043E\u0432\u0430\u043C \u0432\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u043E\u0432, \u0441\u0442\u043E\u0438\u0442 \u0441 \u043D\u0435\u0439 \u0437\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C, \u0438 \u043E\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0432\u0438\u043B\u044F\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u043E\u043C \u0438 \u043B\u0430\u0441\u0442\u0438\u0442\u044C\u0441\u044F.",post:3474,date:"6 \u043C\u0430\u0440\u0442\u0430 2026",focus:"40% 30%",wish:{label:"\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0438\u0437 \u0433\u043E\u0432\u044F\u0436\u044C\u0435\u0433\u043E \u043B\u0451\u0433\u043A\u043E\u0433\u043E",rub:400,closed:!1}},{slug:"gelya",id:"dfac97cb",name:"\u0413\u0435\u043B\u044F",who:"\u0413\u0435\u043B\u0438",model:3478,intro:"\u041F\u043E\u0447\u0435\u0448\u0438\u0442\u0435 \u0437\u0430 \u0443\u0448\u043A\u043E\u043C. \u0418 \u0437\u0430 \u0432\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0436\u0435!",story:"\u0413\u0435\u043B\u044F \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0451 \u0433\u043B\u0430\u0434\u044F\u0442 \u0438 \u0447\u0435\u0448\u0443\u0442. \u041D\u0430 \u0437\u0438\u043C\u043D\u0435\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D\u0430 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0432\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u043E\u0433\u0440\u0430\u0434\u044B.",post:3478,date:"10 \u043C\u0430\u0440\u0442\u0430 2026",focus:"35% 36%",wish:{label:"\u0414\u0432\u0435 \u0431\u0430\u043D\u043A\u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:1040,closed:!1}}];var bl={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function uh(s,e,t){if(!bl[e]?.includes(t)||!/^[a-z]+$/.test(s))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+s+"/?from="+e+"-"+t}var fh=new WeakMap;function pd(s,e,t){let n=s.length;if(n===0)return;let i=Math.min(e/n,e>530?96:77),r=i/2,o=n>=3||n===2&&Math.abs(s[0].x-s[1].x)<i&&Math.abs(s[0].y-s[1].y)<36,a=Math.min(t-19,Math.max(...s.map(c=>c.y)));o&&s.sort((c,u)=>c.x-u.x);let l=r;for(let[c,u]of s.entries()){let h=e-r-(o?i*(n-1-c):0);u.x=Math.round(Math.max(l,Math.min(h,u.x))),u.y=Math.round(Math.max(19,Math.min(t-19,o?a:u.y))),o&&(l=u.x+i)}}function dh(s,e){let t=ch(s),n=lh(s,e);fh.set(document.querySelector("#range"),n.goal);let i=document.createElement("div");i.className="residents",s.parentNode.append(i);let r=document.createElement("dialog");r.className="resident-card",r.setAttribute("aria-labelledby","dog-name"),r.innerHTML='<img alt=""><button type="button" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\xD7</button><section><h2 id="dog-name"></h2><p></p><small></small><a class="to-tail">\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A <span aria-hidden="true">\u2192</span></a></section>',document.body.append(r),r.querySelector("button").onclick=()=>r.close(),r.onclick=g=>{g.target===r&&r.close()};let o;if(e==="kennels"||e==="care"){let g=function(){let v=location.hash.slice(1);if(!bl[e].includes(v))return;let p=e==="kennels"?"view":"scene";document.querySelector("nav button[data-"+p+'="'+v+'"]')?.click()};queueMicrotask(g),window.addEventListener("hashchange",g)}function a(g){let v=r.querySelector("img");v.alt=g.name,v.style.objectPosition=g.focus,v.src="./dogs/"+g.slug+".webp",r.querySelector("h2").textContent=g.name,r.querySelector("p").textContent=g.story,r.querySelector("small").textContent="\u0418\u0437 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430 \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430 \xB7 "+g.date+(e==="care"?". \u042D\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u0440 \u0441\u0431\u043E\u0440\u0430. \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u0439 \u043E \u043B\u0435\u0447\u0435\u043D\u0438\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442.":"");let p=r.querySelector(".to-tail");p.href=uh(g.slug,e,o),p.setAttribute("aria-label","\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A \xB7 "+g.name),r.showModal()}let l=[],c=0,u=0,h=()=>{c=i.clientWidth,u=i.clientHeight};new ResizeObserver(h).observe(i);function d(g){o=g,n.select(g),i.replaceChildren(),h(),l=dn[e][g].map((v,p)=>{let f=hh.find(T=>T.slug===v),y=document.createElement("button");return y.hidden=p>=(g==="road"?2:1),y.type="button",y.className="resident",y.textContent=f.name,y.dataset.dog=f.id,y.setAttribute("aria-haspopup","dialog"),y.setAttribute("aria-label",f.name+" \u2014 \u0444\u043E\u0442\u043E \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F"),y.onclick=()=>a(f),i.append(y),{slug:v,b:y}})}function m(g,v,p){t(v,p);for(let f of l){if(f.pet=null,g.traverse(y=>{y.userData.resident===f.slug&&(f.pet=y)}),!f.pet)throw Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C "+f.slug);f.pos=f.pet.position.clone()}return i.classList.add("projected"),()=>{let f=[];for(let{pet:y,b:T,pos:M}of l){let A=!0;for(let C=y;C;C=C.parent)if(!C.visible){A=!1;break}M.set(0,y.userData.labelY??0,.24).applyMatrix4(y.matrixWorld).project(v);let w=Math.abs(M.x)>1.05||Math.abs(M.y)>1.12;if(!A||w){T.hidden=!0;continue}T.hidden=!1,f.push({b:T,x:(1+M.x)*c/2,y:(1-M.y)*u/2+21})}pd(f,c,u);for(let{b:y,x:T,y:M}of f)y.style.transform="translate3d("+T+"px,"+M+"px,0) translate(-50%,-50%)"}}return{select:d,bind:m,gift:n.gift,frame:n.frame}}function ph(s,e){let t=document.querySelector("#range");return t.max=s,t.oninput=()=>e(t.valueAsNumber),n=>{t.value=n,fh.get(t)?.(n===s),t.setAttribute("aria-valuetext",n.toLocaleString("ru-RU")+" \u20BD \u0438\u0437 "+s.toLocaleString("ru-RU")+" \u20BD")}}var eu=0,ac=1,tu=2;var lc=1,aa=2,Dn=3,Wn=0,Ht=1,Gt=2,Yn=0,Ri=1,Zn=2,cc=3,hc=4,nu=5,hi=100,iu=101,su=102,ru=103,ou=104,au=200,lu=201,cu=202,hu=203,Do=204,Uo=205,uu=206,fu=207,du=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,la=0,ca=1,ha=2,Ii=3,ua=4,fa=5,da=6,pa=7,ma=0,yu=1,Mu=2,Jn=0,bu=1,Tu=2,wu=3,Su=4,Eu=5,Au=6,Cu=7,Kl="attached",Ru="detached",uc=300,Vi=301,Hi=302,ga=303,xa=304,Dr=306,bs=1e3,ci=1001,No=1002,Xt=1003,Iu=1004;var Ur=1005;var vn=1006,_a=1007;var mi=1008;var Tn=1009,fc=1010,dc=1011,Ns=1012,va=1013,gi=1014,hn=1015,Fs=1016,ya=1017,Ma=1018,Os=1020,pc=35902,mc=35899,gc=1021,xc=1022,nn=1023,Ts=1026,Bs=1027,ba=1028,Ta=1029,_c=1030,wa=1031;var Sa=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,Ea=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,ka=37814,za=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,ja=36285,Qa=36286;var or=2300,Fo=2301,Lo=2302,jl=2400,Ql=2401,ec=2402;var Pu=3200,Lu=3201;var el=0,Du=1,$n="",Ut="srgb",Pi="srgb-linear",ar="linear",ct="srgb";var Ci=7680;var tc=519,Uu=512,Nu=513,Fu=514,vc=515,Ou=516,Bu=517,ku=518,zu=519,Oo=35044;var yc="300 es",_n=2e3,lr=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,ys=Math.PI/180,ws=180/Math.PI;function Pn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[s&255]+Nt[s>>8&255]+Nt[s>>16&255]+Nt[s>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function Mc(s,e){return(s%e+e)%e}function md(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function gd(s,e,t){return s!==e?(t-s)/(e-s):0}function rr(s,e,t){return(1-t)*s+t*e}function xd(s,e,t,n){return rr(s,e,1-Math.exp(-t*n))}function _d(s,e=1){return e-Math.abs(Mc(s,e*2)-e)}function vd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Md(s,e){return s+Math.floor(Math.random()*(e-s+1))}function bd(s,e){return s+Math.random()*(e-s)}function Td(s){return s*(.5-Math.random())}function wd(s){s!==void 0&&(mh=s);let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(s){return s*ys}function Ed(s){return s*ws}function Ad(s){return(s&s-1)===0&&s!==0}function Cd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Id(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*m,a*c);break;case"YXY":s.set(l*m,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:ys,RAD2DEG:ws,generateUUID:Pn,clamp:et,euclideanModulo:Mc,mapLinear:md,inverseLerp:gd,lerp:rr,damp:xd,pingpong:_d,smoothstep:vd,smootherstep:yd,randInt:Md,randFloat:bd,randFloatSpread:Td,seededRandom:wd,degToRad:Sd,radToDeg:Ed,isPowerOfTwo:Ad,ceilPowerOfTwo:Cd,floorPowerOfTwo:Rd,setQuaternionFromProperEuler:Id,normalize:lt,denormalize:xn},Ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==m||u!==g){let p=1-a,f=l*d+c*m+u*g+h*v,y=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let A=Math.sqrt(T),w=Math.atan2(A,f*y);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}let M=a*y;if(l=l*p+d*M,c=c*p+m*M,u=u*p+g*M,h=h*p+v*M,p===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*m-c*d,e[t+1]=l*g+u*d+c*h-a*m,e[t+2]=c*g+u*m+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),m=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"YZX":this._x=d*u*h+c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h-d*m*g;break;case"XZY":this._x=d*u*h-c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new H,gh=new yn,Xe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],v=i[0],p=i[3],f=i[6],y=i[1],T=i[4],M=i[7],A=i[2],w=i[5],C=i[8];return r[0]=o*v+a*y+l*A,r[3]=o*p+a*T+l*w,r[6]=o*f+a*M+l*C,r[1]=c*v+u*y+h*A,r[4]=c*p+u*T+h*w,r[7]=c*f+u*M+h*C,r[2]=d*v+m*y+g*A,r[5]=d*p+m*T+g*w,r[8]=d*f+m*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,g=t*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Xe;function bc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vu(){let s=cr("canvas");return s.style.display="block",s}var xh={};function Ss(s){s in xh||(xh[s]=!0,console.warn(s))}function Hu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _h=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){let s={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pi]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var it=Pd();function Gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=cr("canvas")),is.width=e.width,is.height=e.height;let i=is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sl(i[o].image)):r.push(Sl(i[o]))}else r=Sl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,El=new H,Pt=class s extends Xn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ci,i=ci,r=vn,o=mi,a=nn,l=Tn,c=s.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Pn(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=uc;Pt.DEFAULT_ANISOTROPY=1;var rt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(m+1)/2,A=(f+1)/2,w=(u+d)/4,C=(h+v)/4,L=(g+p)/4;return T>M&&T>A?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=w/n,r=C/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=L/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Pt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),no.subVectors(this.max,Zs),ss.subVectors(e.a,Zs),rs.subVectors(e.b,Zs),os.subVectors(e.c,Zs),ii.subVectors(rs,ss),si.subVectors(os,rs),wi.subVectors(ss,os);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-wi.z,wi.y,ii.z,0,-ii.x,si.z,0,-si.x,wi.z,0,-wi.x,-ii.y,ii.x,0,-si.y,si.x,0,-wi.y,wi.x,0];return!Al(t,ss,rs,os,no)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,ss,rs,os,no))?!1:(io.crossVectors(ii,si),t=[io.x,io.y,io.z],Al(t,ss,rs,os,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new H,new H,new H,new H,new H,new H,new H,new H],pn=new H,to=new Mn,ss=new H,rs=new H,os=new H,ii=new H,si=new H,wi=new H,Zs=new H,no=new H,io=new H,Si=new H;function Al(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Si.fromArray(s,r);let a=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ud=new Mn,Js=new H,Cl=new H,qt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ud.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Cl)),this.expandByPoint(Js.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kn=new H,Rl=new H,so=new H,ri=new H,Il=new H,ro=new H,Pl=new H,ui=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rl.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(so),a=ri.dot(this.direction),l=-ri.dot(so),c=ri.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Rl).addScaledVector(so,d),m}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,r){Il.subVectors(t,e),ro.subVectors(n,e),Pl.crossVectors(Il,ro);let o=this.direction.dot(Pl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);let l=a*this.direction.dot(ro.crossVectors(ri,ro));if(l<0)return null;let c=a*this.direction.dot(Il.cross(ri));if(c<0||l+c>o)return null;let u=-a*ri.dot(Pl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,m,g,v,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,m,g,v,p)}set(e,t,n,i,r,o,a,l,c,u,h,d,m,g,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,m=l*h,g=c*u,v=c*h;t[0]=d+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,m=l*h,g=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Fd)}lookAt(e,t,n){let i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),oi.crossVectors(n,Qt),oi.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),oi.crossVectors(n,Qt)),oi.normalize(),oo.crossVectors(Qt,oi),i[0]=oi.x,i[4]=oo.x,i[8]=Qt.x,i[1]=oi.y,i[5]=oo.y,i[9]=Qt.y,i[2]=oi.z,i[6]=oo.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],y=n[3],T=n[7],M=n[11],A=n[15],w=i[0],C=i[4],L=i[8],x=i[12],b=i[1],R=i[5],N=i[9],Z=i[13],X=i[2],V=i[6],U=i[10],B=i[14],S=i[3],O=i[7],k=i[11],P=i[15];return r[0]=o*w+a*b+l*X+c*S,r[4]=o*C+a*R+l*V+c*O,r[8]=o*L+a*N+l*U+c*k,r[12]=o*x+a*Z+l*B+c*P,r[1]=u*w+h*b+d*X+m*S,r[5]=u*C+h*R+d*V+m*O,r[9]=u*L+h*N+d*U+m*k,r[13]=u*x+h*Z+d*B+m*P,r[2]=g*w+v*b+p*X+f*S,r[6]=g*C+v*R+p*V+f*O,r[10]=g*L+v*N+p*U+f*k,r[14]=g*x+v*Z+p*B+f*P,r[3]=y*w+T*b+M*X+A*S,r[7]=y*C+T*R+M*V+A*O,r[11]=y*L+T*N+M*U+A*k,r[15]=y*x+T*Z+M*B+A*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*m-n*l*m)+v*(+t*l*m-t*c*d+r*o*d-i*o*m+i*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+n*o*m+r*a*u-n*c*u)+f*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],f=e[15],y=h*p*c-v*d*c+v*l*m-a*p*m-h*l*f+a*d*f,T=g*d*c-u*p*c-g*l*m+o*p*m+u*l*f-o*d*f,M=u*v*c-g*h*c+g*a*m-o*v*m-u*a*f+o*h*f,A=g*h*l-u*v*l-g*a*d+o*v*d+u*a*p-o*h*p,w=t*y+n*T+i*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=y*C,e[1]=(v*d*r-h*p*r-v*i*m+n*p*m+h*i*f-n*d*f)*C,e[2]=(a*p*r-v*l*r+v*i*c-n*p*c-a*i*f+n*l*f)*C,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*m-n*l*m)*C,e[4]=T*C,e[5]=(u*p*r-g*d*r+g*i*m-t*p*m-u*i*f+t*d*f)*C,e[6]=(g*l*r-o*p*r-g*i*c+t*p*c+o*i*f-t*l*f)*C,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*m+t*l*m)*C,e[8]=M*C,e[9]=(g*h*r-u*v*r-g*n*m+t*v*m+u*n*f-t*h*f)*C,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*f+t*a*f)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*m-t*a*m)*C,e[12]=A*C,e[13]=(u*v*i-g*h*i+g*n*d-t*v*d-u*n*p+t*h*p)*C,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*p-t*a*p)*C,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,g=r*h,v=o*u,p=o*h,f=a*h,y=l*c,T=l*u,M=l*h,A=n.x,w=n.y,C=n.z;return i[0]=(1-(v+f))*A,i[1]=(m+M)*A,i[2]=(g-T)*A,i[3]=0,i[4]=(m-M)*w,i[5]=(1-(d+f))*w,i[6]=(p+y)*w,i[7]=0,i[8]=(g+T)*C,i[9]=(p-y)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);let c=1/r,u=1/o,h=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=_n,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===_n)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===lr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=_n,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===_n)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===lr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new H,mn=new Ke,Nd=new H(0,0,0),Fd=new H(1,1,1),oi=new H,oo=new H,Qt=new H,yh=new Ke,Mh=new yn,Yt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Od=0,bh=new H,ls=new yn,zn=new Ke,ao=new H,$s=new H,Bd=new H,kd=new yn,Th=new H(1,0,0),wh=new H(0,1,0),Sh=new H(0,0,1),Eh={type:"added"},zd={type:"removed"},cs={type:"childadded",child:null},Ll={type:"childremoved",child:null},_t=class s extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new Yt,n=new yn,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Xe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt($s,ao,this.up):zn.lookAt(ao,$s,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(zn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new H(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new H,Vn=new H,Dl=new H,Hn=new H,hs=new H,us=new H,Ah=new H,Ul=new H,Nl=new H,Fl=new H,Ol=new rt,Bl=new rt,kl=new rt,Rn=class s{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gn.subVectors(i,t),Vn.subVectors(n,t),Dl.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(Vn),l=gn.dot(Dl),c=Vn.dot(Vn),u=Vn.dot(Dl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ol,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Vn.subVectors(e,t),gn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),gn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;hs.subVectors(i,n),us.subVectors(r,n),Ul.subVectors(e,n);let l=hs.dot(Ul),c=us.dot(Ul);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,i);let u=hs.dot(Nl),h=us.dot(Nl);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(hs,o);Fl.subVectors(e,r);let m=hs.dot(Fl),g=us.dot(Fl);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(us,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Ah.subVectors(r,i),a=(h-u)/(h-u+(m-g)),t.copy(i).addScaledVector(Ah,a);let f=1/(p+v+d);return o=v*f,a=d*f,t.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},lo={h:0,s:0,l:0};function zl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var _=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Mc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return it.workingToColorSpace(Ft.copy(this),e),Math.round(et(Ft.r*255,0,255))*65536+Math.round(et(Ft.g*255,0,255))*256+Math.round(et(Ft.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,i=Ft.g,r=Ft.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ut){it.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,i=Ft.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(lo);let n=rr(ai.h,lo.h,t),i=rr(ai.s,lo.s,t),r=rr(ai.l,lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new _;_.NAMES=Gu;var Vd=0,cn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ri,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new H,co=new Ge,Hd=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oo&&(e.usage=this.usage),e}};var Li=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gd=0,an=new Ke,Vl=new _t,fs=new H,en=new Mn,Ks=new Mn,Rt=new H,ft=class s extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?ur:Li)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(en.min,Ks.min),en.expandByPoint(Rt),Rt.addVectors(en.max,Ks.max),en.expandByPoint(Rt)):(en.expandByPoint(Ks.min),en.expandByPoint(Ks.max))}en.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rt.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Rt.add(fs)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new H,l[L]=new H;let c=new H,u=new H,h=new H,d=new Ge,m=new Ge,g=new Ge,v=new H,p=new H;function f(L,x,b){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,x),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),m.sub(d),g.sub(d);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(R),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),a[L].add(v),a[x].add(v),a[b].add(v),l[L].add(p),l[x].add(p),l[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,x=y.length;L<x;++L){let b=y[L],R=b.start,N=b.count;for(let Z=R,X=R+N;Z<X;Z+=3)f(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let T=new H,M=new H,A=new H,w=new H;function C(L){A.fromBufferAttribute(i,L),w.copy(A);let x=a[L];T.copy(x),T.sub(A.multiplyScalar(A.dot(x))).normalize(),M.crossVectors(w,x);let R=M.dot(l[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,R)}for(let L=0,x=y.length;L<x;++L){let b=y[L],R=b.start,N=b.count;for(let Z=R,X=R+N;Z<X;Z+=3)C(e.getX(Z+0)),C(e.getX(Z+1)),C(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let f=0;f<u;f++)d[g++]=c[m++]}return new It(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Ke,Ei=new ui,ho=new qt,Rh=new H,uo=new H,fo=new H,po=new H,Hl=new H,mo=new H,Ih=new H,go=new H,vt=class extends _t{constructor(e=new ft,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Hl.fromBufferAttribute(h,e),o?mo.addScaledVector(Hl,u):mo.addScaledVector(Hl.sub(t),u))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(ho.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(ho,Rh)===null||Ei.origin.distanceToSquared(Rh)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=o[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,A=T;M<A;M+=3){let w=a.getX(M),C=a.getX(M+1),L=a.getX(M+2);i=xo(this,f,e,n,c,u,h,w,C,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);i=xo(this,o,e,n,c,u,h,y,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=o[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,A=T;M<A;M+=3){let w=M,C=M+1,L=M+2;i=xo(this,f,e,n,c,u,h,w,C,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=p,T=p+1,M=p+2;i=xo(this,o,e,n,c,u,h,y,T,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Wd(s,e,t,n,i,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Wn,a),l===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:s}}function xo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,uo),s.getVertexPosition(l,fo),s.getVertexPosition(c,po);let u=Wd(s,e,t,n,uo,fo,po,Ih);if(u){let h=new H;Rn.getBarycoord(Ih,uo,fo,po,h),i&&(u.uv=Rn.getInterpolatedAttribute(i,a,l,c,h,new Ge)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,a,l,c,h,new Ge)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};Rn.getNormal(uo,fo,po,d.normal),u.face=d,u.barycoord=h}return u}var Zt=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function g(v,p,f,y,T,M,A,w,C,L,x){let b=M/C,R=A/L,N=M/2,Z=A/2,X=w/2,V=C+1,U=L+1,B=0,S=0,O=new H;for(let k=0;k<U;k++){let P=k*R-Z;for(let J=0;J<V;J++){let q=J*b-N;O[v]=q*y,O[p]=P*T,O[f]=X,c.push(O.x,O.y,O.z),O[v]=0,O[p]=0,O[f]=w>0?1:-1,u.push(O.x,O.y,O.z),h.push(J/C),h.push(1-k/L),B+=1}}for(let k=0;k<L;k++)for(let P=0;P<C;P++){let J=d+P+V*k,q=d+P+V*(k+1),ee=d+(P+1)+V*(k+1),he=d+(P+1)+V*k;l.push(J,q,he),l.push(q,ee,he),S+=6}a.addGroup(m,S,x),m+=S,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ot(s){let e={};for(let t=0;t<s.length;t++){let n=Gi(s[t]);for(let i in n)e[i]=n[i]}return e}function Xd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Tc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Wu={clone:Gi,merge:Ot},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new H,Ph=new Ge,Lh=new Ge,Vt=class extends fr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Lh),t.subVectors(Lh,Ph)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,Vo=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(ds,ps,e,t);i.layers=this.layers,this.add(i);let r=new Vt(ds,ps,e,t);r.layers=this.layers,this.add(r);let o=new Vt(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new Vt(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new Vt(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new Vt(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},dr=class extends Pt{constructor(e=[],t=Vi,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ho=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new dr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zt(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Yn});r.uniforms.tEquirect.value=t;let o=new vt(i,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=vn),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},In=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var pr=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new H,mr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rs=class extends cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,js=new H,gs=new H,xs=new H,_s=new Ge,Qs=new Ge,Xu=new Ke,_o=new H,er=new H,vo=new H,Dh=new Ge,Gl=new Ge,Uh=new Ge,gr=class extends _t{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Go(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new mr(n,3,0,!1)),ms.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;yo(_o.set(-.5,-.5,0),xs,o,gs,i,r),yo(er.set(.5,-.5,0),xs,o,gs,i,r),yo(vo.set(.5,.5,0),xs,o,gs,i,r),Dh.set(0,0),Gl.set(1,0),Uh.set(1,1);let a=e.ray.intersectTriangle(_o,er,vo,!1,js);if(a===null&&(yo(er.set(-.5,.5,0),xs,o,gs,i,r),Gl.set(0,1),a=e.ray.intersectTriangle(_o,vo,er,!1,js),a===null))return;let l=e.ray.origin.distanceTo(js);l<e.near||l>e.far||t.push({distance:l,point:js.clone(),uv:Rn.getInterpolation(js,_o,er,vo,Dh,Gl,Uh,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yo(s,e,t,n,i,r){_s.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qs.x=r*_s.x-i*_s.y,Qs.y=i*_s.x+r*_s.y):Qs.copy(_s),s.copy(e),s.x+=Qs.x,s.y+=Qs.y,s.applyMatrix4(Xu)}var Nh=new H,Fh=new rt,Oh=new rt,Jd=new H,Bh=new Ke,Mo=new H,Wl=new qt,kh=new Ke,Xl=new ui,xr=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(i),e.ray.intersectsSphere(Wl)!==!1&&(kh.copy(i).invert(),Xl.copy(e.ray).applyMatrix4(kh),!(this.boundingBox!==null&&Xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ru?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Fh.fromBufferAttribute(i.attributes.skinIndex,e),Oh.fromBufferAttribute(i.attributes.skinWeight,e),Nh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Oh.getComponent(r);if(o!==0){let a=Fh.getComponent(r);Bh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jd.copy(Nh).applyMatrix4(Bh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Di=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},_r=class extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Xt,u=Xt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zh=new Ke,$d=new Ke,vr=class s{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$d;zh.multiplyMatrices(a,t[r]),zh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _r(t,e,e,nn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Di),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},yr=class extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new Ke,Vh=new Ke,bo=[],Hh=new Mn,Kd=new Ke,tr=new vt,nr=new qt,Ui=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Hh.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),nr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),Vh.multiplyMatrices(n,vs),tr.matrixWorld=Vh,tr.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){let l=bo[o];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(i*this.count),i,this.count,ba,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new H,jd=new H,Qd=new Xe,ln=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new qt,ep=new Ge(.5,.5),To=new H,Is=class{constructor(e=new ln,t=new ln,n=new ln,i=new ln,r=new ln,o=new ln){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],v=r[9],p=r[10],f=r[11],y=r[12],T=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-o,m-u,f-g,A-y).normalize(),i[1].setComponents(c+o,m+u,f+g,A+y).normalize(),i[2].setComponents(c+a,m+h,f+v,A+T).normalize(),i[3].setComponents(c-a,m-h,f-v,A-T).normalize(),n)i[4].setComponents(l,d,p,M).normalize(),i[5].setComponents(c-l,m-d,f-p,A-M).normalize();else if(i[4].setComponents(c-l,m-d,f-p,A-M).normalize(),t===_n)i[5].setComponents(c+l,m+d,f+p,A+M).normalize();else if(t===lr)i[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=ep.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(To.x=i.normal.x>0?e.max.x:e.min.x,To.y=i.normal.y>0?e.max.y:e.min.y,To.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ps=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new H,Xo=new H,Gh=new Ke,ir=new ui,wo=new qt,Yl=new H,Wh=new H,qo=class extends _t{constructor(e=new ft,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wo.fromBufferAttribute(t,i-1),Xo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Gh.copy(i).invert(),ir.copy(e.ray).applyMatrix4(Gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let f=u.getX(v),y=u.getX(v+1),T=So(this,e,ir,l,f,y,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),f=So(this,e,ir,l,v,p,g-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let f=So(this,e,ir,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=So(this,e,ir,l,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Wo.fromBufferAttribute(a,i),Xo.fromBufferAttribute(a,r),t.distanceSqToSegment(Wo,Xo,Yl,Wh)>n)return;Yl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Yl);if(!(c<e.near||c>e.far))return{distance:c,point:Wh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Xh=new H,qh=new H,Mr=class extends qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xh.fromBufferAttribute(t,i),qh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xh.distanceTo(qh);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yh=new Ke,nc=new ui,Eo=new qt,Ao=new H,Ni=class extends _t{constructor(e=new ft,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Yh.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,v=m;g<v;g++){let p=c.getX(g);Ao.fromBufferAttribute(h,p),Zh(Ao,p,l,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,v=m;g<v;g++)Ao.fromBufferAttribute(h,g),Zh(Ao,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zh(s,e,t,n,i,r,o){let a=nc.distanceSqToPoint(s);if(a<t){let l=new H;nc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class extends Pt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},br=class extends Pt{constructor(e,t,n=gi,i,r,o,a=Xt,l=Xt,c,u=Ts,h=1){if(u!==Ts&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tr=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Oi=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],m=[],g=0,v=[],p=n/2,f=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(m,2));function y(){let M=new H,A=new H,w=0,C=(t-e)/n;for(let L=0;L<=r;L++){let x=[],b=L/r,R=b*(t-e)+e;for(let N=0;N<=i;N++){let Z=N/i,X=Z*l+a,V=Math.sin(X),U=Math.cos(X);A.x=R*V,A.y=-b*n+p,A.z=R*U,h.push(A.x,A.y,A.z),M.set(V,C,U).normalize(),d.push(M.x,M.y,M.z),m.push(Z,1-b),x.push(g++)}v.push(x)}for(let L=0;L<i;L++)for(let x=0;x<r;x++){let b=v[x][L],R=v[x+1][L],N=v[x+1][L+1],Z=v[x][L+1];(e>0||x!==0)&&(u.push(b,R,Z),w+=3),(t>0||x!==r-1)&&(u.push(R,N,Z),w+=3)}c.addGroup(f,w,0),f+=w}function T(M){let A=g,w=new Ge,C=new H,L=0,x=M===!0?e:t,b=M===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),g++;let R=g;for(let N=0;N<=i;N++){let X=N/i*l+a,V=Math.cos(X),U=Math.sin(X);C.x=x*U,C.y=p*b,C.z=x*V,h.push(C.x,C.y,C.z),d.push(0,b,0),w.x=V*.5+.5,w.y=U*.5*b+.5,m.push(w.x,w.y),g++}for(let N=0;N<i;N++){let Z=A+N,X=R+N;M===!0?u.push(X,X+1,Z):u.push(X+1,X,Z),L+=3}c.addGroup(f,L,M===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class s extends Oi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let T=new H,M=new H,A=new H;for(let w=0;w<t.length;w+=3)m(t[w+0],T),m(t[w+1],M),m(t[w+2],A),l(T,M,A,y)}function l(y,T,M,A){let w=A+1,C=[];for(let L=0;L<=w;L++){C[L]=[];let x=y.clone().lerp(M,L/w),b=T.clone().lerp(M,L/w),R=w-L;for(let N=0;N<=R;N++)N===0&&L===w?C[L][N]=x:C[L][N]=x.clone().lerp(b,N/R)}for(let L=0;L<w;L++)for(let x=0;x<2*(w-L)-1;x++){let b=Math.floor(x/2);x%2===0?(d(C[L][b+1]),d(C[L+1][b]),d(C[L][b])):(d(C[L][b+1]),d(C[L+1][b+1]),d(C[L+1][b]))}}function c(y){let T=new H;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let y=new H;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=p(y)/2/Math.PI+.5,A=f(y)/Math.PI+.5;o.push(M,1-A)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let T=o[y+0],M=o[y+2],A=o[y+4],w=Math.max(T,M,A),C=Math.min(T,M,A);w>.9&&C<.1&&(T<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,T){let M=y*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let y=new H,T=new H,M=new H,A=new H,w=new Ge,C=new Ge,L=new Ge;for(let x=0,b=0;x<r.length;x+=9,b+=6){y.set(r[x+0],r[x+1],r[x+2]),T.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),w.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),A.copy(y).add(T).add(M).divideScalar(3);let R=p(A);v(w,b+0,y,R),v(C,b+2,T,R),v(L,b+4,M,R)}}function v(y,T,M,A){A<0&&y.x===1&&(o[T]=y.x-1),M.x===0&&M.z===0&&(o[T]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Sr=class s extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Co=new H,Ro=new H,Zl=new H,Io=new Rn,Er=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(ys*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:f}=Io;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Io.getNormal(Zl),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let T=(y+1)%3,M=h[y],A=h[T],w=Io[u[y]],C=Io[u[T]],L=`${M}_${A}`,x=`${A}_${M}`;x in d&&d[x]?(Zl.dot(d[x].normal)<=r&&(m.push(w.x,w.y,w.z),m.push(C.x,C.y,C.z)),d[x]=null):L in d||(d[L]={index0:c[y],index1:c[T],normal:Zl.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:p}=d[g];Co.fromBufferAttribute(a,v),Ro.fromBufferAttribute(a,p),m.push(Co.x,Co.y,Co.z),m.push(Ro.x,Ro.y,Ro.z)}this.setAttribute("position",new $e(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var qn=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,m=[],g=[],v=[],p=[];for(let f=0;f<u;f++){let y=f*d-o;for(let T=0;T<c;T++){let M=T*h-r;g.push(M,-y,0),v.push(0,0,1),p.push(T/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let T=y+c*f,M=y+c*(f+1),A=y+1+c*(f+1),w=y+1+c*f;m.push(T,M,w),m.push(M,A,w)}this.setIndex(m),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ar=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new H,d=new H,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){let y=[],T=f/n,M=0;f===0&&o===0?M=.5/t:f===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(w+M,1-T),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let T=u[f][y+1],M=u[f][y],A=u[f+1][y],w=u[f+1][y+1];(f!==0||o>0)&&m.push(T,M,w),(f!==n-1||l<Math.PI)&&m.push(M,A,w)}this.setIndex(m),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new H,h=new H,d=new H;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let v=g/i*r,p=m/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let v=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,f=(i+1)*(m-1)+g,y=(i+1)*m+g;o.push(v,p,y),o.push(p,f,y)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rr=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ls=class extends cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _(16777215),this.specular=new _(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zo=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Po(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function tp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,a=2*t-n;break;case ec:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,l=2*n-t;break;case ec:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,f=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,T=(-1-m)*p+(1.5+m)*v+.5*g,M=m*p-m*v;for(let A=0;A!==a;++A)r[A]=f*o[u+A]+y*o[c+A]+T*o[l+A]+M*o[h+A];return r}},Ko=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},jo=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&tp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Fo;var di=class extends tn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=or;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Qo.prototype.ValueTypeName="color";var ea=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};ea.prototype.ValueTypeName="number";var ta=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends tn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=or;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};na.prototype.ValueTypeName="vector";var ia=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qu=new ia,sa=class{constructor(e){this.manager=e!==void 0?e:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pr=class extends Ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new Ke,Jh=new H,$h=new H,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kh=new Ke,sr=new H,$l=new H,ic=class extends ra{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),$l.copy(n.position),$l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($l),n.updateMatrixWorld(),i.makeTranslation(-sr.x,-sr.y,-sr.z),Kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,n.coordinateSystem,n.reversedDepth)}},ki=class extends Ds{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ic}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zi=class extends fr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends ra{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wc="\\[\\]\\.:\\/",np=new RegExp("["+wc+"]","g"),Sc="[^"+wc+"]",ip="[^"+wc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Sc),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],rc=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=rc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var jh=new Ke,Lr=class{constructor(e,t,n=0,i=1/0){this.ray=new ui(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(Qh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)oc(e[i],this,n,t);return n.sort(Qh),n}};function Qh(s,e){return s.distance-e.distance}function oc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)oc(r[o],e,t,!0)}}function Ec(s,e,t,n){let i=hp(n);switch(t){case gc:return s*e;case ba:return s*e/i.components*i.byteLength;case Ta:return s*e/i.components*i.byteLength;case _c:return s*e*2/i.components*i.byteLength;case wa:return s*e*2/i.components*i.byteLength;case xc:return s*e*3/i.components*i.byteLength;case nn:return s*e*4/i.components*i.byteLength;case Sa:return s*e*4/i.components*i.byteLength;case Nr:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ra:return Math.max(s,16)*Math.max(e,8)/4;case Ea:case Ca:return Math.max(s,8)*Math.max(e,8)/2;case Ia:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $a:case Ka:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ja:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(s){switch(s){case Tn:case fc:return{byteLength:1,components:1};case Ns:case dc:case Fs:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case gi:case va:case hn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fp(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let v=h[m];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:yp,batching_pars_vertex:Mp,batching_vertex:bp,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Sp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Np,common:Fp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:r0,envmap_vertex:Jp,fog_vertex:$p,fog_pars_vertex:Kp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:_0,map_fragment:v0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:w0,morphinstance_vertex:S0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:_m,depth_frag:vm,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:Tm,linedashed_vert:wm,linedashed_frag:Sm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},Ee={common:{diffuse:{value:new _(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new _(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Un={basic:{uniforms:Ot([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ot([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new _(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ot([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new _(0)},specular:{value:new _(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ot([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new _(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ot([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new _(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ot([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ot([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ot([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ot([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ot([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ot([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ot([Ee.common,Ee.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ot([Ee.lights,Ee.fog,{color:{value:new _(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Un.physical={uniforms:Ot([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new _(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new _(0)},specularColor:{value:new _(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var tl={r:0,b:0,g:0},Wi=new Yt,qm=new Ke;function Ym(s,e,t,n,i,r,o){let a=new _(0),l=r===!0?0:1,c,u,h=null,d=0,m=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function v(T){let M=!1,A=g(T);A===null?f(a,l):A&&A.isColor&&(f(A,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(T,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===Dr)?(u===void 0&&(u=new vt(new Zt(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Gi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Wi.copy(M.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Wi)),u.material.toneMapped=it.getTransfer(A.colorSpace)!==ct,(h!==A||d!==A.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,m=s.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new vt(new qn(2,2),new bn({name:"BackgroundMaterial",uniforms:Gi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(A.colorSpace)!==ct,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,m=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,M){T.getRGB(tl,Tc(s)),n.buffers.color.setClear(tl.r,tl.g,tl.b,M,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:v,addToRenderList:p,dispose:y}}function Zm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,R,N,Z,X){let V=!1,U=h(Z,N,R);r!==U&&(r=U,c(r.object)),V=m(b,Z,N,X),V&&g(b,Z,N,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(b,R,N,Z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,R,N){let Z=N.wireframe===!0,X=n[b.id];X===void 0&&(X={},n[b.id]=X);let V=X[R.id];V===void 0&&(V={},X[R.id]=V);let U=V[Z];return U===void 0&&(U=d(l()),V[Z]=U),U}function d(b){let R=[],N=[],Z=[];for(let X=0;X<t;X++)R[X]=0,N[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:Z,object:b,attributes:{},index:null}}function m(b,R,N,Z){let X=r.attributes,V=R.attributes,U=0,B=N.getAttributes();for(let S in B)if(B[S].location>=0){let k=X[S],P=V[S];if(P===void 0&&(S==="instanceMatrix"&&b.instanceMatrix&&(P=b.instanceMatrix),S==="instanceColor"&&b.instanceColor&&(P=b.instanceColor)),k===void 0||k.attribute!==P||P&&k.data!==P.data)return!0;U++}return r.attributesNum!==U||r.index!==Z}function g(b,R,N,Z){let X={},V=R.attributes,U=0,B=N.getAttributes();for(let S in B)if(B[S].location>=0){let k=V[S];k===void 0&&(S==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),S==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let P={};P.attribute=k,k&&k.data&&(P.data=k.data),X[S]=P,U++}r.attributes=X,r.attributesNum=U,r.index=Z}function v(){let b=r.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function p(b){f(b,0)}function f(b,R){let N=r.newAttributes,Z=r.enabledAttributes,X=r.attributeDivisors;N[b]=1,Z[b]===0&&(s.enableVertexAttribArray(b),Z[b]=1),X[b]!==R&&(s.vertexAttribDivisor(b,R),X[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let N=0,Z=R.length;N<Z;N++)R[N]!==b[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function T(b,R,N,Z,X,V,U){U===!0?s.vertexAttribIPointer(b,R,N,X,V):s.vertexAttribPointer(b,R,N,Z,X,V)}function M(b,R,N,Z){v();let X=Z.attributes,V=N.getAttributes(),U=R.defaultAttributeValues;for(let B in V){let S=V[B];if(S.location>=0){let O=X[B];if(O===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){let k=O.normalized,P=O.itemSize,J=e.get(O);if(J===void 0)continue;let q=J.buffer,ee=J.type,he=J.bytesPerElement,K=ee===s.INT||ee===s.UNSIGNED_INT||O.gpuType===va;if(O.isInterleavedBufferAttribute){let j=O.data,se=j.stride,Y=O.offset;if(j.isInstancedInterleavedBuffer){for(let W=0;W<S.locationSize;W++)f(S.location+W,j.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<S.locationSize;W++)p(S.location+W);s.bindBuffer(s.ARRAY_BUFFER,q);for(let W=0;W<S.locationSize;W++)T(S.location+W,P/S.locationSize,ee,k,se*he,(Y+P/S.locationSize*W)*he,K)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<S.locationSize;j++)f(S.location+j,O.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<S.locationSize;j++)p(S.location+j);s.bindBuffer(s.ARRAY_BUFFER,q);for(let j=0;j<S.locationSize;j++)T(S.location+j,P/S.locationSize,ee,k,P*he,P/S.locationSize*j*he,K)}}else if(U!==void 0){let k=U[B];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(S.location,k);break;case 3:s.vertexAttrib3fv(S.location,k);break;case 4:s.vertexAttrib4fv(S.location,k);break;default:s.vertexAttrib1fv(S.location,k)}}}}y()}function A(){L();for(let b in n){let R=n[b];for(let N in R){let Z=R[N];for(let X in Z)u(Z[X].object),delete Z[X];delete R[N]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let N in R){let Z=R[N];for(let X in Z)u(Z[X].object),delete Z[X];delete R[N]}delete n[b.id]}function C(b){for(let R in n){let N=n[R];if(N[b.id]===void 0)continue;let Z=N[b.id];for(let X in Z)u(Z[X].object),delete Z[X];delete N[b.id]}}function L(){x(),o=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Jm(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function l(c,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $m(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==nn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:A,maxSamples:w}}function Km(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ln,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,T=y*4,M=f.clippingState||null;l.value=M,M=u(g,d,T,m);for(let A=0;A!==T;++A)M[A]=t[A];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let f=m+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,M=m;T!==v;++T,M+=4)o.copy(h[T]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function jm(s){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=Vi:a===xa&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ho(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zs=4,Yu=[.125,.215,.35,.446,.526,.582],Yi=20,Ac=new zi,Zu=new _,Cc=null,Rc=0,Ic=0,Pc=!1,qi=(1+Math.sqrt(5))/2,ks=1/qi,Ju=[new H(-qi,ks,0),new H(qi,ks,0),new H(-ks,0,qi),new H(ks,0,qi),new H(0,qi,-ks),new H(0,qi,ks),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Qm=new H,sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Qm}=r;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Rc,Ic),this._renderer.xr.enabled=Pc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Fs,format:nn,colorSpace:Pi,depthBuffer:!1},i=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return i}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Ac)}_sceneToCubeUV(e,t,n,i,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Zu),h.toneMapping=Jn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let v=new Lt({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),p=new vt(new Zt,v),f=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,f=!0):(v.color.copy(Zu),f=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;nl(i,M*A,T>2?A:0,A,A),h.setRenderTarget(i),f&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Vi||e.mapping===Hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ac)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ju[(i-r-1)%Ju.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new vt(this._lodPlanes[i],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Yi-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):Yi;p>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Yi}`);let f=[],y=0;for(let C=0;C<Yi;++C){let L=C/v,x=Math.exp(-L*L/2);f.push(x),C===0?y+=x:C<p&&(y+=2*x)}for(let C=0;C<f.length;C++)f[C]=f[C]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let M=this._sizeLods[i],A=3*M*(i>T-zs?i-T+zs:0),w=4*(this._cubeSize-M);nl(t,A,w,3*M,2*M),l.setRenderTarget(t),l.render(h,Ac)}};function e1(s){let e=[],t=[],n=[],i=s,r=s-zs+1+Yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-zs?l=Yu[o-s+zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*m),T=new Float32Array(p*g*m),M=new Float32Array(f*g*m);for(let w=0;w<m;w++){let C=w%3*2/3-1,L=w>2?0:-1,x=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];y.set(x,v*g*w),T.set(d,p*g*w);let b=[w,w,w,w,w,w];M.set(b,f*g*w)}let A=new ft;A.setAttribute("position",new It(y,v)),A.setAttribute("uv",new It(T,p)),A.setAttribute("faceIndex",new It(M,f)),e.push(A),i>zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(s,e,t){let n=new Ln(s,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function t1(s,e,t){let n=new Float32Array(Yi),i=new H(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ku(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function ju(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function n1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===xa,u=l===Vi||l===Hi;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new sl(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new sl(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function s1(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER)}function c(h){let d=[],m=h.index,g=h.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let T=0,M=y.length;T<M;T+=3){let A=y[T+0],w=y[T+1],C=y[T+2];d.push(A,w,w,C,C,A)}}else if(g!==void 0){let y=g.array;v=g.version;for(let T=0,M=y.length/3-1;T<M;T+=3){let A=T+0,w=T+1,C=T+2;d.push(A,w,w,C,C,A)}}else return;let p=new(bc(d)?ur:Li)(d,1);p.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function r1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function c(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,n,1)}function h(d,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=m[y]*v[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function o1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function a1(s,e,t){let n=new WeakMap,i=new rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;m===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=a.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*h),C=new hr(w,M,A,h);C.type=hn,C.needsUpdate=!0;let L=T*4;for(let b=0;b<h;b++){let R=p[b],N=f[b],Z=y[b],X=M*A*4*b;for(let V=0;V<R.count;V++){let U=V*L;m===!0&&(i.fromBufferAttribute(R,V),w[X+U+0]=i.x,w[X+U+1]=i.y,w[X+U+2]=i.z,w[X+U+3]=0),g===!0&&(i.fromBufferAttribute(N,V),w[X+U+4]=i.x,w[X+U+5]=i.y,w[X+U+6]=i.z,w[X+U+7]=0),v===!0&&(i.fromBufferAttribute(Z,V),w[X+U+8]=i.x,w[X+U+9]=i.y,w[X+U+10]=i.z,w[X+U+11]=Z.itemSize===4?i.w:1)}}d={count:h,texture:C,size:new Ge(M,A)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function l1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var _f=new Pt,Qu=new br(1,1),vf=new hr,yf=new zo,Mf=new dr,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Hs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ef[i];if(r===void 0&&(r=new Float32Array(i),ef[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function At(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ol(s,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function c1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),At(t,e)}}function u1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),At(t,e)}}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),At(t,e)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;rf.set(n),s.uniformMatrix2fv(this.addr,!1,rf),At(t,n)}}function p1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;sf.set(n),s.uniformMatrix3fv(this.addr,!1,sf),At(t,n)}}function m1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,n))return;nf.set(n),s.uniformMatrix4fv(this.addr,!1,nf),At(t,n)}}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),At(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),At(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),At(t,e)}}function y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),At(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),At(t,e)}}function T1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),At(t,e)}}function w1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qu.compareFunction=vc,r=Qu):r=_f,t.setTexture2D(e||r,i)}function S1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yf,i)}function E1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mf,i)}function A1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vf,i)}function C1(s){switch(s){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}function R1(s,e){s.uniform1fv(this.addr,e)}function I1(s,e){let t=Hs(e,this.size,2);s.uniform2fv(this.addr,t)}function P1(s,e){let t=Hs(e,this.size,3);s.uniform3fv(this.addr,t)}function L1(s,e){let t=Hs(e,this.size,4);s.uniform4fv(this.addr,t)}function D1(s,e){let t=Hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U1(s,e){let t=Hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N1(s,e){let t=Hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F1(s,e){s.uniform1iv(this.addr,e)}function O1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function k1(s,e){s.uniform4iv(this.addr,e)}function z1(s,e){s.uniform1uiv(this.addr,e)}function V1(s,e){s.uniform2uiv(this.addr,e)}function H1(s,e){s.uniform3uiv(this.addr,e)}function G1(s,e){s.uniform4uiv(this.addr,e)}function W1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||_f,r[o])}function X1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yf,r[o])}function q1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mf,r[o])}function Y1(s,e,t){let n=this.cache,i=e.length,r=ol(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),At(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vf,r[o])}function Z1(s){switch(s){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function of(s,e){s.seq.push(e),s.map[e.id]=e}function J1(s,e,t){let n=s.name,i=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),o=Lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){of(t,c===void 0?new Dc(a,s,e):new Uc(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Nc(a),of(t,h)),t=h}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);J1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function af(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var $1=37297,K1=0;function j1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var lf=new Xe;function Q1(s){it._getMatrix(lf,it.workingColorSpace,s);let e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case ar:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+j1(s.getShaderSource(e),a)}else return r}function eg(s,e){let t=Q1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tg(s,e){let t;switch(e){case bu:t="Linear";break;case Tu:t="Reinhard";break;case wu:t="Cineon";break;case Su:t="ACESFilmic";break;case Au:t="AgX";break;case Cu:t="Neutral";break;case Eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new H;function ng(){it.getLuminanceCoefficients(il);let s=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function sg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function kr(s){return s!==""}function hf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(s){return s.replace(og,lg)}var ag=new Map;function lg(s,e){let t=Ze[e];if(t===void 0){let n=ag.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fc(t)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(s){return s.replace(cg,hg)}function hg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function df(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ug(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===aa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function fg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vi:case Hi:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dg(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Hi&&(e="ENVMAP_MODE_REFRACTION"),e}function pg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ma:e="ENVMAP_BLENDING_MULTIPLY";break;case yu:e="ENVMAP_BLENDING_MIX";break;case Mu:e="ENVMAP_BLENDING_ADD";break}return e}function mg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gg(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ug(t),c=fg(t),u=dg(t),h=pg(t),d=mg(t),m=ig(t),g=sg(r),v=i.createProgram(),p,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),f.length>0&&(f+=`
`)):(p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),f=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Jn?tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Fc(o),o=hf(o,t),o=uf(o,t),a=Fc(a),a=hf(a,t),a=uf(a,t),o=ff(o),a=ff(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=y+p+o,M=y+f+a,A=af(i,i.VERTEX_SHADER,T),w=af(i,i.FRAGMENT_SHADER,M);i.attachShader(v,A),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(v)||"",Z=i.getShaderInfoLog(A)||"",X=i.getShaderInfoLog(w)||"",V=N.trim(),U=Z.trim(),B=X.trim(),S=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(S=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,w);else{let k=cf(i,A,"vertex"),P=cf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+k+`
`+P)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(U===""||B==="")&&(O=!1);O&&(R.diagnostics={runnable:S,programLog:V,vertexShader:{log:U,prefix:p},fragmentShader:{log:B,prefix:f}})}i.deleteShader(A),i.deleteShader(w),L=new Vs(i,v),x=rg(i,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,$1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}var xg=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bc(e),t.set(e,n)),n}},Bc=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function _g(s,e,t,n,i,r,o){let a=new As,l=new Oc,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,N,Z){let X=N.fog,V=Z.geometry,U=x.isMeshStandardMaterial?N.environment:null,B=(x.isMeshStandardMaterial?t:e).get(x.envMap||U),S=B&&B.mapping===Dr?B.image.height:null,O=g[x.type];x.precision!==null&&(m=i.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let k=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,P=k!==void 0?k.length:0,J=0;V.morphAttributes.position!==void 0&&(J=1),V.morphAttributes.normal!==void 0&&(J=2),V.morphAttributes.color!==void 0&&(J=3);let q,ee,he,K;if(O){let at=Un[O];q=at.vertexShader,ee=at.fragmentShader}else q=x.vertexShader,ee=x.fragmentShader,l.update(x),he=l.getVertexShaderID(x),K=l.getFragmentShaderID(x);let j=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),Y=Z.isInstancedMesh===!0,W=Z.isBatchedMesh===!0,$=!!x.map,z=!!x.matcap,E=!!B,oe=!!x.aoMap,G=!!x.lightMap,ue=!!x.bumpMap,re=!!x.normalMap,we=!!x.displacementMap,pe=!!x.emissiveMap,Me=!!x.metalnessMap,Ye=!!x.roughnessMap,Be=x.anisotropy>0,F=x.clearcoat>0,I=x.dispersion>0,ie=x.iridescence>0,fe=x.sheen>0,me=x.transmission>0,ce=Be&&!!x.anisotropyMap,Re=F&&!!x.clearcoatMap,ge=F&&!!x.clearcoatNormalMap,Ie=F&&!!x.clearcoatRoughnessMap,Le=ie&&!!x.iridescenceMap,xe=ie&&!!x.iridescenceThicknessMap,Se=fe&&!!x.sheenColorMap,ke=fe&&!!x.sheenRoughnessMap,Ue=!!x.specularMap,Te=!!x.specularColorMap,qe=!!x.specularIntensityMap,Q=me&&!!x.transmissionMap,ye=me&&!!x.thicknessMap,be=!!x.gradientMap,Pe=!!x.alphaMap,_e=x.alphaTest>0,de=!!x.alphaHash,Ne=!!x.extensions,We=Jn;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(We=s.toneMapping);let mt={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:ee,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:W,batchingColor:W&&Z._colorsTexture!==null,instancing:Y,instancingColor:Y&&Z.instanceColor!==null,instancingMorph:Y&&Z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pi,alphaToCoverage:!!x.alphaToCoverage,map:$,matcap:z,envMap:E,envMapMode:E&&B.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:G,bumpMap:ue,normalMap:re,displacementMap:d&&we,emissiveMap:pe,normalMapObjectSpace:re&&x.normalMapType===Du,normalMapTangentSpace:re&&x.normalMapType===el,metalnessMap:Me,roughnessMap:Ye,anisotropy:Be,anisotropyMap:ce,clearcoat:F,clearcoatMap:Re,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ie,dispersion:I,iridescence:ie,iridescenceMap:Le,iridescenceThicknessMap:xe,sheen:fe,sheenColorMap:Se,sheenRoughnessMap:ke,specularMap:Ue,specularColorMap:Te,specularIntensityMap:qe,transmission:me,transmissionMap:Q,thicknessMap:ye,gradientMap:be,opaque:x.transparent===!1&&x.blending===Ri&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:_e,alphaHash:de,combine:x.combine,mapUv:$&&v(x.map.channel),aoMapUv:oe&&v(x.aoMap.channel),lightMapUv:G&&v(x.lightMap.channel),bumpMapUv:ue&&v(x.bumpMap.channel),normalMapUv:re&&v(x.normalMap.channel),displacementMapUv:we&&v(x.displacementMap.channel),emissiveMapUv:pe&&v(x.emissiveMap.channel),metalnessMapUv:Me&&v(x.metalnessMap.channel),roughnessMapUv:Ye&&v(x.roughnessMap.channel),anisotropyMapUv:ce&&v(x.anisotropyMap.channel),clearcoatMapUv:Re&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(x.sheenRoughnessMap.channel),specularMapUv:Ue&&v(x.specularMap.channel),specularColorMapUv:Te&&v(x.specularColorMap.channel),specularIntensityMapUv:qe&&v(x.specularIntensityMap.channel),transmissionMapUv:Q&&v(x.transmissionMap.channel),thicknessMapUv:ye&&v(x.thicknessMap.channel),alphaMapUv:Pe&&v(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(re||Be),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!V.attributes.uv&&($||Pe),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:Z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:J,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:$&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Ht,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function f(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(y(b,x),T(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function T(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let b=g[x.type],R;if(b){let N=Un[b];R=Wu.clone(N.uniforms)}else R=x.uniforms;return R}function A(x,b){let R;for(let N=0,Z=u.length;N<Z;N++){let X=u[N];if(X.cacheKey===b){R=X,++R.usedTimes;break}}return R===void 0&&(R=new gg(s,b,x,r),u.push(R)),R}function w(x){if(--x.usedTimes===0){let b=u.indexOf(x);u[b]=u[u.length-1],u.pop(),x.destroy()}}function C(x){l.remove(x)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:L}}function vg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,m,g,v,p){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},s[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=p),e++,f}function a(h,d,m,g,v,p){let f=o(h,d,m,g,v,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):t.push(f)}function l(h,d,m,g,v,p){let f=o(h,d,m,g,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||yg),n.length>1&&n.sort(d||pf),i.length>1&&i.sort(d||pf)}function u(){for(let h=e,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function Mg(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new mf,s.set(n,[o])):i>=r.length?(o=new mf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function bg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new _};break;case"SpotLight":t={position:new H,direction:new H,color:new _,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new _,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new _,groundColor:new _};break;case"RectAreaLight":t={color:new _,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function Tg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var wg=0;function Sg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Eg(s){let e=new bg,t=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let i=new H,r=new Ke,o=new Ke;function a(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,y=0,T=0,M=0,A=0,w=0,C=0;c.sort(Sg);for(let x=0,b=c.length;x<b;x++){let R=c[x],N=R.color,Z=R.intensity,X=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*Z,h+=N.g*Z,d+=N.b*Z;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],Z);C++}else if(R.isDirectionalLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,S=t.get(R);S.shadowIntensity=B.intensity,S.shadowBias=B.bias,S.shadowNormalBias=B.normalBias,S.shadowRadius=B.radius,S.shadowMapSize=B.mapSize,n.directionalShadow[m]=S,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=U,m++}else if(R.isSpotLight){let U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(N).multiplyScalar(Z),U.distance=X,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;let B=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,B.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=B.matrix,R.castShadow){let S=t.get(R);S.shadowIntensity=B.intensity,S.shadowBias=B.bias,S.shadowNormalBias=B.normalBias,S.shadowRadius=B.radius,S.shadowMapSize=B.mapSize,n.spotShadow[v]=S,n.spotShadowMap[v]=V,M++}v++}else if(R.isRectAreaLight){let U=e.get(R);U.color.copy(N).multiplyScalar(Z),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=U,p++}else if(R.isPointLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let B=R.shadow,S=t.get(R);S.shadowIntensity=B.intensity,S.shadowBias=B.bias,S.shadowNormalBias=B.normalBias,S.shadowRadius=B.radius,S.shadowMapSize=B.mapSize,S.shadowCameraNear=B.camera.near,S.shadowCameraFar=B.camera.far,n.pointShadow[g]=S,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=U,g++}else if(R.isHemisphereLight){let U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(Z),U.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[f]=U,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==f||L.numDirectionalShadows!==y||L.numPointShadows!==T||L.numSpotShadows!==M||L.numSpotMaps!==A||L.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=f,L.numDirectionalShadows=y,L.numPointShadows=T,L.numSpotShadows=M,L.numSpotMaps=A,L.numLightProbes=C,n.version=wg++)}function l(c,u){let h=0,d=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let T=c[f];if(T.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),h++}else if(T.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function gf(s){let e=new Eg(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ag(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new gf(s),e.set(i,[a])):r>=o.length?(a=new gf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Ig(s,e,t){let n=new Is,i=new Ge,r=new Ge,o=new rt,a=new Zo({depthPacking:Lu}),l=new Jo,c={},u=t.maxTextureSize,h={[Wn]:Ht,[Ht]:Wn,[Gt]:Gt},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Cg,fragmentShader:Rg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let f=this.type;this.render=function(w,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let x=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Yn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Z=f!==Dn&&this.type===Dn,X=f===Dn&&this.type!==Dn;for(let V=0,U=w.length;V<U;V++){let B=w[V],S=B.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;i.copy(S.mapSize);let O=S.getFrameExtents();if(i.multiply(O),r.copy(S.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/O.x),i.x=r.x*O.x,S.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/O.y),i.y=r.y*O.y,S.mapSize.y=r.y)),S.map===null||Z===!0||X===!0){let P=this.type!==Dn?{minFilter:Xt,magFilter:Xt}:{};S.map!==null&&S.map.dispose(),S.map=new Ln(i.x,i.y,P),S.map.texture.name=B.name+".shadowMap",S.camera.updateProjectionMatrix()}s.setRenderTarget(S.map),s.clear();let k=S.getViewportCount();for(let P=0;P<k;P++){let J=S.getViewport(P);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o),S.updateMatrices(B,P),n=S.getFrustum(),M(C,L,S.camera,B,this.type)}S.isPointLightShadow!==!0&&this.type===Dn&&y(S,L),S.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(x,b,R)};function y(w,C){let L=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,L,d,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,L,m,v,null)}function T(w,C,L,x){let b=null,R=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=L.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=b.uuid,Z=C.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let V=X[Z];V===void 0&&(V=b.clone(),X[Z]=V,C.addEventListener("dispose",A)),b=V}if(b.visible=C.visible,b.wireframe=C.wireframe,x===Dn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=L}return b}function M(w,C,L,x,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Dn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let Z=e.update(w),X=w.material;if(Array.isArray(X)){let V=Z.groups;for(let U=0,B=V.length;U<B;U++){let S=V[U],O=X[S.materialIndex];if(O&&O.visible){let k=T(w,O,x,b);w.onBeforeShadow(s,w,C,L,Z,k,S),s.renderBufferDirect(L,null,Z,k,w,S),w.onAfterShadow(s,w,C,L,Z,k,S)}}}else if(X.visible){let V=T(w,X,x,b);w.onBeforeShadow(s,w,C,L,Z,V,null),s.renderBufferDirect(L,null,Z,V,w,null),w.onAfterShadow(s,w,C,L,Z,V,null)}}let N=w.children;for(let Z=0,X=N.length;Z<X;Z++)M(N[Z],C,L,x,b)}function A(w){w.target.removeEventListener("dispose",A);for(let L in c){let x=c[L],b=w.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}var Pg={[la]:ca,[ha]:da,[ua]:pa,[Ii]:fa,[ca]:la,[da]:ha,[pa]:ua,[fa]:Ii};function Lg(s,e){function t(){let Q=!1,ye=new rt,be=null,Pe=new rt(0,0,0,0);return{setMask:function(_e){be!==_e&&!Q&&(s.colorMask(_e,_e,_e,_e),be=_e)},setLocked:function(_e){Q=_e},setClear:function(_e,de,Ne,We,mt){mt===!0&&(_e*=We,de*=We,Ne*=We),ye.set(_e,de,Ne,We),Pe.equals(ye)===!1&&(s.clearColor(_e,de,Ne,We),Pe.copy(ye))},reset:function(){Q=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let Q=!1,ye=!1,be=null,Pe=null,_e=null;return{setReversed:function(de){if(ye!==de){let Ne=e.get("EXT_clip_control");de?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ye=de;let We=_e;_e=null,this.setClear(We)}},getReversed:function(){return ye},setTest:function(de){de?j(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(de){be!==de&&!Q&&(s.depthMask(de),be=de)},setFunc:function(de){if(ye&&(de=Pg[de]),Pe!==de){switch(de){case la:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case ha:s.depthFunc(s.LESS);break;case Ii:s.depthFunc(s.LEQUAL);break;case ua:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case da:s.depthFunc(s.GREATER);break;case pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=de}},setLocked:function(de){Q=de},setClear:function(de){_e!==de&&(ye&&(de=1-de),s.clearDepth(de),_e=de)},reset:function(){Q=!1,be=null,Pe=null,_e=null,ye=!1}}}function i(){let Q=!1,ye=null,be=null,Pe=null,_e=null,de=null,Ne=null,We=null,mt=null;return{setTest:function(at){Q||(at?j(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(at){ye!==at&&!Q&&(s.stencilMask(at),ye=at)},setFunc:function(at,On,Cn){(be!==at||Pe!==On||_e!==Cn)&&(s.stencilFunc(at,On,Cn),be=at,Pe=On,_e=Cn)},setOp:function(at,On,Cn){(de!==at||Ne!==On||We!==Cn)&&(s.stencilOp(at,On,Cn),de=at,Ne=On,We=Cn)},setLocked:function(at){Q=at},setClear:function(at){mt!==at&&(s.clearStencil(at),mt=at)},reset:function(){Q=!1,ye=null,be=null,Pe=null,_e=null,de=null,Ne=null,We=null,mt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,T=null,M=null,A=null,w=null,C=new _(0,0,0),L=0,x=!1,b=null,R=null,N=null,Z=null,X=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,S=s.getParameter(s.VERSION);S.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(S)[1]),U=B>=1):S.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),U=B>=2);let O=null,k={},P=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),q=new rt().fromArray(P),ee=new rt().fromArray(J);function he(Q,ye,be,Pe){let _e=new Uint8Array(4),de=s.createTexture();s.bindTexture(Q,de),s.texParameteri(Q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<be;Ne++)Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ye+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return de}let K={};K[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(Ii),ue(!1),re(ac),j(s.CULL_FACE),oe(Yn);function j(Q){u[Q]!==!0&&(s.enable(Q),u[Q]=!0)}function se(Q){u[Q]!==!1&&(s.disable(Q),u[Q]=!1)}function Y(Q,ye){return h[Q]!==ye?(s.bindFramebuffer(Q,ye),h[Q]=ye,Q===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ye),Q===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function W(Q,ye){let be=m,Pe=!1;if(Q){be=d.get(ye),be===void 0&&(be=[],d.set(ye,be));let _e=Q.textures;if(be.length!==_e.length||be[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Ne=_e.length;de<Ne;de++)be[de]=s.COLOR_ATTACHMENT0+de;be.length=_e.length,Pe=!0}}else be[0]!==s.BACK&&(be[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(be)}function $(Q){return g!==Q?(s.useProgram(Q),g=Q,!0):!1}let z={[hi]:s.FUNC_ADD,[iu]:s.FUNC_SUBTRACT,[su]:s.FUNC_REVERSE_SUBTRACT};z[ru]=s.MIN,z[ou]=s.MAX;let E={[au]:s.ZERO,[lu]:s.ONE,[cu]:s.SRC_COLOR,[Do]:s.SRC_ALPHA,[mu]:s.SRC_ALPHA_SATURATE,[du]:s.DST_COLOR,[uu]:s.DST_ALPHA,[hu]:s.ONE_MINUS_SRC_COLOR,[Uo]:s.ONE_MINUS_SRC_ALPHA,[pu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[gu]:s.CONSTANT_COLOR,[xu]:s.ONE_MINUS_CONSTANT_COLOR,[_u]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(Q,ye,be,Pe,_e,de,Ne,We,mt,at){if(Q===Yn){v===!0&&(se(s.BLEND),v=!1);return}if(v===!1&&(j(s.BLEND),v=!0),Q!==nu){if(Q!==p||at!==x){if((f!==hi||M!==hi)&&(s.blendEquation(s.FUNC_ADD),f=hi,M=hi),at)switch(Q){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}y=null,T=null,A=null,w=null,C.set(0,0,0),L=0,p=Q,x=at}return}_e=_e||ye,de=de||be,Ne=Ne||Pe,(ye!==f||_e!==M)&&(s.blendEquationSeparate(z[ye],z[_e]),f=ye,M=_e),(be!==y||Pe!==T||de!==A||Ne!==w)&&(s.blendFuncSeparate(E[be],E[Pe],E[de],E[Ne]),y=be,T=Pe,A=de,w=Ne),(We.equals(C)===!1||mt!==L)&&(s.blendColor(We.r,We.g,We.b,mt),C.copy(We),L=mt),p=Q,x=!1}function G(Q,ye){Q.side===Gt?se(s.CULL_FACE):j(s.CULL_FACE);let be=Q.side===Ht;ye&&(be=!be),ue(be),Q.blending===Ri&&Q.transparent===!1?oe(Yn):oe(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Pe=Q.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),pe(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(Q){b!==Q&&(Q?s.frontFace(s.CW):s.frontFace(s.CCW),b=Q)}function re(Q){Q!==eu?(j(s.CULL_FACE),Q!==R&&(Q===ac?s.cullFace(s.BACK):Q===tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),R=Q}function we(Q){Q!==N&&(U&&s.lineWidth(Q),N=Q)}function pe(Q,ye,be){Q?(j(s.POLYGON_OFFSET_FILL),(Z!==ye||X!==be)&&(s.polygonOffset(ye,be),Z=ye,X=be)):se(s.POLYGON_OFFSET_FILL)}function Me(Q){Q?j(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function Ye(Q){Q===void 0&&(Q=s.TEXTURE0+V-1),O!==Q&&(s.activeTexture(Q),O=Q)}function Be(Q,ye,be){be===void 0&&(O===null?be=s.TEXTURE0+V-1:be=O);let Pe=k[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},k[be]=Pe),(Pe.type!==Q||Pe.texture!==ye)&&(O!==be&&(s.activeTexture(be),O=be),s.bindTexture(Q,ye||K[Q]),Pe.type=Q,Pe.texture=ye)}function F(){let Q=k[O];Q!==void 0&&Q.type!==void 0&&(s.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function fe(){try{s.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function me(){try{s.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ge(){try{s.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ie(){try{s.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Le(){try{s.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xe(){try{s.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Se(Q){q.equals(Q)===!1&&(s.scissor(Q.x,Q.y,Q.z,Q.w),q.copy(Q))}function ke(Q){ee.equals(Q)===!1&&(s.viewport(Q.x,Q.y,Q.z,Q.w),ee.copy(Q))}function Ue(Q,ye){let be=c.get(ye);be===void 0&&(be=new WeakMap,c.set(ye,be));let Pe=be.get(Q);Pe===void 0&&(Pe=s.getUniformBlockIndex(ye,Q.name),be.set(Q,Pe))}function Te(Q,ye){let Pe=c.get(ye).get(Q);l.get(ye)!==Pe&&(s.uniformBlockBinding(ye,Pe,Q.__bindingPointIndex),l.set(ye,Pe))}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},O=null,k={},h={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,T=null,M=null,A=null,w=null,C=new _(0,0,0),L=0,x=!1,b=null,R=null,N=null,Z=null,X=null,q.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:se,bindFramebuffer:Y,drawBuffers:W,useProgram:$,setBlending:oe,setMaterial:G,setFlipSided:ue,setCullFace:re,setLineWidth:we,setPolygonOffset:pe,setScissorTest:Me,activeTexture:Ye,bindTexture:Be,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:ie,texImage2D:Le,texImage3D:xe,updateUBOMapping:Ue,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Ie,texSubImage2D:fe,texSubImage3D:me,compressedTexSubImage2D:ce,compressedTexSubImage3D:Re,scissor:Se,viewport:ke,reset:qe}}function Dg(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,I){return m?new OffscreenCanvas(F,I):cr("canvas")}function v(F,I,ie){let fe=1,me=Be(F);if((me.width>ie||me.height>ie)&&(fe=ie/Math.max(me.width,me.height)),fe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ce=Math.floor(fe*me.width),Re=Math.floor(fe*me.height);h===void 0&&(h=g(ce,Re));let ge=I?g(ce,Re):h;return ge.width=ce,ge.height=Re,ge.getContext("2d").drawImage(F,0,0,ce,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ce+"x"+Re+")."),ge}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),F;return F}function p(F){return F.generateMipmaps}function f(F){s.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,I,ie,fe,me=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ce=I;if(I===s.RED&&(ie===s.FLOAT&&(ce=s.R32F),ie===s.HALF_FLOAT&&(ce=s.R16F),ie===s.UNSIGNED_BYTE&&(ce=s.R8)),I===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ce=s.R8UI),ie===s.UNSIGNED_SHORT&&(ce=s.R16UI),ie===s.UNSIGNED_INT&&(ce=s.R32UI),ie===s.BYTE&&(ce=s.R8I),ie===s.SHORT&&(ce=s.R16I),ie===s.INT&&(ce=s.R32I)),I===s.RG&&(ie===s.FLOAT&&(ce=s.RG32F),ie===s.HALF_FLOAT&&(ce=s.RG16F),ie===s.UNSIGNED_BYTE&&(ce=s.RG8)),I===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ce=s.RG8UI),ie===s.UNSIGNED_SHORT&&(ce=s.RG16UI),ie===s.UNSIGNED_INT&&(ce=s.RG32UI),ie===s.BYTE&&(ce=s.RG8I),ie===s.SHORT&&(ce=s.RG16I),ie===s.INT&&(ce=s.RG32I)),I===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),ie===s.UNSIGNED_INT&&(ce=s.RGB32UI),ie===s.BYTE&&(ce=s.RGB8I),ie===s.SHORT&&(ce=s.RGB16I),ie===s.INT&&(ce=s.RGB32I)),I===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),ie===s.UNSIGNED_INT&&(ce=s.RGBA32UI),ie===s.BYTE&&(ce=s.RGBA8I),ie===s.SHORT&&(ce=s.RGBA16I),ie===s.INT&&(ce=s.RGBA32I)),I===s.RGB&&(ie===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),ie===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),I===s.RGBA){let Re=me?ar:it.getTransfer(fe);ie===s.FLOAT&&(ce=s.RGBA32F),ie===s.HALF_FLOAT&&(ce=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(ce=Re===ct?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function M(F,I){let ie;return F?I===null||I===gi||I===Os?ie=s.DEPTH24_STENCIL8:I===hn?ie=s.DEPTH32F_STENCIL8:I===Ns&&(ie=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===gi||I===Os?ie=s.DEPTH_COMPONENT24:I===hn?ie=s.DEPTH_COMPONENT32F:I===Ns&&(ie=s.DEPTH_COMPONENT16),ie}function A(F,I){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==Xt&&F.minFilter!==vn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function w(F){let I=F.target;I.removeEventListener("dispose",w),L(I),I.isVideoTexture&&u.delete(I)}function C(F){let I=F.target;I.removeEventListener("dispose",C),b(I)}function L(F){let I=n.get(F);if(I.__webglInit===void 0)return;let ie=F.source,fe=d.get(ie);if(fe){let me=fe[I.__cacheKey];me.usedTimes--,me.usedTimes===0&&x(F),Object.keys(fe).length===0&&d.delete(ie)}n.remove(F)}function x(F){let I=n.get(F);s.deleteTexture(I.__webglTexture);let ie=F.source,fe=d.get(ie);delete fe[I.__cacheKey],o.memory.textures--}function b(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(I.__webglFramebuffer[fe]))for(let me=0;me<I.__webglFramebuffer[fe].length;me++)s.deleteFramebuffer(I.__webglFramebuffer[fe][me]);else s.deleteFramebuffer(I.__webglFramebuffer[fe]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[fe])}else{if(Array.isArray(I.__webglFramebuffer))for(let fe=0;fe<I.__webglFramebuffer.length;fe++)s.deleteFramebuffer(I.__webglFramebuffer[fe]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let fe=0;fe<I.__webglColorRenderbuffer.length;fe++)I.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[fe]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ie=F.textures;for(let fe=0,me=ie.length;fe<me;fe++){let ce=n.get(ie[fe]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(ie[fe])}n.remove(F)}let R=0;function N(){R=0}function Z(){let F=R;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),R+=1,F}function X(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function V(F,I){let ie=n.get(F);if(F.isVideoTexture&&Me(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ie.__version!==F.version){let fe=F.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(ie,F,I);return}}else F.isExternalTexture&&(ie.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+I)}function U(F,I){let ie=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){K(ie,F,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+I)}function B(F,I){let ie=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ie.__version!==F.version){K(ie,F,I);return}t.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+I)}function S(F,I){let ie=n.get(F);if(F.version>0&&ie.__version!==F.version){j(ie,F,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+I)}let O={[bs]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[No]:s.MIRRORED_REPEAT},k={[Xt]:s.NEAREST,[Iu]:s.NEAREST_MIPMAP_NEAREST,[Ur]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[_a]:s.LINEAR_MIPMAP_NEAREST,[mi]:s.LINEAR_MIPMAP_LINEAR},P={[Uu]:s.NEVER,[zu]:s.ALWAYS,[Nu]:s.LESS,[vc]:s.LEQUAL,[Fu]:s.EQUAL,[ku]:s.GEQUAL,[Ou]:s.GREATER,[Bu]:s.NOTEQUAL};function J(F,I){if(I.type===hn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===vn||I.magFilter===_a||I.magFilter===Ur||I.magFilter===mi||I.minFilter===vn||I.minFilter===_a||I.minFilter===Ur||I.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,O[I.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,O[I.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,O[I.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,k[I.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,k[I.minFilter]),I.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,P[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Xt||I.minFilter!==Ur&&I.minFilter!==mi||I.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function q(F,I){let ie=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",w));let fe=I.source,me=d.get(fe);me===void 0&&(me={},d.set(fe,me));let ce=X(I);if(ce!==F.__cacheKey){me[ce]===void 0&&(me[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),me[ce].usedTimes++;let Re=me[F.__cacheKey];Re!==void 0&&(me[F.__cacheKey].usedTimes--,Re.usedTimes===0&&x(I)),F.__cacheKey=ce,F.__webglTexture=me[ce].texture}return ie}function ee(F,I,ie){return Math.floor(Math.floor(F/ie)/I)}function he(F,I,ie,fe){let ce=F.updateRanges;if(ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,ie,fe,I.data);else{ce.sort((xe,Se)=>xe.start-Se.start);let Re=0;for(let xe=1;xe<ce.length;xe++){let Se=ce[Re],ke=ce[xe],Ue=Se.start+Se.count,Te=ee(ke.start,I.width,4),qe=ee(Se.start,I.width,4);ke.start<=Ue+1&&Te===qe&&ee(ke.start+ke.count-1,I.width,4)===Te?Se.count=Math.max(Se.count,ke.start+ke.count-Se.start):(++Re,ce[Re]=ke)}ce.length=Re+1;let ge=s.getParameter(s.UNPACK_ROW_LENGTH),Ie=s.getParameter(s.UNPACK_SKIP_PIXELS),Le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let xe=0,Se=ce.length;xe<Se;xe++){let ke=ce[xe],Ue=Math.floor(ke.start/4),Te=Math.ceil(ke.count/4),qe=Ue%I.width,Q=Math.floor(Ue/I.width),ye=Te,be=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(s.TEXTURE_2D,0,qe,Q,ye,be,ie,fe,I.data)}F.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ge),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function K(F,I,ie){let fe=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(fe=s.TEXTURE_3D);let me=q(F,I),ce=I.source;t.bindTexture(fe,F.__webglTexture,s.TEXTURE0+ie);let Re=n.get(ce);if(ce.version!==Re.__version||me===!0){t.activeTexture(s.TEXTURE0+ie);let ge=it.getPrimaries(it.workingColorSpace),Ie=I.colorSpace===$n?null:it.getPrimaries(I.colorSpace),Le=I.colorSpace===$n||ge===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let xe=v(I.image,!1,i.maxTextureSize);xe=Ye(I,xe);let Se=r.convert(I.format,I.colorSpace),ke=r.convert(I.type),Ue=T(I.internalFormat,Se,ke,I.colorSpace,I.isVideoTexture);J(fe,I);let Te,qe=I.mipmaps,Q=I.isVideoTexture!==!0,ye=Re.__version===void 0||me===!0,be=ce.dataReady,Pe=A(I,xe);if(I.isDepthTexture)Ue=M(I.format===Bs,I.type),ye&&(Q?t.texStorage2D(s.TEXTURE_2D,1,Ue,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,Ue,xe.width,xe.height,0,Se,ke,null));else if(I.isDataTexture)if(qe.length>0){Q&&ye&&t.texStorage2D(s.TEXTURE_2D,Pe,Ue,qe[0].width,qe[0].height);for(let _e=0,de=qe.length;_e<de;_e++)Te=qe[_e],Q?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Se,ke,Te.data):t.texImage2D(s.TEXTURE_2D,_e,Ue,Te.width,Te.height,0,Se,ke,Te.data);I.generateMipmaps=!1}else Q?(ye&&t.texStorage2D(s.TEXTURE_2D,Pe,Ue,xe.width,xe.height),be&&he(I,xe,Se,ke)):t.texImage2D(s.TEXTURE_2D,0,Ue,xe.width,xe.height,0,Se,ke,xe.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Q&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Ue,qe[0].width,qe[0].height,xe.depth);for(let _e=0,de=qe.length;_e<de;_e++)if(Te=qe[_e],I.format!==nn)if(Se!==null)if(Q){if(be)if(I.layerUpdates.size>0){let Ne=Ec(Te.width,Te.height,I.format,I.type);for(let We of I.layerUpdates){let mt=Te.data.subarray(We*Ne/Te.data.BYTES_PER_ELEMENT,(We+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,We,Te.width,Te.height,1,Se,mt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,xe.depth,Se,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Ue,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,xe.depth,Se,ke,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Ue,Te.width,Te.height,xe.depth,0,Se,ke,Te.data)}else{Q&&ye&&t.texStorage2D(s.TEXTURE_2D,Pe,Ue,qe[0].width,qe[0].height);for(let _e=0,de=qe.length;_e<de;_e++)Te=qe[_e],I.format!==nn?Se!==null?Q?be&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te.width,Te.height,Se,ke,Te.data):t.texImage2D(s.TEXTURE_2D,_e,Ue,Te.width,Te.height,0,Se,ke,Te.data)}else if(I.isDataArrayTexture)if(Q){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Ue,xe.width,xe.height,xe.depth),be)if(I.layerUpdates.size>0){let _e=Ec(xe.width,xe.height,I.format,I.type);for(let de of I.layerUpdates){let Ne=xe.data.subarray(de*_e/xe.data.BYTES_PER_ELEMENT,(de+1)*_e/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,xe.width,xe.height,1,Se,ke,Ne)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Se,ke,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,xe.width,xe.height,xe.depth,0,Se,ke,xe.data);else if(I.isData3DTexture)Q?(ye&&t.texStorage3D(s.TEXTURE_3D,Pe,Ue,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Se,ke,xe.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,xe.width,xe.height,xe.depth,0,Se,ke,xe.data);else if(I.isFramebufferTexture){if(ye)if(Q)t.texStorage2D(s.TEXTURE_2D,Pe,Ue,xe.width,xe.height);else{let _e=xe.width,de=xe.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Ue,_e,de,0,Se,ke,null),_e>>=1,de>>=1}}else if(qe.length>0){if(Q&&ye){let _e=Be(qe[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Ue,_e.width,_e.height)}for(let _e=0,de=qe.length;_e<de;_e++)Te=qe[_e],Q?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Se,ke,Te):t.texImage2D(s.TEXTURE_2D,_e,Ue,Se,ke,Te);I.generateMipmaps=!1}else if(Q){if(ye){let _e=Be(xe);t.texStorage2D(s.TEXTURE_2D,Pe,Ue,_e.width,_e.height)}be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,ke,xe)}else t.texImage2D(s.TEXTURE_2D,0,Ue,Se,ke,xe);p(I)&&f(fe),Re.__version=ce.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function j(F,I,ie){if(I.image.length!==6)return;let fe=q(F,I),me=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ie);let ce=n.get(me);if(me.version!==ce.__version||fe===!0){t.activeTexture(s.TEXTURE0+ie);let Re=it.getPrimaries(it.workingColorSpace),ge=I.colorSpace===$n?null:it.getPrimaries(I.colorSpace),Ie=I.colorSpace===$n||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=I.isCompressedTexture||I.image[0].isCompressedTexture,xe=I.image[0]&&I.image[0].isDataTexture,Se=[];for(let de=0;de<6;de++)!Le&&!xe?Se[de]=v(I.image[de],!0,i.maxCubemapSize):Se[de]=xe?I.image[de].image:I.image[de],Se[de]=Ye(I,Se[de]);let ke=Se[0],Ue=r.convert(I.format,I.colorSpace),Te=r.convert(I.type),qe=T(I.internalFormat,Ue,Te,I.colorSpace),Q=I.isVideoTexture!==!0,ye=ce.__version===void 0||fe===!0,be=me.dataReady,Pe=A(I,ke);J(s.TEXTURE_CUBE_MAP,I);let _e;if(Le){Q&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,qe,ke.width,ke.height);for(let de=0;de<6;de++){_e=Se[de].mipmaps;for(let Ne=0;Ne<_e.length;Ne++){let We=_e[Ne];I.format!==nn?Ue!==null?Q?be&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,We.width,We.height,Ue,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,qe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,We.width,We.height,Ue,Te,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,qe,We.width,We.height,0,Ue,Te,We.data)}}}else{if(_e=I.mipmaps,Q&&ye){_e.length>0&&Pe++;let de=Be(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,qe,de.width,de.height)}for(let de=0;de<6;de++)if(xe){Q?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Se[de].width,Se[de].height,Ue,Te,Se[de].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,Se[de].width,Se[de].height,0,Ue,Te,Se[de].data);for(let Ne=0;Ne<_e.length;Ne++){let mt=_e[Ne].image[de].image;Q?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,mt.width,mt.height,Ue,Te,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,qe,mt.width,mt.height,0,Ue,Te,mt.data)}}else{Q?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue,Te,Se[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,Ue,Te,Se[de]);for(let Ne=0;Ne<_e.length;Ne++){let We=_e[Ne];Q?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,Ue,Te,We.image[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,qe,Ue,Te,We.image[de])}}}p(I)&&f(s.TEXTURE_CUBE_MAP),ce.__version=me.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function se(F,I,ie,fe,me,ce){let Re=r.convert(ie.format,ie.colorSpace),ge=r.convert(ie.type),Ie=T(ie.internalFormat,Re,ge,ie.colorSpace),Le=n.get(I),xe=n.get(ie);if(xe.__renderTarget=I,!Le.__hasExternalTextures){let Se=Math.max(1,I.width>>ce),ke=Math.max(1,I.height>>ce);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,ce,Ie,Se,ke,I.depth,0,Re,ge,null):t.texImage2D(me,ce,Ie,Se,ke,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),pe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,me,xe.__webglTexture,0,we(I)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,me,xe.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(F,I,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,F),I.depthBuffer){let fe=I.depthTexture,me=fe&&fe.isDepthTexture?fe.type:null,ce=M(I.stencilBuffer,me),Re=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=we(I);pe(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,ce,I.width,I.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,ce,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ce,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,F)}else{let fe=I.textures;for(let me=0;me<fe.length;me++){let ce=fe[me],Re=r.convert(ce.format,ce.colorSpace),ge=r.convert(ce.type),Ie=T(ce.internalFormat,Re,ge,ce.colorSpace),Le=we(I);ie&&pe(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Ie,I.width,I.height):pe(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,Ie,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function W(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(I.depthTexture);fe.__renderTarget=I,(!fe.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),V(I.depthTexture,0);let me=fe.__webglTexture,ce=we(I);if(I.depthTexture.format===Ts)pe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,me,0);else if(I.depthTexture.format===Bs)pe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function $(F){let I=n.get(F),ie=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let fe=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),fe){let me=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,fe.removeEventListener("dispose",me)};fe.addEventListener("dispose",me),I.__depthDisposeCallback=me}I.__boundDepthTexture=fe}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let fe=F.texture.mipmaps;fe&&fe.length>0?W(I.__webglFramebuffer[0],F):W(I.__webglFramebuffer,F)}else if(ie){I.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[fe]),I.__webglDepthbuffer[fe]===void 0)I.__webglDepthbuffer[fe]=s.createRenderbuffer(),Y(I.__webglDepthbuffer[fe],F,!1);else{let me=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=I.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ce)}}else{let fe=F.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Y(I.__webglDepthbuffer,F,!1);else{let me=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ce)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(F,I,ie){let fe=n.get(F);I!==void 0&&se(fe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&$(F)}function E(F){let I=F.texture,ie=n.get(F),fe=n.get(I);F.addEventListener("dispose",C);let me=F.textures,ce=F.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=I.version,o.memory.textures++),ce){ie.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer[ge]=[];for(let Ie=0;Ie<I.mipmaps.length;Ie++)ie.__webglFramebuffer[ge][Ie]=s.createFramebuffer()}else ie.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ge=0;ge<I.mipmaps.length;ge++)ie.__webglFramebuffer[ge]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ge=0,Ie=me.length;ge<Ie;ge++){let Le=n.get(me[ge]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&pe(F)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ge=0;ge<me.length;ge++){let Ie=me[ge];ie.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[ge]);let Le=r.convert(Ie.format,Ie.colorSpace),xe=r.convert(Ie.type),Se=T(Ie.internalFormat,Le,xe,Ie.colorSpace,F.isXRRenderTarget===!0),ke=we(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Se,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ie.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),Y(ie.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),J(s.TEXTURE_CUBE_MAP,I);for(let ge=0;ge<6;ge++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ie=0;Ie<I.mipmaps.length;Ie++)se(ie.__webglFramebuffer[ge][Ie],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie);else se(ie.__webglFramebuffer[ge],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(I)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,Ie=me.length;ge<Ie;ge++){let Le=me[ge],xe=n.get(Le),Se=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Se=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,xe.__webglTexture),J(Se,Le),se(ie.__webglFramebuffer,F,Le,s.COLOR_ATTACHMENT0+ge,Se,0),p(Le)&&f(Se)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ge=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,fe.__webglTexture),J(ge,I),I.mipmaps&&I.mipmaps.length>0)for(let Ie=0;Ie<I.mipmaps.length;Ie++)se(ie.__webglFramebuffer[Ie],F,I,s.COLOR_ATTACHMENT0,ge,Ie);else se(ie.__webglFramebuffer,F,I,s.COLOR_ATTACHMENT0,ge,0);p(I)&&f(ge),t.unbindTexture()}F.depthBuffer&&$(F)}function oe(F){let I=F.textures;for(let ie=0,fe=I.length;ie<fe;ie++){let me=I[ie];if(p(me)){let ce=y(F),Re=n.get(me).__webglTexture;t.bindTexture(ce,Re),f(ce),t.unbindTexture()}}}let G=[],ue=[];function re(F){if(F.samples>0){if(pe(F)===!1){let I=F.textures,ie=F.width,fe=F.height,me=s.COLOR_BUFFER_BIT,ce=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(F),ge=I.length>1;if(ge)for(let Le=0;Le<I.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ie=F.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Le=0;Le<I.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Le]);let xe=n.get(I[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,ie,fe,0,0,ie,fe,me,s.NEAREST),l===!0&&(G.length=0,ue.length=0,G.push(s.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.resolveDepthBuffer===!1&&(G.push(ce),ue.push(ce),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Le=0;Le<I.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Le]);let xe=n.get(I[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let I=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function we(F){return Math.min(i.maxSamples,F.samples)}function pe(F){let I=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Me(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function Ye(F,I){let ie=F.colorSpace,fe=F.format,me=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ie!==Pi&&ie!==$n&&(it.getTransfer(ie)===ct?(fe!==nn||me!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),I}function Be(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=U,this.setTexture3D=B,this.setTextureCube=S,this.rebindTextures=z,this.setupRenderTarget=E,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe}function Ug(s,e){function t(n,i=$n){let r,o=it.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return s.BYTE;if(n===dc)return s.SHORT;if(n===Ns)return s.UNSIGNED_SHORT;if(n===va)return s.INT;if(n===gi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===gc)return s.ALPHA;if(n===xc)return s.RGB;if(n===nn)return s.RGBA;if(n===Ts)return s.DEPTH_COMPONENT;if(n===Bs)return s.DEPTH_STENCIL;if(n===ba)return s.RED;if(n===Ta)return s.RED_INTEGER;if(n===_c)return s.RG;if(n===wa)return s.RG_INTEGER;if(n===Sa)return s.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ka||n===ja||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Ng,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Xn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new kc,f={},y=t.getContextAttributes(),T=null,M=null,A=[],w=[],C=new Ge,L=null,x=new Vt;x.viewport=new rt;let b=new Vt;b.viewport=new rt;let R=[x,b],N=new oa,Z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=A[K];return j===void 0&&(j=new Cs,A[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=A[K];return j===void 0&&(j=new Cs,A[K]=j),j.getGripSpace()},this.getHand=function(K){let j=A[K];return j===void 0&&(j=new Cs,A[K]=j),j.getHandSpace()};function V(K){let j=w.indexOf(K.inputSource);if(j===-1)return;let se=A[j];se!==void 0&&(se.update(K.inputSource,K.frame,c||o),se.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",B);for(let K=0;K<A.length;K++){let j=w[K];j!==null&&(w[K]=null,A[K].disconnect(j))}Z=null,X=null,p.reset();for(let K in f)delete f[K];e.setRenderTarget(T),m=null,d=null,h=null,i=null,M=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",U),i.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Y=null,W=null;y.depth&&(W=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Bs:Ts,Y=y.stencil?Os:gi);let $={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:nn,type:Tn,depthTexture:new br(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ln(m.framebufferWidth,m.framebufferHeight,{format:nn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(K){for(let j=0;j<K.removed.length;j++){let se=K.removed[j],Y=w.indexOf(se);Y>=0&&(w[Y]=null,A[Y].disconnect(se))}for(let j=0;j<K.added.length;j++){let se=K.added[j],Y=w.indexOf(se);if(Y===-1){for(let $=0;$<A.length;$++)if($>=w.length){w.push(se),Y=$;break}else if(w[$]===null){w[$]=se,Y=$;break}if(Y===-1)break}let W=A[Y];W&&W.connect(se)}}let S=new H,O=new H;function k(K,j,se){S.setFromMatrixPosition(j.matrixWorld),O.setFromMatrixPosition(se.matrixWorld);let Y=S.distanceTo(O),W=j.projectionMatrix.elements,$=se.projectionMatrix.elements,z=W[14]/(W[10]-1),E=W[14]/(W[10]+1),oe=(W[9]+1)/W[5],G=(W[9]-1)/W[5],ue=(W[8]-1)/W[0],re=($[8]+1)/$[0],we=z*ue,pe=z*re,Me=Y/(-ue+re),Ye=Me*-ue;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ye),K.translateZ(Me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),W[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Be=z+Me,F=E+Me,I=we-Ye,ie=pe+(Y-Ye),fe=oe*E/F*Be,me=G*E/F*Be;K.projectionMatrix.makePerspective(I,ie,fe,me,Be,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function P(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let j=K.near,se=K.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(se=p.depthFar)),N.near=b.near=x.near=j,N.far=b.far=x.far=se,(Z!==N.near||X!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),Z=N.near,X=N.far),N.layers.mask=K.layers.mask|6,x.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Y=K.parent,W=N.cameras;P(N,Y);for(let $=0;$<W.length;$++)P(W[$],Y);W.length===2?k(N,x,b):N.projectionMatrix.copy(x.projectionMatrix),J(K,N,Y)};function J(K,j,se){se===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ws*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return f[K]};let q=null;function ee(K,j){if(u=j.getViewerPose(c||o),g=j,u!==null){let se=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Y=!1;se.length!==N.cameras.length&&(N.cameras.length=0,Y=!0);for(let E=0;E<se.length;E++){let oe=se[E],G=null;if(m!==null)G=m.getViewport(oe);else{let re=h.getViewSubImage(d,oe);G=re.viewport,E===0&&(e.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(M))}let ue=R[E];ue===void 0&&(ue=new Vt,ue.layers.enable(E),ue.viewport=new rt,R[E]=ue),ue.matrix.fromArray(oe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(oe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(G.x,G.y,G.width,G.height),E===0&&(N.matrix.copy(ue.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Y===!0&&N.cameras.push(ue)}let W=i.enabledFeatures;if(W&&W.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let E=h.getDepthInformation(se[0]);E&&E.isValid&&E.texture&&p.init(E,i.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<se.length;E++){let oe=se[E].camera;if(oe){let G=f[oe];G||(G=new Tr,f[oe]=G);let ue=h.getCameraImage(oe);G.sourceTexture=ue}}}}for(let se=0;se<A.length;se++){let Y=w[se],W=A[se];Y!==null&&W!==void 0&&W.update(Y,j,c||o)}q&&q(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let he=new xf;he.setAnimationLoop(ee),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},Xi=new Yt,Og=new Ke;function Bg(s,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Tc(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,y,T,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,T):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ht&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ht&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),T=y.envMap,M=y.envMapRotation;T&&(p.envMap.value=T,Xi.copy(M),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Xi)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=T*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kg(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){let M=T.program;n.uniformBlockBinding(y,M)}function c(y,T){let M=i[y.id];M===void 0&&(g(y),M=u(y),i[y.id]=M,y.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){let T=h();y.__bindingPointIndex=T;let M=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let T=i[y.id],M=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,C=M.length;w<C;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,b=L.length;x<b;x++){let R=L[x];if(m(R,w,x,A)===!0){let N=R.__offset,Z=Array.isArray(R.value)?R.value:[R.value],X=0;for(let V=0;V<Z.length;V++){let U=Z[V],B=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,N+X,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,X),X+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,T,M,A){let w=y.value,C=T+"_"+M;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let L=A[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let T=y.uniforms,M=0,A=16;for(let C=0,L=T.length;C<L;C++){let x=Array.isArray(T[C])?T[C]:[T[C]];for(let b=0,R=x.length;b<R;b++){let N=x[b],Z=Array.isArray(N.value)?N.value:[N.value];for(let X=0,V=Z.length;X<V;X++){let U=Z[X],B=v(U),S=M%A,O=S%B.boundary,k=S+O;M+=O,k!==0&&A-k<B.storage&&(M+=A-k),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=B.storage}}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function v(y){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function p(y){let T=y.target;T.removeEventListener("dispose",p);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var rl=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,f=null,y=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Ut;let w=0,C=0,L=null,x=-1,b=null,R=new rt,N=new rt,Z=null,X=new _(0),V=0,U=t.width,B=t.height,S=1,O=null,k=null,P=new rt(0,0,U,B),J=new rt(0,0,U,B),q=!1,ee=new Is,he=!1,K=!1,j=new Ke,se=new H,Y=new rt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function z(){return L===null?S:1}let E=n;function oe(D,te){return t.getContext(D,te)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),E===null){let te="webgl2";if(E=oe(te,D),E===null)throw oe(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let G,ue,re,we,pe,Me,Ye,Be,F,I,ie,fe,me,ce,Re,ge,Ie,Le,xe,Se,ke,Ue,Te,qe;function Q(){G=new i1(E),G.init(),Ue=new Ug(E,G),ue=new $m(E,G,e,Ue),re=new Lg(E,G),ue.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),we=new o1(E),pe=new vg,Me=new Dg(E,G,re,pe,ue,Ue,we),Ye=new jm(M),Be=new n1(M),F=new fp(E),Te=new Zm(E,F),I=new s1(E,F,we,Te),ie=new l1(E,I,F,we),xe=new a1(E,ue,Me),ge=new Km(pe),fe=new _g(M,Ye,Be,G,ue,Te,ge),me=new Bg(M,pe),ce=new Mg,Re=new Ag(G),Le=new Ym(M,Ye,Be,re,ie,m,l),Ie=new Ig(M,ie,ue),qe=new kg(E,we,ue,re),Se=new Jm(E,G,we),ke=new r1(E,G,we),we.programs=fe.programs,M.capabilities=ue,M.extensions=G,M.properties=pe,M.renderLists=ce,M.shadowMap=Ie,M.state=re,M.info=we}Q();let ye=new zc(M,E);this.xr=ye,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let D=G.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=G.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(D){D!==void 0&&(S=D,this.setSize(U,B,!1))},this.getSize=function(D){return D.set(U,B)},this.setSize=function(D,te,ae=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,B=te,t.width=Math.floor(D*S),t.height=Math.floor(te*S),ae===!0&&(t.style.width=D+"px",t.style.height=te+"px"),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(U*S,B*S).floor()},this.setDrawingBufferSize=function(D,te,ae){U=D,B=te,S=ae,t.width=Math.floor(D*ae),t.height=Math.floor(te*ae),this.setViewport(0,0,D,te)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(P)},this.setViewport=function(D,te,ae,le){D.isVector4?P.set(D.x,D.y,D.z,D.w):P.set(D,te,ae,le),re.viewport(R.copy(P).multiplyScalar(S).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,te,ae,le){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,te,ae,le),re.scissor(N.copy(J).multiplyScalar(S).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(D){re.setScissorTest(q=D)},this.setOpaqueSort=function(D){O=D},this.setTransparentSort=function(D){k=D},this.getClearColor=function(D){return D.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(D=!0,te=!0,ae=!0){let le=0;if(D){let ne=!1;if(L!==null){let ve=L.texture.format;ne=ve===Sa||ve===wa||ve===Ta}if(ne){let ve=L.texture.type,Ae=ve===Tn||ve===gi||ve===Ns||ve===Os||ve===ya||ve===Ma,De=Le.getClearColor(),Ce=Le.getClearAlpha(),Ve=De.r,He=De.g,Oe=De.b;Ae?(g[0]=Ve,g[1]=He,g[2]=Oe,g[3]=Ce,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=Ve,v[1]=He,v[2]=Oe,v[3]=Ce,E.clearBufferiv(E.COLOR,0,v))}else le|=E.COLOR_BUFFER_BIT}te&&(le|=E.DEPTH_BUFFER_BIT),ae&&(le|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Le.dispose(),ce.dispose(),Re.dispose(),pe.dispose(),Ye.dispose(),Be.dispose(),ie.dispose(),Te.dispose(),qe.dispose(),fe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Cn),ye.removeEventListener("sessionend",Qc),bi.stop()};function be(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=we.autoReset,te=Ie.enabled,ae=Ie.autoUpdate,le=Ie.needsUpdate,ne=Ie.type;Q(),we.autoReset=D,Ie.enabled=te,Ie.autoUpdate=ae,Ie.needsUpdate=le,Ie.type=ne}function _e(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function de(D){let te=D.target;te.removeEventListener("dispose",de),Ne(te)}function Ne(D){We(D),pe.remove(D)}function We(D){let te=pe.get(D).programs;te!==void 0&&(te.forEach(function(ae){fe.releaseProgram(ae)}),D.isShaderMaterial&&fe.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,ae,le,ne,ve){te===null&&(te=W);let Ae=ne.isMesh&&ne.matrixWorld.determinant()<0,De=nd(D,te,ae,le,ne);re.setMaterial(le,Ae);let Ce=ae.index,Ve=1;if(le.wireframe===!0){if(Ce=I.getWireframeAttribute(ae),Ce===void 0)return;Ve=2}let He=ae.drawRange,Oe=ae.attributes.position,Qe=He.start*Ve,ut=(He.start+He.count)*Ve;ve!==null&&(Qe=Math.max(Qe,ve.start*Ve),ut=Math.min(ut,(ve.start+ve.count)*Ve)),Ce!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,Ce.count)):Oe!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Oe.count));let Tt=ut-Qe;if(Tt<0||Tt===1/0)return;Te.setup(ne,le,De,ae,Ce);let gt,pt=Se;if(Ce!==null&&(gt=F.get(Ce),pt=ke,pt.setIndex(gt)),ne.isMesh)le.wireframe===!0?(re.setLineWidth(le.wireframeLinewidth*z()),pt.setMode(E.LINES)):pt.setMode(E.TRIANGLES);else if(ne.isLine){let ze=le.linewidth;ze===void 0&&(ze=1),re.setLineWidth(ze*z()),ne.isLineSegments?pt.setMode(E.LINES):ne.isLineLoop?pt.setMode(E.LINE_LOOP):pt.setMode(E.LINE_STRIP)}else ne.isPoints?pt.setMode(E.POINTS):ne.isSprite&&pt.setMode(E.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))pt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ze=ne._multiDrawStarts,yt=ne._multiDrawCounts,st=ne._multiDrawCount,Kt=Ce?F.get(Ce).bytesPerElement:1,ns=pe.get(le).currentProgram.getUniforms();for(let jt=0;jt<st;jt++)ns.setValue(E,"_gl_DrawID",jt),pt.render(ze[jt]/Kt,yt[jt])}else if(ne.isInstancedMesh)pt.renderInstances(Qe,Tt,ne.count);else if(ae.isInstancedBufferGeometry){let ze=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,yt=Math.min(ae.instanceCount,ze);pt.renderInstances(Qe,Tt,yt)}else pt.render(Qe,Tt)};function mt(D,te,ae){D.transparent===!0&&D.side===Gt&&D.forceSinglePass===!1?(D.side=Ht,D.needsUpdate=!0,eo(D,te,ae),D.side=Wn,D.needsUpdate=!0,eo(D,te,ae),D.side=Gt):eo(D,te,ae)}this.compile=function(D,te,ae=null){ae===null&&(ae=D),f=Re.get(ae),f.init(te),T.push(f),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),D!==ae&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),f.setupLights();let le=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ve=ne.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let De=ve[Ae];mt(De,ae,ne),le.add(De)}else mt(ve,ae,ne),le.add(ve)}),f=T.pop(),le},this.compileAsync=function(D,te,ae=null){let le=this.compile(D,te,ae);return new Promise(ne=>{function ve(){if(le.forEach(function(Ae){pe.get(Ae).currentProgram.isReady()&&le.delete(Ae)}),le.size===0){ne(D);return}setTimeout(ve,10)}G.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let at=null;function On(D){at&&at(D)}function Cn(){bi.stop()}function Qc(){bi.start()}let bi=new xf;bi.setAnimationLoop(On),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(D){at=D,ye.setAnimationLoop(D),D===null?bi.stop():bi.start()},ye.addEventListener("sessionstart",Cn),ye.addEventListener("sessionend",Qc),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(te),te=ye.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,te,L),f=Re.get(D,T.length),f.init(te),T.push(f),j.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ee.setFromProjectionMatrix(j,_n,te.reversedDepth),K=this.localClippingEnabled,he=ge.init(this.clippingPlanes,K),p=ce.get(D,y.length),p.init(),y.push(p),ye.enabled===!0&&ye.isPresenting===!0){let ve=M.xr.getDepthSensingMesh();ve!==null&&yl(ve,te,-1/0,M.sortObjects)}yl(D,te,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(O,k),$=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,$&&Le.addToRenderList(p,D),this.info.render.frame++,he===!0&&ge.beginShadows();let ae=f.state.shadowsArray;Ie.render(ae,D,te),he===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=p.opaque,ne=p.transmissive;if(f.setupLights(),te.isArrayCamera){let ve=te.cameras;if(ne.length>0)for(let Ae=0,De=ve.length;Ae<De;Ae++){let Ce=ve[Ae];th(le,ne,D,Ce)}$&&Le.render(D);for(let Ae=0,De=ve.length;Ae<De;Ae++){let Ce=ve[Ae];eh(p,D,Ce,Ce.viewport)}}else ne.length>0&&th(le,ne,D,te),$&&Le.render(D),eh(p,D,te);L!==null&&C===0&&(Me.updateMultisampleRenderTarget(L),Me.updateRenderTargetMipmap(L)),D.isScene===!0&&D.onAfterRender(M,D,te),Te.resetDefaultState(),x=-1,b=null,T.pop(),T.length>0?(f=T[T.length-1],he===!0&&ge.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function yl(D,te,ae,le){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)ae=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ee.intersectsSprite(D)){le&&Y.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let Ae=ie.update(D),De=D.material;De.visible&&p.push(D,Ae,De,ae,Y.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ee.intersectsObject(D))){let Ae=ie.update(D),De=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Y.copy(D.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Y.copy(Ae.boundingSphere.center)),Y.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(De)){let Ce=Ae.groups;for(let Ve=0,He=Ce.length;Ve<He;Ve++){let Oe=Ce[Ve],Qe=De[Oe.materialIndex];Qe&&Qe.visible&&p.push(D,Ae,Qe,ae,Y.z,Oe)}}else De.visible&&p.push(D,Ae,De,ae,Y.z,null)}}let ve=D.children;for(let Ae=0,De=ve.length;Ae<De;Ae++)yl(ve[Ae],te,ae,le)}function eh(D,te,ae,le){let ne=D.opaque,ve=D.transmissive,Ae=D.transparent;f.setupLightsView(ae),he===!0&&ge.setGlobalState(M.clippingPlanes,ae),le&&re.viewport(R.copy(le)),ne.length>0&&Qr(ne,te,ae),ve.length>0&&Qr(ve,te,ae),Ae.length>0&&Qr(Ae,te,ae),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function th(D,te,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new Ln(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Fs:Tn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ve=f.state.transmissionRenderTarget[le.id],Ae=le.viewport||R;ve.setSize(Ae.z*M.transmissionResolutionScale,Ae.w*M.transmissionResolutionScale);let De=M.getRenderTarget(),Ce=M.getActiveCubeFace(),Ve=M.getActiveMipmapLevel();M.setRenderTarget(ve),M.getClearColor(X),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),$&&Le.render(ae);let He=M.toneMapping;M.toneMapping=Jn;let Oe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),he===!0&&ge.setGlobalState(M.clippingPlanes,le),Qr(D,ae,le),Me.updateMultisampleRenderTarget(ve),Me.updateRenderTargetMipmap(ve),G.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,Tt=te.length;ut<Tt;ut++){let gt=te[ut],pt=gt.object,ze=gt.geometry,yt=gt.material,st=gt.group;if(yt.side===Gt&&pt.layers.test(le.layers)){let Kt=yt.side;yt.side=Ht,yt.needsUpdate=!0,nh(pt,ae,le,ze,yt,st),yt.side=Kt,yt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Me.updateMultisampleRenderTarget(ve),Me.updateRenderTargetMipmap(ve))}M.setRenderTarget(De,Ce,Ve),M.setClearColor(X,V),Oe!==void 0&&(le.viewport=Oe),M.toneMapping=He}function Qr(D,te,ae){let le=te.isScene===!0?te.overrideMaterial:null;for(let ne=0,ve=D.length;ne<ve;ne++){let Ae=D[ne],De=Ae.object,Ce=Ae.geometry,Ve=Ae.group,He=Ae.material;He.allowOverride===!0&&le!==null&&(He=le),De.layers.test(ae.layers)&&nh(De,te,ae,Ce,He,Ve)}}function nh(D,te,ae,le,ne,ve){D.onBeforeRender(M,te,ae,le,ne,ve),D.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(M,te,ae,le,D,ve),ne.transparent===!0&&ne.side===Gt&&ne.forceSinglePass===!1?(ne.side=Ht,ne.needsUpdate=!0,M.renderBufferDirect(ae,te,le,ne,D,ve),ne.side=Wn,ne.needsUpdate=!0,M.renderBufferDirect(ae,te,le,ne,D,ve),ne.side=Gt):M.renderBufferDirect(ae,te,le,ne,D,ve),D.onAfterRender(M,te,ae,le,ne,ve)}function eo(D,te,ae){te.isScene!==!0&&(te=W);let le=pe.get(D),ne=f.state.lights,ve=f.state.shadowsArray,Ae=ne.state.version,De=fe.getParameters(D,ne.state,ve,te,ae),Ce=fe.getProgramCacheKey(De),Ve=le.programs;le.environment=D.isMeshStandardMaterial?te.environment:null,le.fog=te.fog,le.envMap=(D.isMeshStandardMaterial?Be:Ye).get(D.envMap||le.environment),le.envMapRotation=le.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,Ve===void 0&&(D.addEventListener("dispose",de),Ve=new Map,le.programs=Ve);let He=Ve.get(Ce);if(He!==void 0){if(le.currentProgram===He&&le.lightsStateVersion===Ae)return sh(D,De),He}else De.uniforms=fe.getUniforms(D),D.onBeforeCompile(De,M),He=fe.acquireProgram(De,Ce),Ve.set(Ce,He),le.uniforms=De.uniforms;let Oe=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),sh(D,De),le.needsLights=sd(D),le.lightsStateVersion=Ae,le.needsLights&&(Oe.ambientLightColor.value=ne.state.ambient,Oe.lightProbe.value=ne.state.probe,Oe.directionalLights.value=ne.state.directional,Oe.directionalLightShadows.value=ne.state.directionalShadow,Oe.spotLights.value=ne.state.spot,Oe.spotLightShadows.value=ne.state.spotShadow,Oe.rectAreaLights.value=ne.state.rectArea,Oe.ltc_1.value=ne.state.rectAreaLTC1,Oe.ltc_2.value=ne.state.rectAreaLTC2,Oe.pointLights.value=ne.state.point,Oe.pointLightShadows.value=ne.state.pointShadow,Oe.hemisphereLights.value=ne.state.hemi,Oe.directionalShadowMap.value=ne.state.directionalShadowMap,Oe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Oe.spotShadowMap.value=ne.state.spotShadowMap,Oe.spotLightMatrix.value=ne.state.spotLightMatrix,Oe.spotLightMap.value=ne.state.spotLightMap,Oe.pointShadowMap.value=ne.state.pointShadowMap,Oe.pointShadowMatrix.value=ne.state.pointShadowMatrix),le.currentProgram=He,le.uniformsList=null,He}function ih(D){if(D.uniformsList===null){let te=D.currentProgram.getUniforms();D.uniformsList=Vs.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function sh(D,te){let ae=pe.get(D);ae.outputColorSpace=te.outputColorSpace,ae.batching=te.batching,ae.batchingColor=te.batchingColor,ae.instancing=te.instancing,ae.instancingColor=te.instancingColor,ae.instancingMorph=te.instancingMorph,ae.skinning=te.skinning,ae.morphTargets=te.morphTargets,ae.morphNormals=te.morphNormals,ae.morphColors=te.morphColors,ae.morphTargetsCount=te.morphTargetsCount,ae.numClippingPlanes=te.numClippingPlanes,ae.numIntersection=te.numClipIntersection,ae.vertexAlphas=te.vertexAlphas,ae.vertexTangents=te.vertexTangents,ae.toneMapping=te.toneMapping}function nd(D,te,ae,le,ne){te.isScene!==!0&&(te=W),Me.resetTextureUnits();let ve=te.fog,Ae=le.isMeshStandardMaterial?te.environment:null,De=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Pi,Ce=(le.isMeshStandardMaterial?Be:Ye).get(le.envMap||Ae),Ve=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,He=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Oe=!!ae.morphAttributes.position,Qe=!!ae.morphAttributes.normal,ut=!!ae.morphAttributes.color,Tt=Jn;le.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Tt=M.toneMapping);let gt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,pt=gt!==void 0?gt.length:0,ze=pe.get(le),yt=f.state.lights;if(he===!0&&(K===!0||D!==b)){let kt=D===b&&le.id===x;ge.setState(le,D,kt)}let st=!1;le.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==yt.state.version||ze.outputColorSpace!==De||ne.isBatchedMesh&&ze.batching===!1||!ne.isBatchedMesh&&ze.batching===!0||ne.isBatchedMesh&&ze.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&ze.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&ze.instancing===!1||!ne.isInstancedMesh&&ze.instancing===!0||ne.isSkinnedMesh&&ze.skinning===!1||!ne.isSkinnedMesh&&ze.skinning===!0||ne.isInstancedMesh&&ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ze.instancingMorph===!1&&ne.morphTexture!==null||ze.envMap!==Ce||le.fog===!0&&ze.fog!==ve||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==He||ze.morphTargets!==Oe||ze.morphNormals!==Qe||ze.morphColors!==ut||ze.toneMapping!==Tt||ze.morphTargetsCount!==pt)&&(st=!0):(st=!0,ze.__version=le.version);let Kt=ze.currentProgram;st===!0&&(Kt=eo(le,te,ne));let ns=!1,jt=!1,Ys=!1,Mt=Kt.getUniforms(),rn=ze.uniforms;if(re.useProgram(Kt.program)&&(ns=!0,jt=!0,Ys=!0),le.id!==x&&(x=le.id,jt=!0),ns||b!==D){re.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Mt.setValue(E,"projectionMatrix",D.projectionMatrix),Mt.setValue(E,"viewMatrix",D.matrixWorldInverse);let Wt=Mt.map.cameraPosition;Wt!==void 0&&Wt.setValue(E,se.setFromMatrixPosition(D.matrixWorld)),ue.logarithmicDepthBuffer&&Mt.setValue(E,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Mt.setValue(E,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,jt=!0,Ys=!0)}if(ne.isSkinnedMesh){Mt.setOptional(E,ne,"bindMatrix"),Mt.setOptional(E,ne,"bindMatrixInverse");let kt=ne.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(E,"boneTexture",kt.boneTexture,Me))}ne.isBatchedMesh&&(Mt.setOptional(E,ne,"batchingTexture"),Mt.setValue(E,"batchingTexture",ne._matricesTexture,Me),Mt.setOptional(E,ne,"batchingIdTexture"),Mt.setValue(E,"batchingIdTexture",ne._indirectTexture,Me),Mt.setOptional(E,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Mt.setValue(E,"batchingColorTexture",ne._colorsTexture,Me));let on=ae.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&xe.update(ne,ae,Kt),(jt||ze.receiveShadow!==ne.receiveShadow)&&(ze.receiveShadow=ne.receiveShadow,Mt.setValue(E,"receiveShadow",ne.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(rn.envMap.value=Ce,rn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&te.environment!==null&&(rn.envMapIntensity.value=te.environmentIntensity),jt&&(Mt.setValue(E,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&id(rn,Ys),ve&&le.fog===!0&&me.refreshFogUniforms(rn,ve),me.refreshMaterialUniforms(rn,le,S,B,f.state.transmissionRenderTarget[D.id]),Vs.upload(E,ih(ze),rn,Me)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Vs.upload(E,ih(ze),rn,Me),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Mt.setValue(E,"center",ne.center),Mt.setValue(E,"modelViewMatrix",ne.modelViewMatrix),Mt.setValue(E,"normalMatrix",ne.normalMatrix),Mt.setValue(E,"modelMatrix",ne.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let kt=le.uniformsGroups;for(let Wt=0,Ml=kt.length;Wt<Ml;Wt++){let Ti=kt[Wt];qe.update(Ti,Kt),qe.bind(Ti,Kt)}}return Kt}function id(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function sd(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(D,te,ae){let le=pe.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),pe.get(D.texture).__webglTexture=te,pe.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ae,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,te){let ae=pe.get(D);ae.__webglFramebuffer=te,ae.__useDefaultFramebuffer=te===void 0};let rd=E.createFramebuffer();this.setRenderTarget=function(D,te=0,ae=0){L=D,w=te,C=ae;let le=!0,ne=null,ve=!1,Ae=!1;if(D){let Ce=pe.get(D);if(Ce.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(E.FRAMEBUFFER,null),le=!1;else if(Ce.__webglFramebuffer===void 0)Me.setupRenderTarget(D);else if(Ce.__hasExternalTextures)Me.rebindTextures(D,pe.get(D.texture).__webglTexture,pe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Oe=D.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&pe.has(Oe)&&(D.width!==Oe.image.width||D.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(D)}}let Ve=D.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let He=pe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(He[te])?ne=He[te][ae]:ne=He[te],ve=!0):D.samples>0&&Me.useMultisampledRTT(D)===!1?ne=pe.get(D).__webglMultisampledFramebuffer:Array.isArray(He)?ne=He[ae]:ne=He,R.copy(D.viewport),N.copy(D.scissor),Z=D.scissorTest}else R.copy(P).multiplyScalar(S).floor(),N.copy(J).multiplyScalar(S).floor(),Z=q;if(ae!==0&&(ne=rd),re.bindFramebuffer(E.FRAMEBUFFER,ne)&&le&&re.drawBuffers(D,ne),re.viewport(R),re.scissor(N),re.setScissorTest(Z),ve){let Ce=pe.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce.__webglTexture,ae)}else if(Ae){let Ce=te;for(let Ve=0;Ve<D.textures.length;Ve++){let He=pe.get(D.textures[Ve]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ve,He.__webglTexture,ae,Ce)}}else if(D!==null&&ae!==0){let Ce=pe.get(D.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,ae)}x=-1},this.readRenderTargetPixels=function(D,te,ae,le,ne,ve,Ae,De=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){re.bindFramebuffer(E.FRAMEBUFFER,Ce);try{let Ve=D.textures[De],He=Ve.format,Oe=Ve.type;if(!ue.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-le&&ae>=0&&ae<=D.height-ne&&(D.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(te,ae,le,ne,Ue.convert(He),Ue.convert(Oe),ve))}finally{let Ve=L!==null?pe.get(L).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(D,te,ae,le,ne,ve,Ae,De=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(te>=0&&te<=D.width-le&&ae>=0&&ae<=D.height-ne){re.bindFramebuffer(E.FRAMEBUFFER,Ce);let Ve=D.textures[De],He=Ve.format,Oe=Ve.type;if(!ue.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.bufferData(E.PIXEL_PACK_BUFFER,ve.byteLength,E.STREAM_READ),D.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+De),E.readPixels(te,ae,le,ne,Ue.convert(He),Ue.convert(Oe),0);let ut=L!==null?pe.get(L).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,ut);let Tt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Hu(E,Tt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ve),E.deleteBuffer(Qe),E.deleteSync(Tt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,te=null,ae=0){let le=Math.pow(2,-ae),ne=Math.floor(D.image.width*le),ve=Math.floor(D.image.height*le),Ae=te!==null?te.x:0,De=te!==null?te.y:0;Me.setTexture2D(D,0),E.copyTexSubImage2D(E.TEXTURE_2D,ae,0,0,Ae,De,ne,ve),re.unbindTexture()};let od=E.createFramebuffer(),ad=E.createFramebuffer();this.copyTextureToTexture=function(D,te,ae=null,le=null,ne=0,ve=null){ve===null&&(ne!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=ne,ne=0):ve=0);let Ae,De,Ce,Ve,He,Oe,Qe,ut,Tt,gt=D.isCompressedTexture?D.mipmaps[ve]:D.image;if(ae!==null)Ae=ae.max.x-ae.min.x,De=ae.max.y-ae.min.y,Ce=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,He=ae.min.y,Oe=ae.isBox3?ae.min.z:0;else{let on=Math.pow(2,-ne);Ae=Math.floor(gt.width*on),De=Math.floor(gt.height*on),D.isDataArrayTexture?Ce=gt.depth:D.isData3DTexture?Ce=Math.floor(gt.depth*on):Ce=1,Ve=0,He=0,Oe=0}le!==null?(Qe=le.x,ut=le.y,Tt=le.z):(Qe=0,ut=0,Tt=0);let pt=Ue.convert(te.format),ze=Ue.convert(te.type),yt;te.isData3DTexture?(Me.setTexture3D(te,0),yt=E.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Me.setTexture2DArray(te,0),yt=E.TEXTURE_2D_ARRAY):(Me.setTexture2D(te,0),yt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,te.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,te.unpackAlignment);let st=E.getParameter(E.UNPACK_ROW_LENGTH),Kt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ns=E.getParameter(E.UNPACK_SKIP_PIXELS),jt=E.getParameter(E.UNPACK_SKIP_ROWS),Ys=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,gt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,gt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ve),E.pixelStorei(E.UNPACK_SKIP_ROWS,He),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Oe);let Mt=D.isDataArrayTexture||D.isData3DTexture,rn=te.isDataArrayTexture||te.isData3DTexture;if(D.isDepthTexture){let on=pe.get(D),kt=pe.get(te),Wt=pe.get(on.__renderTarget),Ml=pe.get(kt.__renderTarget);re.bindFramebuffer(E.READ_FRAMEBUFFER,Wt.__webglFramebuffer),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Ti=0;Ti<Ce;Ti++)Mt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(D).__webglTexture,ne,Oe+Ti),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,pe.get(te).__webglTexture,ve,Tt+Ti)),E.blitFramebuffer(Ve,He,Ae,De,Qe,ut,Ae,De,E.DEPTH_BUFFER_BIT,E.NEAREST);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ne!==0||D.isRenderTargetTexture||pe.has(D)){let on=pe.get(D),kt=pe.get(te);re.bindFramebuffer(E.READ_FRAMEBUFFER,od),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,ad);for(let Wt=0;Wt<Ce;Wt++)Mt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,on.__webglTexture,ne,Oe+Wt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,on.__webglTexture,ne),rn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,kt.__webglTexture,ve,Tt+Wt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,kt.__webglTexture,ve),ne!==0?E.blitFramebuffer(Ve,He,Ae,De,Qe,ut,Ae,De,E.COLOR_BUFFER_BIT,E.NEAREST):rn?E.copyTexSubImage3D(yt,ve,Qe,ut,Tt+Wt,Ve,He,Ae,De):E.copyTexSubImage2D(yt,ve,Qe,ut,Ve,He,Ae,De);re.bindFramebuffer(E.READ_FRAMEBUFFER,null),re.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else rn?D.isDataTexture||D.isData3DTexture?E.texSubImage3D(yt,ve,Qe,ut,Tt,Ae,De,Ce,pt,ze,gt.data):te.isCompressedArrayTexture?E.compressedTexSubImage3D(yt,ve,Qe,ut,Tt,Ae,De,Ce,pt,gt.data):E.texSubImage3D(yt,ve,Qe,ut,Tt,Ae,De,Ce,pt,ze,gt):D.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ve,Qe,ut,Ae,De,pt,ze,gt.data):D.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ve,Qe,ut,gt.width,gt.height,pt,gt.data):E.texSubImage2D(E.TEXTURE_2D,ve,Qe,ut,Ae,De,pt,ze,gt);E.pixelStorei(E.UNPACK_ROW_LENGTH,st),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Kt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ns),E.pixelStorei(E.UNPACK_SKIP_ROWS,jt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ys),ve===0&&te.generateMipmaps&&E.generateMipmap(yt),re.unbindTexture()},this.initRenderTarget=function(D){pe.get(D).__webglFramebuffer===void 0&&Me.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Me.setTextureCube(D,0):D.isData3DTexture?Me.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Me.setTexture2DArray(D,0):Me.setTexture2D(D,0),re.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,re.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var zr=new H;function un(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;zr.copy(e),zr[n]=0,zr.normalize();let c=.5*o/(o+a),u=1-zr.angleTo(s)/l;return Math.sign(zr[t])===1?u*c:a/(o+a)+c+c*(1-u)}var al=class s extends Zt{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,g=h.length/6,v=new H,p=.5/o;for(let f=0,y=0;f<h.length;f+=3,y+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),m[y+0]=un(v,c,"z","y",r,n),m[y+1]=1-un(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),m[y+0]=1-un(v,c,"z","y",r,n),m[y+1]=1-un(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),m[y+0]=1-un(v,c,"x","z",r,e),m[y+1]=un(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),m[y+0]=1-un(v,c,"x","z",r,e),m[y+1]=1-un(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),m[y+0]=1-un(v,c,"x","y",r,e),m[y+1]=1-un(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),m[y+0]=un(v,c,"x","y",r,e),m[y+1]=1-un(v,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Kn=Math.PI,bf={},zg=null,Tf=[[null,"\u0410\u043B\u044C\u0444\u0430",2916,"alfa",[207,344,87,135,138,136,111,178]],[null,"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",4271,"justin",[344,229,119,61,156,59,138,88]],[null,"\u0421\u0430\u043D\u043D\u0438",4300,"sanni",[275,344,110,134,158,121,138,171]]];function Vg(s,e,t,n,i,r=[],o=1,a=.317){return{size:s,type:e,ear:t,hair:n,colors:i.split(" ").map(l=>parseInt(l,16)),marks:r,width:o,nose:a}}var Hc={\u0424\u0440\u0435\u0437\u0438\u044F:Vg(.76,"sable","fold",.024,"4c392d 987452 d5a872 492b21")};function Wc(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var ll;function wf(){if(typeof document>"u")return null;if(ll)return ll;let s=Wc(4729);return ll=Hg(512,256,(e,t,n)=>{e.fillStyle="#bababa",e.fillRect(0,0,t,n),e.lineCap="round";for(let i=0;i<32e3;i++){let r=s()*t,o=s()*(n+36)-36,a=i>=3500,l=a?5+s()*15:13+s()*22,c=l*(.15*Math.sin(r*Kn/64+o*.019)+.13*(s()-.5));e.strokeStyle=s()<.46?"#463f393e":"#ffffff53",e.lineWidth=a?.42+s()*.72:1.9+s()*2.9,e.beginPath(),e.moveTo(r,o),e.quadraticCurveTo(r+c*.22,o+l*.58,r+c,o+l),e.stroke()}}),ll}function Hg(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new Fi(n);return i.colorSpace=Ut,i.wrapS=i.wrapT=bs,i.anisotropy=4,i}function Gg(s,e=!1){let t=[],n=[],i=[],r=[],o=[],a=[],l=[],c=[],u=[],h=[],d=[],m=[],g=s?ix(s,c):null,v=new Di;c.push(v);function p(w,C,L,x){let b=new Di;return b.position.set(C,L,x).sub(w.pivot||new H),b.pivot=new H(C,L,x),w.add(b),b.slot=c.length,c.push(b),b}function f(w,C,L,x,b,R,N,Z,X){let V=n.length/3;n.push(w,C,L),i.push(x.r,x.g,x.b),r.push(b,R);let[U,B,S]=N.isBone?[N,N,0]:N;return a.push(U.slot||0,B.slot||0,0,0),l.push(1-S,S,0,0),d.push(Z>0?1:Z,0,0),h.push(...X||[0,0,0]),V}function y(w,C,L,x,b=18,R=2,N=0,Z){let X=n.length/3,V=(C.length-1)*R;if(e&&b>=8){let U=N>0?b+1:b,B=b>=32?4:b>=12?2:1,S=R>1?R:2;for(let O=0;O<V;O+=S){let k=X+O*U,P=X+Math.min(O+S,V)*U;for(let J=0;J<b;J+=B){let q=J+B<b?J+B:N>0?b:0;t.push(k+J,k+q,P+q,k+J,P+q,P+J)}}}for(let U=0;U<=V;U++){let B=Math.min(C.length-2,Math.floor(U/R)),S=U/R-B,O=C[Math.max(0,B-1)],k=C[B],P=C[B+1],J=C[Math.min(B+2,C.length-1)],[q,ee,he,K,j]=k.map((Y,W)=>.5*(2*Y+S*(P[W]-O[W]+S*(2*O[W]-5*Y+4*P[W]-J[W]+S*(3*Y-3*P[W]+J[W]-O[W]))))),se=N>0?b+1:b;for(let Y=0;Y<se;Y++){let W=2*Math.PI*Y/b,$=Math.sin(W),z=Math.cos(W),E=w==="z"?[ee+Math.max(K,2e-4)*z,he+Math.max(j,2e-4)*$,q]:[ee+Math.max(K,2e-4)*z,q,he-Math.max(j,2e-4)*$],oe=Z?.(E,z,$,U/V),G=typeof L=="function"?L(...E,z,$,U/V):L,ue=typeof x=="function"?x(...E,z,$,U/V):x,re=g?g(E,G,ue,N,oe):G,we=f(...E,re,Y/b,U/V,ue,N,oe);if(Y===b){m.push([we-b,we]);continue}if(N>0&&u.push([we,N,w,P[0]<k[0]]),U){let pe=X+(U-1)*se+Y,Me=X+(U-1)*se+(Y+1)%se;o.push(pe,Me,Me+se,pe,Me+se,pe+se)}}}}function T(w,C,L,x,b,R,N,Z,X=12){let V=[];for(let U=0;U<=6;U++){let B=Math.PI*U/6;V.push([x-Math.cos(B)*N,C,L,Math.sin(B)*b,Math.sin(B)*R])}y("z",V,Z,w,X,1)}function M(w,C,L,x){for(let b=0;b<C;b++)for(let R=0;R<=w;R++){let{p:N,color:Z,bind:X}=x(2*R/w-1,b),V=g?g(N,Z,X,-1):Z,U=f(...N,V,.21*R/w,.11*b/(C-1),X,b<2?-1:1);if(b&&R){let B=U-w-2,S=B+1,O=U-1;if(e&&b%2===0&&R%2===0){let k=U-2*(w+1)-2;L?t.push(k,k+2,U,k,U,U-2):t.push(k,U,k+2,k,U-2,U)}L?o.push(B,S,U,B,U,O):o.push(B,U,S,B,O,U)}}}function A(w,C){let L=new ft,x=(U,B,S)=>L.setAttribute(U,new $e(B,S));x("position",n,3),L.setIndex(o),L.computeVertexNormals(),L.userData.smoothCount=o.length;let b=Array.from(L.attributes.normal.array),R=Wc(C),N=new H,Z=new H,X=new H;for(let[U,B]of m)N.fromArray(b,U*3).add(Z.fromArray(b,B*3)).normalize(),N.toArray(b,U*3),N.toArray(b,B*3);for(let[U,B,S,O]of u){if(R()>.64)continue;let k=U*3,P=U*4,J=n[k],q=n[k+1],ee=n[k+2],he=S==="z"&&ee>.5&&q>.765;if(he&&Math.abs(Math.abs(J)-.073)<.036&&Math.abs(q-.955)<.023)continue;N.fromArray(b,k),O&&N.negate(),Z.set((R()-.5)*.24+(he?J*4:0),he&&q>.99?.42:S==="y"?-.95:-.56,S==="y"?-.18:-.86),Z.addScaledVector(N,-N.dot(Z)).normalize(),X.crossVectors(N,Z).normalize();let K=B*(.4+R()*.66),j=K*(.1+R()*.09),se=n.length/3;Z.multiplyScalar(K*.88).addScaledVector(N,K*(.21+R()*.22));for(let Y=-1;Y<=1;Y++){let W=Y===0,$=W?Z:X,z=W?1:Y*j;n.push(J+z*$.x,q+z*$.y,ee+z*$.z),b.push(N.x,N.y,N.z),d.push(1,Y,W?1:0);let E=W?1.26:.85;i.push(i[k]*E,i[k+1]*E,i[k+2]*E),r.push(r[U*2]+Y*.014,r[U*2+1]-(W?.064:0)),h.push(...h.slice(k,k+3)),a.push(...a.slice(P,P+4)),l.push(...l.slice(P,P+4))}o.push(se,se+1,se+2)}x("coatSurface",d,3),x("position",n,3),x("normal",b,3),x("color",i,3),x("uv",r,2),x("portrait",h,3),L.setIndex(o),L.setAttribute("skinIndex",new Li(a,4)),x("skinWeight",l,4),e&&(L.userData.far=t);let V=new xr(L,w);return V.add(v),V.bind(new vr(c)),V.boundingSphere=new qt(new H(0,.69,0),1.52),V.receiveShadow=!0,V}return{root:v,joint:p,loft:y,ell:T,lidStrip:M,finish:A}}var cl={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};for(let[,s,,e]of Tf)!cl[e]&&Hc[s]&&(cl[e]=cl[Hc[s].type]);function Wg(s,e){let t=s.portrait,n=t?.[3]||s.type||(s===zg?"pepper":s.ground?"snow":s.i<0?"honey":s.i===3?"ice":["brindle","soot","fawn","sable","pepper"][e%5]),[i,r,o,a,l,c,u,h,d]=cl[n],{colors:m=[i,r,o,a],hair:g=l,ear:v=c,nose:p=u,width:f=h,marks:y=[]}=s.look||{},[T,M,A,w]=m,C=k=>new _(k),L=(k,P,J)=>k.clone().lerp(P,Math.min(1,Math.max(0,J))),x=(k,P,J)=>je.smoothstep(k,P,J),b=C(T),R=C(M),N=C(A),Z=C(w),X=C(2629918),V=y.includes("tanPoints")?C(15655114):null,U=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function B(k,P,J,q,ee){let he=.014*Math.sin(47*k+13*P)*Math.sin(68*J)+.007*Math.cos(52*P+58*k),K=n==="justin"||n==="sable"||n==="alma"||n==="pepper",j=L(R,b,x(P+he,(K?.49:.65)+.16*J,(K?.64:.84)+.13*J));if(n==="justin"&&J>.1&&(j=L(j,b,x(P,.32,.54))),n==="klepa")return L(b,R,Math.max(1-x(P,.32,.49),x(J,.38,.46)*(1-x(P,.6,.77))));if(n==="alfa"||n==="kira"){let se=n==="alfa"?.072:.049;return L(j,N,(1-x(Math.abs(k)+he,se*.35,se))*x(J,.348,.451)*(1-x(P,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&(j=L(R,b,x(P+he,.57,.765)*(1-x(J,.19,.4)))),n==="sanni"&&(j=L(N,b,x(P+he,.43,.69)*(1-x(J,.24,.43)))),n==="brindle"&&(j=L(j,b,.24+.19*Math.sin(75*J+24*P+5*Math.sin(11*P)))),n==="alma"&&(j=L(j,b,(1-x(J,.27,.39))*x(P+he*.9,.422,.542))),n==="mars"){let se=.09+.04*Math.cos(36*P)+.018*Math.cos(64*k)-Math.abs(k-.014);return L(j,N,x(se+he,-.007,.019)*x(J,.34,.45)*(1-x(P,.81,.88)))}if(n==="pirate"){let se=1-x(Math.abs(k-.015)+he,.022,.103);return L(j,N,se*x(J,.38,.48)*(1-x(P,.72,.84)))}if(n==="justin")return L(j,N,(1-x(P+he,.346,.438))*.91);if(y.includes("bib")&&(j=L(j,N,x(J,.28,.434)*(1-x(Math.abs(k),.054,.155)))),y.includes("star")){let se=1-x(Math.abs(k+.009+he*.46),.007,.029+.024*(1-x(P,.56,.63)));j=L(j,C(16249319),se*x(J,.365,.436)*x(P,.46,.535)*(1-x(P,.665,.72)))}return y.includes("tan")&&(j=L(j,N,1-x(P+he,.24,.44))),U||(j=L(j,N,Math.max(1-x(P+he,.34,.49),x(J+he,.32,.46)*(1-x(Math.abs(k),.025,.165))))),j}function S(k,P,J){let q=Math.abs(k),ee=L(R,b,x(P+.032*Math.sin(k*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(ee=L(ee,N,Math.max((1-x(P,-.075,.012))*x(q,.025,.085),1-x(q,.012,.052))),ee=L(ee,b,x(P,.025,.125)*x(q,.015,.11))),n==="kira"&&(ee=L(ee,N,(1-x(q,.004,.042))*(1-x(P,-.04,.024)))),n==="klepa"&&(ee=L(b,R,Math.max(1-x(P,-.065,.001),1-x(Math.hypot(q-.052,P-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(ee=L(R,b,x(q,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(ee=L(ee,N,.82*(1-x(Math.hypot(q-.071,P-.042),.028,.07))),ee=L(ee,Z,x(q,.111,.149)*.82)),n==="sanni"&&(ee=L(ee,N,Math.max(1-x(q,.018,.052),1-x(P,-.02,.04)))),n==="alma"&&(ee=L(ee,R,x(P,.04,.109)*.68)),n==="snow"&&(ee=L(ee,Z,x(q,.065,.132)*x(P,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(ee=L(ee,X,x(J,.09,.235))),!U&&n!=="pirate"&&(ee=L(ee,N,(1-x(P,-.102,-.043))*.8)),y.includes("mask")&&(ee=L(ee,X,x(J,.09,.19))),y.includes("cap")&&(ee=L(ee,Z,x(P,-.045,.085))),y.includes("brows")&&(ee=L(ee,N,1-x(Math.hypot(q-.074,P-.069),.013,.033))),V){let K=1-x(Math.hypot((q-.041)/.023,(P-.062)/.022),.39,1),j=x(q,.03,.063)*(1-x(P,-.064,-.012))*x(J,-.016,.075);ee=L(ee,N,Math.max(K*x(J,.066,.115),j)),ee=L(ee,V,j*(1-x(J,.19,.305))),ee=L(ee,b,(1-x(q,.027,.059))*x(J,.09,.19)*x(P,-.101,-.048)),ee=L(ee,V,(1-x(P,-.115,-.072))*x(J,.06,.169))}y.includes("blaze")&&(ee=L(ee,N,1-x(q,.013,.043))),y.includes("grey")&&(ee=L(ee,C(12236208),x(J,.09,.21)*.93)),y.includes("tan")&&(ee=L(ee,N,(1-x(P,-.08,-.013))*.76));let he=Math.hypot((q-.073)/.055,(P-.027)/.038);return ee=L(ee,X,.68*(1-x(he,.42,1.26))*x(J,.035,.115)),ee}function O(k,P,J){if(!t)return;let[q,ee,he,K,j,se,Y,W]=t[4],$=k/.146,z=(.026-P)/.083,E=x(J,.137,p),oe=Y-(he+j)*.5,G=W-(se+K)*.5,ue=(he+j)*.5+$*(j-he)+oe*E,re=(K+se)*.5+$*(se-K)+Math.max(0,z)*G*.46+Math.min(0,z)*(j-he)*(n==="charlie"?.68:.49)+G*.54*E,we=Math.hypot((Math.abs(k)-.073)/.033,(P-.027)/.019),pe=(n==="mars"?1-.8*x(J,.19,.28):1)*x(we,.91,1.69)*(1-x(Math.abs(k),.101,.15))*x(P,-.097,-.04)*(1-x(P,.084,.144))*x(J,.035,.115);return[ue/q,1-re/ee,pe]}return{type:n,marks:y,portrait:t,dark:b,tan:R,pale:N,tip:Z,hair:g,ear:v,nose:p,width:f,build:d,coat:B,face:S,projection:O,black:U}}function Gc(s){let e=s.portrait,t=new Ls({vertexColors:!0,side:Gt,map:wf(),specular:3420728,shininess:28}),n=e&&new Pt(bf["dog"+e[2]]);return n&&(n.colorSpace=Ut,n.needsUpdate=!0),t.onBeforeCompile=i=>{n&&(i.uniforms.picture={value:n});let r=`varying vec3 dogUV; varying vec3 coatData;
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
   `)},t.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",t}function Xg(s,e,t){let{joint:n,loft:i,ell:r}=s,{width:o,nose:a,type:l,hair:c,ear:u,face:h,projection:d,tip:m,pale:g,black:v}=e,p=S=>new _(S),f=p(1512726),y=p(592138),T=p(16447469),M=.928,A=.441,w=l==="charlie"||l==="milly"||e.marks.includes("beard"),L=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([S,O,k,P])=>[A+S,0,M+O,k*o,P]);i("z",L,(S,O,k)=>h(S/o,O-M,k-A),t,e.marks.includes("tanPoints")?40:36,3,w?.034:c*.48,S=>{let O=S[0]/o,k=S[1]-M,P=S[2]-A,J=Math.exp(-((P-.137)**2)/.0011-(k-.028)**2/.0011);return w&&(S[1]+=.019*Math.exp(-((Math.abs(O)-.071)**2)/.0016-(k-.062)**2/7e-4)),S[2]-=J*.011*Math.exp(-((Math.abs(O)-.073)**2)/65e-5),d(O,k,P)});let x=n(t,0,M-.085,A+.096),b=e.marks.includes("tanPoints")?p(14273465):v?e.tan:l==="pirate"?p(10194049):g,R=(S,O,k,P)=>[A+S,0,M+k,O*o,P],N=[R(.056,.026,-.086,.026),R(.114,.09,-.093,.052),R(.168,.077,-.114,.039),R(a*.81,.062,-.122,.027),R(a*.937,.049,-.12,.025),R(a*.97,.006,-.119,.005)];i("z",N,(S,O,k)=>O>M-.122?f:b,x,18,2,w?.04:.009),i("z",[R(.117,.017,-.082,.011),R(.165,.079,-.09,.023),R(a*.86,.067,-.104,.022),R(a,.026,-.093,.016)],p(e.motion?2168858:3481121),t,16,2),e.motion&&i("z",[R(.117,.052,-.079,.024),R(.166,.062,-.09,.021),R(a*.65,.05,-.099,.02),R(a*.794,.023,-.102,.015),R(a*.84,.002,-.103,.01)],(S,O,k,P,J)=>p(2693404).multiplyScalar(.69+.19*J+.12*Math.abs(P)),(S,O,k,P,J)=>[t,x,.5-.5*J],12,1);let Z=n(x,0,M-.093,A+.146),X=e.motion?Af(n,Z,a):Z,V=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:w?.028:.024;i("z",[R(.125,.021,-.085,.009),R(.189,.051,-.088,.015),R(a*.88,.049,-.092,.014),R(a+.006,.046,-.104,.012),R(a+V+.005,.042,-.118-V*.24,.013),R(a+V+.009,.029,-.134-V*.35,.009),R(a+V+.01,.001,-.142-V*.37,.001)],(S,O,k,P,J,q)=>{let ee=e.motion?.21+.89*je.smoothstep(q,.29,.82):.54+.52*q;return p(13138051).multiplyScalar(ee*(1-.24*Math.exp(-P*P*65)+.13*J))},X,20,3,-1,(S,O,k,P)=>{e.motion||(S[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*P*P),S[1]+=.008*O*O*P+.006*O*P,S[2]-=.003*Math.exp(-O*O*38)}),i("z",[R(a-.044,.014,-.014,.01),R(a-.027,.041,-.022,.027),R(a-.004,.046,-.023,.031),R(a+.017,.041,-.024,.028),R(a+.024,.022,-.021,.021),R(a+.026,.001,-.026,.002)],(S,O,k)=>{if(l==="simon"){let P=1-je.smoothstep(Math.abs(S+.004)+.15*Math.abs(O-M),.016,.046);return p(5652029).lerp(p(13864841),P)}if(l==="belyash"){let P=Math.max(0,1-Math.abs(S)*21+.15*Math.sin(245*S+180*O));return p(4733497).lerp(p(13340034),P*(O>M-.032?.9:.35))}return e.look?p(e.look.nose).multiplyScalar(O>M-.012?1.54:.83):O>M-.012?p(4407105):p(2367779)},t,22,2,-1,(S,O,k)=>{S[0]*=1+.22*k,S[2]-=.003*Math.exp(-O*O*70)*Math.max(0,-k)});let U=[],B=[];for(let S of[-1,1]){r(t,S*.024,M-.022,A+a+.022,.011,.007,.0045,y),r(t,S*.024,M-.014,A+a+.022,.01,.0015,.002,p(5722712));let O=S*.073*o,k=n(t,O,M+.027,A+.129),P=l==="ice"||l==="sanni",J=l==="pirate"&&S===-1;if(U.push({eye:k,pirate:J}),e.look&&Sf[l])Ef(s,e,U.at(-1),S,O,M,A);else if(J)i("z",[[A+.123,O,M+.027,.033,.004],[A+.14,O,M+.026,.028,.003],[A+.148,O,M+.027,.014,.002]],f,t,14,1,0,(z,E)=>{z[1]+=.008*E*E,z[2]-=.011*E*S});else{let z=n(k,O,M+.027,A+.147);U.at(-1).pupilBone=z;let E=e.look?p(e.look.iris):p(P?10077142:l==="mars"||l==="justin"?10050341:w?5781811:7685418),oe=e.look?.0082:P?.0068:.0091,G=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,oe+8e-4,oe+8e-4],[.1515,oe,oe],[.153,2e-4,2e-4]];i("z",G.map(([ue,re,we])=>[A+ue,O,M+.027,re,we]),(ue,re,we,pe,Me,Ye)=>{let Be=Math.round(Ye*(G.length-1));return Be===0?h(ue/o,re-M,we-A):Be===1?f.clone().lerp(h(ue/o,re-M,we-A),.23):Be===2?Me<0?p(4536113):y:Be<6?p(2169114):Be<8?E.clone().multiplyScalar((.81-.43*Me+.17*Math.sin(pe*32+Me*19))*(Be===6?1:.64)):y.clone().lerp(p(3225152),Math.max(0,Me)*.52)},(ue,re,we,pe,Me,Ye)=>[k,z,je.smoothstep(Ye,.38,.77)],26,1,-1,(ue,re,we,pe)=>{let Me=Math.max(0,1-pe*2);ue[1]+=(ue[0]-O)*S*(e.look?.19:.13)-.005*we*Math.abs(re)*Me,e.look&&(ue[2]+=.0048,ue[1]+=.0013*we),ue[2]-=(ue[0]-O)*S*.44}),r(z,O-.004,M+.032,A+.153+S*.0018,.0032,.0026,.0014,T,8),r(z,O+.006,M+.025,A+.152-S*.0026,.0014,.001,9e-4,p(11844801),6)}for(let[z,E]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])r(t,S*z*.084*o,M-.064+(E-.24)*.29,A+E*(a/.317),.0025,.0029,.003,p(3615781),6);if(e.look){let z=p(12167312);i("y",[[M-.119,S*.051,A+a-.063,5e-4,.001],[M-.11,S*.054,A+a-.064,.004,.004],[M-.093,S*.054,A+a-.069,.006,.007]],z,t,8,2);for(let E=0;E<5;E++){let oe=M-.061-.003*E,G=A+a-.06+.004*E;i("z",[[G-.077,S*(.133-.004*E)*o,oe+.023-.01*E,1e-4,1e-4],[G-.025,S*.097*o,oe+.007-.004*E,37e-5,37e-5],[G,S*.058*o,oe,55e-5,55e-5]],p(E%2?5654847:14274243),t,5,2)}}let q=n(t,S*.107*o,M+.085,A-.052),ee=u==="prick"||(e.marks.includes("odd")||!e.look&&l==="justin")&&(l==="bublik"?S<0:S>0),he=u==="drop",K=u==="rose",j=e.motion?l==="skay"?n(q,S*.178*o,M+.186,A-.058):Cf(n,q,S,ee):null;B.push({node:q,s:S,foldBone:j,pointed:ee}),l==="skay"&&j&&S>0&&r(j,.169*o,M+.177,A-.008,.024,.007,.015,p(14987835),8);let se=j?(z,E,oe,G,ue,re)=>[q,j,je.smoothstep(re,.55,.84)]:q,Y=he?l==="mars"?1:w?.91:.81:K?.385:l==="ginger"?.38:.5,W=ee?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,K?.158:.157,-.012,.037,.058],[.128-Y*.088,K?.173:.177,.006,.038,.077],[.128-Y*.178,K?.183:.18,.025,.031,.067],[.128-Y*.224,K?.188:.168,.054,.021,.043],[.128-Y*.241,K?.193:.157,.078,.003,.006]],$=l==="stanley"&&e.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&e.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:e.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?W.map(([z,E,oe,G,ue])=>[.07+(z-.07)*.77,.09+(E-.09)*.75,-.055+(oe+.055)*.69,G*.82,ue*.72]):W;i("y",$.map(([z,E,oe,G,ue])=>[M+z*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),S*E*o*(l==="klepa"||l==="mila"?1.23:1),A+oe,G,ue]),(z,E,oe,G,ue,re)=>{if(ee&&ue<0){let we=Math.max(0,1-1.6*G*G)*Math.sin(Kn*re),pe=p(l==="alma"?6570546:5584693).lerp(g,.26*Math.abs(G));if(e.marks.includes("wideEars")||l==="skay"){let Me=p(l==="skay"?5786439:9797998);return m.clone().lerp(Me,we*(1-.64*re)*(.77+.21*Math.sin(17*G+10*re)))}return m.clone().lerp(pe,we)}return!ee&&re>.44&&ue<-.4?m.clone().lerp(e.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*G*S+.22*Math.cos(8*G+4*re)):m.clone().multiplyScalar(.78+.36*re)},se,18,3,c*(w?.79:.54),(z,E,oe,G)=>{if(e.marks.includes("wideEars")&&(z[0]+=S*.099*G,z[1]+=(S>0?.033:.041)*G),e.look){let ue=e.look;if(z[0]=S*.107*o+(z[0]-S*.107*o)*ue.earW+S*.15*(ue.earSpread-1)*G,z[1]=M+.083+(z[1]-M-.083)*ue.earH,l==="shannon"){let re=je.smoothstep(G,.49,1);z[0]+=S*.022*re,z[1]-=(S<0?.038:.021)*re,z[2]+=.062*re}if(l==="ember"&&S>0&&(z[0]+=.046*G,z[1]-=.028*G),l==="judy"&&(z[1]-=.022*G,z[2]-=.104*G,z[0]-=S*.021*G),l==="gladiolus"&&(z[1]+=.019*G,z[0]-=S*.021*G,z[2]-=.035*G),l==="shannon"&&(z[0]+=S*.013*G,z[2]+=.021*G),l==="michael"&&(z[1]-=S*.019*G,z[0]+=S*.019*G),l==="bublik"&&S>0&&(z[1]+=.024*G,z[0]+=.02*G),(l==="lilu"||l==="umka"||l==="michael")&&(z[0]+=S*.062*G),l==="stanley"){let re=je.smoothstep(G,.49,1);z[0]-=S*.019*G,z[1]+=re*(S<0?.042+.022*E:.016+.014*E-.026*Math.exp(-32*(E-.14)**2)),z[2]+=.022*re}if(l==="rudik"&&(z[0]+=S*.052*G,z[1]-=.03*G),l==="adel"&&(z[0]-=S*.019*G,z[2]+=.021*G),l==="veterok"&&S<0){let re=je.smoothstep(G,.6,1);z[1]-=.044*re,z[2]+=.056*re}if(l==="dimon"&&(z[0]+=S*.023*G,z[1]+=(S<0?.041:.026)*G+.019*Math.sin(Math.PI*G),z[2]-=.034*G),l==="milly"&&(z[0]-=S*.018*G,z[1]+=(S<0?.009:-.026)*G,z[2]-=.048*G),l==="freesia"&&(z[0]-=S*.009*G,z[1]+=.024*G,z[2]+=.021*G),l==="roy"&&(z[1]-=(S<0?.016:.029)*G),l==="tolik"&&(z[0]-=S*.027*G,z[1]+=.024*G),l==="belyash"&&(z[0]+=S*(S>0?.041:.009)*G,z[1]-=(S>0?.013:.056)*G),l==="justin"&&(z[1]-=S*.028*G+.012,z[2]+=.022*G,z[0]+=S*(S<0?.003:-.044)*G,z[1]+=(S<0?.044:.011)*G,z[2]+=(S>0?.022:-.04)*G),l==="alfa"&&(z[1]+=(S<0?.019:.031)*G),l==="leya"&&(z[2]-=.115*G,z[0]-=S*.016*G),l==="alya"&&(z[0]+=S*.022*G,z[1]-=(S>0?.015:.004)*G,z[2]-=.055*G),l==="alma"&&(z[1]+=S*.009*G),l==="ginger"&&(z[0]+=S*(S<0?.045:.008)*G,z[1]+=(S<0?.039:-.019)*G+.022*Math.sin(Math.PI*G),z[2]+=(S<0?-.018:.008)*G),l==="fiona"&&(z[0]+=S*.035*G,z[1]+=(.049-.013*S)*G-.028*Math.sin(Math.PI*G)),l==="klepa"&&(z[0]+=S*.025*G),(l==="klepa"||l==="mila")&&(z[1]+=.032*G,z[0]+=S*.022*G),l==="skay"){let re=je.smoothstep(G,.62,1);z[0]+=S*(.026*re+.005*G),z[1]-=(S>0?.011:.022)*re+(S>0?0:.011*G),z[2]+=.066*re}}ee?(z[0]-=S*.024*G,z[1]-=.028*G,z[2]-=.018*Math.max(0,-oe)*(1-E*E)):(z[1]+=.011*S*G-.016*E*S+(K?.014:0)*Math.sin(G*Kn),z[2]+=.009*Math.cos(E*4+S*G*3)*Math.sin(G*Kn)+.022*Math.sin(G*Kn)*E*S+.038*G*(K?1:.4),z[0]-=S*.012*G*G)})}return{ears:B,eyes:U,jaw:x,tongue:Z}}var qg={justin:{traits:"4266, 4269, 4271 \u0438 4378. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E, \u043B\u0435\u0432\u043E\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u043E \u0432\u043F\u0435\u0440\u0451\u0434. \u0422\u0451\u043C\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435.",skull:1.03,muzzle:.94,length:1.06,earW:1.12,earH:1.08,earSpread:1.07,eyes:.98,chest:1.03,legs:1.04,body:1,iris:10047516,nose:1512728,photo:.81,ear:"rose",fur:1.29,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=o((a-.058)/.059,(e-.071+.34*(a-.058))/.036);i.lerp(new _(2434865),.96*r(e,.044,.123)),i.lerp(new _(16179643),.92*l*r(t,-.025,.075)),i.lerp(new _(3420984),.95*o(s/(.022+.03*r(t,.121,.24)),(e+.013)/.083)*r(t,.055,.15)),i.lerp(new _(15255195),.72*o((a-.114)/.042,(e+.035)/.05))}if(n==="ear"&&(i.lerp(new _(2435122),s>0?.89:.68),s<0&&i.lerp(new _(12494212),.52*o((s+.145)/.036,(e-.105)/.042)*r(t,-.057,.015))),n==="body"){let l=Math.sin(87*t+4*Math.sin(52*s)+32*e);i.lerp(new _(5461082),(.15+.13*l)*r(e,.57,.72));let c=r(t,.245,.434);i.lerp(new _(1974310),.95*c*r(e,.462+.45*a,.565+.45*a)),i.lerp(new _(14924938),.9*c*r(e,.738,.865)*(1-r(a,.044,.126)))}n==="tail"&&i.lerp(new _(14337445),.85*r(-t,.495,.665)*(1-r(e,.697,.793))),n==="leg"&&i.lerp(new _(15653305),.84*(1-r(e,.235,.427)))}},belyash:{traits:"4367. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0432\u0438\u0441\u0430\u0435\u0442, \u043D\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u043E\u043C \u043B\u0435\u0432\u043E\u043C \u0440\u044B\u0436\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0440\u043E\u0437\u043E\u0432\u0430\u0442\u044B\u0439 \u043D\u043E\u0441. \u0413\u043E\u043B\u043E\u0432\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430, \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0449\u0451\u043A\u0443 \u0432\u0438\u0434\u043D\u043E \u043F\u043B\u043E\u0445\u043E.",skull:.97,muzzle:.94,length:1.06,earW:.93,earH:1.15,earSpread:.9,eyes:.97,chest:1.04,legs:1.03,body:1,iris:3744796,nose:9000026,photo:.29,ear:"rose",fur:1.09,paint(s,e,t,n,i,r,o){n==="ear"&&(i.lerp(new _(16248543),.86),s>0&&i.lerp(new _(12550216),.94*o((s-.133)/.059,(e-.098)/.05))),n==="face"&&(i.lerp(new _(14929833),.43*o(s/.039,(e-.047)/.063)),i.lerp(new _(16776438),.84*r(t,.158,.24))),(n==="body"||n==="leg")&&i.lerp(new _(16448246),.53),n==="chin"&&i.lerp(new _(4863795),.86*r(t,.221,.313))}},mila:{traits:"4325. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0441\u0435\u0440\u044B\u0439 \u043B\u043E\u0431 \u0438 \u043A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0443 \u0438 \u0447\u0430\u0441\u0442\u044C \u0449\u0451\u043A.",skull:1.02,muzzle:.95,length:1,earW:1.12,earH:.85,earSpread:1.28,eyes:1.05,chest:1,legs:1,body:1,iris:4401436,nose:2236195,photo:0,ear:"prick",fur:1.16,paint(s,e,t,n,i,r,o){let a=Math.abs(s);n==="face"&&(i.lerp(new _(7366750),.85*r(e,.055,.113)),i.lerp(new _(7560007),.55*o(s/.019,(e-.055)/.056)),i.lerp(new _(15385752),.86*o((a-.072)/.044,(e-.063)/.028)),i.lerp(new _(16180936),.88*r(a,.071,.122)*(1-r(e,-.045,.017))),i.lerp(new _(4797227),.47*o((a-.072)/.037,(e-.016)/.036)*r(t,.04,.109))),n==="ear"&&i.lerp(new _(13279091),.59*r(e,.072,.16)),n==="body"&&i.lerp(new _(16772558),.91*r(t,.232,.387)*(1-r(e,.776,.957)))}},alfa:{traits:"2916 \u0438 4360. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043A\u0440\u0430\u043F \u043D\u0430 \u0433\u043E\u0440\u043B\u0435. \u0423 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F \u0432\u0435\u0442\u0432\u044C. \u0427\u0430\u0441\u0442\u044C \u043F\u044F\u0442\u043D\u0430 \u0441\u043A\u0440\u044B\u0442\u0430 \u0440\u0435\u043C\u043D\u0451\u043C.",skull:1.02,muzzle:.99,length:1.1,earW:1.02,earH:.84,earSpread:1.04,eyes:.93,chest:1.02,legs:1,body:1,iris:5649706,nose:1710363,photo:.72,ear:"drop",fur:.84,paint(s,e,t,n,i,r,o){if(n==="face"&&i.lerp(new _(3618361),.57*o(s/.061,(e+.017)/.06)*r(t,.077,.204)),n==="chin"&&i.lerp(new _(10393235),.52*o(s/.048,(t-.209)/.077)),n==="body"){let a=r(t,.315,.413),l=o((s+.066-.62*(e-.546))/.04,(e-.546)/.071),c=o((s-.057+.95*(e-.578))/.032,(e-.578)/.038),u=o((s+.009)/.027,(e-.635)/.065),h=o((s+.006)/.069,(e-.782)/.101),d=.69+.3*Math.sin(177*s+49*e)*Math.sin(194*e-87*t);i.lerp(new _(1644827),a),i.lerp(new _(14934236),a*d*r(Math.max(c,l,u,h),.08,.82))}}},leya:{traits:"4355, 4356 \u0438 2249. \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0443\u0448\u0438 \u043E\u0442\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0430\u0437\u0430\u0434. \u0417\u0430 \u0441\u0432\u0435\u0442\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0441\u043F\u0438\u043D\u0430. \u0425\u0432\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u0443\u0447\u0435\u043D \u0432\u0432\u0435\u0440\u0445.",skull:.97,muzzle:.91,length:1.09,earW:.81,earH:.8,earSpread:.84,eyes:1.03,chest:.98,legs:1.02,body:1,iris:3745053,nose:1644829,photo:.32,ear:"rose",fur:1.12,paint(s,e,t,n,i,r,o){n==="face"&&(i.lerp(new _(16775660),.75*r(Math.abs(s),.019,.063)*(1-r(e,.05,.101))),i.lerp(new _(13215605),.51*o((s+.009)/.024,(e-.085)/.066)),i.lerp(new _(5851203),.73*o((Math.abs(s)-.073)/.037,(e-.026)/.022)*r(t,.054,.105)),i.lerp(new _(16379612),.79*r(t,.15,.25))),n==="ear"&&i.lerp(new _(15387807),.63),n==="body"&&(i.lerp(new _(14268294),.89*r(e,.45,.71)*(1-r(t,.118,.296))),i.lerp(new _(16775663),.91*r(t,.146,.338))),n==="tail"&&i.lerp(new _(16774107),.84*r(e,.715,.918))}},kira:{traits:"3971. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A. \u0414\u043B\u0438\u043D\u0430 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0430 \u043F\u043E \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u0443 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",skull:.96,muzzle:.92,length:1,earW:1.18,earH:1.23,earSpread:1.13,eyes:1.07,chest:.95,legs:1,body:1,iris:7750956,nose:1578522,photo:.88,ear:"prick",fur:.91,paint(s,e,t,n,i,r,o){if(n==="face"){let a=r(t,.147,.251),l=.006+.027*a;i.lerp(new _(2236451),.96*(1-r(Math.abs(s),.025,.053))),i.lerp(new _(16183784),r(t,.129,.232)*(1-r(Math.abs(s-.003),l*.32,l))*(1-r(e,-.007,.019))),i.lerp(new _(12170673),.43*o(s/.061,(e+.082)/.025)*a)}n==="chin"&&i.lerp(new _(16118249),.96*r(t,.147,.227)),n==="body"&&(i.lerp(new _(1578779),.94*r(t,.32,.42)*(1-r(e,.62,.765))),i.lerp(new _(15722974),.86*o((s+.009)/.046,(e-.761)/.079)*r(t,.322,.431)))}},klepa:{traits:"3909\u20133913 \u0438 4377. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u0440\u043E\u0432\u044C \u0432\u044B\u0448\u0435 \u043B\u0435\u0432\u043E\u0439. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E, \u043F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0430 \u043B\u0430\u043F\u0430\u0445.",skull:.99,muzzle:.92,length:1.01,earW:1.11,earH:.71,earSpread:1.1,eyes:1.03,chest:1.06,legs:1.02,body:1.02,iris:8865316,nose:1972768,photo:.79,ear:"prick",fur:1.11,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new _(1841697),.95*r(t,.068,.151)*(1-r(a,.026,.057))),i.lerp(new _(15706720),.97*o((a-.047)/.022,(e-(s<0?.075:.065))/.019)*r(t,.018,.079)),i.lerp(new _(14521171),.88*o((a-.057)/.032,(e+.059)/.045)*r(t,.097,.18)),i.lerp(new _(9734019),.8*r(t,.17,.241)*(1-r(e,-.098,-.049)))),n==="chin"&&i.lerp(new _(11379610),.91*r(t,.126,.22)),n==="body"){let l=r(t,.276,.402);i.lerp(new _(1513244),.99*l),i.lerp(new _(15915699),.93*o(s/.078,(e-.806)/.107)*l),i.lerp(new _(14328168),.97*o((a-.093)/.066,(e-.515+.18*a)/.049)*l),i.lerp(new _(15656923),.93*o((s+.005)/.025,(e-.472)/.059)*l)}n==="leg"&&(i.lerp(new _(14394212),.97*(1-r(e,.273,.407))),t>0&&i.lerp(new _(1775901),.98*r(e,.135,.269)*r(a,.089,.129)))}},alya:{traits:"3593\u20133596, 4127 \u0438 4295. \u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438 \u0438 \u0441\u0435\u0434\u043B\u043E. \u0412 \u043F\u043E\u043A\u043E\u0435 \u0443\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041D\u0430 3596 \u0438\u0445 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",skull:.98,muzzle:.91,length:1.07,earW:1.15,earH:1,earSpread:1.21,eyes:1.03,chest:1.03,legs:.97,body:1.025,iris:11692588,nose:2170144,photo:.87,ear:"rose",fur:.98,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new _(14990726),.85*r(t,-.032,.091)),i.lerp(new _(2104863),.91*r(a,.102,.136)*r(e,-.031,.049)),i.lerp(new _(5323058),.87*o(s/(.011+.038*r(e,.065,.129)),(e-.126)/.064)),i.lerp(new _(15385999),.86*o((a-.057)/.044,(e-.067)/.042)),i.lerp(new _(7491644),.67*o(s/.032,(e+.006)/.028)*r(t,.148,.247)),i.lerp(new _(15259846),.83*(1-r(e,-.078,-.027))*r(t,.123,.23))),n==="ear"&&(i.lerp(new _(3746856),.93*(1-r(a,.109,.154))),i.lerp(new _(14200185),.89*r(a,.134,.206))),n==="body"){let l=r(e,.435+.14*t,.566+.14*t),c=o(s/.074,(e-.696)/.181)*r(t,.315,.448);i.lerp(new _(2104866),.97*l),i.lerp(new _(15719353),.91*c)}n==="leg"&&(i.lerp(new _(14660987),.91*(1-r(e,.328,.522))),i.lerp(new _(16114370),.9*(1-r(e,.067,.145))))}}},Yg={skay:{traits:"\u0413\u0443\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u043E\u0442\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A\u043E\u043D\u0446\u044B \u0443\u0448\u0435\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E 4375. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u043D\u0430 \u0444\u043E\u0442\u043E 4162.",skull:1.04,muzzle:.95,length:1.02,earW:1.14,earH:1.02,earSpread:1.22,eyes:1.03,chest:1.03,legs:1,body:1,iris:10640180,nose:1644313,photo:.89,ear:"prick",fur:1.13,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.025,.11);i.lerp(new _(855569),.88*l*o((a-.078)/.044,(e-.041)/.049)),i.lerp(new _(4209978),.46*l*o(s/.052,(e-.04)/.109)),i.lerp(new _(5788498),.24*r(t,.17,.26)*o((a-.05)/.024,(e+.077)/.032))}n==="ear"&&i.lerp(new _(1644570),.69*r(e,.187,.251)),n==="body"&&(i.lerp(new _(1184535),.61*r(e,.48,.77)),i.lerp(new _(15657183),r(t,.372,.444)*o((s-.009)/.038,(e-.575)/.049)))}},fiona:{traits:"\u0428\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0449\u0451\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A \u043D\u0430 4376. \u041D\u0430 3941 \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043C\u0435\u0436\u0434\u0443 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0438 \u0440\u044B\u0436\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.02,muzzle:.98,length:1.05,earW:1.18,earH:.84,earSpread:1.29,eyes:1.07,chest:.97,legs:1,body:1,iris:6897697,nose:1906969,photo:.92,ear:"drop",fur:1.06,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.003,.085);i.lerp(new _(3679260),.86*l*o((a-.116+.25*e)/.022,(e-.082)/.075)),i.lerp(new _(15316075),.73*l*o((a-.057)/.034,(e-.073)/.039)),i.lerp(new _(7557696),.49*l*o(s/.023,(e-.117)/.072)),i.lerp(new _(3680032),.76*l*o((a-.066)/.032,(e-.023)/.033)),i.lerp(new _(15058845),.77*l*o((a-.082)/.069,(e+.067)/.051))}if(n==="chin"&&i.lerp(new _(16050904),.9*r(t,.14,.26)),n==="ear"&&(i.lerp(new _(13341015),.76*r(e,-.045,.124)),i.lerp(new _(5255717),.75*o((a-.15)/.036,(e-.054)/.027))),n==="body"){let l=r(t,.2,.39)*r(e,.45,.69);i.lerp(new _(2695969),.91*Math.max(l,r(e-.09*t,.52,.7)));let c=1-r(Math.abs(s-.006*Math.sin(32*e)),.009,.029+.033*r(e,.56,.81));i.lerp(new _(16182236),r(t,.36,.435)*c*r(e,.49,.59))}n==="leg"&&i.lerp(new _(14063961),.91*(1-r(e,.41,.62)))}},ginger:{traits:"\u041D\u0430 3889 \u0438 3890 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u043E\u0442\u0432\u0451\u0440\u043D\u0443\u0442\u043E \u043D\u0430\u0440\u0443\u0436\u0443, \u043B\u0435\u0432\u043E\u0435 \u043D\u0438\u0436\u0435. \u041D\u0430 3893 \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0445\u0432\u043E\u0441\u0442\u0430 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E 3881.",skull:1.05,muzzle:.97,length:.96,earW:.91,earH:1.04,earSpread:.9,eyes:.98,chest:1,legs:1,body:1.045,iris:7946785,nose:2169884,photo:.63,ear:"rose",fur:.87,paint(s,e,t,n,i,r,o){if(n==="face"){let a=r(t,.005,.087);i.lerp(new _(13994566),.68*r(e,.03,.107)),i.lerp(new _(7684135),.85*a*o((s+.005-.04*e)/.014,(e-.098)/.063)),i.lerp(new _(9063462),.65*r(t,.143,.218)*r(e,-.068,-.014)),i.lerp(new _(15384964),.6*a*o((Math.abs(s)-.098)/.041,(e+.051)/.055)),i.lerp(new _(12952961),.72*r(t,.19,.24)*(1-r(e,-.088,-.049)))}if(n==="chin"&&i.lerp(new _(15784640),.84*r(t,.14,.24)),n==="ear"){let a=o((Math.abs(s)-.139-.28*e)/.02,(e-.082)/.062);i.lerp(new _(7617567),.86*a),i.lerp(new _(14992541),.76*(1-r(e,s<0?.035:.003,s<0?.062:.026)))}(n==="body"||n==="leg")&&(i.lerp(new _(13732419),.85*(1-r(e,.38,.76))),i.lerp(new _(14986601),.65*r(t,.33,.45)*o(s/.11,(e-.62)/.18))),n==="tail"&&i.lerp(new _(15844739),.92*r(e+.23*t,.59,.87))}},mars:{traits:"\u041D\u0430 3857 \u0438 3860 \u0431\u0435\u043B\u044B\u0439 \u043A\u0440\u0430\u043F \u0441\u043B\u0435\u0432\u0430 \u043D\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0435. \u041D\u0430 \u0432\u0438\u0434\u0435\u043E 4313 \u0431\u0435\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u043E \u043E\u0442 \u043F\u044F\u0442\u0435\u043D \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u0421\u043F\u0440\u0430\u0432\u0430 \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043E.",skull:.99,muzzle:1,length:1.03,earW:1.05,earH:.75,earSpread:1.07,eyes:.98,chest:.98,legs:1.065,body:1.02,iris:10313772,nose:1381913,photo:.43,ear:"drop",fur:.91,paint(s,e,t,n,i,r,o){if(n==="body"){let a=r(t,.311,.392),l=o((s+.012-.11*(e-.77))/.056,(e-.795)/.079),c=o((s-.079)/.067,(e-.536-.32*s)/.044),u=o((s+.079)/.065,(e-.533+.33*s)/.023),h=o((s+.083)/.054,(e-.524-.2*s)/.021),d=o((s+.052)/.024,(e-.589)/.036);i.lerp(new _(1710362),a),i.lerp(new _(16117989),a*r(Math.max(l,c,u,h,d),.16,.63))}if(n==="leg"){let a=(t>0?.083:.05)+.009*Math.sin(101*s+23*t);i.lerp(new _(16118501),1-r(e,a-.018,a+.014))}n==="face"&&(i.lerp(new _(1184277),.69*r(t,.102,.193)),i.lerp(new _(15065561),.94*o((s-.027)/.017,(t-.247)/.021)*r(e,-.026,.003)),i.lerp(new _(11314327),.39*r(t,.18,.27)*o((s-.055)/.033,(e+.087)/.02))),n==="chin"&&i.lerp(new _(14736079),.72*r(t,.215,.28)*(1-r(e,-.13,-.11)))}},alma:{traits:"\u0410\u043B\u044C\u043C\u0430 \u0441 \u0413\u0443\u0434\u0432\u0438\u043D\u043E\u043C, \u0432\u0438\u0434\u0435\u043E 894. \u041D\u0430 4251 \u0438 4259 \u0441\u0442\u043E\u044F\u0442 \u043E\u0431\u0430 \u0443\u0445\u0430. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A \u0441 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430, \u0440\u044B\u0436\u0438\u0435 \u0431\u0451\u0434\u0440\u0430 \u0438 \u043F\u044B\u0448\u043D\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.02,muzzle:.92,length:1.075,earW:1.1,earH:1.075,earSpread:1.09,eyes:.94,chest:1.055,legs:.97,body:1.06,iris:5255970,nose:2301471,photo:.54,ear:"prick",fur:1.22,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.012,.097);i.lerp(new _(13670748),.82*r(e,.02,.095)),i.lerp(new _(8671793),.78*l*o(s/.021,(e-.086)/.064)),i.lerp(new _(16180934),.89*l*o((a-.105)/.059,(e+.018)/.058)),i.lerp(new _(4207149),.81*l*o((a-.091)/.044,(e-.031)/.014)),i.lerp(new _(6444362),.72*r(t,.15,.289)*r(e,-.078,-.027))}if(n==="ear"&&(i.lerp(new _(5846823),.75*o((a-.144)/.027,(e-.152)/.065)),i.lerp(new _(14928546),.72*r(a,.157,.186))),n==="body"){let l=r(t+.024*Math.cos(43*s+29*e),.23,.41)*r(e,.39,.66);i.lerp(new _(1644827),.87*(1-r(t,.12,.27))*r(e,.45,.63)),i.lerp(new _(15586739),.92*l);let c=o((a-.081-.34*(e-.59))/.038,(e-.706)/.151);i.lerp(new _(4207403),l*c*(.7+.23*Math.sin(112*s+43*e)))}n==="leg"&&(i.lerp(new _(12814931),.92*(1-r(t,-.24,-.1))*r(e,.09,.28)*(1-r(e,.45,.65))),i.lerp(new _(16050125),.85*(1-r(e,.13,t>0?.48:.29)))),n==="tail"&&(i.lerp(new _(11828297),.93*(1-r(t,-.71,-.43))),i.lerp(new _(15124380),.84*(1-r(e+.16*t,.55,.68))))}},charlie:{traits:"\u0427\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0433\u0443\u0441\u0442\u044B\u0435 \u0431\u0440\u043E\u0432\u0438 \u043D\u0430 1956. \u0411\u043E\u0440\u043E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0441\u0431\u043E\u043A\u0443 \u043D\u0430 4247. \u0427\u0451\u0440\u043D\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442 \u043D\u0430 2567.",skull:1.04,muzzle:1.11,length:1.045,earW:1.07,earH:.79,earSpread:1,eyes:.97,chest:1.07,legs:.99,body:1.025,iris:5453351,nose:1776414,photo:.54,ear:"drop",fur:1.13,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.031,.115),c=o((a-.077)/.054,(e-.066+.29*(a-.07))/.023);i.lerp(new _(4341825),.71*c*l),i.lerp(new _(1118741),.72*o(s/.019,(e-.084)/.077)*l),i.lerp(new _(5325627),.55*r(t,.157,.239)*o((a-.057)/.04,(e+.076)/.038))}n==="chin"&&i.lerp(new _(4997179),(.53+.21*Math.cos(128*s+25*e))*r(t,.135,.229)),(n==="body"||n==="ear"||n==="leg")&&(i.lerp(new _(1250069),.75),n==="body"&&i.lerp(new _(3287334),.47*r(t,.332,.439)*o(s/.134,(e-.626)/.18)))}},tolik:{traits:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0432\u043E\u043B\u043E\u0441\u043A\u0438 \u043F\u043E\u0434 \u043D\u043E\u0441\u043E\u043C \u043D\u0430 \u0444\u043E\u0442\u043E 4374. \u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0436\u0438\u0432\u043E\u0442\u0430 \u043D\u0430 3579.",skull:1.04,muzzle:.98,length:.95,earW:1.17,earH:1.05,earSpread:1.1,eyes:1.04,chest:1,legs:.95,body:.96,iris:5255207,nose:2170400,photo:.34,ear:"drop",fur:.82,paint(s,e,t,n,i,r,o){if(n==="face"){let a=Math.abs(s),l=r(t,.033,.115);i.lerp(new _(1118227),.82*l*o((a-.074)/.051,(e-.035)/.047)),i.lerp(new _(4144187),.44*l*o(s/.053,(e-.066)/.11)),i.lerp(new _(10064522),.36*r(t,.188,.29)*o((a-.042)/.036,(e+.089)/.024))}n==="chin"&&i.lerp(new _(10393742),.42*r(t,.205,.29)),n==="body"&&i.lerp(new _(12168348),.7*r(t,.37,.45)*o(s/.061,(e-.559)/.016)),n==="ear"&&i.lerp(new _(3157808),.52*(1-r(e,-.04,.132)))}}},Zg={stanley:{traits:"3288, 3289, 3293 \u0438 3508. \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0443\u0448\u0435\u0439, \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u0441\u0435\u0434\u044B\u0435 \u0449\u0451\u043A\u0438. \u041D\u0430 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u043B\u0430\u043F\u0435 \u0431\u0435\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0432\u044B\u0448\u0435.",skull:1.02,muzzle:.94,length:1.11,earW:1.04,earH:.82,earSpread:1.03,eyes:.98,chest:1.04,legs:1.04,body:1.06,iris:6305828,nose:1776416,photo:.22,ear:"prick",fur:1.14,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.012,.091);i.lerp(new _(1118230),.98*r(e,-.031,.02));let c=o((a-.063)/.044,(e-.066+.39*(a-.063))/.029);i.lerp(new _(13865298),.92*c*l),i.lerp(new _(14066028),.79*o((a-.093)/.052,(e+.012)/.035)*l),i.lerp(new _(15590614),.94*r(a,.048,.095)*(1-r(e,-.057,-.009))),i.lerp(new _(2367782),.96*r(t,.104,.21)*o(s/(.029+.047*r(t,.153,.245)),(e+.013)/.071)),i.lerp(new _(12236207),.71*o((a-.061)/.039,(e+.078)/.025)*r(t,.188,.24))}if(n==="chin"&&i.lerp(new _(12499377),.83*r(t,.135,.234)),n==="ear"){i.lerp(new _(1973020),.78);let l=o((a-.13)/.048,(e-.145)/.068)*r(t,-.062,-.035);i.lerp(new _(14393232),.62*l)}if(n==="body"){i.lerp(new _(1776416),.97*r(e,.357,.54));let l=o(s/.077,(e-.828)/.083),c=o(s/.116,(e-.478+.33*a)/.137);i.lerp(new _(15656923),.96*r(t,.254,.41)*Math.max(l,c))}if(n==="leg"){let l=s<0;i.lerp(new _(2565414),.92*r(e,.314,.54)),i.lerp(new _(12552282),.9*(1-r(e,.25,.44)));let c=t>0?l?.32:.094:l?.25:.12;i.lerp(new _(15854562),.97*(1-r(e+.011*Math.sin(52*s+22*t),c-.044,c+.042)))}n==="tail"&&i.lerp(new _(6906201),.68*(1-r(e,.575,.7))*r(-t,.427,.64))}},simon:{traits:"2544, 2546 \u0438 2549. \u0421\u0442\u043E\u044F\u0447\u0438\u0435 \u0440\u044B\u0436\u0435\u0432\u0430\u0442\u044B\u0435 \u0443\u0448\u0438, \u0440\u043E\u0437\u043E\u0432\u044B\u0439 \u043D\u043E\u0441 \u0438 \u0431\u0435\u043B\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u041F\u0430\u043B\u0435\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0435 \u0438 \u0431\u0435\u0434\u0440\u0435, \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:.97,muzzle:.91,length:1.09,earW:1.1,earH:1.11,earSpread:1.08,eyes:.95,chest:.99,legs:1.05,body:1.02,iris:7947814,nose:11630964,photo:.84,ear:"prick",fur:1.32,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new _(16776436),.84);let l=o((a-.078)/.038,(e-.068)/.051),c=o((a-.121)/.044,(e-.058)/.056);i.lerp(new _(14653790),.94*Math.max(l,c)*r(t,-.12,.049)),i.lerp(new _(15127752),.54*o(s/.068,(e+.015)/.052)*r(t,.205,.28))}if(n==="ear"&&(i.lerp(new _(14195037),.91*r(e,.051,.172)),i.lerp(new _(14065806),.92*o((a-.138)/.053,(e-.17)/.076)*r(t,-.056,-.033)),i.lerp(new _(16773079),.68*(1-r(e,.056,.124)))),n==="body"||n==="leg"){let l=.012*Math.sin(63*t+19*s)*Math.cos(57*e),c=o((t-.125-.39*(e-.74))/.077,(e+l-.738)/.118),u=o((t+.354+.28*(e-.62))/.102,(e+l-.598)/.159);i.lerp(new _(16776435),.79),i.lerp(new _(14790004),(s>0?.89:.62)*Math.max(c,u)),n==="leg"&&i.lerp(new _(15784388),.52*(1-r(e,.041,.107)))}n==="tail"&&(i.lerp(new _(16775660),.84),i.lerp(new _(15651757),.62*(1-r(-t,.417,.541)))),n==="chin"&&i.lerp(new _(16775663),.8*(1-r(e,-.126,-.106)))}},freesia:{traits:"3474\u20133477. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043B\u0431\u0443, \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445 \u0438 \u0433\u043E\u0440\u043B\u0435. \u0421\u043F\u0438\u043D\u0430 \u0441 \u0440\u044B\u0436\u0438\u043C \u043F\u043E\u0434\u0448\u0451\u0440\u0441\u0442\u043A\u043E\u043C, \u043B\u0430\u043F\u044B \u0440\u044B\u0436\u0438\u0435 \u0434\u043E \u043F\u0430\u043B\u044C\u0446\u0435\u0432.",skull:1.06,muzzle:1.02,length:.98,earW:1.05,earH:.96,earSpread:1.14,eyes:1.03,chest:1.08,legs:.97,body:1.025,iris:8803631,nose:1644570,photo:.69,ear:"fold",fur:1.27,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.031,.076);i.lerp(new _(1775381),.98*r(e,-.054,.051)),i.lerp(new _(10840375),.77*o((a-.061)/.041,(e-.06+.42*(a-.061))/.033)*l),i.lerp(new _(12814929),.89*o((a-.108)/.055,(e+.049-.32*(a-.1))/.052)),i.lerp(new _(4468776),.84*o((a-.08)/.026,(e+.002)/.049)*l),i.lerp(new _(2169883),.92*o(s/.022,(e-.095)/.09)*l),i.lerp(new _(3483171),.94*r(t,.113,.202)),i.lerp(new _(2629147),.75*r(t,.225,.298)*(1-r(e,-.074,-.021)))}if(n==="ear"&&i.lerp(new _(2431511),.86*(1-r(e,.051,.15))),n==="chin"&&i.lerp(new _(4272939),.89),n==="body"||n==="leg"){let l=.5+.5*Math.sin(104*t+68*e+21*s)*Math.sin(79*e-36*t),c=r(e-.12*t+.035*l,.372,.606);i.lerp(new _(10118715),.91),i.lerp(new _(1512726),(.99-.11*l)*c),n==="body"?(i.lerp(new _(3680545),.76*o((t-.264)/.068,(e-.721)/.176)),i.lerp(new _(13802081),.89*r(t,.338,.478)*o(s/.095,(e-.771)/.135))):i.lerp(new _(8998956),.72*(1-r(e,.061,.215)))}n==="tail"&&i.lerp(new _(2301726),.85*r(-t,.428,.706))}},gelya:{traits:"565, 566 \u0438 3478\u20133480. \u0428\u0438\u0440\u043E\u043A\u0430\u044F \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430, \u043C\u044F\u0433\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0433\u0443\u0431. \u0413\u0440\u0443\u0434\u044C \u0438 \u043D\u0438\u0437 \u0445\u0432\u043E\u0441\u0442\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u0441\u043F\u0438\u043D\u044B.",skull:1.07,muzzle:1.12,length:1.02,earW:1.04,earH:1.07,earSpread:.98,eyes:.96,chest:1.055,legs:.98,body:1.045,iris:5255457,nose:1644827,photo:.35,ear:"drop",fur:1.19,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new _(15123864),.8),i.lerp(new _(16048062),.87*o((a-.095)/.073,(e+.044)/.066)),i.lerp(new _(12488799),.46*o((a-.086)/.043,(e-.063)/.025)*r(t,.02,.092)),i.lerp(new _(16246221),.82*r(t,.142,.222));let l=o((a-.053)/.039,(e+.09-.18*(a-.05))/.017);i.lerp(new _(3681061),.94*l*r(t,.135,.192))}n==="chin"&&i.lerp(new _(3746856),.93*r(e,-.134,-.102)),n==="ear"&&(i.lerp(new _(11830356),.82),i.lerp(new _(15057559),.84*r(e,-.013,.129))),(n==="body"||n==="leg")&&(i.lerp(new _(13606245),.86),i.lerp(new _(15583635),.73*(1-r(e,.349,.712))),n==="body"?(i.lerp(new _(15981754),.83*r(t,.271,.451)*(1-r(a,.04,.161))),i.lerp(new _(16772046),.63*(1-r(e,.339,.451)))):i.lerp(new _(12290136),.78*(1-r(e,.091,.34)))),n==="tail"&&i.lerp(new _(15979689),.77*(1-r(e,.48,.631)))}},milly:{traits:"4273, 2932, 895 \u0438 948. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0438 \u0443\u0448\u0430\u0445, \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u0440\u044F\u0434\u0438 \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445. \u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.03,muzzle:.91,length:1.065,earW:1.19,earH:1.1,earSpread:1.14,eyes:1.055,chest:1.06,legs:.98,body:1.015,iris:8472357,nose:1644828,photo:.43,ear:"fold",fur:1.16,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"&&(i.lerp(new _(2170656),.87),i.lerp(new _(8614754),.55*o((a-.096)/.042,(e+.019)/.052)*r(t,.023,.099)),i.lerp(new _(1184277),.84*o((a-.073)/.044,(e-.034)/.039)*r(t,.023,.099)),i.lerp(new _(7628638),.62*o(s/.041,(e-.039)/.09)*r(t,.064,.148)),i.lerp(new _(1644828),.87*r(t,.175,.273))),n==="ear"&&i.lerp(new _(5983813),.59*r(a,.127,.218)),n==="chin"&&i.lerp(new _(2499624),.87),n==="body"||n==="tail"||n==="leg"){let l=Math.sin(58*t+38*e+3*Math.sin(47*s))*Math.cos(57*e-18*t);i.lerp(new _(1842208),.92),i.lerp(new _(5457732),(.27+.22*l)*r(e,.34,.648)),n==="body"&&i.lerp(new _(1315864),.72*r(t,.218,.441)*(1-r(e,.48,.744))),n==="leg"&&i.lerp(new _(3157296),.53*(1-r(e,.058,.197)))}}}},Jg={adel:{traits:"4023, 4027 \u0438 \u0432\u0438\u0434\u0435\u043E 4031. \u0423\u0437\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0441\u0435\u0434\u0438\u043D\u0430 \u043F\u043E \u043E\u0431\u0435\u0438\u043C \u0441\u0442\u043E\u0440\u043E\u043D\u0430\u043C \u043C\u043E\u0440\u0434\u044B, \u0431\u0435\u043B\u0430\u044F \u0448\u0435\u044F \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0431\u0435\u043B\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.09,muzzle:1.18,length:.84,earW:.77,earH:.82,earSpread:.78,eyes:.96,chest:1.09,legs:.97,body:1,iris:4795425,nose:1446935,photo:.71,ear:"prick",fur:.87,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new _(3618619),.92),i.lerp(new _(1184278),.94*o((a-.061)/.041,(e-.045)/.057)*r(t,.016,.095)),i.lerp(new _(6776167),.57*o(s/.04,(e-.024)/.085)*r(t,.058,.17)),i.lerp(new _(11841449),.48*o(s/.035,(t-.213)/.017)*r(e,-.04,.002));let l=r(t,.156,.23)*(1-r(e+.004*Math.sin(185*t),-.097,-.037));i.lerp(new _(14999254),l*(.63+.36*r(a,.013,.067)))}if(n==="chin"&&i.lerp(new _(12828346),.79*r(t,.166,.243)*(1-r(e,-.129,-.106))),n==="ear"&&i.lerp(new _(1644828),.46+.47*r(e,.124,.211)),n==="body"){let l=r(e,.66,.79)*r(t+.019*Math.sin(s*31),.209,.278),c=r(t,.258,.407)*(1-r(a,.102,.164));i.lerp(new _(2105382),.98),i.lerp(new _(16051944),Math.max(l,c))}if(n==="leg"){let l=t>0?.36+.08*(t-.25):.089;i.lerp(new _(2302502),.98),i.lerp(new _(15920872),1-r(e+.009*Math.sin(57*s+32*t),l-.028,l+.028))}n==="tail"&&i.lerp(new _(2302502),.79)}},dimon:{traits:"4033, 4034, 4038 \u0438 \u0432\u0438\u0434\u0435\u043E 4041. \u0421\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430 \u043B\u0431\u0443, \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u0430\u0441\u043A\u0430 \u0441 \u0431\u0435\u043B\u044B\u043C \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043A\u043E\u043C. \u0423\u0448\u0438 \u0441\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",skull:1.14,muzzle:1.27,length:.78,earW:1.07,earH:1.02,earSpread:1.18,eyes:1.01,chest:1.12,legs:.96,body:1.01,iris:10771239,nose:1578265,photo:.79,ear:"rose",fur:.92,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,.005,.089);i.lerp(new _(14132851),.92);let c=o((a-.009-.11*e-.004*Math.sin(75*e))/.012,(e-.105)/.059),u=o((a-.049-.3*(e-.084))/.012,(e-.099)/.068);i.lerp(new _(4993057),.85*Math.max(c,u)*l),i.lerp(new _(3548704),.94*l*o((a-.075+.38*(e-.025))/.031,(e-.042)/.052)),i.lerp(new _(3353128),.96*r(t-.34*e,.134,.21)),i.lerp(new _(15062725),.76*o(s/.012,(t-.202)/.017)*r(e,-.03,.004))}if(n==="chin"&&(i.lerp(new _(2170397),.97),i.lerp(new _(16116703),.95*r(t,.166,.223)*(1-r(a,.022,.052))*(1-r(e,-.128,-.102)))),n==="ear"&&(i.lerp(new _(12685411),.82),i.lerp(new _(6437174),.88*o((a-.163)/.047,(e-.106)/.047)*r(t,-.057,.008))),n==="body"){i.lerp(new _(9856834),.65*r(e,.654,.81)*(1-r(t,.086,.319)));let l=r(t,.295,.413)*(1-r(a,.095,.154));i.lerp(new _(16774631),l)}n==="leg"&&(i.lerp(new _(12882273),.94*(1-r(e,.375,.63))),i.lerp(new _(16445666),1-r(e,t>0?.092:.056,t>0?.155:.097))),n==="tail"&&i.lerp(new _(12618843),.84*r(-t,.45,.69))}},veterok:{traits:"3388, 3389 \u0438 3392. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043B\u043E\u0431, \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0433\u043E\u043B\u043A\u0438 \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u0440\u043E\u0432\u0430\u0442\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0441\u0433\u0438\u0431\u0430\u0435\u0442 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E. \u0425\u0432\u043E\u0441\u0442 \u043F\u043E\u0434\u043D\u044F\u0442 \u043A\u0440\u044E\u0447\u043A\u043E\u043C.",skull:.97,muzzle:.93,length:1.05,earW:1.04,earH:1.14,earSpread:1.12,eyes:.97,chest:.98,legs:1.04,body:1.06,iris:6306341,nose:2301990,photo:.45,ear:"prick",fur:1.04,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.014,.099);i.lerp(new _(16050125),.85*r(e,.035,.126)),i.lerp(new _(13149561),.68*o(s/.042,(e-.039)/.056)*l),i.lerp(new _(5390907),.87*l*o((a-.069)/.037,(e-.019)/.039)),i.lerp(new _(16772557),.73*o((a-.106)/.047,(e+.032)/.029)*l),i.lerp(new _(4997952),.88*r(t,.17,.312))}n==="chin"&&i.lerp(new _(5719098),.87*r(t,.125,.25)),n==="ear"&&(i.lerp(new _(15058846),.7),i.lerp(new _(9857363),.72*o((a-.153)/.042,(e-.16)/.079)*r(t,-.062,-.026))),n==="body"&&(i.lerp(new _(11900788),.54*r(e,.58,.797)*(1-r(t,.13,.34))),i.lerp(new _(15785406),.81*r(t,.249,.404))),n==="leg"&&i.lerp(new _(14599068),.91*(1-r(e,.38,.69))),n==="tail"&&i.lerp(new _(10782309),.74*r(e,.77,.94)*r(-t,.47,.628))}},rudik:{traits:"3401, 3404, 3405 \u0438 3407. \u0423\u0448\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0440\u044B\u0436\u0438\u0435 \u0449\u0451\u043A\u0438, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u043A\u0440\u0430\u043F \u043D\u0430 \u043B\u0430\u043F\u0430\u0445, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0438\u0441\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u0430. \u041D\u0430 3404 \u043C\u043E\u0440\u0434\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430.",skull:.94,muzzle:.89,length:1.13,earW:1.06,earH:1.03,earSpread:1.43,eyes:.96,chest:.97,legs:1.08,body:1.035,iris:7816229,nose:1447193,photo:0,ear:"prick",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new _(5324853),.92);let l=r(t,-.027,.073);i.lerp(new _(3353128),.92*l*o((a-.071)/.053,(e-.017)/.045)),i.lerp(new _(11894096),.81*l*o((a-.059)/.033,(e-.062)/.023)),i.lerp(new _(14198129),.96*l*(1-r(e+.14*t,-.026,.018))),i.lerp(new _(3156523),.95*l*(1-r(a,.011,.036+.05*t))*r(e,-.062,.019)),i.lerp(new _(3945521),.87*r(t,.247,.322))}if(n==="chin"&&i.lerp(new _(12554858),.72*(1-r(t,.166,.303))),n==="ear"&&(i.lerp(new _(3944492),.88),i.lerp(new _(11830899),.88*o((a-.139-.61*(e-.132))/.049,(e-.159)/.068)*r(t,-.066,-.03))),n==="body"){let l=.43+.027*Math.sin(17*t+6*s)+.105*r(t,.102,.293);i.lerp(new _(3813936),.95*r(e,l-.047,l+.067)),i.lerp(new _(16248547),Math.max(1-r(e,l-.067,l),r(t,.248,.391)*(1-r(a,.118,.165))))}if(n==="leg"){let l=t>0?.484+.58*(t-.22):.455+.43*(t+.313),c=r(Math.sin(131*s+66*t)*Math.cos(99*e+39*s),.55,.97);i.lerp(new _(4470834),.93),i.lerp(new _(16249065),1-r(e,l-.036,l+.022)),i.lerp(new _(8871493),.61*c*(1-r(e,.16,.383)))}n==="tail"&&i.lerp(new _(15524042),.98*r(-t,.513,.69))}},roy:{traits:"2969, 3310 \u0438 3311. \u0422\u0451\u043C\u043D\u044B\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0443 \u0433\u043B\u0430\u0437, \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0433\u0430\u043B\u0441\u0442\u0443\u043A \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u041B\u0435\u0432\u0430\u044F \u043F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043B\u0430\u043F\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u043F\u0440\u0430\u0432\u043E\u0439.",skull:1.01,muzzle:.98,length:1.01,earW:1.02,earH:1.07,earSpread:1.02,eyes:1.02,chest:1,legs:1,body:1.025,iris:6766890,nose:1775382,photo:.34,ear:"fold",fur:.91,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){i.lerp(new _(13804141),.94);let l=r(t,.016,.098),c=.072-.4*(e-.028);i.lerp(new _(2432284),.98*l*o((a-c)/(.016+.026*(1-r(e,.021,.078))),(e-.042)/.054)),i.lerp(new _(8739127),.56*l*o(s/.018,(e-.093)/.045)),i.lerp(new _(15783083),.82*l*o((a-.114)/.052,(e+.069)/.046)),i.lerp(new _(3352869),.96*Math.max(r(t,.127,.242),l*o((a-.093)/.043,(e+.036)/.027)))}if(n==="chin"&&i.lerp(new _(15851463),.94*r(t,.177,.288)*(1-r(e,-.13,-.11))),n==="ear"&&(i.lerp(new _(3154720),.93),i.lerp(new _(8871997),.82*o((a-.11)/.058,(e-.132)/.038))),n==="body"){let l=r(e+.023*Math.sin(13*t),.487,.617)*(1-r(t,.076,.31));i.lerp(new _(3485226),.92*l);let c=.029+.041*o((e-.542)/.085,0);i.lerp(new _(16378058),r(t,.325,.41)*(1-r(a,c*.54,c+.019)))}if(n==="leg"){let l=t>0?s>0?.337:.092:.161;i.lerp(new _(12816219),.92*(1-r(e,.31,.565))),i.lerp(new _(15785152),.95*(1-r(e,l-.042,l+.042)))}n==="tail"&&i.lerp(new _(12026453),.91*r(-t,.46,.59))}}},$g={vincent:{traits:"3408, 3410, 3411, 3413. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0439 \u043B\u043E\u0431, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0434\u0443\u0433\u0438 \u043D\u0430\u0434 \u0443\u0437\u043A\u0438\u043C\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0438 \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u043A\u0430. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445.",skull:1.04,muzzle:.98,length:1.13,earW:1.01,earH:1.04,earSpread:1.19,eyes:.94,chest:1.04,legs:1.06,body:1.09,iris:6569513,nose:1513244,photo:.49,ear:"prick",fur:1.2,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.04,.086);i.lerp(new _(4539466),.84),i.lerp(new _(12631738),.9*r(e,.042,.149));let c=o((a-.065)/.056,(e-.063+.42*(a-.065))/.023);i.lerp(new _(14999510),.9*c*l),i.lerp(new _(10394263),.88*o((a-.124)/.039,(e+.012)/.072)),i.lerp(new _(2631471),.88*o(s/.024,(e-.031)/.066)*l),i.lerp(new _(1579296),.85*o((a-.079)/.052,(e-.038+.27*(a-.079))/.013)*l),i.lerp(new _(2565678),.99*r(t,.104,.191)),i.lerp(new _(14998989),.93*c*l),i.lerp(new _(1118486),.92*r(t,.165,.26)*(1-r(e,-.087,-.048)))}if(n==="chin"&&i.lerp(new _(2236709),.95),n==="ear"&&(i.lerp(new _(3157296),.81),i.lerp(new _(10054756),.8*o((a-.139)/.047,(e-.15)/.086)*r(t,-.065,-.031))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(61*e-33*t+18*s)*Math.cos(73*t+39*s);i.lerp(new _(9934229),.84),i.lerp(new _(3749950),(.59+.36*l)*r(e,.45,.77)),i.lerp(new _(2368555),.86*o((t-.183-.46*(e-.66))/.076,(e-.643)/.227)),i.lerp(new _(12565168),.78*o((t-.397)/.13,(e-.798)/.084)),n==="leg"&&i.lerp(new _(15328991),.95*(1-r(e,.088,.192)))}n==="tail"&&(i.lerp(new _(10920090),.81*(1-r(e+.47*-t,.849,.934))),i.lerp(new _(1908003),.9*r(-t,.71,.874)))}},shannon:{traits:"3362, 3364\u20133367, 3369. \u0417\u0430\u0433\u043D\u0443\u0442\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438 \u0443\u0448\u0435\u0439, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043E\u0432\u0430\u043B\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u0442\u0451\u043C\u043D\u044B\u0445 \u0433\u043B\u0430\u0437 \u0438 \u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043D\u043E\u0441\u043A\u0438.",skull:.97,muzzle:.91,length:1.07,earW:1.04,earH:.8,earSpread:1.02,eyes:1.08,chest:.94,legs:1.06,body:1.04,iris:5781029,nose:1381399,photo:.65,ear:"prick",fur:1.03,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.023,.074);i.lerp(new _(4802121),.84),i.lerp(new _(11182491),.63*o(s/.071,(e-.121)/.058)),i.lerp(new _(12431005),.76*o((a-.115)/.046,(e+.039)/.058));let c=o((a-.074)/.043,(e-.031+.29*(a-.074))/.049);i.lerp(new _(15851464),.99*l*c),i.lerp(new _(2170401),.88*o((a-.081)/.05,(e-.045-.15*(a-.081))/.012)*l),i.lerp(new _(2433830),.93*o(s/(.018+.032*r(t,.113,.191)),(e-.026)/.089)*l),i.lerp(new _(2697003),.98*r(t,.132,.209)),i.lerp(new _(1381399),.83*r(t,.18,.251)*(1-r(e,-.079,-.027)))}if(n==="ear"&&(i.lerp(new _(3353127),.8),i.lerp(new _(10645593),.87*o((a-.135)/.05,(e-.14)/.052)*r(t,-.062,-.023)),i.lerp(new _(6574154),.77*r(e,.176,.208))),n==="chin"&&i.lerp(new _(2697002),.92*r(t,.095,.163)),n==="body"||n==="leg"){let l=.5+.5*Math.cos(e*82+t*38)*Math.sin(t*61-s*59);i.lerp(new _(10853521),.73),i.lerp(new _(2960432),(.98-.25*l)*r(e+.029*l-.13*t,.457,.65)),i.lerp(new _(14929846),.89*o((e-.783-.4*(t-.351))/.096,(t-.374)/.142)),n==="leg"&&i.lerp(new _(15787220),.96*(1-r(e+.01*Math.sin(t*55),.123,t>0?.266:.194)))}n==="tail"&&i.lerp(new _(9603457),.66*(1-r(e+.49*-t,.838,.924))*(1-r(-t,.69,.8)))}},ember:{traits:"3393, 3396\u20133398. \u041F\u044B\u0448\u043D\u044B\u0435 \u0442\u0451\u043C\u043D\u044B\u0435 \u0449\u0451\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0438\u0437 \u043C\u043E\u0440\u0434\u044B, \u0440\u044B\u0436\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u044F\u0442\u043D\u043E \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:1.12,muzzle:.93,length:1.04,earW:1.07,earH:.93,earSpread:1.25,eyes:1.04,chest:1.09,legs:.96,body:1.05,iris:9588777,nose:2366748,photo:.52,ear:"prick",fur:1.38,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.037,.089);i.lerp(new _(2367781),.95),i.lerp(new _(9206898),.62*o((a-.119)/.045,(e+.012-.51*(a-.119))/.029)),i.lerp(new _(15122321),.91*l*o((a-.064)/.037,(e-.039+.36*(a-.064))/.051)),i.lerp(new _(3350557),.85*l*o((a-.081)/.044,(e-.035-.29*(a-.081))/.014)),i.lerp(new _(1644573),.89*l*o(s/.019,(e-.076)/.078)),i.lerp(new _(6965302),.92*r(t,.127,.209)),i.lerp(new _(15785406),.92*r(a,.022,.069)*(1-r(e,-.082,-.012))*r(t,.076,.155)),i.lerp(new _(3548968),.83*o(s/.047,(e+.023)/.048)*r(t,.16,.265))}if(n==="chin"&&i.lerp(new _(15060920),.94),n==="ear"&&(i.lerp(new _(3154467),.81),i.lerp(new _(13736803),.88*o((a-.139)/.055,(e-.143)/.067)*r(t,-.062,-.028))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(62*e+53*t)*Math.cos(37*s-38*t+21*e);i.lerp(new _(2170659),.92),i.lerp(new _(9466460),(.15+.46*l)*o((e-.56)/.228,(t+.18)/.5)),i.lerp(new _(11766114),(.31+.48*l)*o((e-.769)/.082,(t-.391)/.16)),i.lerp(new _(15849137),.92*o(s/.046,(e-.468)/.053)*r(t,.351,.42)),n==="leg"&&i.lerp(new _(13933150),.96*(1-r(e,.231,.394)))}n==="tail"&&i.lerp(new _(9859670),.7*(1-r(e-.43*t,.83,.917)))}},gladiolus:{traits:"67, 3470\u20133473. \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0432\u0438\u0441\u043A\u0430\u043C, \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0431\u043E\u0440\u043E\u0434\u0430 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u043B\u0435\u0432\u044B\u043C\u0438 \u0431\u043E\u043A\u0430\u043C\u0438.",skull:1.08,muzzle:1.08,length:1.05,earW:.87,earH:.91,earSpread:.98,eyes:.97,chest:1.12,legs:1.01,body:1.12,iris:6305055,nose:1512982,photo:.74,ear:"fold",fur:1.22,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.026,.091);i.lerp(new _(11764301),.92),i.lerp(new _(6109472),.88*o(s/.019,(e-.114)/.078)),i.lerp(new _(5059878),.89*r(a,.097,.149)*r(e,.019,.082)),i.lerp(new _(14793089),.93*o((a-.097)/.064,(e+.028)/.054)),i.lerp(new _(14397300),.81*o((a-.067)/.051,(e-.066)/.029)*l);let c=o((a-.073)/.039,(e-.025-.24*(a-.073))/.024),u=o((a-.118)/.051,(e-.026+.1*(a-.118))/.008);i.lerp(new _(2496785),.98*Math.max(c,u)*r(t,.009,.078)),i.lerp(new _(7492405),.83*r(t,.142,.252)*o(s/.034,(e+.017)/.079)),i.lerp(new _(2958881),.94*r(t,.221,.313))}if(n==="chin"&&i.lerp(new _(9007187),.78*r(t,.114,.241)),n==="ear"&&(i.lerp(new _(4270103),.94),i.lerp(new _(9921329),.83*r(e,.062,.16))),n==="body"||n==="leg"){let l=.5+.5*Math.cos(56*e-29*s)*Math.sin(66*t+21*e);i.lerp(new _(12817760),.85),i.lerp(new _(3748394),(.97-.31*l)*r(e-.19*t+.046*l,.458,.672)),i.lerp(new _(14336667),.92*r(t,.239,.441)),n==="leg"&&i.lerp(new _(12949857),.94*(1-r(e,.25,.48)))}n==="tail"&&(i.lerp(new _(5522486),.91),i.lerp(new _(13937264),.9*r(e,.784,.97)))}},johnny:{traits:"3453, 3455, 3456 \u0438 3459. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043B\u0438\u043D \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0441\u043A\u0443\u043B\u044B.",skull:1.01,muzzle:.98,length:1.16,earW:1.06,earH:1.08,earSpread:.97,eyes:.93,chest:1.06,legs:1.04,body:1.03,iris:5846816,nose:1644828,photo:.8,ear:"prick",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.021,.096);i.lerp(new _(12618843),.91);let c=r(e+.48*Math.max(0,a-.063),.041,.097);i.lerp(new _(1843242),.99*c),i.lerp(new _(15384728),.94*o((a-.061)/.044,(e-.064+.39*(a-.061))/.036)*l),i.lerp(new _(1381916),.99*o(s/.015,(e-.078)/.065)*l),i.lerp(new _(15056017),.9*o((a-.122)/.047,(e+.012)/.053)),i.lerp(new _(1842210),.95*o((a-.084)/.057,(e-.029-.12*(a-.084))/.02)*l),i.lerp(new _(3552058),.97*r(t,.113,.19)),i.lerp(new _(15847852),.93*o((a-.06)/.037,(e-.065+.35*(a-.06))/.023)*l),i.lerp(new _(1776160),.97*r(t,.174,.259)*(1-r(e,-.086,-.043)))}if(n==="chin"&&i.lerp(new _(2564903),.87*r(t,.103,.19)),n==="ear"){i.lerp(new _(10050612),.85);let l=o((a-.127)/.049,(e-.181)/.098)*r(t,-.073,-.031);i.lerp(new _(3941158),.97*l),i.lerp(new _(2038556),.76*r(e,.197,.278))}if(n==="body"||n==="leg"){i.lerp(new _(13671785),.85);let l=r(e-.19*t+.019*Math.cos(31*t+15*e),.391,.543);i.lerp(new _(1909033),.98*l),i.lerp(new _(14860692),.88*o((e-.754+.49*a)/.078,(t-.414)/.158)),i.lerp(new _(15783601),.87*o(s/.09,(e-.479)/.091)*r(t,.328,.405)),n==="leg"&&i.lerp(new _(14859406),.87*(1-r(e,.133,.322)))}n==="tail"&&i.lerp(new _(14134907),.76*(1-r(e+.36*-t,.81,1.01)))}}},Kg={bublik:{traits:"2528 \u0438 2530. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0442\u043E\u0438\u0442, \u043B\u0435\u0432\u043E\u0435 \u0441\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0422\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0443\u0448\u0430\u043C, \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:.97,muzzle:.93,length:1.04,earW:1.07,earH:1.04,earSpread:1.14,eyes:1.02,chest:.92,legs:1.05,body:1.03,iris:8999725,nose:1907488,photo:.45,ear:"fold",fur:1.12,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.067,.065);i.lerp(new _(4273973),.95),i.lerp(new _(14326625),l*(1-r(e,.052,.145))),i.lerp(new _(15580291),.77*o((a-.093)/.066,(e+.041)/.048)*l);let c=o((e-.026+.24*(a-.073))/.012,(a-.103)/.063),u=o(s/(.01+.23*Math.max(0,e)),(e-.09)/.063);i.lerp(new _(2432542),.89*Math.max(c,u)*l),i.lerp(new _(8543296),.7*o(s/.043,(t-.211)/.072)*r(e,-.045,.003));let h=o((e+.075-.34*(.25-t))/.02,(t-.195)/.061);i.lerp(new _(3156267),.92*Math.max(h,r(t,.222,.298)))}if(n==="chin"&&i.lerp(new _(3024164),r(t,.168,.261)),n==="ear"){i.lerp(new _(3155238),.84);let l=s<0?o((a-.151)/.041,(e-.177)/.057):o((a-.132)/.049,(e-.134)/.043);i.lerp(new _(12356445),.88*l)}if(n==="body"){let l=.485+.07*Math.sin(10*t)+.014*Math.cos(52*t+9*s),c=r(t,.254,.413),u=e-.87*a,h=o((u-.63)/.063,0)+.72*o((u-.496)/.026,0);i.lerp(new _(12882788),.93),i.lerp(new _(3419177),.96*Math.max(r(e,l-.054,l+.13)*(1-c),Math.min(1,h)*c)),i.lerp(new _(16182236),.96*c*o(s/.037,(e-.427)/.063))}n==="leg"&&(i.lerp(new _(14001005),.95),i.lerp(new _(4668210),.92*r(e+.25*t,.378,.679))),n==="tail"&&i.lerp(new _(14003324),.74*r(-t,.495,.656)*(1-r(e,.82,.993)))}},lilu:{traits:"1382, 1384 \u0438 1385. \u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438 \u043D\u0430\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430 \u0438 \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u041D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0447\u0451\u0440\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E.",skull:1.02,muzzle:1.06,length:.98,earW:1.2,earH:1.04,earSpread:1.19,eyes:1.08,chest:1.02,legs:1.02,body:1.02,iris:7882016,nose:1644315,photo:.73,ear:"prick",fur:1.23,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.016,.087);i.lerp(new _(14001522),.96),i.lerp(new _(16049873),.98*(1-r(e,-.067,.014))*r(a,.037,.106));let c=o((a-.055+.29*(e-.055))/.018,(e-.052)/.032),u=o((e-.03+.2*(a-.073))/.014,(a-.078)/.044);i.lerp(new _(3943206),.98*l*Math.max(c,u));let h=r(t-.39*e,.112,.209),d=o((a-.078)/.031,(e+.046)/.039)*l;i.lerp(new _(2104866),Math.max(h,.97*d))}if(n==="chin"&&i.lerp(new _(2170144),.97*r(t,.121,.189)),n==="ear"){i.lerp(new _(9200714),.88);let l=.148+.61*(e-.128);i.lerp(new _(14992575),.87*o((a-l)/.053,(e-.172)/.081)*r(t,-.089,-.035))}if(n==="body"){i.lerp(new _(13935214),.93);let l=r(e+.032*Math.sin(15*t),.391,.557)*(1-r(t,.023,.274));i.lerp(new _(2104865),.98*l);let c=Math.max(1-r(e,.35,.437),r(t,.278,.449)*(1-r(a,.071,.149)));i.lerp(new _(16775404),.98*c)}n==="leg"&&(i.lerp(new _(14528383),.97),i.lerp(new _(16775145),.94*Math.max(1-r(e,.093,.184),1-r(a,.049,.097)))),n==="tail"&&(i.lerp(new _(3484198),.94),i.lerp(new _(16379612),.99*Math.max(r(-t,.71,.83),1-r(e,.448,.62))))}},judy:{traits:"2361 \u0438 2367\u20132369. \u041C\u044F\u0433\u043A\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0435\u043A\u0438 \u0438 \u0443\u0433\u043E\u043B\u043A\u0438 \u043F\u0430\u0441\u0442\u0438. \u0411\u0435\u043B\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u043F\u0430\u043B\u044C\u0446\u0430\u0445 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0445 \u043B\u0430\u043F \u0438 \u043A\u043E\u043D\u0446\u0435 \u0445\u0432\u043E\u0441\u0442\u0430.",skull:.98,muzzle:.93,length:1.08,earW:.94,earH:.83,earSpread:.91,eyes:1.04,chest:1.04,legs:.97,body:1.045,iris:5516314,nose:1644058,photo:.47,ear:"fold",fur:1.05,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.065,.055);i.lerp(new _(5849651),.94),i.lerp(new _(13142355),l*(1-r(e,.075,.155))),i.lerp(new _(15582348),.89*l*o((a-.112)/.047,(e+.049)/.066));let c=o((e-.029+.45*(a-.071))/.014,(a-.101)/.055);i.lerp(new _(3416867),.95*c*l),i.lerp(new _(9789497),.74*o(s/.034,(t-.18)/.074)*r(e,-.036,.01));let u=r(t-.73*e,.188,.236);i.lerp(new _(3745570),.96*Math.max(u,l*o((a-.082)/.028,(e+.043)/.035)))}if(n==="chin"&&i.lerp(new _(3548712),.95*r(t,.123,.204)),n==="ear"&&(i.lerp(new _(3746596),.83),i.lerp(new _(11696456),.82*o((a-.144)/.049,(e-.116)/.042))),n==="body"){let l=.496+.079*r(t,-.14,.229)+.019*Math.sin(54*t+19*s);i.lerp(new _(12157261),.89),i.lerp(new _(3615528),.98*r(e,l-.072,l+.083)*(1-r(t,.245,.455)));let c=o((s-.009)/.062,(e-.495)/.092),u=o((s+.005)/.026,(e-.624)/.156);i.lerp(new _(16774625),r(t,.312,.411)*Math.min(1,1.56*c+u))}n==="leg"&&(i.lerp(new _(12946263),.95),i.lerp(new _(4600874),.94*r(e,.47,.671)),t>0&&i.lerp(new _(16775144),1-r(e+.013*Math.sin(52*s),.05,.109))),n==="tail"&&(i.lerp(new _(4206891),.91),i.lerp(new _(16774371),r(e,.965,1.035)))}},umka:{traits:"2994\u20132998. \u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u044B\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0442\u0451\u043C\u043D\u0430\u044F \u043E\u0431\u0432\u043E\u0434\u043A\u0430 \u043A\u0430\u0440\u0438\u0445 \u0433\u043B\u0430\u0437, \u043A\u0440\u0435\u043C\u043E\u0432\u044B\u0435 \u0449\u0451\u043A\u0438, \u0433\u0443\u0441\u0442\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0448\u0435\u0435.",skull:1.1,muzzle:1.04,length:1.025,earW:.95,earH:.83,earSpread:1.24,eyes:.98,chest:1.06,legs:1.02,body:1.03,iris:7685153,nose:2104606,photo:.45,ear:"prick",fur:1.1,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.04,.086);i.lerp(new _(4276028),.96);let c=1-r(e+.13*(a-.089),-.033,.036);i.lerp(new _(16050386),.99*c);let u=o(s/.055,(e-.018)/.087),h=o((a-.052)/.047,(e-.051)/.057);i.lerp(new _(13080677),l*Math.min(1,u+h)),i.lerp(new _(16047032),.9*l*o((a-.044)/.025,(e-.072)/.035));let d=o(s/(.01+.22*Math.max(e-.035,0)),(e-.119)/.076),m=o((a-.073)/.037,(e-.027-.16*(a-.073))/.024);i.lerp(new _(2104862),.99*l*Math.max(d,m)),i.lerp(new _(6444104),.78*o(s/.039,(t-.245)/.062)*r(e,-.05,.014))}if(n==="chin"&&i.lerp(new _(16050648),.92),n==="ear"&&(i.lerp(new _(12888455),.92),i.lerp(new _(6509129),.84*o((a-.143-.86*(e-.115))/.039,(e-.139)/.049))),n==="body"){let l=r(t,.238,.48),c=.39+.058*Math.sin(11*t);i.lerp(new _(2105122),.98),i.lerp(new _(15655630),.98*Math.max(1-r(e,c-.044,c+.063),l));let u=o((e-.539-.91*a)/.062,0)+.63*o((e-.686-.8*a)/.058,0);i.lerp(new _(2499877),Math.min(.97,u)*l)}n==="leg"&&(i.lerp(new _(15325370),.98),i.lerp(new _(2828327),.97*r(e,t>0?.48:.35,t>0?.64:.63))),n==="tail"&&(i.lerp(new _(2170656),.96),i.lerp(new _(15126443),.85*r(-t,.468,.642)*(1-r(e,.656,.81))))}},michael:{traits:"\u0412\u0438\u0434\u0435\u043E 4334, 46, 58 \u0438 61 \u0441. \u0428\u0438\u0440\u043E\u043A\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043F\u0430\u0440\u043D\u044B\u0435 \u0440\u044B\u0436\u0438\u0435 \u0431\u0440\u043E\u0432\u0438, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0435\u0434\u0430\u044F \u043A\u0430\u0439\u043C\u0430 \u0433\u0443\u0431.",skull:.98,muzzle:.95,length:1.13,earW:1.09,earH:1.02,earSpread:1.21,eyes:1.07,chest:.97,legs:1.03,body:1.04,iris:4728091,nose:1578522,photo:.63,ear:"prick",fur:1.23,paint(s,e,t,n,i,r,o){let a=Math.abs(s);if(n==="face"){let l=r(t,-.018,.084);i.lerp(new _(2236453),.96);let c=o((a-.047-.23*(e-.069))/.017,(e-.069)/.026),u=o((a-.114)/.05,(e+.054)/.044);i.lerp(new _(13999458),l*Math.min(1,1.25*c+1.18*u)),i.lerp(new _(1380885),.88*l*o((a-.073)/.035,(e-.028)/.024));let h=r(t,.178,.277)*(1-r(e,-.088,-.032));i.lerp(new _(13287863),.93*h);let d=o((s+.004)/(.011+.022*r(t,.201,.276)),(t-.264)/.036);i.lerp(new _(14729902),.93*d*r(e,-.035,.001))}if(n==="chin"&&i.lerp(new _(14143168),.95*r(t,.167,.236)),n==="ear"&&(i.lerp(new _(1644315),.97),i.lerp(new _(10385499),.94*o((a-.158-.71*(e-.132))/.044,(e-.163)/.075)*r(t,-.089,-.038))),n==="body"){i.lerp(new _(2170658),.98);let l=r(t,.313,.455)*(1-r(a,.06,.134));i.lerp(new _(14796450),.97*Math.max(l,1-r(e,.348,.43)))}if(n==="leg"){i.lerp(new _(2433316),.96);let l=t>0?.391:.346;i.lerp(new _(13080160),.98*(1-r(e+.015*Math.sin(42*s+53*t),l-.084,l+.062))),i.lerp(new _(15984598),1-r(e,.074,.148))}n==="tail"&&(i.lerp(new _(2367005),.93),i.lerp(new _(13804918),.91*r(-t,.51,.66)*(1-r(e,.82,1.02))))}}},Sf={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function Ef(s,e,t,n,i,r,o,a){let{joint:l,loft:c,ell:u,lidStrip:h}=s,{eye:d}=t,[m,g,v,p,f]=Sf[e.type],y=d.pivot.y,T=e.look?.eyes??1,M=new _(a?.iris??e.look.iris),A=a?.mask??((R,N,Z)=>e.face(R/e.width,N,Z)),w=l(d,i,y,o+.151),C=l(d,i,y,o+.155),L=l(d,i,y,o+.155);C.name="upperLid",L.name="lowerLid",w.name="pupil",Object.assign(t,{pupilBone:w,upper:C,lower:L,period:p,scan:f,s:n,scale:T,height:m});let x=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,v+7e-4,v+7e-4],[.1523,v,v],[.153,2e-4,2e-4]];c("z",x.map(([R,N,Z])=>[o+R,i,y,N,Z]),(R,N,Z,X,V,U)=>{let B=Math.round(U*8);if(!B)return A(R,N-r,Z-o);if(B<4)return new _(B===1?2169882:1512983);if(B===4)return M.clone().multiplyScalar(.25);if(B<7){let S=Math.atan2(V,X),O=1+.14*Math.sin(9*S)+.075*Math.cos(11*S+.7);return M.clone().multiplyScalar(O*(.82-.38*V)*(B===5?1:.74))}return new _(526089).lerp(new _(3160644),.33*Math.max(0,V))},(R,N,Z,X,V,U)=>[d,w,je.smoothstep(U,.29,.51)],24,1,-1,(R,N,Z,X)=>{let V=1-je.smoothstep(X,.25,.5);R[1]+=V*((R[0]-i)*n*g*.68-.004*Z*Math.abs(N)),R[2]-=(R[0]-i)*n*.44+.012*(1-je.smoothstep(X,.125,.29))*je.smoothstep(N*n,.6,.98)});let b=o+(e.look?0:.0058);u(d,i-.0046,y+.0053,b+.1485+n*.002,.0028,.00175,.001,new _(13228515),8),u(d,i+.004,y-.005,b+.1475-n*.0018,.00145,75e-5,65e-5,new _(8814452),6);for(let R of[1,-1]){let N=R>0?C:L,Z=R>0?.014:.01;h(12,5,R>0,(X,V)=>{let U=Math.max(0,1-X*X)**.81,B=i+X*(.023+.0024*V),S=y+(B-i)*n*g*.68+R*U*(Z*m+[0,.0016,.0036,.008,.016][V]),O=o+[.156,.157,.156,.154,.117][V]-.008*X*X-(B-i)*n*.44,k=A(B,S-r,O-o).clone();e.look?.paint(B,S-r,O-o,"face",k,je.smoothstep,(J,q)=>Math.exp(-J*J-q*q));let P=V<2?new _(R<0&&V===0?7492938:1446932):k.multiplyScalar([0,0,.32,.72,1][V]);return{p:[B,S,O],color:P,bind:[d,N,U*[1,.99,.9,.51,0][V]]}})}}var jg={justin:[.28,1.05,.04,1.59,.96,-1],belyash:[.05,0,0,1.19,.67,1],alfa:[.12,.24,-.02,1.45,.74,1],leya:[.31,.41,.01,1.68,.78,-1],klepa:[0,0,0,1.38,1.08,-1],alya:[0,0,0,1.16,1.15,1],skay:[.19,.4,-.01,1.43,.93,1],fiona:[0,0,0,1.69,1.04,-1],sanni:[.28,.97,-.34,1.58,1.1,1],ginger:[.15,.22,.02,1.37,.81,-1],mars:[.3,1.12,.15,1.71,.84,1],alma:[.23,.7,-.08,1.32,.89,-1],charlie:[.14,.36,-.03,1.42,.71,1],stanley:[.06,.12,-.06,1.35,.49,-1],simon:[.16,.45,-.04,1.34,1.05,1],freesia:[0,0,0,1.14,.68,-1],gelya:[0,0,0,1.2,.64,1],milly:[.19,.53,-.09,1.63,.74,-1],adel:[0,0,0,1.42,.73,1],dimon:[0,0,0,1.36,.84,-1],veterok:[.23,.81,-.14,1.62,1.14,-1],rudik:[.27,1.01,.13,1.73,1.19,1],roy:[.15,.47,.04,1.31,.7,-1],tolik:[.17,.41,.05,1.58,.65,1],vincent:[.07,0,0,1.28,1.02,1],shannon:[0,0,0,1.56,1.15,-1],ember:[0,0,0,1.19,1.08,1],gladiolus:[0,0,0,1.04,.56,1],johnny:[.27,1.08,.04,1.68,.98,-1],bublik:[0,0,0,1.5,1.06,-1],lilu:[.23,.21,0,1.52,1.12,1],judy:[.32,1.1,.38,1.87,.78,1],umka:[.055,.14,-.04,1.22,1.17,1],michael:[0,0,0,1.16,.97,-1]};function Af(s,e,t){let n=s(e,0,.812,.441+t-.014);return n.name="tongueTip",(i,r,o,a,l,c)=>[e,n,je.smoothstep(c,.42,.8)]}function Cf(s,e,t,n){let i=e.pivot;return s(e,i.x+t*(n?.024:.043),i.y+(n?.086:.029),i.z+(n?0:.044))}function Qg(s,e,t,n,i,r){let o=e(t,0,.596,.116);o.name="ribs",i.name="jaw",r.name="tongue";for(let{node:A,foldBone:w}of n)A.name="ear",w.name="earTip";let[a,l,c,u,h,d]=s.motion,{smoothstep:m,lerp:g}=je,v=r.children[0],p,f=0,y=0,T=u*3.1+d;function M(A,w,C,L,x,b,R,N,Z){let X=A.visit,V=A.pet||0,U=A.pickup||0,B=A.nap?.front||0,S=p===void 0?0:Math.min(.2,Math.max(0,w-p));p=w;let O=Math.max(A.moving?.65+.35*m(A.speed??1.5,1.3,3.8):0,V,.75*R,Z);f+=(O-f)*(1-Math.exp(-S*(O>f?5:1.05))),y+=((A.moving?1:0)-y)*(1-Math.exp(-S*12));let k=m(Math.sin(C*.76+u)+.28*Math.sin(C*1.41),-.81,-.22),P=X?.partLips||0,J=Math.max(f,m(a,.075,.22)*k,.68*P)*(1-B),q=g((.17+.115*u)*(1-.24*B),u*(.86+.25*f),J);T=(T+2*Kn*S*q*(1+.064*Math.sin(.93*C)))%(2*Kn);let he=(.5-.5*Math.cos(T+.17*Math.sin(T)))*(1-.43*J);o.scale.set(1+.036*he,1+.019*he,1),o.position.y=o.pivot.y-t.pivot.y+.0045*he;let K=Math.max(N,X?.close||0,B),j=Math.max(f,P),Y=g(1.07*a*k,Math.max(a,.104+.095*u),j)*(1+.096*Math.sin(T-.48))+.026*V;i.rotation.x=A.carry?.21:g(-.024+Y*(1-K),.24,U);let $=(A.carry?0:(1-m(U,0,.57))*(1-m(K,.06,.88)))*g(l,Math.max(.29+.346*u,l),j),z=m(i.rotation.x,.025,l>0&&l<.2?.042:.112),E=Math.sin(T-1.11),oe=y*Math.sin(4*Kn*b-.76),G=z*m($,0,.135),ue=(.824+.149*$+.013*E)*G;r.scale.set(G*(.85+.11*$),G*(.57+.32*$),ue),r.position.y=-.008+.003*$,r.rotation.x=-i.rotation.x*.175+.019*E,r.rotation.y=c*.78*$,v.rotation.set($*(.145+.11*E+.099*oe*f),$*(.65*c+.047*Math.sin(C*2.7)),$*(.37*c-.055*x));let re=1-(A.nap?.eyes||0);for(let{node:we,s:pe,foldBone:Me,pointed:Ye}of n){let Be=pe===d,F=Ye?.38:1,I=(X?.time??-1)-(Be?0:.124),ie=(X?.weight||0)*m(I,0,.18)*(1-m(I,.31,.78)),fe=(C+(Be?.07:0))%(4.1+u*1.2),me=m(fe,1.4,1.51)*(1-m(fe,1.51,1.83))*(Be?1:.32),ce=(ie+.63*me)*h*re,Re=4*Kn*b+(Be?0:.73),ge=y*F*h*re,Ie=.12*R+.19*V+.14*Z;we.rotation.set(.16*N-.1*L*re-.16*ce+.082*ge*Math.sin(Re),re*L*x*(pe*x>0?.23:.09)-pe*.11*ce,pe*((X?.ears||0)-Ie+.103*ce+.084*ge*Math.cos(Re))+(X?.listen||0)*(pe>0?1:.27)),Me.rotation.set(.19*ge*Math.sin(Re-1.06)+F*(.068*ce-.11*V),-.12*pe*ce,pe*(.13*ge*Math.cos(Re-.95)-.1*N-.08*Ie-.091*ce))}}return{pose:M,skin:(A,w,C)=>[t,o,m(C,-.24,.088)*(1-m(C,.23,.439))]}}function ex(s,e){return function(n,i,r){let{loft:o,joint:a,ell:l}=n,c=.928,u=.441,h=.302,d=[],m=[],g=U=>new _(U),v=je.smoothstep,p=(U,B)=>Math.exp(-U*U-B*B),f=g(16183783),y=g(2633267),T=g(1117714),M=g(13678488),A=s===3,w=s>=2,C=(U,B,S,O)=>[u+U,0,c+B,S,O],L=[[-.198,-.016,.005,.006],[-.17,-.017,.104,.116],[-.112,-.01,.161,.156],[-.047,-.008,.169,.162],[.014,-.006,.175,.156],[.061,-.008,.165,.139],[.094,-.009,.15,.121],[.123,-.01,.124,.097],[.148,-.014,.098,.073],[.169,-.025,.078,.061],[.205,-.039,.068,.054],[.248,-.051,.064,.053],[.276,-.056,.059,.049],[.296,-.054,.05,.043],[.306,-.056,.034,.033],[.311,-.055,.002,.003]];function x(U,B,S){let O=Math.abs(U),k=p((O-.071)/.049,(B-.058)/.031),P=v(B+.48*O+.003*Math.sin(183*U+49*S),.062,.104),J=(1-v(Math.abs(U-.004*Math.sin(33*B)),.003,.014))*v(B,.033,.1),q=Math.max(1-v(S,-.092,.047),P*(1-k),J),ee=p((O-.07)/.037,(B-.028-.27*(O-.07))/.023)*v(S,.055,.094);return f.clone().lerp(M,.6*p(O/.077,(B-.042)/.086)).lerp(y,q).lerp(T,Math.min(1,ee*1.19)).multiplyScalar((.54+.46*v(B,-.15,-.045))*(1-.64*v(S,.264,.307)*v(B,-.1,-.046)))}let b=(U,B,S)=>[(499+177*U+44*B)/1024,1-(476-44*U+177*B)/1280,S];o("z",L.map(U=>C(...U)),(U,B,S)=>x(U,B-c,S-u),r,[0,32,52,64][s],Math.min(s+1,3),.014,U=>{let B=U[0],S=Math.abs(B),O=U[1]-c,k=U[2]-u,P=p((S-.07)/.035,(O-.028)/.027),J=v(k,.042,.098),q=v(k,.13,.298);U[2]+=J*(.01*p((S-.07)/.045,(O-.063)/.021)-.009*P),U[1]-=.024*q+.019*v(-O,.055,.15)*(1-v(k,.08,.17)),U[1]+=.011*v(S,.065,.114)*(1-v(O,-.071,.019))*J,U[0]*=1-.21*v(-O,.018,.151)*(1-v(k,.086,.16))+.018*p((O+.018)/.031,(k-.084)/.052)+.075*p((O+.05)/.045,(k-.211)/.072);let ee=B/.14-.117*q,he=(.028-O)/.14+.32*q,K=J*(1-v(S,.112,.166))*(1-v(he,.38,.76))*(1-v(k,.211,.285))*v(Math.hypot((S-.07)/.03,(O-.028-.25*(S-.07))/.02),1.05,1.6);return b(ee,he,K)});let R=a(r,0,c-.069,u+.095),N=a(R,0,c-.077,u+.14),Z=i.motion?Af(a,N,h):N,X=g(2628384),V=(U,B,S,O=18,k)=>o("z",U.map(P=>C(...P)),B,S,O,2,0,k);V([[.083,-.06,.07,.042],[.132,-.068,.076,.04],[.18,-.099,.065,.028],[.246,-.129,.052,.022],[.278,-.142,.042,.017],[.289,-.14,.002,.003]],(U,B,S,O,k)=>X.clone().lerp(f,.57*v(-k,.55,1)),R),V([[.1,-.047,.074,.022],[.154,-.062,.078,.024],[.2,-.09,.07,.017],[.263,-.114,.056,.014],[.294,-.114,.039,.008],[.3,-.112,.002,.003]],X,r),V([[.105,-.061,.074,.021],[.157,-.072,.081,.036],[.201,-.085,.06,.034],[.251,-.115,.049,.03],[.278,-.119,.025,.022]],g(3151903),R),V([[.128,-.068,.021,.005],[.176,-.081,.043,.012],[.237,-.084,.041,.013],[.289,-.119,.037,.011],[.315,-.144,.032,.011],[.334,-.168,.03,.009],[.339,-.18,.023,.006],[.343,-.188,.013,.003],[.344,-.19,.001,.001]],(U,B,S,O,k,P)=>g(13662087).multiplyScalar((.12+.9*v(P,.45,.86))*(1-.29*Math.exp(-O*O*65)+.1*k)),Z,22,(U,B,S,O)=>{i.motion||(U[0]-=.058*v(O,.32,.94));let k=v(O,.46,1);U[1]+=(.007*B*B*O-.007*B*O)*(1-v(O,.81,1))-.007*S*k,U[2]+=.009*S*k-.003*Math.exp(-B*B*45)*(1-k)}),o("z",[[h-.042,-.052,.02,.014],[h-.022,-.054,.036,.027],[h,-.056,.037,.031],[h+.014,-.058,.032,.028],[h+.02,-.06,.023,.02],[h+.022,-.061,.001,.001]].map(U=>C(...U)),(U,B,S,O,k)=>g(2499625).multiplyScalar(.55+.55*k+.42*Math.abs(O)),r,w?32:20,2,-1,(U,B,S)=>(U[0]*=1+.17*S,U[2]-=.002*Math.exp(-B*B*68)*Math.max(0,-S),[(510+1280*U[0]+310*(-.056-U[1]+c))/1024,1-(636-320*U[0]+1270*(-.056-U[1]+c))/1280,.78]));for(let U of[-1,1]){if(l(r,U*.0155,c-.064,u+h+.019,.008,.006,.003,T,10),w){l(r,U*.014,c-.07,u+h+.02,.004,9e-4,.001,g(7564656),8);let q=g(13285785);o("y",[[c-.143,U*.051,u+.248,.001,.002],[c-.131,U*.054,u+.247,.004,.005],[c-.1,U*.054,u+.241,.006,.009]],q,r,10,2);for(let ee=0;ee<4;ee++)l(R,U*(.009+ee*.009),c-.12,u+.275-ee*.004,.004,.005,.004,q,8)}if(A)for(let q=0;q<6;q++){let ee=c-.064-.004*q,he=u+.244+.004*q;o("z",[[he-.084,U*(.142-.005*q),ee+.025-.011*q,12e-5,12e-5],[he-.025,U*.099,ee+.007-.004*q,43e-5,43e-5],[he,U*.061,ee,63e-5,63e-5]],g(q%2?5589059:15326930),r,5,3)}let B=U*.071,S=a(r,B,c+.028,u+.132);if(e)d.push({eye:S}),e(n,i,d.at(-1),U,B,c,u,{mask:x,iris:10077148});else{let q=a(S,B,c+.028,u+.15);d.push({eye:S,pupilBone:q});let ee=g(10077148);o("z",[[.109,.035,.025],[.13,.03,.018],[.144,.025,.016],[.149,.021,.014],[.152,.019,.0135],[.153,.016,.013],[.154,.014,.0125],[.155,.011,.011],[.156,.0059,.0059],[.157,.0052,.0052],[.158,2e-4,2e-4]].map(([K,j,se])=>[u+K,B,c+.028,j,se]),(K,j,se,Y,W,$)=>{let z=Math.round($*10);return z===0?x(K,j-c,se-u):z===1?g(4863795):z<6?W<0?g(2301473):T:z<9?ee.clone().multiplyScalar((z===6?.58:z===7?1:.72)*(.84-.52*W+.14*Math.cos(32*Y+11*W))):g(1187110)},(K,j,se,Y,W,$)=>[S,q,v($,.42,.8)],w?36:20,1,-1,(K,j,se,Y)=>{let W=1-v(Y,.28,.7),$=U*(K[0]-B);K[1]+=.23*$*W-.005*se*Math.abs(j)*W,K[2]-=$*.39+.001*j*j}),l(q,B-.003,c+.032,u+.158+U*.002,.0021,.0015,.001,g(16383231),8),A&&l(q,B+.006,c+.025,u+.156-U*.003,.001,7e-4,7e-4,g(10137523),6)}let O=a(r,U*.103,c+.09,u-.041),k=i.motion?Cf(a,O,U,!0):null;m.push({node:O,s:U,foldBone:k,pointed:!0});let P=k?(q,ee,he,K,j,se)=>[O,k,v(se,.55,.84)]:O;o("y",[[.054,.097,-.045,.055,.035],[.107,.11,-.04,.065,.041],[.16,.119,-.039,.062,.032],[.218,.13,-.042,.042,.027],[.263,.141,-.043,.021,.015],[.272,.142,-.043,.008,.006],[.273,.143,-.045,.001,.002]].map(([q,ee,he,K,j])=>[c+q*.922,U*ee*.948,u+he,K*1.04,j]),(q,ee,he,K,j,se)=>{let Y=v(-j,.32,.92)*(1-v(se,.54,.91));return g(10851457).lerp(f,(1-Math.abs(K))*.58).lerp(g(4532770),Y)},P,w?32:18,s+1,.017,(q,ee,he,K)=>(q[2]-=.023*Math.max(0,-he)*(1-ee*ee)*Math.sin(K*Math.PI),q[0]+=U*.004*K*(U===1?1:-1),b(q[0]/.14,(.028+c-q[1])/.14,v(-he,.12,.65)*(1-v(K,.54,.78))*.88)))}if(w){let U=[r.parent,r,.37],B=g(4995117),S=g(9201210);o("y",[[.754,0,.332,.183,.212],[.759,0,.332,.185,.215],[.782,0,.337,.182,.208],[.786,0,.337,.179,.205]],(O,k,P,J,q,ee)=>ee<.22||ee>.78?S:B,U,48,1,0,O=>{O[1]-=.033*v(O[2],.32,.52)}),l(U,.024,.732,.546,.012,.014,.005,S),l(U,.024,.708,.546,.018,.018,.004,S,18)}return{jaw:R,tongue:N,eyes:d,ears:m}}}function tx(s,e){let t=new Ls({vertexColors:!0,side:Gt,map:wf(),specular:3420728,shininess:39});return t.customProgramCacheKey=()=>"sanni-"+s,t.onBeforeCompile=n=>{let i=`varying vec3 dogUV; varying vec3 coatData;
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
    specularStrength*=coatData.x<0.0?1.6:coatData.x>0.5?0.035:0.14;`)},t}function nx(s,e){let t=s.geometry,n=t.attributes,i=n.position,r=n.color,o=n.coatSurface,a=s.skeleton.bones,l=je.smoothstep,c=new _(1909030),u=new _(16381161),h=new _;for(let d=0;d<i.count;d++){let m=a[n.skinIndex.getX(d)],g=i.getX(d),v=i.getY(d),p=i.getZ(d);if(o.getX(d)<.5)continue;if(o.getZ(d)===1){let T=m===a[1]?.28:.58,M=A=>(i.array[3*d-3+A]+i.array[3*d+3+A])*.5;i.setXYZ(d,M(0)*(1-T)+T*g,M(1)*(1-T)+T*v,M(2)*(1-T)+T*p)}if(m.pivot?.z===-.415){let T=l(v,.906,1.06)*l(p,-.668,-.46);h.copy(c).lerp(u,T),r.setXYZ(d,h.r,h.g,h.b)}if(m!==a[1])continue;if(e>1&&v<.83&&v>.37&&p>.386){let T=l(p,.386,.485)*l(v,.37,.53)*(1-l(v,.67,.78));n.portrait.setXYZ(d,.431+g*1.07,1-(.787+(.609-v)*.77),T*.9)}let f=l(p,.286,.474)*(1-l(Math.abs(g),.086,.2)),y=1-l(Math.abs(v-.678-.54*Math.abs(g)),.008,.032);h.copy(u).lerp(c,l(v+.015*Math.sin(48*p+17*g),.43,.633)*(1-f*.99*(1-y*.89))),h.multiplyScalar((.6+.4*l(.84-v,.04,.16))*(.92+.08*Math.sin(40*g+17*p))),r.setXYZ(d,h.r,h.g,h.b)}if(e===1){t.setIndex(Array.from(t.index.array.subarray(0,t.userData.smoothCount)));return}e===3&&Rf(s)}function Rf(s,e=1,t=4300){let n=s.geometry,i=n.attributes,r=i.position,o=i.coatSurface,a=s.skeleton.bones,l=Object.fromEntries(Object.entries(i).map(([p,f])=>[p,Array.from(f.array)])),c=Array.from(n.index.array),u=Wc(t),h=new H,d=new H,m=new H;function g(p,f,y,T,M=1){let A=l.position.length/3;h.fromBufferAttribute(i.normal,p),d.copy(T).normalize(),m.crossVectors(d,h).normalize();for(let w of[-1,0,1]){for(let[L,x]of Object.entries(i))for(let b=0;b<x.itemSize;b++)l[L].push(x.array[p*x.itemSize+b]);let C=l.position.length-3;for(let L=0;L<3;L++)l.position[C+L]+=w?w*y*m.getComponent(L):f*d.getComponent(L),l.color[C+L]*=M*(w?.84:1.19);l.coatSurface[C+1]=w,l.coatSurface[C+2]=w?0:1,l.uv[l.uv.length-1]-=w?0:.034}c.push(A,A+1,A+2)}let v=new H;for(let p=0;p<r.count;p++){if(o.getX(p)<.5||o.getZ(p)||o.getY(p))continue;let f=r.getX(p),y=r.getY(p),T=r.getZ(p),M=a[i.skinIndex.getX(p)],A=M===a[2]&&Math.abs(f)>.096&&T<.56,w=M===a[1]&&y>.52,C=M.parent===a[2]&&M.pivot.y>1,L=M.pivot?.z===-.415;if(!(!A&&!w&&!C&&!L)&&!(w&&T<.14||A&&T<.31))for(let x=0;x<(C||w?2:3);x++)v.set(f*(C?1.8:4.7)+u()*.42-.21,C?.85:A?(y-.95)*6-.24:-.94,u()*.58-.41),L&&v.set(f*7,1,u()-.6),g(p,e*(C?.008:A?.014:.034)*(.51+u()*.81),22e-5+u()*39e-5,v,.69+u()*.56)}for(let[p,f]of Object.entries(i))n.setAttribute(p,new It(new f.array.constructor(l[p]),f.itemSize));n.setIndex(c)}function ix(s,e){let t=je.smoothstep,n=(i,r)=>Math.exp(-i*i-r*r);return(i,r,o,a,l)=>{let c=o.isBone?o:o[0],u=e[2],h=e[3],[d,m,g]=i,v=Math.abs(d),p=m-.928,f=g-.441,y=r.clone(),T=c.parent===u&&c!==h&&c.pivot.y>1||c.parent?.parent===u&&c.parent.pivot.y>1,M=c.parent===u&&c!==h&&!T?c:!T&&c.parent?.parent===u&&c.parent!==h?c.parent:null;if(M)return a===0&&(i[2]+=.0058),i[0]=M.pivot.x+(d-M.pivot.x)*s.eyes,i[1]=M.pivot.y+(m-M.pivot.y)*s.eyes,y;if(c===u||c===h||c.parent===h){let A=t(f,.137,.218),w=1+(s.skull-1)*(1-t(f,.045,.112));i[0]*=w+(s.muzzle*.93-w)*A,i[1]-=.013*t(f,.152,.298),c===h&&(i[0]*=.86),c===u&&a===0&&p<-.042&&(i[0]*=.9),c===u&&a<0&&(i[0]*=.89,i[1]=.887+(m-.9)*1.06),c===u&&a===0&&f>.268&&p>-.04&&(i[0]*=.89),c===u&&a>0&&(i[0]*=1-.102*t(-p,.022,.13)*(1-A)),c.parent===h&&(i[0]*=.81,i[0]-=.016*t(f,.2,.34),i[1]-=.014*t(f,.21,.33),y.multiplyScalar(.24+.67*t(f,.22,.33))),a>0&&(s.paint(d,p,f,c===h?"chin":"face",y,t,n),y.multiplyScalar((.57+.43*t(p,-.148,-.064))*(1-.46*n((v-.073)/.037,(p-.027)/.026)*t(f,.05,.101))),l&&(l[2]*=s.photo))}else if(T&&a>0)s.paint(d,p,f,"ear",y,t,n),s.ear==="prick"&&y.multiplyScalar(.86+.14*Math.sin(74*d+12*p));else if(c===e[1]||c.pivot?.z===-.415){let A=c!==e[1];!A&&a>0&&(i[0]*=1+(s.chest-1)*t(g,-.12,.14)),a>0&&(s.paint(d,m,g,A?"tail":"body",y,t,n),y.multiplyScalar(1-.48*n((m-.79)/.097,(g-.46)/.14)))}else!T&&(a>0||m>.03)&&s.paint(d,m,g,"leg",y,t,n);return y}}function sx(s,e){return s<(e===3?2.12:e===2?1.94:2)?3:s<=(e===1?7.85:e?8.15:8)?2:1}var rx={looks:{...qg,...Yg,...Zg,...Jg,...$g,...Kg,sanni:{traits:"\u0413\u043E\u043B\u0443\u0431\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0431\u0435\u043B\u044B\u0435 \u0449\u0451\u043A\u0438, \u0443\u0437\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443.",photo:1}},prepare(s){if(!s.portrait||(s.motion=jg[s.type],s.type==="sanni"))return;let e=this.looks[s.type];if(!e)throw Error("\u041D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F "+s.type);s.look=e,s.hair*=e.fur,s.ear=e.ear,s.nose=.15+(s.nose-.15)*e.length},material(s){let e=s.portrait&&bf["dog"+s.portrait[2]];if(!e||s.look?.photo===0)return Gc({...s,portrait:null});let t=new Pt(e);return t.colorSpace=Ut,t.needsUpdate=!0,tx(3,t)},levels(s,e){let t=s.geometry,n=t.index.count;e.type==="sanni"?nx(s,3):Rf(s,Math.min(1.48,e.hair/.036),e.portrait?.[2]||211);let i=t.index.count,r=t.userData.far,o=new t.index.array.constructor(i+r.length);o.set(t.index.array),o.set(r,i),t.setIndex(new It(o,1)),delete t.userData.far;let a=s.material,l=Gc({...e,portrait:null}),c=[null,[i,r.length],[0,n],[0,i]];return u=>{let h=sx(u,s.userData.level);return h===s.userData.level?!1:(s.userData.level=h,t.setDrawRange(...c[h]),s.material=h===1?l:a,!0)}}},ox={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function If(s,e=0){let t=rx,n=Tf.find(O=>O[3]===s);if(!n)throw Error("\u041D\u0435\u0442 \u0441\u043E\u0431\u0430\u043A\u0438 \u0432 \u0441\u0445\u0435\u043C\u0435: "+s);let i={portrait:n,look:Hc[n[1]]},r=Wg(i,e);t&&t.prepare(r);let o=Gg(r.look,!!t),{root:a,joint:l,ell:c,loft:u}=o,{type:h,build:d,hair:m,dark:g,pale:v,tan:p,coat:f}=r,y=l(a,0,.59,-.302),T=l(y,0,.928,.441),{ears:M,eyes:A,jaw:w,tongue:C}=(t&&h==="sanni"?ex(3,Ef):Xg)(o,r,T),L=r.motion?Qg(r,l,y,M,w,C):null;i.mouthAnchor=new _t,i.mouthAnchor.position.set(0,-.123,r.nose*.965),T.add(i.mouthAnchor);let x=(O,k,P)=>je.smoothstep(O,k,P);u("z",(h==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([O,k,P,J])=>[O,0,k,P*d,J]),f,L?.skin??y,24,2,m);let R=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],N=h==="alma"||h==="justin"||h==="milly"?1.14:h==="skay"||h==="tolik"?1.09:1;if(u("y",R.map(([O,k,P,J])=>[O,0,k,P*d*N,J]),f,(O,k)=>[y,T,x(k,.726,.948)],24,2,m*1.35),["ice","charlie","tolik","pirate"].includes(h)||i.i<0||r.marks.includes("tanPoints")){let O=r.marks.includes("tanPoints")?624775:h==="ice"?12134444:h==="charlie"?3815731:h==="tolik"?4278131:3690832;u("y",[[.787,0,.337,.157*d,.185],[.793,0,.337,.161*d,.19],[.827,0,.35,.157*d,.181],[.832,0,.35,.15*d,.172]],(k,P,J,q,ee)=>h==="tolik"&&Math.cos(14*Math.atan2(q,ee))>Math.abs(P-.809)*47?new _(11375211):new _(O),[y,T,.35],24,1),h==="ice"&&u("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new _(O),[y,T,.35],10,1),(h==="tolik"||h==="pirate")&&c(y,0,.771,.533,.026,.032,.006,new _(13151859))}let Z=l(y,0,.705,-.415),X=r.marks.includes("curl")||["leya","sanni","kira"].includes(h)||h==="ginger"||h==="ice"||h==="snow",V={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[h]??(X?1.49:1),U=ox[h]??(h==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:h==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:h==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:h==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:X?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);u("z",U.map(([O,k,P])=>[-O,0,k,P*V,P*V]),(O,k,P,J,q,ee)=>ee>.8&&h==="pepper"?v:g,Z,14,2,m*1.45);let B=[];for(let O of[-1,1])for(let k of[!0,!1]){let P=O*(k?.102:.111)*d,J=k?.263:-.317,q=l(a,P,.318,J),ee=l(a,P,.052,J),he=k?l(a,P,.052,J):ee,K=k?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],j=(W,$,z)=>{if(r.marks.includes("tanPoints"))return v.clone().lerp(f(W,$,z),x($,k?.163:.135,k?.294:.268));let E=h==="mars"?k?.076:.04:h==="justin"?.39:.255;return(r.black&&h!=="mars"?p:v).clone().lerp(f(W,$,z),x($,E-.035,E+.075))};u("y",K.map(([W,$,z,E])=>[W,P,J+$,z,E]),j,(W,$)=>$<.3?[he,q,x($,.064,.305)]:[q,y,x($,.3,.565)],14,2,m*.47);let se=j(P,.04,J);c(ee,P,.048,J+.015,.053,.044,.071,se);let Y=h==="skay"||r.marks.includes("toes")?new _(15656923):se;for(let W=-1;W<=1;W++)c(ee,P+W*.029,.032,J+.064-.01*Math.abs(W),.024,.029,.045,Y,8),c(ee,P+W*.029,.021,J+.102-.01*Math.abs(W),.009,.008,.015,new _(4472632),6);B.push({front:k,s:O,knee:q,paw:ee,wrist:he,x:P,z:J})}let S=o.finish(t?t.material(r):Gc(r),e*81+323);return t.levels(S,r)(1),S.userData.resident=s,{mesh:S,body:y,head:T,tail:Z,ears:M,eyes:A,jaw:w,tongue:C,legs:B,P:r}}var Fe=je.smoothstep,tt=je.lerp,ht=(s,e,t)=>Math.sin(Math.PI*Fe(s,e,t)),{sin:jn,cos:Vr,max:Xc,PI:Pf}=Math;function hl({root:s,shadow:e},t,n=1.57){let i=If(t),r=i.mesh;r.frustumCulled=!1,r.castShadow=!0,r.scale.setScalar(n),s.add(r);let o=e(s,0,.04,0,1.08*n,2.1*n),a=r.material,l=a.onBeforeCompile;a.onBeforeCompile=h=>{l(h),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0 - clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.0);
      outgoingLight += vec3(.34,.17,.072) * edge * smoothstep(-.35,.8,normal.y);
      #include <opaque_fragment>
    `)},a.customProgramCacheKey=()=>"kennel-coat-"+t;let c=new H;function u(h,{x:d,z:m,y:g=.04,yaw:v=0,run:p=0,hop:f=0,sleep:y=0,reach:T=0,shake:M=0,joy:A=0,tilt:w=0,look:C=0,dip:L=0,carry:x=0,phase:b=0}){let R=1-y,N=jn(h*(2.5-.85*y)+b),Z=h*13+b,X=ht((h+b*2)%12,7.9,9.3)*(1-p)*R,V=p*.057*Math.abs(jn(Z)),U=f+V;r.position.set(d,g+U,m),r.rotation.y=v,o.visible=r.visible,o.position.set(d,g+.008,m),o.rotation.z=v,o.material.opacity=.66-.48*Math.min(1,U*2),i.body.position.y=.59+.011*N-.338*y-.12*L,i.body.rotation.x=.114*X-.14*T-.24*f+.036*p*jn(Z*2)+.246*y+.32*L,i.body.rotation.z=.123*M+.054*y,i.head.rotation.set(-.11+.05*jn(2*h)-.19*A-.21*f+.36*X+.54*y+.43*L,C*R+.14*jn(h*1.41+b)*(1-p)*R+.33*M+.38*y,.075*Vr(h*1.46+b)+.28*T+.124*M+.18*y+w),i.tail.rotation.y=(.46+.47*A+.33*p)*jn(h*6.9+b)*R-.74*y,i.tail.rotation.x=.17*Vr(h*4.6)*R-.72*y,i.jaw.rotation.x=(.131+.036*jn(h*6)+A*.125+.18*x)*R,i.tongue.rotation.x=-i.jaw.rotation.x*.33;for(let{s:B,node:S}of i.ears)S.rotation.z=B*(.084+.072*Vr(h*5+b)+f*.49+.28*y+.18*p*jn(Z));for(let{eye:B}of i.eyes)B.scale.y=1-.96*Xc(y,Math.pow(Xc(0,Vr(h*1.63+.8+b)),170));for(let{front:B,s:S,knee:O,paw:k,wrist:P,x:J,z:q}of i.legs){let ee=Z+(S<0?Pf:0)+(B?0:Pf*.81),he=B&&S>0?T*.32:0,K=f*(B?.39:.18)+he+p*.153*Xc(0,jn(ee)),j=p*.186*Vr(ee)+he*.74+y*(B?.31:.21);k.position.set(J*(1+y*.64),.052+K,q+j),P.position.copy(k.position),O.position.set(J*(1+y*.88),.318+K*.45-.188*y-.067*L,q+.51*j-(B?1:-1)*K*.32+(B?-.11:-.09)*y),k.rotation.x=f*(B?-.52:.75)}c.set(0,-.116,i.P.nose+.045),i.head.localToWorld(c)}return{...i,pose:u,mouth:c,contact:o}}function ul({root:s,group:e,slab:t,oval:n},i,r){let o=e(s,i,.195,r);o.name="bed",t(o,11942710,0,.107,0,2.77,.212,1.38),t(o,16767903,0,.209,0,2.57,.108,1.22);for(let a of[-1,1])n(o,13190966,a*1.24,.264,0,.155,.184,.692),t(o,15033400,a*1.08,.264,0,.119,.024,1.12);n(o,13190966,0,.251,-.546,1.271,.192,.14);for(let a=0;a<9;a++)t(o,16762743,(a-4)*.269,.109,.692,.112,.036,.023);return o}function Lf(s,e,t,n){let i=new Map(e.map(f=>[f.node,f])),r=new Er(new Zt).attributes.position,o=[],a=new Map,l=new H,c=new Lt({color:n?12240851:8950939,opacity:.24,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:1});for(let{p:f,geo:y,rows:T}of t.values()){let M=i.get(f);if(M){f.updateMatrix(),a.has(y)||a.set(y,[]);for(let[A]of T){let w=f.matrix.clone().multiply(A);if(a.get(y).push({end:M.b,matrix:w}),y.type!=="BoxGeometry"&&y.type!=="RoundedBoxGeometry")continue;let C=[];for(let L=0;L<r.count;L++)l.fromBufferAttribute(r,L).applyMatrix4(w),C.push(l.x,l.y,l.z);o.push({end:M.b,points:C})}}}let u=(f,y)=>y.end-f.end,h=new ft;h.setAttribute("position",new $e(o.sort(u).flatMap(f=>f.points),3));let d=new Mr(h,new Ps({color:n?15199730:4674397,opacity:.57,transparent:!0,depthWrite:!1}));d.renderOrder=1,s.add(d);let m=[];for(let[f,y]of a){let T=new Ui(f,c,y.length);y.sort(u).forEach(({matrix:M},A)=>T.setMatrixAt(A,M)),T.frustumCulled=!1,s.add(T),m.push({mesh:T,rows:y})}function g(f,y){let T=f.findIndex(M=>M.end<=y);return T===-1?f.length:T}let v;function p(f){if(f!==v){v=f,h.setDrawRange(0,g(o,f)*r.count),d.visible=h.drawRange.count>0;for(let{mesh:y,rows:T}of m)y.count=g(T,f),y.visible=y.count>0}}return{update:p,outline:d,groups:m}}function Df(s){let t=new ft,n=[],i=[],r=new $e(new Float32Array(294),3),o=new _(2228141),a=new _(11305471);for(let c=0;c<=48;c++){let u=c/48,h=o.clone().lerp(a,u*u);n.push(h.r,h.g,h.b,Math.sin(Math.PI*u),h.r,h.g,h.b,0);let d=c*2;c<48&&i.push(d,d+1,d+2,d+2,d+1,d+3)}t.setAttribute("position",r),t.setAttribute("color",new $e(n,4)),t.setIndex(i);let l=new vt(t,new Lt({vertexColors:!0,transparent:!0,side:Gt,depthWrite:!1,blending:Zn}));return l.frustumCulled=!1,l.name="aurora",s.add(l),(c,u)=>{if(l.visible=u>0,!!l.visible){l.material.opacity=u;for(let h=0;h<=48;h++){let d=h/48,m=d*6.86-3.43,g=.52+.08*Math.cos(8*d+c),v=Math.sin(Math.PI*d),p=4.03+v*(.81+.27*Math.sin(12*d+1.1*c));r.setXYZ(h*2,m,p,g),r.setXYZ(h*2+1,m+.12,p+.26+v*(.68+.21*Math.sin(24*d+c)),g)}r.needsUpdate=!0}}}var{PI:Hr,sin:sn,cos:wn,sqrt:Uf}=Math,Nf=2*Hr,Nn=(...s)=>new H(...s);function Ff({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,cone:c,rock:u,rand:h,moving:d,wood:m,winter:g,yard:v}){let p=e(s),f=e(p);p.name="horizon",f.rotation.x=-Math.atan((v?6.62:5.06)/13);let y=e(f,0,0,-10),T=m?6.43:v?6.23:6.16,M=1.69,A=T-M,w=g?1053757:m?6303822:1397610,C=g?1528699:m?16286032:5611420,L=g?4295087:m?16760405:16765588,x=g?1454674:m?6895179:1196889,b=[],R=[],N=[],Z=96;for(let[P,J]of[0,.38,.72,.92,.975,.994,1].entries())for(let q=0;q<Z;q++){let ee=q*Nf/Z,he=J*wn(ee),K=J*sn(ee);b.push(A*he,M+A*K*(K<0?.54:1),0);let j=new _(L).lerp(new _(C),Math.min(1,J+.23*K));if(j.lerp(new _(w),Math.max(0,K)).lerp(new _(x),Math.max(0,-K)),j.lerp(new _(g?11131391:16767636),P===5?.18:P===6?.87:0),R.push(j.r,j.g,j.b),P){let se=(P-1)*Z+q,Y=(P-1)*Z+(q+1)%Z;N.push(se,se+Z,Y+Z,se,Y+Z,Y)}}let X=new ft;X.setAttribute("position",new $e(b,3)),X.setAttribute("color",new $e(R,3)),X.setIndex(N),y.add(new vt(X,new Lt({vertexColors:!0})));let V=m?-2.29:g?1.26:2.01,U=m?4.66:g?5.25:4.97;if(i(y,g?16773576:16771743,V,U,.28,.54,.54,.04,0,0,0,!0),l(y,V,U,.35,3.54,g?10280703:16756798),g){let P=Df(y);d.push((J,q,ee,he,K,j)=>{P(J,.38+.1*j+.084*sn(J*.9)+.43*Math.max(K?.67:0,ee,q))})}for(let P=0;P<104;P++){let J=Hr*h(),q=Uf(h())*.978,ee=wn(J)*q*A,he=M+sn(J)*q*A,K=P%9===0?.045:.012+h()*.015;if(P%9===0)for(let j of[0,Hr/2])i(y,16774333,ee,he,.68,K*.42,K*2.35,.012,0,0,j,!0);else i(y,16773581,ee,he,.68,K,K,.01,0,0,0,!0)}for(let P=0;P<2;P++){let J=1+P*1.45;for(let q=-5;q<=5;q++){let ee=q*.72,he=M+Uf(A*A-ee*ee),K=Math.min(he-.92,3.15+.41*wn(q*1.52+P)+h()*.72-.76*P),j=P?x:g?3499148:m?11359825:3372917;i(y,j,ee,K-1.6,J,.9,1.6,.33,0,0,0,!0);for(let se=0;se<4;se++){let Y=.24+h()*.46;t(y,c,j,ee+se*.18-.27,K-.08,J+.13,Y*.26,Y,Y*.3,0,0,0,!0)}}}let B=16767865,S=14806271;function O(P,J,q,ee){n(y,ee,P,J+.34*q,2.88,.91*q,.68*q,.59*q);for(let he of[-1,1])n(y,g?S:7417930,P+he*.265*q,J+.803*q,2.88,.73*q,.115*q,.88*q,0,0,-he*.588),n(y,B,P+he*.228*q,J+.36*q,2.88+.311*q,.196*q,.291*q,.048*q,0,0,0,!0);a(y,ee,Nn(P,J+.67*q,2.88),Nn(P,J+.888*q,2.88),.288),n(y,7616326,P+.311*q,J+.92*q,2.86,.159*q,.405*q,.162*q),l(y,P,J+.35*q,2.93+q*.322,q*1.33,16753194)}(g?[[-3.13,3.01,.92],[-2.31,3.35,.65],[-1.55,3.06,1.02],[-.7,3.09,.73],[.12,3,.62],[1.11,3.46,.92],[1.98,3.21,.68],[2.98,3.01,1.03]]:[[-3.23,2.65,.83],[-2.46,2.59,.66],[1.18,2.71,.78],[2,2.8,.85],[3.07,2.76,.86]]).forEach(([P,J,q],ee)=>O(P,J,q,[11293509,3310722,8469058,3563897][ee%4]));for(let P=0;P<43;P++){let J=P*.195-4.1,q=.33+h()*.51;t(y,c,P%2?1655898:1925739,J,2.49+.36*wn(P*.45),3.54,q*.28,q,q*.28)}if(v){let P=e(y,-1.34,4.87,2.9);P.name="balloon";for(let J=0;J<12;J++){let q=J*Nf/12;i(P,[14891335,16758596,16772320,2533028][J%4],.34*wn(q),0,.34*sn(q),.28,.701,.28)}r(P,15091266,0,-.55,0,.306,.23,.306);for(let J of[-1,1])a(P,5121841,Nn(J*.266,-.63,0),Nn(J*.149,-1,0),.02);o(P,12151347,0,-1.076,0,.424,.27,.39),n(P,B,0,-.968,0,.48,.058,.427),l(P,0,-.72,.05,.64,16752418),d.push((J,q,ee)=>{P.position.set(-1.32+.67*sn(J*.45),4.97+.16*wn(J*.81)+.19*ee,2.9),P.rotation.set(.05*wn(J),J*.48,.094*sn(J*1.12)+.19*q)})}else if(g){let P=e(y,0,4.54,3.55);P.name="sleigh";for(let q of[-1,1]){let ee=q*.204;a(P,B,Nn(-.69,0,ee),Nn(.63,0,ee),.038),a(P,B,Nn(.63,0,ee),Nn(.8,.158,ee),.038);for(let he of[-.42,.42])a(P,B,Nn(he,0,ee),Nn(he,.19,ee),.035)}o(P,14826038,0,.22,0,1.17,.23,.59),o(P,16141884,-.548,.39,0,.165,.586,.56,0,0,.23);for(let q of[-1,1])n(P,q<0?2272928:16747056,q*.22,.493,0,.39,.39,.388),n(P,B,q*.22,.502,0,.084,.423,.406);l(P,.59,.403,0,.92,16759100);let J=e(P);for(let q=0;q<28;q++){let ee=h()*.04+.013;i(J,B,-.72-q*.05,h()*.26-.03,h()*.28,ee,ee,ee,0,0,0,!0)}d.push((q,ee,he,K)=>{let j=2.92*sn(.49*q);P.position.set(j,5.02-.089*j*j+.1*sn(3*q)+.18*he,3.55),P.rotation.y=.5*Hr*(1-Math.tanh(5*wn(.49*q))),P.rotation.z=-.16*j*wn(.49*q)+.083*sn(3*q),P.scale.setScalar(.81+.1*he),J.rotation.z=.09*sn(q*6)+.14*he*sn(5*K)})}else for(let[P,J,q]of[[-2.95,3.77,.91],[-1.68,3.89,.63]]){t(y,c,16765067,P,J-.66,3.36,.41*q,2.03,.39*q);let ee=e(y,P,J,3.77);ee.name="windmill";for(let he=0;he<4;he++){let K=he*Hr/2;n(ee,16771793,.497*wn(K)*q,.497*sn(K)*q,0,.84*q,.174*q,.061*q,0,0,K),n(ee,14763056,.782*wn(K)*q,.782*sn(K)*q,.034*q,.055*q,.17*q,.01*q,0,0,K)}i(ee,12273455,0,0,.05,.14*q,.14*q,.117*q),d.push(he=>{ee.rotation.z=he*q*.84})}return P=>{p.rotation.y=P}}var Gs=(...s)=>new H(...s),{PI:Gr,sin:Jt,cos:Zi}=Math;function Of({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,rock:c,rings:u,rand:h,moving:d}){r(s,2131328,-3.48,.053,.87,.943,.12,1.55),r(s,4442828,-3.48,.116,.87,.848,.028,1.422);for(let w=0;w<32;w++){let C=2*Gr*w/32;t(s,c,[15842433,13862740,16766109][w%3],-3.48+.927*Zi(C),.12,.87+1.49*Jt(C),.157,.101+.07*h(),.173,C)}for(let[w,C]of[[-.42,-.75],[-.64,-.26],[.44,.78],[.12,.98]]){r(s,4425827,-3.48+w,.141,.87+C,.182,.032,.205);for(let L=0;L<5;L++){let x=L*Gr*.4;i(s,16753834,-3.48+w+.061*Zi(x),.19,.87+C+.061*Jt(x),.054,.08,.054)}i(s,16761419,-3.48+w,.227,.87+C,.051,.056,.055)}let y=e(s,-3.48,.14,.87);y.name="duck",i(y,16761419,0,.135,0,.206,.179,.28),i(y,16768853,0,.366,.154,.172,.181,.172),i(y,16741403,0,.328,.315,.115,.057,.12);for(let w of[-1,1])i(y,1385272,w*.106,.396,.275,.032,.036,.026),i(y,16771968,w*.161,.167,-.027,.073,.088,.192);let T=e(s,-3.48,.154,.87);for(let w of[.32,.474])t(T,u,12253946,0,0,0,w,w*1.14,.091,Gr/2,0,0,!0);d.push((w,C,L)=>{y.position.set(-3.48+.29*Zi(w*1.36),.138+.032*Jt(3*w),.87+.53*Jt(w*1.36)),y.rotation.y=Math.atan2(-.29*Jt(w*1.36),.53*Zi(w*1.36)),y.rotation.x=.066*Jt(5*w)+L*.2,T.position.set(y.position.x,.154,y.position.z),T.scale.setScalar(.78+.14*Jt(w*3)+C*.27)});let M=e(s,3.54,.02,.28);M.rotation.y=-.23;for(let w of[-1,1]){for(let C of[-1,1])a(M,10836274,Gs(w*.69,0,C*.69),Gs(w*.69,2.38,0),.09),r(M,3560025,w*.69,.09,C*.66,.144,.186,.144);n(M,10836274,w*.69,.77,0,.094,.132,.962)}o(M,10836274,0,2.41,0,1.93,.18,.224);for(let w=0;w<17;w++){let C=(w-8)*.111;t(M,c,w%2?6071901:4425827,C,2.53+.049*Jt(w),.04,.159,.151,.194),w%3===0&&i(M,w%2?16740465:16761419,C,2.518,.19,.107,.099,.085)}let A=e(M,0,2.323,0);A.name="swing";for(let w of[-1,1]){for(let C of[-1,1])a(A,16765834,Gs(w*.483,0,0),Gs(w*.483,-1.69,C*.201),.024);n(A,10836274,w*.46,-1.51,-.22,.079,.55,.09)}o(A,16143680,0,-1.688,0,1.127,.138,.562),o(A,16751448,0,-1.343,-.208,1.13,.185,.111),d.push((w,C,L)=>{A.rotation.x=(.31+L*.19+C*.08)*Jt(2.31*w)});for(let w=0;w<3;w++){let C=e(s),L=[-1,1].map(x=>{let b=e(C);return i(b,[16746805,16765009,4781522][w],x*.114,0,.02,.123,.039,.127),i(b,16773283,x*.093,0,-.109,.089,.03,.082),b});d.push((x,b,R)=>{let N=x*(.84+w*.12)+w*2.7;C.position.set(2.79*Zi(N),2.17+.59*Jt(N*2)+R*.48,2.52+.47*Jt(N)),C.rotation.y=-N,L[0].rotation.z=.58+.92*Jt(14*x+w),L[1].rotation.z=-L[0].rotation.z})}for(let w=0;w<14;w++){let C=w*Gr/13,L=4.57*Zi(C),x=3.63*Jt(C);for(let R=0;R<5;R++){let N=.128*(R-2);i(s,R%2?4425827:8698177,L+N,.171,x,.062,.28,.064,0,0,-N*2)}let b=.38+.21*h();a(s,4425827,Gs(L,.04,x),Gs(L,b,x),.023);for(let R=0;R<6;R++){let N=Gr*R/3;i(s,[16737628,16770758,16758837][w%3],L+.108*Zi(N),b+.108*Jt(N),x,.083,.089,.054)}i(s,16761419,L,b,x+.064,.082,.084,.061,0,0,0,!0),w%2===0&&l(s,L,b,x+.091,.646,16757566)}return{duck:y,waves:T,swing:A,balloon:s.getObjectByName("balloon")}}var ax=(...s)=>new H(...s),{PI:Qn,sin:Ji,cos:qc,atan2:lx}=Math;function Bf({root:s,group:e,place:t,box:n,oval:i,pipe:r,slab:o,beam:a,glow:l,moving:c,rock:u}){let y=(X,V=0,U=.119)=>ax((4.62+V)*qc(X),U,(3.92+V)*Ji(X)),T=X=>lx(-3.92*qc(X),-4.62*Ji(X));for(let X=0;X<80;X++){let V=2*Qn*X/80,{x:U,z:B}=y(V);n(s,7617582,U,.066,B,.154,.094,.788,0,T(V));for(let S of[-.244,.244])a(s,3753802,y(V,S),y(V+Qn/40,S),.047)}let M=[];for(let X=0;X<3;X++){let V=e(s);V.name=["engine","timber","bricks"][X],o(V,X?1602935:13908272,0,.37,0,1.321,.154,.675),n(V,2372161,0,.283,0,1.582,.079,.161);let U=[];for(let B of[-.402,.402]){let S=e(V,B,.298,0);U.push(S);for(let O of[-1,1])r(S,2372161,0,0,O*.255,.158,.136,.158,Qn/2),r(S,16760124,0,0,O*.325,.115,.029,.115,Qn/2),n(S,13908272,0,0,O*.346,.191,.043,.033)}if(X===0){o(V,1602935,-.398,.67,0,.492,.53,.556);for(let B of[-1,1])n(V,16773045,-.403,.74,B*.283,.304,.227,.038,0,0,0,!0),n(V,2372161,-.403,.74,B*.309,.036,.227,.022);o(V,13908272,-.4,.986,0,.684,.111,.677),r(V,13908272,.218,.622,0,.234,.727,.234,0,0,Qn/2);for(let B of[-.076,.41])r(V,16760124,B,.622,0,.251,.049,.251,0,0,Qn/2);r(V,2372161,.432,.958,0,.093,.303,.093),r(V,16760124,.432,1.079,0,.132,.066,.132),r(V,16773045,.601,.633,0,.144,.059,.144,0,0,Qn/2,!0),l(V,.701,.633,0,1.23,16755767);for(let B=0;B<6;B++){let S=e(V);t(S,u,16772044,0,0,0,1,.92,1),c.push(O=>{let k=(O*1.12+B/6)%1;S.position.set(.428-1.42*k,1.12+.659*k+.12*Ji(Qn*k),.062*Ji(9*k)),S.scale.setScalar(.012+.123*Ji(Qn*k)),S.rotation.y=4*k})}}else{for(let B of[-1,1])n(V,12338730,0,.51,B*.311,1.18,.198,.064);if(X===2)for(let B=0;B<3;B++)for(let S=0;S<2;S++)n(V,B===1?16759891:15689543,(B-1)*.35,.545+S*.188,0,.329,.166,.528)}M.push({car:V,axles:U})}let A=.72,w=y(A,0,.61),C,L,x=-.68,b,R,N=!0;function Z(X,V,U){let B=C===void 0?0:Math.max(0,Math.min(X-C,2));C=X,V<1.65&&(L===void 0||V<L||L>=1.65)&&(b=x,R=Math.atan2(Ji(A-x),qc(A-x)),N=!0),V<1.65?x=b+R*je.smoothstep(V,0,1.65):V<2.64?x=A:x+=B*.51*je.smoothstep(V,2.64,3.46),V>=2.18&&V<6.7&&(N=!1),!U&&Ji(x)<-.56&&(N=!0),L=V;for(let[S,{car:O,axles:k}]of M.entries()){let P=x+.339*(1-S);O.position.copy(y(P,0,0)),O.rotation.y=T(P);for(let J of k)J.rotation.z=-P*26.7}return{platform:M[1].car,loaded:N}}return{move:Z,station:w,heading:T(A)}}var Dt=(...s)=>new H(...s),{PI:$i,sin:Sn,cos:cx,atan2:hx,hypot:ux}=Math;function kf(s,e){let{root:t,group:n,slab:i,box:r,beam:o,pipe:a,oval:l,glow:c,place:u,rings:h,rand:d}=s,m=16760118,g=11491634,v=15308627,p=16772548,f=2639442,y=Bf(s),T=n(t,3.18,0,-.66);i(T,f,0,.185,0,1.23,.42,1.29);for(let P of[-1,1])for(let J of[-1,1])r(T,m,P*.26,2.16,J*.26,.096,4.12,.096);for(let P=0;P<6;P++)for(let J of[-1,1]){let q=P%2?.26:-.26,ee=.32+P*.64;o(T,m,Dt(q,ee,J*.262),Dt(-q,ee+.64,J*.262),.052),o(T,m,Dt(J*.26,ee,q),Dt(J*.26,ee+.64,-q),.052)}let M=n(T);M.name="jib",i(M,m,0,4.06,0,1.07,.75,1.16),i(M,f,-.045,4.126,.04,1.066,.411,1.14),r(M,m,0,4.124,.622,.073,.48,.05);for(let P of[4.5,4.92])r(M,m,-1.5,P,0,5.55,.106,.288);for(let P=0;P<11;P++)o(M,m,Dt(P*.492-4.19,P%2?4.5:4.92,0),Dt((P+1)*.492-4.19,P%2?4.92:4.5,0),.06);i(M,f,.91,4.39,0,.82,.59,.79),o(M,f,Dt(-4.18,4.95,0),Dt(0,5.66,0),.026),o(M,f,Dt(0,5.66,0),Dt(1.18,4.95,0),.026),a(M,m,0,5.22,0,.061,.9,.061),l(M,16746293,0,5.71,0,.082,.113,.082,0,0,0,!0);let A=c(M,0,5.73,0,.85,16751399);for(let P=0;P<11;P++)l(M,16772252,-4.06+P*.487,4.51,.173,.055,.055,.054,0,0,0,!0);let w=n(M,0,5.56,0);w.name="pennant";for(let P=0;P<10;P++)r(w,15813682,-.05-.1*P,-.19,.04*Sn(P),.103,.46-.042*P,.05);let C=n(M,-3.18,4.52,0),L=n(C),x=n(C);C.name="lift",x.name="hook",i(C,f,0,-.075,0,.39,.189,.347);for(let P of[-1,1])a(C,m,P*.113,-.054,.185,.069,.061,.069,$i/2);o(L,f,Dt(0,0,0),Dt(0,-1,0),.032),i(x,m,0,.49,0,.24,.25,.19),u(x,h,f,0,.355,0,.116,.116,.22);let b=n(x);for(let P of[-1,1])o(b,f,Dt(0,.37,0),Dt(P*.49,.04,0),.027);let R=n(t);R.name="boards";for(let P=0;P<2;P++)i(R,P?16762484:v,0,P*.146-.073,0,1.31,.142,.483);for(let P of[-1,1])r(R,m,P*.489,0,0,.071,.314,.505);let N=n(R,0,0,.25);N.name="paw-print",l(N,7614500,0,-.044,0,.113,.068,.017);for(let P of[-1.5,-.5,.5,1.5])l(N,7614500,P*.069,.079-.023*P*P,0,.031,.044,.014);for(let P=0;P<3;P++)for(let J=0;J<3-P;J++){let q=-2.9+J*.408+P*.202,ee=.2+P*.34;a(t,g,q,ee,1.43,.2,1.54,.2,$i/2),a(t,16765322,q,ee,2.206,.17,.028,.17,$i/2),a(t,v,q,ee,2.222,.104,.01,.104,$i/2)}let Z=n(t,2.47,.025,1.82);for(let P of[-1,1])for(let J of[-1,1])r(Z,g,P*.54,.32,J*.245,.097,.72,.102,J*.26);i(Z,16107648,0,.71,0,1.66,.14,.697);let X=n(t);X.name="hammer",r(X,f,.64,0,0,.178,.208,.404),r(X,11752744,.247,0,0,.758,.119,.099);let V=n(t,2.77,.84,1.91);V.name="sawdust";for(let P=0;P<21;P++)r(V,P%2?p:m,.55*cx(P*2.4),.15+.45*d(),.43*Sn(P*2.4),.072,.095,.044,P,P*.8);let U=ul(s,-.61,.95),B=[Dt(.23,.36,1.12),Dt(1.82,1.993,1.39),Dt(.85,2.994,1.26),Dt(1.13,.202,1.68)],S=P=>[hx(P.z-T.position.z,T.position.x-P.x),ux(P.x-T.position.x,P.z-T.position.z)],[O,k]=S(y.station);return({t:P,action:J,stage:q,joy:ee,complete:he,finale:K,cameraYaw:j})=>{let se=he?K:J,Y=se<6.6,{platform:W,loaded:$}=y.move(P,se,he),z=B[q],[E,oe]=S(z),G=Fe(se,.01,1.29),ue=Fe(se,2.18,2.97),re=Fe(se,2.83,3.66),we=Fe(se,3.61,4.18),pe=Fe(se,4.29,5.17),Me=Fe(se,4.96,6.18),Ye=.059*Sn(P*.71),Be=2.83+.58*Sn(P*.73);M.rotation.y=tt(tt(tt(Ye,O,G),E,re),Ye,Me),C.position.x=-tt(tt(tt(Be,k,G),oe,re),Be,Me);let F=tt(3.42,y.station.y,Fe(se,1.17,2.08)),I=tt(tt(tt(F,3.59,ue),z.y,we),3.38+.092*Sn(P),pe);x.position.y=I-C.position.y,L.scale.y=-x.position.y-.49,x.rotation.y=y.heading*(1-re)-M.rotation.y,b.visible=se>=1.91&&se<4.32,w.visible=he&&K>4.24,w.rotation.y=.27*Sn(P*4),w.rotation.z=.11*Sn(P*5),A.material.opacity=.52+.36*Sn(P*4.77);let ie=se<2.18||!Y&&!he;R.visible=ie?$:!0,ie?(R.position.copy(W.position),R.position.y=y.station.y,R.rotation.y=W.rotation.y):se<4.18?(x.getWorldPosition(R.position),R.rotation.y=y.heading*(1-re)):(R.position.copy(z),R.rotation.y=0),N.visible=he&&se>4.59,N.scale.set(1.81,1.16,1).multiplyScalar(1+.37*ht(se,4.59,4.93));let fe=he?Fe(se,4.96,5.96):0;U.visible=he&&se>=4.34,U.scale.y=Fe(se,4.34,4.96);let me=Fe(se,.21,1.39),ce=Fe(se,3.22,4.4),Re=me-ce,ge=Fe(se,1.19,1.64)-Fe(se,3.25,3.63),Ie=ht(se,.2,1.4)+ht(se,3.22,4.4)+ht(se,4.97,5.97)*Number(he),Le=((se-2.22)*1.69%1+1)%1,xe=Fe(se,1.72,2.05)-Fe(se,3.42,3.83),Se=Sn(Le*$i)*xe,ke=he?ht(se,4.15,4.94):0,Ue=tt(tt(-.94,1.67,Fe(se,0,.49)),he?$i-.73:-.94,Fe(se,3.13,3.71)),Te=he?tt(Ue,4.94,Fe(se,5.35,6.04)):Ue;e.pose(P,{x:tt(.27+.91*Re+.31*ke,-.61,fe),z:tt(2.31-.33*Re,.95,fe),y:tt(.043,.46,fe),yaw:Te,run:Ie,joy:ee,sleep:he?Fe(se,5.71,6.52):0,reach:Se*.72+ke,tilt:.14*ge,look:tt(-.58*Sn(Te),j-Te,ee*.73),dip:(1-Se)*.44*ge+.72*ke}),X.position.set(1.98,.91,1.87).lerp(e.mouth,ge),X.rotation.set(0,.22*ge,ge*(-.32+.91*Se)),V.visible=xe>.35&&Le<.56,V.scale.setScalar((.19+Le*1.6)*xe),V.position.y=.87+Sn(Le*$i*1.6)*.52,V.rotation.y=se*.79}}var{sin:_i,cos:Yc,PI:zf,max:iy}=Math;function Vf(s,e){let{root:t,group:n,slab:i,box:r,pipe:o,place:a,cone:l,glow:c,oval:u,rand:h,soft:d}=s,m=2639442,g=ul(s,-.39,.86),v=new ki(16752448,0,6.1,1.84);v.position.set(.13,2.13,.53),v.name="warm-light",t.add(v);let p=[-2.97,3.09].map(b=>{let R=b<0?1.69:1.934;o(t,m,b,R*.5,1.67,.065,R,.065),i(t,m,b,R,1.67,.442,.132,.43),i(t,7970227,b,R+.285,1.67,.301,.426,.301);let N=n(t,b,R+.285,1.67);N.name=b<0?"lantern-left":"lantern-right";let Z=new vt(new Zt(.319,.46,.319),new Lt({color:16767603}));N.add(Z);for(let X of[-1,1])for(let V of[-1,1])r(t,m,b+X*.166,R+.285,1.67+V*.166,.029,.489,.029);return a(t,l,m,b,R+.672,1.67,.382,.317,.382),c(N,0,0,0,2.29,16752447),N}),f=[];for(let b=0;b<9;b++){let R=n(t,-2.61+.326*b,.041,2.42+.68*_i(b*.36)+.131*Yc(b*zf));R.name="footprint",u(R,8957902,0,0,0,.107,.008,.077);for(let N=-1;N<2;N++)u(R,8957902,.114,0,N*.068,.043,.009,.038);f.push(R)}let y=Array.from({length:4},()=>{let b=c(t,0,0,0,.49,13234431);return b.name="breath",b}),T=new ft,M=Array.from({length:167},()=>[h()*9,h()*5.6,h()*6.7-3.52]),A=new $e(new Float32Array(M.length*3),3);T.setAttribute("position",A);let w=new Ni(T,new fi({color:16777215,size:.111,map:d,transparent:!0,opacity:.88,depthWrite:!1}));w.frustumCulled=!1,t.add(w),w.name="snowfall";let C=n(t);C.name="wind";for(let b=0;b<14;b++){let R=.43+h()*2.13,N=h()*3-1.42;u(C,12839935,h()*4-2,R,N,h()*.36+.19,.016,.018,0,0,-.116,!0)}let L=n(t);L.name="snow-slide";for(let b=0;b<18;b++)u(L,15596287,.28*h(),.43*h(),1.72*h()-1,.044+h()*.066,.097,.087);let x=[4914358,12692735].map((b,R)=>{let N=new vt(new qn(3.84,.93),new Lt({color:b,map:d,transparent:!0,depthWrite:!1,blending:Zn}));return N.rotation.x=-zf/2,N.position.set(R?1.17:-1.38,.053,3.18),N.name="reflection",t.add(N),N});return({t:b,action:R,joy:N,play:Z,complete:X,finale:V,progress:U,cameraYaw:B})=>{let S=X?V:R,O=X?V:0,k=Fe(U,.25,.49),P=Fe(U,.59,.79),J=1-.71*k-.26*P,q=Fe(O,2.52,4.87),ee=Fe(O,4.67,6.37),he=X?Fe(O,.12,3.4):U,j=_i(b*22)*(.46*J+.66*Z+.63*ht(O,.23,1.94))*(1-ee)+.28*Z*_i(S*13),se=Fe(O,1.71,2.91),Y=Fe(O,3.86,5.16),W=.85+2.55*se-2.27*Y,$=ht(O,2.47,4.88);e.pose(b,{x:tt(-.09,-.39,q)-.34*$,z:tt(2.112,.86,q),yaw:W,y:tt(.043,.46,q),joy:N,shake:j,sleep:ee,run:$,hop:.19*ht(O,2.65,3.59),look:tt(-.64+.51*$,B-W,N),tilt:.24*Z,reach:.46*ht(O,.18,1.31)}),g.visible=U>.94,g.scale.y=Fe(U,.94,1),p[0].visible=U>=.18,p[1].visible=U>=.6,v.intensity=he*(9.4+.68*_i(b*2))+Z*5+N*3;for(let[E,oe]of y.entries()){let G=(b*.47+E*.096)%1;oe.visible=G<.61&&ee<.87,oe.position.copy(e.mouth),oe.position.x+=_i(W)*G+.28*J*G,oe.position.z+=Yc(W)*G,oe.position.y+=.072+.53*G,oe.scale.setScalar(.23+G*.88),oe.material.opacity=(.13+.34*J)*ht(G,0,.61)*(1-ee)}f.forEach((E,oe)=>{E.scale.setScalar(.84+.16*Fe(b,.15*oe,.15*oe+.41))}),C.visible=k<1,C.scale.x=Math.max(.01,1-k),C.position.x=8*(b*.43%1)-4,C.position.z=.19*_i(b);for(let[E,[oe,G,ue]]of M.entries()){let re=(G+b*(.57+.137*(E%4)))%5.6,we=(oe+re*(.21+.53*J))%9-4.5,Me=Math.abs(we)<2.78&&ue>-2.06&&ue<1.53&&P>.5&&5.6-re<4.2||ue>1.41&&Math.abs(we)<1.86&&5.6-re<2.1;A.setXYZ(E,we,Me?-15:5.6-re,ue)}A.needsUpdate=!0;let z=Fe(S,.68,2.13);L.visible=P>.52&&z>0&&z<1,L.position.set(2.77+.53*z,2.18-2.28*z*z,-.94),L.scale.setScalar(.71+.31*z),x.forEach((E,oe)=>{E.material.opacity=.29+.13*_i(b*1.41+oe)+.32*Z,E.rotation.z=.096*_i(b*.71+oe),E.scale.x=.94+.15*Yc(b+oe)})}}var{sin:ei,cos:Hf,PI:Ki,atan2:Gf,abs:fl}=Math,Ws=(...s)=>new H(...s);function Wf(s,e,{duck:t,waves:n,swing:i,balloon:r}){let{root:o,group:a,place:l,rings:c,oval:u,box:h,slab:d,beam:m}=s,g=[dn.kennels.wood[0],dn.kennels.snow[0]].map(C=>hl(s,C,1.17)),v=a(o,1.55,.252,2.51);v.name="ball",u(v,14826029,0,0,0,.228,.228,.228),l(v,c,16772548,0,0,0,.219,.219,.219,.863,.322);let p=a(o);p.name="ripples";let f=[0,1,2].map(()=>{let C=a(p);return l(C,c,12648432,0,0,0,1,1,.34,Ki/2,0,0,!0),C}),y=[-1,1].map(C=>{let L=a(o,.44+C*1.14,.176,1.39);L.name=C<0?"gate-left":"gate-right";for(let x=0;x<5;x++){let b=-C*(.11+x*.224);d(L,x%2?16370561:16234092,b,.35,0,.188,.66,.085)}for(let x of[.143,.54])h(L,2192236,-C*.55,x,.064,1.11,.092,.057);return m(L,2192236,Ws(0,.15,.07),Ws(-C*1.06,.53,.07),.077,!0),u(L,16764759,-C*.963,.44,.144,.069,.069,.05),L}),T=Ws(-.44,.04,2.112),M=Ws(1.55,.27,2.51),A=Ws(),w=Ws();return({t:C,action:L,joy:x,progress:b,complete:R,finale:N,gesture:Z,target:X,cameraYaw:V})=>{let U=L,B=R?N:0,S=Z==="pond";if(p.visible=S&&U<1.83,p.visible){let re=je.clamp(X.x,-3.93,-3.02),we=je.clamp(X.z,-.02,1.75);p.position.set(re,.17,we),f.forEach((Me,Ye)=>{let Be=(U-.23*Ye)/1.32;Me.visible=Be>=0&&Be<1,Me.scale.set(.07+.51*Be,1,.07+.63*Be)});let pe=ht(U,0,1.83);t.rotation.y=tt(t.rotation.y,Gf(re-t.position.x,we-t.position.z),pe),t.rotation.x-=.4*pe,t.position.y+=.21*fl(ei(U*7))*pe,n.scale.multiplyScalar(1+pe*.32)}Z==="swing"&&(i.rotation.x+=.59*ei(3.2*U)*ht(U,0,4.2)),Z==="balloon"&&(r.position.y+=.46*ht(U,0,3.8),r.rotation.z+=.28*ei(6*U)*ht(U,0,3.8));let O=Fe(B,.16,1.36);for(let[re,we]of y.entries())we.visible=b>.45,we.scale.y=Fe(b,.45,.6),we.rotation.y=(re===0?1:-1)*O*1.67;for(let[re,we]of g.entries()){let pe=re===0?-1:1,Me=B-re*.72;if(we.mesh.visible=R&&Me>.92,we.contact.visible=we.mesh.visible,!we.mesh.visible)continue;let Ye=Fe(Me,.92,2.59),Be=Fe(Me,1.69,3.46),F=ht(Me,3.31,5.61),I=pe*(Fe(Me,1.72,2.91)*1.12-Fe(Me,2.91,3.87)*2.21);we.pose(C,{x:tt(.49+pe*.36,pe*2.08,Be)-pe*.23*F,y:tt(.21,.083,Fe(Me,1.82,2.12)),z:tt(-.66,2.29,Ye)-.43*Be+.19*F,yaw:I,run:ht(Me,.91,3.51),phase:1+re*.84,hop:.33*ht(Me,3.72,4.49),joy:F,look:-pe*.22,tilt:pe*.15*F})}let k=(!Z||Z==="fetch")&&U<4.26,P=X?.x>-.44?1:-1,J=X?je.clamp(X.x,-2.36,2.67):-2.33,q=X?je.clamp(X.z,1.68,3.19):2.73;A.set(P>0?Math.max(1.84,J):Math.min(-2.01,J),.254,q);let ee=Fe(U,.29,1.76),he=Fe(U,2.11,3.66),K=Fe(U,3.38,4.26),j=Gf(A.x-T.x,A.z-T.z),se=tt(tt(1.06,j,Fe(U,0,.53)),j-Ki*P,Fe(U,1.86,2.41)),Y=k?ht(U,.3,1.78)+ht(U,2.07,3.62):0,W=k?ee-he:0,$=R?ht(B,1.48,5.93):0,z=R?Fe(B,1.54,2.94)*(k?1-Fe(U,0,.4)+Fe(U,3.73,4.26):1):0,E=k?tt(se,1.06,Fe(U,3.27,3.95))-.82*z:1.06-.82*z-.27*$,oe=k?Fe(U,1.56,1.84)*(1-K):0,G=R&&B>=3.1&&B<6.45&&!k,ue=k?ht(U,1.26,2.19):0;if(e.pose(C,{x:tt(T.x,A.x-.96*ei(j),W)+.44*z,z:tt(T.z,A.z-.96*Hf(j),W)+.34*z,yaw:E,run:Y,hop:.27*Y*fl(ei(Ki*U*2.7))+.34*$*fl(ei(Ki*B*1.19)),dip:ue,carry:oe,joy:Math.max(x,$),look:k?0:tt(-.64+.64*$*ei(4*B),V-E,x),tilt:S?-.31*ht(U,0,2.1):0}),v.position.copy(M),k){let re=Fe(U,0,1.49);v.position.lerp(A,re),v.position.y+=1.62*ht(U,0,1.08)+.44*ht(U,1.08,1.51),w.copy(e.mouth).lerp(M,K),w.y+=.27*ht(U,3.42,4.26),v.position.lerp(w,Fe(U,1.54,1.84))}else if(G){let re=Fe(B,3.1,6.45);v.position.set(1.55*Hf(2*Ki*re),.275+1.23*fl(ei(Ki*4*re)),2.51+.45*ei(Ki*re))}v.rotation.y=C*.23+(k&&U<1.5?U*8:0)}}var Ct=(...s)=>new H(...s),{PI:En,sin:Bt,cos:ti,min:Xf,max:qf}=Math,dl=2*En,Yf=new Zt,fx=new al(1,1,1,1,.12),Wr=new Sr(1,0),dx=new Ar(1,12,8),Zc=new Oi(1,1,1,24),Xr=new wr(1,1,10),Zf=new Cr(1,.08,6,40),px=new Rr({roughness:.88}),mx=new Lt;function qr(s,e=0,t=0,n=0){let i=new In;return i.position.set(e,t,n),s.add(i),i}function gx(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);for(let[n,i]of[[0,1],[.3,.52],[.75,.09],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new Fi(s)}function Jf(s){let e=s==="snow",t=s==="wood",n=s==="yard",i=new In,r=[],o=[],a=new Map,l=t?11092010:e?2975093:1478278,c=t?2447718:e?10305070:13978936,u=16760118,h=11491634,d=15308627,m=16772548,g=2639442,v=9103,p=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,f=new _t,y=gx();function T(Y,W,$,z,E,oe,G,ue,re,we=0,pe=0,Me=0,Ye=!1){let Be=Y.id+"/"+W.id+"/"+Ye;a.has(Be)||a.set(Be,{p:Y,geo:W,lit:Ye,rows:[]}),f.position.set(z,E,oe),f.rotation.set(we,pe,Me,"YXZ"),f.scale.set(G,ue,re),f.updateMatrix(),a.get(Be).rows.push([f.matrix.clone(),new _($)])}let M=(Y,...W)=>T(Y,Yf,...W),A=(Y,...W)=>T(Y,fx,...W),w=(Y,...W)=>T(Y,dx,...W),C=(Y,...W)=>T(Y,Zc,...W);function L(Y,W,$,z,E=.04,oe=!1){let G=$.clone().lerp(z,.5),ue=z.clone().sub($),re=new Yt().setFromQuaternion(new yn().setFromUnitVectors(Ct(0,1,0),ue.clone().normalize()),"YXZ");T(Y,oe?Yf:Zc,W,G.x,G.y,G.z,E,ue.length(),E,re.x,re.y,re.z)}function x(Y,W,$,z,E,oe){let G=new gr(new Rs({map:y,color:oe,depthWrite:!1,transparent:!0,opacity:.56,blending:Zn}));return G.position.set(W,$,z),G.scale.setScalar(E),Y.add(G),G}function b(Y,W,$,z,E,oe){let G=new vt(new qn(E,oe),new Lt({map:y,color:1122874,depthWrite:!1,transparent:!0,opacity:.57}));return G.rotation.x=-En/2,G.position.set(W,$,z),Y.add(G),G}function R(Y,W,$=0,z=0,E=0,oe="y"){let G=qr(i,$,z,E);return r.push({a:Y,b:W,node:G,axis:oe,y:z}),G}function N(Y,W,$,z=!1){C(i,6898995,Y,.22*$,W,$*.045,.44*$,$*.045);for(let E=0;E<4;E++){let oe=$*(.25-E*.038),G=$*(.28+E*.178);T(i,Xr,(z?[1065561,1594219,2383993,4359570]:[479317,1537401,3773315,7057783])[E],Y,G,W,oe,.46*$,oe,.01,E*.35),z&&T(i,Xr,14873599,Y,G+$*.05,W,oe*.88,.39*$,oe*.88,.015,E*.35)}}function Z(Y,W,$,z){let E=z?[12731733,15628675,16753825,16763320]:[3172425,4228181,7712599,11458665];L(i,7948081,Ct(Y,0,W),Ct(Y+.1,.66*$,W),.14);for(let oe=0;oe<8;oe++){let G=oe*2.4,ue=$*.195*(oe===7?0:1),re=Y+ue*ti(G),we=W+ue*Bt(G),pe=$*(.55+oe*.052);L(i,7948081,Ct(Y,.32*$,W),Ct(re,pe,we),.066),T(i,Wr,E[Math.floor(oe/2)],re,pe,we,.217*$,.212*$,.206*$,oe,oe*.8);for(let Me=0;Me<7;Me++){let Ye=p()*6.28;T(i,Wr,E[Xf(3,Math.floor(oe/2)+1)],re+.16*$*ti(Ye),pe+p()*.16*$,we+.16*$*Bt(Ye),.13,.14,.13,Ye)}}}function X(Y,W,$,z,E){let oe=W;for(let G=1;G<=E;G++){let ue=W.clone().lerp($,G/E);if(ue.y-=z*Bt(G/E*En),L(Y,g,oe,ue,.017),G<E)if(C(Y,g,ue.x,ue.y-.03,ue.z,.032,.08,.032),n){let re=[16737874,16762165,16773051,3123102][G%4];T(Y,Xr,re,ue.x,ue.y-.18,ue.z,.158,.29,.028,En,0,.06*Bt(G))}else w(Y,16770705,ue.x,ue.y-.123,ue.z,.078,.099,.078,0,0,0,!0),G%2&&x(Y,ue.x,ue.y-.124,ue.z,.76,16759609);oe=ue}}function V(Y,W,$,z){C(Y,l,W,$+.09,z,.29,.175,.29),C(Y,8903662,W,$+.18,z,.251,.015,.251),T(Y,Zf,m,W,$+.18,z,.28,.28,.28,En/2)}function U(Y,W,$){let z=qr(i,Y,.195,W);z.scale.setScalar($),A(z,16035682,0,.65,0,1.66,1.3,1.62);for(let E=0;E<7;E++)M(z,E%2?16302202:16036708,0,.11+E*.196,.82,1.64,.185,.05);for(let E of[-1,1]){M(z,m,E*.79,.69,.85,.13,1.38,.1),M(z,c,E*.492,1.59,0,1.21,.16,2.1,0,0,-E*.57),M(z,m,E*.492,1.59,1.07,1.21,.165,.075,0,0,-E*.57);for(let oe=0;oe<6;oe++)M(z,c,E*.493,1.659,oe*.353-.88,1.23,.092,.057,0,0,-E*.57)}for(let E=0;E<6;E++)M(z,h,0,1.32+E*.094,.8,1.6-E*.29,.104,.06);for(let[E,oe,G]of[[m,.477,.887],[3677986,.396,.927]])M(z,E,0,.318,G,2*oe,.636,.045),C(z,E,0,.623,G,oe,.044,oe,En/2);A(z,m,0,1.35,.96,.46,.115,.065);for(let E of[-1,1])for(let oe of[-1,1])w(z,m,E*.245,1.35+oe*.067,.96,.093,.092,.048);b(z,0,.01,0,3.8,3.8)}let B={root:i,group:qr,place:T,box:M,oval:w,pipe:C,slab:A,beam:L,glow:x,cone:Xr,rock:Wr,rings:Zf,rand:p,moving:o,wood:t,winter:e,yard:n,shadow:b,soft:y},S=Ff(B),O=hl(B,dn.kennels[s][0]),k,P=t?5.23:5.06,J=t?4.51:4.24,q=new Oi(1,1,1,80);for(let[Y,W,$,z]of[[3480363,-.78,.169,1.04],[14060867,-.663,.084,1.032],[6435127,-.432,.397,1.014],[16232537,-.23,.079,1.018],[9916982,-.157,.112,1.008],[e?13494015:t?13666641:7710292,-.047,.149,1]])T(i,q,Y,0,W,0,P*z,$,J*z);for(let Y=0;Y<64;Y++){let W=dl*Y/64,$=P*1.012*ti(W),z=J*1.012*Bt(W),E=Y%4?.04:.074;w(i,Y%4?u:16772252,$,-.43,z,E,E,E,0,0,0,!0),Y%4===0&&x(i,$,-.43,z,.687,16747052)}if(n){k=Wf(B,O,Of(B)),Z(-3.33,-1.69,3.56,!0),Z(3.15,-2.14,3.07,!1),A(i,h,-1.38,.096,-.7,1.97,.192,1.96),U(-1.38,-.7,1.08);for(let W=0;W<8;W++)A(i,[15652001,16244398,14861201][W%3],.3+W%2*.74+W*.1,.057,1.57+Math.floor(W/2)*.498,.68,.102,.456,0,.08*Bt(W));X(i,Ct(-3.23,3.11,-1.48),Ct(3.32,2.88,-1.48),.43,15);let Y=qr(i);Y.name="flowers";for(let W=0;W<14;W++){let $=(W<7?-1:1)*(1.68+W%7*.25),z=2.67+.17*Bt(W*3),E=.39+.14*ti(W);C(Y,3566134,$,E*.5,z,.025,E,.025);for(let oe=0;oe<5;oe++)w(Y,[m,16744580,16759879][W%3],$+.105*ti(dl*oe/5),E+.105*Bt(dl*oe/5),z,.084,.085,.064);w(Y,u,$,E,z+.055,.087,.089,.057)}o.push((W,$,z,E,oe,G)=>{let ue=qf(z*.55,G);Y.visible=ue>0,Y.scale.y=ue*(1+.07*Bt(5*W)),Y.rotation.z=.022*Bt(W*4)*z,oe&&(Y.scale.y*=1.35)})}else if(t){k=kf(B,O);for(let[Y,W,$]of[[-3.68,-.54,2.05],[-2.8,-1.98,2.8],[.49,-2.86,3.48],[1.76,-2.36,2.45]])N(Y,W,$);for(let Y of[-1,1])C(i,g,Y*2.51,1.29,-1.6,.045,2.58,.045);X(i,Ct(-2.51,2.56,-1.6),Ct(2.51,2.56,-1.6),.32,12)}else{for(let[$,z,E]of[[-3.6,.38,2.69],[-3.13,-1.69,4.1],[-1.95,-2.39,3.3],[2.98,-2.2,4.19],[3.56,-.92,2.45]])N($,z,E,!0);for(let[$,z,E]of[[-3.6,.38,2.69],[-3.13,-1.69,4.1],[2.98,-2.2,4.19]])for(let oe=0;oe<21;oe++){let G=oe*.86,ue=E*(.257-oe*.008),re=$+ue*ti(G),we=E*(.141+.035*oe),pe=z+ue*Bt(G);w(i,[16758049,16767861,16745299][oe%3],re,we,pe,.062,.062,.062,0,0,0,!0),oe%5===1&&x(i,re,we,pe,.67,16754743)}let Y=qr(i,3.83,.012,.67);Y.rotation.y=-.71;for(let[$,z]of[[.386,.475],[.966,.359]])w(Y,15924223,0,$,0,z,z,z);for(let $ of[-1,1])w(Y,g,$*.128,1.017,.328,.04,.045,.033),L(Y,h,Ct($*.32,.539,0),Ct($*.741,.955,0),.043);T(Y,Xr,16742691,0,.957,.464,.073,.291,.073,En/2),C(Y,14428729,0,.745,0,.365,.124,.365),A(Y,14428729,-.147,.581,.388,.134,.418,.072),C(Y,g,0,1.242,0,.41,.076,.41),C(Y,g,0,1.407,0,.266,.333,.266),C(Y,u,0,1.331,0,.269,.089,.269),k=Vf(B,O);let W=R(.56,.6,0,0,0,"x");for(let $ of[-1,1])M(W,h,$*2.48,1.09,-1.938,.145,2.18,.15);for(let $=0;$<10;$++)M(W,$%2?12014642:12938046,0,2.15+$*.19,-1.86,5.15-$*.517,.187,.134);for(let $ of[-1,1])L(W,m,Ct(0,4.09,-1.7),Ct($*2.68,2.084,-1.7),.135,!0),L(W,15727615,Ct(0,4.18,-1.74),Ct($*2.76,2.124,-1.74),.121),X(W,Ct(0,4.06,-1.58),Ct($*2.59,2.11,-1.58),.099,8);C(W,m,0,2.819,-1.735,.56,.14,.56,En/2),T(W,Zc,16763479,0,2.819,-1.648,.465,.064,.465,En/2,0,0,!0);for(let $ of[0,En/2])M(W,h,0,2.819,-1.568,.083,1.006,.077,0,0,$);x(W,0,2.82,-1.453,2.56,16756276)}for(let Y=0;Y<78;Y++){let W=dl*(Y+p()*.45)/78,$=.93+p()*.078,z=ti(W)*(e?4.65:n?4.81:3.96),E=Bt(W)*(e?4.04:n?3.92:3.26),oe=z*$,G=E*$;if(!(G>1.3&&Math.abs(oe)<1.9||n&&Math.abs(oe)>2.49&&G>-.84&&G<2.48)){if(e)w(i,Y%3?15398399:14282751,oe,.069,G,.23+p()*.285,.12+p()*.265,.35);else if(t)T(i,Wr,[8734259,10508859,11758147,13599569][Y%4],oe,.005,G,.14+p()*.18,.12+p()*.21,.184,p(),p());else if(T(i,Wr,[3696965,5474610,7513660,9815641][Y%4],oe,.082,G,.213+p()*.18,.14+p()*.29,.292,p()),Y%3===0)for(let ue=0;ue<4;ue++)w(i,[16767029,16740701,m][ue%3],oe+.213*ti(ue*2),.34+.096*p(),G+.177*Bt(ue*2),.066,.071,.066)}}for(let Y=0;Y<12;Y++){let W=R(Y*.015,(Y+1)*.015,-2.31+Y*.42,.067,-.237,"z");A(W,[15310167,16760182,15708014][Y%3],0,.066,0,.416,.129,3.349);for(let $ of[-1,1])C(W,h,0,.136,$*1.522,.028,.01,.028)}for(let Y of[-1,1])for(let W of[-1.86,1.34]){let $=R(.18,.22,Y*2.52,.05,W);A($,l,0,1.058,0,.244,2.117,.244),A($,m,0,2.162,0,.298,.128,.3),A($,g,0,.22,0,.293,.386,.292)}for(let Y=0;Y<10;Y++){let W=R(.22+Y*.017,.237+Y*.017,0,.174+Y*.194,-1.855,"x");M(W,[h,t?13662517:e?12806460:13598022][Y%2],0,.092,0,4.963,.19,.146);for(let $ of[-1,1])w(W,g,$*2.245,.09,.078,.028,.028,.019)}for(let Y of[-1,1]){let W=R(.39,.42,Y*2.52,.18,-.266,"z");for(let $ of[.098,1.702])M(W,l,0,$,0,.157,.142,3.126);for(let $=0;$<12;$++){let z=.42+$*.015,E=R(z,z+.015,Y*2.52,.326,-1.594+$*.239);n?A(E,$%2?16370561:16234092,0,.737,0,.088,1.496,.152):(C(E,e?4158076:g,0,.739,0,.041,1.504,.041),$%3===0&&A(E,u,0,.741,0,.105,.135,.11))}}for(let Y=0;Y<10;Y++){let W=R(.6+Y*.034,.634+Y*.034,0,2.198,-1.996+Y*.359,"x");if(t)A(W,c,0,.287+Y*.035,0,5.632,.144,.364,-.095),M(W,4625813,0,.37+Y*.035,0,5.6,.035,.057,-.095);else{let $=e?.64:.333;for(let z of[-1,1]){let E=1.409*Math.tan($),oe=2.835/ti($);A(W,c,z*1.409,E,0,oe,.162,.378,0,0,-z*$),e?A(W,15399167,z*1.409,E+.152,0,oe,.17,.391,0,0,-z*$):M(W,15035200,z*1.409,E+.074,0,oe,.055,.077,0,0,-z*$),Y===9&&M(W,m,z*1.409,E,.187,oe,.209,.106,0,0,-z*$)}}}if(t)for(let Y of[-1,1])for(let W of[-1.86,1.34]){let $=R(.595,.6,Y*2.52,2.165,W);M($,l,0,W>0?.27:.115,0,.214,W>0?.54:.23,.214)}let ee=R(.94,.97,1.72,.202,.548);V(ee,0,0,0);let he=R(.97,1,0,0,0);he.name="garland",X(he,Ct(-2.51,2.138,1.35),Ct(2.51,2.138,1.35),.313,14);let K=new ki(16756564,4.25,5.7,1.72);if(K.position.set(t?-1.41:1.75,2.45,3.18),i.add(K),o.push((Y,W,$,z,E)=>{K.intensity=(e?1.27:3.67)+.39*Bt(2*Y)+$*1.72+W*2+(E?1.57:0)}),!e){let Y=new ft,W=[],$=24;for(let E=0;E<$;E++)W.push(p()*8-4,p()*5.6,-1.7-p()*1.9);Y.setAttribute("position",new $e(W,3));let z=new Ni(Y,new fi({color:t?16768101:16768172,size:.137,map:y,transparent:!0,opacity:.73,depthWrite:!1}));z.frustumCulled=!1,i.add(z),o.push(E=>{let oe=Y.attributes.position;for(let G=0;G<$;G++)oe.setXYZ(G,W[G*3]+.28*Bt(E*.71+G),(W[G*3+1]+E*.3)%5.6,W[G*3+2]);oe.needsUpdate=!0})}for(let{p:Y,geo:W,lit:$,rows:z}of a.values()){let E=new Ui(W,$?mx:px,z.length);z.forEach(([G,ue],re)=>{E.setMatrixAt(re,G),E.setColorAt(re,ue)});let oe=!0;for(let G=Y;G;G=G.parent)G.name==="horizon"&&(oe=!1);E.castShadow=E.receiveShadow=oe&&!$,Y.add(E)}let j=Lf(i,r,a,e);function se(Y,W,{age:$=10,action:z=10,finale:E=10,target:oe,gesture:G,cameraYaw:ue=0}={}){let re=W===1;j.update(W);for(let{a:Be,b:F,node:I,axis:ie,y:fe}of r){let me=Fe(W,Be,F);I.visible=me>0,I.scale[ie]=qf(.002,me),I.position.y=fe}re&&t&&(he.visible=E>4.57,he.scale.y=.001+.999*Fe(E,4.57,5.25));let we=Xf(1,z/(n?4.26:e?5.4:6.6)),pe=we===1?0:Bt(En*we),Me=1-Fe($,.12,1.79);for(let Be of o)Be(Y,Me,pe,z,re,W);let Ye=W<.18?0:W<.6?1:W<.94?2:3;k({t:Y,progress:W,stage:Ye,joy:Me,action:z,complete:re,finale:E,target:oe,gesture:G,cameraYaw:ue,play:pe})}return{root:i,parts:r,tick:se,pet:O,plan:j,faceCamera:S}}var pl=class{constructor(e){this.paused=e,this.time=.4,this.reset()}reset(){this.started=this.arrived=this.ending=-10,this.target=this.gesture=void 0,this.until=0,this.nextIdle=this.time+13}enter(e){this.reset(),!this.paused&&(this.arrived=this.time,e&&this.replay())}replay(){this.reset(),this.ending=this.time,this.paused&&(this.until=this.time+6.6)}play(e,t){this.started=this.time,this.gesture=e,this.target=t,this.nextIdle=this.time+19,this.paused&&(this.until=this.time+6.6)}get moving(){return!this.paused||this.until>this.time}advance(e,t,n){this.time=this.paused?Math.min(this.until||this.time,this.time+e):this.time+e,!this.paused&&!n&&this.time>=this.nextIdle&&this.play(t==="yard"?"fetch":void 0)}get action(){return this.time-this.started}get finale(){return this.time-this.ending}};var Xs=s=>new Intl.NumberFormat("ru-RU").format(s)+" \u20BD";function $f(s,e){let t=s.trim().replace(/[ \u00a0\u202f]/g,"");if(!/^\d+$/.test(t))return null;let n=Number(t);return n>0&&n<=2e4-e?n:null}function ml(s){return s===2e4?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E\u0441\u0431\u043E\u0440\u0430 \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":s<3600?"\u042D\u0442\u0430\u043F 1 \u0438\u0437 4 \xB7 \u041D\u0430\u0441\u0442\u0438\u043B":s<12e3?"\u042D\u0442\u0430\u043F 2 \u0438\u0437 4 \xB7 \u041E\u0433\u0440\u0430\u0434\u0430":s<18800?"\u042D\u0442\u0430\u043F 3 \u0438\u0437 4 \xB7 \u041A\u0440\u044B\u0448\u0430":"\u042D\u0442\u0430\u043F 4 \u0438\u0437 4 \xB7 \u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E"}var Je=s=>document.querySelector(s),Kr=s=>[...document.querySelectorAll(s)],bt=Je("#scene"),jc=Je("dialog"),Jr=Je("#amount"),dt="yard",nt=8400,yi=8400,es=8400,jr=-10,ot=new pl(matchMedia("(prefers-reduced-motion: reduce)").matches),Kf=performance.now(),$r,ji,$t,An,Yr,Zr,ni,Mi,vi=0,Fn=0,fn=!0,Jc=new Map,gl=dh(bt,"kennels"),xx={yard:"\u0411\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u044F\u0447",wood:"\u0412\u0437\u044F\u0442\u044C \u043C\u043E\u043B\u043E\u0442\u043E\u043A",snow:"\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0438\u044F\u043D\u0438\u0435"},Qf,qs=!1;function xl(s){qs!==s&&(ot.reset(),ts()),qs=s,Je("#plan-note").hidden=!s,Je("#preview").setAttribute("aria-pressed",String(s)),Je("#preview").textContent=s?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0431\u043E\u0440":"\u0413\u043E\u0442\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442",fn=!0}function Qi(s,e){dt==="wood"&&(qs||nt===2e4)?ot.replay():ot.play(s,e),ts()}Je("#play").onclick=()=>Qi(dt==="yard"?"fetch":void 0);Je("#preview").onclick=()=>xl(!qs);bt.addEventListener("dogport-capture",()=>{fn=!0});bt.addEventListener("dogport-replay",()=>{nt===2e4&&(ot.replay(),ts())});var _x=ph(2e4,s=>{xl(!1),s===2e4&&nt!==s?ot.enter(!0):s<nt||s===0?ot.reset():!ot.paused&&s>nt&&ml(s)!==ml(nt)&&Qi(),nt=yi=es=s,jr=-10,fn=!0,Je("#reaction").textContent="",_l()});function _l(){ts(),Je("#total").textContent=Xs(nt),Je("#percent").textContent=Math.floor(nt*100/2e4)+" %",_x(nt),Je(".bar div").style.width=nt*100/2e4+"%",Je("#phase").textContent=ml(nt),Je("#remaining").textContent=nt===2e4?"\u0412\u0441\u044F \u0441\u0443\u043C\u043C\u0430 \u0441\u043E\u0431\u0440\u0430\u043D\u0430":"\u0414\u043E \u0446\u0435\u043B\u0438 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+Xs(2e4-nt),Je("#preview").hidden=nt===2e4,Je("#notice").textContent=nt===2e4?"\u0414\u0435\u043C\u043E \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0431\u043E\u0440 \u0441\u0440\u0435\u0434\u0441\u0442\u0432. \u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.":"\u0412\u0441\u0435 \u0441\u0443\u043C\u043C\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0414\u0435\u043D\u044C\u0433\u0438 \u043D\u0435 \u0441\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F.",Je("#help span").textContent=nt===2e4?"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E":"\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u0432\u043E\u043B\u044C\u0435\u0440\u043E\u043C"}function $c(s){dt=s,ot.enter(nt===2e4),ts(),Je("#play").textContent=xx[dt],bt.setAttribute("aria-label",(dt==="yard"?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0434\u043E\u0440\u043E\u0436\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u044F\u0447. \u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u043F\u0440\u0443\u0434\u0430, \u043A\u0430\u0447\u0435\u043B\u0435\u0439 \u0438\u043B\u0438 \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u043E\u0433\u043E \u0448\u0430\u0440\u0430. ":"")+"\u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u0432\u043E\u043B\u044C\u0435\u0440 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0432\u043F\u0440\u0430\u0432\u043E \u0438 \u0432\u043B\u0435\u0432\u043E. \u041F\u0440\u043E\u0431\u0435\u043B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0432\u0438\u0434."),gl.select(dt),document.body.dataset.scene=dt;for(let t of Kr("[data-view]"))t.setAttribute("aria-pressed",t.dataset.view===dt);if(!ji){Je("#fallback img").src="./dogs/"+dn.kennels[dt][0]+".webp";return}ni&&$r.remove(ni.root),Jc.has(s)||Jc.set(s,Jf(s)),ni=Jc.get(s),$r.add(ni.root),Qf=gl.bind(ni.root,$t,()=>{fn=!0});let e=dt==="snow";An.color.set(e?12048639:dt==="yard"?16768942:16759937),An.intensity=e?1.52:dt==="yard"?2.39:2.68,Yr.color.set(e?10340095:14285823),Yr.groundColor.set(e?6189455:6397083),Yr.intensity=e?1.37:1.55,Zr.color.set(e?6744308:dt==="yard"?9303530:7728619),Zr.intensity=e?1.88:1.52,vi=Fn=0,fn=!0,ed()}function ed(){let s=bt.clientWidth/Math.max(1,bt.clientHeight);ji.setSize(bt.clientWidth,bt.clientHeight,!1);let e=Math.max(dt==="yard"?11.92:11.24,(dt==="wood"?9.91:dt==="yard"?10.46:9.85)*s);Object.assign($t.userData,{w:e,ratio:s}),fn=!0}function td(s){let e=Math.min(.18,(s-Kf)*.001);Kf=s;let t=ot.moving;t&&ot.advance(e,dt,nt===2e4||qs),t!==ot.moving&&ts();let n=ot.time,i=ot.paused,r=n-jr;yi=i||r>1.75?nt:es+(nt-es)*je.smoothstep(r,0,1.75);let a=Math.abs(Fn-vi)>1e-4;if(vi=i||!a?Fn:je.lerp(vi,Fn,1-Math.exp(-e*12)),fn||t||a){let l=dt==="wood"?2.09:dt==="yard"?1.77:1.82,c=1-je.smoothstep(n-ot.arrived,0,2.52),u=Math.min(ot.finale,ot.action),h=Math.sin(Math.PI*je.smoothstep(u,0,6.6)),d=(dt==="wood"?.38:-.419)+vi+.035*Math.sin(n*.39)+c*(dt==="wood"?-.33:.36)+h*(dt==="wood"?-.33:dt==="yard"?.22:-.088),m=l+.27*c-.19*h,g=dt==="wood"?.22*h:0;$t.position.set(g+13*Math.sin(d),m+(dt==="yard"?6.62:5.06),13*Math.cos(d)),$t.lookAt(g,m,0);let v=1+.101*c-.028*h,{w:p,ratio:f}=$t.userData,y=p*.5*v;Object.assign($t,{left:-y,right:y,top:y/f,bottom:-y/f}),$t.updateProjectionMatrix(),ni.faceCamera(d),ni.tick(n,qs?1:yi/2e4,{age:r,action:ot.action,finale:ot.finale,target:ot.target,gesture:ot.gesture,cameraYaw:d}),ji.render($r,$t),gl.frame(bt),Qf(),bt.dataset.progress=String(Math.round(yi)),fn=!1}requestAnimationFrame(td)}function vx(){let s=bt.getContext("webgl2",{alpha:!0,antialias:!0});if(!s){bt.hidden=!0,Je("#playback").hidden=!0,Je("#tools").hidden=!0;let e=new Image;e.alt="",Je("#fallback").prepend(e),Je("#fallback").hidden=!1,$c(dt);return}ji=new rl({canvas:bt,context:s,alpha:!0,antialias:!0}),ji.setPixelRatio(Math.min(bt.clientWidth<600?1.65:2,devicePixelRatio)),ji.shadowMap.enabled=!0,ji.shadowMap.type=aa,$r=new pr,$t=new zi(-6,6,5,-5,.1,80),Yr=new Pr(16776175,15060691,1.7),An=new Us(16772308,2.4),An.position.set(-5,9,4),An.castShadow=!0,Object.assign(An.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:28}),An.shadow.camera.updateProjectionMatrix(),An.shadow.mapSize.set(1024,1024),An.shadow.normalBias=.023,An.shadow.bias=-32e-5,Zr=new Us(16640705,1.47),Zr.position.set(4,4,-5),$r.add(An,Yr,Zr),$c(dt),new ResizeObserver(ed).observe(bt),requestAnimationFrame(td)}function ts(){let s=!ot.moving;Je("#motion").setAttribute("aria-label",s?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435":"\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435"),Je("#motion path").setAttribute("d",s?"M7 4v16l12-8Z":"M8 5v14m8-14v14"),fn=!0}for(let s of Kr("[data-view]"))s.onclick=()=>$c(s.dataset.view);Je("#left").onclick=()=>Fn-=.52;Je("#right").onclick=()=>Fn+=.52;Je("#home").onclick=()=>{Fn=vi%(Math.PI*2),vi=Fn,Fn=0,fn=!0};Je("#motion").onclick=()=>{(!ot.paused||!ot.moving)&&(ot.paused=!ot.paused),ot.paused&&(yi=es=nt,jr=-10,ot.reset()),ts()};bt.onpointerdown=s=>{!s.isPrimary||s.button!==0||(bt.setPointerCapture(s.pointerId),Mi={id:s.pointerId,x:s.clientX,y:s.clientY,turn:vi})};bt.onpointermove=s=>{Mi?.id===s.pointerId&&(Fn=Mi.turn-(s.clientX-Mi.x)*6/bt.clientWidth)};bt.onpointerup=s=>{if(dt!=="yard"||!ni||Mi?.id!==s.pointerId||Math.hypot(s.clientX-Mi.x,s.clientY-Mi.y)>6)return;let e=bt.getBoundingClientRect(),t=new Ge((s.clientX-e.left)*2/e.width-1,1-(s.clientY-e.top)*2/e.height),n=new Lr;n.setFromCamera(t,$t);let i=n.ray.intersectPlane(new ln(new H(0,1,0),-.15),new H);if(!i)return;let r=(a,l,c)=>{let u=ni.root.getObjectByName(a).localToWorld(new H(0,l,0)).project($t);return Math.hypot((u.x-t.x)*e.width,(u.y-t.y)*e.height)*.5<c},o=Math.max(21,e.width*$t.zoom/($t.right-$t.left));r("balloon",0,.95*o)?Qi("balloon"):r("swing",-1.22,o)?Qi("swing"):r("duck",.26,.67*o)||((i.x+3.48)/1.01)**2+((i.z-.87)/1.66)**2<=1?Qi("pond",i):Qi("fetch",i)};bt.onlostpointercapture=()=>Mi=null;bt.onkeydown=s=>{let e={ArrowLeft:"#left",ArrowRight:"#right",Home:"#home"," ":"#home"}[s.key];e&&(s.preventDefault(),Je(e).click())};function vl(s){Jr.value=s,Je("#error").textContent="";for(let e of Kr("[data-amount]"))e.setAttribute("aria-pressed",Number(e.dataset.amount)===Number(s))}for(let s of Kr("[data-amount]"))s.onclick=()=>vl(s.dataset.amount);Jr.oninput=()=>vl(Jr.value);Je("#rest").onclick=()=>vl(2e4-nt);Je("#close").onclick=()=>jc.close();var jf;Je("#help").onclick=()=>{if(nt===2e4){xl(!1),nt=yi=es=0,jr=-10,ot.reset(),fn=!0,Je("#reaction").textContent="",_l();return}for(let s of Kr("[data-amount]"))s.disabled=Number(s.dataset.amount)>2e4-nt;vl(Math.min(1500,2e4-nt)),Je("#rest").textContent="\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043E\u0441\u0442\u0430\u0442\u043E\u043A \xB7 "+Xs(2e4-nt),jc.showModal()};Je("form").onsubmit=s=>{s.preventDefault();let e=$f(Jr.value,nt);if(!e){Je("#error").textContent="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u043E\u0442 1 \u0434\u043E "+Xs(2e4-nt),Jr.focus();return}xl(!1),es=yi,nt+=e,jr=ot.paused?-10:ot.time,fn=!0,nt===2e4?(yi=es=nt,ot.enter(!0)):ot.paused||Qi(),gl.gift(e),jc.close(),_l(),Je("#reaction").textContent=nt===2e4?"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0426\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430.":"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! +"+Xs(e),clearTimeout(jf),jf=setTimeout(()=>Je("#reaction").textContent="",3200)};_l();vx();})();
