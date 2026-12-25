(()=>{var Xt={food:{road:["sanni","tolik","justin","freesia"],kitchen:["justin","sanni","tolik","freesia"],mill:["freesia","sanni","justin"]},kennels:{yard:["alfa","justin","sanni"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};var ad={road:["\u0421\u0430\u043D\u043D\u0438 \u0438 \u0422\u043E\u043B\u0438\u043A","\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u043C\u0438\u0441\u043A\u0430\u043C","842f49"],kitchen:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u0423\u0436\u0438\u043D \u0443 \u0448\u0435\u0444\u0430","833943"],mill:["\u0424\u0440\u0435\u0437\u0438\u044F","\u041D\u0430 \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0435","623776"],yard:["\u0410\u043B\u044C\u0444\u0430","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438","266675"],wood:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u041C\u043E\u0439 \u0442\u0451\u043F\u043B\u044B\u0439 \u0443\u0433\u043E\u043B\u043E\u043A","813744"],snow:["\u0421\u0430\u043D\u043D\u0438","\u041F\u043E\u0434 \u0441\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0441\u0438\u044F\u043D\u0438\u0435\u043C","235778"],garden:["\u0424\u0440\u0435\u0437\u0438\u044F","\u0412 \u0441\u0430\u0434\u0443 \u0443 \u0431\u0430\u0431\u043E\u0447\u0435\u043A","8d365b"],clinic:["\u0422\u043E\u043B\u0438\u043A","\u0421\u0435\u0440\u0434\u0446\u0435 \u0440\u044F\u0434\u043E\u043C","336272"],sky:["\u0410\u043B\u044C\u0444\u0430","\u041A\u0443\u0440\u0441 \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B","443486"]};function ld(i){let e=Array.from(i.trim().replace(/\s+/gu," ")).slice(0,18).join("");return e?e+", \u0441\u043F\u0430\u0441\u0438\u0431\u043E!":"\u041B\u043E\u0432\u0438 \u043B\u0430\u043F\u0443!"}function cd(i,e){let t=Math.min(1,Math.max(0,(e-.24)*2.8));i.save(),i.translate(360,1022),i.rotate(-.16);let n=1+.32*Math.sin(Math.PI*t);i.scale(n,n),i.globalAlpha=.12+.88*t,i.strokeStyle=i.fillStyle="#ffcb9c",i.lineWidth=3,i.beginPath(),i.arc(0,0,66,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(-26,12),i.bezierCurveTo(-7,-19,7,-19,26,12),i.bezierCurveTo(49,44,12,30,0,30),i.bezierCurveTo(-12,30,-49,44,-26,12),i.fill();for(let[r,s,o]of[[-32,-10,-.5],[-11,-28,-.16],[11,-28,.16],[32,-10,.5]])i.beginPath(),i.ellipse(r,s,9,13,o,0,Math.PI*2),i.fill();for(let r=0;r<10;r++)i.rotate(Math.PI/5),i.globalAlpha=Math.sin(Math.PI*t),i.beginPath(),i.moveTo(0,70+44*t),i.lineTo(0,76+78*t),i.stroke();i.restore()}function dh(i,e,t,n,r){let[s,o,a]=ad[e],l=i.createRadialGradient(360,580,80,360,600,720);l.addColorStop(0,"#"+a),l.addColorStop(.83,"#211b40"),l.addColorStop(1,"#14152c"),i.fillStyle=l,i.fillRect(0,0,720,1280),i.save();for(let h=0;h<72;h++){let u=(h*173+57)%717,f=(97*h+1278-r*12%1280+1280)%1280,d=Math.sin(r*2+h*51);i.globalAlpha=.5+d*.33,i.fillStyle="#ffebc0";let g=h%7===0?6+d*2:1+h%3;i.fillRect(u-g,f-1,g*2,2),i.fillRect(u-1,f-g,2,g*2)}i.restore();function c(h,u,f,d,g="Rubik",x=600){i.fillStyle=d,i.textAlign="center",i.font=x+" "+f+"px "+g+", sans-serif";let m=634/Math.max(1,i.measureText(h).width);m<1&&(i.font=x+" "+Math.floor(f*m)+"px "+g+", sans-serif"),i.fillText(h,360,u,640)}if(c("\u0414 \u041E \u0413 \u041F \u041E \u0420 \u0422",127,26,"#ffcb9c"),c(ld(t),244,86,"#fff7e6","Caveat",700),c(o,311,34,"#ffe7d7","Rubik",450),n?.width&&n.height){let h=n.naturalWidth||n.width,u=n.naturalHeight||n.height,f=Math.min(720/h,618/u),d=h*f,g=u*f;i.save(),i.roundRect&&(i.beginPath(),i.roundRect(360-d/2,634-g/2,d,g,34),i.clip()),i.drawImage(n,360-d/2,634-g/2,d,g),i.restore()}cd(i,r),c(s,1150,53,"#ffce99","Caveat",700),c("\u0414\u0435\u043C\u043E \u0441\u0431\u043E\u0440\u0430  \xB7  \u0411\u0435\u0437 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439",1222,25,"#f9eaf4","Rubik",450)}var ph=7e3;function hd(i){return["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp8","video/webm"].find(t=>i?.isTypeSupported?.(t))}function mh(i,e){let t=document.createElement("dialog");t.className="postcard",t.setAttribute("aria-labelledby","card-title"),t.innerHTML=`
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
    </div>`,document.body.append(t);let n=w=>t.querySelector(w),r=n("canvas"),s=r.getContext("2d",{alpha:!1}),o=n("input"),a=n(".record-card"),l=n("a"),c=n(".send-card"),h=n("small"),u=n(".save-card"),f=document.createElement("canvas"),d=f.getContext("2d"),g=r.captureStream&&hd(window.MediaRecorder),x=matchMedia("(prefers-reduced-motion: reduce)"),m,p,T,M,v,E,A,P,C,y;function b(w){if(!t.open||!w.width||!w.height)return;let N=performance.now();if(N-y<30)return;y=N;let B=Math.min(1,1080/w.width,1080/w.height),z=Math.round(w.width*B),ee=Math.round(w.height*B);(f.width!==z||f.height!==ee)&&(f.width=z,f.height=ee),d.clearRect(0,0,z,ee),d.drawImage(w,0,0,z,ee),T=f}function I(w){let N=(T instanceof HTMLImageElement&&!T.naturalWidth?null:T)||(M?.naturalWidth?M:null);dh(s,m,o.value,N,x.matches?1:(w-P)/1e3),a.disabled=!N||!!E,u.disabled=!N||!!E}function F(w){t.open&&(w-C>36&&(I(w),C=w,E&&(h.textContent="\u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E \u0432\u0438\u0434\u0435\u043E \xB7 "+Math.max(1,Math.ceil((ph-w+P)/1e3))+" \u0441")),A=requestAnimationFrame(F))}function W(){v&&URL.revokeObjectURL(l.href),v=null,l.removeAttribute("href"),c.hidden=l.hidden=!0,a.hidden=!g,h.textContent=g?"\u0418\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435":"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443"}function H(){if(!E)return;let{recorder:w,stream:N,timer:B}=E;E=null,clearTimeout(B),w?.state==="recording"&&w.stop(),N.getTracks().forEach(z=>z.stop()),o.disabled=!1}function V(){H(),W(),h.textContent="\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443."}a.onclick=()=>{if(!(!g||E||!t.open)){W();try{let w=r.captureStream(24),N=E={stream:w},B=N.recorder=new MediaRecorder(w,{mimeType:g,videoBitsPerSecond:42e5}),z=[];B.ondataavailable=ee=>{ee.data.size&&z.push(ee.data)},B.onerror=()=>{E===N&&V()},B.onstop=()=>{if(E!==N)return;if(!N.ended||!z.length){V();return}H();let ee=g.split(";")[0],ae=ee.split("/")[1];v=new File(z,["dogport",m].join("-")+"."+ae,{type:ee}),l.href=URL.createObjectURL(v),l.download=v.name,l.hidden=!1,l.textContent="\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E \xB7 "+ae.toUpperCase(),a.hidden=!0,h.textContent="\u0413\u043E\u0442\u043E\u0432\u043E. \u0412\u0438\u0434\u0435\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",c.hidden=!navigator.canShare?.({files:[v]})},a.disabled=u.disabled=o.disabled=!0,P=performance.now(),p&&i.dispatchEvent(new Event("dogport-replay")),B.start(),I(P),N.timer=setTimeout(()=>{E===N&&B.state==="recording"&&(N.ended=!0,B.stop())},ph)}catch{V()}}},c.onclick=async()=>{if(v)try{await navigator.share({files:[v]})}catch(w){w.name!=="AbortError"&&(h.textContent="\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0444\u0430\u0439\u043B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.")}},u.onclick=()=>{I(performance.now()),r.toBlob(w=>{if(!w||!t.open)return;let N=document.createElement("a");N.href=URL.createObjectURL(w),N.download="dogport-"+m+".png",N.click(),setTimeout(()=>URL.revokeObjectURL(N.href),3e4)})},o.oninput=()=>{W(),I(performance.now())};let U=()=>{document.hidden&&E&&V()};function G(){cancelAnimationFrame(A),H(),W(),o.value="",document.removeEventListener("visibilitychange",U),f.width=f.height=1,T=M=null}return t.onclose=()=>{t.open||G()},n(".dismiss-card").onclick=()=>t.close(),t.onclick=w=>{if(w.target!==t)return;let N=t.getBoundingClientRect();(w.clientX<N.left||w.clientX>N.right||w.clientY<N.top||w.clientY>N.bottom)&&t.close()},{frame:b,open(w,N){G(),m=w,p=N,P=performance.now(),C=y=-1/0;let B=document.querySelector("canvas#fallback:not([hidden]),img#preview:not([hidden])");B&&(T=B),M=new Image,M.src="./dogs/"+Xt[e][w][0]+".webp",t.showModal(),document.addEventListener("visibilitychange",U),i.dispatchEvent(new Event("dogport-capture")),F(P)},close(){t.open&&t.close()}}}function ud(i,e,t){let n=t*t*(3-2*t),r=(i.x>e.x?-1:1)*Math.min(92,Math.abs(e.y-i.y)*.31);return{x:i.x+(e.x-i.x)*n+r*Math.sin(Math.PI*n),y:i.y+(e.y-i.y)*n-28*Math.sin(Math.PI*n)}}function fd(i,e){if(!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches||!i.width)return;let t=e.parentElement.querySelector(".resident:not([hidden])"),n=(t||e).getBoundingClientRect(),r={x:i.x+i.width*.5,y:i.y+i.height*.5},s={x:n.x+n.width*.5,y:t?n.y-8:n.y+n.height*.74};if(!n.width||s.y<0)return;let o=document.createElement("div");o.className="gift-flight",o.setAttribute("aria-hidden","true"),document.body.append(o);for(let a=0;a<10;a++){let l=document.createElement("i");a||(l.innerHTML='<svg viewBox="0 0 34 31"><path fill="#ffda79" stroke="#fff5c8" stroke-width="1.8" d="M17 29C15 27 2 19 2 10Q2 3 10 2Q14 2 17 7Q20 2 24 2Q32 3 32 10C32 19 19 27 17 29Z"/></svg>'),o.append(l);let c=Array.from({length:29},(h,u)=>{let f=u/28,d=ud(r,s,f),g=Math.sin(Math.PI*f),x=a?Math.sin(a*17)*g*8:0;return{opacity:Math.min(f*10,1,(1-f)*6)*(a?1-a*.075:1),transform:"translate("+Math.round(d.x+x)+"px,"+Math.round(d.y)+"px) translate(-50%,-50%) scale("+(a?.25+g*.85:.65+g*.52)+")"}});l.animate(c,{duration:950,delay:a*24,fill:"both"})}setTimeout(()=>o.remove(),1250)}function gh(i,e){let t=document.getElementById("help"),n=t.closest(".fund"),r=document.createElement("div");r.className="scene-rewards",r.hidden=!0,r.innerHTML='<button type="button" class="play-ending">\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0444\u0438\u043D\u0430\u043B</button><button type="button" class="get-card">\u041C\u043E\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430</button>',t.before(r);let s=r.firstChild,o=r.lastChild,a,l=!1,c=!1,h,u,f=()=>{clearTimeout(h);let g=l&&!i.hidden;s.hidden=!g,o.hidden=!c,r.hidden=!g&&!c,n.classList.toggle("is-complete",l),l?t.before(r):t.after(r),t.hidden=g,g&&(h=setTimeout(()=>{t.hidden=!1},7200))};s.onclick=()=>{i.dispatchEvent(new Event("dogport-replay")),f()},o.onclick=()=>{u??(u=mh(i,e)),u.open(a,l)};let d;return t.addEventListener("click",()=>{d=t.getBoundingClientRect(),l&&(c=!1,o.hidden=!0)},!0),{select(g){a!==g&&(a=g,c=!1,u?.close(),f())},goal(g){l!==g&&(l=g,f())},gift(g){g>0&&(c=!0,f(),fd(d||t.getBoundingClientRect(),i))},frame(g){u?.frame(g)}}}function xh(i){let e=i.closest(".visual,.art"),t=e.querySelector(".tools,.controls,#tools"),n=document.createElement("button");n.type="button",n.className="enlarge";let r=[document.querySelector("header"),...e.parentElement.children].filter(x=>x&&x!==e),s=new Set,o=document.createElement("div");o.className="zoom-tools",o.innerHTML='<strong></strong><div role="group" aria-label="\u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043D\u044B"></div>';let a=[1,1.3,1.65],l,c,h=1;function u(){l&&(l.zoom=h,l.updateProjectionMatrix(),c?.())}function f(x){h=x,o.querySelectorAll("button").forEach((m,p)=>m.setAttribute("aria-pressed",String(a[p]===h))),u()}for(let x of a){let m=document.createElement("button");m.type="button",m.textContent=x.toLocaleString("ru-RU")+"\xD7",m.addEventListener("click",()=>f(x)),o.lastElementChild.append(m)}e.prepend(o),e.querySelector("#home,#reset-view")?.addEventListener("click",()=>f(1));function d(x){let m=x?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443":"\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443";n.setAttribute("aria-label",m),n.title=m,n.setAttribute("aria-expanded",String(x));let p=x?"M9 3v6H3M15 3v6h6M3 15h6v6M15 21v-6h6":"M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6";n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>'}function g(){let x=e.classList.toggle("wide-scene");if(x){o.firstElementChild.textContent=document.querySelector("nav [aria-pressed=true]").textContent.trim(),f(1);for(let m of r)m.inert||(s.add(m),m.inert=!0)}else{for(let m of s)m.inert=!1;s.clear(),f(1)}d(x),n.focus({preventScroll:x})}return n.addEventListener("click",g),document.addEventListener("keydown",x=>{x.key==="Escape"&&e.classList.contains("wide-scene")&&!document.querySelector("dialog[open]")&&g()}),d(!1),t.append(n),(x,m)=>{l=x,c=m,l.zoom!==h&&u()}}var _h=[{slug:"sanni",id:"dca50498",name:"\u0421\u0430\u043D\u043D\u0438",who:"\u0421\u0430\u043D\u043D\u0438",model:4300,intro:"\u0414\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043B\u044E\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",story:"\u0421\u0430\u043D\u043D\u0438 \u043F\u0440\u0438\u0432\u0435\u0437\u043B\u0438 \u0438\u0437 \u0411\u0430\u0448\u043A\u0438\u0440\u0438\u0438. \u0421\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u043E\u0431\u0430\u043A \u0435\u0451 \u043B\u0435\u0433\u043A\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E \u0433\u043E\u043B\u0443\u0431\u044B\u043C \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u0448\u0430\u043F\u043E\u0447\u043A\u0435. \u041E\u043D\u0430 \u043B\u044E\u0431\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u043B\u044E\u0434\u0435\u0439.",post:4299,date:"17 \u043D\u043E\u044F\u0431\u0440\u044F 2026",focus:"50% 31%",wish:{label:"\u041A\u043E\u0440\u043C \u043D\u0430 \u043C\u0435\u0441\u044F\u0446",rub:2500,closed:!0}},{slug:"alfa",id:"dec8fc2a",name:"\u0410\u043B\u044C\u0444\u0430",who:"\u0410\u043B\u044C\u0444\u044B",model:2916,intro:"\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432 \u043A \u0438\u0433\u0440\u0435",story:"\u0410\u043B\u044C\u0444\u0430 \u043B\u044E\u0431\u0438\u0442 \u0431\u0435\u0433\u0430\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C. \u041D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0432\u043E\u0434\u043E\u043A. \u0421 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0441\u043E\u0431\u0430\u043A\u0430\u043C\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0441\u044F \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.",post:4360,date:"7 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"50% 46%",wish:{label:"\u0411\u0430\u043D\u043A\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:259,closed:!1}},{slug:"justin",id:"dad77ae7",name:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",who:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430",model:4271,intro:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C",story:"\u0423 \u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430 \u043E\u0434\u043D\u043E \u0443\u0445\u043E \u0437\u0430\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E, \u0430 \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0432\u044C\u0451\u0442\u0441\u044F. \u041E\u043D \u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u043C \u0443\u0447\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u043C\u0443 \u0438 \u0443\u0436\u0435 \u0443\u043C\u0435\u0435\u0442 \u043A\u0440\u0443\u0436\u0438\u0442\u044C\u0441\u044F \u0432 \u0442\u0430\u043D\u0446\u0435.",post:4378,date:"15 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"38% 38%",wish:{label:"\u0414\u0432\u0435 \u043C\u0438\u0441\u043A\u0438 \u0438\u0437 \u043D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0435\u0439 \u0441\u0442\u0430\u043B\u0438",details:"\u041E\u0431\u044A\u0451\u043C \u043A\u0430\u0436\u0434\u043E\u0439 \u043C\u0438\u0441\u043A\u0438 \u043E\u0442 2 \u043B.",rub:1e3,closed:!1}},{slug:"tolik",id:"df4b4347",name:"\u0422\u043E\u043B\u0438\u043A",who:"\u0422\u043E\u043B\u0438\u043A\u0430",model:4175,intro:"\u0412 \u043F\u0440\u0438\u044E\u0442\u0435 \u0435\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u043C\u0438\u043A\u0440\u043E-\u043B\u0430\u0431\u0440\u0430\u0434\u043E\u0440\u043E\u043C",story:"\u0422\u043E\u043B\u0438\u043A\u0430 \u043D\u0430\u0448\u043B\u0438 \u043D\u0430 \u0434\u0430\u0447\u0430\u0445. \u0423 \u043D\u0435\u0433\u043E \u0433\u043B\u0430\u0434\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438. \u0412\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u044B \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u043E\u043D \u0440\u0430\u0434\u0443\u0435\u0442\u0441\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0435 \u0441 \u043B\u044E\u0434\u044C\u043C\u0438.",post:4211,date:"20 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026",focus:"49% 49%",wish:{label:"\u0428\u043B\u0435\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 M",rub:3600,closed:!0}},{slug:"freesia",id:"dcc97d5b",name:"\u0424\u0440\u0435\u0437\u0438\u044F",who:"\u0424\u0440\u0435\u0437\u0438\u0438",model:3474,intro:"\u0421\u0430\u043C\u0430 \u043D\u0430\u0448\u043B\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u043F\u0440\u0438\u044E\u0442\u0443",story:"\u041E\u0434\u043D\u0430\u0436\u0434\u044B \u0437\u0438\u043C\u043E\u0439 \u0424\u0440\u0435\u0437\u0438\u044F \u0441\u0430\u043C\u0430 \u043F\u0440\u0438\u0448\u043B\u0430 \u043A \u0432\u043E\u0440\u043E\u0442\u0430\u043C \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430. \u041F\u043E \u0441\u043B\u043E\u0432\u0430\u043C \u0432\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u043E\u0432, \u0441\u0442\u043E\u0438\u0442 \u0441 \u043D\u0435\u0439 \u0437\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C, \u0438 \u043E\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0432\u0438\u043B\u044F\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u043E\u043C \u0438 \u043B\u0430\u0441\u0442\u0438\u0442\u044C\u0441\u044F.",post:3474,date:"6 \u043C\u0430\u0440\u0442\u0430 2026",focus:"40% 30%",wish:{label:"\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0438\u0437 \u0433\u043E\u0432\u044F\u0436\u044C\u0435\u0433\u043E \u043B\u0451\u0433\u043A\u043E\u0433\u043E",rub:400,closed:!1}},{slug:"gelya",id:"dfac97cb",name:"\u0413\u0435\u043B\u044F",who:"\u0413\u0435\u043B\u0438",model:3478,intro:"\u041F\u043E\u0447\u0435\u0448\u0438\u0442\u0435 \u0437\u0430 \u0443\u0448\u043A\u043E\u043C. \u0418 \u0437\u0430 \u0432\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0436\u0435!",story:"\u0413\u0435\u043B\u044F \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0451 \u0433\u043B\u0430\u0434\u044F\u0442 \u0438 \u0447\u0435\u0448\u0443\u0442. \u041D\u0430 \u0437\u0438\u043C\u043D\u0435\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D\u0430 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0432\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u043E\u0433\u0440\u0430\u0434\u044B.",post:3478,date:"10 \u043C\u0430\u0440\u0442\u0430 2026",focus:"35% 36%",wish:{label:"\u0414\u0432\u0435 \u0431\u0430\u043D\u043A\u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:1040,closed:!1}}];var Rl={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function vh(i,e,t){if(!Rl[e]?.includes(t)||!/^[a-z]+$/.test(i))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+i+"/?from="+e+"-"+t}var yh=new WeakMap;function dd(i,e,t){let n=i.length;if(n===0)return;let r=Math.min(e/n,e>530?96:77),s=r/2,o=n>=3||n===2&&Math.abs(i[0].x-i[1].x)<r&&Math.abs(i[0].y-i[1].y)<36,a=Math.min(t-19,Math.max(...i.map(c=>c.y)));o&&i.sort((c,h)=>c.x-h.x);let l=s;for(let[c,h]of i.entries()){let u=e-s-(o?r*(n-1-c):0);h.x=Math.round(Math.max(l,Math.min(u,h.x))),h.y=Math.round(Math.max(19,Math.min(t-19,o?a:h.y))),o&&(l=h.x+r)}}function Mh(i,e){let t=xh(i),n=gh(i,e);yh.set(document.querySelector("#range"),n.goal);let r=document.createElement("div");r.className="residents",i.parentNode.append(r);let s=document.createElement("dialog");s.className="resident-card",s.setAttribute("aria-labelledby","dog-name"),s.innerHTML='<img alt=""><button type="button" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\xD7</button><section><h2 id="dog-name"></h2><p></p><small></small><a class="to-tail">\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A <span aria-hidden="true">\u2192</span></a></section>',document.body.append(s),s.querySelector("button").onclick=()=>s.close(),s.onclick=x=>{x.target===s&&s.close()};let o;if(e==="kennels"||e==="care"){let x=function(){let m=location.hash.slice(1);if(!Rl[e].includes(m))return;let p=e==="kennels"?"view":"scene";document.querySelector("nav button[data-"+p+'="'+m+'"]')?.click()};queueMicrotask(x),window.addEventListener("hashchange",x)}function a(x){let m=s.querySelector("img");m.alt=x.name,m.style.objectPosition=x.focus,m.src="./dogs/"+x.slug+".webp",s.querySelector("h2").textContent=x.name,s.querySelector("p").textContent=x.story,s.querySelector("small").textContent="\u0418\u0437 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430 \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430 \xB7 "+x.date+(e==="care"?". \u042D\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u0440 \u0441\u0431\u043E\u0440\u0430. \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u0439 \u043E \u043B\u0435\u0447\u0435\u043D\u0438\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442.":"");let p=s.querySelector(".to-tail");p.href=vh(x.slug,e,o),p.setAttribute("aria-label","\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A \xB7 "+x.name),s.showModal()}let l=[],c=0,h=0,u=()=>{c=r.clientWidth,h=r.clientHeight};new ResizeObserver(u).observe(r);function f(x){o=x,n.select(x),r.replaceChildren(),u(),l=Xt[e][x].map((m,p)=>{let T=_h.find(v=>v.slug===m),M=document.createElement("button");return M.hidden=p>=(x==="road"?2:1),M.type="button",M.className="resident",M.textContent=T.name,M.dataset.dog=T.id,M.setAttribute("aria-haspopup","dialog"),M.setAttribute("aria-label",T.name+" \u2014 \u0444\u043E\u0442\u043E \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F"),M.onclick=()=>a(T),r.append(M),{slug:m,b:M}})}function d(x,m,p){t(m,p);for(let T of l){if(T.pet=null,x.traverse(M=>{M.userData.resident===T.slug&&(T.pet=M)}),!T.pet)throw Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C "+T.slug);T.pos=T.pet.position.clone()}return r.classList.add("projected"),()=>{let T=[];for(let{pet:M,b:v,pos:E}of l){let A=!0;for(let C=M;C;C=C.parent)if(!C.visible){A=!1;break}E.set(0,M.userData.labelY??0,.24).applyMatrix4(M.matrixWorld).project(m);let P=Math.abs(E.x)>1.05||Math.abs(E.y)>1.12;if(!A||P){v.hidden=!0;continue}v.hidden=!1,T.push({b:v,x:(1+E.x)*c/2,y:(1-E.y)*h/2+21})}dd(T,c,h);for(let{b:M,x:v,y:E}of T)M.style.transform="translate3d("+v+"px,"+E+"px,0) translate(-50%,-50%)"}}function g(x){for(let{slug:m,b:p}of l){let T=x.indexOf(m);p.hidden=T<0,p.style.order=T}}return{select:f,bind:d,illustration:g,gift:n.gift,frame:n.frame}}function bh(i,e){let t=document.querySelector("#range");return t.max=i,t.oninput=()=>e(t.valueAsNumber),n=>{t.value=n,yh.get(t)?.(n===i),t.setAttribute("aria-valuetext",n.toLocaleString("ru-RU")+" \u20BD \u0438\u0437 "+i.toLocaleString("ru-RU")+" \u20BD")}}var ru=0,gc=1,su=2;var xc=1,xa=2,Vn=3,Qn=0,jt=1,un=2,ii=0,Fi=1,Ks=2,_c=3,vc=4,ou=5,vi=100,au=101,lu=102,cu=103,hu=104,uu=200,fu=201,du=202,pu=203,Vo=204,Ho=205,mu=206,gu=207,xu=208,_u=209,vu=210,yu=211,Mu=212,bu=213,Tu=214,_a=0,va=1,ya=2,Oi=3,Ma=4,ba=5,Ta=6,wa=7,Sa=0,wu=1,Su=2,ri=0,Eu=1,Au=2,Cu=3,Ru=4,Iu=5,Pu=6,Lu=7,sc="attached",Du="detached",yc=300,qi=301,Yi=302,Ea=303,Aa=304,js=306,Tr=1e3,_i=1001,Go=1002,en=1003,Uu=1004;var Qs=1005;var ln=1006,Ca=1007;var Ti=1008;var Ln=1009,Mc=1010,bc=1011,Br=1012,Ra=1013,wi=1014,yn=1015,kr=1016,Ia=1017,Pa=1018,zr=1020,Tc=35902,wc=35899,Sc=1021,Ec=1022,fn=1023,wr=1026,Vr=1027,La=1028,Da=1029,Ac=1030,Ua=1031;var Na=1033,eo=33776,to=33777,no=33778,io=33779,Fa=35840,Oa=35841,Ba=35842,ka=35843,za=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,ja=37817,Qa=37818,el=37819,tl=37820,nl=37821,il=36492,rl=36494,sl=36495,ol=36283,al=36284,ll=36285,cl=36286;var ps=2300,Wo=2301,zo=2302,oc=2400,ac=2401,lc=2402;var Nu=3200,Fu=3201;var hl=0,Ou=1,si="",Ht="srgb",Bi="srgb-linear",ms="linear",xt="srgb";var Ui=7680;var cc=519,Bu=512,ku=513,zu=514,Cc=515,Vu=516,Hu=517,Gu=518,Wu=519,Xo=35044;var Rc="300 es",An=2e3,gs=2001;var ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,hs=Math.PI/180,Sr=180/Math.PI;function Rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Ic(i,e){return(i%e+e)%e}function pd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function md(i,e,t){return i!==e?(t-i)/(e-i):0}function us(i,e,t){return(1-t)*i+t*e}function gd(i,e,t,n){return us(i,e,1-Math.exp(-t*n))}function xd(i,e=1){return e-Math.abs(Ic(i,e*2)-e)}function _d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Md(i,e){return i+Math.random()*(e-i)}function bd(i){return i*(.5-Math.random())}function Td(i){i!==void 0&&(Th=i);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wd(i){return i*hs}function Sd(i){return i*Sr}function Ed(i){return(i&i-1)===0&&i!==0}function Ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:hs,RAD2DEG:Sr,generateUUID:Rn,clamp:at,euclideanModulo:Ic,mapLinear:pd,inverseLerp:md,lerp:us,damp:gd,pingpong:xd,smoothstep:_d,smootherstep:vd,randInt:yd,randFloat:Md,randFloatSpread:bd,seededRandom:Td,degToRad:wd,radToDeg:Sd,isPowerOfTwo:Ed,ceilPowerOfTwo:Ad,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Rd,normalize:gt,denormalize:En},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),A=Math.atan2(E,p*T);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let v=a*T;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new O,wh=new ti,et=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],T=r[1],M=r[4],v=r[7],E=r[2],A=r[5],P=r[8];return s[0]=o*x+a*T+l*E,s[3]=o*m+a*M+l*A,s[6]=o*p+a*v+l*P,s[1]=c*x+h*T+u*E,s[4]=c*m+h*M+u*A,s[7]=c*p+h*v+u*P,s[2]=f*x+d*T+g*E,s[5]=f*m+d*M+g*A,s[8]=f*p+d*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new et;function Pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=xs("canvas");return i.style.display="block",i}var Sh={};function Er(i){i in Sh||(Sh[i]=!0,console.warn(i))}function qu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Eh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var ht=Id();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=xs("canvas")),sr.width=e.width,sr.height=e.height;let r=sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=jn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ld=0,Dl=new O,kt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,r=_i,s=ln,o=Ti,a=fn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Rn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=yc;kt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,E=(p+1)/2,A=(h+f)/4,P=(u+x)/4,C=(g+m)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=P/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=C/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=P/s,r=C/s),this.set(n,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new kt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Tn):Tn.fromBufferAttribute(s,o),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),mo.subVectors(this.max,Qr),or.subVectors(e.a,Qr),ar.subVectors(e.b,Qr),lr.subVectors(e.c,Qr),fi.subVectors(ar,or),di.subVectors(lr,ar),Ii.subVectors(or,lr);let t=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,di.z,0,-di.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ii.y,Ii.x,0];return!Ul(t,or,ar,lr,mo)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,or,ar,lr,mo))?!1:(go.crossVectors(fi,di),t=[go.x,go.y,go.z],Ul(t,or,ar,lr,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new O,new O,new O,new O,new O,new O,new O,new O],Tn=new O,po=new In,or=new O,ar=new O,lr=new O,fi=new O,di=new O,Ii=new O,Qr=new O,mo=new O,go=new O,Pi=new O;function Ul(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Pi.fromArray(i,s);let a=r.x*Math.abs(Pi.x)+r.y*Math.abs(Pi.y)+r.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dd=new In,es=new O,Nl=new O,_n=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(Nl)),this.expandByPoint(es.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yn=new O,Fl=new O,xo=new O,pi=new O,Ol=new O,_o=new O,Bl=new O,vs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fl.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(Fl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=pi.dot(this.direction),l=-pi.dot(xo),c=pi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fl).addScaledVector(xo,f),d}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,r,s){Ol.subVectors(t,e),_o.subVectors(n,e),Bl.crossVectors(Ol,_o);let o=this.direction.dot(Bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(pi,_o));if(l<0)return null;let c=a*this.direction.dot(Ol.cross(pi));if(c<0||l+c>o)return null;let h=-a*pi.dot(Bl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,Nd)}lookAt(e,t,n){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),mi.crossVectors(n,on),mi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),mi.crossVectors(n,on)),mi.normalize(),vo.crossVectors(on,mi),r[0]=mi.x,r[4]=vo.x,r[8]=on.x,r[1]=mi.y,r[5]=vo.y,r[9]=on.y,r[2]=mi.z,r[6]=vo.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],M=n[7],v=n[11],E=n[15],A=r[0],P=r[4],C=r[8],y=r[12],b=r[1],I=r[5],F=r[9],W=r[13],H=r[2],V=r[6],U=r[10],G=r[14],w=r[3],N=r[7],B=r[11],z=r[15];return s[0]=o*A+a*b+l*H+c*w,s[4]=o*P+a*I+l*V+c*N,s[8]=o*C+a*F+l*U+c*B,s[12]=o*y+a*W+l*G+c*z,s[1]=h*A+u*b+f*H+d*w,s[5]=h*P+u*I+f*V+d*N,s[9]=h*C+u*F+f*U+d*B,s[13]=h*y+u*W+f*G+d*z,s[2]=g*A+x*b+m*H+p*w,s[6]=g*P+x*I+m*V+p*N,s[10]=g*C+x*F+m*U+p*B,s[14]=g*y+x*W+m*G+p*z,s[3]=T*A+M*b+v*H+E*w,s[7]=T*P+M*I+v*V+E*N,s[11]=T*C+M*F+v*U+E*B,s[15]=T*y+M*W+v*G+E*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,A=t*T+n*M+r*v+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=T*P,e[1]=(x*f*s-u*m*s-x*r*d+n*m*d+u*r*p-n*f*p)*P,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*P,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*P,e[4]=M*P,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*P,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*P,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*d+t*l*d)*P,e[8]=v*P,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*p-t*u*p)*P,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*P,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*P,e[12]=E*P,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*m+t*u*m)*P,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*P,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,T=l*c,M=l*h,v=l*u,E=n.x,A=n.y,P=n.z;return r[0]=(1-(x+p))*E,r[1]=(d+v)*E,r[2]=(g-M)*E,r[3]=0,r[4]=(d-v)*A,r[5]=(1-(f+p))*A,r[6]=(m+T)*A,r[7]=0,r[8]=(g+M)*P,r[9]=(m-T)*P,r[10]=(1-(f+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wn.copy(this);let c=1/s,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===An)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===gs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===An)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===gs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new O,wn=new it,Ud=new O(0,0,0),Nd=new O(1,1,1),mi=new O,vo=new O,on=new O,Ch=new it,Rh=new ti,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,Ih=new O,hr=new ti,Zn=new it,yo=new O,ts=new O,Od=new O,Bd=new ti,Ph=new O(1,0,0),Lh=new O(0,1,0),Dh=new O(0,0,1),Uh={type:"added"},kd={type:"removed"},ur={type:"childadded",child:null},kl={type:"childremoved",child:null},It=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new vn,n=new ti,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new et}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yo.copy(e):yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ts,yo,this.up):Zn.lookAt(yo,ts,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(Zn),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,Od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new O(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new O,Jn=new O,zl=new O,$n=new O,fr=new O,dr=new O,Nh=new O,Vl=new O,Hl=new O,Gl=new O,Wl=new dt,Xl=new dt,ql=new dt,Kn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Sn.subVectors(r,t),Jn.subVectors(n,t),zl.subVectors(e,t);let o=Sn.dot(Sn),a=Sn.dot(Jn),l=Sn.dot(zl),c=Jn.dot(Jn),h=Jn.dot(zl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wl,s.x),o.addScaledVector(Xl,s.y),o.addScaledVector(ql,s.z),o}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),Jn.subVectors(e,t),Sn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Sn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;fr.subVectors(r,n),dr.subVectors(s,n),Vl.subVectors(e,n);let l=fr.dot(Vl),c=dr.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,r);let h=fr.dot(Hl),u=dr.dot(Hl);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(fr,o);Gl.subVectors(e,s);let d=fr.dot(Gl),g=dr.dot(Gl);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(dr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Nh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Nh,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=Ic(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Yl(o,s,e+1/3),this.g=Yl(o,s,e),this.b=Yl(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ht.workingToColorSpace(Yt.copy(this),e),Math.round(at(Yt.r*255,0,255))*65536+Math.round(at(Yt.g*255,0,255))*256+Math.round(at(Yt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Ht){ht.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Mo);let n=us(gi.h,Mo.h,t),r=us(gi.s,Mo.s,t),s=us(gi.l,Mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new _;_.NAMES=Yu;var zd=0,Bn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Fi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new O,bo=new be,Vd=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xo&&(e.usage=this.usage),e}};var ki=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hd=0,xn=new it,Zl=new It,pr=new O,an=new In,ns=new In,Bt=new O,Nt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?Ms:ki)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(an.min,ns.min),an.expandByPoint(Bt),Bt.addVectors(an.max,ns.max),an.expandByPoint(Bt)):(an.expandByPoint(ns.min),an.expandByPoint(ns.max))}an.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),Bt.add(pr)),r=Math.max(r,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new O,l[C]=new O;let c=new O,h=new O,u=new O,f=new be,d=new be,g=new be,x=new O,m=new O;function p(C,y,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[y].add(x),a[b].add(x),l[C].add(m),l[y].add(m),l[b].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,y=T.length;C<y;++C){let b=T[C],I=b.start,F=b.count;for(let W=I,H=I+F;W<H;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let M=new O,v=new O,E=new O,A=new O;function P(C){E.fromBufferAttribute(r,C),A.copy(E);let y=a[C];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(A,y);let I=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,y=T.length;C<y;++C){let b=T[C],I=b.start,F=b.count;for(let W=I,H=I+F;W<H;W+=3)P(e.getX(W+0)),P(e.getX(W+1)),P(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new it,Li=new vs,To=new _n,Oh=new O,wo=new O,So=new O,Eo=new O,Jl=new O,Ao=new O,Bh=new O,Co=new O,Gt=class extends It{constructor(e=new Nt,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Jl.fromBufferAttribute(u,e),o?Ao.addScaledVector(Jl,h):Ao.addScaledVector(Jl.sub(t),h))}t.add(Ao)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(To.containsPoint(Li.origin)===!1&&(Li.intersectSphere(To,Oh)===null||Li.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=T,E=M;v<E;v+=3){let A=a.getX(v),P=a.getX(v+1),C=a.getX(v+2);r=Ro(this,p,e,n,c,h,u,A,P,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=Ro(this,o,e,n,c,h,u,T,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=T,E=M;v<E;v+=3){let A=v,P=v+1,C=v+2;r=Ro(this,p,e,n,c,h,u,A,P,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=m,M=m+1,v=m+2;r=Ro(this,o,e,n,c,h,u,T,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Gd(i,e,t,n,r,s,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Qn,a),l===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:i}}function Ro(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,wo),i.getVertexPosition(l,So),i.getVertexPosition(c,Eo);let h=Gd(i,e,t,n,wo,So,Eo,Bh);if(h){let u=new O;Kn.getBarycoord(Bh,wo,So,Eo,u),r&&(h.uv=Kn.getInterpolatedAttribute(r,a,l,c,u,new be)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,a,l,c,u,new be)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Kn.getNormal(wo,So,Eo,f.normal),h.face=f,h.barycoord=u}return h}var zn=class i extends Nt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(x,m,p,T,M,v,E,A,P,C,y){let b=v/P,I=E/C,F=v/2,W=E/2,H=A/2,V=P+1,U=C+1,G=0,w=0,N=new O;for(let B=0;B<U;B++){let z=B*I-W;for(let ee=0;ee<V;ee++){let ae=ee*b-F;N[x]=ae*T,N[m]=z*M,N[p]=H,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[p]=A>0?1:-1,h.push(N.x,N.y,N.z),u.push(ee/P),u.push(1-B/C),G+=1}}for(let B=0;B<C;B++)for(let z=0;z<P;z++){let ee=f+z+V*B,ae=f+z+V*(B+1),se=f+(z+1)+V*(B+1),Se=f+(z+1)+V*B;l.push(ee,ae,Se),l.push(ae,se,Se),w+=6}a.addGroup(d,w,y),d+=w,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let r in n)e[r]=n[r]}return e}function Wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Zu={clone:Zi,merge:Zt},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bs=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new O,kh=new be,zh=new be,Kt=class extends bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,zh),t.subVectors(zh,kh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Jo=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(mr,gr,e,t);r.layers=this.layers,this.add(r);let s=new Kt(mr,gr,e,t);s.layers=this.layers,this.add(s);let o=new Kt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ts=class extends kt{constructor(e=[],t=qi,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ts(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zn(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ii});s.uniforms.tEquirect.value=t;let o=new Gt(r,s),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=ln),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Cn=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yd={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ws=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new O,Ss=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),r=gt(r,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,is=new O,_r=new O,vr=new O,yr=new be,rs=new be,Ju=new it,Io=new O,ss=new O,Po=new O,Vh=new be,$l=new be,Hh=new be,Es=class extends It{constructor(e=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ss(n,3,0,!1)),xr.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=xr,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Ju.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-vr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Lo(Io.set(-.5,-.5,0),vr,o,_r,r,s),Lo(ss.set(.5,-.5,0),vr,o,_r,r,s),Lo(Po.set(.5,.5,0),vr,o,_r,r,s),Vh.set(0,0),$l.set(1,0),Hh.set(1,1);let a=e.ray.intersectTriangle(Io,ss,Po,!1,is);if(a===null&&(Lo(ss.set(-.5,.5,0),vr,o,_r,r,s),$l.set(0,1),a=e.ray.intersectTriangle(Io,Po,ss,!1,is),a===null))return;let l=e.ray.origin.distanceTo(is);l<e.near||l>e.far||t.push({distance:l,point:is.clone(),uv:Kn.getInterpolation(is,Io,ss,Po,Vh,$l,Hh,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Lo(i,e,t,n,r,s){yr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(rs.x=s*yr.x-r*yr.y,rs.y=r*yr.x+s*yr.y):rs.copy(yr),i.copy(e),i.x+=rs.x,i.y+=rs.y,i.applyMatrix4(Ju)}var Gh=new O,Wh=new dt,Xh=new dt,Zd=new O,qh=new it,Do=new O,Kl=new _n,Yh=new it,jl=new vs,As=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sc,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(r),e.ray.intersectsSphere(Kl)!==!1&&(Yh.copy(r).invert(),jl.copy(e.ray).applyMatrix4(Yh),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Wh.fromBufferAttribute(r.attributes.skinIndex,e),Xh.fromBufferAttribute(r.attributes.skinWeight,e),Gh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Xh.getComponent(s);if(o!==0){let a=Wh.getComponent(s);qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Zd.copy(Gh).applyMatrix4(qh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zi=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends kt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zh=new it,Jd=new it,Cs=class i{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Jd;Zh.multiplyMatrices(a,t[s]),Zh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,fn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zi),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Rs=class extends Dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new it,Jh=new it,Uo=[],$h=new In,$d=new it,os=new Gt,as=new _n,Hi=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),$h.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union($h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),as.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(as)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),e.ray.intersectsSphere(as)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),Jh.multiplyMatrices(n,Mr),os.matrixWorld=Jh,os.raycast(e,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=s,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(r*this.count),r,this.count,La,yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new O,Kd=new O,jd=new et,Fn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ql.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ql),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jd.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new _n,Qd=new be(.5,.5),No=new O,Ir=class{constructor(e=new Fn,t=new Fn,n=new Fn,r=new Fn,s=new Fn,o=new Fn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],T=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-o,d-h,p-g,E-T).normalize(),r[1].setComponents(c+o,d+h,p+g,E+T).normalize(),r[2].setComponents(c+a,d+u,p+x,E+M).normalize(),r[3].setComponents(c-a,d-u,p-x,E-M).normalize(),n)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,d-f,p-m,E-v).normalize();else if(r[4].setComponents(c-l,d-f,p-m,E-v).normalize(),t===An)r[5].setComponents(c+l,d+f,p+m,E+v).normalize();else if(t===gs)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Qd.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(No.x=r.normal.x>0?e.max.x:e.min.x,No.y=r.normal.y>0?e.max.y:e.min.y,No.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Is=class extends kt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ps=class extends kt{constructor(e,t,n=wi,r,s,o,a=en,l=en,c,h=wr,u=1){if(h!==wr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ls=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ds=class i extends Nt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;T(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function T(){let v=new O,E=new O,A=0,P=(t-e)/n;for(let C=0;C<=s;C++){let y=[],b=C/s,I=b*(t-e)+e;for(let F=0;F<=r;F++){let W=F/r,H=W*l+a,V=Math.sin(H),U=Math.cos(H);E.x=I*V,E.y=-b*n+m,E.z=I*U,u.push(E.x,E.y,E.z),v.set(V,P,U).normalize(),f.push(v.x,v.y,v.z),d.push(W,1-b),y.push(g++)}x.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){let b=x[y][C],I=x[y+1][C],F=x[y+1][C+1],W=x[y][C+1];(e>0||y!==0)&&(h.push(b,I,W),A+=3),(t>0||y!==s-1)&&(h.push(I,F,W),A+=3)}c.addGroup(p,A,0),p+=A}function M(v){let E=g,A=new be,P=new O,C=0,y=v===!0?e:t,b=v===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let F=0;F<=r;F++){let H=F/r*l+a,V=Math.cos(H),U=Math.sin(H);P.x=y*U,P.y=m*b,P.z=y*V,u.push(P.x,P.y,P.z),f.push(0,b,0),A.x=V*.5+.5,A.y=U*.5*b+.5,d.push(A.x,A.y),g++}for(let F=0;F<r;F++){let W=E+F,H=I+F;v===!0?h.push(H,H+1,W):h.push(H+1,H,W),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jo=class i extends Nt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let M=new O,v=new O,E=new O;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],v),d(t[A+2],E),l(M,v,E,T)}function l(T,M,v,E){let A=E+1,P=[];for(let C=0;C<=A;C++){P[C]=[];let y=T.clone().lerp(v,C/A),b=M.clone().lerp(v,C/A),I=A-C;for(let F=0;F<=I;F++)F===0&&C===A?P[C][F]=y:P[C][F]=y.clone().lerp(b,F/I)}for(let C=0;C<A;C++)for(let y=0;y<2*(A-C)-1;y++){let b=Math.floor(y/2);y%2===0?(f(P[C][b+1]),f(P[C+1][b]),f(P[C][b])):(f(P[C][b+1]),f(P[C+1][b+1]),f(P[C+1][b]))}}function c(T){let M=new O;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(T),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let T=new O;for(let M=0;M<s.length;M+=3){T.x=s[M+0],T.y=s[M+1],T.z=s[M+2];let v=m(T)/2/Math.PI+.5,E=p(T)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let M=o[T+0],v=o[T+2],E=o[T+4],A=Math.max(M,v,E),P=Math.min(M,v,E);A>.9&&P<.1&&(M<.2&&(o[T+0]+=1),v<.2&&(o[T+2]+=1),E<.2&&(o[T+4]+=1))}}function f(T){s.push(T.x,T.y,T.z)}function d(T,M){let v=T*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let T=new O,M=new O,v=new O,E=new O,A=new be,P=new be,C=new be;for(let y=0,b=0;y<s.length;y+=9,b+=6){T.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),A.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),E.copy(T).add(M).add(v).divideScalar(3);let I=m(E);x(A,b+0,T,I),x(P,b+2,M,I),x(C,b+4,v,I)}}function x(T,M,v,E){E<0&&T.x===1&&(o[M]=T.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new be:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,r=[],s=[],o=[],a=new O,l=new it;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pr=class extends cn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends Pr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Fo=new O,ec=new Dc,tc=new Dc,nc=new Dc,Lr=class extends cn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Fo.subVectors(r[0],r[1]).add(r[0]),c=Fo);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Fo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),tc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),tc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ec.calc(l),tc.calc(l),nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function ep(i,e){let t=1-i;return t*t*e}function tp(i,e){return 2*(1-i)*i*e}function np(i,e){return i*i*e}function fs(i,e,t,n){return ep(i,e)+tp(i,t)+np(i,n)}function ip(i,e){let t=1-i;return t*t*t*e}function rp(i,e){let t=1-i;return 3*t*t*i*e}function sp(i,e){return 3*(1-i)*i*i*e}function op(i,e){return i*i*i*e}function ds(i,e,t,n,r){return ip(i,e)+rp(i,t)+sp(i,n)+op(i,r)}var Us=class extends cn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ds(e,r.x,s.x,o.x,a.x),ds(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends cn{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ds(e,r.x,s.x,o.x,a.x),ds(e,r.y,s.y,o.y,a.y),ds(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ns=class extends cn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends cn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends cn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends cn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fs(e,r.x,s.x,o.x),fs(e,r.y,s.y,o.y),fs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Kh(a,l.x,c.x,h.x,u.x),Kh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},na=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:Lr,CubicBezierCurve:Us,CubicBezierCurve3:ea,EllipseCurve:Pr,LineCurve:Ns,LineCurve3:ta,QuadraticBezierCurve:Fs,QuadraticBezierCurve3:Os,SplineCurve:Bs}),ia=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new na[r.type]().fromJSON(r))}return this}},ks=class extends ia{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ns(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Fs(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Us(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Pr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dr=class extends ks{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ks().fromJSON(r))}return this}};function ap(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$u(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=fp(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return zs(s,o,t,a,l,c,0),o}function $u(i,e,t,n,r){let s;if(r===Tp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=jh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=jh(o/n|0,i[o],i[o+1],s);return s&&Ur(s,s.next)&&(Hs(s),s=s.next),s}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||At(t.prev,t,t.next)===0)){if(Hs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&xp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?cp(i,n,r,s):lp(i)){e.push(l.i,i.i,c.i),Hs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=hp(Gi(i),e),zs(i,e,t,n,r,s,2)):o===2&&up(i,e,t,n,r,s):zs(Gi(i),e,t,n,r,s,1);break}}}function lp(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&cs(r,a,s,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(At(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=hc(d,g,e,t,n),T=hc(x,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=T;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&cs(a,h,l,u,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&cs(a,h,l,u,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&cs(a,h,l,u,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=T;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&cs(a,h,l,u,c,f,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ur(n,r)&&ju(n,t,t.next,r)&&Vs(n,r)&&Vs(r,n)&&(e.push(n.i,t.i,r.i),Hs(t),Hs(t.next),t=i=r),t=t.next}while(t!==i);return Gi(t)}function up(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yp(o,a)){let l=Qu(o,a);o=Gi(o,o.next),l=Gi(l,l.next),zs(o,e,t,n,r,s,0),zs(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function fp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=$u(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(vp(c))}r.sort(dp);for(let s=0;s<r.length;s++)t=pp(r[s],t);return t}function dp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function pp(i,e){let t=mp(i,e);if(!t)return e;let n=Qu(t,i);return Gi(n,n.next),Gi(t,t.next)}function mp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ku(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Vs(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&gp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function gp(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function xp(i,e,t,n){let r=i;do r.z===0&&(r.z=hc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_p(r)}function _p(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function hc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ku(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function cs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Ku(i,e,t,n,r,s,o,a)}function yp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mp(i,e)&&(Vs(i,e)&&Vs(e,i)&&bp(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Ur(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function ju(i,e,t,n){let r=Bo(At(i,e,t)),s=Bo(At(i,e,n)),o=Bo(At(t,n,i)),a=Bo(At(t,n,e));return!!(r!==s&&o!==a||r===0&&Oo(i,t,e)||s===0&&Oo(i,n,e)||o===0&&Oo(t,i,n)||a===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function Mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vs(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function bp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qu(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function jh(i,e,t,n){let r=uc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var fc=class{static triangulate(e,t,n=2){return ap(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Qh(e),eu(n,e);let o=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,eu(n,t[l]);let a=fc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gs=class i extends Nt{constructor(e=new Dr([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:wp,M,v=!1,E,A,P,C;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),A=new O,P=new O,C=new O),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(c),b=y.shape,I=y.holes;if(!Ni.isClockWise(b)){b=b.reverse();for(let oe=0,k=I.length;oe<k;oe++){let Q=I[oe];Ni.isClockWise(Q)&&(I[oe]=Q.reverse())}}function W(oe){let Q=10000000000000001e-36,K=oe[0];for(let me=1;me<=oe.length;me++){let le=me%oe.length,ge=oe[le],Je=ge.x-K.x,Ve=ge.y-K.y,D=Je*Je+Ve*Ve,S=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(K.x),Math.abs(K.y)),Z=Q*S*S;if(D<=Z){oe.splice(le,1),me--;continue}K=ge}}W(b),I.forEach(W);let H=I.length,V=b;for(let oe=0;oe<H;oe++){let k=I[oe];b=b.concat(k)}function U(oe,k,Q){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(k,Q)}let G=b.length;function w(oe,k,Q){let K,me,le,ge=oe.x-k.x,Je=oe.y-k.y,Ve=Q.x-oe.x,D=Q.y-oe.y,S=ge*ge+Je*Je,Z=ge*D-Je*Ve;if(Math.abs(Z)>Number.EPSILON){let ie=Math.sqrt(S),de=Math.sqrt(Ve*Ve+D*D),re=k.x-Je/ie,Ue=k.y+ge/ie,Me=Q.x-D/de,Ne=Q.y+Ve/de,ke=((Me-re)*D-(Ne-Ue)*Ve)/(ge*D-Je*Ve);K=re+ge*ke-oe.x,me=Ue+Je*ke-oe.y;let _e=K*K+me*me;if(_e<=2)return new be(K,me);le=Math.sqrt(_e/2)}else{let ie=!1;ge>Number.EPSILON?Ve>Number.EPSILON&&(ie=!0):ge<-Number.EPSILON?Ve<-Number.EPSILON&&(ie=!0):Math.sign(Je)===Math.sign(D)&&(ie=!0),ie?(K=-Je,me=ge,le=Math.sqrt(S)):(K=ge,me=Je,le=Math.sqrt(S/2))}return new be(K/le,me/le)}let N=[];for(let oe=0,k=V.length,Q=k-1,K=oe+1;oe<k;oe++,Q++,K++)Q===k&&(Q=0),K===k&&(K=0),N[oe]=w(V[oe],V[Q],V[K]);let B=[],z,ee=N.concat();for(let oe=0,k=H;oe<k;oe++){let Q=I[oe];z=[];for(let K=0,me=Q.length,le=me-1,ge=K+1;K<me;K++,le++,ge++)le===me&&(le=0),ge===me&&(ge=0),z[K]=w(Q[K],Q[le],Q[ge]);B.push(z),ee=ee.concat(z)}let ae;if(m===0)ae=Ni.triangulateShape(V,I);else{let oe=[],k=[];for(let Q=0;Q<m;Q++){let K=Q/m,me=d*Math.cos(K*Math.PI/2),le=g*Math.sin(K*Math.PI/2)+x;for(let ge=0,Je=V.length;ge<Je;ge++){let Ve=U(V[ge],N[ge],le);xe(Ve.x,Ve.y,-me),K===0&&oe.push(Ve)}for(let ge=0,Je=H;ge<Je;ge++){let Ve=I[ge];z=B[ge];let D=[];for(let S=0,Z=Ve.length;S<Z;S++){let ie=U(Ve[S],z[S],le);xe(ie.x,ie.y,-me),K===0&&D.push(ie)}K===0&&k.push(D)}}ae=Ni.triangulateShape(oe,k)}let se=ae.length,Se=g+x;for(let oe=0;oe<G;oe++){let k=f?U(b[oe],ee[oe],Se):b[oe];v?(P.copy(E.normals[0]).multiplyScalar(k.x),A.copy(E.binormals[0]).multiplyScalar(k.y),C.copy(M[0]).add(P).add(A),xe(C.x,C.y,C.z)):xe(k.x,k.y,0)}for(let oe=1;oe<=h;oe++)for(let k=0;k<G;k++){let Q=f?U(b[k],ee[k],Se):b[k];v?(P.copy(E.normals[oe]).multiplyScalar(Q.x),A.copy(E.binormals[oe]).multiplyScalar(Q.y),C.copy(M[oe]).add(P).add(A),xe(C.x,C.y,C.z)):xe(Q.x,Q.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){let k=oe/m,Q=d*Math.cos(k*Math.PI/2),K=g*Math.sin(k*Math.PI/2)+x;for(let me=0,le=V.length;me<le;me++){let ge=U(V[me],N[me],K);xe(ge.x,ge.y,u+Q)}for(let me=0,le=I.length;me<le;me++){let ge=I[me];z=B[me];for(let Je=0,Ve=ge.length;Je<Ve;Je++){let D=U(ge[Je],z[Je],K);v?xe(D.x,D.y+M[h-1].y,M[h-1].x+Q):xe(D.x,D.y,u+Q)}}}J(),$();function J(){let oe=r.length/3;if(f){let k=0,Q=G*k;for(let K=0;K<se;K++){let me=ae[K];fe(me[2]+Q,me[1]+Q,me[0]+Q)}k=h+m*2,Q=G*k;for(let K=0;K<se;K++){let me=ae[K];fe(me[0]+Q,me[1]+Q,me[2]+Q)}}else{for(let k=0;k<se;k++){let Q=ae[k];fe(Q[2],Q[1],Q[0])}for(let k=0;k<se;k++){let Q=ae[k];fe(Q[0]+G*h,Q[1]+G*h,Q[2]+G*h)}}n.addGroup(oe,r.length/3-oe,0)}function $(){let oe=r.length/3,k=0;ue(V,k),k+=V.length;for(let Q=0,K=I.length;Q<K;Q++){let me=I[Q];ue(me,k),k+=me.length}n.addGroup(oe,r.length/3-oe,1)}function ue(oe,k){let Q=oe.length;for(;--Q>=0;){let K=Q,me=Q-1;me<0&&(me=oe.length-1);for(let le=0,ge=h+m*2;le<ge;le++){let Je=G*le,Ve=G*(le+1),D=k+K+Je,S=k+me+Je,Z=k+me+Ve,ie=k+K+Ve;Ee(D,S,Z,ie)}}}function xe(oe,k,Q){l.push(oe),l.push(k),l.push(Q)}function fe(oe,k,Q){j(oe),j(k),j(Q);let K=r.length/3,me=T.generateTopUV(n,r,K-3,K-2,K-1);L(me[0]),L(me[1]),L(me[2])}function Ee(oe,k,Q,K){j(oe),j(k),j(K),j(k),j(Q),j(K);let me=r.length/3,le=T.generateSideWallUV(n,r,me-6,me-3,me-2,me-1);L(le[0]),L(le[1]),L(le[3]),L(le[1]),L(le[2]),L(le[3])}function j(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function L(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new na[r.type]().fromJSON(r)),new i(n,e.options)}},wp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new be(s,o),new be(a,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-u),new be(f,1-g),new be(x,1-p)]:[new be(a,1-l),new be(h,1-u),new be(d,1-g),new be(m,1-p)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class i extends jo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xs=class i extends Nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*f-o;for(let M=0;M<c;M++){let v=M*u-s;g.push(v,-T,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let M=T+c*p,v=T+c*(p+1),E=T+1+c*(p+1),A=T+1+c*p;d.push(M,v,A),d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yi=class i extends Nt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let T=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-M),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let M=h[p][T+1],v=h[p][T],E=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&d.push(M,v,A),(p!==n-1||l<Math.PI)&&d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class i extends Nt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,T=(r+1)*d+g;o.push(x,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ys=class i extends Nt{constructor(e=new Os(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new be,h=new O,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function x(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),T(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],E=o.binormals[M];for(let A=0;A<=r;A++){let P=A/r*Math.PI*2,C=Math.sin(P),y=-Math.cos(P);l.x=y*v.x+C*E.x,l.y=y*v.y+C*E.y,l.z=y*v.z+C*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=r;v++){let E=(r+1)*(M-1)+(v-1),A=(r+1)*M+(v-1),P=(r+1)*M+v,C=(r+1)*(M-1)+v;g.push(E,A,C),g.push(A,P,C)}}function T(){for(let M=0;M<=t;M++)for(let v=0;v<=r;v++)c.x=M/t,c.y=v/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ni=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nr=class extends Bn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _(16777215),this.specular=new _(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends Wi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:s=e,a=2*t-n;break;case lc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=e,l=2*n-t;break;case lc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,T=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+T*o[c+E]+M*o[l+E]+v*o[u+E];return s}},aa=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},la=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ep(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Wo;var Mi=class extends hn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ps;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};ca.prototype.ValueTypeName="color";var ha=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName="number";var ua=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zs=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends hn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ps;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="vector";var da=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ef=new da,pa=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Js=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ic=new it,tu=new O,nu=new O,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var iu=new it,ls=new O,rc=new O,dc=class extends ma{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(ls),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),r.makeTranslation(-ls.x,-ls.y,-ls.z),iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu,n.coordinateSystem,n.reversedDepth)}},$s=class extends Fr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xi=class extends bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends ma{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ga=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Uc="\\[\\]\\.:\\/",Ap=new RegExp("["+Uc+"]","g"),Nc="[^"+Uc+"]",Cp="[^"+Uc.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Dp=new RegExp("^"+Rp+Ip+Pp+Lp+"$"),Up=["material","materials","bones","map"],mc=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Dp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Up.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=mc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);function Fc(i,e,t,n){let r=Np(n);switch(t){case Sc:return i*e;case La:return i*e/r.components*r.byteLength;case Da:return i*e/r.components*r.byteLength;case Ac:return i*e*2/r.components*r.byteLength;case Ua:return i*e*2/r.components*r.byteLength;case Ec:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case Na:return i*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case ka:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(e,8)/2;case za:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case rl:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case Ln:case Mc:return{byteLength:1,components:1};case Br:case bc:case kr:return{byteLength:2,components:1};case Ia:case Pa:return{byteLength:2,components:4};case wi:case Ra:case yn:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Op(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Bp,alphahash_pars_fragment:kp,alphamap_fragment:zp,alphamap_pars_fragment:Vp,alphatest_fragment:Hp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:$p,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:r0,color_pars_vertex:s0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:I0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:rm,normal_vertex:sm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:fm,premultiplied_alpha_fragment:dm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:ym,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Sm,skinnormal_vertex:Em,specularmap_fragment:Am,specularmap_pars_fragment:Cm,tonemapping_fragment:Rm,tonemapping_pars_fragment:Im,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:Om,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Hm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:Ym,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:$m,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:r1,meshphong_vert:s1,meshphong_frag:o1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:f1,shadow_vert:d1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},Ce={common:{diffuse:{value:new _(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Hn={basic:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new _(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new _(0)},specular:{value:new _(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Zt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new _(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Zt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new _(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Zt([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Zt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Zt([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Zt([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Zt([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Zt([Ce.lights,Ce.fog,{color:{value:new _(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Hn.physical={uniforms:Zt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _(0)},specularColor:{value:new _(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ul={r:0,b:0,g:0},Ji=new vn,x1=new it;function _1(i,e,t,n,r,s,o){let a=new _(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,E=g(M);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===js)?(h===void 0&&(h=new Gt(new zn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Zi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ji.copy(v.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(Ji)),h.material.toneMapped=ht.getTransfer(E.colorSpace)!==xt,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Gt(new Xs(2,2),new Pn({name:"BackgroundMaterial",uniforms:Zi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(ul,Lc(i)),n.buffers.color.setClear(ul.r,ul.g,ul.b,v,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:T}}function v1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(b,I,F,W,H){let V=!1,U=u(W,F,I);s!==U&&(s=U,c(s.object)),V=d(b,W,F,H),V&&g(b,W,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(b,I,F,W),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,F){let W=F.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let V=H[I.id];V===void 0&&(V={},H[I.id]=V);let U=V[W];return U===void 0&&(U=f(l()),V[W]=U),U}function f(b){let I=[],F=[],W=[];for(let H=0;H<t;H++)I[H]=0,F[H]=0,W[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:W,object:b,attributes:{},index:null}}function d(b,I,F,W){let H=s.attributes,V=I.attributes,U=0,G=F.getAttributes();for(let w in G)if(G[w].location>=0){let B=H[w],z=V[w];if(z===void 0&&(w==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),w==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),B===void 0||B.attribute!==z||z&&B.data!==z.data)return!0;U++}return s.attributesNum!==U||s.index!==W}function g(b,I,F,W){let H={},V=I.attributes,U=0,G=F.getAttributes();for(let w in G)if(G[w].location>=0){let B=V[w];B===void 0&&(w==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),w==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));let z={};z.attribute=B,B&&B.data&&(z.data=B.data),H[w]=z,U++}s.attributes=H,s.attributesNum=U,s.index=W}function x(){let b=s.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let F=s.newAttributes,W=s.enabledAttributes,H=s.attributeDivisors;F[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),H[b]!==I&&(i.vertexAttribDivisor(b,I),H[b]=I)}function T(){let b=s.newAttributes,I=s.enabledAttributes;for(let F=0,W=I.length;F<W;F++)I[F]!==b[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function M(b,I,F,W,H,V,U){U===!0?i.vertexAttribIPointer(b,I,F,H,V):i.vertexAttribPointer(b,I,F,W,H,V)}function v(b,I,F,W){x();let H=W.attributes,V=F.getAttributes(),U=I.defaultAttributeValues;for(let G in V){let w=V[G];if(w.location>=0){let N=H[G];if(N===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(N=b.instanceColor)),N!==void 0){let B=N.normalized,z=N.itemSize,ee=e.get(N);if(ee===void 0)continue;let ae=ee.buffer,se=ee.type,Se=ee.bytesPerElement,J=se===i.INT||se===i.UNSIGNED_INT||N.gpuType===Ra;if(N.isInterleavedBufferAttribute){let $=N.data,ue=$.stride,xe=N.offset;if($.isInstancedInterleavedBuffer){for(let fe=0;fe<w.locationSize;fe++)p(w.location+fe,$.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let fe=0;fe<w.locationSize;fe++)m(w.location+fe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let fe=0;fe<w.locationSize;fe++)M(w.location+fe,z/w.locationSize,se,B,ue*Se,(xe+z/w.locationSize*fe)*Se,J)}else{if(N.isInstancedBufferAttribute){for(let $=0;$<w.locationSize;$++)p(w.location+$,N.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let $=0;$<w.locationSize;$++)m(w.location+$);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let $=0;$<w.locationSize;$++)M(w.location+$,z/w.locationSize,se,B,z*Se,z/w.locationSize*$*Se,J)}}else if(U!==void 0){let B=U[G];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(w.location,B);break;case 3:i.vertexAttrib3fv(w.location,B);break;case 4:i.vertexAttrib4fv(w.location,B);break;default:i.vertexAttrib1fv(w.location,B)}}}}T()}function E(){C();for(let b in n){let I=n[b];for(let F in I){let W=I[F];for(let H in W)h(W[H].object),delete W[H];delete I[F]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let F in I){let W=I[F];for(let H in W)h(W[H].object),delete W[H];delete I[F]}delete n[b.id]}function P(b){for(let I in n){let F=n[I];if(F[b.id]===void 0)continue;let W=F[b.id];for(let H in W)h(W[H].object),delete W[H];delete F[b.id]}}function C(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function y1(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function M1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let C=P===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ln&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==yn&&!C)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function b1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Fn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let T=s?0:n,M=T*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let E=0;E!==M;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function T1(i){let e=new WeakMap;function t(o,a){return a===Ea?o.mapping=qi:a===Aa&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ea||a===Aa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $o(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Gr=4,tf=[.125,.215,.35,.446,.526,.582],ji=20,Oc=new Xi,nf=new _,Bc=null,kc=0,zc=0,Vc=!1,Ki=(1+Math.sqrt(5))/2,Hr=1/Ki,rf=[new O(-Ki,Hr,0),new O(Ki,Hr,0),new O(-Hr,0,Ki),new O(Hr,0,Ki),new O(0,Ki,-Hr),new O(0,Ki,Hr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],w1=new O,pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=w1}=s;Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,kc,zc),this._renderer.xr.enabled=Vc,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:kr,format:fn,colorSpace:Bi,depthBuffer:!1},r=sf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(s)),this._blurMaterial=E1(s,e,t)}return r}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,n,r,s){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(nf),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new kn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new Gt(new zn,x),p=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,p=!0):(x.color.copy(nf),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let E=this._cubeSize;fl(r,v*E,M>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===qi||e.mapping===Yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rf[(r-s-1)%rf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ji-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ji;m>ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let p=[],T=0;for(let P=0;P<ji;++P){let C=P/x,y=Math.exp(-C*C/2);p.push(y),P===0?T+=y:P<m&&(T+=2*y)}for(let P=0;P<p.length;P++)p[P]=p[P]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[r],E=3*v*(r>M-Gr?r-M+Gr:0),A=4*(this._cubeSize-v);fl(t,E,A,3*v,2*v),l.setRenderTarget(t),l.render(u,Oc)}};function S1(i){let e=[],t=[],n=[],r=i,s=i-Gr+1+tf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Gr?l=tf[o-i+Gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let A=0;A<d;A++){let P=A%3*2/3-1,C=A>2?0:-1,y=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];T.set(y,x*g*A),M.set(f,m*g*A);let b=[A,A,A,A,A,A];v.set(b,p*g*A)}let E=new Nt;E.setAttribute("position",new Dt(T,x)),E.setAttribute("uv",new Dt(M,m)),E.setAttribute("faceIndex",new Dt(v,p)),e.push(E),r>Gr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sf(i,e,t){let n=new On(i,e,t);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function E1(i,e,t){let n=new Float32Array(ji),r=new O(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function of(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function af(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function A1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ea||l===Aa,h=l===qi||l===Yi;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new pl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new pl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function C1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function R1(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let M=0,v=T.length;M<v;M+=3){let E=T[M+0],A=T[M+1],P=T[M+2];f.push(E,A,A,P,P,E)}}else if(g!==void 0){let T=g.array;x=g.version;for(let M=0,v=T.length/3-1;M<v;M+=3){let E=M+0,A=M+1,P=M+2;f.push(E,A,A,P,P,E)}}else return;let m=new(Pc(f)?Ms:ki)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function I1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*x[T];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function L1(i,e,t){let n=new WeakMap,r=new dt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*E*4*u),P=new _s(A,v,E,u);P.type=yn,P.needsUpdate=!0;let C=M*4;for(let b=0;b<u;b++){let I=m[b],F=p[b],W=T[b],H=v*E*4*b;for(let V=0;V<I.count;V++){let U=V*C;d===!0&&(r.fromBufferAttribute(I,V),A[H+U+0]=r.x,A[H+U+1]=r.y,A[H+U+2]=r.z,A[H+U+3]=0),g===!0&&(r.fromBufferAttribute(F,V),A[H+U+4]=r.x,A[H+U+5]=r.y,A[H+U+6]=r.z,A[H+U+7]=0),x===!0&&(r.fromBufferAttribute(W,V),A[H+U+8]=r.x,A[H+U+9]=r.y,A[H+U+10]=r.z,A[H+U+11]=W.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new be(v,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function D1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ef=new kt,lf=new Ps(1,1),Af=new _s,Cf=new Zo,Rf=new Ts,cf=[],hf=[],uf=new Float32Array(16),ff=new Float32Array(9),df=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=cf[r];if(s===void 0&&(s=new Float32Array(r),cf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gl(i,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),Ot(t,n)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),Ot(t,n)}}function z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),Ot(t,n)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function X1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function J1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(lf.compareFunction=Cc,s=lf):s=Ef,t.setTexture2D(e||s,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cf,r)}function K1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Rf,r)}function j1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Af,r)}function Q1(i){switch(i){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return V1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ag(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function fg(i,e){i.uniform2uiv(this.addr,e)}function dg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){let n=this.cache,r=e.length,s=gl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ef,s[o])}function gg(i,e,t){let n=this.cache,r=e.length,s=gl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Cf,s[o])}function xg(i,e,t){let n=this.cache,r=e.length,s=gl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Rf,s[o])}function _g(i,e,t){let n=this.cache,r=e.length,s=gl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Af,s[o])}function vg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return rg;case 35675:return sg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q1(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){let n=i.name,r=n.length;for(Hc.lastIndex=0;;){let s=Hc.exec(n),o=Hc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){pf(t,c===void 0?new Gc(a,i,e):new Wc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xc(a),pf(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);yg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mg=37297,bg=0;function Tg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gf=new et;function wg(i){ht._getMatrix(gf,ht.workingColorSpace,i);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ms:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Tg(i.getShaderSource(e),a)}else return s}function Sg(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,e){let t;switch(e){case Eu:t="Linear";break;case Au:t="Reinhard";break;case Cu:t="Cineon";break;case Ru:t="ACESFilmic";break;case Pu:t="AgX";break;case Lu:t="Neutral";break;case Iu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new O;function Ag(){ht.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Rg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function _f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Pg,Dg)}var Lg=new Map;function Dg(i,e){let t=rt[e];if(t===void 0){let n=Lg.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(Ug,Ng)}function Ng(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Og(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:e="ENVMAP_TYPE_CUBE";break;case js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yi&&(e="ENVMAP_MODE_REFRACTION"),e}function kg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sa:e="ENVMAP_BLENDING_MULTIPLY";break;case wu:e="ENVMAP_BLENDING_MIX";break;case Su:e="ENVMAP_BLENDING_ADD";break}return e}function zg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vg(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fg(t),c=Og(t),h=Bg(t),u=kg(t),f=zg(t),d=Cg(t),g=Rg(s),x=r.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?rt.tonemapping_pars_fragment:"",t.toneMapping!==ri?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Sg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=qc(o),o=_f(o,t),o=vf(o,t),a=qc(a),a=_f(a,t),a=vf(a,t),o=yf(o),a=yf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=T+m+o,v=T+p+a,E=mf(r,r.VERTEX_SHADER,M),A=mf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",W=r.getShaderInfoLog(E)||"",H=r.getShaderInfoLog(A)||"",V=F.trim(),U=W.trim(),G=H.trim(),w=!0,N=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,A);else{let B=xf(r,E,"vertex"),z=xf(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+B+`
`+z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(U===""||G==="")&&(N=!1);N&&(I.diagnostics={runnable:w,programLog:V,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(E),r.deleteShader(A),C=new Wr(r,x),y=Ig(r,x)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Mg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Hg=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function Gg(i,e,t,n,r,s,o){let a=new ys,l=new Yc,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,I,F,W){let H=F.fog,V=W.geometry,U=y.isMeshStandardMaterial?F.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),w=G&&G.mapping===js?G.image.height:null,N=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,z=B!==void 0?B.length:0,ee=0;V.morphAttributes.position!==void 0&&(ee=1),V.morphAttributes.normal!==void 0&&(ee=2),V.morphAttributes.color!==void 0&&(ee=3);let ae,se,Se,J;if(N){let pt=Hn[N];ae=pt.vertexShader,se=pt.fragmentShader}else ae=y.vertexShader,se=y.fragmentShader,l.update(y),Se=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);let $=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),xe=W.isInstancedMesh===!0,fe=W.isBatchedMesh===!0,Ee=!!y.map,j=!!y.matcap,L=!!G,oe=!!y.aoMap,k=!!y.lightMap,Q=!!y.bumpMap,K=!!y.normalMap,me=!!y.displacementMap,le=!!y.emissiveMap,ge=!!y.metalnessMap,Je=!!y.roughnessMap,Ve=y.anisotropy>0,D=y.clearcoat>0,S=y.dispersion>0,Z=y.iridescence>0,ie=y.sheen>0,de=y.transmission>0,re=Ve&&!!y.anisotropyMap,Ue=D&&!!y.clearcoatMap,Me=D&&!!y.clearcoatNormalMap,Ne=D&&!!y.clearcoatRoughnessMap,ke=Z&&!!y.iridescenceMap,_e=Z&&!!y.iridescenceThicknessMap,Pe=ie&&!!y.sheenColorMap,Ke=ie&&!!y.sheenRoughnessMap,He=!!y.specularMap,Re=!!y.specularColorMap,nt=!!y.specularIntensityMap,X=de&&!!y.transmissionMap,Te=de&&!!y.thicknessMap,Ae=!!y.gradientMap,Fe=!!y.alphaMap,ve=y.alphaTest>0,ce=!!y.alphaHash,ze=!!y.extensions,tt=ri;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(tt=i.toneMapping);let bt={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:se,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:fe,batchingColor:fe&&W._colorsTexture!==null,instancing:xe,instancingColor:xe&&W.instanceColor!==null,instancingMorph:xe&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Bi,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:j,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:w,aoMap:oe,lightMap:k,bumpMap:Q,normalMap:K,displacementMap:f&&me,emissiveMap:le,normalMapObjectSpace:K&&y.normalMapType===Ou,normalMapTangentSpace:K&&y.normalMapType===hl,metalnessMap:ge,roughnessMap:Je,anisotropy:Ve,anisotropyMap:re,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:Z,iridescenceMap:ke,iridescenceThicknessMap:_e,sheen:ie,sheenColorMap:Pe,sheenRoughnessMap:Ke,specularMap:He,specularColorMap:Re,specularIntensityMap:nt,transmission:de,transmissionMap:X,thicknessMap:Te,gradientMap:Ae,opaque:y.transparent===!1&&y.blending===Fi&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ve,alphaHash:ce,combine:y.combine,mapUv:Ee&&x(y.map.channel),aoMapUv:oe&&x(y.aoMap.channel),lightMapUv:k&&x(y.lightMap.channel),bumpMapUv:Q&&x(y.bumpMap.channel),normalMapUv:K&&x(y.normalMap.channel),displacementMapUv:me&&x(y.displacementMap.channel),emissiveMapUv:le&&x(y.emissiveMap.channel),metalnessMapUv:ge&&x(y.metalnessMap.channel),roughnessMapUv:Je&&x(y.roughnessMap.channel),anisotropyMapUv:re&&x(y.anisotropyMap.channel),clearcoatMapUv:Ue&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(y.sheenRoughnessMap.channel),specularMapUv:He&&x(y.specularMap.channel),specularColorMapUv:Re&&x(y.specularColorMap.channel),specularIntensityMapUv:nt&&x(y.specularIntensityMap.channel),transmissionMapUv:X&&x(y.transmissionMap.channel),thicknessMapUv:Te&&x(y.thicknessMap.channel),alphaMapUv:Fe&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(K||Ve),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!V.attributes.uv&&(Ee||Fe),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:W.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:le&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ze&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&y.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(T(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function T(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let b=g[y.type],I;if(b){let F=Hn[b];I=Zu.clone(F.uniforms)}else I=y.uniforms;return I}function E(y,b){let I;for(let F=0,W=h.length;F<W;F++){let H=h[F];if(H.cacheKey===b){I=H,++I.usedTimes;break}}return I===void 0&&(I=new Vg(i,b,y,s),h.push(I)),I}function A(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function P(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function Wg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Xg),n.length>1&&n.sort(f||bf),r.length>1&&r.sort(f||bf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function qg(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Tf,i.set(n,[o])):r>=s.length?(o=new Tf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new _};break;case"SpotLight":t={position:new O,direction:new O,color:new _,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new _,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new _,groundColor:new _};break;case"RectAreaLight":t={color:new _,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jg=0;function $g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kg(i){let e=new Yg,t=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,T=0,M=0,v=0,E=0,A=0,P=0;c.sort($g);for(let y=0,b=c.length;y<b;y++){let I=c[y],F=I.color,W=I.intensity,H=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*W,u+=F.g*W,f+=F.b*W;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],W);P++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,w=t.get(I);w.shadowIntensity=G.intensity,w.shadowBias=G.bias,w.shadowNormalBias=G.normalBias,w.shadowRadius=G.radius,w.shadowMapSize=G.mapSize,n.directionalShadow[d]=w,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,T++}n.directional[d]=U,d++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(F).multiplyScalar(W),U.distance=H,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[x]=U;let G=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,G.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,I.castShadow){let w=t.get(I);w.shadowIntensity=G.intensity,w.shadowBias=G.bias,w.shadowNormalBias=G.normalBias,w.shadowRadius=G.radius,w.shadowMapSize=G.mapSize,n.spotShadow[x]=w,n.spotShadowMap[x]=V,v++}x++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(F).multiplyScalar(W),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=U,m++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let G=I.shadow,w=t.get(I);w.shadowIntensity=G.intensity,w.shadowBias=G.bias,w.shadowNormalBias=G.normalBias,w.shadowRadius=G.radius,w.shadowMapSize=G.mapSize,w.shadowCameraNear=G.camera.near,w.shadowCameraFar=G.camera.far,n.pointShadow[g]=w,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(W),U.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=P,n.version=Jg++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function wf(i){let e=new Kg(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function jg(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new wf(i),e.set(r,[a])):s>=o.length?(a=new wf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function tx(i,e,t){let n=new Ir,r=new be,s=new be,o=new dt,a=new ra({depthPacking:Fu}),l=new sa,c={},h=t.maxTextureSize,u={[Qn]:jt,[jt]:Qn,[un]:un},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Qg,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let p=this.type;this.render=function(A,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=p!==Vn&&this.type===Vn,H=p===Vn&&this.type!==Vn;for(let V=0,U=A.length;V<U;V++){let G=A[V],w=G.shadow;if(w===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;r.copy(w.mapSize);let N=w.getFrameExtents();if(r.multiply(N),s.copy(w.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/N.x),r.x=s.x*N.x,w.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/N.y),r.y=s.y*N.y,w.mapSize.y=s.y)),w.map===null||W===!0||H===!0){let z=this.type!==Vn?{minFilter:en,magFilter:en}:{};w.map!==null&&w.map.dispose(),w.map=new On(r.x,r.y,z),w.map.texture.name=G.name+".shadowMap",w.camera.updateProjectionMatrix()}i.setRenderTarget(w.map),i.clear();let B=w.getViewportCount();for(let z=0;z<B;z++){let ee=w.getViewport(z);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),F.viewport(o),w.updateMatrices(G,z),n=w.getFrustum(),v(P,C,w.camera,G,this.type)}w.isPointLightShadow!==!0&&this.type===Vn&&T(w,C),w.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,I)};function T(A,P){let C=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new On(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,C,d,x,null)}function M(A,P,C,y){let b=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=b.uuid,W=P.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let V=H[W];V===void 0&&(V=b.clone(),H[W]=V,P.addEventListener("dispose",E)),b=V}if(b.visible=P.visible,b.wireframe=P.wireframe,y===Vn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=C}return b}function v(A,P,C,y,b){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let W=e.update(A),H=A.material;if(Array.isArray(H)){let V=W.groups;for(let U=0,G=V.length;U<G;U++){let w=V[U],N=H[w.materialIndex];if(N&&N.visible){let B=M(A,N,y,b);A.onBeforeShadow(i,A,P,C,W,B,w),i.renderBufferDirect(C,null,W,B,A,w),A.onAfterShadow(i,A,P,C,W,B,w)}}}else if(H.visible){let V=M(A,H,y,b);A.onBeforeShadow(i,A,P,C,W,V,null),i.renderBufferDirect(C,null,W,V,A,null),A.onAfterShadow(i,A,P,C,W,V,null)}}let F=A.children;for(let W=0,H=F.length;W<H;W++)v(F[W],P,C,y,b)}function E(A){A.target.removeEventListener("dispose",E);for(let C in c){let y=c[C],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var nx={[_a]:va,[ya]:Ta,[Ma]:wa,[Oi]:ba,[va]:_a,[Ta]:ya,[wa]:Ma,[ba]:Oi};function ix(i,e){function t(){let X=!1,Te=new dt,Ae=null,Fe=new dt(0,0,0,0);return{setMask:function(ve){Ae!==ve&&!X&&(i.colorMask(ve,ve,ve,ve),Ae=ve)},setLocked:function(ve){X=ve},setClear:function(ve,ce,ze,tt,bt){bt===!0&&(ve*=tt,ce*=tt,ze*=tt),Te.set(ve,ce,ze,tt),Fe.equals(Te)===!1&&(i.clearColor(ve,ce,ze,tt),Fe.copy(Te))},reset:function(){X=!1,Ae=null,Fe.set(-1,0,0,0)}}}function n(){let X=!1,Te=!1,Ae=null,Fe=null,ve=null;return{setReversed:function(ce){if(Te!==ce){let ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Te=ce;let tt=ve;ve=null,this.setClear(tt)}},getReversed:function(){return Te},setTest:function(ce){ce?$(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ce){Ae!==ce&&!X&&(i.depthMask(ce),Ae=ce)},setFunc:function(ce){if(Te&&(ce=nx[ce]),Fe!==ce){switch(ce){case _a:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ce}},setLocked:function(ce){X=ce},setClear:function(ce){ve!==ce&&(Te&&(ce=1-ce),i.clearDepth(ce),ve=ce)},reset:function(){X=!1,Ae=null,Fe=null,ve=null,Te=!1}}}function r(){let X=!1,Te=null,Ae=null,Fe=null,ve=null,ce=null,ze=null,tt=null,bt=null;return{setTest:function(pt){X||(pt?$(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(pt){Te!==pt&&!X&&(i.stencilMask(pt),Te=pt)},setFunc:function(pt,Xn,Nn){(Ae!==pt||Fe!==Xn||ve!==Nn)&&(i.stencilFunc(pt,Xn,Nn),Ae=pt,Fe=Xn,ve=Nn)},setOp:function(pt,Xn,Nn){(ce!==pt||ze!==Xn||tt!==Nn)&&(i.stencilOp(pt,Xn,Nn),ce=pt,ze=Xn,tt=Nn)},setLocked:function(pt){X=pt},setClear:function(pt){bt!==pt&&(i.clearStencil(pt),bt=pt)},reset:function(){X=!1,Te=null,Ae=null,Fe=null,ve=null,ce=null,ze=null,tt=null,bt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,M=null,v=null,E=null,A=null,P=new _(0,0,0),C=0,y=!1,b=null,I=null,F=null,W=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(w)[1]),U=G>=1):w.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),U=G>=2);let N=null,B={},z=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ae=new dt().fromArray(z),se=new dt().fromArray(ee);function Se(X,Te,Ae,Fe){let ve=new Uint8Array(4),ce=i.createTexture();i.bindTexture(X,ce),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Ae;ze++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Te+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ce}let J={};J[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Oi),Q(!1),K(gc),$(i.CULL_FACE),oe(ii);function $(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function ue(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function xe(X,Te){return u[X]!==Te?(i.bindFramebuffer(X,Te),u[X]=Te,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function fe(X,Te){let Ae=d,Fe=!1;if(X){Ae=f.get(Te),Ae===void 0&&(Ae=[],f.set(Te,Ae));let ve=X.textures;if(Ae.length!==ve.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ze=ve.length;ce<ze;ce++)Ae[ce]=i.COLOR_ATTACHMENT0+ce;Ae.length=ve.length,Fe=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ae)}function Ee(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let j={[vi]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[lu]:i.FUNC_REVERSE_SUBTRACT};j[cu]=i.MIN,j[hu]=i.MAX;let L={[uu]:i.ZERO,[fu]:i.ONE,[du]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(X,Te,Ae,Fe,ve,ce,ze,tt,bt,pt){if(X===ii){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),X!==ou){if(X!==m||pt!==y){if((p!==vi||v!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,v=vi),pt)switch(X){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}T=null,M=null,E=null,A=null,P.set(0,0,0),C=0,m=X,y=pt}return}ve=ve||Te,ce=ce||Ae,ze=ze||Fe,(Te!==p||ve!==v)&&(i.blendEquationSeparate(j[Te],j[ve]),p=Te,v=ve),(Ae!==T||Fe!==M||ce!==E||ze!==A)&&(i.blendFuncSeparate(L[Ae],L[Fe],L[ce],L[ze]),T=Ae,M=Fe,E=ce,A=ze),(tt.equals(P)===!1||bt!==C)&&(i.blendColor(tt.r,tt.g,tt.b,bt),P.copy(tt),C=bt),m=X,y=!1}function k(X,Te){X.side===un?ue(i.CULL_FACE):$(i.CULL_FACE);let Ae=X.side===jt;Te&&(Ae=!Ae),Q(Ae),X.blending===Fi&&X.transparent===!1?oe(ii):oe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let Fe=X.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),le(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function K(X){X!==ru?($(i.CULL_FACE),X!==I&&(X===gc?i.cullFace(i.BACK):X===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),I=X}function me(X){X!==F&&(U&&i.lineWidth(X),F=X)}function le(X,Te,Ae){X?($(i.POLYGON_OFFSET_FILL),(W!==Te||H!==Ae)&&(i.polygonOffset(Te,Ae),W=Te,H=Ae)):ue(i.POLYGON_OFFSET_FILL)}function ge(X){X?$(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Je(X){X===void 0&&(X=i.TEXTURE0+V-1),N!==X&&(i.activeTexture(X),N=X)}function Ve(X,Te,Ae){Ae===void 0&&(N===null?Ae=i.TEXTURE0+V-1:Ae=N);let Fe=B[Ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},B[Ae]=Fe),(Fe.type!==X||Fe.texture!==Te)&&(N!==Ae&&(i.activeTexture(Ae),N=Ae),i.bindTexture(X,Te||J[X]),Fe.type=X,Fe.texture=Te)}function D(){let X=B[N];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(X){ae.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ae.copy(X))}function Ke(X){se.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function He(X,Te){let Ae=c.get(Te);Ae===void 0&&(Ae=new WeakMap,c.set(Te,Ae));let Fe=Ae.get(X);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,X.name),Ae.set(X,Fe))}function Re(X,Te){let Fe=c.get(Te).get(X);l.get(Te)!==Fe&&(i.uniformBlockBinding(Te,Fe,X.__bindingPointIndex),l.set(Te,Fe))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,B={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,M=null,v=null,E=null,A=null,P=new _(0,0,0),C=0,y=!1,b=null,I=null,F=null,W=null,H=null,ae.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:xe,drawBuffers:fe,useProgram:Ee,setBlending:oe,setMaterial:k,setFlipSided:Q,setCullFace:K,setLineWidth:me,setPolygonOffset:le,setScissorTest:ge,activeTexture:Je,bindTexture:Ve,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:Z,texImage2D:ke,texImage3D:_e,updateUBOMapping:He,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:re,compressedTexSubImage3D:Ue,scissor:Pe,viewport:Ke,reset:nt}}function rx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return d?new OffscreenCanvas(D,S):xs("canvas")}function x(D,S,Z){let ie=1,de=Ve(D);if((de.width>Z||de.height>Z)&&(ie=Z/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let re=Math.floor(ie*de.width),Ue=Math.floor(ie*de.height);u===void 0&&(u=g(re,Ue));let Me=S?g(re,Ue):u;return Me.width=re,Me.height=Ue,Me.getContext("2d").drawImage(D,0,0,re,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+re+"x"+Ue+")."),Me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,S,Z,ie,de=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re=S;if(S===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){let Ue=de?ms:ht.getTransfer(ie);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=Ue===xt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(D,S){let Z;return D?S===null||S===wi||S===zr?Z=i.DEPTH24_STENCIL8:S===yn?Z=i.DEPTH32F_STENCIL8:S===Br&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===zr?Z=i.DEPTH_COMPONENT24:S===yn?Z=i.DEPTH_COMPONENT32F:S===Br&&(Z=i.DEPTH_COMPONENT16),Z}function E(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function A(D){let S=D.target;S.removeEventListener("dispose",A),C(S),S.isVideoTexture&&h.delete(S)}function P(D){let S=D.target;S.removeEventListener("dispose",P),b(S)}function C(D){let S=n.get(D);if(S.__webglInit===void 0)return;let Z=D.source,ie=f.get(Z);if(ie){let de=ie[S.__cacheKey];de.usedTimes--,de.usedTimes===0&&y(D),Object.keys(ie).length===0&&f.delete(Z)}n.remove(D)}function y(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let Z=D.source,ie=f.get(Z);delete ie[S.__cacheKey],o.memory.textures--}function b(D){let S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let de=0;de<S.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(S.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ie]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=D.textures;for(let ie=0,de=Z.length;ie<de;ie++){let re=n.get(Z[ie]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Z[ie])}n.remove(D)}let I=0;function F(){I=0}function W(){let D=I;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),I+=1,D}function H(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function V(D,S){let Z=n.get(D);if(D.isVideoTexture&&ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Z,D,S);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function U(D,S){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){J(Z,D,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function G(D,S){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){J(Z,D,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function w(D,S){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){$(Z,D,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let N={[Tr]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},B={[en]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},z={[Bu]:i.NEVER,[Wu]:i.ALWAYS,[ku]:i.LESS,[Cc]:i.LEQUAL,[zu]:i.EQUAL,[Gu]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function ee(D,S){if(S.type===yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ln||S.magFilter===Ca||S.magFilter===Qs||S.magFilter===Ti||S.minFilter===ln||S.minFilter===Ca||S.minFilter===Qs||S.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,N[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,N[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,N[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,B[S.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==Qs&&S.minFilter!==Ti||S.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ae(D,S){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",A));let ie=S.source,de=f.get(ie);de===void 0&&(de={},f.set(ie,de));let re=H(S);if(re!==D.__cacheKey){de[re]===void 0&&(de[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),de[re].usedTimes++;let Ue=de[D.__cacheKey];Ue!==void 0&&(de[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&y(S)),D.__cacheKey=re,D.__webglTexture=de[re].texture}return Z}function se(D,S,Z){return Math.floor(Math.floor(D/Z)/S)}function Se(D,S,Z,ie){let re=D.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,ie,S.data);else{re.sort((_e,Pe)=>_e.start-Pe.start);let Ue=0;for(let _e=1;_e<re.length;_e++){let Pe=re[Ue],Ke=re[_e],He=Pe.start+Pe.count,Re=se(Ke.start,S.width,4),nt=se(Pe.start,S.width,4);Ke.start<=He+1&&Re===nt&&se(Ke.start+Ke.count-1,S.width,4)===Re?Pe.count=Math.max(Pe.count,Ke.start+Ke.count-Pe.start):(++Ue,re[Ue]=Ke)}re.length=Ue+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let _e=0,Pe=re.length;_e<Pe;_e++){let Ke=re[_e],He=Math.floor(Ke.start/4),Re=Math.ceil(Ke.count/4),nt=He%S.width,X=Math.floor(He/S.width),Te=Re,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,nt,X,Te,Ae,Z,ie,S.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function J(D,S,Z){let ie=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=i.TEXTURE_3D);let de=ae(D,S),re=S.source;t.bindTexture(ie,D.__webglTexture,i.TEXTURE0+Z);let Ue=n.get(re);if(re.version!==Ue.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let Me=ht.getPrimaries(ht.workingColorSpace),Ne=S.colorSpace===si?null:ht.getPrimaries(S.colorSpace),ke=S.colorSpace===si||Me===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let _e=x(S.image,!1,r.maxTextureSize);_e=Je(S,_e);let Pe=s.convert(S.format,S.colorSpace),Ke=s.convert(S.type),He=M(S.internalFormat,Pe,Ke,S.colorSpace,S.isVideoTexture);ee(ie,S);let Re,nt=S.mipmaps,X=S.isVideoTexture!==!0,Te=Ue.__version===void 0||de===!0,Ae=re.dataReady,Fe=E(S,_e);if(S.isDepthTexture)He=v(S.format===Vr,S.type),Te&&(X?t.texStorage2D(i.TEXTURE_2D,1,He,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,He,_e.width,_e.height,0,Pe,Ke,null));else if(S.isDataTexture)if(nt.length>0){X&&Te&&t.texStorage2D(i.TEXTURE_2D,Fe,He,nt[0].width,nt[0].height);for(let ve=0,ce=nt.length;ve<ce;ve++)Re=nt[ve],X?Ae&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Pe,Ke,Re.data):t.texImage2D(i.TEXTURE_2D,ve,He,Re.width,Re.height,0,Pe,Ke,Re.data);S.generateMipmaps=!1}else X?(Te&&t.texStorage2D(i.TEXTURE_2D,Fe,He,_e.width,_e.height),Ae&&Se(S,_e,Pe,Ke)):t.texImage2D(i.TEXTURE_2D,0,He,_e.width,_e.height,0,Pe,Ke,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){X&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,He,nt[0].width,nt[0].height,_e.depth);for(let ve=0,ce=nt.length;ve<ce;ve++)if(Re=nt[ve],S.format!==fn)if(Pe!==null)if(X){if(Ae)if(S.layerUpdates.size>0){let ze=Fc(Re.width,Re.height,S.format,S.type);for(let tt of S.layerUpdates){let bt=Re.data.subarray(tt*ze/Re.data.BYTES_PER_ELEMENT,(tt+1)*ze/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,tt,Re.width,Re.height,1,Pe,bt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Re.width,Re.height,_e.depth,Pe,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,He,Re.width,Re.height,_e.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Re.width,Re.height,_e.depth,Pe,Ke,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,He,Re.width,Re.height,_e.depth,0,Pe,Ke,Re.data)}else{X&&Te&&t.texStorage2D(i.TEXTURE_2D,Fe,He,nt[0].width,nt[0].height);for(let ve=0,ce=nt.length;ve<ce;ve++)Re=nt[ve],S.format!==fn?Pe!==null?X?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ae&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re.width,Re.height,Pe,Ke,Re.data):t.texImage2D(i.TEXTURE_2D,ve,He,Re.width,Re.height,0,Pe,Ke,Re.data)}else if(S.isDataArrayTexture)if(X){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,He,_e.width,_e.height,_e.depth),Ae)if(S.layerUpdates.size>0){let ve=Fc(_e.width,_e.height,S.format,S.type);for(let ce of S.layerUpdates){let ze=_e.data.subarray(ce*ve/_e.data.BYTES_PER_ELEMENT,(ce+1)*ve/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Pe,Ke,ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Ke,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,_e.width,_e.height,_e.depth,0,Pe,Ke,_e.data);else if(S.isData3DTexture)X?(Te&&t.texStorage3D(i.TEXTURE_3D,Fe,He,_e.width,_e.height,_e.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Ke,_e.data)):t.texImage3D(i.TEXTURE_3D,0,He,_e.width,_e.height,_e.depth,0,Pe,Ke,_e.data);else if(S.isFramebufferTexture){if(Te)if(X)t.texStorage2D(i.TEXTURE_2D,Fe,He,_e.width,_e.height);else{let ve=_e.width,ce=_e.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(i.TEXTURE_2D,ze,He,ve,ce,0,Pe,Ke,null),ve>>=1,ce>>=1}}else if(nt.length>0){if(X&&Te){let ve=Ve(nt[0]);t.texStorage2D(i.TEXTURE_2D,Fe,He,ve.width,ve.height)}for(let ve=0,ce=nt.length;ve<ce;ve++)Re=nt[ve],X?Ae&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Pe,Ke,Re):t.texImage2D(i.TEXTURE_2D,ve,He,Pe,Ke,Re);S.generateMipmaps=!1}else if(X){if(Te){let ve=Ve(_e);t.texStorage2D(i.TEXTURE_2D,Fe,He,ve.width,ve.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Ke,_e)}else t.texImage2D(i.TEXTURE_2D,0,He,Pe,Ke,_e);m(S)&&p(ie),Ue.__version=re.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function $(D,S,Z){if(S.image.length!==6)return;let ie=ae(D,S),de=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let re=n.get(de);if(de.version!==re.__version||ie===!0){t.activeTexture(i.TEXTURE0+Z);let Ue=ht.getPrimaries(ht.workingColorSpace),Me=S.colorSpace===si?null:ht.getPrimaries(S.colorSpace),Ne=S.colorSpace===si||Ue===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ke=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,Pe=[];for(let ce=0;ce<6;ce++)!ke&&!_e?Pe[ce]=x(S.image[ce],!0,r.maxCubemapSize):Pe[ce]=_e?S.image[ce].image:S.image[ce],Pe[ce]=Je(S,Pe[ce]);let Ke=Pe[0],He=s.convert(S.format,S.colorSpace),Re=s.convert(S.type),nt=M(S.internalFormat,He,Re,S.colorSpace),X=S.isVideoTexture!==!0,Te=re.__version===void 0||ie===!0,Ae=de.dataReady,Fe=E(S,Ke);ee(i.TEXTURE_CUBE_MAP,S);let ve;if(ke){X&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,nt,Ke.width,Ke.height);for(let ce=0;ce<6;ce++){ve=Pe[ce].mipmaps;for(let ze=0;ze<ve.length;ze++){let tt=ve[ze];S.format!==fn?He!==null?X?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,tt.width,tt.height,He,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,nt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,tt.width,tt.height,He,Re,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,nt,tt.width,tt.height,0,He,Re,tt.data)}}}else{if(ve=S.mipmaps,X&&Te){ve.length>0&&Fe++;let ce=Ve(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,nt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe[ce].width,Pe[ce].height,He,Re,Pe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,nt,Pe[ce].width,Pe[ce].height,0,He,Re,Pe[ce].data);for(let ze=0;ze<ve.length;ze++){let bt=ve[ze].image[ce].image;X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,bt.width,bt.height,He,Re,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,nt,bt.width,bt.height,0,He,Re,bt.data)}}else{X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,He,Re,Pe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,nt,He,Re,Pe[ce]);for(let ze=0;ze<ve.length;ze++){let tt=ve[ze];X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,He,Re,tt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,nt,He,Re,tt.image[ce])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),re.__version=de.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function ue(D,S,Z,ie,de,re){let Ue=s.convert(Z.format,Z.colorSpace),Me=s.convert(Z.type),Ne=M(Z.internalFormat,Ue,Me,Z.colorSpace),ke=n.get(S),_e=n.get(Z);if(_e.__renderTarget=S,!ke.__hasExternalTextures){let Pe=Math.max(1,S.width>>re),Ke=Math.max(1,S.height>>re);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,re,Ne,Pe,Ke,S.depth,0,Ue,Me,null):t.texImage2D(de,re,Ne,Pe,Ke,0,Ue,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,de,_e.__webglTexture,0,me(S)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,de,_e.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(D,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let ie=S.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,re=v(S.stencilBuffer,de),Ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=me(S);le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,re,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,D)}else{let ie=S.textures;for(let de=0;de<ie.length;de++){let re=ie[de],Ue=s.convert(re.format,re.colorSpace),Me=s.convert(re.type),Ne=M(re.internalFormat,Ue,Me,re.colorSpace),ke=me(S);Z&&le(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ne,S.width,S.height):le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(S.depthTexture);ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let de=ie.__webglTexture,re=me(S);if(S.depthTexture.format===wr)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(S.depthTexture.format===Vr)le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ee(D){let S=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let de=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),S.__depthDisposeCallback=de}S.__boundDepthTexture=ie}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ie=D.texture.mipmaps;ie&&ie.length>0?fe(S.__webglFramebuffer[0],D):fe(S.__webglFramebuffer,D)}else if(Z){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=i.createRenderbuffer(),xe(S.__webglDepthbuffer[ie],D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}else{let ie=D.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xe(S.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,S,Z){let ie=n.get(D);S!==void 0&&ue(ie.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ee(D)}function L(D){let S=D.texture,Z=n.get(D),ie=n.get(S);D.addEventListener("dispose",P);let de=D.textures,re=D.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=S.version,o.memory.textures++),re){Z.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[Me]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)Z.__webglFramebuffer[Me][Ne]=i.createFramebuffer()}else Z.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Me=0;Me<S.mipmaps.length;Me++)Z.__webglFramebuffer[Me]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Me=0,Ne=de.length;Me<Ne;Me++){let ke=n.get(de[Me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&le(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){let Ne=de[Me];Z.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Me]);let ke=s.convert(Ne.format,Ne.colorSpace),_e=s.convert(Ne.type),Pe=M(Ne.internalFormat,ke,_e,Ne.colorSpace,D.isXRRenderTarget===!0),Ke=me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ee(i.TEXTURE_CUBE_MAP,S);for(let Me=0;Me<6;Me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ue(Z.__webglFramebuffer[Me][Ne],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ne);else ue(Z.__webglFramebuffer[Me],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Me=0,Ne=de.length;Me<Ne;Me++){let ke=de[Me],_e=n.get(ke),Pe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,_e.__webglTexture),ee(Pe,ke),ue(Z.__webglFramebuffer,D,ke,i.COLOR_ATTACHMENT0+Me,Pe,0),m(ke)&&p(Pe)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Me=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ie.__webglTexture),ee(Me,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ue(Z.__webglFramebuffer[Ne],D,S,i.COLOR_ATTACHMENT0,Me,Ne);else ue(Z.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,Me,0);m(S)&&p(Me),t.unbindTexture()}D.depthBuffer&&Ee(D)}function oe(D){let S=D.textures;for(let Z=0,ie=S.length;Z<ie;Z++){let de=S[Z];if(m(de)){let re=T(D),Ue=n.get(de).__webglTexture;t.bindTexture(re,Ue),p(re),t.unbindTexture()}}}let k=[],Q=[];function K(D){if(D.samples>0){if(le(D)===!1){let S=D.textures,Z=D.width,ie=D.height,de=i.COLOR_BUFFER_BIT,re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(D),Me=S.length>1;if(Me)for(let ke=0;ke<S.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ke=0;ke<S.length;ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[ke]);let _e=n.get(S[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,Z,ie,0,0,Z,ie,de,i.NEAREST),l===!0&&(k.length=0,Q.length=0,k.push(i.COLOR_ATTACHMENT0+ke),D.depthBuffer&&D.resolveDepthBuffer===!1&&(k.push(re),Q.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let ke=0;ke<S.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[ke]);let _e=n.get(S[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function me(D){return Math.min(r.maxSamples,D.samples)}function le(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ge(D){let S=o.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function Je(D,S){let Z=D.colorSpace,ie=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Bi&&Z!==si&&(ht.getTransfer(Z)===xt?(ie!==fn||de!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=w,this.rebindTextures=j,this.setupRenderTarget=L,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=le}function sx(i,e){function t(n,r=si){let s,o=ht.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===bc)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===fn)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Ac)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Va||n===Ha)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===za||n===Va)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ga)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===rl||n===sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===il)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:ox,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends ei{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Jc,p={},T=t.getContextAttributes(),M=null,v=null,E=[],A=[],P=new be,C=null,y=new Kt;y.viewport=new dt;let b=new Kt;b.viewport=new dt;let I=[y,b],F=new ga,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=E[J];return $===void 0&&($=new Cr,E[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=E[J];return $===void 0&&($=new Cr,E[J]=$),$.getGripSpace()},this.getHand=function(J){let $=E[J];return $===void 0&&($=new Cr,E[J]=$),$.getHandSpace()};function V(J){let $=A.indexOf(J.inputSource);if($===-1)return;let ue=E[$];ue!==void 0&&(ue.update(J.inputSource,J.frame,c||o),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let J=0;J<E.length;J++){let $=A[J];$!==null&&(A[J]=null,E[J].disconnect($))}W=null,H=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(M),d=null,f=null,u=null,r=null,v=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),T.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,xe=null,fe=null;T.depth&&(fe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=T.stencil?Vr:wr,xe=T.stencil?zr:wi);let Ee={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ee),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new On(f.textureWidth,f.textureHeight,{format:fn,type:Ln,depthTexture:new Ps(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new On(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Se.setContext(r),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(J){for(let $=0;$<J.removed.length;$++){let ue=J.removed[$],xe=A.indexOf(ue);xe>=0&&(A[xe]=null,E[xe].disconnect(ue))}for(let $=0;$<J.added.length;$++){let ue=J.added[$],xe=A.indexOf(ue);if(xe===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=A.length){A.push(ue),xe=Ee;break}else if(A[Ee]===null){A[Ee]=ue,xe=Ee;break}if(xe===-1)break}let fe=E[xe];fe&&fe.connect(ue)}}let w=new O,N=new O;function B(J,$,ue){w.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(ue.matrixWorld);let xe=w.distanceTo(N),fe=$.projectionMatrix.elements,Ee=ue.projectionMatrix.elements,j=fe[14]/(fe[10]-1),L=fe[14]/(fe[10]+1),oe=(fe[9]+1)/fe[5],k=(fe[9]-1)/fe[5],Q=(fe[8]-1)/fe[0],K=(Ee[8]+1)/Ee[0],me=j*Q,le=j*K,ge=xe/(-Q+K),Je=ge*-Q;if($.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Je),J.translateZ(ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),fe[10]===-1)J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ve=j+ge,D=L+ge,S=me-Je,Z=le+(xe-Je),ie=oe*L/D*Ve,de=k*L/D*Ve;J.projectionMatrix.makePerspective(S,Z,ie,de,Ve,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function z(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let $=J.near,ue=J.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),F.near=b.near=y.near=$,F.far=b.far=y.far=ue,(W!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,H=F.far),F.layers.mask=J.layers.mask|6,y.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let xe=J.parent,fe=F.cameras;z(F,xe);for(let Ee=0;Ee<fe.length;Ee++)z(fe[Ee],xe);fe.length===2?B(F,y,b):F.projectionMatrix.copy(y.projectionMatrix),ee(J,F,xe)};function ee(J,$,ue){ue===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(ue.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let ae=null;function se(J,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let xe=!1;ue.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let L=0;L<ue.length;L++){let oe=ue[L],k=null;if(d!==null)k=d.getViewport(oe);else{let K=u.getViewSubImage(f,oe);k=K.viewport,L===0&&(e.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(v))}let Q=I[L];Q===void 0&&(Q=new Kt,Q.layers.enable(L),Q.viewport=new dt,I[L]=Q),Q.matrix.fromArray(oe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(oe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(k.x,k.y,k.width,k.height),L===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push(Q)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(ue[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ue.length;L++){let oe=ue[L].camera;if(oe){let k=p[oe];k||(k=new Ls,p[oe]=k);let Q=u.getCameraImage(oe);k.sourceTexture=Q}}}}for(let ue=0;ue<E.length;ue++){let xe=A[ue],fe=E[ue];xe!==null&&fe!==void 0&&fe.update(xe,$,c||o)}ae&&ae(J,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Se=new Sf;Se.setAnimationLoop(se),this.setAnimationLoop=function(J){ae=J},this.dispose=function(){}}},$i=new vn,lx=new it;function cx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,T,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),M=T.envMap,v=T.envMapRotation;M&&(m.envMap.value=M,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler($i)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let v=M.program;n.uniformBlockBinding(T,v)}function c(T,M){let v=r[T.id];v===void 0&&(g(T),v=h(T),r[T.id]=v,T.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(T,E);let A=e.render.frame;s[T.id]!==A&&(f(T),s[T.id]=A)}function h(T){let M=u();T.__bindingPointIndex=M;let v=i.createBuffer(),E=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=r[T.id],v=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,P=v.length;A<P;A++){let C=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,b=C.length;y<b;y++){let I=C[y];if(d(I,A,y,E)===!0){let F=I.__offset,W=Array.isArray(I.value)?I.value:[I.value],H=0;for(let V=0;V<W.length;V++){let U=W[V],G=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+H,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,M,v,E){let A=T.value,P=M+"_"+v;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{let C=E[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return E[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(T){let M=T.uniforms,v=0,E=16;for(let P=0,C=M.length;P<C;P++){let y=Array.isArray(M[P])?M[P]:[M[P]];for(let b=0,I=y.length;b<I;b++){let F=y[b],W=Array.isArray(F.value)?F.value:[F.value];for(let H=0,V=W.length;H<V;H++){let U=W[H],G=x(U),w=v%E,N=w%G.boundary,B=w+N;v+=N,B!==0&&E-B<G.storage&&(v+=E-B),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=G.storage}}}let A=v%E;return A>0&&(v+=E-A),T.__size=v,T.__cache={},this}function x(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ml=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=Ht;let A=0,P=0,C=null,y=-1,b=null,I=new dt,F=new dt,W=null,H=new _(0),V=0,U=t.width,G=t.height,w=1,N=null,B=null,z=new dt(0,0,U,G),ee=new dt(0,0,U,G),ae=!1,se=new Ir,Se=!1,J=!1,$=new it,ue=new O,xe=new dt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function j(){return C===null?w:1}let L=n;function oe(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let q="webgl2";if(L=oe(q,R),L===null)throw oe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let k,Q,K,me,le,ge,Je,Ve,D,S,Z,ie,de,re,Ue,Me,Ne,ke,_e,Pe,Ke,He,Re,nt;function X(){k=new C1(L),k.init(),He=new sx(L,k),Q=new M1(L,k,e,He),K=new ix(L,k),Q.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),me=new P1(L),le=new Wg,ge=new rx(L,k,K,le,Q,He,me),Je=new T1(v),Ve=new A1(v),D=new Op(L),Re=new v1(L,D),S=new R1(L,D,me,Re),Z=new D1(L,S,D,me),_e=new L1(L,Q,ge),Me=new b1(le),ie=new Gg(v,Je,Ve,k,Q,Re,Me),de=new cx(v,le),re=new qg,Ue=new jg(k),ke=new _1(v,Je,Ve,K,Z,d,l),Ne=new tx(v,Z,Q),nt=new hx(L,me,Q,K),Pe=new y1(L,k,me),Ke=new I1(L,k,me),me.programs=ie.programs,v.capabilities=Q,v.extensions=k,v.properties=le,v.renderLists=re,v.shadowMap=Ne,v.state=K,v.info=me}X();let Te=new $c(v,L);this.xr=Te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=k.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=k.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(R){R!==void 0&&(w=R,this.setSize(U,G,!1))},this.getSize=function(R){return R.set(U,G)},this.setSize=function(R,q,te=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,G=q,t.width=Math.floor(R*w),t.height=Math.floor(q*w),te===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(U*w,G*w).floor()},this.setDrawingBufferSize=function(R,q,te){U=R,G=q,w=te,t.width=Math.floor(R*te),t.height=Math.floor(q*te),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,q,te,ne){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,q,te,ne),K.viewport(I.copy(z).multiplyScalar(w).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,q,te,ne){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,q,te,ne),K.scissor(F.copy(ee).multiplyScalar(w).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(R){K.setScissorTest(ae=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){B=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,te=!0){let ne=0;if(R){let Y=!1;if(C!==null){let ye=C.texture.format;Y=ye===Na||ye===Ua||ye===Da}if(Y){let ye=C.texture.type,Ie=ye===Ln||ye===wi||ye===Br||ye===zr||ye===Ia||ye===Pa,Be=ke.getClearColor(),De=ke.getClearAlpha(),$e=Be.r,Qe=Be.g,Xe=Be.b;Ie?(g[0]=$e,g[1]=Qe,g[2]=Xe,g[3]=De,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=$e,x[1]=Qe,x[2]=Xe,x[3]=De,L.clearBufferiv(L.COLOR,0,x))}else ne|=L.COLOR_BUFFER_BIT}q&&(ne|=L.DEPTH_BUFFER_BIT),te&&(ne|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ke.dispose(),re.dispose(),Ue.dispose(),le.dispose(),Je.dispose(),Ve.dispose(),Z.dispose(),Re.dispose(),nt.dispose(),ie.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Nn),Te.removeEventListener("sessionend",ah),Ci.stop()};function Ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=me.autoReset,q=Ne.enabled,te=Ne.autoUpdate,ne=Ne.needsUpdate,Y=Ne.type;X(),me.autoReset=R,Ne.enabled=q,Ne.autoUpdate=te,Ne.needsUpdate=ne,Ne.type=Y}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let q=R.target;q.removeEventListener("dispose",ce),ze(q)}function ze(R){tt(R),le.remove(R)}function tt(R){let q=le.get(R).programs;q!==void 0&&(q.forEach(function(te){ie.releaseProgram(te)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,te,ne,Y,ye){q===null&&(q=fe);let Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,Be=td(R,q,te,ne,Y);K.setMaterial(ne,Ie);let De=te.index,$e=1;if(ne.wireframe===!0){if(De=S.getWireframeAttribute(te),De===void 0)return;$e=2}let Qe=te.drawRange,Xe=te.attributes.position,ct=Qe.start*$e,vt=(Qe.start+Qe.count)*$e;ye!==null&&(ct=Math.max(ct,ye.start*$e),vt=Math.min(vt,(ye.start+ye.count)*$e)),De!==null?(ct=Math.max(ct,0),vt=Math.min(vt,De.count)):Xe!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,Xe.count));let Rt=vt-ct;if(Rt<0||Rt===1/0)return;Re.setup(Y,ne,Be,te,De);let Tt,Mt=Pe;if(De!==null&&(Tt=D.get(De),Mt=Ke,Mt.setIndex(Tt)),Y.isMesh)ne.wireframe===!0?(K.setLineWidth(ne.wireframeLinewidth*j()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(Y.isLine){let Ye=ne.linewidth;Ye===void 0&&(Ye=1),K.setLineWidth(Ye*j()),Y.isLineSegments?Mt.setMode(L.LINES):Y.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else Y.isPoints?Mt.setMode(L.POINTS):Y.isSprite&&Mt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ye=Y._multiDrawStarts,St=Y._multiDrawCounts,ft=Y._multiDrawCount,rn=De?D.get(De).bytesPerElement:1,rr=le.get(ne).currentProgram.getUniforms();for(let sn=0;sn<ft;sn++)rr.setValue(L,"_gl_DrawID",sn),Mt.render(Ye[sn]/rn,St[sn])}else if(Y.isInstancedMesh)Mt.renderInstances(ct,Rt,Y.count);else if(te.isInstancedBufferGeometry){let Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,St=Math.min(te.instanceCount,Ye);Mt.renderInstances(ct,Rt,St)}else Mt.render(ct,Rt)};function bt(R,q,te){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,fo(R,q,te),R.side=Qn,R.needsUpdate=!0,fo(R,q,te),R.side=un):fo(R,q,te)}this.compile=function(R,q,te=null){te===null&&(te=R),p=Ue.get(te),p.init(q),M.push(p),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==te&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ne=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ye=Y.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let Be=ye[Ie];bt(Be,te,Y),ne.add(Be)}else bt(ye,te,Y),ne.add(ye)}),p=M.pop(),ne},this.compileAsync=function(R,q,te=null){let ne=this.compile(R,q,te);return new Promise(Y=>{function ye(){if(ne.forEach(function(Ie){le.get(Ie).currentProgram.isReady()&&ne.delete(Ie)}),ne.size===0){Y(R);return}setTimeout(ye,10)}k.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pt=null;function Xn(R){pt&&pt(R)}function Nn(){Ci.stop()}function ah(){Ci.start()}let Ci=new Sf;Ci.setAnimationLoop(Xn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){pt=R,Te.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},Te.addEventListener("sessionstart",Nn),Te.addEventListener("sessionend",ah),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(q),q=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,q,C),p=Ue.get(R,M.length),p.init(q),M.push(p),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),se.setFromProjectionMatrix($,An,q.reversedDepth),J=this.localClippingEnabled,Se=Me.init(this.clippingPlanes,J),m=re.get(R,T.length),m.init(),T.push(m),Te.enabled===!0&&Te.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&Al(ye,q,-1/0,v.sortObjects)}Al(R,q,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,B),Ee=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ee&&ke.addToRenderList(m,R),this.info.render.frame++,Se===!0&&Me.beginShadows();let te=p.state.shadowsArray;Ne.render(te,R,q),Se===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let ye=q.cameras;if(Y.length>0)for(let Ie=0,Be=ye.length;Ie<Be;Ie++){let De=ye[Ie];ch(ne,Y,R,De)}Ee&&ke.render(R);for(let Ie=0,Be=ye.length;Ie<Be;Ie++){let De=ye[Ie];lh(m,R,De,De.viewport)}}else Y.length>0&&ch(ne,Y,R,q),Ee&&ke.render(R),lh(m,R,q);C!==null&&P===0&&(ge.updateMultisampleRenderTarget(C),ge.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,q),Re.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],Se===!0&&Me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Al(R,q,te,ne){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||se.intersectsSprite(R)){ne&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let Ie=Z.update(R),Be=R.material;Be.visible&&m.push(R,Ie,Be,te,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||se.intersectsObject(R))){let Ie=Z.update(R),Be=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),xe.copy(Ie.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Be)){let De=Ie.groups;for(let $e=0,Qe=De.length;$e<Qe;$e++){let Xe=De[$e],ct=Be[Xe.materialIndex];ct&&ct.visible&&m.push(R,Ie,ct,te,xe.z,Xe)}}else Be.visible&&m.push(R,Ie,Be,te,xe.z,null)}}let ye=R.children;for(let Ie=0,Be=ye.length;Ie<Be;Ie++)Al(ye[Ie],q,te,ne)}function lh(R,q,te,ne){let Y=R.opaque,ye=R.transmissive,Ie=R.transparent;p.setupLightsView(te),Se===!0&&Me.setGlobalState(v.clippingPlanes,te),ne&&K.viewport(I.copy(ne)),Y.length>0&&uo(Y,q,te),ye.length>0&&uo(ye,q,te),Ie.length>0&&uo(Ie,q,te),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function ch(R,q,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new On(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?kr:Ln,minFilter:Ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Ie=ne.viewport||I;ye.setSize(Ie.z*v.transmissionResolutionScale,Ie.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),De=v.getActiveCubeFace(),$e=v.getActiveMipmapLevel();v.setRenderTarget(ye),v.getClearColor(H),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ee&&ke.render(te);let Qe=v.toneMapping;v.toneMapping=ri;let Xe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),Se===!0&&Me.setGlobalState(v.clippingPlanes,ne),uo(R,te,ne),ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye),k.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Rt=q.length;vt<Rt;vt++){let Tt=q[vt],Mt=Tt.object,Ye=Tt.geometry,St=Tt.material,ft=Tt.group;if(St.side===un&&Mt.layers.test(ne.layers)){let rn=St.side;St.side=jt,St.needsUpdate=!0,hh(Mt,te,ne,Ye,St,ft),St.side=rn,St.needsUpdate=!0,ct=!0}}ct===!0&&(ge.updateMultisampleRenderTarget(ye),ge.updateRenderTargetMipmap(ye))}v.setRenderTarget(Be,De,$e),v.setClearColor(H,V),Xe!==void 0&&(ne.viewport=Xe),v.toneMapping=Qe}function uo(R,q,te){let ne=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ye=R.length;Y<ye;Y++){let Ie=R[Y],Be=Ie.object,De=Ie.geometry,$e=Ie.group,Qe=Ie.material;Qe.allowOverride===!0&&ne!==null&&(Qe=ne),Be.layers.test(te.layers)&&hh(Be,q,te,De,Qe,$e)}}function hh(R,q,te,ne,Y,ye){R.onBeforeRender(v,q,te,ne,Y,ye),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(v,q,te,ne,R,ye),Y.transparent===!0&&Y.side===un&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,v.renderBufferDirect(te,q,ne,Y,R,ye),Y.side=Qn,Y.needsUpdate=!0,v.renderBufferDirect(te,q,ne,Y,R,ye),Y.side=un):v.renderBufferDirect(te,q,ne,Y,R,ye),R.onAfterRender(v,q,te,ne,Y,ye)}function fo(R,q,te){q.isScene!==!0&&(q=fe);let ne=le.get(R),Y=p.state.lights,ye=p.state.shadowsArray,Ie=Y.state.version,Be=ie.getParameters(R,Y.state,ye,q,te),De=ie.getProgramCacheKey(Be),$e=ne.programs;ne.environment=R.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(R.isMeshStandardMaterial?Ve:Je).get(R.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",ce),$e=new Map,ne.programs=$e);let Qe=$e.get(De);if(Qe!==void 0){if(ne.currentProgram===Qe&&ne.lightsStateVersion===Ie)return fh(R,Be),Qe}else Be.uniforms=ie.getUniforms(R),R.onBeforeCompile(Be,v),Qe=ie.acquireProgram(Be,De),$e.set(De,Qe),ne.uniforms=Be.uniforms;let Xe=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Me.uniform),fh(R,Be),ne.needsLights=id(R),ne.lightsStateVersion=Ie,ne.needsLights&&(Xe.ambientLightColor.value=Y.state.ambient,Xe.lightProbe.value=Y.state.probe,Xe.directionalLights.value=Y.state.directional,Xe.directionalLightShadows.value=Y.state.directionalShadow,Xe.spotLights.value=Y.state.spot,Xe.spotLightShadows.value=Y.state.spotShadow,Xe.rectAreaLights.value=Y.state.rectArea,Xe.ltc_1.value=Y.state.rectAreaLTC1,Xe.ltc_2.value=Y.state.rectAreaLTC2,Xe.pointLights.value=Y.state.point,Xe.pointLightShadows.value=Y.state.pointShadow,Xe.hemisphereLights.value=Y.state.hemi,Xe.directionalShadowMap.value=Y.state.directionalShadowMap,Xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xe.spotShadowMap.value=Y.state.spotShadowMap,Xe.spotLightMatrix.value=Y.state.spotLightMatrix,Xe.spotLightMap.value=Y.state.spotLightMap,Xe.pointShadowMap.value=Y.state.pointShadowMap,Xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=Qe,ne.uniformsList=null,Qe}function uh(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Wr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function fh(R,q){let te=le.get(R);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function td(R,q,te,ne,Y){q.isScene!==!0&&(q=fe),ge.resetTextureUnits();let ye=q.fog,Ie=ne.isMeshStandardMaterial?q.environment:null,Be=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bi,De=(ne.isMeshStandardMaterial?Ve:Je).get(ne.envMap||Ie),$e=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qe=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,vt=!!te.morphAttributes.color,Rt=ri;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Rt=v.toneMapping);let Tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Mt=Tt!==void 0?Tt.length:0,Ye=le.get(ne),St=p.state.lights;if(Se===!0&&(J===!0||R!==b)){let Jt=R===b&&ne.id===y;Me.setState(ne,R,Jt)}let ft=!1;ne.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==St.state.version||Ye.outputColorSpace!==Be||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==De||ne.fog===!0&&Ye.fog!==ye||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Me.numPlanes||Ye.numIntersection!==Me.numIntersection)||Ye.vertexAlphas!==$e||Ye.vertexTangents!==Qe||Ye.morphTargets!==Xe||Ye.morphNormals!==ct||Ye.morphColors!==vt||Ye.toneMapping!==Rt||Ye.morphTargetsCount!==Mt)&&(ft=!0):(ft=!0,Ye.__version=ne.version);let rn=Ye.currentProgram;ft===!0&&(rn=fo(ne,q,Y));let rr=!1,sn=!1,jr=!1,Et=rn.getUniforms(),mn=Ye.uniforms;if(K.useProgram(rn.program)&&(rr=!0,sn=!0,jr=!0),ne.id!==y&&(y=ne.id,sn=!0),rr||b!==R){K.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(L,"projectionMatrix",R.projectionMatrix),Et.setValue(L,"viewMatrix",R.matrixWorldInverse);let Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,ue.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Et.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,sn=!0,jr=!0)}if(Y.isSkinnedMesh){Et.setOptional(L,Y,"bindMatrix"),Et.setOptional(L,Y,"bindMatrixInverse");let Jt=Y.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(L,"boneTexture",Jt.boneTexture,ge))}Y.isBatchedMesh&&(Et.setOptional(L,Y,"batchingTexture"),Et.setValue(L,"batchingTexture",Y._matricesTexture,ge),Et.setOptional(L,Y,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",Y._indirectTexture,ge),Et.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",Y._colorsTexture,ge));let gn=te.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&_e.update(Y,te,rn),(sn||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,Et.setValue(L,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(mn.envMap.value=De,mn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(mn.envMapIntensity.value=q.environmentIntensity),sn&&(Et.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&nd(mn,jr),ye&&ne.fog===!0&&de.refreshFogUniforms(mn,ye),de.refreshMaterialUniforms(mn,ne,w,G,p.state.transmissionRenderTarget[R.id]),Wr.upload(L,uh(Ye),mn,ge)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Wr.upload(L,uh(Ye),mn,ge),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Et.setValue(L,"center",Y.center),Et.setValue(L,"modelViewMatrix",Y.modelViewMatrix),Et.setValue(L,"normalMatrix",Y.normalMatrix),Et.setValue(L,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Jt=ne.uniformsGroups;for(let Qt=0,Cl=Jt.length;Qt<Cl;Qt++){let Ri=Jt[Qt];nt.update(Ri,rn),nt.bind(Ri,rn)}}return rn}function nd(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function id(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,te){let ne=le.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(R.texture).__webglTexture=q,le.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let te=le.get(R);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0};let rd=L.createFramebuffer();this.setRenderTarget=function(R,q=0,te=0){C=R,A=q,P=te;let ne=!0,Y=null,ye=!1,Ie=!1;if(R){let De=le.get(R);if(De.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),ne=!1;else if(De.__webglFramebuffer===void 0)ge.setupRenderTarget(R);else if(De.__hasExternalTextures)ge.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(De.__boundDepthTexture!==Xe){if(Xe!==null&&le.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(R)}}let $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ie=!0);let Qe=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[q])?Y=Qe[q][te]:Y=Qe[q],ye=!0):R.samples>0&&ge.useMultisampledRTT(R)===!1?Y=le.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[te]:Y=Qe,I.copy(R.viewport),F.copy(R.scissor),W=R.scissorTest}else I.copy(z).multiplyScalar(w).floor(),F.copy(ee).multiplyScalar(w).floor(),W=ae;if(te!==0&&(Y=rd),K.bindFramebuffer(L.FRAMEBUFFER,Y)&&ne&&K.drawBuffers(R,Y),K.viewport(I),K.scissor(F),K.setScissorTest(W),ye){let De=le.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+q,De.__webglTexture,te)}else if(Ie){let De=q;for(let $e=0;$e<R.textures.length;$e++){let Qe=le.get(R.textures[$e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,te,De)}}else if(R!==null&&te!==0){let De=le.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,te)}y=-1},this.readRenderTargetPixels=function(R,q,te,ne,Y,ye,Ie,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De){K.bindFramebuffer(L.FRAMEBUFFER,De);try{let $e=R.textures[Be],Qe=$e.format,Xe=$e.type;if(!Q.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ne&&te>=0&&te<=R.height-Y&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(q,te,ne,Y,He.convert(Qe),He.convert(Xe),ye))}finally{let $e=C!==null?le.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,q,te,ne,Y,ye,Ie,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De)if(q>=0&&q<=R.width-ne&&te>=0&&te<=R.height-Y){K.bindFramebuffer(L.FRAMEBUFFER,De);let $e=R.textures[Be],Qe=$e.format,Xe=$e.type;if(!Q.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(q,te,ne,Y,He.convert(Qe),He.convert(Xe),0);let vt=C!==null?le.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,vt);let Rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qu(L,Rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.deleteBuffer(ct),L.deleteSync(Rt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,te=0){let ne=Math.pow(2,-te),Y=Math.floor(R.image.width*ne),ye=Math.floor(R.image.height*ne),Ie=q!==null?q.x:0,Be=q!==null?q.y:0;ge.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,Ie,Be,Y,ye),K.unbindTexture()};let sd=L.createFramebuffer(),od=L.createFramebuffer();this.copyTextureToTexture=function(R,q,te=null,ne=null,Y=0,ye=null){ye===null&&(Y!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Y,Y=0):ye=0);let Ie,Be,De,$e,Qe,Xe,ct,vt,Rt,Tt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(te!==null)Ie=te.max.x-te.min.x,Be=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,Qe=te.min.y,Xe=te.isBox3?te.min.z:0;else{let gn=Math.pow(2,-Y);Ie=Math.floor(Tt.width*gn),Be=Math.floor(Tt.height*gn),R.isDataArrayTexture?De=Tt.depth:R.isData3DTexture?De=Math.floor(Tt.depth*gn):De=1,$e=0,Qe=0,Xe=0}ne!==null?(ct=ne.x,vt=ne.y,Rt=ne.z):(ct=0,vt=0,Rt=0);let Mt=He.convert(q.format),Ye=He.convert(q.type),St;q.isData3DTexture?(ge.setTexture3D(q,0),St=L.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ge.setTexture2DArray(q,0),St=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(q,0),St=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),rr=L.getParameter(L.UNPACK_SKIP_PIXELS),sn=L.getParameter(L.UNPACK_SKIP_ROWS),jr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);let Et=R.isDataArrayTexture||R.isData3DTexture,mn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let gn=le.get(R),Jt=le.get(q),Qt=le.get(gn.__renderTarget),Cl=le.get(Jt.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,Qt.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cl.__webglFramebuffer);for(let Ri=0;Ri<De;Ri++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(R).__webglTexture,Y,Xe+Ri),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(q).__webglTexture,ye,Rt+Ri)),L.blitFramebuffer($e,Qe,Ie,Be,ct,vt,Ie,Be,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||le.has(R)){let gn=le.get(R),Jt=le.get(q);K.bindFramebuffer(L.READ_FRAMEBUFFER,sd),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,od);for(let Qt=0;Qt<De;Qt++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,Y,Xe+Qt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,Y),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,ye,Rt+Qt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jt.__webglTexture,ye),Y!==0?L.blitFramebuffer($e,Qe,Ie,Be,ct,vt,Ie,Be,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(St,ye,ct,vt,Rt+Qt,$e,Qe,Ie,Be):L.copyTexSubImage2D(St,ye,ct,vt,$e,Qe,Ie,Be);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(St,ye,ct,vt,Rt,Ie,Be,De,Mt,Ye,Tt.data):q.isCompressedArrayTexture?L.compressedTexSubImage3D(St,ye,ct,vt,Rt,Ie,Be,De,Mt,Tt.data):L.texSubImage3D(St,ye,ct,vt,Rt,Ie,Be,De,Mt,Ye,Tt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,ct,vt,Ie,Be,Mt,Ye,Tt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,ct,vt,Tt.width,Tt.height,Mt,Tt.data):L.texSubImage2D(L.TEXTURE_2D,ye,ct,vt,Ie,Be,Mt,Ye,Tt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,rr),L.pixelStorei(L.UNPACK_SKIP_ROWS,sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,jr),ye===0&&q.generateMipmaps&&L.generateMipmap(St),K.unbindTexture()},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ge.setTextureCube(R,0):R.isData3DTexture?ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ge.setTexture2DArray(R,0):ge.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,K.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Si=i=>i===1?6.4:0,Ct=(i,e,t)=>i+(e-i)*t;function Ze(i,e,t){let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)}var Wt=(i,e,t,n,r)=>Ze(i,e,t)*(1-Ze(i,n,r));function If(i,e){let t=0,n=0,r=!1;function s(){n=e?1:0,t=e?Si(i):0,r=!1}return s(),{enter:s,get progress(){return i},get seconds(){return t},get entrance(){return n},get playing(){return!e||r},set(o){o!==i&&(i=o,t=e?Si(i):0,r=!1)},pause(o){e=o,o&&s()},replay(){return i!==1?!1:(t=0,n=1,r=!0,!0)},advance(o){e&&!r||(n=Math.min(1,n+o/2.5),i===1&&(t=Math.min(6.4,t+o),t===6.4&&(r=!1)))}}}var so=new O;function Mn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;so.copy(e),so[n]=0,so.normalize();let c=.5*o/(o+a),h=1-so.angleTo(i)/l;return Math.sign(so[t])===1?h*c:a/(o+a)+c+c*(1-h)}var _l=class i extends zn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new O,m=.5/o;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[T+0]=Mn(x,c,"z","y",s,n),d[T+1]=1-Mn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[T+0]=1-Mn(x,c,"z","y",s,n),d[T+1]=1-Mn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[T+0]=1-Mn(x,c,"x","z",s,e),d[T+1]=Mn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[T+0]=1-Mn(x,c,"x","z",s,e),d[T+1]=1-Mn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[T+0]=1-Mn(x,c,"x","y",s,e),d[T+1]=1-Mn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[T+0]=Mn(x,c,"x","y",s,e),d[T+1]=1-Mn(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var oi=Math.PI,Pf={},ux=null,Lf=[[null,"\u0421\u0430\u043D\u043D\u0438",4300,"sanni",[275,344,110,134,158,121,138,171]],[null,"\u0422\u043E\u043B\u0438\u043A",4175,"tolik",[344,232,224,91,255,86,248,112]],[null,"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",4271,"justin",[344,229,119,61,156,59,138,88]],[null,"\u0424\u0440\u0435\u0437\u0438\u044F",3474,"freesia",[960,1280,259,476,395,472,344,578]]];function fx(i,e,t,n,r,s=[],o=1,a=.317){return{size:i,type:e,ear:t,hair:n,colors:r.split(" ").map(l=>parseInt(l,16)),marks:s,width:o,nose:a}}var jc={\u0424\u0440\u0435\u0437\u0438\u044F:fx(.76,"sable","fold",.024,"4c392d 987452 d5a872 492b21")};function eh(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var vl;function Df(){if(typeof document>"u")return null;if(vl)return vl;let i=eh(4729);return vl=dx(512,256,(e,t,n)=>{e.fillStyle="#bababa",e.fillRect(0,0,t,n),e.lineCap="round";for(let r=0;r<32e3;r++){let s=i()*t,o=i()*(n+36)-36,a=r>=3500,l=a?5+i()*15:13+i()*22,c=l*(.15*Math.sin(s*oi/64+o*.019)+.13*(i()-.5));e.strokeStyle=i()<.46?"#463f393e":"#ffffff53",e.lineWidth=a?.42+i()*.72:1.9+i()*2.9,e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo(s+c*.22,o+l*.58,s+c,o+l),e.stroke()}}),vl}function dx(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Is(n);return r.colorSpace=Ht,r.wrapS=r.wrapT=Tr,r.anisotropy=4,r}function px(i,e=!1){let t=[],n=[],r=[],s=[],o=[],a=[],l=[],c=[],h=[],u=[],f=[],d=[],g=i?Cx(i,c):null,x=new zi;c.push(x);function m(A,P,C,y){let b=new zi;return b.position.set(P,C,y).sub(A.pivot||new O),b.pivot=new O(P,C,y),A.add(b),b.slot=c.length,c.push(b),b}function p(A,P,C,y,b,I,F,W,H){let V=n.length/3;n.push(A,P,C),r.push(y.r,y.g,y.b),s.push(b,I);let[U,G,w]=F.isBone?[F,F,0]:F;return a.push(U.slot||0,G.slot||0,0,0),l.push(1-w,w,0,0),f.push(W>0?1:W,0,0),u.push(...H||[0,0,0]),V}function T(A,P,C,y,b=18,I=2,F=0,W){let H=n.length/3,V=(P.length-1)*I;if(e&&b>=8){let U=F>0?b+1:b,G=b>=32?4:b>=12?2:1,w=I>1?I:2;for(let N=0;N<V;N+=w){let B=H+N*U,z=H+Math.min(N+w,V)*U;for(let ee=0;ee<b;ee+=G){let ae=ee+G<b?ee+G:F>0?b:0;t.push(B+ee,B+ae,z+ae,B+ee,z+ae,z+ee)}}}for(let U=0;U<=V;U++){let G=Math.min(P.length-2,Math.floor(U/I)),w=U/I-G,N=P[Math.max(0,G-1)],B=P[G],z=P[G+1],ee=P[Math.min(G+2,P.length-1)],[ae,se,Se,J,$]=B.map((xe,fe)=>.5*(2*xe+w*(z[fe]-N[fe]+w*(2*N[fe]-5*xe+4*z[fe]-ee[fe]+w*(3*xe-3*z[fe]+ee[fe]-N[fe]))))),ue=F>0?b+1:b;for(let xe=0;xe<ue;xe++){let fe=2*Math.PI*xe/b,Ee=Math.sin(fe),j=Math.cos(fe),L=A==="z"?[se+Math.max(J,2e-4)*j,Se+Math.max($,2e-4)*Ee,ae]:[se+Math.max(J,2e-4)*j,ae,Se-Math.max($,2e-4)*Ee],oe=W?.(L,j,Ee,U/V),k=typeof C=="function"?C(...L,j,Ee,U/V):C,Q=typeof y=="function"?y(...L,j,Ee,U/V):y,K=g?g(L,k,Q,F,oe):k,me=p(...L,K,xe/b,U/V,Q,F,oe);if(xe===b){d.push([me-b,me]);continue}if(F>0&&h.push([me,F,A,z[0]<B[0]]),U){let le=H+(U-1)*ue+xe,ge=H+(U-1)*ue+(xe+1)%ue;o.push(le,ge,ge+ue,le,ge+ue,le+ue)}}}}function M(A,P,C,y,b,I,F,W,H=12){let V=[];for(let U=0;U<=6;U++){let G=Math.PI*U/6;V.push([y-Math.cos(G)*F,P,C,Math.sin(G)*b,Math.sin(G)*I])}T("z",V,W,A,H,1)}function v(A,P,C,y){for(let b=0;b<P;b++)for(let I=0;I<=A;I++){let{p:F,color:W,bind:H}=y(2*I/A-1,b),V=g?g(F,W,H,-1):W,U=p(...F,V,.21*I/A,.11*b/(P-1),H,b<2?-1:1);if(b&&I){let G=U-A-2,w=G+1,N=U-1;if(e&&b%2===0&&I%2===0){let B=U-2*(A+1)-2;C?t.push(B,B+2,U,B,U,U-2):t.push(B,U,B+2,B,U-2,U)}C?o.push(G,w,U,G,U,N):o.push(G,U,w,G,N,U)}}}function E(A,P){let C=new Nt,y=(U,G,w)=>C.setAttribute(U,new _t(G,w));y("position",n,3),C.setIndex(o),C.computeVertexNormals(),C.userData.smoothCount=o.length;let b=Array.from(C.attributes.normal.array),I=eh(P),F=new O,W=new O,H=new O;for(let[U,G]of d)F.fromArray(b,U*3).add(W.fromArray(b,G*3)).normalize(),F.toArray(b,U*3),F.toArray(b,G*3);for(let[U,G,w,N]of h){if(I()>.64)continue;let B=U*3,z=U*4,ee=n[B],ae=n[B+1],se=n[B+2],Se=w==="z"&&se>.5&&ae>.765;if(Se&&Math.abs(Math.abs(ee)-.073)<.036&&Math.abs(ae-.955)<.023)continue;F.fromArray(b,B),N&&F.negate(),W.set((I()-.5)*.24+(Se?ee*4:0),Se&&ae>.99?.42:w==="y"?-.95:-.56,w==="y"?-.18:-.86),W.addScaledVector(F,-F.dot(W)).normalize(),H.crossVectors(F,W).normalize();let J=G*(.4+I()*.66),$=J*(.1+I()*.09),ue=n.length/3;W.multiplyScalar(J*.88).addScaledVector(F,J*(.21+I()*.22));for(let xe=-1;xe<=1;xe++){let fe=xe===0,Ee=fe?W:H,j=fe?1:xe*$;n.push(ee+j*Ee.x,ae+j*Ee.y,se+j*Ee.z),b.push(F.x,F.y,F.z),f.push(1,xe,fe?1:0);let L=fe?1.26:.85;r.push(r[B]*L,r[B+1]*L,r[B+2]*L),s.push(s[U*2]+xe*.014,s[U*2+1]-(fe?.064:0)),u.push(...u.slice(B,B+3)),a.push(...a.slice(z,z+4)),l.push(...l.slice(z,z+4))}o.push(ue,ue+1,ue+2)}y("coatSurface",f,3),y("position",n,3),y("normal",b,3),y("color",r,3),y("uv",s,2),y("portrait",u,3),C.setIndex(o),C.setAttribute("skinIndex",new ki(a,4)),y("skinWeight",l,4),e&&(C.userData.far=t);let V=new As(C,A);return V.add(x),V.bind(new Cs(c)),V.boundingSphere=new _n(new O(0,.69,0),1.52),V.receiveShadow=!0,V}return{root:x,joint:m,loft:T,ell:M,lidStrip:v,finish:E}}var yl={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};for(let[,i,,e]of Lf)!yl[e]&&jc[i]&&(yl[e]=yl[jc[i].type]);function mx(i,e){let t=i.portrait,n=t?.[3]||i.type||(i===ux?"pepper":i.ground?"snow":i.i<0?"honey":i.i===3?"ice":["brindle","soot","fawn","sable","pepper"][e%5]),[r,s,o,a,l,c,h,u,f]=yl[n],{colors:d=[r,s,o,a],hair:g=l,ear:x=c,nose:m=h,width:p=u,marks:T=[]}=i.look||{},[M,v,E,A]=d,P=B=>new _(B),C=(B,z,ee)=>B.clone().lerp(z,Math.min(1,Math.max(0,ee))),y=(B,z,ee)=>Pt.smoothstep(B,z,ee),b=P(M),I=P(v),F=P(E),W=P(A),H=P(2629918),V=T.includes("tanPoints")?P(15655114):null,U=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function G(B,z,ee,ae,se){let Se=.014*Math.sin(47*B+13*z)*Math.sin(68*ee)+.007*Math.cos(52*z+58*B),J=n==="justin"||n==="sable"||n==="alma"||n==="pepper",$=C(I,b,y(z+Se,(J?.49:.65)+.16*ee,(J?.64:.84)+.13*ee));if(n==="justin"&&ee>.1&&($=C($,b,y(z,.32,.54))),n==="klepa")return C(b,I,Math.max(1-y(z,.32,.49),y(ee,.38,.46)*(1-y(z,.6,.77))));if(n==="alfa"||n==="kira"){let ue=n==="alfa"?.072:.049;return C($,F,(1-y(Math.abs(B)+Se,ue*.35,ue))*y(ee,.348,.451)*(1-y(z,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&($=C(I,b,y(z+Se,.57,.765)*(1-y(ee,.19,.4)))),n==="sanni"&&($=C(F,b,y(z+Se,.43,.69)*(1-y(ee,.24,.43)))),n==="brindle"&&($=C($,b,.24+.19*Math.sin(75*ee+24*z+5*Math.sin(11*z)))),n==="alma"&&($=C($,b,(1-y(ee,.27,.39))*y(z+Se*.9,.422,.542))),n==="mars"){let ue=.09+.04*Math.cos(36*z)+.018*Math.cos(64*B)-Math.abs(B-.014);return C($,F,y(ue+Se,-.007,.019)*y(ee,.34,.45)*(1-y(z,.81,.88)))}if(n==="pirate"){let ue=1-y(Math.abs(B-.015)+Se,.022,.103);return C($,F,ue*y(ee,.38,.48)*(1-y(z,.72,.84)))}if(n==="justin")return C($,F,(1-y(z+Se,.346,.438))*.91);if(T.includes("bib")&&($=C($,F,y(ee,.28,.434)*(1-y(Math.abs(B),.054,.155)))),T.includes("star")){let ue=1-y(Math.abs(B+.009+Se*.46),.007,.029+.024*(1-y(z,.56,.63)));$=C($,P(16249319),ue*y(ee,.365,.436)*y(z,.46,.535)*(1-y(z,.665,.72)))}return T.includes("tan")&&($=C($,F,1-y(z+Se,.24,.44))),U||($=C($,F,Math.max(1-y(z+Se,.34,.49),y(ee+Se,.32,.46)*(1-y(Math.abs(B),.025,.165))))),$}function w(B,z,ee){let ae=Math.abs(B),se=C(I,b,y(z+.032*Math.sin(B*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(se=C(se,F,Math.max((1-y(z,-.075,.012))*y(ae,.025,.085),1-y(ae,.012,.052))),se=C(se,b,y(z,.025,.125)*y(ae,.015,.11))),n==="kira"&&(se=C(se,F,(1-y(ae,.004,.042))*(1-y(z,-.04,.024)))),n==="klepa"&&(se=C(b,I,Math.max(1-y(z,-.065,.001),1-y(Math.hypot(ae-.052,z-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(se=C(I,b,y(ae,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(se=C(se,F,.82*(1-y(Math.hypot(ae-.071,z-.042),.028,.07))),se=C(se,W,y(ae,.111,.149)*.82)),n==="sanni"&&(se=C(se,F,Math.max(1-y(ae,.018,.052),1-y(z,-.02,.04)))),n==="alma"&&(se=C(se,I,y(z,.04,.109)*.68)),n==="snow"&&(se=C(se,W,y(ae,.065,.132)*y(z,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(se=C(se,H,y(ee,.09,.235))),!U&&n!=="pirate"&&(se=C(se,F,(1-y(z,-.102,-.043))*.8)),T.includes("mask")&&(se=C(se,H,y(ee,.09,.19))),T.includes("cap")&&(se=C(se,W,y(z,-.045,.085))),T.includes("brows")&&(se=C(se,F,1-y(Math.hypot(ae-.074,z-.069),.013,.033))),V){let J=1-y(Math.hypot((ae-.041)/.023,(z-.062)/.022),.39,1),$=y(ae,.03,.063)*(1-y(z,-.064,-.012))*y(ee,-.016,.075);se=C(se,F,Math.max(J*y(ee,.066,.115),$)),se=C(se,V,$*(1-y(ee,.19,.305))),se=C(se,b,(1-y(ae,.027,.059))*y(ee,.09,.19)*y(z,-.101,-.048)),se=C(se,V,(1-y(z,-.115,-.072))*y(ee,.06,.169))}T.includes("blaze")&&(se=C(se,F,1-y(ae,.013,.043))),T.includes("grey")&&(se=C(se,P(12236208),y(ee,.09,.21)*.93)),T.includes("tan")&&(se=C(se,F,(1-y(z,-.08,-.013))*.76));let Se=Math.hypot((ae-.073)/.055,(z-.027)/.038);return se=C(se,H,.68*(1-y(Se,.42,1.26))*y(ee,.035,.115)),se}function N(B,z,ee){if(!t)return;let[ae,se,Se,J,$,ue,xe,fe]=t[4],Ee=B/.146,j=(.026-z)/.083,L=y(ee,.137,m),oe=xe-(Se+$)*.5,k=fe-(ue+J)*.5,Q=(Se+$)*.5+Ee*($-Se)+oe*L,K=(J+ue)*.5+Ee*(ue-J)+Math.max(0,j)*k*.46+Math.min(0,j)*($-Se)*(n==="charlie"?.68:.49)+k*.54*L,me=Math.hypot((Math.abs(B)-.073)/.033,(z-.027)/.019),le=(n==="mars"?1-.8*y(ee,.19,.28):1)*y(me,.91,1.69)*(1-y(Math.abs(B),.101,.15))*y(z,-.097,-.04)*(1-y(z,.084,.144))*y(ee,.035,.115);return[Q/ae,1-K/se,le]}return{type:n,marks:T,portrait:t,dark:b,tan:I,pale:F,tip:W,hair:g,ear:x,nose:m,width:p,build:f,coat:G,face:w,projection:N,black:U}}function Qc(i){let e=i.portrait,t=new Nr({vertexColors:!0,side:un,map:Df(),specular:3420728,shininess:28}),n=e&&new kt(Pf["dog"+e[2]]);return n&&(n.colorSpace=Ht,n.needsUpdate=!0),t.onBeforeCompile=r=>{n&&(r.uniforms.picture={value:n});let s=`varying vec3 dogUV; varying vec3 coatData;
`;r.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+s+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`);let o=i.type==="mila"?.18:i.type==="belyash"?.4:.92,a=n?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.08,dogUV.z*"+o+");":"";r.fragmentShader=s+(n?`uniform sampler2D picture;
`:"")+r.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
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
   `)},t.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",t}function gx(i,e,t){let{joint:n,loft:r,ell:s}=i,{width:o,nose:a,type:l,hair:c,ear:h,face:u,projection:f,tip:d,pale:g,black:x}=e,m=w=>new _(w),p=m(1512726),T=m(592138),M=m(16447469),v=.928,E=.441,A=l==="charlie"||l==="milly"||e.marks.includes("beard"),C=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([w,N,B,z])=>[E+w,0,v+N,B*o,z]);r("z",C,(w,N,B)=>u(w/o,N-v,B-E),t,e.marks.includes("tanPoints")?40:36,3,A?.034:c*.48,w=>{let N=w[0]/o,B=w[1]-v,z=w[2]-E,ee=Math.exp(-((z-.137)**2)/.0011-(B-.028)**2/.0011);return A&&(w[1]+=.019*Math.exp(-((Math.abs(N)-.071)**2)/.0016-(B-.062)**2/7e-4)),w[2]-=ee*.011*Math.exp(-((Math.abs(N)-.073)**2)/65e-5),f(N,B,z)});let y=n(t,0,v-.085,E+.096),b=e.marks.includes("tanPoints")?m(14273465):x?e.tan:l==="pirate"?m(10194049):g,I=(w,N,B,z)=>[E+w,0,v+B,N*o,z],F=[I(.056,.026,-.086,.026),I(.114,.09,-.093,.052),I(.168,.077,-.114,.039),I(a*.81,.062,-.122,.027),I(a*.937,.049,-.12,.025),I(a*.97,.006,-.119,.005)];r("z",F,(w,N,B)=>N>v-.122?p:b,y,18,2,A?.04:.009),r("z",[I(.117,.017,-.082,.011),I(.165,.079,-.09,.023),I(a*.86,.067,-.104,.022),I(a,.026,-.093,.016)],m(e.motion?2168858:3481121),t,16,2),e.motion&&r("z",[I(.117,.052,-.079,.024),I(.166,.062,-.09,.021),I(a*.65,.05,-.099,.02),I(a*.794,.023,-.102,.015),I(a*.84,.002,-.103,.01)],(w,N,B,z,ee)=>m(2693404).multiplyScalar(.69+.19*ee+.12*Math.abs(z)),(w,N,B,z,ee)=>[t,y,.5-.5*ee],12,1);let W=n(y,0,v-.093,E+.146),H=e.motion?Ff(n,W,a):W,V=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:A?.028:.024;r("z",[I(.125,.021,-.085,.009),I(.189,.051,-.088,.015),I(a*.88,.049,-.092,.014),I(a+.006,.046,-.104,.012),I(a+V+.005,.042,-.118-V*.24,.013),I(a+V+.009,.029,-.134-V*.35,.009),I(a+V+.01,.001,-.142-V*.37,.001)],(w,N,B,z,ee,ae)=>{let se=e.motion?.21+.89*Pt.smoothstep(ae,.29,.82):.54+.52*ae;return m(13138051).multiplyScalar(se*(1-.24*Math.exp(-z*z*65)+.13*ee))},H,20,3,-1,(w,N,B,z)=>{e.motion||(w[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*z*z),w[1]+=.008*N*N*z+.006*N*z,w[2]-=.003*Math.exp(-N*N*38)}),r("z",[I(a-.044,.014,-.014,.01),I(a-.027,.041,-.022,.027),I(a-.004,.046,-.023,.031),I(a+.017,.041,-.024,.028),I(a+.024,.022,-.021,.021),I(a+.026,.001,-.026,.002)],(w,N,B)=>{if(l==="simon"){let z=1-Pt.smoothstep(Math.abs(w+.004)+.15*Math.abs(N-v),.016,.046);return m(5652029).lerp(m(13864841),z)}if(l==="belyash"){let z=Math.max(0,1-Math.abs(w)*21+.15*Math.sin(245*w+180*N));return m(4733497).lerp(m(13340034),z*(N>v-.032?.9:.35))}return e.look?m(e.look.nose).multiplyScalar(N>v-.012?1.54:.83):N>v-.012?m(4407105):m(2367779)},t,22,2,-1,(w,N,B)=>{w[0]*=1+.22*B,w[2]-=.003*Math.exp(-N*N*70)*Math.max(0,-B)});let U=[],G=[];for(let w of[-1,1]){s(t,w*.024,v-.022,E+a+.022,.011,.007,.0045,T),s(t,w*.024,v-.014,E+a+.022,.01,.0015,.002,m(5722712));let N=w*.073*o,B=n(t,N,v+.027,E+.129),z=l==="ice"||l==="sanni",ee=l==="pirate"&&w===-1;if(U.push({eye:B,pirate:ee}),e.look&&Uf[l])Nf(i,e,U.at(-1),w,N,v,E);else if(ee)r("z",[[E+.123,N,v+.027,.033,.004],[E+.14,N,v+.026,.028,.003],[E+.148,N,v+.027,.014,.002]],p,t,14,1,0,(j,L)=>{j[1]+=.008*L*L,j[2]-=.011*L*w});else{let j=n(B,N,v+.027,E+.147);U.at(-1).pupilBone=j;let L=e.look?m(e.look.iris):m(z?10077142:l==="mars"||l==="justin"?10050341:A?5781811:7685418),oe=e.look?.0082:z?.0068:.0091,k=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,oe+8e-4,oe+8e-4],[.1515,oe,oe],[.153,2e-4,2e-4]];r("z",k.map(([Q,K,me])=>[E+Q,N,v+.027,K,me]),(Q,K,me,le,ge,Je)=>{let Ve=Math.round(Je*(k.length-1));return Ve===0?u(Q/o,K-v,me-E):Ve===1?p.clone().lerp(u(Q/o,K-v,me-E),.23):Ve===2?ge<0?m(4536113):T:Ve<6?m(2169114):Ve<8?L.clone().multiplyScalar((.81-.43*ge+.17*Math.sin(le*32+ge*19))*(Ve===6?1:.64)):T.clone().lerp(m(3225152),Math.max(0,ge)*.52)},(Q,K,me,le,ge,Je)=>[B,j,Pt.smoothstep(Je,.38,.77)],26,1,-1,(Q,K,me,le)=>{let ge=Math.max(0,1-le*2);Q[1]+=(Q[0]-N)*w*(e.look?.19:.13)-.005*me*Math.abs(K)*ge,e.look&&(Q[2]+=.0048,Q[1]+=.0013*me),Q[2]-=(Q[0]-N)*w*.44}),s(j,N-.004,v+.032,E+.153+w*.0018,.0032,.0026,.0014,M,8),s(j,N+.006,v+.025,E+.152-w*.0026,.0014,.001,9e-4,m(11844801),6)}for(let[j,L]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])s(t,w*j*.084*o,v-.064+(L-.24)*.29,E+L*(a/.317),.0025,.0029,.003,m(3615781),6);if(e.look){let j=m(12167312);r("y",[[v-.119,w*.051,E+a-.063,5e-4,.001],[v-.11,w*.054,E+a-.064,.004,.004],[v-.093,w*.054,E+a-.069,.006,.007]],j,t,8,2);for(let L=0;L<5;L++){let oe=v-.061-.003*L,k=E+a-.06+.004*L;r("z",[[k-.077,w*(.133-.004*L)*o,oe+.023-.01*L,1e-4,1e-4],[k-.025,w*.097*o,oe+.007-.004*L,37e-5,37e-5],[k,w*.058*o,oe,55e-5,55e-5]],m(L%2?5654847:14274243),t,5,2)}}let ae=n(t,w*.107*o,v+.085,E-.052),se=h==="prick"||(e.marks.includes("odd")||!e.look&&l==="justin")&&(l==="bublik"?w<0:w>0),Se=h==="drop",J=h==="rose",$=e.motion?l==="skay"?n(ae,w*.178*o,v+.186,E-.058):Of(n,ae,w,se):null;G.push({node:ae,s:w,foldBone:$,pointed:se}),l==="skay"&&$&&w>0&&s($,.169*o,v+.177,E-.008,.024,.007,.015,m(14987835),8);let ue=$?(j,L,oe,k,Q,K)=>[ae,$,Pt.smoothstep(K,.55,.84)]:ae,xe=Se?l==="mars"?1:A?.91:.81:J?.385:l==="ginger"?.38:.5,fe=se?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,J?.158:.157,-.012,.037,.058],[.128-xe*.088,J?.173:.177,.006,.038,.077],[.128-xe*.178,J?.183:.18,.025,.031,.067],[.128-xe*.224,J?.188:.168,.054,.021,.043],[.128-xe*.241,J?.193:.157,.078,.003,.006]],Ee=l==="stanley"&&e.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&e.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:e.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?fe.map(([j,L,oe,k,Q])=>[.07+(j-.07)*.77,.09+(L-.09)*.75,-.055+(oe+.055)*.69,k*.82,Q*.72]):fe;r("y",Ee.map(([j,L,oe,k,Q])=>[v+j*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),w*L*o*(l==="klepa"||l==="mila"?1.23:1),E+oe,k,Q]),(j,L,oe,k,Q,K)=>{if(se&&Q<0){let me=Math.max(0,1-1.6*k*k)*Math.sin(oi*K),le=m(l==="alma"?6570546:5584693).lerp(g,.26*Math.abs(k));if(e.marks.includes("wideEars")||l==="skay"){let ge=m(l==="skay"?5786439:9797998);return d.clone().lerp(ge,me*(1-.64*K)*(.77+.21*Math.sin(17*k+10*K)))}return d.clone().lerp(le,me)}return!se&&K>.44&&Q<-.4?d.clone().lerp(e.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*k*w+.22*Math.cos(8*k+4*K)):d.clone().multiplyScalar(.78+.36*K)},ue,18,3,c*(A?.79:.54),(j,L,oe,k)=>{if(e.marks.includes("wideEars")&&(j[0]+=w*.099*k,j[1]+=(w>0?.033:.041)*k),e.look){let Q=e.look;if(j[0]=w*.107*o+(j[0]-w*.107*o)*Q.earW+w*.15*(Q.earSpread-1)*k,j[1]=v+.083+(j[1]-v-.083)*Q.earH,l==="shannon"){let K=Pt.smoothstep(k,.49,1);j[0]+=w*.022*K,j[1]-=(w<0?.038:.021)*K,j[2]+=.062*K}if(l==="ember"&&w>0&&(j[0]+=.046*k,j[1]-=.028*k),l==="judy"&&(j[1]-=.022*k,j[2]-=.104*k,j[0]-=w*.021*k),l==="gladiolus"&&(j[1]+=.019*k,j[0]-=w*.021*k,j[2]-=.035*k),l==="shannon"&&(j[0]+=w*.013*k,j[2]+=.021*k),l==="michael"&&(j[1]-=w*.019*k,j[0]+=w*.019*k),l==="bublik"&&w>0&&(j[1]+=.024*k,j[0]+=.02*k),(l==="lilu"||l==="umka"||l==="michael")&&(j[0]+=w*.062*k),l==="stanley"){let K=Pt.smoothstep(k,.49,1);j[0]-=w*.019*k,j[1]+=K*(w<0?.042+.022*L:.016+.014*L-.026*Math.exp(-32*(L-.14)**2)),j[2]+=.022*K}if(l==="rudik"&&(j[0]+=w*.052*k,j[1]-=.03*k),l==="adel"&&(j[0]-=w*.019*k,j[2]+=.021*k),l==="veterok"&&w<0){let K=Pt.smoothstep(k,.6,1);j[1]-=.044*K,j[2]+=.056*K}if(l==="dimon"&&(j[0]+=w*.023*k,j[1]+=(w<0?.041:.026)*k+.019*Math.sin(Math.PI*k),j[2]-=.034*k),l==="milly"&&(j[0]-=w*.018*k,j[1]+=(w<0?.009:-.026)*k,j[2]-=.048*k),l==="freesia"&&(j[0]-=w*.009*k,j[1]+=.024*k,j[2]+=.021*k),l==="roy"&&(j[1]-=(w<0?.016:.029)*k),l==="tolik"&&(j[0]-=w*.027*k,j[1]+=.024*k),l==="belyash"&&(j[0]+=w*(w>0?.041:.009)*k,j[1]-=(w>0?.013:.056)*k),l==="justin"&&(j[1]-=w*.028*k+.012,j[2]+=.022*k,j[0]+=w*(w<0?.003:-.044)*k,j[1]+=(w<0?.044:.011)*k,j[2]+=(w>0?.022:-.04)*k),l==="alfa"&&(j[1]+=(w<0?.019:.031)*k),l==="leya"&&(j[2]-=.115*k,j[0]-=w*.016*k),l==="alya"&&(j[0]+=w*.022*k,j[1]-=(w>0?.015:.004)*k,j[2]-=.055*k),l==="alma"&&(j[1]+=w*.009*k),l==="ginger"&&(j[0]+=w*(w<0?.045:.008)*k,j[1]+=(w<0?.039:-.019)*k+.022*Math.sin(Math.PI*k),j[2]+=(w<0?-.018:.008)*k),l==="fiona"&&(j[0]+=w*.035*k,j[1]+=(.049-.013*w)*k-.028*Math.sin(Math.PI*k)),l==="klepa"&&(j[0]+=w*.025*k),(l==="klepa"||l==="mila")&&(j[1]+=.032*k,j[0]+=w*.022*k),l==="skay"){let K=Pt.smoothstep(k,.62,1);j[0]+=w*(.026*K+.005*k),j[1]-=(w>0?.011:.022)*K+(w>0?0:.011*k),j[2]+=.066*K}}se?(j[0]-=w*.024*k,j[1]-=.028*k,j[2]-=.018*Math.max(0,-oe)*(1-L*L)):(j[1]+=.011*w*k-.016*L*w+(J?.014:0)*Math.sin(k*oi),j[2]+=.009*Math.cos(L*4+w*k*3)*Math.sin(k*oi)+.022*Math.sin(k*oi)*L*w+.038*k*(J?1:.4),j[0]-=w*.012*k*k)})}return{ears:G,eyes:U,jaw:y,tongue:W}}var xx={justin:{traits:"4266, 4269, 4271 \u0438 4378. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E, \u043B\u0435\u0432\u043E\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u043E \u0432\u043F\u0435\u0440\u0451\u0434. \u0422\u0451\u043C\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435.",skull:1.03,muzzle:.94,length:1.06,earW:1.12,earH:1.08,earSpread:1.07,eyes:.98,chest:1.03,legs:1.04,body:1,iris:10047516,nose:1512728,photo:.81,ear:"rose",fur:1.29,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=o((a-.058)/.059,(e-.071+.34*(a-.058))/.036);r.lerp(new _(2434865),.96*s(e,.044,.123)),r.lerp(new _(16179643),.92*l*s(t,-.025,.075)),r.lerp(new _(3420984),.95*o(i/(.022+.03*s(t,.121,.24)),(e+.013)/.083)*s(t,.055,.15)),r.lerp(new _(15255195),.72*o((a-.114)/.042,(e+.035)/.05))}if(n==="ear"&&(r.lerp(new _(2435122),i>0?.89:.68),i<0&&r.lerp(new _(12494212),.52*o((i+.145)/.036,(e-.105)/.042)*s(t,-.057,.015))),n==="body"){let l=Math.sin(87*t+4*Math.sin(52*i)+32*e);r.lerp(new _(5461082),(.15+.13*l)*s(e,.57,.72));let c=s(t,.245,.434);r.lerp(new _(1974310),.95*c*s(e,.462+.45*a,.565+.45*a)),r.lerp(new _(14924938),.9*c*s(e,.738,.865)*(1-s(a,.044,.126)))}n==="tail"&&r.lerp(new _(14337445),.85*s(-t,.495,.665)*(1-s(e,.697,.793))),n==="leg"&&r.lerp(new _(15653305),.84*(1-s(e,.235,.427)))}},belyash:{traits:"4367. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0432\u0438\u0441\u0430\u0435\u0442, \u043D\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u043E\u043C \u043B\u0435\u0432\u043E\u043C \u0440\u044B\u0436\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0440\u043E\u0437\u043E\u0432\u0430\u0442\u044B\u0439 \u043D\u043E\u0441. \u0413\u043E\u043B\u043E\u0432\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430, \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0449\u0451\u043A\u0443 \u0432\u0438\u0434\u043D\u043E \u043F\u043B\u043E\u0445\u043E.",skull:.97,muzzle:.94,length:1.06,earW:.93,earH:1.15,earSpread:.9,eyes:.97,chest:1.04,legs:1.03,body:1,iris:3744796,nose:9000026,photo:.29,ear:"rose",fur:1.09,paint(i,e,t,n,r,s,o){n==="ear"&&(r.lerp(new _(16248543),.86),i>0&&r.lerp(new _(12550216),.94*o((i-.133)/.059,(e-.098)/.05))),n==="face"&&(r.lerp(new _(14929833),.43*o(i/.039,(e-.047)/.063)),r.lerp(new _(16776438),.84*s(t,.158,.24))),(n==="body"||n==="leg")&&r.lerp(new _(16448246),.53),n==="chin"&&r.lerp(new _(4863795),.86*s(t,.221,.313))}},mila:{traits:"4325. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0441\u0435\u0440\u044B\u0439 \u043B\u043E\u0431 \u0438 \u043A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0443 \u0438 \u0447\u0430\u0441\u0442\u044C \u0449\u0451\u043A.",skull:1.02,muzzle:.95,length:1,earW:1.12,earH:.85,earSpread:1.28,eyes:1.05,chest:1,legs:1,body:1,iris:4401436,nose:2236195,photo:0,ear:"prick",fur:1.16,paint(i,e,t,n,r,s,o){let a=Math.abs(i);n==="face"&&(r.lerp(new _(7366750),.85*s(e,.055,.113)),r.lerp(new _(7560007),.55*o(i/.019,(e-.055)/.056)),r.lerp(new _(15385752),.86*o((a-.072)/.044,(e-.063)/.028)),r.lerp(new _(16180936),.88*s(a,.071,.122)*(1-s(e,-.045,.017))),r.lerp(new _(4797227),.47*o((a-.072)/.037,(e-.016)/.036)*s(t,.04,.109))),n==="ear"&&r.lerp(new _(13279091),.59*s(e,.072,.16)),n==="body"&&r.lerp(new _(16772558),.91*s(t,.232,.387)*(1-s(e,.776,.957)))}},alfa:{traits:"2916 \u0438 4360. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043A\u0440\u0430\u043F \u043D\u0430 \u0433\u043E\u0440\u043B\u0435. \u0423 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F \u0432\u0435\u0442\u0432\u044C. \u0427\u0430\u0441\u0442\u044C \u043F\u044F\u0442\u043D\u0430 \u0441\u043A\u0440\u044B\u0442\u0430 \u0440\u0435\u043C\u043D\u0451\u043C.",skull:1.02,muzzle:.99,length:1.1,earW:1.02,earH:.84,earSpread:1.04,eyes:.93,chest:1.02,legs:1,body:1,iris:5649706,nose:1710363,photo:.72,ear:"drop",fur:.84,paint(i,e,t,n,r,s,o){if(n==="face"&&r.lerp(new _(3618361),.57*o(i/.061,(e+.017)/.06)*s(t,.077,.204)),n==="chin"&&r.lerp(new _(10393235),.52*o(i/.048,(t-.209)/.077)),n==="body"){let a=s(t,.315,.413),l=o((i+.066-.62*(e-.546))/.04,(e-.546)/.071),c=o((i-.057+.95*(e-.578))/.032,(e-.578)/.038),h=o((i+.009)/.027,(e-.635)/.065),u=o((i+.006)/.069,(e-.782)/.101),f=.69+.3*Math.sin(177*i+49*e)*Math.sin(194*e-87*t);r.lerp(new _(1644827),a),r.lerp(new _(14934236),a*f*s(Math.max(c,l,h,u),.08,.82))}}},leya:{traits:"4355, 4356 \u0438 2249. \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0443\u0448\u0438 \u043E\u0442\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0430\u0437\u0430\u0434. \u0417\u0430 \u0441\u0432\u0435\u0442\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0441\u043F\u0438\u043D\u0430. \u0425\u0432\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u0443\u0447\u0435\u043D \u0432\u0432\u0435\u0440\u0445.",skull:.97,muzzle:.91,length:1.09,earW:.81,earH:.8,earSpread:.84,eyes:1.03,chest:.98,legs:1.02,body:1,iris:3745053,nose:1644829,photo:.32,ear:"rose",fur:1.12,paint(i,e,t,n,r,s,o){n==="face"&&(r.lerp(new _(16775660),.75*s(Math.abs(i),.019,.063)*(1-s(e,.05,.101))),r.lerp(new _(13215605),.51*o((i+.009)/.024,(e-.085)/.066)),r.lerp(new _(5851203),.73*o((Math.abs(i)-.073)/.037,(e-.026)/.022)*s(t,.054,.105)),r.lerp(new _(16379612),.79*s(t,.15,.25))),n==="ear"&&r.lerp(new _(15387807),.63),n==="body"&&(r.lerp(new _(14268294),.89*s(e,.45,.71)*(1-s(t,.118,.296))),r.lerp(new _(16775663),.91*s(t,.146,.338))),n==="tail"&&r.lerp(new _(16774107),.84*s(e,.715,.918))}},kira:{traits:"3971. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A. \u0414\u043B\u0438\u043D\u0430 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0430 \u043F\u043E \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u0443 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",skull:.96,muzzle:.92,length:1,earW:1.18,earH:1.23,earSpread:1.13,eyes:1.07,chest:.95,legs:1,body:1,iris:7750956,nose:1578522,photo:.88,ear:"prick",fur:.91,paint(i,e,t,n,r,s,o){if(n==="face"){let a=s(t,.147,.251),l=.006+.027*a;r.lerp(new _(2236451),.96*(1-s(Math.abs(i),.025,.053))),r.lerp(new _(16183784),s(t,.129,.232)*(1-s(Math.abs(i-.003),l*.32,l))*(1-s(e,-.007,.019))),r.lerp(new _(12170673),.43*o(i/.061,(e+.082)/.025)*a)}n==="chin"&&r.lerp(new _(16118249),.96*s(t,.147,.227)),n==="body"&&(r.lerp(new _(1578779),.94*s(t,.32,.42)*(1-s(e,.62,.765))),r.lerp(new _(15722974),.86*o((i+.009)/.046,(e-.761)/.079)*s(t,.322,.431)))}},klepa:{traits:"3909\u20133913 \u0438 4377. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u0440\u043E\u0432\u044C \u0432\u044B\u0448\u0435 \u043B\u0435\u0432\u043E\u0439. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E, \u043F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0430 \u043B\u0430\u043F\u0430\u0445.",skull:.99,muzzle:.92,length:1.01,earW:1.11,earH:.71,earSpread:1.1,eyes:1.03,chest:1.06,legs:1.02,body:1.02,iris:8865316,nose:1972768,photo:.79,ear:"prick",fur:1.11,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new _(1841697),.95*s(t,.068,.151)*(1-s(a,.026,.057))),r.lerp(new _(15706720),.97*o((a-.047)/.022,(e-(i<0?.075:.065))/.019)*s(t,.018,.079)),r.lerp(new _(14521171),.88*o((a-.057)/.032,(e+.059)/.045)*s(t,.097,.18)),r.lerp(new _(9734019),.8*s(t,.17,.241)*(1-s(e,-.098,-.049)))),n==="chin"&&r.lerp(new _(11379610),.91*s(t,.126,.22)),n==="body"){let l=s(t,.276,.402);r.lerp(new _(1513244),.99*l),r.lerp(new _(15915699),.93*o(i/.078,(e-.806)/.107)*l),r.lerp(new _(14328168),.97*o((a-.093)/.066,(e-.515+.18*a)/.049)*l),r.lerp(new _(15656923),.93*o((i+.005)/.025,(e-.472)/.059)*l)}n==="leg"&&(r.lerp(new _(14394212),.97*(1-s(e,.273,.407))),t>0&&r.lerp(new _(1775901),.98*s(e,.135,.269)*s(a,.089,.129)))}},alya:{traits:"3593\u20133596, 4127 \u0438 4295. \u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438 \u0438 \u0441\u0435\u0434\u043B\u043E. \u0412 \u043F\u043E\u043A\u043E\u0435 \u0443\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041D\u0430 3596 \u0438\u0445 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",skull:.98,muzzle:.91,length:1.07,earW:1.15,earH:1,earSpread:1.21,eyes:1.03,chest:1.03,legs:.97,body:1.025,iris:11692588,nose:2170144,photo:.87,ear:"rose",fur:.98,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new _(14990726),.85*s(t,-.032,.091)),r.lerp(new _(2104863),.91*s(a,.102,.136)*s(e,-.031,.049)),r.lerp(new _(5323058),.87*o(i/(.011+.038*s(e,.065,.129)),(e-.126)/.064)),r.lerp(new _(15385999),.86*o((a-.057)/.044,(e-.067)/.042)),r.lerp(new _(7491644),.67*o(i/.032,(e+.006)/.028)*s(t,.148,.247)),r.lerp(new _(15259846),.83*(1-s(e,-.078,-.027))*s(t,.123,.23))),n==="ear"&&(r.lerp(new _(3746856),.93*(1-s(a,.109,.154))),r.lerp(new _(14200185),.89*s(a,.134,.206))),n==="body"){let l=s(e,.435+.14*t,.566+.14*t),c=o(i/.074,(e-.696)/.181)*s(t,.315,.448);r.lerp(new _(2104866),.97*l),r.lerp(new _(15719353),.91*c)}n==="leg"&&(r.lerp(new _(14660987),.91*(1-s(e,.328,.522))),r.lerp(new _(16114370),.9*(1-s(e,.067,.145))))}}},_x={skay:{traits:"\u0413\u0443\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u043E\u0442\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A\u043E\u043D\u0446\u044B \u0443\u0448\u0435\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E 4375. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u043D\u0430 \u0444\u043E\u0442\u043E 4162.",skull:1.04,muzzle:.95,length:1.02,earW:1.14,earH:1.02,earSpread:1.22,eyes:1.03,chest:1.03,legs:1,body:1,iris:10640180,nose:1644313,photo:.89,ear:"prick",fur:1.13,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.025,.11);r.lerp(new _(855569),.88*l*o((a-.078)/.044,(e-.041)/.049)),r.lerp(new _(4209978),.46*l*o(i/.052,(e-.04)/.109)),r.lerp(new _(5788498),.24*s(t,.17,.26)*o((a-.05)/.024,(e+.077)/.032))}n==="ear"&&r.lerp(new _(1644570),.69*s(e,.187,.251)),n==="body"&&(r.lerp(new _(1184535),.61*s(e,.48,.77)),r.lerp(new _(15657183),s(t,.372,.444)*o((i-.009)/.038,(e-.575)/.049)))}},fiona:{traits:"\u0428\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0449\u0451\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A \u043D\u0430 4376. \u041D\u0430 3941 \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043C\u0435\u0436\u0434\u0443 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0438 \u0440\u044B\u0436\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.02,muzzle:.98,length:1.05,earW:1.18,earH:.84,earSpread:1.29,eyes:1.07,chest:.97,legs:1,body:1,iris:6897697,nose:1906969,photo:.92,ear:"drop",fur:1.06,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.003,.085);r.lerp(new _(3679260),.86*l*o((a-.116+.25*e)/.022,(e-.082)/.075)),r.lerp(new _(15316075),.73*l*o((a-.057)/.034,(e-.073)/.039)),r.lerp(new _(7557696),.49*l*o(i/.023,(e-.117)/.072)),r.lerp(new _(3680032),.76*l*o((a-.066)/.032,(e-.023)/.033)),r.lerp(new _(15058845),.77*l*o((a-.082)/.069,(e+.067)/.051))}if(n==="chin"&&r.lerp(new _(16050904),.9*s(t,.14,.26)),n==="ear"&&(r.lerp(new _(13341015),.76*s(e,-.045,.124)),r.lerp(new _(5255717),.75*o((a-.15)/.036,(e-.054)/.027))),n==="body"){let l=s(t,.2,.39)*s(e,.45,.69);r.lerp(new _(2695969),.91*Math.max(l,s(e-.09*t,.52,.7)));let c=1-s(Math.abs(i-.006*Math.sin(32*e)),.009,.029+.033*s(e,.56,.81));r.lerp(new _(16182236),s(t,.36,.435)*c*s(e,.49,.59))}n==="leg"&&r.lerp(new _(14063961),.91*(1-s(e,.41,.62)))}},ginger:{traits:"\u041D\u0430 3889 \u0438 3890 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u043E\u0442\u0432\u0451\u0440\u043D\u0443\u0442\u043E \u043D\u0430\u0440\u0443\u0436\u0443, \u043B\u0435\u0432\u043E\u0435 \u043D\u0438\u0436\u0435. \u041D\u0430 3893 \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0445\u0432\u043E\u0441\u0442\u0430 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E 3881.",skull:1.05,muzzle:.97,length:.96,earW:.91,earH:1.04,earSpread:.9,eyes:.98,chest:1,legs:1,body:1.045,iris:7946785,nose:2169884,photo:.63,ear:"rose",fur:.87,paint(i,e,t,n,r,s,o){if(n==="face"){let a=s(t,.005,.087);r.lerp(new _(13994566),.68*s(e,.03,.107)),r.lerp(new _(7684135),.85*a*o((i+.005-.04*e)/.014,(e-.098)/.063)),r.lerp(new _(9063462),.65*s(t,.143,.218)*s(e,-.068,-.014)),r.lerp(new _(15384964),.6*a*o((Math.abs(i)-.098)/.041,(e+.051)/.055)),r.lerp(new _(12952961),.72*s(t,.19,.24)*(1-s(e,-.088,-.049)))}if(n==="chin"&&r.lerp(new _(15784640),.84*s(t,.14,.24)),n==="ear"){let a=o((Math.abs(i)-.139-.28*e)/.02,(e-.082)/.062);r.lerp(new _(7617567),.86*a),r.lerp(new _(14992541),.76*(1-s(e,i<0?.035:.003,i<0?.062:.026)))}(n==="body"||n==="leg")&&(r.lerp(new _(13732419),.85*(1-s(e,.38,.76))),r.lerp(new _(14986601),.65*s(t,.33,.45)*o(i/.11,(e-.62)/.18))),n==="tail"&&r.lerp(new _(15844739),.92*s(e+.23*t,.59,.87))}},mars:{traits:"\u041D\u0430 3857 \u0438 3860 \u0431\u0435\u043B\u044B\u0439 \u043A\u0440\u0430\u043F \u0441\u043B\u0435\u0432\u0430 \u043D\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0435. \u041D\u0430 \u0432\u0438\u0434\u0435\u043E 4313 \u0431\u0435\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u043E \u043E\u0442 \u043F\u044F\u0442\u0435\u043D \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u0421\u043F\u0440\u0430\u0432\u0430 \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043E.",skull:.99,muzzle:1,length:1.03,earW:1.05,earH:.75,earSpread:1.07,eyes:.98,chest:.98,legs:1.065,body:1.02,iris:10313772,nose:1381913,photo:.43,ear:"drop",fur:.91,paint(i,e,t,n,r,s,o){if(n==="body"){let a=s(t,.311,.392),l=o((i+.012-.11*(e-.77))/.056,(e-.795)/.079),c=o((i-.079)/.067,(e-.536-.32*i)/.044),h=o((i+.079)/.065,(e-.533+.33*i)/.023),u=o((i+.083)/.054,(e-.524-.2*i)/.021),f=o((i+.052)/.024,(e-.589)/.036);r.lerp(new _(1710362),a),r.lerp(new _(16117989),a*s(Math.max(l,c,h,u,f),.16,.63))}if(n==="leg"){let a=(t>0?.083:.05)+.009*Math.sin(101*i+23*t);r.lerp(new _(16118501),1-s(e,a-.018,a+.014))}n==="face"&&(r.lerp(new _(1184277),.69*s(t,.102,.193)),r.lerp(new _(15065561),.94*o((i-.027)/.017,(t-.247)/.021)*s(e,-.026,.003)),r.lerp(new _(11314327),.39*s(t,.18,.27)*o((i-.055)/.033,(e+.087)/.02))),n==="chin"&&r.lerp(new _(14736079),.72*s(t,.215,.28)*(1-s(e,-.13,-.11)))}},alma:{traits:"\u0410\u043B\u044C\u043C\u0430 \u0441 \u0413\u0443\u0434\u0432\u0438\u043D\u043E\u043C, \u0432\u0438\u0434\u0435\u043E 894. \u041D\u0430 4251 \u0438 4259 \u0441\u0442\u043E\u044F\u0442 \u043E\u0431\u0430 \u0443\u0445\u0430. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A \u0441 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430, \u0440\u044B\u0436\u0438\u0435 \u0431\u0451\u0434\u0440\u0430 \u0438 \u043F\u044B\u0448\u043D\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.02,muzzle:.92,length:1.075,earW:1.1,earH:1.075,earSpread:1.09,eyes:.94,chest:1.055,legs:.97,body:1.06,iris:5255970,nose:2301471,photo:.54,ear:"prick",fur:1.22,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.012,.097);r.lerp(new _(13670748),.82*s(e,.02,.095)),r.lerp(new _(8671793),.78*l*o(i/.021,(e-.086)/.064)),r.lerp(new _(16180934),.89*l*o((a-.105)/.059,(e+.018)/.058)),r.lerp(new _(4207149),.81*l*o((a-.091)/.044,(e-.031)/.014)),r.lerp(new _(6444362),.72*s(t,.15,.289)*s(e,-.078,-.027))}if(n==="ear"&&(r.lerp(new _(5846823),.75*o((a-.144)/.027,(e-.152)/.065)),r.lerp(new _(14928546),.72*s(a,.157,.186))),n==="body"){let l=s(t+.024*Math.cos(43*i+29*e),.23,.41)*s(e,.39,.66);r.lerp(new _(1644827),.87*(1-s(t,.12,.27))*s(e,.45,.63)),r.lerp(new _(15586739),.92*l);let c=o((a-.081-.34*(e-.59))/.038,(e-.706)/.151);r.lerp(new _(4207403),l*c*(.7+.23*Math.sin(112*i+43*e)))}n==="leg"&&(r.lerp(new _(12814931),.92*(1-s(t,-.24,-.1))*s(e,.09,.28)*(1-s(e,.45,.65))),r.lerp(new _(16050125),.85*(1-s(e,.13,t>0?.48:.29)))),n==="tail"&&(r.lerp(new _(11828297),.93*(1-s(t,-.71,-.43))),r.lerp(new _(15124380),.84*(1-s(e+.16*t,.55,.68))))}},charlie:{traits:"\u0427\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0433\u0443\u0441\u0442\u044B\u0435 \u0431\u0440\u043E\u0432\u0438 \u043D\u0430 1956. \u0411\u043E\u0440\u043E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0441\u0431\u043E\u043A\u0443 \u043D\u0430 4247. \u0427\u0451\u0440\u043D\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442 \u043D\u0430 2567.",skull:1.04,muzzle:1.11,length:1.045,earW:1.07,earH:.79,earSpread:1,eyes:.97,chest:1.07,legs:.99,body:1.025,iris:5453351,nose:1776414,photo:.54,ear:"drop",fur:1.13,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.031,.115),c=o((a-.077)/.054,(e-.066+.29*(a-.07))/.023);r.lerp(new _(4341825),.71*c*l),r.lerp(new _(1118741),.72*o(i/.019,(e-.084)/.077)*l),r.lerp(new _(5325627),.55*s(t,.157,.239)*o((a-.057)/.04,(e+.076)/.038))}n==="chin"&&r.lerp(new _(4997179),(.53+.21*Math.cos(128*i+25*e))*s(t,.135,.229)),(n==="body"||n==="ear"||n==="leg")&&(r.lerp(new _(1250069),.75),n==="body"&&r.lerp(new _(3287334),.47*s(t,.332,.439)*o(i/.134,(e-.626)/.18)))}},tolik:{traits:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0432\u043E\u043B\u043E\u0441\u043A\u0438 \u043F\u043E\u0434 \u043D\u043E\u0441\u043E\u043C \u043D\u0430 \u0444\u043E\u0442\u043E 4374. \u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0436\u0438\u0432\u043E\u0442\u0430 \u043D\u0430 3579.",skull:1.04,muzzle:.98,length:.95,earW:1.17,earH:1.05,earSpread:1.1,eyes:1.04,chest:1,legs:.95,body:.96,iris:5255207,nose:2170400,photo:.34,ear:"drop",fur:.82,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.033,.115);r.lerp(new _(1118227),.82*l*o((a-.074)/.051,(e-.035)/.047)),r.lerp(new _(4144187),.44*l*o(i/.053,(e-.066)/.11)),r.lerp(new _(10064522),.36*s(t,.188,.29)*o((a-.042)/.036,(e+.089)/.024))}n==="chin"&&r.lerp(new _(10393742),.42*s(t,.205,.29)),n==="body"&&r.lerp(new _(12168348),.7*s(t,.37,.45)*o(i/.061,(e-.559)/.016)),n==="ear"&&r.lerp(new _(3157808),.52*(1-s(e,-.04,.132)))}}},vx={stanley:{traits:"3288, 3289, 3293 \u0438 3508. \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0443\u0448\u0435\u0439, \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u0441\u0435\u0434\u044B\u0435 \u0449\u0451\u043A\u0438. \u041D\u0430 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u043B\u0430\u043F\u0435 \u0431\u0435\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0432\u044B\u0448\u0435.",skull:1.02,muzzle:.94,length:1.11,earW:1.04,earH:.82,earSpread:1.03,eyes:.98,chest:1.04,legs:1.04,body:1.06,iris:6305828,nose:1776416,photo:.22,ear:"prick",fur:1.14,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.012,.091);r.lerp(new _(1118230),.98*s(e,-.031,.02));let c=o((a-.063)/.044,(e-.066+.39*(a-.063))/.029);r.lerp(new _(13865298),.92*c*l),r.lerp(new _(14066028),.79*o((a-.093)/.052,(e+.012)/.035)*l),r.lerp(new _(15590614),.94*s(a,.048,.095)*(1-s(e,-.057,-.009))),r.lerp(new _(2367782),.96*s(t,.104,.21)*o(i/(.029+.047*s(t,.153,.245)),(e+.013)/.071)),r.lerp(new _(12236207),.71*o((a-.061)/.039,(e+.078)/.025)*s(t,.188,.24))}if(n==="chin"&&r.lerp(new _(12499377),.83*s(t,.135,.234)),n==="ear"){r.lerp(new _(1973020),.78);let l=o((a-.13)/.048,(e-.145)/.068)*s(t,-.062,-.035);r.lerp(new _(14393232),.62*l)}if(n==="body"){r.lerp(new _(1776416),.97*s(e,.357,.54));let l=o(i/.077,(e-.828)/.083),c=o(i/.116,(e-.478+.33*a)/.137);r.lerp(new _(15656923),.96*s(t,.254,.41)*Math.max(l,c))}if(n==="leg"){let l=i<0;r.lerp(new _(2565414),.92*s(e,.314,.54)),r.lerp(new _(12552282),.9*(1-s(e,.25,.44)));let c=t>0?l?.32:.094:l?.25:.12;r.lerp(new _(15854562),.97*(1-s(e+.011*Math.sin(52*i+22*t),c-.044,c+.042)))}n==="tail"&&r.lerp(new _(6906201),.68*(1-s(e,.575,.7))*s(-t,.427,.64))}},simon:{traits:"2544, 2546 \u0438 2549. \u0421\u0442\u043E\u044F\u0447\u0438\u0435 \u0440\u044B\u0436\u0435\u0432\u0430\u0442\u044B\u0435 \u0443\u0448\u0438, \u0440\u043E\u0437\u043E\u0432\u044B\u0439 \u043D\u043E\u0441 \u0438 \u0431\u0435\u043B\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u041F\u0430\u043B\u0435\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0435 \u0438 \u0431\u0435\u0434\u0440\u0435, \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:.97,muzzle:.91,length:1.09,earW:1.1,earH:1.11,earSpread:1.08,eyes:.95,chest:.99,legs:1.05,body:1.02,iris:7947814,nose:11630964,photo:.84,ear:"prick",fur:1.32,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new _(16776436),.84);let l=o((a-.078)/.038,(e-.068)/.051),c=o((a-.121)/.044,(e-.058)/.056);r.lerp(new _(14653790),.94*Math.max(l,c)*s(t,-.12,.049)),r.lerp(new _(15127752),.54*o(i/.068,(e+.015)/.052)*s(t,.205,.28))}if(n==="ear"&&(r.lerp(new _(14195037),.91*s(e,.051,.172)),r.lerp(new _(14065806),.92*o((a-.138)/.053,(e-.17)/.076)*s(t,-.056,-.033)),r.lerp(new _(16773079),.68*(1-s(e,.056,.124)))),n==="body"||n==="leg"){let l=.012*Math.sin(63*t+19*i)*Math.cos(57*e),c=o((t-.125-.39*(e-.74))/.077,(e+l-.738)/.118),h=o((t+.354+.28*(e-.62))/.102,(e+l-.598)/.159);r.lerp(new _(16776435),.79),r.lerp(new _(14790004),(i>0?.89:.62)*Math.max(c,h)),n==="leg"&&r.lerp(new _(15784388),.52*(1-s(e,.041,.107)))}n==="tail"&&(r.lerp(new _(16775660),.84),r.lerp(new _(15651757),.62*(1-s(-t,.417,.541)))),n==="chin"&&r.lerp(new _(16775663),.8*(1-s(e,-.126,-.106)))}},freesia:{traits:"3474\u20133477. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043B\u0431\u0443, \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445 \u0438 \u0433\u043E\u0440\u043B\u0435. \u0421\u043F\u0438\u043D\u0430 \u0441 \u0440\u044B\u0436\u0438\u043C \u043F\u043E\u0434\u0448\u0451\u0440\u0441\u0442\u043A\u043E\u043C, \u043B\u0430\u043F\u044B \u0440\u044B\u0436\u0438\u0435 \u0434\u043E \u043F\u0430\u043B\u044C\u0446\u0435\u0432.",skull:1.06,muzzle:1.02,length:.98,earW:1.05,earH:.96,earSpread:1.14,eyes:1.03,chest:1.08,legs:.97,body:1.025,iris:8803631,nose:1644570,photo:.69,ear:"fold",fur:1.27,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.031,.076);r.lerp(new _(1775381),.98*s(e,-.054,.051)),r.lerp(new _(10840375),.77*o((a-.061)/.041,(e-.06+.42*(a-.061))/.033)*l),r.lerp(new _(12814929),.89*o((a-.108)/.055,(e+.049-.32*(a-.1))/.052)),r.lerp(new _(4468776),.84*o((a-.08)/.026,(e+.002)/.049)*l),r.lerp(new _(2169883),.92*o(i/.022,(e-.095)/.09)*l),r.lerp(new _(3483171),.94*s(t,.113,.202)),r.lerp(new _(2629147),.75*s(t,.225,.298)*(1-s(e,-.074,-.021)))}if(n==="ear"&&r.lerp(new _(2431511),.86*(1-s(e,.051,.15))),n==="chin"&&r.lerp(new _(4272939),.89),n==="body"||n==="leg"){let l=.5+.5*Math.sin(104*t+68*e+21*i)*Math.sin(79*e-36*t),c=s(e-.12*t+.035*l,.372,.606);r.lerp(new _(10118715),.91),r.lerp(new _(1512726),(.99-.11*l)*c),n==="body"?(r.lerp(new _(3680545),.76*o((t-.264)/.068,(e-.721)/.176)),r.lerp(new _(13802081),.89*s(t,.338,.478)*o(i/.095,(e-.771)/.135))):r.lerp(new _(8998956),.72*(1-s(e,.061,.215)))}n==="tail"&&r.lerp(new _(2301726),.85*s(-t,.428,.706))}},gelya:{traits:"565, 566 \u0438 3478\u20133480. \u0428\u0438\u0440\u043E\u043A\u0430\u044F \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430, \u043C\u044F\u0433\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0433\u0443\u0431. \u0413\u0440\u0443\u0434\u044C \u0438 \u043D\u0438\u0437 \u0445\u0432\u043E\u0441\u0442\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u0441\u043F\u0438\u043D\u044B.",skull:1.07,muzzle:1.12,length:1.02,earW:1.04,earH:1.07,earSpread:.98,eyes:.96,chest:1.055,legs:.98,body:1.045,iris:5255457,nose:1644827,photo:.35,ear:"drop",fur:1.19,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new _(15123864),.8),r.lerp(new _(16048062),.87*o((a-.095)/.073,(e+.044)/.066)),r.lerp(new _(12488799),.46*o((a-.086)/.043,(e-.063)/.025)*s(t,.02,.092)),r.lerp(new _(16246221),.82*s(t,.142,.222));let l=o((a-.053)/.039,(e+.09-.18*(a-.05))/.017);r.lerp(new _(3681061),.94*l*s(t,.135,.192))}n==="chin"&&r.lerp(new _(3746856),.93*s(e,-.134,-.102)),n==="ear"&&(r.lerp(new _(11830356),.82),r.lerp(new _(15057559),.84*s(e,-.013,.129))),(n==="body"||n==="leg")&&(r.lerp(new _(13606245),.86),r.lerp(new _(15583635),.73*(1-s(e,.349,.712))),n==="body"?(r.lerp(new _(15981754),.83*s(t,.271,.451)*(1-s(a,.04,.161))),r.lerp(new _(16772046),.63*(1-s(e,.339,.451)))):r.lerp(new _(12290136),.78*(1-s(e,.091,.34)))),n==="tail"&&r.lerp(new _(15979689),.77*(1-s(e,.48,.631)))}},milly:{traits:"4273, 2932, 895 \u0438 948. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0438 \u0443\u0448\u0430\u0445, \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u0440\u044F\u0434\u0438 \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445. \u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.03,muzzle:.91,length:1.065,earW:1.19,earH:1.1,earSpread:1.14,eyes:1.055,chest:1.06,legs:.98,body:1.015,iris:8472357,nose:1644828,photo:.43,ear:"fold",fur:1.16,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new _(2170656),.87),r.lerp(new _(8614754),.55*o((a-.096)/.042,(e+.019)/.052)*s(t,.023,.099)),r.lerp(new _(1184277),.84*o((a-.073)/.044,(e-.034)/.039)*s(t,.023,.099)),r.lerp(new _(7628638),.62*o(i/.041,(e-.039)/.09)*s(t,.064,.148)),r.lerp(new _(1644828),.87*s(t,.175,.273))),n==="ear"&&r.lerp(new _(5983813),.59*s(a,.127,.218)),n==="chin"&&r.lerp(new _(2499624),.87),n==="body"||n==="tail"||n==="leg"){let l=Math.sin(58*t+38*e+3*Math.sin(47*i))*Math.cos(57*e-18*t);r.lerp(new _(1842208),.92),r.lerp(new _(5457732),(.27+.22*l)*s(e,.34,.648)),n==="body"&&r.lerp(new _(1315864),.72*s(t,.218,.441)*(1-s(e,.48,.744))),n==="leg"&&r.lerp(new _(3157296),.53*(1-s(e,.058,.197)))}}}},yx={adel:{traits:"4023, 4027 \u0438 \u0432\u0438\u0434\u0435\u043E 4031. \u0423\u0437\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0441\u0435\u0434\u0438\u043D\u0430 \u043F\u043E \u043E\u0431\u0435\u0438\u043C \u0441\u0442\u043E\u0440\u043E\u043D\u0430\u043C \u043C\u043E\u0440\u0434\u044B, \u0431\u0435\u043B\u0430\u044F \u0448\u0435\u044F \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0431\u0435\u043B\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.09,muzzle:1.18,length:.84,earW:.77,earH:.82,earSpread:.78,eyes:.96,chest:1.09,legs:.97,body:1,iris:4795425,nose:1446935,photo:.71,ear:"prick",fur:.87,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new _(3618619),.92),r.lerp(new _(1184278),.94*o((a-.061)/.041,(e-.045)/.057)*s(t,.016,.095)),r.lerp(new _(6776167),.57*o(i/.04,(e-.024)/.085)*s(t,.058,.17)),r.lerp(new _(11841449),.48*o(i/.035,(t-.213)/.017)*s(e,-.04,.002));let l=s(t,.156,.23)*(1-s(e+.004*Math.sin(185*t),-.097,-.037));r.lerp(new _(14999254),l*(.63+.36*s(a,.013,.067)))}if(n==="chin"&&r.lerp(new _(12828346),.79*s(t,.166,.243)*(1-s(e,-.129,-.106))),n==="ear"&&r.lerp(new _(1644828),.46+.47*s(e,.124,.211)),n==="body"){let l=s(e,.66,.79)*s(t+.019*Math.sin(i*31),.209,.278),c=s(t,.258,.407)*(1-s(a,.102,.164));r.lerp(new _(2105382),.98),r.lerp(new _(16051944),Math.max(l,c))}if(n==="leg"){let l=t>0?.36+.08*(t-.25):.089;r.lerp(new _(2302502),.98),r.lerp(new _(15920872),1-s(e+.009*Math.sin(57*i+32*t),l-.028,l+.028))}n==="tail"&&r.lerp(new _(2302502),.79)}},dimon:{traits:"4033, 4034, 4038 \u0438 \u0432\u0438\u0434\u0435\u043E 4041. \u0421\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430 \u043B\u0431\u0443, \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u0430\u0441\u043A\u0430 \u0441 \u0431\u0435\u043B\u044B\u043C \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043A\u043E\u043C. \u0423\u0448\u0438 \u0441\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",skull:1.14,muzzle:1.27,length:.78,earW:1.07,earH:1.02,earSpread:1.18,eyes:1.01,chest:1.12,legs:.96,body:1.01,iris:10771239,nose:1578265,photo:.79,ear:"rose",fur:.92,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.005,.089);r.lerp(new _(14132851),.92);let c=o((a-.009-.11*e-.004*Math.sin(75*e))/.012,(e-.105)/.059),h=o((a-.049-.3*(e-.084))/.012,(e-.099)/.068);r.lerp(new _(4993057),.85*Math.max(c,h)*l),r.lerp(new _(3548704),.94*l*o((a-.075+.38*(e-.025))/.031,(e-.042)/.052)),r.lerp(new _(3353128),.96*s(t-.34*e,.134,.21)),r.lerp(new _(15062725),.76*o(i/.012,(t-.202)/.017)*s(e,-.03,.004))}if(n==="chin"&&(r.lerp(new _(2170397),.97),r.lerp(new _(16116703),.95*s(t,.166,.223)*(1-s(a,.022,.052))*(1-s(e,-.128,-.102)))),n==="ear"&&(r.lerp(new _(12685411),.82),r.lerp(new _(6437174),.88*o((a-.163)/.047,(e-.106)/.047)*s(t,-.057,.008))),n==="body"){r.lerp(new _(9856834),.65*s(e,.654,.81)*(1-s(t,.086,.319)));let l=s(t,.295,.413)*(1-s(a,.095,.154));r.lerp(new _(16774631),l)}n==="leg"&&(r.lerp(new _(12882273),.94*(1-s(e,.375,.63))),r.lerp(new _(16445666),1-s(e,t>0?.092:.056,t>0?.155:.097))),n==="tail"&&r.lerp(new _(12618843),.84*s(-t,.45,.69))}},veterok:{traits:"3388, 3389 \u0438 3392. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043B\u043E\u0431, \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0433\u043E\u043B\u043A\u0438 \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u0440\u043E\u0432\u0430\u0442\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0441\u0433\u0438\u0431\u0430\u0435\u0442 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E. \u0425\u0432\u043E\u0441\u0442 \u043F\u043E\u0434\u043D\u044F\u0442 \u043A\u0440\u044E\u0447\u043A\u043E\u043C.",skull:.97,muzzle:.93,length:1.05,earW:1.04,earH:1.14,earSpread:1.12,eyes:.97,chest:.98,legs:1.04,body:1.06,iris:6306341,nose:2301990,photo:.45,ear:"prick",fur:1.04,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.014,.099);r.lerp(new _(16050125),.85*s(e,.035,.126)),r.lerp(new _(13149561),.68*o(i/.042,(e-.039)/.056)*l),r.lerp(new _(5390907),.87*l*o((a-.069)/.037,(e-.019)/.039)),r.lerp(new _(16772557),.73*o((a-.106)/.047,(e+.032)/.029)*l),r.lerp(new _(4997952),.88*s(t,.17,.312))}n==="chin"&&r.lerp(new _(5719098),.87*s(t,.125,.25)),n==="ear"&&(r.lerp(new _(15058846),.7),r.lerp(new _(9857363),.72*o((a-.153)/.042,(e-.16)/.079)*s(t,-.062,-.026))),n==="body"&&(r.lerp(new _(11900788),.54*s(e,.58,.797)*(1-s(t,.13,.34))),r.lerp(new _(15785406),.81*s(t,.249,.404))),n==="leg"&&r.lerp(new _(14599068),.91*(1-s(e,.38,.69))),n==="tail"&&r.lerp(new _(10782309),.74*s(e,.77,.94)*s(-t,.47,.628))}},rudik:{traits:"3401, 3404, 3405 \u0438 3407. \u0423\u0448\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0440\u044B\u0436\u0438\u0435 \u0449\u0451\u043A\u0438, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u043A\u0440\u0430\u043F \u043D\u0430 \u043B\u0430\u043F\u0430\u0445, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0438\u0441\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u0430. \u041D\u0430 3404 \u043C\u043E\u0440\u0434\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430.",skull:.94,muzzle:.89,length:1.13,earW:1.06,earH:1.03,earSpread:1.43,eyes:.96,chest:.97,legs:1.08,body:1.035,iris:7816229,nose:1447193,photo:0,ear:"prick",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new _(5324853),.92);let l=s(t,-.027,.073);r.lerp(new _(3353128),.92*l*o((a-.071)/.053,(e-.017)/.045)),r.lerp(new _(11894096),.81*l*o((a-.059)/.033,(e-.062)/.023)),r.lerp(new _(14198129),.96*l*(1-s(e+.14*t,-.026,.018))),r.lerp(new _(3156523),.95*l*(1-s(a,.011,.036+.05*t))*s(e,-.062,.019)),r.lerp(new _(3945521),.87*s(t,.247,.322))}if(n==="chin"&&r.lerp(new _(12554858),.72*(1-s(t,.166,.303))),n==="ear"&&(r.lerp(new _(3944492),.88),r.lerp(new _(11830899),.88*o((a-.139-.61*(e-.132))/.049,(e-.159)/.068)*s(t,-.066,-.03))),n==="body"){let l=.43+.027*Math.sin(17*t+6*i)+.105*s(t,.102,.293);r.lerp(new _(3813936),.95*s(e,l-.047,l+.067)),r.lerp(new _(16248547),Math.max(1-s(e,l-.067,l),s(t,.248,.391)*(1-s(a,.118,.165))))}if(n==="leg"){let l=t>0?.484+.58*(t-.22):.455+.43*(t+.313),c=s(Math.sin(131*i+66*t)*Math.cos(99*e+39*i),.55,.97);r.lerp(new _(4470834),.93),r.lerp(new _(16249065),1-s(e,l-.036,l+.022)),r.lerp(new _(8871493),.61*c*(1-s(e,.16,.383)))}n==="tail"&&r.lerp(new _(15524042),.98*s(-t,.513,.69))}},roy:{traits:"2969, 3310 \u0438 3311. \u0422\u0451\u043C\u043D\u044B\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0443 \u0433\u043B\u0430\u0437, \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0433\u0430\u043B\u0441\u0442\u0443\u043A \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u041B\u0435\u0432\u0430\u044F \u043F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043B\u0430\u043F\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u043F\u0440\u0430\u0432\u043E\u0439.",skull:1.01,muzzle:.98,length:1.01,earW:1.02,earH:1.07,earSpread:1.02,eyes:1.02,chest:1,legs:1,body:1.025,iris:6766890,nose:1775382,photo:.34,ear:"fold",fur:.91,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new _(13804141),.94);let l=s(t,.016,.098),c=.072-.4*(e-.028);r.lerp(new _(2432284),.98*l*o((a-c)/(.016+.026*(1-s(e,.021,.078))),(e-.042)/.054)),r.lerp(new _(8739127),.56*l*o(i/.018,(e-.093)/.045)),r.lerp(new _(15783083),.82*l*o((a-.114)/.052,(e+.069)/.046)),r.lerp(new _(3352869),.96*Math.max(s(t,.127,.242),l*o((a-.093)/.043,(e+.036)/.027)))}if(n==="chin"&&r.lerp(new _(15851463),.94*s(t,.177,.288)*(1-s(e,-.13,-.11))),n==="ear"&&(r.lerp(new _(3154720),.93),r.lerp(new _(8871997),.82*o((a-.11)/.058,(e-.132)/.038))),n==="body"){let l=s(e+.023*Math.sin(13*t),.487,.617)*(1-s(t,.076,.31));r.lerp(new _(3485226),.92*l);let c=.029+.041*o((e-.542)/.085,0);r.lerp(new _(16378058),s(t,.325,.41)*(1-s(a,c*.54,c+.019)))}if(n==="leg"){let l=t>0?i>0?.337:.092:.161;r.lerp(new _(12816219),.92*(1-s(e,.31,.565))),r.lerp(new _(15785152),.95*(1-s(e,l-.042,l+.042)))}n==="tail"&&r.lerp(new _(12026453),.91*s(-t,.46,.59))}}},Mx={vincent:{traits:"3408, 3410, 3411, 3413. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0439 \u043B\u043E\u0431, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0434\u0443\u0433\u0438 \u043D\u0430\u0434 \u0443\u0437\u043A\u0438\u043C\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0438 \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u043A\u0430. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445.",skull:1.04,muzzle:.98,length:1.13,earW:1.01,earH:1.04,earSpread:1.19,eyes:.94,chest:1.04,legs:1.06,body:1.09,iris:6569513,nose:1513244,photo:.49,ear:"prick",fur:1.2,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.04,.086);r.lerp(new _(4539466),.84),r.lerp(new _(12631738),.9*s(e,.042,.149));let c=o((a-.065)/.056,(e-.063+.42*(a-.065))/.023);r.lerp(new _(14999510),.9*c*l),r.lerp(new _(10394263),.88*o((a-.124)/.039,(e+.012)/.072)),r.lerp(new _(2631471),.88*o(i/.024,(e-.031)/.066)*l),r.lerp(new _(1579296),.85*o((a-.079)/.052,(e-.038+.27*(a-.079))/.013)*l),r.lerp(new _(2565678),.99*s(t,.104,.191)),r.lerp(new _(14998989),.93*c*l),r.lerp(new _(1118486),.92*s(t,.165,.26)*(1-s(e,-.087,-.048)))}if(n==="chin"&&r.lerp(new _(2236709),.95),n==="ear"&&(r.lerp(new _(3157296),.81),r.lerp(new _(10054756),.8*o((a-.139)/.047,(e-.15)/.086)*s(t,-.065,-.031))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(61*e-33*t+18*i)*Math.cos(73*t+39*i);r.lerp(new _(9934229),.84),r.lerp(new _(3749950),(.59+.36*l)*s(e,.45,.77)),r.lerp(new _(2368555),.86*o((t-.183-.46*(e-.66))/.076,(e-.643)/.227)),r.lerp(new _(12565168),.78*o((t-.397)/.13,(e-.798)/.084)),n==="leg"&&r.lerp(new _(15328991),.95*(1-s(e,.088,.192)))}n==="tail"&&(r.lerp(new _(10920090),.81*(1-s(e+.47*-t,.849,.934))),r.lerp(new _(1908003),.9*s(-t,.71,.874)))}},shannon:{traits:"3362, 3364\u20133367, 3369. \u0417\u0430\u0433\u043D\u0443\u0442\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438 \u0443\u0448\u0435\u0439, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043E\u0432\u0430\u043B\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u0442\u0451\u043C\u043D\u044B\u0445 \u0433\u043B\u0430\u0437 \u0438 \u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043D\u043E\u0441\u043A\u0438.",skull:.97,muzzle:.91,length:1.07,earW:1.04,earH:.8,earSpread:1.02,eyes:1.08,chest:.94,legs:1.06,body:1.04,iris:5781029,nose:1381399,photo:.65,ear:"prick",fur:1.03,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.023,.074);r.lerp(new _(4802121),.84),r.lerp(new _(11182491),.63*o(i/.071,(e-.121)/.058)),r.lerp(new _(12431005),.76*o((a-.115)/.046,(e+.039)/.058));let c=o((a-.074)/.043,(e-.031+.29*(a-.074))/.049);r.lerp(new _(15851464),.99*l*c),r.lerp(new _(2170401),.88*o((a-.081)/.05,(e-.045-.15*(a-.081))/.012)*l),r.lerp(new _(2433830),.93*o(i/(.018+.032*s(t,.113,.191)),(e-.026)/.089)*l),r.lerp(new _(2697003),.98*s(t,.132,.209)),r.lerp(new _(1381399),.83*s(t,.18,.251)*(1-s(e,-.079,-.027)))}if(n==="ear"&&(r.lerp(new _(3353127),.8),r.lerp(new _(10645593),.87*o((a-.135)/.05,(e-.14)/.052)*s(t,-.062,-.023)),r.lerp(new _(6574154),.77*s(e,.176,.208))),n==="chin"&&r.lerp(new _(2697002),.92*s(t,.095,.163)),n==="body"||n==="leg"){let l=.5+.5*Math.cos(e*82+t*38)*Math.sin(t*61-i*59);r.lerp(new _(10853521),.73),r.lerp(new _(2960432),(.98-.25*l)*s(e+.029*l-.13*t,.457,.65)),r.lerp(new _(14929846),.89*o((e-.783-.4*(t-.351))/.096,(t-.374)/.142)),n==="leg"&&r.lerp(new _(15787220),.96*(1-s(e+.01*Math.sin(t*55),.123,t>0?.266:.194)))}n==="tail"&&r.lerp(new _(9603457),.66*(1-s(e+.49*-t,.838,.924))*(1-s(-t,.69,.8)))}},ember:{traits:"3393, 3396\u20133398. \u041F\u044B\u0448\u043D\u044B\u0435 \u0442\u0451\u043C\u043D\u044B\u0435 \u0449\u0451\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0438\u0437 \u043C\u043E\u0440\u0434\u044B, \u0440\u044B\u0436\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u044F\u0442\u043D\u043E \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:1.12,muzzle:.93,length:1.04,earW:1.07,earH:.93,earSpread:1.25,eyes:1.04,chest:1.09,legs:.96,body:1.05,iris:9588777,nose:2366748,photo:.52,ear:"prick",fur:1.38,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.037,.089);r.lerp(new _(2367781),.95),r.lerp(new _(9206898),.62*o((a-.119)/.045,(e+.012-.51*(a-.119))/.029)),r.lerp(new _(15122321),.91*l*o((a-.064)/.037,(e-.039+.36*(a-.064))/.051)),r.lerp(new _(3350557),.85*l*o((a-.081)/.044,(e-.035-.29*(a-.081))/.014)),r.lerp(new _(1644573),.89*l*o(i/.019,(e-.076)/.078)),r.lerp(new _(6965302),.92*s(t,.127,.209)),r.lerp(new _(15785406),.92*s(a,.022,.069)*(1-s(e,-.082,-.012))*s(t,.076,.155)),r.lerp(new _(3548968),.83*o(i/.047,(e+.023)/.048)*s(t,.16,.265))}if(n==="chin"&&r.lerp(new _(15060920),.94),n==="ear"&&(r.lerp(new _(3154467),.81),r.lerp(new _(13736803),.88*o((a-.139)/.055,(e-.143)/.067)*s(t,-.062,-.028))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(62*e+53*t)*Math.cos(37*i-38*t+21*e);r.lerp(new _(2170659),.92),r.lerp(new _(9466460),(.15+.46*l)*o((e-.56)/.228,(t+.18)/.5)),r.lerp(new _(11766114),(.31+.48*l)*o((e-.769)/.082,(t-.391)/.16)),r.lerp(new _(15849137),.92*o(i/.046,(e-.468)/.053)*s(t,.351,.42)),n==="leg"&&r.lerp(new _(13933150),.96*(1-s(e,.231,.394)))}n==="tail"&&r.lerp(new _(9859670),.7*(1-s(e-.43*t,.83,.917)))}},gladiolus:{traits:"67, 3470\u20133473. \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0432\u0438\u0441\u043A\u0430\u043C, \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0431\u043E\u0440\u043E\u0434\u0430 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u043B\u0435\u0432\u044B\u043C\u0438 \u0431\u043E\u043A\u0430\u043C\u0438.",skull:1.08,muzzle:1.08,length:1.05,earW:.87,earH:.91,earSpread:.98,eyes:.97,chest:1.12,legs:1.01,body:1.12,iris:6305055,nose:1512982,photo:.74,ear:"fold",fur:1.22,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.026,.091);r.lerp(new _(11764301),.92),r.lerp(new _(6109472),.88*o(i/.019,(e-.114)/.078)),r.lerp(new _(5059878),.89*s(a,.097,.149)*s(e,.019,.082)),r.lerp(new _(14793089),.93*o((a-.097)/.064,(e+.028)/.054)),r.lerp(new _(14397300),.81*o((a-.067)/.051,(e-.066)/.029)*l);let c=o((a-.073)/.039,(e-.025-.24*(a-.073))/.024),h=o((a-.118)/.051,(e-.026+.1*(a-.118))/.008);r.lerp(new _(2496785),.98*Math.max(c,h)*s(t,.009,.078)),r.lerp(new _(7492405),.83*s(t,.142,.252)*o(i/.034,(e+.017)/.079)),r.lerp(new _(2958881),.94*s(t,.221,.313))}if(n==="chin"&&r.lerp(new _(9007187),.78*s(t,.114,.241)),n==="ear"&&(r.lerp(new _(4270103),.94),r.lerp(new _(9921329),.83*s(e,.062,.16))),n==="body"||n==="leg"){let l=.5+.5*Math.cos(56*e-29*i)*Math.sin(66*t+21*e);r.lerp(new _(12817760),.85),r.lerp(new _(3748394),(.97-.31*l)*s(e-.19*t+.046*l,.458,.672)),r.lerp(new _(14336667),.92*s(t,.239,.441)),n==="leg"&&r.lerp(new _(12949857),.94*(1-s(e,.25,.48)))}n==="tail"&&(r.lerp(new _(5522486),.91),r.lerp(new _(13937264),.9*s(e,.784,.97)))}},johnny:{traits:"3453, 3455, 3456 \u0438 3459. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043B\u0438\u043D \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0441\u043A\u0443\u043B\u044B.",skull:1.01,muzzle:.98,length:1.16,earW:1.06,earH:1.08,earSpread:.97,eyes:.93,chest:1.06,legs:1.04,body:1.03,iris:5846816,nose:1644828,photo:.8,ear:"prick",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.021,.096);r.lerp(new _(12618843),.91);let c=s(e+.48*Math.max(0,a-.063),.041,.097);r.lerp(new _(1843242),.99*c),r.lerp(new _(15384728),.94*o((a-.061)/.044,(e-.064+.39*(a-.061))/.036)*l),r.lerp(new _(1381916),.99*o(i/.015,(e-.078)/.065)*l),r.lerp(new _(15056017),.9*o((a-.122)/.047,(e+.012)/.053)),r.lerp(new _(1842210),.95*o((a-.084)/.057,(e-.029-.12*(a-.084))/.02)*l),r.lerp(new _(3552058),.97*s(t,.113,.19)),r.lerp(new _(15847852),.93*o((a-.06)/.037,(e-.065+.35*(a-.06))/.023)*l),r.lerp(new _(1776160),.97*s(t,.174,.259)*(1-s(e,-.086,-.043)))}if(n==="chin"&&r.lerp(new _(2564903),.87*s(t,.103,.19)),n==="ear"){r.lerp(new _(10050612),.85);let l=o((a-.127)/.049,(e-.181)/.098)*s(t,-.073,-.031);r.lerp(new _(3941158),.97*l),r.lerp(new _(2038556),.76*s(e,.197,.278))}if(n==="body"||n==="leg"){r.lerp(new _(13671785),.85);let l=s(e-.19*t+.019*Math.cos(31*t+15*e),.391,.543);r.lerp(new _(1909033),.98*l),r.lerp(new _(14860692),.88*o((e-.754+.49*a)/.078,(t-.414)/.158)),r.lerp(new _(15783601),.87*o(i/.09,(e-.479)/.091)*s(t,.328,.405)),n==="leg"&&r.lerp(new _(14859406),.87*(1-s(e,.133,.322)))}n==="tail"&&r.lerp(new _(14134907),.76*(1-s(e+.36*-t,.81,1.01)))}}},bx={bublik:{traits:"2528 \u0438 2530. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0442\u043E\u0438\u0442, \u043B\u0435\u0432\u043E\u0435 \u0441\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0422\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0443\u0448\u0430\u043C, \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:.97,muzzle:.93,length:1.04,earW:1.07,earH:1.04,earSpread:1.14,eyes:1.02,chest:.92,legs:1.05,body:1.03,iris:8999725,nose:1907488,photo:.45,ear:"fold",fur:1.12,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.067,.065);r.lerp(new _(4273973),.95),r.lerp(new _(14326625),l*(1-s(e,.052,.145))),r.lerp(new _(15580291),.77*o((a-.093)/.066,(e+.041)/.048)*l);let c=o((e-.026+.24*(a-.073))/.012,(a-.103)/.063),h=o(i/(.01+.23*Math.max(0,e)),(e-.09)/.063);r.lerp(new _(2432542),.89*Math.max(c,h)*l),r.lerp(new _(8543296),.7*o(i/.043,(t-.211)/.072)*s(e,-.045,.003));let u=o((e+.075-.34*(.25-t))/.02,(t-.195)/.061);r.lerp(new _(3156267),.92*Math.max(u,s(t,.222,.298)))}if(n==="chin"&&r.lerp(new _(3024164),s(t,.168,.261)),n==="ear"){r.lerp(new _(3155238),.84);let l=i<0?o((a-.151)/.041,(e-.177)/.057):o((a-.132)/.049,(e-.134)/.043);r.lerp(new _(12356445),.88*l)}if(n==="body"){let l=.485+.07*Math.sin(10*t)+.014*Math.cos(52*t+9*i),c=s(t,.254,.413),h=e-.87*a,u=o((h-.63)/.063,0)+.72*o((h-.496)/.026,0);r.lerp(new _(12882788),.93),r.lerp(new _(3419177),.96*Math.max(s(e,l-.054,l+.13)*(1-c),Math.min(1,u)*c)),r.lerp(new _(16182236),.96*c*o(i/.037,(e-.427)/.063))}n==="leg"&&(r.lerp(new _(14001005),.95),r.lerp(new _(4668210),.92*s(e+.25*t,.378,.679))),n==="tail"&&r.lerp(new _(14003324),.74*s(-t,.495,.656)*(1-s(e,.82,.993)))}},lilu:{traits:"1382, 1384 \u0438 1385. \u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438 \u043D\u0430\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430 \u0438 \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u041D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0447\u0451\u0440\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E.",skull:1.02,muzzle:1.06,length:.98,earW:1.2,earH:1.04,earSpread:1.19,eyes:1.08,chest:1.02,legs:1.02,body:1.02,iris:7882016,nose:1644315,photo:.73,ear:"prick",fur:1.23,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.016,.087);r.lerp(new _(14001522),.96),r.lerp(new _(16049873),.98*(1-s(e,-.067,.014))*s(a,.037,.106));let c=o((a-.055+.29*(e-.055))/.018,(e-.052)/.032),h=o((e-.03+.2*(a-.073))/.014,(a-.078)/.044);r.lerp(new _(3943206),.98*l*Math.max(c,h));let u=s(t-.39*e,.112,.209),f=o((a-.078)/.031,(e+.046)/.039)*l;r.lerp(new _(2104866),Math.max(u,.97*f))}if(n==="chin"&&r.lerp(new _(2170144),.97*s(t,.121,.189)),n==="ear"){r.lerp(new _(9200714),.88);let l=.148+.61*(e-.128);r.lerp(new _(14992575),.87*o((a-l)/.053,(e-.172)/.081)*s(t,-.089,-.035))}if(n==="body"){r.lerp(new _(13935214),.93);let l=s(e+.032*Math.sin(15*t),.391,.557)*(1-s(t,.023,.274));r.lerp(new _(2104865),.98*l);let c=Math.max(1-s(e,.35,.437),s(t,.278,.449)*(1-s(a,.071,.149)));r.lerp(new _(16775404),.98*c)}n==="leg"&&(r.lerp(new _(14528383),.97),r.lerp(new _(16775145),.94*Math.max(1-s(e,.093,.184),1-s(a,.049,.097)))),n==="tail"&&(r.lerp(new _(3484198),.94),r.lerp(new _(16379612),.99*Math.max(s(-t,.71,.83),1-s(e,.448,.62))))}},judy:{traits:"2361 \u0438 2367\u20132369. \u041C\u044F\u0433\u043A\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0435\u043A\u0438 \u0438 \u0443\u0433\u043E\u043B\u043A\u0438 \u043F\u0430\u0441\u0442\u0438. \u0411\u0435\u043B\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u043F\u0430\u043B\u044C\u0446\u0430\u0445 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0445 \u043B\u0430\u043F \u0438 \u043A\u043E\u043D\u0446\u0435 \u0445\u0432\u043E\u0441\u0442\u0430.",skull:.98,muzzle:.93,length:1.08,earW:.94,earH:.83,earSpread:.91,eyes:1.04,chest:1.04,legs:.97,body:1.045,iris:5516314,nose:1644058,photo:.47,ear:"fold",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.065,.055);r.lerp(new _(5849651),.94),r.lerp(new _(13142355),l*(1-s(e,.075,.155))),r.lerp(new _(15582348),.89*l*o((a-.112)/.047,(e+.049)/.066));let c=o((e-.029+.45*(a-.071))/.014,(a-.101)/.055);r.lerp(new _(3416867),.95*c*l),r.lerp(new _(9789497),.74*o(i/.034,(t-.18)/.074)*s(e,-.036,.01));let h=s(t-.73*e,.188,.236);r.lerp(new _(3745570),.96*Math.max(h,l*o((a-.082)/.028,(e+.043)/.035)))}if(n==="chin"&&r.lerp(new _(3548712),.95*s(t,.123,.204)),n==="ear"&&(r.lerp(new _(3746596),.83),r.lerp(new _(11696456),.82*o((a-.144)/.049,(e-.116)/.042))),n==="body"){let l=.496+.079*s(t,-.14,.229)+.019*Math.sin(54*t+19*i);r.lerp(new _(12157261),.89),r.lerp(new _(3615528),.98*s(e,l-.072,l+.083)*(1-s(t,.245,.455)));let c=o((i-.009)/.062,(e-.495)/.092),h=o((i+.005)/.026,(e-.624)/.156);r.lerp(new _(16774625),s(t,.312,.411)*Math.min(1,1.56*c+h))}n==="leg"&&(r.lerp(new _(12946263),.95),r.lerp(new _(4600874),.94*s(e,.47,.671)),t>0&&r.lerp(new _(16775144),1-s(e+.013*Math.sin(52*i),.05,.109))),n==="tail"&&(r.lerp(new _(4206891),.91),r.lerp(new _(16774371),s(e,.965,1.035)))}},umka:{traits:"2994\u20132998. \u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u044B\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0442\u0451\u043C\u043D\u0430\u044F \u043E\u0431\u0432\u043E\u0434\u043A\u0430 \u043A\u0430\u0440\u0438\u0445 \u0433\u043B\u0430\u0437, \u043A\u0440\u0435\u043C\u043E\u0432\u044B\u0435 \u0449\u0451\u043A\u0438, \u0433\u0443\u0441\u0442\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0448\u0435\u0435.",skull:1.1,muzzle:1.04,length:1.025,earW:.95,earH:.83,earSpread:1.24,eyes:.98,chest:1.06,legs:1.02,body:1.03,iris:7685153,nose:2104606,photo:.45,ear:"prick",fur:1.1,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.04,.086);r.lerp(new _(4276028),.96);let c=1-s(e+.13*(a-.089),-.033,.036);r.lerp(new _(16050386),.99*c);let h=o(i/.055,(e-.018)/.087),u=o((a-.052)/.047,(e-.051)/.057);r.lerp(new _(13080677),l*Math.min(1,h+u)),r.lerp(new _(16047032),.9*l*o((a-.044)/.025,(e-.072)/.035));let f=o(i/(.01+.22*Math.max(e-.035,0)),(e-.119)/.076),d=o((a-.073)/.037,(e-.027-.16*(a-.073))/.024);r.lerp(new _(2104862),.99*l*Math.max(f,d)),r.lerp(new _(6444104),.78*o(i/.039,(t-.245)/.062)*s(e,-.05,.014))}if(n==="chin"&&r.lerp(new _(16050648),.92),n==="ear"&&(r.lerp(new _(12888455),.92),r.lerp(new _(6509129),.84*o((a-.143-.86*(e-.115))/.039,(e-.139)/.049))),n==="body"){let l=s(t,.238,.48),c=.39+.058*Math.sin(11*t);r.lerp(new _(2105122),.98),r.lerp(new _(15655630),.98*Math.max(1-s(e,c-.044,c+.063),l));let h=o((e-.539-.91*a)/.062,0)+.63*o((e-.686-.8*a)/.058,0);r.lerp(new _(2499877),Math.min(.97,h)*l)}n==="leg"&&(r.lerp(new _(15325370),.98),r.lerp(new _(2828327),.97*s(e,t>0?.48:.35,t>0?.64:.63))),n==="tail"&&(r.lerp(new _(2170656),.96),r.lerp(new _(15126443),.85*s(-t,.468,.642)*(1-s(e,.656,.81))))}},michael:{traits:"\u0412\u0438\u0434\u0435\u043E 4334, 46, 58 \u0438 61 \u0441. \u0428\u0438\u0440\u043E\u043A\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043F\u0430\u0440\u043D\u044B\u0435 \u0440\u044B\u0436\u0438\u0435 \u0431\u0440\u043E\u0432\u0438, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0435\u0434\u0430\u044F \u043A\u0430\u0439\u043C\u0430 \u0433\u0443\u0431.",skull:.98,muzzle:.95,length:1.13,earW:1.09,earH:1.02,earSpread:1.21,eyes:1.07,chest:.97,legs:1.03,body:1.04,iris:4728091,nose:1578522,photo:.63,ear:"prick",fur:1.23,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.018,.084);r.lerp(new _(2236453),.96);let c=o((a-.047-.23*(e-.069))/.017,(e-.069)/.026),h=o((a-.114)/.05,(e+.054)/.044);r.lerp(new _(13999458),l*Math.min(1,1.25*c+1.18*h)),r.lerp(new _(1380885),.88*l*o((a-.073)/.035,(e-.028)/.024));let u=s(t,.178,.277)*(1-s(e,-.088,-.032));r.lerp(new _(13287863),.93*u);let f=o((i+.004)/(.011+.022*s(t,.201,.276)),(t-.264)/.036);r.lerp(new _(14729902),.93*f*s(e,-.035,.001))}if(n==="chin"&&r.lerp(new _(14143168),.95*s(t,.167,.236)),n==="ear"&&(r.lerp(new _(1644315),.97),r.lerp(new _(10385499),.94*o((a-.158-.71*(e-.132))/.044,(e-.163)/.075)*s(t,-.089,-.038))),n==="body"){r.lerp(new _(2170658),.98);let l=s(t,.313,.455)*(1-s(a,.06,.134));r.lerp(new _(14796450),.97*Math.max(l,1-s(e,.348,.43)))}if(n==="leg"){r.lerp(new _(2433316),.96);let l=t>0?.391:.346;r.lerp(new _(13080160),.98*(1-s(e+.015*Math.sin(42*i+53*t),l-.084,l+.062))),r.lerp(new _(15984598),1-s(e,.074,.148))}n==="tail"&&(r.lerp(new _(2367005),.93),r.lerp(new _(13804918),.91*s(-t,.51,.66)*(1-s(e,.82,1.02))))}}},Uf={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function Nf(i,e,t,n,r,s,o,a){let{joint:l,loft:c,ell:h,lidStrip:u}=i,{eye:f}=t,[d,g,x,m,p]=Uf[e.type],T=f.pivot.y,M=e.look?.eyes??1,v=new _(a?.iris??e.look.iris),E=a?.mask??((I,F,W)=>e.face(I/e.width,F,W)),A=l(f,r,T,o+.151),P=l(f,r,T,o+.155),C=l(f,r,T,o+.155);P.name="upperLid",C.name="lowerLid",A.name="pupil",Object.assign(t,{pupilBone:A,upper:P,lower:C,period:m,scan:p,s:n,scale:M,height:d});let y=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,x+7e-4,x+7e-4],[.1523,x,x],[.153,2e-4,2e-4]];c("z",y.map(([I,F,W])=>[o+I,r,T,F,W]),(I,F,W,H,V,U)=>{let G=Math.round(U*8);if(!G)return E(I,F-s,W-o);if(G<4)return new _(G===1?2169882:1512983);if(G===4)return v.clone().multiplyScalar(.25);if(G<7){let w=Math.atan2(V,H),N=1+.14*Math.sin(9*w)+.075*Math.cos(11*w+.7);return v.clone().multiplyScalar(N*(.82-.38*V)*(G===5?1:.74))}return new _(526089).lerp(new _(3160644),.33*Math.max(0,V))},(I,F,W,H,V,U)=>[f,A,Pt.smoothstep(U,.29,.51)],24,1,-1,(I,F,W,H)=>{let V=1-Pt.smoothstep(H,.25,.5);I[1]+=V*((I[0]-r)*n*g*.68-.004*W*Math.abs(F)),I[2]-=(I[0]-r)*n*.44+.012*(1-Pt.smoothstep(H,.125,.29))*Pt.smoothstep(F*n,.6,.98)});let b=o+(e.look?0:.0058);h(f,r-.0046,T+.0053,b+.1485+n*.002,.0028,.00175,.001,new _(13228515),8),h(f,r+.004,T-.005,b+.1475-n*.0018,.00145,75e-5,65e-5,new _(8814452),6);for(let I of[1,-1]){let F=I>0?P:C,W=I>0?.014:.01;u(12,5,I>0,(H,V)=>{let U=Math.max(0,1-H*H)**.81,G=r+H*(.023+.0024*V),w=T+(G-r)*n*g*.68+I*U*(W*d+[0,.0016,.0036,.008,.016][V]),N=o+[.156,.157,.156,.154,.117][V]-.008*H*H-(G-r)*n*.44,B=E(G,w-s,N-o).clone();e.look?.paint(G,w-s,N-o,"face",B,Pt.smoothstep,(ee,ae)=>Math.exp(-ee*ee-ae*ae));let z=V<2?new _(I<0&&V===0?7492938:1446932):B.multiplyScalar([0,0,.32,.72,1][V]);return{p:[G,w,N],color:z,bind:[f,F,U*[1,.99,.9,.51,0][V]]}})}}var Tx={justin:[.28,1.05,.04,1.59,.96,-1],belyash:[.05,0,0,1.19,.67,1],alfa:[.12,.24,-.02,1.45,.74,1],leya:[.31,.41,.01,1.68,.78,-1],klepa:[0,0,0,1.38,1.08,-1],alya:[0,0,0,1.16,1.15,1],skay:[.19,.4,-.01,1.43,.93,1],fiona:[0,0,0,1.69,1.04,-1],sanni:[.28,.97,-.34,1.58,1.1,1],ginger:[.15,.22,.02,1.37,.81,-1],mars:[.3,1.12,.15,1.71,.84,1],alma:[.23,.7,-.08,1.32,.89,-1],charlie:[.14,.36,-.03,1.42,.71,1],stanley:[.06,.12,-.06,1.35,.49,-1],simon:[.16,.45,-.04,1.34,1.05,1],freesia:[0,0,0,1.14,.68,-1],gelya:[0,0,0,1.2,.64,1],milly:[.19,.53,-.09,1.63,.74,-1],adel:[0,0,0,1.42,.73,1],dimon:[0,0,0,1.36,.84,-1],veterok:[.23,.81,-.14,1.62,1.14,-1],rudik:[.27,1.01,.13,1.73,1.19,1],roy:[.15,.47,.04,1.31,.7,-1],tolik:[.17,.41,.05,1.58,.65,1],vincent:[.07,0,0,1.28,1.02,1],shannon:[0,0,0,1.56,1.15,-1],ember:[0,0,0,1.19,1.08,1],gladiolus:[0,0,0,1.04,.56,1],johnny:[.27,1.08,.04,1.68,.98,-1],bublik:[0,0,0,1.5,1.06,-1],lilu:[.23,.21,0,1.52,1.12,1],judy:[.32,1.1,.38,1.87,.78,1],umka:[.055,.14,-.04,1.22,1.17,1],michael:[0,0,0,1.16,.97,-1]};function Ff(i,e,t){let n=i(e,0,.812,.441+t-.014);return n.name="tongueTip",(r,s,o,a,l,c)=>[e,n,Pt.smoothstep(c,.42,.8)]}function Of(i,e,t,n){let r=e.pivot;return i(e,r.x+t*(n?.024:.043),r.y+(n?.086:.029),r.z+(n?0:.044))}function wx(i,e,t,n,r,s){let o=e(t,0,.596,.116);o.name="ribs",r.name="jaw",s.name="tongue";for(let{node:E,foldBone:A}of n)E.name="ear",A.name="earTip";let[a,l,c,h,u,f]=i.motion,{smoothstep:d,lerp:g}=Pt,x=s.children[0],m,p=0,T=0,M=h*3.1+f;function v(E,A,P,C,y,b,I,F,W){let H=E.visit,V=E.pet||0,U=E.pickup||0,G=E.nap?.front||0,w=m===void 0?0:Math.min(.2,Math.max(0,A-m));m=A;let N=Math.max(E.moving?.65+.35*d(E.speed??1.5,1.3,3.8):0,V,.75*I,W);p+=(N-p)*(1-Math.exp(-w*(N>p?5:1.05))),T+=((E.moving?1:0)-T)*(1-Math.exp(-w*12));let B=d(Math.sin(P*.76+h)+.28*Math.sin(P*1.41),-.81,-.22),z=H?.partLips||0,ee=Math.max(p,d(a,.075,.22)*B,.68*z)*(1-G),ae=g((.17+.115*h)*(1-.24*G),h*(.86+.25*p),ee);M=(M+2*oi*w*ae*(1+.064*Math.sin(.93*P)))%(2*oi);let Se=(.5-.5*Math.cos(M+.17*Math.sin(M)))*(1-.43*ee);o.scale.set(1+.036*Se,1+.019*Se,1),o.position.y=o.pivot.y-t.pivot.y+.0045*Se;let J=Math.max(F,H?.close||0,G),$=Math.max(p,z),xe=g(1.07*a*B,Math.max(a,.104+.095*h),$)*(1+.096*Math.sin(M-.48))+.026*V;r.rotation.x=E.carry?.21:g(-.024+xe*(1-J),.24,U);let Ee=(E.carry?0:(1-d(U,0,.57))*(1-d(J,.06,.88)))*g(l,Math.max(.29+.346*h,l),$),j=d(r.rotation.x,.025,l>0&&l<.2?.042:.112),L=Math.sin(M-1.11),oe=T*Math.sin(4*oi*b-.76),k=j*d(Ee,0,.135),Q=(.824+.149*Ee+.013*L)*k;s.scale.set(k*(.85+.11*Ee),k*(.57+.32*Ee),Q),s.position.y=-.008+.003*Ee,s.rotation.x=-r.rotation.x*.175+.019*L,s.rotation.y=c*.78*Ee,x.rotation.set(Ee*(.145+.11*L+.099*oe*p),Ee*(.65*c+.047*Math.sin(P*2.7)),Ee*(.37*c-.055*y));let K=1-(E.nap?.eyes||0);for(let{node:me,s:le,foldBone:ge,pointed:Je}of n){let Ve=le===f,D=Je?.38:1,S=(H?.time??-1)-(Ve?0:.124),Z=(H?.weight||0)*d(S,0,.18)*(1-d(S,.31,.78)),ie=(P+(Ve?.07:0))%(4.1+h*1.2),de=d(ie,1.4,1.51)*(1-d(ie,1.51,1.83))*(Ve?1:.32),re=(Z+.63*de)*u*K,Ue=4*oi*b+(Ve?0:.73),Me=T*D*u*K,Ne=.12*I+.19*V+.14*W;me.rotation.set(.16*F-.1*C*K-.16*re+.082*Me*Math.sin(Ue),K*C*y*(le*y>0?.23:.09)-le*.11*re,le*((H?.ears||0)-Ne+.103*re+.084*Me*Math.cos(Ue))+(H?.listen||0)*(le>0?1:.27)),ge.rotation.set(.19*Me*Math.sin(Ue-1.06)+D*(.068*re-.11*V),-.12*le*re,le*(.13*Me*Math.cos(Ue-.95)-.1*F-.08*Ne-.091*re))}}return{pose:v,skin:(E,A,P)=>[t,o,d(P,-.24,.088)*(1-d(P,.23,.439))]}}function Sx(i,e){return function(n,r,s){let{loft:o,joint:a,ell:l}=n,c=.928,h=.441,u=.302,f=[],d=[],g=U=>new _(U),x=Pt.smoothstep,m=(U,G)=>Math.exp(-U*U-G*G),p=g(16183783),T=g(2633267),M=g(1117714),v=g(13678488),E=i===3,A=i>=2,P=(U,G,w,N)=>[h+U,0,c+G,w,N],C=[[-.198,-.016,.005,.006],[-.17,-.017,.104,.116],[-.112,-.01,.161,.156],[-.047,-.008,.169,.162],[.014,-.006,.175,.156],[.061,-.008,.165,.139],[.094,-.009,.15,.121],[.123,-.01,.124,.097],[.148,-.014,.098,.073],[.169,-.025,.078,.061],[.205,-.039,.068,.054],[.248,-.051,.064,.053],[.276,-.056,.059,.049],[.296,-.054,.05,.043],[.306,-.056,.034,.033],[.311,-.055,.002,.003]];function y(U,G,w){let N=Math.abs(U),B=m((N-.071)/.049,(G-.058)/.031),z=x(G+.48*N+.003*Math.sin(183*U+49*w),.062,.104),ee=(1-x(Math.abs(U-.004*Math.sin(33*G)),.003,.014))*x(G,.033,.1),ae=Math.max(1-x(w,-.092,.047),z*(1-B),ee),se=m((N-.07)/.037,(G-.028-.27*(N-.07))/.023)*x(w,.055,.094);return p.clone().lerp(v,.6*m(N/.077,(G-.042)/.086)).lerp(T,ae).lerp(M,Math.min(1,se*1.19)).multiplyScalar((.54+.46*x(G,-.15,-.045))*(1-.64*x(w,.264,.307)*x(G,-.1,-.046)))}let b=(U,G,w)=>[(499+177*U+44*G)/1024,1-(476-44*U+177*G)/1280,w];o("z",C.map(U=>P(...U)),(U,G,w)=>y(U,G-c,w-h),s,[0,32,52,64][i],Math.min(i+1,3),.014,U=>{let G=U[0],w=Math.abs(G),N=U[1]-c,B=U[2]-h,z=m((w-.07)/.035,(N-.028)/.027),ee=x(B,.042,.098),ae=x(B,.13,.298);U[2]+=ee*(.01*m((w-.07)/.045,(N-.063)/.021)-.009*z),U[1]-=.024*ae+.019*x(-N,.055,.15)*(1-x(B,.08,.17)),U[1]+=.011*x(w,.065,.114)*(1-x(N,-.071,.019))*ee,U[0]*=1-.21*x(-N,.018,.151)*(1-x(B,.086,.16))+.018*m((N+.018)/.031,(B-.084)/.052)+.075*m((N+.05)/.045,(B-.211)/.072);let se=G/.14-.117*ae,Se=(.028-N)/.14+.32*ae,J=ee*(1-x(w,.112,.166))*(1-x(Se,.38,.76))*(1-x(B,.211,.285))*x(Math.hypot((w-.07)/.03,(N-.028-.25*(w-.07))/.02),1.05,1.6);return b(se,Se,J)});let I=a(s,0,c-.069,h+.095),F=a(I,0,c-.077,h+.14),W=r.motion?Ff(a,F,u):F,H=g(2628384),V=(U,G,w,N=18,B)=>o("z",U.map(z=>P(...z)),G,w,N,2,0,B);V([[.083,-.06,.07,.042],[.132,-.068,.076,.04],[.18,-.099,.065,.028],[.246,-.129,.052,.022],[.278,-.142,.042,.017],[.289,-.14,.002,.003]],(U,G,w,N,B)=>H.clone().lerp(p,.57*x(-B,.55,1)),I),V([[.1,-.047,.074,.022],[.154,-.062,.078,.024],[.2,-.09,.07,.017],[.263,-.114,.056,.014],[.294,-.114,.039,.008],[.3,-.112,.002,.003]],H,s),V([[.105,-.061,.074,.021],[.157,-.072,.081,.036],[.201,-.085,.06,.034],[.251,-.115,.049,.03],[.278,-.119,.025,.022]],g(3151903),I),V([[.128,-.068,.021,.005],[.176,-.081,.043,.012],[.237,-.084,.041,.013],[.289,-.119,.037,.011],[.315,-.144,.032,.011],[.334,-.168,.03,.009],[.339,-.18,.023,.006],[.343,-.188,.013,.003],[.344,-.19,.001,.001]],(U,G,w,N,B,z)=>g(13662087).multiplyScalar((.12+.9*x(z,.45,.86))*(1-.29*Math.exp(-N*N*65)+.1*B)),W,22,(U,G,w,N)=>{r.motion||(U[0]-=.058*x(N,.32,.94));let B=x(N,.46,1);U[1]+=(.007*G*G*N-.007*G*N)*(1-x(N,.81,1))-.007*w*B,U[2]+=.009*w*B-.003*Math.exp(-G*G*45)*(1-B)}),o("z",[[u-.042,-.052,.02,.014],[u-.022,-.054,.036,.027],[u,-.056,.037,.031],[u+.014,-.058,.032,.028],[u+.02,-.06,.023,.02],[u+.022,-.061,.001,.001]].map(U=>P(...U)),(U,G,w,N,B)=>g(2499625).multiplyScalar(.55+.55*B+.42*Math.abs(N)),s,A?32:20,2,-1,(U,G,w)=>(U[0]*=1+.17*w,U[2]-=.002*Math.exp(-G*G*68)*Math.max(0,-w),[(510+1280*U[0]+310*(-.056-U[1]+c))/1024,1-(636-320*U[0]+1270*(-.056-U[1]+c))/1280,.78]));for(let U of[-1,1]){if(l(s,U*.0155,c-.064,h+u+.019,.008,.006,.003,M,10),A){l(s,U*.014,c-.07,h+u+.02,.004,9e-4,.001,g(7564656),8);let ae=g(13285785);o("y",[[c-.143,U*.051,h+.248,.001,.002],[c-.131,U*.054,h+.247,.004,.005],[c-.1,U*.054,h+.241,.006,.009]],ae,s,10,2);for(let se=0;se<4;se++)l(I,U*(.009+se*.009),c-.12,h+.275-se*.004,.004,.005,.004,ae,8)}if(E)for(let ae=0;ae<6;ae++){let se=c-.064-.004*ae,Se=h+.244+.004*ae;o("z",[[Se-.084,U*(.142-.005*ae),se+.025-.011*ae,12e-5,12e-5],[Se-.025,U*.099,se+.007-.004*ae,43e-5,43e-5],[Se,U*.061,se,63e-5,63e-5]],g(ae%2?5589059:15326930),s,5,3)}let G=U*.071,w=a(s,G,c+.028,h+.132);if(e)f.push({eye:w}),e(n,r,f.at(-1),U,G,c,h,{mask:y,iris:10077148});else{let ae=a(w,G,c+.028,h+.15);f.push({eye:w,pupilBone:ae});let se=g(10077148);o("z",[[.109,.035,.025],[.13,.03,.018],[.144,.025,.016],[.149,.021,.014],[.152,.019,.0135],[.153,.016,.013],[.154,.014,.0125],[.155,.011,.011],[.156,.0059,.0059],[.157,.0052,.0052],[.158,2e-4,2e-4]].map(([J,$,ue])=>[h+J,G,c+.028,$,ue]),(J,$,ue,xe,fe,Ee)=>{let j=Math.round(Ee*10);return j===0?y(J,$-c,ue-h):j===1?g(4863795):j<6?fe<0?g(2301473):M:j<9?se.clone().multiplyScalar((j===6?.58:j===7?1:.72)*(.84-.52*fe+.14*Math.cos(32*xe+11*fe))):g(1187110)},(J,$,ue,xe,fe,Ee)=>[w,ae,x(Ee,.42,.8)],A?36:20,1,-1,(J,$,ue,xe)=>{let fe=1-x(xe,.28,.7),Ee=U*(J[0]-G);J[1]+=.23*Ee*fe-.005*ue*Math.abs($)*fe,J[2]-=Ee*.39+.001*$*$}),l(ae,G-.003,c+.032,h+.158+U*.002,.0021,.0015,.001,g(16383231),8),E&&l(ae,G+.006,c+.025,h+.156-U*.003,.001,7e-4,7e-4,g(10137523),6)}let N=a(s,U*.103,c+.09,h-.041),B=r.motion?Of(a,N,U,!0):null;d.push({node:N,s:U,foldBone:B,pointed:!0});let z=B?(ae,se,Se,J,$,ue)=>[N,B,x(ue,.55,.84)]:N;o("y",[[.054,.097,-.045,.055,.035],[.107,.11,-.04,.065,.041],[.16,.119,-.039,.062,.032],[.218,.13,-.042,.042,.027],[.263,.141,-.043,.021,.015],[.272,.142,-.043,.008,.006],[.273,.143,-.045,.001,.002]].map(([ae,se,Se,J,$])=>[c+ae*.922,U*se*.948,h+Se,J*1.04,$]),(ae,se,Se,J,$,ue)=>{let xe=x(-$,.32,.92)*(1-x(ue,.54,.91));return g(10851457).lerp(p,(1-Math.abs(J))*.58).lerp(g(4532770),xe)},z,A?32:18,i+1,.017,(ae,se,Se,J)=>(ae[2]-=.023*Math.max(0,-Se)*(1-se*se)*Math.sin(J*Math.PI),ae[0]+=U*.004*J*(U===1?1:-1),b(ae[0]/.14,(.028+c-ae[1])/.14,x(-Se,.12,.65)*(1-x(J,.54,.78))*.88)))}if(A){let U=[s.parent,s,.37],G=g(4995117),w=g(9201210);o("y",[[.754,0,.332,.183,.212],[.759,0,.332,.185,.215],[.782,0,.337,.182,.208],[.786,0,.337,.179,.205]],(N,B,z,ee,ae,se)=>se<.22||se>.78?w:G,U,48,1,0,N=>{N[1]-=.033*x(N[2],.32,.52)}),l(U,.024,.732,.546,.012,.014,.005,w),l(U,.024,.708,.546,.018,.018,.004,w,18)}return{jaw:I,tongue:F,eyes:f,ears:d}}}function Ex(i,e){let t=new Nr({vertexColors:!0,side:un,map:Df(),specular:3420728,shininess:39});return t.customProgramCacheKey=()=>"sanni-"+i,t.onBeforeCompile=n=>{let r=`varying vec3 dogUV; varying vec3 coatData;
`;n.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+r+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`),i>1&&(n.uniforms.picture={value:e}),n.fragmentShader=r+(i>1?`uniform sampler2D picture;
`:"")+n.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
    #include <color_fragment>
    ${i>1?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.12,dogUV.z*.97);":""}
    if(coatData.x>0.5){
     float grain=texture2D(map,vMapUv*vec2(2.0,1.3)).g;
     if(coatData.z>0.0 && coatData.z>0.38+0.74*grain)discard;
     diffuseColor.rgb*=0.52+grain*.92;
     ${i===3?"diffuseColor.rgb*=.51+.95*texture2D(map,vMapUv*vec2(5.4,2.2)).g;":""}
    }`).replace("#include <specularmap_fragment>",`
    #include <specularmap_fragment>
    specularStrength*=coatData.x<0.0?1.6:coatData.x>0.5?0.035:0.14;`)},t}function Ax(i,e){let t=i.geometry,n=t.attributes,r=n.position,s=n.color,o=n.coatSurface,a=i.skeleton.bones,l=Pt.smoothstep,c=new _(1909030),h=new _(16381161),u=new _;for(let f=0;f<r.count;f++){let d=a[n.skinIndex.getX(f)],g=r.getX(f),x=r.getY(f),m=r.getZ(f);if(o.getX(f)<.5)continue;if(o.getZ(f)===1){let M=d===a[1]?.28:.58,v=E=>(r.array[3*f-3+E]+r.array[3*f+3+E])*.5;r.setXYZ(f,v(0)*(1-M)+M*g,v(1)*(1-M)+M*x,v(2)*(1-M)+M*m)}if(d.pivot?.z===-.415){let M=l(x,.906,1.06)*l(m,-.668,-.46);u.copy(c).lerp(h,M),s.setXYZ(f,u.r,u.g,u.b)}if(d!==a[1])continue;if(e>1&&x<.83&&x>.37&&m>.386){let M=l(m,.386,.485)*l(x,.37,.53)*(1-l(x,.67,.78));n.portrait.setXYZ(f,.431+g*1.07,1-(.787+(.609-x)*.77),M*.9)}let p=l(m,.286,.474)*(1-l(Math.abs(g),.086,.2)),T=1-l(Math.abs(x-.678-.54*Math.abs(g)),.008,.032);u.copy(h).lerp(c,l(x+.015*Math.sin(48*m+17*g),.43,.633)*(1-p*.99*(1-T*.89))),u.multiplyScalar((.6+.4*l(.84-x,.04,.16))*(.92+.08*Math.sin(40*g+17*m))),s.setXYZ(f,u.r,u.g,u.b)}if(e===1){t.setIndex(Array.from(t.index.array.subarray(0,t.userData.smoothCount)));return}e===3&&Bf(i)}function Bf(i,e=1,t=4300){let n=i.geometry,r=n.attributes,s=r.position,o=r.coatSurface,a=i.skeleton.bones,l=Object.fromEntries(Object.entries(r).map(([m,p])=>[m,Array.from(p.array)])),c=Array.from(n.index.array),h=eh(t),u=new O,f=new O,d=new O;function g(m,p,T,M,v=1){let E=l.position.length/3;u.fromBufferAttribute(r.normal,m),f.copy(M).normalize(),d.crossVectors(f,u).normalize();for(let A of[-1,0,1]){for(let[C,y]of Object.entries(r))for(let b=0;b<y.itemSize;b++)l[C].push(y.array[m*y.itemSize+b]);let P=l.position.length-3;for(let C=0;C<3;C++)l.position[P+C]+=A?A*T*d.getComponent(C):p*f.getComponent(C),l.color[P+C]*=v*(A?.84:1.19);l.coatSurface[P+1]=A,l.coatSurface[P+2]=A?0:1,l.uv[l.uv.length-1]-=A?0:.034}c.push(E,E+1,E+2)}let x=new O;for(let m=0;m<s.count;m++){if(o.getX(m)<.5||o.getZ(m)||o.getY(m))continue;let p=s.getX(m),T=s.getY(m),M=s.getZ(m),v=a[r.skinIndex.getX(m)],E=v===a[2]&&Math.abs(p)>.096&&M<.56,A=v===a[1]&&T>.52,P=v.parent===a[2]&&v.pivot.y>1,C=v.pivot?.z===-.415;if(!(!E&&!A&&!P&&!C)&&!(A&&M<.14||E&&M<.31))for(let y=0;y<(P||A?2:3);y++)x.set(p*(P?1.8:4.7)+h()*.42-.21,P?.85:E?(T-.95)*6-.24:-.94,h()*.58-.41),C&&x.set(p*7,1,h()-.6),g(m,e*(P?.008:E?.014:.034)*(.51+h()*.81),22e-5+h()*39e-5,x,.69+h()*.56)}for(let[m,p]of Object.entries(r))n.setAttribute(m,new Dt(new p.array.constructor(l[m]),p.itemSize));n.setIndex(c)}function Cx(i,e){let t=Pt.smoothstep,n=(r,s)=>Math.exp(-r*r-s*s);return(r,s,o,a,l)=>{let c=o.isBone?o:o[0],h=e[2],u=e[3],[f,d,g]=r,x=Math.abs(f),m=d-.928,p=g-.441,T=s.clone(),M=c.parent===h&&c!==u&&c.pivot.y>1||c.parent?.parent===h&&c.parent.pivot.y>1,v=c.parent===h&&c!==u&&!M?c:!M&&c.parent?.parent===h&&c.parent!==u?c.parent:null;if(v)return a===0&&(r[2]+=.0058),r[0]=v.pivot.x+(f-v.pivot.x)*i.eyes,r[1]=v.pivot.y+(d-v.pivot.y)*i.eyes,T;if(c===h||c===u||c.parent===u){let E=t(p,.137,.218),A=1+(i.skull-1)*(1-t(p,.045,.112));r[0]*=A+(i.muzzle*.93-A)*E,r[1]-=.013*t(p,.152,.298),c===u&&(r[0]*=.86),c===h&&a===0&&m<-.042&&(r[0]*=.9),c===h&&a<0&&(r[0]*=.89,r[1]=.887+(d-.9)*1.06),c===h&&a===0&&p>.268&&m>-.04&&(r[0]*=.89),c===h&&a>0&&(r[0]*=1-.102*t(-m,.022,.13)*(1-E)),c.parent===u&&(r[0]*=.81,r[0]-=.016*t(p,.2,.34),r[1]-=.014*t(p,.21,.33),T.multiplyScalar(.24+.67*t(p,.22,.33))),a>0&&(i.paint(f,m,p,c===u?"chin":"face",T,t,n),T.multiplyScalar((.57+.43*t(m,-.148,-.064))*(1-.46*n((x-.073)/.037,(m-.027)/.026)*t(p,.05,.101))),l&&(l[2]*=i.photo))}else if(M&&a>0)i.paint(f,m,p,"ear",T,t,n),i.ear==="prick"&&T.multiplyScalar(.86+.14*Math.sin(74*f+12*m));else if(c===e[1]||c.pivot?.z===-.415){let E=c!==e[1];!E&&a>0&&(r[0]*=1+(i.chest-1)*t(g,-.12,.14)),a>0&&(i.paint(f,d,g,E?"tail":"body",T,t,n),T.multiplyScalar(1-.48*n((d-.79)/.097,(g-.46)/.14)))}else!M&&(a>0||d>.03)&&i.paint(f,d,g,"leg",T,t,n);return T}}function Rx(i,e){return i<(e===3?2.12:e===2?1.94:2)?3:i<=(e===1?7.85:e?8.15:8)?2:1}var Ix={looks:{...xx,..._x,...vx,...yx,...Mx,...bx,sanni:{traits:"\u0413\u043E\u043B\u0443\u0431\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0431\u0435\u043B\u044B\u0435 \u0449\u0451\u043A\u0438, \u0443\u0437\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443.",photo:1}},prepare(i){if(!i.portrait||(i.motion=Tx[i.type],i.type==="sanni"))return;let e=this.looks[i.type];if(!e)throw Error("\u041D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F "+i.type);i.look=e,i.hair*=e.fur,i.ear=e.ear,i.nose=.15+(i.nose-.15)*e.length},material(i){let e=i.portrait&&Pf["dog"+i.portrait[2]];if(!e||i.look?.photo===0)return Qc({...i,portrait:null});let t=new kt(e);return t.colorSpace=Ht,t.needsUpdate=!0,Ex(3,t)},levels(i,e){let t=i.geometry,n=t.index.count;e.type==="sanni"?Ax(i,3):Bf(i,Math.min(1.48,e.hair/.036),e.portrait?.[2]||211);let r=t.index.count,s=t.userData.far,o=new t.index.array.constructor(r+s.length);o.set(t.index.array),o.set(s,r),t.setIndex(new Dt(o,1)),delete t.userData.far;let a=i.material,l=Qc({...e,portrait:null}),c=[null,[r,s.length],[0,n],[0,r]];return h=>{let u=Rx(h,i.userData.level);return u===i.userData.level?!1:(i.userData.level=u,t.setDrawRange(...c[u]),i.material=u===1?l:a,!0)}}},Px={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function kf(i,e=0){let t=Ix,n=Lf.find(N=>N[3]===i);if(!n)throw Error("\u041D\u0435\u0442 \u0441\u043E\u0431\u0430\u043A\u0438 \u0432 \u0441\u0445\u0435\u043C\u0435: "+i);let r={portrait:n,look:jc[n[1]]},s=mx(r,e);t&&t.prepare(s);let o=px(s.look,!!t),{root:a,joint:l,ell:c,loft:h}=o,{type:u,build:f,hair:d,dark:g,pale:x,tan:m,coat:p}=s,T=l(a,0,.59,-.302),M=l(T,0,.928,.441),{ears:v,eyes:E,jaw:A,tongue:P}=(t&&u==="sanni"?Sx(3,Nf):gx)(o,s,M),C=s.motion?wx(s,l,T,v,A,P):null;r.mouthAnchor=new It,r.mouthAnchor.position.set(0,-.123,s.nose*.965),M.add(r.mouthAnchor);let y=(N,B,z)=>Pt.smoothstep(N,B,z);h("z",(u==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([N,B,z,ee])=>[N,0,B,z*f,ee]),p,C?.skin??T,24,2,d);let I=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],F=u==="alma"||u==="justin"||u==="milly"?1.14:u==="skay"||u==="tolik"?1.09:1;if(h("y",I.map(([N,B,z,ee])=>[N,0,B,z*f*F,ee]),p,(N,B)=>[T,M,y(B,.726,.948)],24,2,d*1.35),["ice","charlie","tolik","pirate"].includes(u)||r.i<0||s.marks.includes("tanPoints")){let N=s.marks.includes("tanPoints")?624775:u==="ice"?12134444:u==="charlie"?3815731:u==="tolik"?4278131:3690832;h("y",[[.787,0,.337,.157*f,.185],[.793,0,.337,.161*f,.19],[.827,0,.35,.157*f,.181],[.832,0,.35,.15*f,.172]],(B,z,ee,ae,se)=>u==="tolik"&&Math.cos(14*Math.atan2(ae,se))>Math.abs(z-.809)*47?new _(11375211):new _(N),[T,M,.35],24,1),u==="ice"&&h("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new _(N),[T,M,.35],10,1),(u==="tolik"||u==="pirate")&&c(T,0,.771,.533,.026,.032,.006,new _(13151859))}let W=l(T,0,.705,-.415),H=s.marks.includes("curl")||["leya","sanni","kira"].includes(u)||u==="ginger"||u==="ice"||u==="snow",V={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[u]??(H?1.49:1),U=Px[u]??(u==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:u==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:u==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:u==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:H?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);h("z",U.map(([N,B,z])=>[-N,0,B,z*V,z*V]),(N,B,z,ee,ae,se)=>se>.8&&u==="pepper"?x:g,W,14,2,d*1.45);let G=[];for(let N of[-1,1])for(let B of[!0,!1]){let z=N*(B?.102:.111)*f,ee=B?.263:-.317,ae=l(a,z,.318,ee),se=l(a,z,.052,ee),Se=B?l(a,z,.052,ee):se,J=B?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],$=(fe,Ee,j)=>{if(s.marks.includes("tanPoints"))return x.clone().lerp(p(fe,Ee,j),y(Ee,B?.163:.135,B?.294:.268));let L=u==="mars"?B?.076:.04:u==="justin"?.39:.255;return(s.black&&u!=="mars"?m:x).clone().lerp(p(fe,Ee,j),y(Ee,L-.035,L+.075))};h("y",J.map(([fe,Ee,j,L])=>[fe,z,ee+Ee,j,L]),$,(fe,Ee)=>Ee<.3?[Se,ae,y(Ee,.064,.305)]:[ae,T,y(Ee,.3,.565)],14,2,d*.47);let ue=$(z,.04,ee);c(se,z,.048,ee+.015,.053,.044,.071,ue);let xe=u==="skay"||s.marks.includes("toes")?new _(15656923):ue;for(let fe=-1;fe<=1;fe++)c(se,z+fe*.029,.032,ee+.064-.01*Math.abs(fe),.024,.029,.045,xe,8),c(se,z+fe*.029,.021,ee+.102-.01*Math.abs(fe),.009,.008,.015,new _(4472632),6);G.push({front:B,s:N,knee:ae,paw:se,wrist:Se,x:z,z:ee})}let w=o.finish(t?t.material(s):Qc(s),e*81+323);return t.levels(w,s)(1),w.userData.resident=i,{mesh:w,body:T,head:M,tail:W,ears:v,eyes:E,jaw:A,tongue:P,legs:G,P:s}}var We=Math.PI,tn=We*2,{sin:he,cos:Le}=Math,qe=16773580,ut=16758068,zt=16599348,Dn=2306369;function qr(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var Vf=new Map,th=new Map;function oo(i,e,t){return i.has(e)||i.set(e,t()),i.get(e)}function ao(i,e=.67){return i.isMaterial?i:oo(Vf,i+"-"+e,()=>new ni({color:i,roughness:e}))}function je(i){return oo(Vf,"lit"+i,()=>new kn({color:i}))}function Yr(i,e,t=0,n=0,r=0){return e.position.set(t,n,r),i.add(e),e}function we(i,...e){return Yr(i,new Cn,...e)}function ai(i,e,t,...n){let r=Yr(i,new Gt(e,ao(t)),...n);return r.castShadow=r.receiveShadow=!r.material.isMeshBasicMaterial,r}function pe(i,e,t,n,r,s,o,a,l=.04){let c=oo(th,"b"+[s,o,a,l],()=>l?new _l(s,o,a,2,l):new zn(s,o,a));return ai(i,c,e,t,n,r)}var Lx=new yi(1,20,13),Dx=new yi(1,10,7);function Ge(i,e,t,n,r,s,o=s,a=s){let l=ai(i,Math.max(s,o,a)<.15?Dx:Lx,e,t,n,r);return l.scale.set(s,o,a),l}function Oe(i,e,t,n,r,s,o,a,l=32){let c=oo(th,"c"+[s,o,a,l],()=>new Ds(s,o,a,l));return ai(i,c,e,t,n,r)}function yt(i,e,t,n,r,s,o,a=!0){let l=oo(th,"r"+[s,o],()=>new qs(s,o,10,42)),c=ai(i,l,e,t,n,r);return a&&(c.rotation.x=We/2),c}function nn(i,e,t,...n){let r=new Lr(n.map(([s,o,a])=>new O(s,o,a)));return ai(i,new Ys(r,n.length*5,t,8),e)}function dn(i,e,t,n,r,s,o=.065,a=.024){let l=new Dr(t.map(([c,h])=>new be(c,h)));return ai(i,new Gs(l,{depth:o,bevelSegments:3,bevelSize:a,bevelThickness:a}),e,n,r,s)}function pn(i,e,t,n,r,s){let o=we(i,t,n,r);o.scale.setScalar(s),Ge(o,e,0,-.17,0,.39,.29,.085);for(let a of[-1,1])Ge(o,e,a*.16,.28,0,.129,.19,.075).rotation.z=-a*.18,Ge(o,e,a*.44,.1,0,.115,.165,.075).rotation.z=-a*.45;return o}function Qi(i,e,t,n,r,s){let o=we(i,t,n,r);o.scale.setScalar(s),pe(o,e,0,0,0,.8,.2,.11,.053);for(let a of[-1,1])for(let l of[-1,1])Ge(o,e,.37*a,.087*l,0,.14,.14,.072);return o}function Ux(i,e,t,n,r=1,s=qe,o=zt){let a=we(i,e,t,n);return a.scale.setScalar(r),pe(a,s,0,.49,0,.71,.95,.46,.17),pe(a,o,0,.895,0,.71,.119,.32),pe(a,s,0,.97,0,.73,.079,.09),pe(a,o,0,.147,0,.717,.13,.435,.056),Ge(a,o,0,.537,.215,.223,.223,.042),pn(a,qe,0,.54,.25,.3),a}function bn(i,e,t,n,r,s,o){let a=kf(o),l=a.mesh.material,c=l.onBeforeCompile,h=l.customProgramCacheKey();l.customProgramCacheKey=()=>h+"-apricot",l.onBeforeCompile=function(f,d){c.call(this,f,d),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
      outgoingLight += vec3(0.39,0.158,0.048)*pow(edge,3.0)*smoothstep(-0.45,0.6,normal.y+0.38);
      #include <opaque_fragment>`)},a.mesh.name="puppy",Yr(i,a.mesh,e,t,n),a.mesh.scale.setScalar(r),a.mesh.rotation.y=s,a.mesh.castShadow=!0,a.mesh.frustumCulled=!1;let u=we(a.body,0,.181,.35);return yt(u,zt,0,0,0,.174,.038).scale.y=1.09,Ge(u,zt,.17,-.017,.084,.051),Ge(u,zt,.228,-.025,.075,.09,.033,.026).rotation.z=.34,Ge(u,zt,.203,-.072,.09,.085,.033,.024).rotation.z=-.88,Oe(u,ut,0,-.043,.216,.041,.041,.014).rotation.x=We/2,{...a,play(f,d=0,g=0){let x=Wt(f%9.7,4.2,4.51,4.97,5.55),m=Wt(f%12.7,7.5,8,8.52,9);a.body.position.y=.59+.009*he(f*3)+.014*d*he(f*11),a.head.rotation.set(-.083+.055*Le(f*2.7)-d*.1,g+.18*he(f*1.35),.087*Le(f*1.8)+d*.2),a.head.rotation.z+=.17*x,a.head.rotation.x+=m*(.28+.048*Le(19*f)),a.tail.rotation.set(.16*Le(f*5),(.57+.5*d)*he(f*7.6),0),a.jaw.rotation.x=.114+.045*he(f*6)+.121*d,a.tongue.rotation.x=-a.jaw.rotation.x*.33;for(let{s:p,node:T}of a.ears)T.rotation.z=p*(.084+.072*Le(f*6)+d*.18+(p>0?.27:.08)*x),T.rotation.x=x*.18;for(let{eye:p}of a.eyes)p.scale.y=1-.93*Math.pow(Math.max(0,Le(f*1.45+.7)),170)}}}function Ei(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isSkinnedMesh||n.isInstancedMesh)return;let r=n.geometry.uuid+n.material.uuid;t.has(r)||t.set(r,[]),t.get(r).push(n)});for(let n of t.values()){if(n.length<3)continue;let r=n[0],s=new Hi(r.geometry,r.material,n.length);s.castShadow=r.castShadow,s.receiveShadow=r.receiveShadow,n.forEach((o,a)=>{s.setMatrixAt(a,new it().multiplyMatrices(e,o.matrixWorld)),o.removeFromParent()}),i.add(s)}}function li(i,e,t,n,r,s=16775657){let o=we(i,e,t,n);return o.scale.setScalar(r),Ge(o,s,0,0,0,.92,.19,.46),Ge(o,s,-.19,.15,0,.39,.36,.35),Ge(o,s,.26,.1,.047,.31,.26,.27),Ge(o,s,-.53,.042,0,.23,.22,.21),o}function Zr(i,e,t,n,r,s=[2652516,3577205,6532989]){let o=we(i,e,t,n);o.scale.setScalar(r),Oe(o,8737589,0,.41,0,.105,.148,.82,10),s.forEach((a,l)=>{let c=.83+.5*l,h=.77-.137*l,u=Oe(o,a,0,c+.11,0,.054,h,1.24,10);u.rotation.y=l,Ge(o,a,0,c-.48,0,h,.138,h)})}function Gn(i,e,t,n,r,s){let o=we(i,e,t,n);o.scale.setScalar(s),Oe(o,4359766,0,.175,0,.02,.02,.35,6),Ge(o,6789694,.057,.12,0,.1,.039,.037).rotation.z=.65;for(let a=0;a<5;a++){let l=a*tn/5;Ge(o,r,.091*he(l),.34+.091*Le(l),0,.058,.081,.05).rotation.z=-l}return Ge(o,ut,0,.34,.059,.069),o}var Nx=new ni({color:10003634,transparent:!0,opacity:.58,depthWrite:!1}),zf=new ni({color:5400186,transparent:!0,opacity:.74,depthWrite:!1});function Ml(i,e,t,n,r,s,o,a,l=0){let c=we(i,e,t,n);c.rotation.y=l;let h=we(c);h.scale.set(r,s,r),pe(h,Nx,0,.49,0,.697,.95,.448,.17),pe(h,zf,0,.916,0,.71,.116,.32),Ge(h,zf,0,.537,.215,.198,.198,.035);let u=Ux(c,0,0,0,r,o,a);Ei(u);function f(d,g){h.visible=d<1,u.visible=d>0,u.scale.y=s*d,u.position.y=g*d,c.userData.stock=d}return f.slot=c,f}function Hf(i,e){let{paw:t,wrist:n,knee:r}=i.legs.find(l=>l.front&&l.s===e),s=t.position.y,o=t.position.z,a=r.position.y;return l=>{t.position.y=s+.138*l,t.position.z=o+.085*l,n.position.copy(t.position),r.position.y=a+.045*l}}function er(i,e,t){for(let{front:n,s:r,knee:s,paw:o,wrist:a,z:l}of i.legs){let c=e+(n?0:We)+(r>0?We:0),h=Math.max(0,he(c))*t,u=Le(c)*t;o.position.y=.052+.116*h,o.position.z=l-.137*u,a.position.copy(o.position),s.position.z=l-.078*u+(n?-.043:.05)*h,s.position.y=.318+.054*h}i.body.position.y+=.025*t*he(e*2),i.head.rotation.x+=.052*t*Le(e*2)}function tr(i,e,t=0){i.head.rotation.y+=(t-i.head.rotation.y)*e,i.head.rotation.x+=(-.22-i.head.rotation.x)*e,i.head.rotation.z+=(.14-i.head.rotation.z)*e}var Jr;function mt(i,e,t,n,r,s=16755779,o=.65){if(!Jr){let c=new Uint8Array(16384);for(let h=0;h<4096;h++){let u=Math.hypot((h%64+.5)/64-.5,(Math.floor(h/64)+.5)/64-.5)*2;c.set([255,255,255,Math.round(255*Math.max(0,1-u)**2.5)],4*h)}Jr=new Vi(c,64,64),Jr.magFilter=Jr.minFilter=ln,Jr.needsUpdate=!0}let a=Yr(i,new Es(new Rr({map:Jr,color:s,opacity:o,transparent:!0,depthWrite:!1,blending:Ks})),e,t,n);return a.scale.set(r,r,1),a}var Fx=new ni({vertexColors:!0,roughness:.72}),Ox=new kn({vertexColors:!0});function st(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=[[],[]];i.traverse(n=>{n.isMesh&&t[n.material.isMeshBasicMaterial?1:0].push(n)});for(let[n,r]of t.entries()){if(!r.length)continue;let s=r.reduce((m,p)=>m+p.geometry.attributes.position.count,0),o=new Float32Array(3*s),a=new Float32Array(3*s),l=new Float32Array(3*s),c=[],h=new it,u=new et,f=new O,d=0;for(let m of r){let{geometry:p,material:T}=m;h.multiplyMatrices(e,m.matrixWorld),u.getNormalMatrix(h);let{position:M,normal:v}=p.attributes;for(let E=0;E<M.count;E++){let A=(d+E)*3;f.fromBufferAttribute(M,E).applyMatrix4(h).toArray(o,A),f.fromBufferAttribute(v,E).applyNormalMatrix(u).toArray(a,A),T.color.toArray(l,A)}if(p.index)for(let E of p.index.array)c.push(d+E);else for(let E=0;E<M.count;E++)c.push(d+E);d+=M.count,m.removeFromParent()}let g=new Nt;g.setIndex(c);for(let[m,p]of[["position",o],["normal",a],["color",l]])g.setAttribute(m,new Dt(p,3));let x=ai(i,g,n?Ox:Fx);x.castShadow=!1}}var Bx=new yi(1,10,7);function ot(i,e,t,n,r,s,o=s,a=s){let l=ai(i,Bx,e,t,n,r);return l.scale.set(s,o,a),l}function bl(i,e,t,n,r,s,o){let a=we(i,e,t,n);a.scale.setScalar(r),pe(a,s,0,.39,0,1,.78,.85,0),Oe(a,o,0,1.02,0,.1,.91,.62,4).rotation.y=Math.PI/4,pe(a,9455952,.24,1.16,-.17,.16,.47,.16,0);for(let l of[-.26,.26])pe(a,6960709,l,.39,.422,.284,.39,.05,0),pe(a,je(16770723),l,.39,.46,.206,.306,.05,0),pe(a,o,l,.39,.492,.032,.32,.01,0);return a}var kx=new Ws(1);function $r(i,e,t,n,r,s,o){let a=qr(t),l=new It,c=Yr(i,new Hi(kx,je(16777215),e));c.frustumCulled=!1;let h=Array.from({length:e},(u,f)=>(c.setColorAt(f,new _([qe,ut,16767889][f%3])),[a()*tn,a()*r,a()*n,a()*.038+.015]));return(u,f)=>{for(let d=0;d<e;d++){let[g,x,m,p]=h[d],T=u*.63+g,M=p*(.76+.48*he(T*3+d))*(1+f*.77);l.position.set(he(g)*m+.13*Le(T),s+x+.149*he(T),o+Le(g)*m*.58),l.scale.set(M,M*1.65,M),l.updateMatrix(),c.setMatrixAt(d,l.matrix)}c.instanceMatrix.needsUpdate=!0}}function Gf(i,e){let t=String(i).trim();if(!/^[0-9]+$/.test(t))return null;let n=Number(t);return Number.isSafeInteger(n)&&n>0&&n<=5e4-e?n:null}function Wf(i){return i===5e4?100:Math.floor(100*i/5e4)}var zx=new Intl.NumberFormat("ru-RU"),nr=i=>zx.format(i)+"\xA0\u20BD",Wn=6,Kr=(i,e)=>Math.max(0,Math.min(1,i*Wn-e));function Xf(i,e){let t=Math.floor(i*Wn/5e4);return(e?"\u041F\u043E\u0440\u0446\u0438\u0438":"\u041C\u0435\u0448\u043A\u0438")+" \xB7 "+t+" \u0438\u0437 "+Wn}function qf(i,e){let t=Math.floor(e*Wn/5e4);return i+(t===Math.floor(31500*Wn/5e4)?"":"-"+t)+".png"}function Vx(i){let e=we(i,-.51,0,-.285);e.rotation.y=.46;let t=we(e),n=we(t),r=[],s=[],o=ao(15415333,.31),a=2381141,l=16773335;pe(n,Dn,0,.39,0,4.35,.21,1.43,.09),pe(n,o,0,.755,0,4.37,.615,1.656,.17),pe(n,o,-1.57,1.103,0,1.38,.57,1.65,.21),pe(n,o,-.698,1.14,0,1.57,.48,1.66,.08),pe(n,l,-.682,2.218,0,1.846,.204,1.838,.1),pe(n,o,-.682,2.12,0,1.732,.16,1.759,.074),pe(n,a,-.081,1.73,0,.095,.8,1.581,.047),pe(n,5674651,-1.428,1.741,0,.074,.762,1.48).rotation.z=-.135;for(let d of[-1,1]){let g=.794*d;pe(n,o,-1.444,1.737,g,.12,.868,.121,.05).rotation.z=-.135,pe(n,o,.024,1.737,g,.141,.87,.108,.053),pe(n,o,-.699,.982,g*1.065,1.286,.805,.068,.033),pe(n,l,-.273,1.205,g*1.116,.235,.047,.048),pe(n,qe,-.697,1.372,g*1.057,1.356,.074,.086),pe(n,l,1.14,.99,g*1.039,2.108,.116,.068,.024),nn(n,Dn,.028,[-1.271,1.412,g],[-1.337,1.542,g*1.28],[-1.34,1.624,g*1.31]),pe(n,o,-1.305,1.65,g*1.34,.117,.249,.181,.05),pe(n,l,-1.819,.436,g*1.206,.809,.108,.14);for(let m of[1.15,1.398])pe(n,13993029,1.204,m,g,2.033,.191,.076,.02),pe(n,16629879,1.204,m+.072,g*1.047,2.015,.026,.014,.005);for(let m of[.293,1.22,2.129]){pe(n,8932141,m,1.266,g*1.076,.103,.526,.063,.023);for(let p of[1.152,1.396])Ge(n,qe,m,p,g*1.118,.023)}for(let m of[-1.57,1.427]){let p=we(e,m,.52,d*.816),T=Oe(p,Dn,0,0,0,.464,.464,.331,40);T.rotation.x=We/2,yt(p,Dn,0,0,d*.14,.364,.103,!1),yt(p,l,0,0,d*.217,.288,.046,!1),Ge(p,o,0,0,d*.18,.274,.274,.099),Ge(p,qe,0,0,d*.251,.119,.119,.072);let M=we(p,0,0,d*.276);for(let v=0;v<5;v++)ot(M,l,.186*Le(v*We*.4),.186*he(v*We*.4),0,.033);Ei(M),Ei(p),r.push(p)}let x=we(n,-2.208,1.045,d*.515);yt(x,l,0,0,0,.17,.047,!1).rotation.y=We/2,Ge(x,je(16775899),-.048,0,0,.081,.166,.166),s.push(mt(x,-.12,0,.1,1.53,16757557,.88)),pe(n,je(16737081),2.194,.8,d*.72,.088,.25,.14)}pe(n,l,-2.261,.609,0,.182,.183,1.84,.085),pe(n,Dn,-2.253,.972,0,.072,.386,.524);for(let d=0;d<4;d++)pe(n,qe,-2.297,.857+d*.076,0,.04,.031,.45);pn(n,qe,-.657,1.021,.893,.504),pe(n,o,2.139,1.196,0,.108,.463,1.563),Ei(n);let c=bn(t,-.693,.424,.026,1.421,-.176,Xt.food.road[0]),h=[];for(let d=0;d<2;d++)for(let g=0;g<3;g++)h.push(Ml(t,.55+.646*g,1.024,-.371+d*.666,.87,d?1.08:1.66,g===1?ut:qe,g===1?1472379:zt));let u=we(t,-1.257,2.284,-.15);Oe(u,Dn,0,.44,0,.025,.025,.88),dn(u,zt,[[0,0],[.82,-.06],[.69,-.225],[.82,-.413],[0,-.394]],0,.87,0,.037,.014),pn(u,qe,.321,.67,.057,.294);let f=h.map(d=>d.slot.position.clone());return(d,g,x,m,p,T)=>{let M=Ze(p,.05,2.1),v=1-M;e.position.x=-.51-.622*M,e.position.z=-.285+.244*M,e.rotation.y=.46-.31*M;let E=Math.max(0,Le(d*1.23))**8;c.play(d+1,g+.42*E,-.13+.47*x+.37*E),c.head.rotation.z+=E*.19,tr(c,T,-e.rotation.y+.176);for(let{node:A,s:P,foldBone:C}of c.ears)A.rotation.x+=v*(.33+.14*Le(m*8+P)),C.rotation.z=P*v*(.11+.2*Le(m*9+P));r.forEach(A=>A.rotation.z=m/.464),s.forEach(A=>A.material.opacity=.83+.12*Le(d*4)+.44*g),u.visible=p>1.3,u.scale.y=Ze(p,1.3,1.95),u.rotation.y=.266*he(6*d),t.position.y=.044+v*(.029*he(m*6)+g*.082*Math.abs(he(d*12))),t.rotation.z=v*(.013*Le(m*5)+.02*g*he(d*12)),h.forEach((A,P)=>{let C=f[P],y=A.slot,b=Ze(p,2.32+(5-P)*.54,3.54+(5-P)*.54),I=.02+P%3*.645-e.position.x,F=1.5+(P<3?0:.686)-e.position.z,W=e.rotation.y;y.position.set(Ct(C.x,I*Le(W)-F*he(W),b),Ct(C.y,-.014,b)+1.08*he(We*b),Ct(C.z,F*Le(W)+I*he(W),b)),y.rotation.set(.16*he(b*We),-.07*b,.22*he(b*2*We)),A(Kr(x,P),g*(.17+.105*Le(d*13+P))*(1-b))})}}function Hx(i){let e=we(i),t=we(i,-.84,3.54,-2.61);Ge(t,je(16765817),0,0,0,.76,.76,.095),mt(t,0,0,.14,4.83,16746309,.9);for(let c=0;c<13;c++){let h=We*c/12;pe(t,je(16764531),.913*Le(h),.913*he(h),0,.034,c%2?.089:.168,.04,0).rotation.z=h-We/2}st(t);for(let[c,h,u,f,d]of[[-2.45,-1.85,3.21,1.36,7755655],[-1.63,-2.42,2.83,1.42,5524867],[.33,-2.74,3.06,1.36,9201035],[1.33,-2.38,3.88,1.64,5850488],[2.46,-1.82,2.74,1.24,9725585]]){let g=we(e,c,0,h);g.rotation.y=.32*c,Oe(g,d,0,u*.5,0,.065,f,u,7),Oe(g,16767690,0,u*.9,0,.064,f*.217+.052,u*.212,7)}for(let[c,h,u,f,d]of[[-2,-1.85,1.55,1.55,3441014],[-.61,-2.35,1.77,1.98,3636348],[1.41,-2.11,1.95,1.83,3302520],[2.44,-1.72,.91,1.86,2593147]])Oe(e,d,c,f*.38,h,u*.77,u,f*.76,12),Ge(e,d,c,f*.75,h,u*.78,f*.29,.83);let n=[];for(let[c,[h,u,f,d]]of[[-2.32,1.45,-1.68,.74],[-1.61,1.68,-1.95,.58],[-.41,1.83,-2.09,.73],[.23,1.72,-2.04,.56],[1.87,1.63,-1.98,.93],[2.53,1.69,-1.59,.61]].entries()){let g=bl(e,h,u,f,d,c%2?16760426:16770483,c%2?9253975:13908790);g.rotation.y=c%2?.24:-.32;let x=je(16770723).clone();for(let p of g.children)p.material?.isMeshBasicMaterial&&(p.material=x);let m=we(i,h,u,f);m.scale.copy(g.scale),m.rotation.copy(g.rotation),m.add(...g.children.filter(p=>p.material===x)),n.push([x,mt(g,0,.39,.61,1.73,16753202,.79)])}let r=[1198940,1861994,3249790],s=we(i);for(let[c,h,u]of[[-3.13,-1.06,1.1],[-2.55,-.72,.71],[-1.78,-1.45,.84],[.72,-2.24,1.21],[1.32,-1.87,.93],[2.84,-1.32,1.26],[3.32,-.24,.72]])Zr(c>3?s:e,c,0,h,u,r);st(e),st(s);let o=[li(i,-2.62,3.52,-1.22,.72,16762802),li(i,2.3,3.33,-1.72,.6,16767166)];o.forEach(st);let a=we(i,-.71,3.69,-1.12);for(let[c,h,u]of[[0,0,1],[.54,.259,.75],[-.541,.357,.65]])nn(a,4929630,.034,[c-.267*u,h+.054,0],[c-.137*u,h+.115,0],[c,h,0],[c+.138*u,h+.134,0],[c+.252*u,h+.123,0]);st(a);let l=$r(i,54,23,3.87,3.97,.24,-1.31);return(c,h,u,f)=>{let d=Math.max(Ze(f,.1,2.5),.44*u+.52*(.5-.5*Le(.32*c)));s.scale.y=1-.93*Ze(f,.01,1.05),t.position.y=3.64-.73*d,t.position.x=-.94+.38*d,n.forEach(([g,x],m)=>{let p=Ze(d,.08+m*.108,.24+m*.108);g.color.setRGB(.037+.96*p,.04+.72*p,.135+.23*p),x.material.opacity=.86*p}),o[0].position.x=-2.62+.31*he(c*.4),o[1].position.x=2.3+.39*he(c*.31),a.position.y=3.69+.128*Le(c*1.634),a.position.x=-.71+.99*he(c*.473),a.rotation.z=.14*Le(c*1.9),l(c,h)}}function Gx(i){let e=we(i,-.09,0,-.061);e.rotation.y=.46;let t=we(e);pe(t,5521496,0,.012,0,6.53,.042,2.45,.02);for(let o of[-1,1]){pe(t,16764808,0,.045,o*1.184,6.52,.012,.048,0);for(let a=0;a<7;a++){let l=-2.84+a*.948;o>0||(pe(t,8733002,l,.33,o*1.55,.106,.64,.106,0),ot(t,je(qe),l,.665,o*1.55,.084),mt(t,l,.665,o*1.55,.72))}}pe(t,13732960,0,.326,-1.55,5.75,.147,.08,0),st(t);let n=Array.from({length:5},()=>{let o=we(e,0,0,1.382);return Oe(o,8733002,0,.172,0,.047,.068,.333,8),Oe(o,qe,0,.293,0,.052,.054,.067,8),ot(o,je(ut),0,.38,0,.086),mt(o,0,.4,.074,.627),st(o),o}),r=Array.from({length:10},()=>pe(e,qe,0,.048,1.032,.388,.01,.063,0)),s=Array.from({length:9},()=>ot(e,16766614,0,0,0,.11));return(o,a,l)=>{n.forEach((c,h)=>{let u=(o+h*1.28)%6.4-3.2;c.position.x=u,c.scale.setScalar(l*Ze(3.2-Math.abs(u),0,.536))}),r.forEach((c,h)=>{let u=(o+h*.65)%6.5-3.25;c.position.x=u,c.scale.x=Math.min(1,(3.25-Math.abs(u))*5)}),s.forEach((c,h)=>{let u=(o*.54+h/9)%1;c.position.set(1.48+u*1.58,.12+u*u*(.48+.38*a),.71+he(h)*.27),c.scale.setScalar((.13+a*.077)*he(u*We)*l)})}}function Yf(i){let e=we(i);Oe(e,7812168,0,-.278,0,3.755,3.562,.449,80),Oe(e,12542529,0,-.511,0,3.558,3.41,.137,80),yt(e,16101205,0,-.43,0,3.638,.044),yt(e,3966576,0,-.128,0,3.599,.168),Oe(e,7382102,0,-.103,0,3.612,3.605,.205,80);let t=qr(31);for(let f=0;f<52;f++){let d=We*f/51;ot(e,je(16767622),3.7*Le(d),-.286,3.7*he(d),.032);let g=3+t()*.475,x=g*Le(d),m=g*he(d);x<0&&m<2.1||(f%3===0?Gn(e,x,0,m,f%2?qe:zt,.7+t()*.63):ot(e,f%2?2386262:4625246,x,.057,m,.157,.115,.177))}for(let[f,d]of[[-2.33,2.085],[-1.934,2.39],[2.975,.541],[2.685,1.382],[.36,3.126]])Gn(e,f,0,d,ut,.852);st(e);let n=Vx(i),r=Hx(i),s=Gx(i),o=bn(i,1.914,.005,1.56,2.395,-.614,Xt.food.road[1]),a=Wx(i),l=we(i);Ge(l,624775,0,0,0,.226),yt(l,qe,0,0,0,.216,.019),yt(l,ut,0,0,0,.217,.022,!1);let c=we(i),h=[zt,ut,qe,6874327];for(let f=0;f<13;f++){let d=(f-6)*.49,g=dn(c,h[f%4],[[-.195,0],[0,-.32],[.195,0]],d,3.13+.099*d*d,-.39,.025,.01);g.rotation.z=.19*d}nn(c,qe,.019,[-3.14,4.107,-.39],[-1.66,3.411,-.39],[0,3.13,-.39],[1.66,3.411,-.39],[3.14,4.107,-.39]),st(c);let u=0;return{height:7.18,center:1.75,elevation:.282,pan:.1,tick(f,d,g,x,m=Si(g),p=0){let T=Ze(m,.05,2.1),M=1-T;u+=x*(1.72+d*4.85)*M,n(f,d,g,u,m,p),r(f,d,g,m),s(u,d,M),a(f,m),c.visible=m>4.7,c.scale.x=Ze(m,4.7,5.75),c.rotation.x=.098*he(f*4);let v=Wt(f%11,1.9,5.7,6.37,10.06),E=d*Math.abs(he(f*7)),A=Ct(1.91-4.33*v,-1.47,T),P=1.65+.54*v*M+.48*T;l.visible=m<2.1,l.position.set(A-.91+.36*v,.239+.68*E,Math.min(2.62,P+.55)),l.rotation.z=u*2,l.scale.setScalar(M);let C=M*(.72+.28*v);o.mesh.position.set(A,.012+.36*E,P),o.mesh.rotation.y=Ct(-.83-.38*v,.41,T),o.mesh.scale.setScalar(1.96-.42*v*M-.47*T),o.play(f,d+.3*C,.22+.17*T),er(o,f*8.6+u*.69,C),o.head.rotation.x+=.12-.14*E,tr(o,p,Math.min(.92,-o.mesh.rotation.y))}}}function Wx(i){let e=we(i,2.47,0,-.077);e.name="shelter";let t=we(e),n=[],r=[];for(let s of[-1,1]){let o=s*.891;pe(t,10964281,o,1.17,0,.168,2.34,.212),pe(t,ut,o,2.287,0,.24,.137,.263),ot(t,je(qe),o,2.431,0,.128),mt(t,o,2.44,0,1.32);let a=we(e,o,0,0);a.name="gate";for(let c=0;c<5;c++){let h=-s*(.138+c*.164),u=1.15+.09*c;pe(a,c%2?2389619:1414532,h,.1+u/2,0,.155,u,.114),ot(a,qe,h,.1+u,0,.077)}for(let c of[.27,1.134])pe(a,7946300,-s*.454,c,.069,.874,.103,.08);ot(a,ut,-s*.762,.87,.123,.072),st(a),n.push({side:s,door:a});let l=bn(i,0,0,0,1.32,0,Xt.food.road[s<0?2:3]);r.push({side:s,dog:l})}return nn(t,8402236,.099,[-.942,2.03,0],[-.44,2.31,0],[0,2.37,0],[.44,2.31,0],[.942,2.03,0]),Ge(t,zt,0,2.327,.064,.408,.377,.112),pn(t,qe,0,2.338,.171,.537),st(t),(s,o)=>{e.visible=o>.28,e.scale.y=Ze(o,.28,1.36);let a=Ze(o,1.45,2.78);for(let{side:l,door:c}of n)c.rotation.y=-l*a*1.53;for(let{side:l,dog:c}of r){let h=Ze(o,l===1?2.23:2.56,l===1?3.81:4.54);c.mesh.visible=h>0,c.mesh.scale.setScalar((l<0?1.32:1.48)*Ze(h,0,.2)),c.mesh.position.set(2.41+l*(.21+.215*h),.02+.16*Math.abs(he(h*9.425)),Ct(-.27,l<0?1.92:1.218,h)),c.mesh.rotation.y=-h*(l<0?.42:.67),c.play(s+l,.33,.2*h),er(c,h*19,Math.sin(h*We))}}}function Xx(i,e,t,n,r){let s=we(i,e,t,n);Oe(s,r,0,.37,0,.523,.47,.666),yt(s,qe,0,.717,0,.51,.035);for(let a of[-1,1])yt(s,r,a*.543,.495,0,.14,.035,!1);Oe(s,16750642,0,.711,0,.505,.505,.013);let o=we(s,0,.728,0);return Ge(o,r,0,0,0,.55,.114,.55),Oe(o,Dn,0,.149,0,.139,.088,.106),o}function qx(i){let e=we(i),t=14104370,n=16425608,r=8991801,s=1140323;pe(e,r,0,-.308,0,6.634,.423,3.966,.197),pe(e,15701108,0,-.137,0,6.84,.243,4.14,.11),pe(e,7617612,0,1.687,-1.757,6.33,3.478,.367,.183);for(let c=0;c<11;c++)for(let h=0;h<6;h++)pe(e,(c+h)%2?11422787:12279373,(c-5)*.546,1.379+h*.37,-1.547,.533,.359,.116,.039);for(let c of[-1,1]){pe(e,t,c*3,.036+1.732,-.616,.196,3.499,.196,.083),pe(e,r,c*2.081,1.887,-1.341,1.472,.126,.543),pe(e,t,c*2.081,1.909,-1.055,1.484,.075,.062);for(let h=0;h<3;h++){let u=we(e,c*(1.6+h*.477),1.955,-1.298),f=[.653,.47,.69][h];Oe(u,[s,t,ut][h],0,f/2,0,.188,.18,f),Oe(u,r,0,f,0,.194,.194,.082),Ge(u,qe,0,f/2,.176,.108,.118,.015)}}pe(e,s,0,.506,.858,6.618,1.015,2.117,.102);for(let c=0;c<14;c++)pe(e,1206121,(c-6.5)*.465,.462,1.919,.437,.902,.074,.032);pe(e,12082480,0,.965,.832,6.914,.207,2.425,.099),pe(e,15971688,0,1.075,.832,6.951,.166,2.475,.081),pe(e,14850898,0,.109,1.959,6.648,.081,.099);for(let c of[-2.526,-1.72,1.72,2.526])Ge(e,ut,c,.539,1.997,.059),pn(e,qe,c*.727,.531,1.975,.405);pe(e,r,0,.516,1.977,2.198,.719,.129,.054),pe(e,3622982,0,.516,2.035,2.096,.627,.091,.044);let o=we(i);for(let c=0;c<11;c++){let h=(c-5)*.616,u=c%2?qe:t;pe(o,u,h,3.603,-1.136,.621,.156,1.89,.062).rotation.x=.296,pe(o,9453620,h,3.222,-.377,.618,.347,.181,.085),pe(o,u,h,3.235,-.256,.618,.347,.181,.085),Ge(o,u,h,3.102,-.26,.309,.16,.092),ot(o,je(16772502),h,3.105,-.137,.052),mt(o,h,3.105,-.088,.754,16759879,.84)}st(o);for(let c of[-1,1])if(Ge(e,ut,c*3.296,3.362,-.246,.118),c<0)for(let h=0;h<3;h++){let u=we(e,-1.656-.177*h,1.231,.821+.204*h);u.rotation.z=1.4,u.rotation.y=.72,Oe(u,16739611,0,0,0,.091,.013,.605);for(let f=-1;f<2;f++)Ge(u,5542454,f*.053,.414,0,.041,.134,.039).rotation.z=-f*.433}let a=we(e,2.453,1.163,.353);Oe(a,n,0,.282,0,.28,.197,.565),yt(a,qe,0,.56,0,.257,.038);for(let c=-1;c<=1;c++){let h=we(a,.072*c,.274,0);h.rotation.z=-c*.451,Oe(h,r,0,.524,0,.032,.039,1.04),Ge(h,c===1?s:11954227,0,1.121,0,.129,.224,.042)}let l=we(e,2.77,1.161,1.352);Ge(l,ao(15423278,.3),0,.227,0,.216,.271,.216);for(let c=0;c<3;c++)Gn(l,.053-c*.044,.4,0,c===1?ut:qe,.748+.346*(c%2)).rotation.z=(c-1)*.517;return Ei(e),c=>{let h=Ze(c,.01,1.37);o.position.y=.54*h,o.rotation.x=h*.115}}function Yx(i){let e=we(i),t=8404030,n=15241272,r=1200210;pe(e,t,0,3.86,-1.92,6.86,.19,.27),pe(e,n,0,3.821,-1.914,6.94,.075,.36);let s=we(i,0,4.031,-.07);for(let[l,c,h]of[[0,1.1,t],[.055,1.025,n],[.112,.944,r]]){let u=Oe(s,h,0,0,l,c,c,.141,48);u.rotation.x=We/2,u.scale.z=.52}Qi(s,qe,0,0,.24,.999).rotation.z=.064;for(let l of[-1,1]){ot(s,je(16772506),l*.745,0,.206,.066),mt(s,l*.745,0,.28,.82);for(let f=0;f<5;f++){let d=f*.39+.73;ot(s,je(16770713),l*.888*Le(d),.429*he(d),.214,.035)}let c=we(e,l*2.365,3.849,-1.715);for(let f=0;f<4;f++)pe(c,t,0,.24+f*.172,0,.604,.182,.561,0),pe(c,f%2?12933442:10961465,0,.26+f*.172,.013,.629,.144,.581,0);pe(c,n,0,.92,0,.772,.129,.711),pe(c,t,0,.995,0,.681,.053,.611);let h=we(e,3.58*l,2.25,-.61);nn(h,t,.043,[-l*.59,.54,0],[-l*.26,.902,0],[0,.855,0],[0,.56,0]),Oe(h,n,0,.506,0,.071,.302,.227,8),Oe(h,je(16768389),0,.113,0,.201,.154,.569,8),Oe(h,t,0,-.222,0,.197,.074,.139,8);for(let f of[-1,1])pe(h,t,f*.129,.128,.145,.023,.59,.046,0);mt(h,0,.143,.247,1.796,16750390,.75);let u=we(e,l*3.35,.155,1.536);Oe(u,t,0,.127,0,.417,.33,.458,10),yt(u,n,0,.338,0,.408,.035);for(let f=-2;f<=2;f++)ot(u,f%2?3507277:10267956,f*.104,.483,.053*Le(f),.089,.298,.106).rotation.z=-f*.44,f%2&&(Gn(u,f*.125,.444,.087,qe,.98).rotation.z=-f*.316);for(let f=0;f<9;f++)ot(e,je(16761181),l*(.14+f*.375),-.247,1.999,.033)}for(let l=0;l<5;l++)for(let c=0;c<13;c++){let h=[[16771266,14969168],[14969168,10038580]][l%2][c%2],u=1.913+.156*(l-2);c<10?pe(e,h,u,1.161,.574+.155*c,.157,.012,.156,0):pe(e,h,u,1.087-(c-10)*.155,2.075,.157,.156,.014,0)}for(let l=0;l<8;l++)pe(e,11754036,0,1.163,-.247+l*.29,6.827,.005,.009,0);for(let[l,c,h]of[[-1.42,1.54,.135],[-1.59,1.75,.116],[2.538,1.777,.118]]){ot(e,15090214,l,1.16+h,c,h,.949*h,h);for(let u=0;u<3;u++)ot(e,5604927,l,1.16+1.903*h,c,.024,.027,.077).rotation.y=u*1.04}for(let l of[-1,1])Qi(e,ut,.599*l,.518,2.117,.572).rotation.z=l*.16;pn(e,qe,0,.517,2.127,.445),st(e),st(s);let o=Array.from({length:8},(l,c)=>mt(i,0,0,0,1,16762537,.46)),a=$r(i,36,17,3.843,2.33,2.47,-1.36);return(l,c,h)=>{s.position.y=4.031+.375*Ze(h,.01,1.37),a(l,c),o.forEach((u,f)=>{let d=(l*.587+f*.25)%1;u.position.set((f<4?-1:1)*2.365+.29*d+.073*he(l*3+f),4.862+d*.802,-1.722),u.scale.setScalar(.43+1.47*d),u.material.opacity=(.39+.32*c)*he(d*We)})}}function Zx(i){let e=we(i,-2.433,1.163,.469);Oe(e,Dn,0,.026,0,.643,.672,.084),yt(e,15575125,0,.061,0,.591,.027);let t=we(e);for(let l=0;l<19;l++){let c=2*We*l/19;ot(t,je(l%2?16744994:16767827),.508*Le(c),.155,.508*he(c),.059,.123,.051)}st(t);let n=mt(e,0,.115,.538,1.514,16747048,.61),r=Xx(e,0,.133,0,15217699),s=Array.from({length:4},()=>nn(e,je(16771788),.027,[-.052,0,0],[.041,.146,0],[-.029,.251,0],[-.014,.365,0])),o=Array.from({length:3},()=>dn(e,je(16762809),[[0,-.153],[-.166,.021],[-.162,.101],[-.101,.155],[-.04,.126],[0,.079],[.04,.126],[.101,.155],[.162,.101],[.166,.021]],0,0,0,.035,.012)),a=Array.from({length:8},()=>mt(e,0,0,0,1,16768426,.41));return(l,c,h)=>{let u=.5+.5*he(l*6.8);n.material.opacity=.55+.19*u+.35*c,t.scale.y=.74+.42*u+.58*c;let f=.12*u+.062+.536*c+.22*h;r.position.y=.728+f,r.rotation.z=.057*he(l*7)+f*.47,r.position.x=-f*.45,s.forEach((d,g)=>{let x=(l*.71+g/4)%1;d.position.set(-.42+.22*g+.093*he(l*4+g),.895+x*.785,.245),d.scale.setScalar(he(x*We)*(1+.53*c))}),o.forEach((d,g)=>{let x=(l*.41+g/3)%1;d.position.set(.24+.32*he(x*4+g),1.1+1.32*x,.49),d.scale.setScalar((.57+.41*c)*he(We*x)),d.rotation.z=.26*Le(4*x+g)}),a.forEach((d,g)=>{let x=(l*.65+g/8)%1;d.position.set(-.24+.38*x+.144*he(l*3+g),.88+x*1.27,.334),d.scale.setScalar(.346+x*1.23),d.material.opacity=he(x*We)*(.36+.24*c)})}}function Jx(i){let e=we(i,0,1.208,1.745);pe(e,Dn,0,0,0,6.51,.112,1.08,.054);for(let s of[-1,1])pe(e,14388546,0,-.014,.546*s,6.59,.082,.062),ot(e,12337707,s*3.23,-.025,0,.118,.089,.587);st(e);let t=Array.from({length:17},(s,o)=>{let a=we(e,(o-8)*.385,-.019,.586);return ot(a,7813944,0,0,0,.08,.08,.025),pe(a,qe,0,0,.031,.097,.022,.02,0),a}),n=Array.from({length:Wn},(s,o)=>{let a=we(i);a.name="bowl";let l=we(a),c=we(a),h=[14169904,623237,14911271][o%3];for(let f of[l,c]){let d=f===c;Oe(f,d?h:8688031,0,.159,0,.415,.477,.307),yt(f,d?qe:12764106,0,.31,0,.411,.036),yt(f,d?h:6517634,0,.044,0,.457,.037),Qi(f,d?qe:14803168,0,.159,.462,.33).rotation.x=-.19,Oe(f,d?9584672:4741230,0,.311,0,.376,.376,.011),st(f)}let u=we(c,0,.314,0);for(let f=0;f<52;f++){let d=.335*Math.sqrt(f/52),g=f*2.4;ot(u,[12740650,14258249,8796705,11357993][f%4],d*he(g),.16-1.11*d*d,d*Le(g),.062,.055,.06)}return st(u),(f,d,g)=>{a.userData.stock=f;let x=o<3?-1:1,m=o===0||o===5?Ze(g,x<0?2.36:3.64,x<0?3.81:5.24):0;a.position.set(Ct((o-2.5)*1.046+d,x*2.651,m),Ct(1.271,1.003,m)+.59*he(m*We),Ct(1.745,3.665,m)),a.rotation.y=-.087*x,l.visible=f<1,c.visible=f>0,c.scale.set(1.013,f,1.013),u.position.y=.314/Math.max(.001,f),u.scale.x=u.scale.z=Math.sqrt(f)}}),r=0;return(s,o,a,l,c)=>{let h=Ze(c,0,1.5);r+=l*(1.9+5*a)*(1-h);let u=.093*he(r)+.055*a*he(s*4.2);t.forEach((f,d)=>{let g=(d*.382+.243*r)%6.494-3.247;f.position.x=g,f.scale.setScalar(Ze(3.247-Math.abs(g),0,.125)),f.rotation.z=-r*3}),n.forEach((f,d)=>f(Kr(o,d),u,c))}}function $x(i){let e=we(i,0,-.194,2.035);pe(e,9519172,0,0,1.24,6.816,.293,2.51,.127),pe(e,16234079,0,.091,1.246,6.871,.087,2.56);for(let n=0;n<19;n++)ot(e,je(16770723),.354*(n-9),.012,2.53,.042);st(e);let t=[-1,1].map(n=>{let r=n*2.651,s=we(i,r,-.059,3.665);s.name="dinner",Oe(s,8931131,0,.481,0,.092,.146,.947),Oe(s,8667202,0,.082,0,.327,.402,.132),Oe(s,zt,0,.929,0,.767,.832,.214,36),yt(s,qe,0,.879,0,.819,.029),Oe(s,qe,0,1.041,0,.751,.763,.029);for(let a=0;a<16;a++){let l=a*We/8;ot(s,a%2?zt:qe,.758*he(l),.895,.758*Le(l),.144,.118,.145)}Oe(s,7946040,0,.198,-1.029,.401,.276,.35),Oe(s,13862716,0,.39,-1.029,.427,.444,.066),st(s);let o=bn(i,r,.365,2.635,1.68,-n*.22,Xt.food.kitchen[n<0?2:3]);return(a,l)=>{let c=Ze(l,.52,1.92);s.visible=c>0,s.scale.setScalar(c);let h=Ze(l,n<0?1.27:2.33,n<0?2.37:3.41);o.mesh.visible=h>0,o.mesh.scale.setScalar(1.841*h);let u=Wt(l,n<0?3.87:5.23,n<0?4.25:5.69,n<0?4.75:5.89,n<0?5.56:6.37);o.play(a+n,.2,n*.18),o.head.rotation.x+=.1+.73*u,o.body.rotation.x=.24*u,o.body.position.y-=.107*u}});return(n,r)=>{e.visible=r>.14,e.scale.z=Ze(r,.14,1.26),t.forEach(s=>s(n,r))}}function Kx(i){let e=bn(i,1.659,.09,-.42,2.16,-.22,Xt.food.kitchen[1]),t=Qi(e.head,16764777,0,-.097,.277,.341);t.name="biscuit";let n=Qi(i,16764777,1.462,1.491,1.032,.62);n.rotation.z=.21;let r=we(i,1.462,1.174,.928);return Oe(r,10767405,0,.072,0,.115,.177,.142),Oe(r,qe,0,.15,0,.398,.334,.059),st(r),(s,o)=>{let a=s%11.8,l=Wt(a,3.3,4.54,6.89,8.13)*(1-Ze(o,0,.68)),c=Wt(a,4.55,5.08,5.32,5.94);e.mesh.visible=l>.182,e.mesh.scale.setScalar(2.16*(.54+.46*l)),e.mesh.position.y=.02+l*(.266-.237*c),e.mesh.position.x=1.647+.18*Ze(a,5.46,7.92),e.play(s+.71,.13,-.29+.48*c),e.head.rotation.x=.12+.44*c,t.visible=a>5.09,n.visible=!t.visible&&o<.58,n.scale.setScalar(.62*Ze(a,0,.45)*(1-Ze(o,0,.58)))}}function Zf(i){let e=qx(i),t=Jx(i),n=$x(i),r=Kx(i),s=Zx(i),o=Yx(i),a=bn(i,0,.01,-.97,2.835,0,Xt.food.kitchen[0]);for(let{front:d,knee:g,paw:x,wrist:m,x:p}of a.legs)d&&(x.position.set(p*2.42,.451,.664),m.position.copy(x.position),g.position.set(p*1.956,.438,.364));let l=we(a.head,0,.144,-.006);l.name="toque",Oe(l,16776688,0,.052,0,.135,.102,.127),yt(l,16773071,0,.016,0,.117,.016);for(let d=0;d<6;d++)Ge(l,16776690,.083*Le(d*We/3),.12,.086*he(d*We/3),.084,.078,.079);Ge(l,16776690,0,.15,0,.116,.09,.116),Ei(l);let c=Hf(a,-1),h=a.legs.find(d=>d.front&&d.s===-1).paw,u=Qi(i,16768136,0,0,0,.62);for(let d of[-.19,0,.19])Ge(u,8732959,d,0,.056,.031);let f=we(i);Oe(f,12084787,0,.519,0,.064,.044,1.134),yt(f,ut,0,.872,0,.063,.021),Ge(f,16164435,0,1.132,0,.259,.303,.066),Ge(f,10899499,0,1.152,.036,.212,.242,.051);for(let d=0;d<7;d++)ot(f,14915914,he(d*2.4)*.123,1.135+.128*Le(d*2.4),.088,.052);return st(f),{height:7.39,center:2.006,elevation:.245,pan:-.075,tick(d,g,x,m,p=Si(x),T=0){let M=.5-.5*Le(d*2.1),v=d%7.25,E=g>0?Ze(1-g,.035,.702):Ze(v,.9,2.24),A=4*E*(1-E)*(1-Ze(p,0,.9)*(1-g)),P=Wt(v,2.33,2.7,3.05,3.58)*(1-Ze(p,0,.58)),C=Wt(d%11.8,5.22,5.6,6.89,7.62)*(1-Ze(p,0,.63)),y=Ze(p,0,1.2);e(p),n(d,p),t(d,x,g,m,p),r(d,p),s(d,g,M),o(d,g,p),a.play(d,g+.27*M),a.head.rotation.y=-.44*M+.131*he(d*1.35)-.24*A+.74*C,a.head.rotation.x+=.125+.096*he(d*1.1)-.37*A+.21*y,a.head.rotation.z+=.116*Le(d*2.1)-.2*P,tr(a,T),c(.34*M+.58*A),l.rotation.z=-.143+.26*A+.04*he(d*2.1)+.41*P,l.rotation.x=.54*P,l.position.set(0,.144+.043*A-.108*P,-.006+.084*P),f.rotation.z=.23+.792*M-.12*A,f.position.copy(h.position).multiplyScalar(a.mesh.scale.x).add(a.mesh.position),f.position.y+=.054,f.position.z+=.083,u.position.set(f.position.x-1.13*he(f.rotation.z)-.26*A,f.position.y+1.13*Le(f.rotation.z)+.336+1.12*A,f.position.z+.082),u.rotation.z=.21+2*We*E,u.visible=p<.8||g>0,u.scale.setScalar(.62*(g?1:1-Ze(p,0,.8)))}}}var lo=10176575,jx=4270422;function Jf(i,e=!1){let t=we(i),n=we(t);Ge(n,16756289,0,0,0,.731,.356,.357),Ge(n,14631751,0,0,0,.601,.385,.388);for(let s of[-1,1]){let o=s*.357;yt(n,qe,o,0,0,.307,.041,!1).rotation.y=We/2;for(let l of[-.135,.135])nn(n,lo,.019,[o,-.207,l],[s*.22,-.552,l]);let a=dn(n,zt,[[0,0],[.26,.072],[.357,.294],[.059,.238]],.479,0,0,.049,.015);a.scale.y=s}pn(n,qe,0,0,.38,.29),pe(n,lo,0,-.565,0,.63,.218,.36),pe(n,ut,0,-.468,0,.66,.058,.382,0);for(let s=-1;s<=1;s++)ot(n,je(16773017),s*.169,-.572,.189,.051);mt(n,0,-.561,.213,.941,16756521,.62),st(n),t.scale.setScalar(e?.612:1);let r=we(t,.849,0,0);return pe(r,ut,0,0,0,.053,.404,.069).rotation.z=.166,ot(r,lo,0,0,0,.073),(s,o,a)=>{t.position.set(.995+.441*he(o*.67),3.861+.19*he(o*1.73),-.928+.307*he(s)),e&&t.position.set(-2.976+.278*Le(o*.53),3.84+.137*Le(o*1.065),-.478+.221*Le(s)),t.rotation.z=.085*he(o*1.7)+a*.203,t.rotation.y=.157+.16*Le(o*.82),r.rotation.x=o*12}}function Qx(i,e){let t=we(i);Oe(t,7422600,0,-.22,0,.741,.405,.414,9),Oe(t,4469091,0,-.505,0,.428,.059,.318,9),Oe(t,5813148,0,.012,0,.712,.769,.129,12),yt(t,je(16758112),0,-.096,0,.704,.019);for(let s=0;s<5;s++){let o=s*tn/5;Oe(t,10776272,.482*he(o),-.326,.482*Le(o),.111,.015,.387,5)}bl(t,-e*.134,.064,0,.681,16097900,11351127).rotation.y=-e*.293,Zr(t,e*.416,.047,0,.473,[1987188,1866104,3910285]),mt(t,-e*.194,.325,.404,1.227,16750658,.9),mt(t,0,-.424,0,1.27,14190079,.73),st(t);let n=e===1?1.821:2.176,r=we(i);for(let s=0;s<4;s++){let o=s/4;ot(r,je(16771466),0,-.38-o*.772,0,.039,.096+o*.026,.036)}return st(r),(s,o)=>(t.position.set(e*(3.125+.078*Le(s*.85)),n+.115*he(s*1.33+e),-1.487),t.rotation.z=.043*he(s*1.45),r.position.copy(t.position),r.position.y-=s*.84%1,r.scale.x=r.scale.z=he(We*(s*.84%1)),r.visible=o<.8,t.position)}function e_(i){let e=we(i);for(let t of[-1,1]){let n=[];for(let r=0;r<=12;r++){let s=r/12,o=-1.05+(t*3.1+1.05)*s,a=2.594-(t>0?.77:.39)*s-.509*he(We*s),l=-.685-s*.738;n.push([o,a,l]),!(r%2&&t===-1)&&(Oe(e,lo,o,a-.029,l,.027,.027,.101,6),ot(e,je(r%2?16760405:16773283),o,a-.134,l,.061,.084,.061),r%2===0&&mt(e,o,a-.128,l+.065,.648))}nn(e,jx,.015,...n)}st(e)}function t_(i,e){let t=we(i,e*2.208,-.139,2.38);t.rotation.y=e*.723;let n=we(t);for(let s=0;s<6;s++){let o=(s-2.5)*.084,a=-.841-.342*he(s*1.245);nn(n,je([4895943,8903887,10275572][s%3]),.05,[o,.163,-.198],[o,.118,.043],[o,-.066,.165],[o,a,.189])}mt(n,0,-.508,.197,1.651,5885684,.78),st(n);let r=Array.from({length:15},(s,o)=>ot(t,je(o%2?12055551:7058156),0,0,0,.04));return(s,o)=>{r.forEach((a,l)=>{let c=(s*1.47+l*.317)%1;a.position.set((l%6-2.5)*.084,-.12-1.338*c,.212+.061*c);let h=.041*he(We*c)*(1+.45*o);a.scale.set(h,3*h,h)})}}function n_(i){let e=we(i),t=[];for(let n=0;n<3;n++){let r=n*tn/3,s=[];for(let l=0;l<12;l++){let c=r-l*.089;s.push([3.713*he(c),.672+.541*he(c+.37),3.713*Le(c)]),l%2===0&&ot(e,je(16766577),...s[l],.064-.003*l)}nn(e,je(n===1?10216959:16760163),.016,...s);let o=we(e,...s[0]),a=Array.from({length:8},(l,c)=>{let h=c%2?.052:.177;return[h*he(c*We/4),h*Le(c*We/4)]});dn(o,je(qe),a,0,0,0,.034,.008),mt(o,0,0,.067,1.36,16755255,.87),t.push(o)}return(n,r)=>{e.visible=r>0,e.rotation.y=n*1.74,e.position.y=r*.415,e.scale.setScalar(Math.min(1,r*6)),t.forEach(s=>s.rotation.y=-e.rotation.y)}}function i_(i,e){let t=we(i);t.name="bridge";let n=bn(i,0,0,0,1.08,0,Xt.food.mill[e<0?1:2]),r=Array.from({length:15},(o,a)=>{let l=we(t);pe(l,a%2?12016193:15306321,0,0,0,.659,.084,.257,.025);for(let c of[-1,1])pe(l,je(16760417),c*.291,.05,0,.055,.028,.271,0),a%3===0&&(Oe(l,lo,c*.305,.154,0,.028,.039,.334,7),ot(l,je(qe),c*.305,.348,0,.064),mt(l,c*.305,.36,0,.746));return st(l),l});function s(o,a,l){let c=a.x+e*(.379*he(We*l)-.862*l**3),h=Ct(a.y+.086,.031,l)+.115*he(l*2*We),u=Ct(a.z+.39,1.638,l);o.position.set(c,h,u)}return(o,a,l)=>{let c=e>0?.47:0,h=Ze(a,.01+c,1.937+c);t.visible=h>0,r.forEach((f,d)=>{let g=d/(r.length-1);s(f,l,g),f.rotation.x=.635-.154*Le(2*We*g),f.rotation.y=e*Math.atan((1.19*Le(We*g)-2.586*g*g)/2.735),f.scale.setScalar(Ze(h*16,d,d+1.23))});let u=Ze(a,1.686+c,4.61+c);n.mesh.visible=u>.026,s(n.mesh,l,u),n.mesh.position.y+=.067+.088*Math.abs(he(We*u*5)),n.mesh.scale.setScalar(Ze(u,0,.11)*Ct(.933,1.352,u)),n.mesh.rotation.y=-e*(.13+.28*u),n.play(o+.85*e,.226,.06*e),er(n,u*26,.91*(1-Ze(u,.87,1)))}}function r_(i){let e=we(i,0,2.31,-2.136);e.name="rainbow";for(let[n,r]of[16738664,16753757,16768119,7267771,7786239,13869567].entries()){let s=[];for(let o=0;o<=16;o++){let a=o*We/16;s.push([(3.051-n*.105)*Le(a),(2.106-n*.113)*he(a)-.126*Le(a),0])}nn(e,je(r),.061,...s)}st(e);let t=Array.from({length:10},(n,r)=>{let s=We*(r+.73)/10.46,o=Gn(i,3.126*Le(s),.043,3.126*he(s),[16736385,qe,15431883,ut][r%4],1);return st(o),o});return n=>{e.visible=n>3.64,e.scale.y=Ze(n,3.64,5.561),e.scale.x=.701+.299*e.scale.y,t.forEach((r,s)=>{let o=Ze(n,3.168+s*.238,4.21+s*.238);r.visible=o>0,r.scale.setScalar(o*(s%2?1.32:1.04)+.157*he(o*We)),r.rotation.z=.439*(1-o)+.16*Le(s*3)})}}function $f(i){let e=Jf(i),t=Jf(i,!0),n=[-1,1].map(l=>({island:Qx(i,l),cross:i_(i,l),flow:t_(i,l)}));e_(i);let r=n_(i),s=r_(i),o=$r(i,96,98,3.869,4.291,.027,-1.314),a=0;return(l,c,h,u)=>{a+=h*(1+c*2.7),e(l,a,c),t(l,a,c);for(let{island:f,cross:d,flow:g}of n)d(l,u,f(l,u)),g(l,c);s(u),o(l,c),r(a,c)}}function s_(i){let e=we(i,-1.082,.011,-.52),t=5850246,n=6895434,r=je(16768887);Oe(e,14851430,0,.187,0,1.139,1.182,.374,36),Oe(e,16766359,0,1.517,0,.755,1.1,2.54,36);for(let[o,a]of[[.33,1.129],[1.505,.994],[2.798,.84]])yt(e,n,0,o,0,a,.067);Oe(e,n,0,2.834,0,1.061,1.061,.132),Oe(e,t,0,3.396,0,.046,1.1,1.092,20);for(let o=0;o<4;o++)yt(e,9985184,0,2.908+o*.235,0,1.038-o*.227,.045);Ge(e,ut,0,3.993,0,.139),Oe(e,ut,0,4.217,0,.017,.024,.434),dn(e,zt,[[0,0],[.63,.036],[.5,-.137],[.65,-.247],[0,-.276]],0,4.404,0,.036,.014);for(let o=0;o<7;o++){let a=we(e);a.rotation.y=tn*o/7,o===0?(pe(a,n,0,.572,1.051,.647,1.056,.174,.086),Ge(a,n,0,1.037,1.033,.321,.299,.113),pe(a,1148302,0,.575,1.104,.539,.967,.135,.065),Ge(a,1148302,0,1.05,1.086,.268,.227,.098),Ge(a,ut,.17,.504,1.208,.056),pn(a,qe,0,.942,1.186,.337)):(pe(a,n,0,.921,1.017,.413,.59,.131),pe(a,r,0,.921,1.062,.351,.509,.073),pe(a,n,0,.921,1.109,.054,.507,.035),pe(a,n,0,.921,1.108,.343,.056,.031)),Ge(a,n,0,2.199,.853,.205,.211,.107),Ge(a,r,0,2.199,.929,.155,.156,.064)}for(let o=0;o<12;o++){let a=we(e);a.rotation.y=o*tn/12,Ge(a,r,0,2.684,1.001,.059)}for(let o=0;o<7;o++){let a=tn*o/7;mt(e,1.018*he(a),2.199,1.018*Le(a),1.52,16754481,.73),o>0&&mt(e,1.18*he(a),.96,1.18*Le(a),1.36)}st(e);let s=we(e,0,2.675,1.111);for(let o=0;o<4;o++){let a=we(s);a.rotation.z=o*We/2,pe(a,n,0,.897,0,.089,1.91,.083,.031),dn(a,qe,[[.032,.479],[.29,.52],[.451,1.829],[.024,1.829]],0,0,.009,.054,.016),pe(a,ut,.24,1.803,.082,.467,.112,.055,.022),pe(a,n,.37,1.179,.073,.039,1.353,.04,.016).rotation.z=-.123;for(let l=0;l<4;l++)pe(a,15307076,.154+l*.022,.674+l*.299,.079,.32+l*.041,.035,.034,.012)}Ge(s,n,0,0,.094,.258,.258,.146),Ge(s,ut,0,0,.154,.194,.194,.164),pn(s,n,0,0,.315,.223);for(let o=0;o<4;o++){let a=we(s);a.rotation.z=o*We/2,ot(a,je(qe),0,1.84,.094,.084),mt(a,0,1.84,.186,.855,16757042,.93);for(let l=0;l<4;l++)ot(a,je(ut),0,.576+l*.318,.103,.025)}return mt(s,0,0,.392,1.366,16750374,.74),st(s),s}function Kf(i){let e=we(i),t=qr(72),n=$f(i),r=[1198960,2190720,3905420];Oe(e,5652868,0,-.293,0,3.398,2.925,.457,13),Oe(e,4141936,0,-.785,0,2.949,1.939,.602,13),Oe(e,9201092,0,-1.32,0,1.99,.471,.512,13),Oe(e,5019014,0,-.067,0,3.396,3.39,.133,64),yt(e,2975863,0,-.122,0,3.281,.127);for(let m=0;m<43;m++){let p=t()*tn,T=he(p)*3.073,M=Le(p)*3.073;m%3===0?Gn(e,T,0,M,je(16768131),.58+t()*.47):Ge(e,m%2?3565952:3513757,T,.049,M,.229,.127+t()*.17,.239)}for(let[m,p,T]of[[-2.79,-.67,.61],[-2.17,-1.783,.703],[2.481,-1.208,.522],[1.621,-2.16,.543],[.722,-2.673,.476]])Zr(e,m,0,p,T,r);for(let m=0;m<5;m++)Ge(e,15649451,-1.14+.109*m,0,1+m*.341,.33,.041,.163);for(let m=0;m<10;m++){let p=tn*m/10,T=Oe(e,m%2?11836122:8413871,2.998*he(p),-.46,2.998*Le(p),.288,.018,.413+t()*.91,5);T.rotation.z=-.364*Le(p)}let s=[];for(let m=0;m<=26;m++){let p=1+m*(tn-2)/26;s.push([.63*Le(p),.63*he(p)])}for(let m=1;m<26;m++){let p=-We/2-m*We/26;s.push([.63*Le(1)+.504*Le(p),.63*he(1)*he(p)])}dn(e,je(16768905),s,2.822,3.666,-1.815,.111,.023).rotation.z=-.29,mt(e,2.822,3.666,-1.739,3.496,16758868,.71),yt(e,je(16761193),0,-.202,0,3.321,.031);for(let m=0;m<42;m++){let p=tn*m/42;ot(e,je(qe),3.374*he(p),-.241,3.374*Le(p),.039),m%4===0&&mt(e,3.427*he(p),-.251,3.427*Le(p),.678)}st(e);let o=bn(i,1.678,.019,.442,2.337,-.415,Xt.food.mill[0]),a=s_(i),l=[li(i,-2.56,-.819,1.48,1.102,12429037),li(i,2.327,-.916,1.25,1.423,12429037),li(i,-.614,-1.542,-.87,.79,14400767)];l.forEach(st);let c=Array.from({length:Wn},(m,p)=>Ml(i,[.139,.794,1.445][p%3],0,p<3?1.27:1.955,.86,p<3?1.29:.78,p%2?qe:ut,9913963,.225-.172*(p%3)));[li(i,1.08,.264,.17,1.004,16770765),li(i,2.104,.094,.27,.937,14670335)].forEach(st);let u=o_(i),f=we(i),d=Array.from({length:10},(m,p)=>{let T=p%2?.115:.238;return[T*he(p*We/5),T*Le(p*We/5)]});dn(f,je(16763717),d,0,0,0,.061,.014),Ge(f,je(qe),0,0,.072,.054),mt(f,0,0,.107,1.62,16756277,.96);let g=Array.from({length:6},(m,p)=>Ge(i,je(16770721),0,0,0,.07-.008*p)),x=.594;return{height:7.78,center:1.25,elevation:.24,pan:.083,tick(m,p,T,M,v=Si(T),E=0){i.position.y=.065*he(m*1.14),n(m,p,M,v),x+=(.245+p*2.85)*M,a.rotation.z=x+T*We;let A=T*2.23+p*.55*he(m*4)+.158*he(m*1.57);function P(H,V){H.position.set(.13+V*.927,3.027+.352*he(V*1.31)+.063*he(m*3+V),1.13)}P(f,A),f.rotation.z=m*.86+A*2,g.forEach((H,V)=>P(H,A-.104*(V+1))),u(m,T,f.position,p,v);let C=Math.max(0,Le(m*1.57))**6,y=Wt(m%7.8,1.1,2.21,4.52,5.55),b=Ze(v,.02,1.626),I=Ct(y,.79,b),F=4*I*(1-I)*(1-b),W=.471*F+.265*p*Math.abs(he(m*7));o.mesh.position.set(Ct(2.072,1.124,I),.298+.157*I+W,.223+.177*F),o.mesh.scale.setScalar(2.052-.19*F),o.mesh.userData.labelY=(-.664-o.mesh.position.y)/o.mesh.scale.y,o.mesh.rotation.y=-.419+.297*he(m*.817)*F,o.play(m,p+.51*C,-.28+A*.367-.26*C),er(o,m*7.1,F),o.head.rotation.z+=.196*C,o.head.rotation.x-=.21+.066*he(A),tr(o,E,-o.mesh.rotation.y),l.forEach((H,V)=>H.position.x=[-2.56,2.327,-.614][V]+he(m*.56+V)*.235),c.forEach((H,V)=>H(Kr(T,V),p*.268*Math.abs(he(m*7+V))))}}}function o_(i){let e=Array.from({length:14},(r,s)=>ot(i,je(s%2?ut:qe),0,0,0,.037)),t=Array.from({length:12},(r,s)=>ot(i,s%2?15044927:10175524,0,0,0,.071)),n=we(i,-.318,1.371,.583);return pe(n,7946069,0,0,0,.51,.284,.51),pe(n,ut,.129,-.069,.11,.46,.085,.434),pe(n,4991302,.257,.033,.107,.041,.14,.312,0),st(n),(r,s,o,a,l)=>{let c=1-Ze(l,3.95,5.02);e.forEach((h,u)=>{let f=(r*.742+u/14)%1;h.position.set(Ct(o.x,-1.082,f),Ct(o.y,2.681,f)+.214*he(We*f)+.067*Le(u),1.013),h.scale.setScalar((.037+.021*a)*he(We*f)*c)}),t.forEach((h,u)=>{let f=(r*1.057+u/12)%1,d=Math.min(5,Math.floor(s*Wn)),g=.139+.651*(d%3),x=d<3?1.311:.806;h.position.set(Ct(-.045,g,f)+.062*he(u),Ct(1.421,x,f)+.424*he(We*f),Ct(.746,d<3?1.27:1.955,f)),h.scale.setScalar(.063*(1+.36*a)*he(We*f)*c)})}}var a_=[Yf,Zf,Kf];function l_(i,e,t,n=1,r=0,s=0){let o=1-Ze(n,0,1),a=Wt(s,0,1.8,3.8,6.35),l=e.elevation+.052*o+.024*a,c=e.center+.12*o-.09*a+.05*r,h=(e.pan??0)*a+.07*r,u=Math.max(e.height,8.52/t)*(1+.115*o+.038*a),f=u*t;Object.assign(i,{top:u/2,bottom:-u/2,left:-f/2,right:f/2}),i.position.set(h,c+18*he(l),18*Le(l)),i.lookAt(h,c,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function c_(i,e,t,n){let r=1-Ze(e,0,1);return .036*he(i*.762)-.23*r+.054*t+.072*Wt(n,0,2,2.4,6.3)}function jf(i,e,t,n,r){let s=new ml({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),o=matchMedia("(pointer: coarse)").matches;s.setPixelRatio(Math.min(window.devicePixelRatio||1,o?1.55:1.8)),s.shadowMap.enabled=!0,s.shadowMap.type=xa;let a=new ws,l=new Xi(-4,4,4,-4,.1,45),c=new Or(16770748,2.14);c.position.set(-4,8,5),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-5,right:5,bottom:-5,top:6,near:.25,far:23}),c.shadow.normalBias=.018,c.shadow.bias=-32e-5;let h=new Or(16773071,1.99);h.position.set(2,5,-4);let u=new Js(14340095,16100249,1.52),f=new $s(16757592,5.3,6,1.65);a.add(c,h,u,f);let d=we(a),g=[],x=If(t,n),m,p,T=0,M=0,v=0,E=null,A=0,P=99,C,y=0,b=1;function I(){let{clientWidth:w,clientHeight:N}=i;!w||!N||(s.setSize(w,N,!1),b=w/N,H())}function F(w){if(p&&d.remove(p.node),!g[w]){let z=new Cn;g[w]={node:z,...a_[w](z)}}p=g[w],d.add(p.node),m=r.bind(p.node,l,H);let N=w===2,B=w===1;u.color.setHex(N?12764415:15065855),u.groundColor.setHex(N?12155597:15703939),c.color.setHex(B?16769709:16768955),c.intensity=N?1.98:2.26,h.color.setHex(N?11506943:16754012),h.intensity=B?2.45:3.72,h.position.set(w===0?-3:3,4,-5),f.position.set(B?-1.35:1.75,B?3.15:2.5,1.59),f.intensity=B?3.6:2.26,v=M=A=0,P=99,x.enter(),C=void 0,i.dataset.scene=["road","kitchen","mill"][w],I()}function W(w){if(y=0,document.hidden)return;let N=C==null?0:Math.max(0,(w-C)/1e3);if(o&&x.playing&&N>0&&N<.029){H();return}C=w;let B=x.playing?Math.min(N,.12):0;x.advance(N),T+=B,A=Math.max(0,A-B*.467),P+=B,M+=x.playing?(v-M)*(1-Math.exp(-B*12)):v-M,d.rotation.y=M+c_(T,x.entrance,A,x.seconds),l_(l,p,b,x.entrance,A,x.seconds),p.tick(T,A,x.progress,B,x.seconds,Wt(P,0,.25,1.05,1.68)),s.render(a,l),r.frame(i),m(),x.playing&&H()}function H(){!y&&!document.hidden&&(y=requestAnimationFrame(W))}function V(){A=n?1-A:1,H()}function U(w){w===1&&x.progress<1&&(v=M=0,C=void 0),x.set(w),H()}i.addEventListener("dogport-capture",H),i.addEventListener("dogport-replay",()=>{x.replay()&&(v=M=A=0,P=99,C=void 0,H())}),i.addEventListener("pointerdown",w=>{E||w.button!==0||(E={x:w.clientX,y:w.clientY,id:w.pointerId,from:v,distance:0},i.setPointerCapture(w.pointerId))}),i.addEventListener("pointermove",w=>{if(!E||E.id!==w.pointerId)return;let N=w.clientX-E.x,B=w.clientY-E.y;E.distance=Math.max(E.distance,Math.hypot(N,B)),E.distance>5&&(v=E.from+N*4.82/i.clientWidth,H())});function G(w){E?.id===w.pointerId&&(w.type==="pointerup"&&E.distance<6&&V(),E=null)}for(let w of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(w,G);return i.addEventListener("keydown",w=>{if(w.key==="ArrowRight")v+=.31;else if(w.key==="ArrowLeft")v-=.31;else if(w.key==="Home")v=0;else if(w.key==="Enter"||w.key===" ")V();else return;w.preventDefault(),H()}),document.addEventListener("visibilitychange",()=>{C=void 0,H()}),i.addEventListener("webglcontextrestored",H),F(e),new ResizeObserver(I).observe(i),{choose:F,play:V,pause(w){n=w,x.pause(w),C=void 0,n&&(P=99,A=0),H()},reset(){v=M=0,H()},scrub(w){A=0,P=99,U(w)},fill:U,update(w=!0){v=M=0,A=w&&!n?1:0,P=A?0:99,H()}}}var h_={road:["sanni","tolik","justin","freesia"],kitchen:["tolik","justin","freesia"],mill:["sanni","freesia","justin"]},co=[{key:"road",headline:"\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u0443\u0437\u043E\u0432",accent:"\u0434\u043E\u0431\u0440\u044B\u0445 \u0434\u0435\u043B",text:"\u0421\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u043B\u0430\u043F\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043A\u0443\u0437\u043E\u0432. \u0421\u0435\u0440\u044B\u0435 \u043C\u0435\u0448\u043A\u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0440\u043C\u0430 \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u043E.",ending:"\u041A\u043E\u0440\u043C \u0434\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438. \u0423 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0430 \u0441\u043E\u0431\u0440\u0430\u043B\u0438\u0441\u044C \u0421\u0430\u043D\u043D\u0438, \u0422\u043E\u043B\u0438\u043A, \u0414\u0436\u0430\u0441\u0442\u0438\u043D \u0438 \u0424\u0440\u0435\u0437\u0438\u044F.",action:"\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0441\u043E\u0431\u0430\u043A\u0443",label:"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u0441 \u043A\u043E\u0440\u043C\u043E\u043C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0431\u0430\u043A\u0430 \u043F\u043E\u0434\u043F\u0440\u044B\u0433\u043D\u0443\u043B\u0430."},{key:"kitchen",headline:"\u041E\u0431\u0435\u0434 \u0434\u043B\u044F",accent:"\u0445\u0432\u043E\u0441\u0442\u0430\u0442\u044B\u0445",text:"\u0421\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u043B\u0430\u043F\u043A\u0443 \u0438 \u043D\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0448\u0435\u0441\u0442\u044C \u043C\u0438\u0441\u043E\u043A. \u0421\u0435\u0440\u044B\u0435 \u043C\u0438\u0441\u043A\u0438 \u0435\u0449\u0451 \u0436\u0434\u0443\u0442 \u0441\u0432\u043E\u0435\u0439 \u043F\u043E\u0440\u0446\u0438\u0438.",ending:"\u0412\u0441\u0435 \u0448\u0435\u0441\u0442\u044C \u043C\u0438\u0441\u043E\u043A \u043F\u043E\u043B\u043D\u044B. \u0428\u0435\u0444 \u0414\u0436\u0430\u0441\u0442\u0438\u043D \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0435\u0442 \u0434\u0440\u0443\u0437\u0435\u0439 \u043A \u0441\u0442\u043E\u043B\u0443.",action:"\u041F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043E\u0440\u043C",label:"\u0421\u043E\u0431\u0430\u043A\u0430 \u0432 \u043F\u043E\u0432\u0430\u0440\u0441\u043A\u043E\u043C \u043A\u043E\u043B\u043F\u0430\u043A\u0435. \u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u043E\u0440\u043C."},{key:"mill",headline:"\u041C\u0435\u043B\u044C\u043D\u0438\u0446\u0430",accent:"\u0434\u043E\u0431\u0440\u044B\u0445 \u0434\u0435\u043B",text:"\u0421\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u043B\u0430\u043F\u043A\u0443 \u0438 \u0441\u043B\u0435\u0434\u0438\u0442\u0435 \u0437\u0430 \u0437\u0432\u0435\u0437\u0434\u043E\u0439. \u0421\u0435\u0440\u044B\u0435 \u043C\u0435\u0448\u043A\u0438 \u0443 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0431\u0443\u0434\u0443\u0442 \u043D\u0430\u043F\u043E\u043B\u043D\u044F\u0442\u044C\u0441\u044F \u043A\u043E\u0440\u043C\u043E\u043C.",ending:"\u0417\u0430\u043F\u0430\u0441 \u043A\u043E\u0440\u043C\u0430 \u0441\u043E\u0431\u0440\u0430\u043D. \u041A \u0424\u0440\u0435\u0437\u0438\u0438 \u043F\u043E \u043C\u043E\u0441\u0442\u0438\u043A\u0430\u043C \u0441\u043F\u0435\u0448\u0430\u0442 \u0421\u0430\u043D\u043D\u0438 \u0438 \u0414\u0436\u0430\u0441\u0442\u0438\u043D.",action:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0435\u0442\u0440\u0430",label:"\u041C\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u043D\u0430 \u043B\u0435\u0442\u0443\u0447\u0435\u043C \u043E\u0441\u0442\u0440\u043E\u0432\u0435. \u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0443\u0441\u043A\u043E\u0440\u0438\u0442\u044C \u0435\u0451 \u043A\u0440\u044B\u043B\u044C\u044F."}],lt=i=>document.querySelector(i),wl=i=>[...document.querySelectorAll(i)],Ai=lt("#stage"),ir=lt("#gift"),Tl=lt("#amount"),u_=lt("#help"),nh=matchMedia("(prefers-reduced-motion: reduce)"),hi=-1,ui,Ut=31500,ci=0,ih=0,Un=nh.matches,Sl=Mh(Ai,"food"),f_=bh(5e4,i=>{Ut=i,ui?.scrub(Ut/5e4),ho(Ut,!0),lt("#status").textContent="",lt("#help span").textContent=Ut===5e4?"\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043C\u043E \u0437\u0430\u043D\u043E\u0432\u043E":"\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u043A\u043E\u0440\u043C\u043E\u043C"});function rh(){let i=Math.max(0,co.findIndex(t=>t.key===location.hash.slice(1)));if(i===hi)return;hi=i;let e=co[hi];Sl.select(e.key),document.documentElement.dataset.view=e.key,lt("#headline").textContent=e.headline,lt("#accent").textContent=e.accent,lt("#play span").textContent=e.action,Ai.setAttribute("aria-label",e.label),wl("[data-variant]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.variant===e.key))),ui?.choose(hi),ed(ci)}rh();window.addEventListener("hashchange",rh);wl("[data-variant]").forEach(i=>i.addEventListener("click",()=>{location.hash=i.dataset.variant,rh()}));Ai.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})?ui=jf(Ai,hi,Un?Ut/5e4:0,Un,Sl):(Ai.hidden=!0,lt("#preview").hidden=!1,lt(".controls").hidden=!0,lt("#hint").textContent="\u0414\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebGL 2.");function El(i){Un=i;let e=Un?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E":"\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E";lt("#pause").title=e,lt("#pause").setAttribute("aria-label",e),lt("#pause-symbol").setAttribute("d",Un?"M7 5l11 7-11 7z":"M8 5v14m8-14v14"),ui?.pause(Un),Un&&ih&&ho(Ut,!0)}lt("#pause").onclick=()=>El(!Un);lt("#play").onclick=()=>{Un&&El(!1),ui?.play()};lt("#reset-view").onclick=()=>ui?.reset();nh.addEventListener("change",()=>El(nh.matches));El(Un);function ed(i){if(Ai.hidden){let n="./previews/"+qf(hi,i)+"?v=stages1",r=co[hi].key;Sl.illustration(i===5e4?h_[r]:r==="road"?["sanni","tolik"]:[r==="mill"?"freesia":"justin"]),lt("#preview").getAttribute("src")!==n&&(lt("#preview").src=n)}let e=co[hi],t=i===5e4?e.ending:e.text;lt("#story").textContent!==t&&(lt("#story").textContent=t),lt("#stock").textContent=Xf(i,co[hi].key==="kitchen"),lt("#remaining").textContent=i===5e4?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+nr(5e4-i)}function ho(i,e=!1,t=!1){cancelAnimationFrame(ih);let n=ci,r=performance.now(),s=o=>{let a=e||Un||Ai.hidden?1:Math.max(0,Math.min(1,(o-r)/(t?1050:570)));ci=a===1?i:n+Math.trunc((i-n)*(1-(1-a)**3)),lt("#total").textContent=nr(ci),lt("#percent").textContent=Wf(ci)+"%",ed(ci),f_(ci),lt(".fill").style.width=100*ci/5e4+"%",ui?.fill(ci/5e4),ih=a<1?requestAnimationFrame(s):0};s(r)}ho(Ut,Ai.hidden,!0);function sh(){let i=Gf(Tl.value,Ut);return wl("[data-amount]").forEach(e=>{e.disabled=Number(e.dataset.amount)>5e4-Ut,e.setAttribute("aria-pressed",String(Number(e.dataset.amount)===i))}),Tl.setAttribute("aria-invalid",String(i===null)),lt("#error").textContent=i===null?"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E "+nr(5e4-Ut)+".":"",lt("#confirm").textContent=i===null?"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C":"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C "+nr(i),lt("#confirm").disabled=i===null,i}function oh(i){Tl.value=i,sh()}Tl.addEventListener("input",sh);wl("[data-amount]").forEach(i=>i.onclick=()=>oh(i.dataset.amount));lt("#finish").onclick=()=>oh(5e4-Ut);lt("#close").onclick=()=>ir.close();ir.addEventListener("click",i=>{i.target===ir&&ir.close()});u_.onclick=()=>{if(Ut===5e4){Ut=31500,lt("#status").textContent="",lt("#help span").textContent="\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u043A\u043E\u0440\u043C\u043E\u043C",ui?.update(!1),ho(Ut);return}oh(Math.min(500,5e4-Ut)),lt("#finish").textContent="\u0412\u0441\u044F \u043E\u0441\u0442\u0430\u0432\u0448\u0430\u044F\u0441\u044F \u0441\u0443\u043C\u043C\u0430 \u2014 "+nr(5e4-Ut),ir.showModal()};lt("form").onsubmit=i=>{i.preventDefault();let e=sh();e===null||!ir.open||(Ut+=e,ir.close(),ho(Ut),ui?.update(),Sl.gift(e),lt("#status").textContent=Ut===5e4?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430! \u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0443\u0447\u0430\u0441\u0442\u0438\u0435.":"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0412 \u0434\u0435\u043C\u043E \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E "+nr(e)+".",Ut===5e4&&(lt("#help span").textContent="\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043C\u043E \u0437\u0430\u043D\u043E\u0432\u043E"))};})();
