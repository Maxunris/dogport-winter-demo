(()=>{var Ji={food:{road:["sanni","tolik","justin","freesia"],kitchen:["justin","sanni","tolik","freesia"],mill:["freesia","sanni","justin"]},kennels:{yard:["alfa","justin","sanni"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};var yd={road:["\u0421\u0430\u043D\u043D\u0438 \u0438 \u0422\u043E\u043B\u0438\u043A","\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u043C\u0438\u0441\u043A\u0430\u043C","842f49"],kitchen:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u0423\u0436\u0438\u043D \u0443 \u0448\u0435\u0444\u0430","833943"],mill:["\u0424\u0440\u0435\u0437\u0438\u044F","\u041D\u0430 \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0435","623776"],yard:["\u0410\u043B\u044C\u0444\u0430","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438","266675"],wood:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u041C\u043E\u0439 \u0442\u0451\u043F\u043B\u044B\u0439 \u0443\u0433\u043E\u043B\u043E\u043A","813744"],snow:["\u0421\u0430\u043D\u043D\u0438","\u041F\u043E\u0434 \u0441\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0441\u0438\u044F\u043D\u0438\u0435\u043C","235778"],garden:["\u0424\u0440\u0435\u0437\u0438\u044F","\u0412 \u0441\u0430\u0434\u0443 \u0443 \u0431\u0430\u0431\u043E\u0447\u0435\u043A","8d365b"],clinic:["\u0422\u043E\u043B\u0438\u043A","\u0421\u0435\u0440\u0434\u0446\u0435 \u0440\u044F\u0434\u043E\u043C","336272"],sky:["\u0410\u043B\u044C\u0444\u0430","\u041A\u0443\u0440\u0441 \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B","443486"]};function Md(i){let e=Array.from(i.trim().replace(/\s+/gu," ")).slice(0,18).join("");return e?e+", \u0441\u043F\u0430\u0441\u0438\u0431\u043E!":"\u041B\u043E\u0432\u0438 \u043B\u0430\u043F\u0443!"}function bd(i,e){let t=Math.min(1,Math.max(0,(e-.24)*2.8));i.save(),i.translate(360,1022),i.rotate(-.16);let n=1+.32*Math.sin(Math.PI*t);i.scale(n,n),i.globalAlpha=.12+.88*t,i.strokeStyle=i.fillStyle="#ffcb9c",i.lineWidth=3,i.beginPath(),i.arc(0,0,66,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(-26,12),i.bezierCurveTo(-7,-19,7,-19,26,12),i.bezierCurveTo(49,44,12,30,0,30),i.bezierCurveTo(-12,30,-49,44,-26,12),i.fill();for(let[r,s,o]of[[-32,-10,-.5],[-11,-28,-.16],[11,-28,.16],[32,-10,.5]])i.beginPath(),i.ellipse(r,s,9,13,o,0,Math.PI*2),i.fill();for(let r=0;r<10;r++)i.rotate(Math.PI/5),i.globalAlpha=Math.sin(Math.PI*t),i.beginPath(),i.moveTo(0,70+44*t),i.lineTo(0,76+78*t),i.stroke();i.restore()}function lh(i,e,t,n,r){let[s,o,a]=yd[e],l=i.createRadialGradient(360,580,80,360,600,720);l.addColorStop(0,"#"+a),l.addColorStop(.83,"#211b40"),l.addColorStop(1,"#14152c"),i.fillStyle=l,i.fillRect(0,0,720,1280),i.save();for(let h=0;h<72;h++){let u=(h*173+57)%717,f=(97*h+1278-r*12%1280+1280)%1280,d=Math.sin(r*2+h*51);i.globalAlpha=.5+d*.33,i.fillStyle="#ffebc0";let g=h%7===0?6+d*2:1+h%3;i.fillRect(u-g,f-1,g*2,2),i.fillRect(u-1,f-g,2,g*2)}i.restore();function c(h,u,f,d,g="Rubik",x=600){i.fillStyle=d,i.textAlign="center",i.font=x+" "+f+"px "+g+", sans-serif";let p=634/Math.max(1,i.measureText(h).width);p<1&&(i.font=x+" "+Math.floor(f*p)+"px "+g+", sans-serif"),i.fillText(h,360,u,640)}if(c("\u0414 \u041E \u0413 \u041F \u041E \u0420 \u0422",127,26,"#ffcb9c"),c(Md(t),244,86,"#fff7e6","Caveat",700),c(o,311,34,"#ffe7d7","Rubik",450),n?.width&&n.height){let h=n.naturalWidth||n.width,u=n.naturalHeight||n.height,f=Math.min(720/h,618/u),d=h*f,g=u*f;i.save(),i.roundRect&&(i.beginPath(),i.roundRect(360-d/2,634-g/2,d,g,34),i.clip()),i.drawImage(n,360-d/2,634-g/2,d,g),i.restore()}bd(i,r),c(s,1150,53,"#ffce99","Caveat",700),c("\u0414\u0435\u043C\u043E \u0441\u0431\u043E\u0440\u0430  \xB7  \u0411\u0435\u0437 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439",1222,25,"#f9eaf4","Rubik",450)}var ch=7e3;function Td(i){return["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp8","video/webm"].find(t=>i?.isTypeSupported?.(t))}function hh(i,e){let t=document.createElement("dialog");t.className="postcard",t.setAttribute("aria-labelledby","card-title"),t.innerHTML=`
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
    </div>`,document.body.append(t);let n=R=>t.querySelector(R),r=n("canvas"),s=r.getContext("2d",{alpha:!1}),o=n("input"),a=n(".record-card"),l=n("a"),c=n(".send-card"),h=n("small"),u=n(".save-card"),f=document.createElement("canvas"),d=f.getContext("2d"),g=r.captureStream&&Td(window.MediaRecorder),x=matchMedia("(prefers-reduced-motion: reduce)"),p,m,T,b,_,w,A,E,I,M;function y(R){if(!t.open||!R.width||!R.height)return;let F=performance.now();if(F-M<30)return;M=F;let B=Math.min(1,1080/R.width,1080/R.height),V=Math.round(R.width*B),K=Math.round(R.height*B);(f.width!==V||f.height!==K)&&(f.width=V,f.height=K),d.clearRect(0,0,V,K),d.drawImage(R,0,0,V,K),T=f}function S(R){let F=(T instanceof HTMLImageElement&&!T.naturalWidth?null:T)||(b?.naturalWidth?b:null);lh(s,p,o.value,F,x.matches?1:(R-E)/1e3),a.disabled=!F||!!w,u.disabled=!F||!!w}function L(R){t.open&&(R-I>36&&(S(R),I=R,w&&(h.textContent="\u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E \u0432\u0438\u0434\u0435\u043E \xB7 "+Math.max(1,Math.ceil((ch-R+E)/1e3))+" \u0441")),A=requestAnimationFrame(L))}function O(){_&&URL.revokeObjectURL(l.href),_=null,l.removeAttribute("href"),c.hidden=l.hidden=!0,a.hidden=!g,h.textContent=g?"\u0418\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435":"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443"}function z(){if(!w)return;let{recorder:R,stream:F,timer:B}=w;w=null,clearTimeout(B),R?.state==="recording"&&R.stop(),F.getTracks().forEach(V=>V.stop()),o.disabled=!1}function H(){z(),O(),h.textContent="\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443."}a.onclick=()=>{if(!(!g||w||!t.open)){O();try{let R=r.captureStream(24),F=w={stream:R},B=F.recorder=new MediaRecorder(R,{mimeType:g,videoBitsPerSecond:42e5}),V=[];B.ondataavailable=K=>{K.data.size&&V.push(K.data)},B.onerror=()=>{w===F&&H()},B.onstop=()=>{if(w!==F)return;if(!F.ended||!V.length){H();return}z();let K=g.split(";")[0],ae=K.split("/")[1];_=new File(V,["dogport",p].join("-")+"."+ae,{type:K}),l.href=URL.createObjectURL(_),l.download=_.name,l.hidden=!1,l.textContent="\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E \xB7 "+ae.toUpperCase(),a.hidden=!0,h.textContent="\u0413\u043E\u0442\u043E\u0432\u043E. \u0412\u0438\u0434\u0435\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",c.hidden=!navigator.canShare?.({files:[_]})},a.disabled=u.disabled=o.disabled=!0,E=performance.now(),m&&i.dispatchEvent(new Event("dogport-replay")),B.start(),S(E),F.timer=setTimeout(()=>{w===F&&B.state==="recording"&&(F.ended=!0,B.stop())},ch)}catch{H()}}},c.onclick=async()=>{if(_)try{await navigator.share({files:[_]})}catch(R){R.name!=="AbortError"&&(h.textContent="\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0444\u0430\u0439\u043B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.")}},u.onclick=()=>{S(performance.now()),r.toBlob(R=>{if(!R||!t.open)return;let F=document.createElement("a");F.href=URL.createObjectURL(R),F.download="dogport-"+p+".png",F.click(),setTimeout(()=>URL.revokeObjectURL(F.href),3e4)})},o.oninput=()=>{O(),S(performance.now())};let D=()=>{document.hidden&&w&&H()};function W(){cancelAnimationFrame(A),z(),O(),o.value="",document.removeEventListener("visibilitychange",D),f.width=f.height=1,T=b=null}return t.onclose=()=>{t.open||W()},n(".dismiss-card").onclick=()=>t.close(),t.onclick=R=>{if(R.target!==t)return;let F=t.getBoundingClientRect();(R.clientX<F.left||R.clientX>F.right||R.clientY<F.top||R.clientY>F.bottom)&&t.close()},{frame:y,open(R,F){W(),p=R,m=F,E=performance.now(),I=M=-1/0;let B=document.querySelector("canvas#fallback:not([hidden]),img#preview:not([hidden])");B&&(T=B),b=new Image,b.src="./dogs/"+Ji[e][R][0]+".webp",t.showModal(),document.addEventListener("visibilitychange",D),i.dispatchEvent(new Event("dogport-capture")),L(E)},close(){t.open&&t.close()}}}function wd(i,e,t){let n=t*t*(3-2*t),r=(i.x>e.x?-1:1)*Math.min(92,Math.abs(e.y-i.y)*.31);return{x:i.x+(e.x-i.x)*n+r*Math.sin(Math.PI*n),y:i.y+(e.y-i.y)*n-28*Math.sin(Math.PI*n)}}function Sd(i,e){if(!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches||!i.width)return;let t=e.parentElement.querySelector(".resident:not([hidden])"),n=(t||e).getBoundingClientRect(),r={x:i.x+i.width*.5,y:i.y+i.height*.5},s={x:n.x+n.width*.5,y:t?n.y-8:n.y+n.height*.74};if(!n.width||s.y<0)return;let o=document.createElement("div");o.className="gift-flight",o.setAttribute("aria-hidden","true"),document.body.append(o);for(let a=0;a<10;a++){let l=document.createElement("i");a||(l.innerHTML='<svg viewBox="0 0 34 31"><path fill="#ffda79" stroke="#fff5c8" stroke-width="1.8" d="M17 29C15 27 2 19 2 10Q2 3 10 2Q14 2 17 7Q20 2 24 2Q32 3 32 10C32 19 19 27 17 29Z"/></svg>'),o.append(l);let c=Array.from({length:29},(h,u)=>{let f=u/28,d=wd(r,s,f),g=Math.sin(Math.PI*f),x=a?Math.sin(a*17)*g*8:0;return{opacity:Math.min(f*10,1,(1-f)*6)*(a?1-a*.075:1),transform:"translate("+Math.round(d.x+x)+"px,"+Math.round(d.y)+"px) translate(-50%,-50%) scale("+(a?.25+g*.85:.65+g*.52)+")"}});l.animate(c,{duration:950,delay:a*24,fill:"both"})}setTimeout(()=>o.remove(),1250)}function uh(i,e){let t=document.getElementById("help"),n=t.closest(".fund"),r=document.createElement("div");r.className="scene-rewards",r.hidden=!0,r.innerHTML='<button type="button" class="play-ending">\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0444\u0438\u043D\u0430\u043B</button><button type="button" class="get-card">\u041C\u043E\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430</button>',t.before(r);let s=r.firstChild,o=r.lastChild,a,l=!1,c=!1,h,u,f=()=>{clearTimeout(h);let g=l&&!i.hidden;s.hidden=!g,o.hidden=!c,r.hidden=!g&&!c,n.classList.toggle("is-complete",l),l?t.before(r):t.after(r),t.hidden=g,g&&(h=setTimeout(()=>{t.hidden=!1},7200))};s.onclick=()=>{i.dispatchEvent(new Event("dogport-replay")),f()},o.onclick=()=>{u??(u=hh(i,e)),u.open(a,l)};let d;return t.addEventListener("click",()=>{d=t.getBoundingClientRect(),l&&(c=!1,o.hidden=!0)},!0),{select(g){a!==g&&(a=g,c=!1,u?.close(),f())},goal(g){l!==g&&(l=g,f())},gift(g){g>0&&(c=!0,f(),Sd(d||t.getBoundingClientRect(),i))},frame(g){u?.frame(g)}}}function fh(i){let e=i.closest(".visual,.art"),t=e.querySelector(".tools,.controls,#tools"),n=document.createElement("button");n.type="button",n.className="enlarge";let r=[document.querySelector("header"),...e.parentElement.children].filter(x=>x&&x!==e),s=new Set,o=document.createElement("div");o.className="zoom-tools",o.innerHTML='<strong></strong><div role="group" aria-label="\u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043D\u044B"></div>';let a=[1,1.3,1.65],l,c,h=1;function u(){l&&(l.zoom=h,l.updateProjectionMatrix(),c?.())}function f(x){h=x,o.querySelectorAll("button").forEach((p,m)=>p.setAttribute("aria-pressed",String(a[m]===h))),u()}for(let x of a){let p=document.createElement("button");p.type="button",p.textContent=x.toLocaleString("ru-RU")+"\xD7",p.addEventListener("click",()=>f(x)),o.lastElementChild.append(p)}e.prepend(o),e.querySelector("#home,#reset-view")?.addEventListener("click",()=>f(1));function d(x){let p=x?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443":"\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0446\u0435\u043D\u0443";n.setAttribute("aria-label",p),n.title=p,n.setAttribute("aria-expanded",String(x));let m=x?"M9 3v6H3M15 3v6h6M3 15h6v6M15 21v-6h6":"M9 3H3v6M15 3h6v6M3 15v6h6M15 21h6v-6";n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+m+'"/></svg>'}function g(){let x=e.classList.toggle("wide-scene");if(x){o.firstElementChild.textContent=document.querySelector("nav [aria-pressed=true]").textContent.trim(),f(1);for(let p of r)p.inert||(s.add(p),p.inert=!0)}else{for(let p of s)p.inert=!1;s.clear(),f(1)}d(x),n.focus({preventScroll:x})}return n.addEventListener("click",g),document.addEventListener("keydown",x=>{x.key==="Escape"&&e.classList.contains("wide-scene")&&!document.querySelector("dialog[open]")&&g()}),d(!1),t.append(n),(x,p)=>{l=x,c=p,l.zoom!==h&&u()}}var dh=[{slug:"sanni",id:"dca50498",name:"\u0421\u0430\u043D\u043D\u0438",who:"\u0421\u0430\u043D\u043D\u0438",model:4300,intro:"\u0414\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043B\u044E\u0434\u0438 \u0440\u044F\u0434\u043E\u043C",story:"\u0421\u0430\u043D\u043D\u0438 \u043F\u0440\u0438\u0432\u0435\u0437\u043B\u0438 \u0438\u0437 \u0411\u0430\u0448\u043A\u0438\u0440\u0438\u0438. \u0421\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u043E\u0431\u0430\u043A \u0435\u0451 \u043B\u0435\u0433\u043A\u043E \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E \u0433\u043E\u043B\u0443\u0431\u044B\u043C \u0433\u043B\u0430\u0437\u0430\u043C \u0438 \u0442\u0451\u043C\u043D\u043E\u0439 \u0448\u0430\u043F\u043E\u0447\u043A\u0435. \u041E\u043D\u0430 \u043B\u044E\u0431\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u0438 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044E \u043B\u044E\u0434\u0435\u0439.",post:4299,date:"17 \u043D\u043E\u044F\u0431\u0440\u044F 2026",focus:"50% 31%",wish:{label:"\u041A\u043E\u0440\u043C \u043D\u0430 \u043C\u0435\u0441\u044F\u0446",rub:2500,closed:!0}},{slug:"alfa",id:"dec8fc2a",name:"\u0410\u043B\u044C\u0444\u0430",who:"\u0410\u043B\u044C\u0444\u044B",model:2916,intro:"\u0412\u0441\u0435\u0433\u0434\u0430 \u0433\u043E\u0442\u043E\u0432 \u043A \u0438\u0433\u0440\u0435",story:"\u0410\u043B\u044C\u0444\u0430 \u043B\u044E\u0431\u0438\u0442 \u0431\u0435\u0433\u0430\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u043E\u043C. \u041D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D \u0432\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u0442\u043E\u0433\u043E, \u043A\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u043F\u043E\u0432\u043E\u0434\u043E\u043A. \u0421 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0441\u043E\u0431\u0430\u043A\u0430\u043C\u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u0441\u044F \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.",post:4360,date:"7 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"50% 46%",wish:{label:"\u0411\u0430\u043D\u043A\u0430 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:259,closed:!1}},{slug:"justin",id:"dad77ae7",name:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D",who:"\u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430",model:4271,intro:"\u0422\u043E\u0442, \u043A\u0442\u043E \u0443\u043C\u0435\u0435\u0442 \u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C",story:"\u0423 \u0414\u0436\u0430\u0441\u0442\u0438\u043D\u0430 \u043E\u0434\u043D\u043E \u0443\u0445\u043E \u0437\u0430\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E, \u0430 \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0432\u044C\u0451\u0442\u0441\u044F. \u041E\u043D \u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043E\u043C \u0443\u0447\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u043C\u0443 \u0438 \u0443\u0436\u0435 \u0443\u043C\u0435\u0435\u0442 \u043A\u0440\u0443\u0436\u0438\u0442\u044C\u0441\u044F \u0432 \u0442\u0430\u043D\u0446\u0435.",post:4378,date:"15 \u0434\u0435\u043A\u0430\u0431\u0440\u044F 2026",focus:"38% 38%",wish:{label:"\u0414\u0432\u0435 \u043C\u0438\u0441\u043A\u0438 \u0438\u0437 \u043D\u0435\u0440\u0436\u0430\u0432\u0435\u044E\u0449\u0435\u0439 \u0441\u0442\u0430\u043B\u0438",details:"\u041E\u0431\u044A\u0451\u043C \u043A\u0430\u0436\u0434\u043E\u0439 \u043C\u0438\u0441\u043A\u0438 \u043E\u0442 2 \u043B.",rub:1e3,closed:!1}},{slug:"tolik",id:"df4b4347",name:"\u0422\u043E\u043B\u0438\u043A",who:"\u0422\u043E\u043B\u0438\u043A\u0430",model:4175,intro:"\u0412 \u043F\u0440\u0438\u044E\u0442\u0435 \u0435\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u043C\u0438\u043A\u0440\u043E-\u043B\u0430\u0431\u0440\u0430\u0434\u043E\u0440\u043E\u043C",story:"\u0422\u043E\u043B\u0438\u043A\u0430 \u043D\u0430\u0448\u043B\u0438 \u043D\u0430 \u0434\u0430\u0447\u0430\u0445. \u0423 \u043D\u0435\u0433\u043E \u0433\u043B\u0430\u0434\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438. \u0412\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u044B \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u043E\u043D \u0440\u0430\u0434\u0443\u0435\u0442\u0441\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0435 \u0441 \u043B\u044E\u0434\u044C\u043C\u0438.",post:4211,date:"20 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026",focus:"49% 49%",wish:{label:"\u0428\u043B\u0435\u0439\u043A\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 M",rub:3600,closed:!0}},{slug:"freesia",id:"dcc97d5b",name:"\u0424\u0440\u0435\u0437\u0438\u044F",who:"\u0424\u0440\u0435\u0437\u0438\u0438",model:3474,intro:"\u0421\u0430\u043C\u0430 \u043D\u0430\u0448\u043B\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \u043A \u043F\u0440\u0438\u044E\u0442\u0443",story:"\u041E\u0434\u043D\u0430\u0436\u0434\u044B \u0437\u0438\u043C\u043E\u0439 \u0424\u0440\u0435\u0437\u0438\u044F \u0441\u0430\u043C\u0430 \u043F\u0440\u0438\u0448\u043B\u0430 \u043A \u0432\u043E\u0440\u043E\u0442\u0430\u043C \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430. \u041F\u043E \u0441\u043B\u043E\u0432\u0430\u043C \u0432\u043E\u043B\u043E\u043D\u0442\u0451\u0440\u043E\u0432, \u0441\u0442\u043E\u0438\u0442 \u0441 \u043D\u0435\u0439 \u0437\u0430\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C, \u0438 \u043E\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0432\u0438\u043B\u044F\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u043E\u043C \u0438 \u043B\u0430\u0441\u0442\u0438\u0442\u044C\u0441\u044F.",post:3474,date:"6 \u043C\u0430\u0440\u0442\u0430 2026",focus:"40% 30%",wish:{label:"\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0438\u0437 \u0433\u043E\u0432\u044F\u0436\u044C\u0435\u0433\u043E \u043B\u0451\u0433\u043A\u043E\u0433\u043E",rub:400,closed:!1}},{slug:"gelya",id:"dfac97cb",name:"\u0413\u0435\u043B\u044F",who:"\u0413\u0435\u043B\u0438",model:3478,intro:"\u041F\u043E\u0447\u0435\u0448\u0438\u0442\u0435 \u0437\u0430 \u0443\u0448\u043A\u043E\u043C. \u0418 \u0437\u0430 \u0432\u0442\u043E\u0440\u044B\u043C \u0442\u043E\u0436\u0435!",story:"\u0413\u0435\u043B\u044F \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0451 \u0433\u043B\u0430\u0434\u044F\u0442 \u0438 \u0447\u0435\u0448\u0443\u0442. \u041D\u0430 \u0437\u0438\u043C\u043D\u0435\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435 \u043E\u043D\u0430 \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u0437\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0432\u0443 \u0438 \u0431\u0435\u0436\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u043E\u0433\u0440\u0430\u0434\u044B.",post:3478,date:"10 \u043C\u0430\u0440\u0442\u0430 2026",focus:"35% 36%",wish:{label:"\u0414\u0432\u0435 \u0431\u0430\u043D\u043A\u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043C\u0430",rub:1040,closed:!1}}];var ml={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function ph(i,e,t){if(!ml[e]?.includes(t)||!/^[a-z]+$/.test(i))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+i+"/?from="+e+"-"+t}var mh=new WeakMap;function Ed(i,e,t){let n=i.length;if(n===0)return;let r=Math.min(e/n,e>530?96:77),s=r/2,o=n>=3||n===2&&Math.abs(i[0].x-i[1].x)<r&&Math.abs(i[0].y-i[1].y)<36,a=Math.min(t-19,Math.max(...i.map(c=>c.y)));o&&i.sort((c,h)=>c.x-h.x);let l=s;for(let[c,h]of i.entries()){let u=e-s-(o?r*(n-1-c):0);h.x=Math.round(Math.max(l,Math.min(u,h.x))),h.y=Math.round(Math.max(19,Math.min(t-19,o?a:h.y))),o&&(l=h.x+r)}}function gh(i,e){let t=fh(i),n=uh(i,e);mh.set(document.querySelector("#range"),n.goal);let r=document.createElement("div");r.className="residents",i.parentNode.append(r);let s=document.createElement("dialog");s.className="resident-card",s.setAttribute("aria-labelledby","dog-name"),s.innerHTML='<img alt=""><button type="button" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\xD7</button><section><h2 id="dog-name"></h2><p></p><small></small><a class="to-tail">\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A <span aria-hidden="true">\u2192</span></a></section>',document.body.append(s),s.querySelector("button").onclick=()=>s.close(),s.onclick=g=>{g.target===s&&s.close()};let o;if(e==="kennels"||e==="care"){let g=function(){let x=location.hash.slice(1);if(!ml[e].includes(x))return;let p=e==="kennels"?"view":"scene";document.querySelector("nav button[data-"+p+'="'+x+'"]')?.click()};queueMicrotask(g),window.addEventListener("hashchange",g)}function a(g){let x=s.querySelector("img");x.alt=g.name,x.style.objectPosition=g.focus,x.src="./dogs/"+g.slug+".webp",s.querySelector("h2").textContent=g.name,s.querySelector("p").textContent=g.story,s.querySelector("small").textContent="\u0418\u0437 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430 \u0414\u043E\u0433\u043F\u043E\u0440\u0442\u0430 \xB7 "+g.date+(e==="care"?". \u042D\u0442\u043E \u043F\u0440\u0438\u043C\u0435\u0440 \u0441\u0431\u043E\u0440\u0430. \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u0439 \u043E \u043B\u0435\u0447\u0435\u043D\u0438\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442.":"");let p=s.querySelector(".to-tail");p.href=ph(g.slug,e,o),p.setAttribute("aria-label","\u041C\u043E\u0439 \u0445\u0432\u043E\u0441\u0442\u0438\u043A \xB7 "+g.name),s.showModal()}let l=[],c=0,h=0,u=()=>{c=r.clientWidth,h=r.clientHeight};new ResizeObserver(u).observe(r);function f(g){o=g,n.select(g),r.replaceChildren(),u(),l=Ji[e][g].map((x,p)=>{let m=dh.find(b=>b.slug===x),T=document.createElement("button");return T.hidden=p>=(g==="road"?2:1),T.type="button",T.className="resident",T.textContent=m.name,T.dataset.dog=m.id,T.setAttribute("aria-haspopup","dialog"),T.setAttribute("aria-label",m.name+" \u2014 \u0444\u043E\u0442\u043E \u0438 \u0438\u0441\u0442\u043E\u0440\u0438\u044F"),T.onclick=()=>a(m),r.append(T),{slug:x,b:T}})}function d(g,x,p){t(x,p);for(let m of l){if(m.pet=null,g.traverse(T=>{T.userData.resident===m.slug&&(m.pet=T)}),!m.pet)throw Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C "+m.slug);m.pos=m.pet.position.clone()}return r.classList.add("projected"),()=>{let m=[];for(let{pet:T,b,pos:_}of l){let w=!0;for(let E=T;E;E=E.parent)if(!E.visible){w=!1;break}_.set(0,T.userData.labelY??0,.24).applyMatrix4(T.matrixWorld).project(x);let A=Math.abs(_.x)>1.05||Math.abs(_.y)>1.12;if(!w||A){b.hidden=!0;continue}b.hidden=!1,m.push({b,x:(1+_.x)*c/2,y:(1-_.y)*h/2+21})}Ed(m,c,h);for(let{b:T,x:b,y:_}of m)T.style.transform="translate3d("+b+"px,"+_+"px,0) translate(-50%,-50%)"}}return{select:f,bind:d,gift:n.gift,frame:n.frame}}function xh(i,e){let t=document.querySelector("#range");return t.max=i,t.oninput=()=>e(t.valueAsNumber),n=>{t.value=n,mh.get(t)?.(n===i),t.setAttribute("aria-valuetext",n.toLocaleString("ru-RU")+" \u20BD \u0438\u0437 "+i.toLocaleString("ru-RU")+" \u20BD")}}function _h(i,e){if(!/^\d+$/.test(i.trim()))return 0;let t=Number(i);return t>0&&t<=25e3-e?t:0}function vh(i){return Math.floor(100*i/25e3)}function $i(i,e){return Math.max(0,Math.min(1,(i*24-e*25e3)/25e3))}var gl,yh=0;async function Ad(i,e){let{width:t,height:n}=i,r=document.createElement("canvas");r.width=t,r.height=n;let s=r.getContext("2d",{willReadFrequently:!0}),[o,a,l,c]=await Promise.all(["","-index","-color","-full"].map(async f=>{let d=new Image;return d.src="./"+e+f+".png",await d.decode(),s.clearRect(0,0,t,n),s.drawImage(d,0,0),s.getImageData(0,0,t,n)})),h=Array.from({length:24},()=>[]);for(let f=0;f<a.data.length;f+=4)a.data[f]&&h[a.data[f]-1].push(f);let u=s.createImageData(t,n);return u.data.set(o.data),f=>{h.forEach((d,g)=>{let x=$i(f,g);for(let p of d)for(let m=p;m<p+3;m++)u.data[m]=o.data[m]*(1-x)+l.data[m]*x}),i.getContext("2d").putImageData(f===25e3?c:u,0,0)}}async function Mh(i,e,t){let n=++yh;gl?.name!==e&&(gl={name:e,ready:Ad(i,e)});let r=await gl.ready;n===yh&&r(t)}var iu=0,ic=1,ru=2;var rc=1,ta=2,Un=3,Xn=0,jt=1,Wt=2,Jn=0,Ri=1,zs=2,sc=3,oc=4,su=5,ci=100,ou=101,au=102,lu=103,cu=104,hu=200,uu=201,fu=202,du=203,Ao=204,Co=205,pu=206,mu=207,gu=208,xu=209,_u=210,vu=211,yu=212,Mu=213,bu=214,na=0,ia=1,ra=2,Ii=3,sa=4,oa=5,aa=6,la=7,ca=0,Tu=1,wu=2,$n=0,Su=1,Eu=2,Au=3,Cu=4,Ru=5,Iu=6,Pu=7,ql="attached",Lu="detached",ac=300,Bi=301,ki=302,ha=303,ua=304,Vs=306,mr=1e3,li=1001,Ro=1002,tn=1003,Du=1004;var Hs=1005;var Sn=1006,fa=1007;var gi=1008;var Rn=1009,lc=1010,cc=1011,Lr=1012,da=1013,xi=1014,gn=1015,Dr=1016,pa=1017,ma=1018,Ur=1020,hc=35902,uc=35899,fc=1021,dc=1022,cn=1023,gr=1026,Nr=1027,ga=1028,xa=1029,pc=1030,_a=1031;var va=1033,Gs=33776,Ws=33777,Xs=33778,qs=33779,ya=35840,Ma=35841,ba=35842,Ta=35843,wa=36196,Sa=37492,Ea=37496,Aa=37808,Ca=37809,Ra=37810,Ia=37811,Pa=37812,La=37813,Da=37814,Ua=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,ka=37820,za=37821,Va=36492,Ha=36494,Ga=36495,Wa=36283,Xa=36284,qa=36285,Ya=36286;var os=2300,Io=2301,Eo=2302,Yl=2400,Zl=2401,Jl=2402;var Uu=3200,Nu=3201;var Za=0,Fu=1,Kn="",Ht="srgb",Pi="srgb-linear",as="linear",gt="srgb";var Ai=7680;var $l=519,Ou=512,Bu=513,ku=514,mc=515,zu=516,Vu=517,Hu=518,Gu=519,Po=35044,zi=35048;var gc="300 es",Tn=2e3,ls=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,ns=Math.PI/180,xr=180/Math.PI;function wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function Cd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Rd(i,e,t){return i!==e?(t-i)/(e-i):0}function is(i,e,t){return(1-t)*i+t*e}function Id(i,e,t,n){return is(i,e,1-Math.exp(-t*n))}function Pd(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Od(i){i!==void 0&&(bh=i);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(i){return i*ns}function kd(i){return i*xr}function zd(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tt={DEG2RAD:ns,RAD2DEG:xr,generateUUID:wn,clamp:rt,euclideanModulo:xc,mapLinear:Cd,inverseLerp:Rd,lerp:is,damp:Id,pingpong:Pd,smoothstep:Ld,smootherstep:Dd,randInt:Ud,randFloat:Nd,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:zd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Hd,setQuaternionFromProperEuler:Gd,normalize:mt,denormalize:bn},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,T=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let w=Math.sqrt(b),A=Math.atan2(w,m*T);p=Math.sin(p*A)/w,a=Math.sin(a*A)/w}let _=a*T;if(l=l*p+f*_,c=c*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new k,Th=new En,et=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=r[0],p=r[3],m=r[6],T=r[1],b=r[4],_=r[7],w=r[2],A=r[5],E=r[8];return s[0]=o*x+a*T+l*w,s[3]=o*p+a*b+l*A,s[6]=o*m+a*_+l*E,s[1]=c*x+h*T+u*w,s[4]=c*p+h*b+u*A,s[7]=c*m+h*_+u*E,s[2]=f*x+d*T+g*w,s[5]=f*p+d*b+g*A,s[8]=f*m+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new et;function _c(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=cs("canvas");return i.style.display="block",i}var wh={};function _r(i){i in wh||(wh[i]=!0,console.warn(i))}function Xu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Sh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?as:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:as,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Sh,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var lt=Wd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=cs("canvas")),Ki.width=e.width,Ki.height=e.height;let r=Ki.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vl(r[o].image)):s.push(vl(r[o]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qd=0,yl=new k,Bt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,r=li,s=Sn,o=gi,a=cn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=wn(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=ac;Bt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,w=(m+1)/2,A=(h+f)/4,E=(u+x)/4,I=(g+p)/4;return b>_&&b>w?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=E/n):_>w?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=I/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=E/s,r=I/s),this.set(n,r,s,t),this}let T=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Bt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),eo.subVectors(this.max,Xr),ji.subVectors(e.a,Xr),Qi.subVectors(e.b,Xr),er.subVectors(e.c,Xr),ni.subVectors(Qi,ji),ii.subVectors(er,Qi),Ti.subVectors(ji,er);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ti.z,Ti.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ti.z,0,-Ti.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ti.y,Ti.x,0];return!Ml(t,ji,Qi,er,eo)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,ji,Qi,er,eo))?!1:(to.crossVectors(ni,ii),t=[to.x,to.y,to.z],Ml(t,ji,Qi,er,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new k,new k,new k,new k,new k,new k,new k,new k],vn=new k,Qs=new An,ji=new k,Qi=new k,er=new k,ni=new k,ii=new k,Ti=new k,Xr=new k,eo=new k,to=new k,wi=new k;function Ml(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){wi.fromArray(i,s);let a=r.x*Math.abs(wi.x)+r.y*Math.abs(wi.y)+r.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yd=new An,qr=new k,bl=new k,pn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(bl)),this.expandByPoint(qr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bn=new k,Tl=new k,no=new k,ri=new k,wl=new k,io=new k,Sl=new k,us=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tl.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Tl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(no),a=ri.dot(this.direction),l=-ri.dot(no),c=ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Tl).addScaledVector(no,f),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),r=Bn.dot(Bn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,r,s){wl.subVectors(t,e),io.subVectors(n,e),Sl.crossVectors(wl,io);let o=this.direction.dot(Sl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);let l=a*this.direction.dot(io.crossVectors(ri,io));if(l<0)return null;let c=a*this.direction.dot(wl.cross(ri));if(c<0||l+c>o)return null;let h=-a*ri.dot(Sl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),s=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),ro.crossVectors(sn,si),r[0]=si.x,r[4]=ro.x,r[8]=sn.x,r[1]=si.y,r[5]=ro.y,r[9]=sn.y,r[2]=si.z,r[6]=ro.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],T=n[3],b=n[7],_=n[11],w=n[15],A=r[0],E=r[4],I=r[8],M=r[12],y=r[1],S=r[5],L=r[9],O=r[13],z=r[2],H=r[6],D=r[10],W=r[14],R=r[3],F=r[7],B=r[11],V=r[15];return s[0]=o*A+a*y+l*z+c*R,s[4]=o*E+a*S+l*H+c*F,s[8]=o*I+a*L+l*D+c*B,s[12]=o*M+a*O+l*W+c*V,s[1]=h*A+u*y+f*z+d*R,s[5]=h*E+u*S+f*H+d*F,s[9]=h*I+u*L+f*D+d*B,s[13]=h*M+u*O+f*W+d*V,s[2]=g*A+x*y+p*z+m*R,s[6]=g*E+x*S+p*H+m*F,s[10]=g*I+x*L+p*D+m*B,s[14]=g*M+x*O+p*W+m*V,s[3]=T*A+b*y+_*z+w*R,s[7]=T*E+b*S+_*H+w*F,s[11]=T*I+b*L+_*D+w*B,s[15]=T*M+b*O+_*W+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+p*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],T=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,b=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,w=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,A=t*T+n*b+r*_+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=T*E,e[1]=(x*f*s-u*p*s-x*r*d+n*p*d+u*r*m-n*f*m)*E,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*m+n*l*m)*E,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*E,e[4]=b*E,e[5]=(h*p*s-g*f*s+g*r*d-t*p*d-h*r*m+t*f*m)*E,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*E,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*d+t*l*d)*E,e[8]=_*E,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*m-t*u*m)*E,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*E,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=w*E,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*p+t*u*p)*E,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*p-t*a*p)*E,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,x=o*h,p=o*u,m=a*u,T=l*c,b=l*h,_=l*u,w=n.x,A=n.y,E=n.z;return r[0]=(1-(x+m))*w,r[1]=(d+_)*w,r[2]=(g-b)*w,r[3]=0,r[4]=(d-_)*A,r[5]=(1-(f+m))*A,r[6]=(p+T)*A,r[7]=0,r[8]=(g+b)*E,r[9]=(p-T)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),a=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],yn.copy(this);let c=1/s,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Tn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Tn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ls)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Tn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ls)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new k,yn=new it,Zd=new k(0,0,0),Jd=new k(1,1,1),si=new k,ro=new k,sn=new k,Ah=new it,Ch=new En,mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,Rh=new k,nr=new En,kn=new it,so=new k,Yr=new k,Kd=new k,jd=new En,Ih=new k(1,0,0),Ph=new k(0,1,0),Lh=new k(0,0,1),Dh={type:"added"},Qd={type:"removed"},ir={type:"childadded",child:null},El={type:"childremoved",child:null},bt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new mn,n=new En,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new et}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Yr,so,this.up):kn.lookAt(so,Yr,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(kn),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};bt.DEFAULT_UP=new k(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new k,zn=new k,Al=new k,Vn=new k,rr=new k,sr=new k,Uh=new k,Cl=new k,Rl=new k,Il=new k,Pl=new ht,Ll=new ht,Dl=new ht,Hn=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mn.subVectors(e,t),r.cross(Mn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Mn.subVectors(r,t),zn.subVectors(n,t),Al.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot(zn),l=Mn.dot(Al),c=zn.dot(zn),h=zn.dot(Al),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pl,s.x),o.addScaledVector(Ll,s.y),o.addScaledVector(Dl,s.z),o}static isFrontFacing(e,t,n,r){return Mn.subVectors(n,t),zn.subVectors(e,t),Mn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Mn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;rr.subVectors(r,n),sr.subVectors(s,n),Cl.subVectors(e,n);let l=rr.dot(Cl),c=sr.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,r);let h=rr.dot(Rl),u=sr.dot(Rl);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(rr,o);Il.subVectors(e,s);let d=rr.dot(Il),g=sr.dot(Il);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(sr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Uh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Uh,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(rr,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var v=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=xc(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ul(o,s,e+1/3),this.g=Ul(o,s,e),this.b=Ul(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return lt.workingToColorSpace(qt.copy(this),e),Math.round(rt(qt.r*255,0,255))*65536+Math.round(rt(qt.g*255,0,255))*256+Math.round(rt(qt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(qt.copy(this),t);let n=qt.r,r=qt.g,s=qt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Ht){lt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,r=qt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(oo);let n=is(oi.h,oo.h,t),r=is(oi.s,oo.s,t),s=is(oi.l,oo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new v;v.NAMES=qu;var ep=0,Dn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ri,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new v(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new v(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new k,ao=new Ee,tp=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Po,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Po&&(e.usage=this.usage),e}};var Li=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ds=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},np=0,dn=new it,Nl=new bt,or=new k,on=new An,Zr=new An,Ot=new k,Lt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_c(e)?ds:Li)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(on.min,Zr.min),on.expandByPoint(Ot),Ot.addVectors(on.max,Zr.max),on.expandByPoint(Ot)):(on.expandByPoint(Zr.min),on.expandByPoint(Zr.max))}on.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ot.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ot));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),Ot.add(or)),r=Math.max(r,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new k,l[I]=new k;let c=new k,h=new k,u=new k,f=new Ee,d=new Ee,g=new Ee,x=new k,p=new k;function m(I,M,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[I].add(x),a[M].add(x),a[y].add(x),l[I].add(p),l[M].add(p),l[y].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,M=T.length;I<M;++I){let y=T[I],S=y.start,L=y.count;for(let O=S,z=S+L;O<z;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new k,_=new k,w=new k,A=new k;function E(I){w.fromBufferAttribute(r,I),A.copy(w);let M=a[I];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(A,M);let S=_.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,S)}for(let I=0,M=T.length;I<M;++I){let y=T[I],S=y.start,L=y.count;for(let O=S,z=S+L;O<z;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Pt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new it,Si=new us,lo=new pn,Fh=new k,co=new k,ho=new k,uo=new k,Fl=new k,fo=new k,Oh=new k,po=new k,Gt=class extends bt{constructor(e=new Lt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Fl.fromBufferAttribute(u,e),o?fo.addScaledVector(Fl,h):fo.addScaledVector(Fl.sub(t),h))}t.add(fo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),Si.copy(e.ray).recast(e.near),!(lo.containsPoint(Si.origin)===!1&&(Si.intersectSphere(lo,Fh)===null||Si.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Nh.copy(s).invert(),Si.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],T=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=T,w=b;_<w;_+=3){let A=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);r=mo(this,m,e,n,c,h,u,A,E,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let T=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);r=mo(this,o,e,n,c,h,u,T,b,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],T=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=T,w=b;_<w;_+=3){let A=_,E=_+1,I=_+2;r=mo(this,m,e,n,c,h,u,A,E,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let T=p,b=p+1,_=p+2;r=mo(this,o,e,n,c,h,u,T,b,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function ip(i,e,t,n,r,s,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Xn,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,co),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);let h=ip(i,e,t,n,co,ho,uo,Oh);if(h){let u=new k;Hn.getBarycoord(Oh,co,ho,uo,u),r&&(h.uv=Hn.getInterpolatedAttribute(r,a,l,c,u,new Ee)),s&&(h.uv1=Hn.getInterpolatedAttribute(s,a,l,c,u,new Ee)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Hn.getNormal(co,ho,uo,f.normal),h.face=f,h.barycoord=u}return h}var ui=class i extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(x,p,m,T,b,_,w,A,E,I,M){let y=_/E,S=w/I,L=_/2,O=w/2,z=A/2,H=E+1,D=I+1,W=0,R=0,F=new k;for(let B=0;B<D;B++){let V=B*S-O;for(let K=0;K<H;K++){let ae=K*y-L;F[x]=ae*T,F[p]=V*b,F[m]=z,c.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[m]=A>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/E),u.push(1-B/I),W+=1}}for(let B=0;B<I;B++)for(let V=0;V<E;V++){let K=f+V+H*B,ae=f+V+H*(B+1),ie=f+(V+1)+H*(B+1),xe=f+(V+1)+H*B;l.push(K,ae,xe),l.push(ae,ie,xe),R+=6}a.addGroup(d,R,M),d+=R,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let r in n)e[r]=n[r]}return e}function rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Yu={clone:Vi,merge:Yt},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ps=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new k,Bh=new Ee,kh=new Ee,Kt=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,kh),t.subVectors(kh,Bh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ns*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,lr=1,No=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(ar,lr,e,t);r.layers=this.layers,this.add(r);let s=new Kt(ar,lr,e,t);s.layers=this.layers,this.add(s);let o=new Kt(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(ar,lr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(ar,lr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(ar,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ms=class extends Bt{constructor(e=[],t=Bi,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ms(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ui(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Jn});s.uniforms.tEquirect.value=t;let o=new Gt(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Sn),new No(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Gn=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var gs=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Po,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new k,Mr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},br=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new v(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cr,Jr=new k,hr=new k,ur=new k,fr=new Ee,$r=new Ee,Zu=new it,go=new k,Kr=new k,xo=new k,zh=new Ee,Ol=new Ee,Vh=new Ee,_s=class extends bt{constructor(e=new br){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xs(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Mr(n,3,0,!1)),cr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=cr,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Zu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;_o(go.set(-.5,-.5,0),ur,o,hr,r,s),_o(Kr.set(.5,-.5,0),ur,o,hr,r,s),_o(xo.set(.5,.5,0),ur,o,hr,r,s),zh.set(0,0),Ol.set(1,0),Vh.set(1,1);let a=e.ray.intersectTriangle(go,Kr,xo,!1,Jr);if(a===null&&(_o(Kr.set(-.5,.5,0),ur,o,hr,r,s),Ol.set(0,1),a=e.ray.intersectTriangle(go,xo,Kr,!1,Jr),a===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:Hn.getInterpolation(Jr,go,Kr,xo,zh,Ol,Vh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _o(i,e,t,n,r,s){fr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?($r.x=s*fr.x-r*fr.y,$r.y=r*fr.x+s*fr.y):$r.copy(fr),i.copy(e),i.x+=$r.x,i.y+=$r.y,i.applyMatrix4(Zu)}var Hh=new k,Gh=new ht,Wh=new ht,lp=new k,Xh=new it,vo=new k,Bl=new pn,qh=new it,kl=new us,vs=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ql,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bl.copy(this.boundingSphere),Bl.applyMatrix4(r),e.ray.intersectsSphere(Bl)!==!1&&(qh.copy(r).invert(),kl.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Gh.fromBufferAttribute(r.attributes.skinIndex,e),Wh.fromBufferAttribute(r.attributes.skinWeight,e),Hh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Wh.getComponent(s);if(o!==0){let a=Gh.getComponent(s);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lp.copy(Hh).applyMatrix4(Xh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Di=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends Bt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=tn,h=tn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new it,cp=new it,ys=class i{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:cp;Yh.multiplyMatrices(a,t[s]),Yh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,cn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Di),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Tr=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new it,Zh=new it,yo=[],Jh=new An,hp=new it,jr=new Gt,Qr=new pn,wr=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Jh.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Qr.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,dr),Zh.multiplyMatrices(n,dr),jr.matrixWorld=Zh,jr.raycast(e,yo);for(let o=0,a=yo.length;o<a;o++){let l=yo[o];l.instanceId=s,l.object=this,t.push(l)}yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(r*this.count),r,this.count,ga,gn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zl=new k,up=new k,fp=new et,Pn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zl.subVectors(n,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fp.getNormalMatrix(e),r=this.coplanarPoint(zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new pn,dp=new Ee(.5,.5),Mo=new k,Sr=class{constructor(e=new Pn,t=new Pn,n=new Pn,r=new Pn,s=new Pn,o=new Pn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],p=s[10],m=s[11],T=s[12],b=s[13],_=s[14],w=s[15];if(r[0].setComponents(c-o,d-h,m-g,w-T).normalize(),r[1].setComponents(c+o,d+h,m+g,w+T).normalize(),r[2].setComponents(c+a,d+u,m+x,w+b).normalize(),r[3].setComponents(c-a,d-u,m-x,w-b).normalize(),n)r[4].setComponents(l,f,p,_).normalize(),r[5].setComponents(c-l,d-f,m-p,w-_).normalize();else if(r[4].setComponents(c-l,d-f,m-p,w-_).normalize(),t===Tn)r[5].setComponents(c+l,d+f,m+p,w+_).normalize();else if(t===ls)r[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=dp.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Mo.x=r.normal.x>0?e.max.x:e.min.x,Mo.y=r.normal.y>0?e.max.y:e.min.y,Mo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ms=class extends Bt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends Bt{constructor(e,t,n=xi,r,s,o,a=tn,l=tn,c,h=gr,u=1){if(h!==gr&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ts=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ws=class i extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function T(){let _=new k,w=new k,A=0,E=(t-e)/n;for(let I=0;I<=s;I++){let M=[],y=I/s,S=y*(t-e)+e;for(let L=0;L<=r;L++){let O=L/r,z=O*l+a,H=Math.sin(z),D=Math.cos(z);w.x=S*H,w.y=-y*n+p,w.z=S*D,u.push(w.x,w.y,w.z),_.set(H,E,D).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-y),M.push(g++)}x.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let y=x[M][I],S=x[M+1][I],L=x[M+1][I+1],O=x[M][I+1];(e>0||M!==0)&&(h.push(y,S,O),A+=3),(t>0||M!==s-1)&&(h.push(S,L,O),A+=3)}c.addGroup(m,A,0),m+=A}function b(_){let w=g,A=new Ee,E=new k,I=0,M=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;let S=g;for(let L=0;L<=r;L++){let z=L/r*l+a,H=Math.cos(z),D=Math.sin(z);E.x=M*D,E.y=p*y,E.z=M*H,u.push(E.x,E.y,E.z),f.push(0,y,0),A.x=H*.5+.5,A.y=D*.5*y+.5,d.push(A.x,A.y),g++}for(let L=0;L<r;L++){let O=w+L,z=S+L;_===!0?h.push(z,z+1,O):h.push(z+1,z,O),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,l=new it;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends an{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends Er{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var bo=new k,Vl=new yc,Hl=new yc,Gl=new yc,fi=class extends an{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(bo.subVectors(r[0],r[1]).add(r[0]),c=bo);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(bo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Vl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),Hl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Gl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Hl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Vl.calc(l),Hl.calc(l),Gl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function pp(i,e){let t=1-i;return t*t*e}function mp(i,e){return 2*(1-i)*i*e}function gp(i,e){return i*i*e}function rs(i,e,t,n){return pp(i,e)+mp(i,t)+gp(i,n)}function xp(i,e){let t=1-i;return t*t*t*e}function _p(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function ss(i,e,t,n,r){return xp(i,e)+_p(i,t)+vp(i,n)+yp(i,r)}var Ss=class extends an{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ss(e,r.x,s.x,o.x,a.x),ss(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends an{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ss(e,r.x,s.x,o.x,a.x),ss(e,r.y,s.y,o.y,a.y),ss(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Es=class extends an{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends an{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends an{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rs(e,r.x,s.x,o.x),rs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends an{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(rs(e,r.x,s.x,o.x),rs(e,r.y,s.y,o.y),rs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set($h(a,l.x,c.x,h.x,u.x),$h(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:fi,CubicBezierCurve:Ss,CubicBezierCurve3:Bo,EllipseCurve:Er,LineCurve:Es,LineCurve3:ko,QuadraticBezierCurve:As,QuadraticBezierCurve3:Cs,SplineCurve:Rs}),Vo=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new zo[r.type]().fromJSON(r))}return this}},Is=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Es(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new As(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ss(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Er(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends Is{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Is().fromJSON(r))}return this}};function Mp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ju(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Ep(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ps(s,o,t,a,l,c,0),o}function Ju(i,e,t,n,r){let s;if(r===Op(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Kh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Kh(o/n|0,i[o],i[o+1],s);return s&&Ar(s,s.next)&&(Ds(s),s=s.next),s}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||At(t.prev,t,t.next)===0)){if(Ds(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ps(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Pp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Tp(i,n,r,s):bp(i)){e.push(l.i,i.i,c.i),Ds(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wp(Ni(i),e),Ps(i,e,t,n,r,s,2)):o===2&&Sp(i,e,t,n,r,s):Ps(Ni(i),e,t,n,r,s,1);break}}}function bp(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ts(r,a,s,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(At(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),p=Math.max(h,u,f),m=Kl(d,g,e,t,n),T=Kl(x,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=T;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&ts(a,h,l,u,c,f,b.x,b.y)&&At(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==r&&_!==o&&ts(a,h,l,u,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&ts(a,h,l,u,c,f,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==r&&_!==o&&ts(a,h,l,u,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ar(n,r)&&Ku(n,t,t.next,r)&&Ls(n,r)&&Ls(r,n)&&(e.push(n.i,t.i,r.i),Ds(t),Ds(t.next),t=i=r),t=t.next}while(t!==i);return Ni(t)}function Sp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Up(o,a)){let l=ju(o,a);o=Ni(o,o.next),l=Ni(l,l.next),Ps(o,e,t,n,r,s,0),Ps(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Ep(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Ju(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Dp(c))}r.sort(Ap);for(let s=0;s<r.length;s++)t=Cp(r[s],t);return t}function Ap(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Cp(i,e){let t=Rp(i,e);if(!t)return e;let n=ju(t,i);return Ni(n,n.next),Ni(t,t.next)}function Rp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$u(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Ls(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ip(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ip(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Pp(i,e,t,n){let r=i;do r.z===0&&(r.z=Kl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Lp(r)}function Lp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Kl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $u(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ts(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&$u(i,e,t,n,r,s,o,a)}function Up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Np(i,e)&&(Ls(i,e)&&Ls(e,i)&&Fp(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Ar(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function Ku(i,e,t,n){let r=wo(At(i,e,t)),s=wo(At(i,e,n)),o=wo(At(t,n,i)),a=wo(At(t,n,e));return!!(r!==s&&o!==a||r===0&&To(i,t,e)||s===0&&To(i,n,e)||o===0&&To(t,i,n)||a===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function Np(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ku(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ls(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function Fp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ju(i,e){let t=jl(i.i,i.x,i.y),n=jl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Kh(i,e,t,n){let r=jl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Op(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Ql=class{static triangulate(e,t,n=2){return Mp(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];jh(e),Qh(n,e);let o=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Qh(n,t[l]);let a=Ql.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function jh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var di=class i extends Lt{constructor(e=new Yn([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Bp,b,_=!1,w,A,E,I;m&&(b=m.getSpacedPoints(h),_=!0,f=!1,w=m.computeFrenetFrames(h,!1),A=new k,E=new k,I=new k),f||(p=0,d=0,g=0,x=0);let M=a.extractPoints(c),y=M.shape,S=M.holes;if(!Ci.isClockWise(y)){y=y.reverse();for(let le=0,G=S.length;le<G;le++){let te=S[le];Ci.isClockWise(te)&&(S[le]=te.reverse())}}function O(le){let te=10000000000000001e-36,Q=le[0];for(let pe=1;pe<=le.length;pe++){let he=pe%le.length,me=le[he],Ye=me.x-Q.x,Ge=me.y-Q.y,N=Ye*Ye+Ge*Ge,C=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(Q.x),Math.abs(Q.y)),J=te*C*C;if(N<=J){le.splice(he,1),pe--;continue}Q=me}}O(y),S.forEach(O);let z=S.length,H=y;for(let le=0;le<z;le++){let G=S[le];y=y.concat(G)}function D(le,G,te){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(G,te)}let W=y.length;function R(le,G,te){let Q,pe,he,me=le.x-G.x,Ye=le.y-G.y,Ge=te.x-le.x,N=te.y-le.y,C=me*me+Ye*Ye,J=me*N-Ye*Ge;if(Math.abs(J)>Number.EPSILON){let se=Math.sqrt(C),de=Math.sqrt(Ge*Ge+N*N),oe=G.x-Ye/se,Oe=G.y+me/se,Te=te.x-N/de,Be=te.y+Ge/de,Ve=((Te-oe)*N-(Be-Oe)*Ge)/(me*N-Ye*Ge);Q=oe+me*Ve-le.x,pe=Oe+Ye*Ve-le.y;let ye=Q*Q+pe*pe;if(ye<=2)return new Ee(Q,pe);he=Math.sqrt(ye/2)}else{let se=!1;me>Number.EPSILON?Ge>Number.EPSILON&&(se=!0):me<-Number.EPSILON?Ge<-Number.EPSILON&&(se=!0):Math.sign(Ye)===Math.sign(N)&&(se=!0),se?(Q=-Ye,pe=me,he=Math.sqrt(C)):(Q=me,pe=Ye,he=Math.sqrt(C/2))}return new Ee(Q/he,pe/he)}let F=[];for(let le=0,G=H.length,te=G-1,Q=le+1;le<G;le++,te++,Q++)te===G&&(te=0),Q===G&&(Q=0),F[le]=R(H[le],H[te],H[Q]);let B=[],V,K=F.concat();for(let le=0,G=z;le<G;le++){let te=S[le];V=[];for(let Q=0,pe=te.length,he=pe-1,me=Q+1;Q<pe;Q++,he++,me++)he===pe&&(he=0),me===pe&&(me=0),V[Q]=R(te[Q],te[he],te[me]);B.push(V),K=K.concat(V)}let ae;if(p===0)ae=Ci.triangulateShape(H,S);else{let le=[],G=[];for(let te=0;te<p;te++){let Q=te/p,pe=d*Math.cos(Q*Math.PI/2),he=g*Math.sin(Q*Math.PI/2)+x;for(let me=0,Ye=H.length;me<Ye;me++){let Ge=D(H[me],F[me],he);ge(Ge.x,Ge.y,-pe),Q===0&&le.push(Ge)}for(let me=0,Ye=z;me<Ye;me++){let Ge=S[me];V=B[me];let N=[];for(let C=0,J=Ge.length;C<J;C++){let se=D(Ge[C],V[C],he);ge(se.x,se.y,-pe),Q===0&&N.push(se)}Q===0&&G.push(N)}}ae=Ci.triangulateShape(le,G)}let ie=ae.length,xe=g+x;for(let le=0;le<W;le++){let G=f?D(y[le],K[le],xe):y[le];_?(E.copy(w.normals[0]).multiplyScalar(G.x),A.copy(w.binormals[0]).multiplyScalar(G.y),I.copy(b[0]).add(E).add(A),ge(I.x,I.y,I.z)):ge(G.x,G.y,0)}for(let le=1;le<=h;le++)for(let G=0;G<W;G++){let te=f?D(y[G],K[G],xe):y[G];_?(E.copy(w.normals[le]).multiplyScalar(te.x),A.copy(w.binormals[le]).multiplyScalar(te.y),I.copy(b[le]).add(E).add(A),ge(I.x,I.y,I.z)):ge(te.x,te.y,u/h*le)}for(let le=p-1;le>=0;le--){let G=le/p,te=d*Math.cos(G*Math.PI/2),Q=g*Math.sin(G*Math.PI/2)+x;for(let pe=0,he=H.length;pe<he;pe++){let me=D(H[pe],F[pe],Q);ge(me.x,me.y,u+te)}for(let pe=0,he=S.length;pe<he;pe++){let me=S[pe];V=B[pe];for(let Ye=0,Ge=me.length;Ye<Ge;Ye++){let N=D(me[Ye],V[Ye],Q);_?ge(N.x,N.y+b[h-1].y,b[h-1].x+te):ge(N.x,N.y,u+te)}}}Z(),$();function Z(){let le=r.length/3;if(f){let G=0,te=W*G;for(let Q=0;Q<ie;Q++){let pe=ae[Q];ce(pe[2]+te,pe[1]+te,pe[0]+te)}G=h+p*2,te=W*G;for(let Q=0;Q<ie;Q++){let pe=ae[Q];ce(pe[0]+te,pe[1]+te,pe[2]+te)}}else{for(let G=0;G<ie;G++){let te=ae[G];ce(te[2],te[1],te[0])}for(let G=0;G<ie;G++){let te=ae[G];ce(te[0]+W*h,te[1]+W*h,te[2]+W*h)}}n.addGroup(le,r.length/3-le,0)}function $(){let le=r.length/3,G=0;ue(H,G),G+=H.length;for(let te=0,Q=S.length;te<Q;te++){let pe=S[te];ue(pe,G),G+=pe.length}n.addGroup(le,r.length/3-le,1)}function ue(le,G){let te=le.length;for(;--te>=0;){let Q=te,pe=te-1;pe<0&&(pe=le.length-1);for(let he=0,me=h+p*2;he<me;he++){let Ye=W*he,Ge=W*(he+1),N=G+Q+Ye,C=G+pe+Ye,J=G+pe+Ge,se=G+Q+Ge;_e(N,C,J,se)}}}function ge(le,G,te){l.push(le),l.push(G),l.push(te)}function ce(le,G,te){j(le),j(G),j(te);let Q=r.length/3,pe=T.generateTopUV(n,r,Q-3,Q-2,Q-1);U(pe[0]),U(pe[1]),U(pe[2])}function _e(le,G,te,Q){j(le),j(G),j(Q),j(G),j(te),j(Q);let pe=r.length/3,he=T.generateSideWallUV(n,r,pe-6,pe-3,pe-2,pe-1);U(he[0]),U(he[1]),U(he[3]),U(he[1]),U(he[2]),U(he[3])}function j(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function U(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new zo[r.type]().fromJSON(r)),new i(n,e.options)}},Bp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new Ee(s,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],x=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(f,1-g),new Ee(x,1-m)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(d,1-g),new Ee(p,1-m)]}};function kp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Us=class i extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let T=m*f-o;for(let b=0;b<c;b++){let _=b*u-s;g.push(_,-T,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<a;T++){let b=T+c*m,_=T+c*(m+1),w=T+1+c*(m+1),A=T+1+c*m;d.push(b,_,A),d.push(_,w,A)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class i extends Lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let T=[],b=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+_,1-b),T.push(c++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let b=h[m][T+1],_=h[m][T],w=h[m+1][T],A=h[m+1][T+1];(m!==0||o>0)&&d.push(b,_,A),(m!==n-1||l<Math.PI)&&d.push(_,w,A)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ns=class i extends Lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,T=(r+1)*d+g;o.push(x,p,T),o.push(p,m,T)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fs=class i extends Lt{constructor(e=new Cs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ee,h=new k,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){for(let b=0;b<t;b++)p(b);p(s===!1?t:0),T(),m()}function p(b){h=e.getPointAt(b/t,h);let _=o.normals[b],w=o.binormals[b];for(let A=0;A<=r;A++){let E=A/r*Math.PI*2,I=Math.sin(E),M=-Math.cos(E);l.x=M*_.x+I*w.x,l.y=M*_.y+I*w.y,l.z=M*_.z+I*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let _=1;_<=r;_++){let w=(r+1)*(b-1)+(_-1),A=(r+1)*b+(_-1),E=(r+1)*b+_,I=(r+1)*(b-1)+_;g.push(w,A,I),g.push(A,E,I)}}function T(){for(let b=0;b<=t;b++)for(let _=0;_<=r;_++)c.x=b/t,c.y=_/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Zn=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new v(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new v(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Rr=class extends Dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new v(16777215),this.specular=new v(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new v(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ho=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:s=e,a=2*t-n;break;case Jl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case Jl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,T=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let w=0;w!==a;++w)s[w]=m*o[h+w]+T*o[c+w]+b*o[l+w]+_*o[u+w];return s}},Xo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},qo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&zp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Eo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Io;var pi=class extends ln{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=os;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName="color";var Zo=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},Os=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends ln{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=os;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qu=new Ko,jo=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new v(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bs=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new v(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wl=new it,eu=new k,tu=new k,Qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nu=new it,es=new k,Xl=new k,ec=class extends Qo{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),es.setFromMatrixPosition(e.matrixWorld),n.position.copy(es),Xl.copy(n.position),Xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xl),n.updateMatrixWorld(),r.makeTranslation(-es.x,-es.y,-es.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu,n.coordinateSystem,n.reversedDepth)}},ks=class extends Ir{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oi=class extends ps{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tc=class extends Qo{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ea=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mc="\\[\\]\\.:\\/",Vp=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",Hp="[^"+Mc.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",bc),Wp=/(WCOD+)?/.source.replace("WCOD",Hp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Yp=new RegExp("^"+Gp+Wp+Xp+qp+"$"),Zp=["material","materials","bones","map"],nc=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(e){let t=Yp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Zp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=nc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);function Tc(i,e,t,n){let r=Jp(n);switch(t){case fc:return i*e;case ga:return i*e/r.components*r.byteLength;case xa:return i*e/r.components*r.byteLength;case pc:return i*e*2/r.components*r.byteLength;case _a:return i*e*2/r.components*r.byteLength;case dc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case va:return i*e*4/r.components*r.byteLength;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Ta:return Math.max(i,16)*Math.max(e,8)/4;case ya:case ba:return Math.max(i,8)*Math.max(e,8)/2;case wa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Va:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jp(i){switch(i){case Rn:case lc:return{byteLength:1,components:1};case Lr:case cc:case Dr:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case xi:case da:case gn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function e0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,A1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:r0,alphatest_fragment:s0,alphatest_pars_fragment:o0,aomap_fragment:a0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:v0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:b0,color_vertex:T0,common:w0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:E0,displacementmap_pars_vertex:A0,displacementmap_vertex:C0,emissivemap_fragment:R0,emissivemap_pars_fragment:I0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:U0,envmap_pars_fragment:N0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:k0,fog_fragment:z0,fog_pars_fragment:V0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:$0,lights_phong_pars_fragment:K0,lights_physical_fragment:j0,lights_physical_pars_fragment:Q0,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:fm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:_m,normal_fragment_maps:vm,normal_pars_fragment:ym,normal_pars_vertex:Mm,normal_vertex:bm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Am,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Im,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:km,skinbase_vertex:zm,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:$m,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:r1,cube_frag:s1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:l1,distanceRGBA_frag:c1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:_1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:b1,meshphong_frag:T1,meshphysical_vert:w1,meshphysical_frag:S1,meshtoon_vert:E1,meshtoon_frag:A1,points_vert:C1,points_frag:R1,shadow_vert:I1,shadow_frag:P1,sprite_vert:L1,sprite_frag:D1},Re={common:{diffuse:{value:new v(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new v(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new v(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new v(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Nn={basic:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new v(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Yt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new v(0)},specular:{value:new v(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Yt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new v(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Yt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new v(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Yt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Yt([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Yt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Yt([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Yt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Yt([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Yt([Re.common,Re.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Yt([Re.lights,Re.fog,{color:{value:new v(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Nn.physical={uniforms:Yt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new v(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new v(0)},specularColor:{value:new v(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ja={r:0,b:0,g:0},Hi=new mn,U1=new it;function N1(i,e,t,n,r,s,o){let a=new v(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,w=g(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===Vs)?(h===void 0&&(h=new Gt(new ui(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Vi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Hi.copy(_.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Hi)),h.material.toneMapped=lt.getTransfer(w.colorSpace)!==gt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Gt(new Us(2,2),new Cn({name:"BackgroundMaterial",uniforms:Vi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(w.colorSpace)!==gt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Ja,vc(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:p,dispose:T}}function F1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,S,L,O,z){let H=!1,D=u(O,L,S);s!==D&&(s=D,c(s.object)),H=d(y,O,L,z),H&&g(y,O,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(y,S,L,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,L){let O=L.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let H=z[S.id];H===void 0&&(H={},z[S.id]=H);let D=H[O];return D===void 0&&(D=f(l()),H[O]=D),D}function f(y){let S=[],L=[],O=[];for(let z=0;z<t;z++)S[z]=0,L[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:L,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,S,L,O){let z=s.attributes,H=S.attributes,D=0,W=L.getAttributes();for(let R in W)if(W[R].location>=0){let B=z[R],V=H[R];if(V===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;D++}return s.attributesNum!==D||s.index!==O}function g(y,S,L,O){let z={},H=S.attributes,D=0,W=L.getAttributes();for(let R in W)if(W[R].location>=0){let B=H[R];B===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(B=y.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),z[R]=V,D++}s.attributes=z,s.attributesNum=D,s.index=O}function x(){let y=s.newAttributes;for(let S=0,L=y.length;S<L;S++)y[S]=0}function p(y){m(y,0)}function m(y,S){let L=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;L[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),z[y]!==S&&(i.vertexAttribDivisor(y,S),z[y]=S)}function T(){let y=s.newAttributes,S=s.enabledAttributes;for(let L=0,O=S.length;L<O;L++)S[L]!==y[L]&&(i.disableVertexAttribArray(L),S[L]=0)}function b(y,S,L,O,z,H,D){D===!0?i.vertexAttribIPointer(y,S,L,z,H):i.vertexAttribPointer(y,S,L,O,z,H)}function _(y,S,L,O){x();let z=O.attributes,H=L.getAttributes(),D=S.defaultAttributeValues;for(let W in H){let R=H[W];if(R.location>=0){let F=z[W];if(F===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),F!==void 0){let B=F.normalized,V=F.itemSize,K=e.get(F);if(K===void 0)continue;let ae=K.buffer,ie=K.type,xe=K.bytesPerElement,Z=ie===i.INT||ie===i.UNSIGNED_INT||F.gpuType===da;if(F.isInterleavedBufferAttribute){let $=F.data,ue=$.stride,ge=F.offset;if($.isInstancedInterleavedBuffer){for(let ce=0;ce<R.locationSize;ce++)m(R.location+ce,$.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<R.locationSize;ce++)p(R.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ce=0;ce<R.locationSize;ce++)b(R.location+ce,V/R.locationSize,ie,B,ue*xe,(ge+V/R.locationSize*ce)*xe,Z)}else{if(F.isInstancedBufferAttribute){for(let $=0;$<R.locationSize;$++)m(R.location+$,F.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let $=0;$<R.locationSize;$++)p(R.location+$);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let $=0;$<R.locationSize;$++)b(R.location+$,V/R.locationSize,ie,B,V*xe,V/R.locationSize*$*xe,Z)}}else if(D!==void 0){let B=D[W];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(R.location,B);break;case 3:i.vertexAttrib3fv(R.location,B);break;case 4:i.vertexAttrib4fv(R.location,B);break;default:i.vertexAttrib1fv(R.location,B)}}}}T()}function w(){I();for(let y in n){let S=n[y];for(let L in S){let O=S[L];for(let z in O)h(O[z].object),delete O[z];delete S[L]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let L in S){let O=S[L];for(let z in O)h(O[z].object),delete O[z];delete S[L]}delete n[y.id]}function E(y){for(let S in n){let L=n[S];if(L[y.id]===void 0)continue;let O=L[y.id];for(let z in O)h(O[z].object),delete O[z];delete L[y.id]}}function I(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:T}}function O1(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function k1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Pn,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let T=s?0:n,b=T*4,_=m.clippingState||null;l.value=_,_=h(g,f,b,d);for(let w=0;w!==b;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(T,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function z1(i){let e=new WeakMap;function t(o,a){return a===ha?o.mapping=Bi:a===ua&&(o.mapping=ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===ua)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Or=4,ef=[.125,.215,.35,.446,.526,.582],Xi=20,wc=new Oi,tf=new v,Sc=null,Ec=0,Ac=0,Cc=!1,Wi=(1+Math.sqrt(5))/2,Fr=1/Wi,nf=[new k(-Wi,Fr,0),new k(Wi,Fr,0),new k(-Fr,0,Wi),new k(Fr,0,Wi),new k(0,Wi,-Fr),new k(0,Wi,Fr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],V1=new k,ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=V1}=s;Sc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,Ec,Ac),this._renderer.xr.enabled=Cc,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Dr,format:cn,colorSpace:Pi,depthBuffer:!1},r=rf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(s)),this._blurMaterial=G1(s,e,t)}return r}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,n,r,s){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(tf),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new hi({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),p=new Gt(new ui,x),m=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,m=!0):(x.color.copy(tf),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let w=this._cubeSize;$a(r,_*w,b>2?w:0,w,w),u.setRenderTarget(r),m&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Bi||e.mapping===ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;$a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nf[(r-s-1)%nf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),x=s/g,p=isFinite(s)?1+Math.floor(h*x):Xi;p>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);let m=[],T=0;for(let E=0;E<Xi;++E){let I=E/x,M=Math.exp(-I*I/2);m.push(M),E===0?T+=M:E<p&&(T+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/T;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let _=this._sizeLods[r],w=3*_*(r>b-Or?r-b+Or:0),A=4*(this._cubeSize-_);$a(t,w,A,3*_,2*_),l.setRenderTarget(t),l.render(u,wc)}};function H1(i){let e=[],t=[],n=[],r=i,s=i-Or+1+ef.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Or?l=ef[o-i+Or-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,T=new Float32Array(x*g*d),b=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,I=A>2?0:-1,M=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];T.set(M,x*g*A),b.set(f,p*g*A);let y=[A,A,A,A,A,A];_.set(y,m*g*A)}let w=new Lt;w.setAttribute("position",new Pt(T,x)),w.setAttribute("uv",new Pt(b,p)),w.setAttribute("faceIndex",new Pt(_,m)),e.push(w),r>Or&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rf(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function G1(i,e,t){let n=new Float32Array(Xi),r=new k(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sf(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function of(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ha||l===ua,h=l===Bi||l===ki;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ja(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new ja(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function q1(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let b=0,_=T.length;b<_;b+=3){let w=T[b+0],A=T[b+1],E=T[b+2];f.push(w,A,A,E,E,w)}}else if(g!==void 0){let T=g.array;x=g.version;for(let b=0,_=T.length/3-1;b<_;b+=3){let w=b+0,A=b+1,E=b+2;f.push(w,A,A,E,E,w)}}else return;let p=new(_c(f)?ds:Li)(f,1);p.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Y1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let m=0;for(let T=0;T<g;T++)m+=d[T]*x[T];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function J1(i,e,t){let n=new WeakMap,r=new ht;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*w*4*u),E=new hs(A,_,w,u);E.type=gn,E.needsUpdate=!0;let I=b*4;for(let y=0;y<u;y++){let S=p[y],L=m[y],O=T[y],z=_*w*4*y;for(let H=0;H<S.count;H++){let D=H*I;d===!0&&(r.fromBufferAttribute(S,H),A[z+D+0]=r.x,A[z+D+1]=r.y,A[z+D+2]=r.z,A[z+D+3]=0),g===!0&&(r.fromBufferAttribute(L,H),A[z+D+4]=r.x,A[z+D+5]=r.y,A[z+D+6]=r.z,A[z+D+7]=0),x===!0&&(r.fromBufferAttribute(O,H),A[z+D+8]=r.x,A[z+D+9]=r.y,A[z+D+10]=r.z,A[z+D+11]=O.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Ee(_,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function $1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Sf=new Bt,af=new bs(1,1),Ef=new hs,Af=new Uo,Cf=new ms,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=lf[r];if(s===void 0&&(s=new Float32Array(r),lf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),Ft(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),Ft(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),Ft(t,n)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(af.compareFunction=mc,s=af):s=Sf,t.setTexture2D(e||s,r)}function dg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Af,r)}function pg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Cf,r)}function mg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ef,r)}function gg(i){switch(i){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function xg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function vg(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function yg(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Mg(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bg(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tg(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wg(i,e){i.uniform1iv(this.addr,e)}function Sg(i,e){i.uniform2iv(this.addr,e)}function Eg(i,e){i.uniform3iv(this.addr,e)}function Ag(i,e){i.uniform4iv(this.addr,e)}function Cg(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Pg(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Sf,s[o])}function Dg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Af,s[o])}function Ug(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Cf,s[o])}function Ng(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ef,s[o])}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return yg;case 35674:return Mg;case 35675:return bg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}var Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fg(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function df(i,e){i.seq.push(e),i.map[e.id]=e}function Og(i,e,t){let n=i.name,r=n.length;for(Rc.lastIndex=0;;){let s=Rc.exec(n),o=Rc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){df(t,c===void 0?new Ic(a,i,e):new Pc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Lc(a),df(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Og(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bg=37297,kg=0;function zg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mf=new et;function Vg(i){lt._getMatrix(mf,lt.workingColorSpace,i);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case as:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zg(i.getShaderSource(e),a)}else return s}function Hg(i,e){let t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gg(i,e){let t;switch(e){case Su:t="Linear";break;case Eu:t="Reinhard";break;case Au:t="Cineon";break;case Cu:t="ACESFilmic";break;case Iu:t="AgX";break;case Pu:t="Neutral";break;case Ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new k;function Wg(){lt.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ys(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(Zg,$g)}var Jg=new Map;function $g(i,e){let t=nt[e];if(t===void 0){let n=Jg.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dc(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(Kg,jg)}function jg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ta?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case ki:e="ENVMAP_TYPE_CUBE";break;case Vs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ca:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case wu:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qg(t),c=ex(t),h=tx(t),u=nx(t),f=ix(t),d=Xg(t),g=qg(s),x=r.createProgram(),p,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(p=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?nt.tonemapping_pars_fragment:"",t.toneMapping!==$n?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Hg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Dc(o),o=xf(o,t),o=_f(o,t),a=Dc(a),a=xf(a,t),a=_f(a,t),o=vf(o),a=vf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=T+p+o,_=T+m+a,w=pf(r,r.VERTEX_SHADER,b),A=pf(r,r.FRAGMENT_SHADER,_);r.attachShader(x,w),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(w)||"",z=r.getShaderInfoLog(A)||"",H=L.trim(),D=O.trim(),W=z.trim(),R=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,A);else{let B=gf(r,w,"vertex"),V=gf(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+B+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(D===""||W==="")&&(F=!1);F&&(S.diagnostics={runnable:R,programLog:H,vertexShader:{log:D,prefix:p},fragmentShader:{log:W,prefix:m}})}r.deleteShader(w),r.deleteShader(A),I=new Br(r,x),M=Yg(r,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Bg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var sx=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nc(e),t.set(e,n)),n}},Nc=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,r,s,o){let a=new fs,l=new Uc,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,S,L,O){let z=L.fog,H=O.geometry,D=M.isMeshStandardMaterial?L.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),R=W&&W.mapping===Vs?W.image.height:null,F=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let B=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,V=B!==void 0?B.length:0,K=0;H.morphAttributes.position!==void 0&&(K=1),H.morphAttributes.normal!==void 0&&(K=2),H.morphAttributes.color!==void 0&&(K=3);let ae,ie,xe,Z;if(F){let pt=Nn[F];ae=pt.vertexShader,ie=pt.fragmentShader}else ae=M.vertexShader,ie=M.fragmentShader,l.update(M),xe=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let $=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),ge=O.isInstancedMesh===!0,ce=O.isBatchedMesh===!0,_e=!!M.map,j=!!M.matcap,U=!!W,le=!!M.aoMap,G=!!M.lightMap,te=!!M.bumpMap,Q=!!M.normalMap,pe=!!M.displacementMap,he=!!M.emissiveMap,me=!!M.metalnessMap,Ye=!!M.roughnessMap,Ge=M.anisotropy>0,N=M.clearcoat>0,C=M.dispersion>0,J=M.iridescence>0,se=M.sheen>0,de=M.transmission>0,oe=Ge&&!!M.anisotropyMap,Oe=N&&!!M.clearcoatMap,Te=N&&!!M.clearcoatNormalMap,Be=N&&!!M.clearcoatRoughnessMap,Ve=J&&!!M.iridescenceMap,ye=J&&!!M.iridescenceThicknessMap,Le=se&&!!M.sheenColorMap,Je=se&&!!M.sheenRoughnessMap,We=!!M.specularMap,Ie=!!M.specularColorMap,tt=!!M.specularIntensityMap,X=de&&!!M.transmissionMap,we=de&&!!M.thicknessMap,Ae=!!M.gradientMap,ke=!!M.alphaMap,Me=M.alphaTest>0,fe=!!M.alphaHash,He=!!M.extensions,Qe=$n;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let vt={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:ie,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ce,batchingColor:ce&&O._colorsTexture!==null,instancing:ge,instancingColor:ge&&O.instanceColor!==null,instancingMorph:ge&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Pi,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:j,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:R,aoMap:le,lightMap:G,bumpMap:te,normalMap:Q,displacementMap:f&&pe,emissiveMap:he,normalMapObjectSpace:Q&&M.normalMapType===Fu,normalMapTangentSpace:Q&&M.normalMapType===Za,metalnessMap:me,roughnessMap:Ye,anisotropy:Ge,anisotropyMap:oe,clearcoat:N,clearcoatMap:Oe,clearcoatNormalMap:Te,clearcoatRoughnessMap:Be,dispersion:C,iridescence:J,iridescenceMap:Ve,iridescenceThicknessMap:ye,sheen:se,sheenColorMap:Le,sheenRoughnessMap:Je,specularMap:We,specularColorMap:Ie,specularIntensityMap:tt,transmission:de,transmissionMap:X,thicknessMap:we,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===Ri&&M.alphaToCoverage===!1,alphaMap:ke,alphaTest:Me,alphaHash:fe,combine:M.combine,mapUv:_e&&x(M.map.channel),aoMapUv:le&&x(M.aoMap.channel),lightMapUv:G&&x(M.lightMap.channel),bumpMapUv:te&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:pe&&x(M.displacementMap.channel),emissiveMapUv:he&&x(M.emissiveMap.channel),metalnessMapUv:me&&x(M.metalnessMap.channel),roughnessMapUv:Ye&&x(M.roughnessMap.channel),anisotropyMapUv:oe&&x(M.anisotropyMap.channel),clearcoatMapUv:Oe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Je&&x(M.sheenRoughnessMap.channel),specularMapUv:We&&x(M.specularMap.channel),specularColorMapUv:Ie&&x(M.specularColorMap.channel),specularIntensityMapUv:tt&&x(M.specularIntensityMap.channel),transmissionMapUv:X&&x(M.transmissionMap.channel),thicknessMapUv:we&&x(M.thicknessMap.channel),alphaMapUv:ke&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Q||Ge),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(_e||ke),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:O.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function m(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)y.push(S),y.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(T(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],S;if(y){let L=Nn[y];S=Yu.clone(L.uniforms)}else S=M.uniforms;return S}function w(M,y){let S;for(let L=0,O=h.length;L<O;L++){let z=h[L];if(z.cacheKey===y){S=z,++S.usedTimes;break}}return S===void 0&&(S=new rx(i,y,M,s),h.push(S)),S}function A(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:I}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(f||Mf),r.length>1&&r.sort(f||Mf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function cx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new bf,i.set(n,[o])):r>=s.length?(o=new bf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new v};break;case"SpotLight":t={position:new k,direction:new k,color:new v,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new v,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new v,groundColor:new v};break;case"RectAreaLight":t={color:new v,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,T=0,b=0,_=0,w=0,A=0,E=0;c.sort(dx);for(let M=0,y=c.length;M<y;M++){let S=c[M],L=S.color,O=S.intensity,z=S.distance,H=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=L.r*O,u+=L.g*O,f+=L.b*O;else if(S.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(S.sh.coefficients[D],O);E++}else if(S.isDirectionalLight){let D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let W=S.shadow,R=t.get(S);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=S.shadow.matrix,T++}n.directional[d]=D,d++}else if(S.isSpotLight){let D=e.get(S);D.position.setFromMatrixPosition(S.matrixWorld),D.color.copy(L).multiplyScalar(O),D.distance=z,D.coneCos=Math.cos(S.angle),D.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),D.decay=S.decay,n.spot[x]=D;let W=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,W.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[x]=W.matrix,S.castShadow){let R=t.get(S);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,n.spotShadow[x]=R,n.spotShadowMap[x]=H,_++}x++}else if(S.isRectAreaLight){let D=e.get(S);D.color.copy(L).multiplyScalar(O),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=D,p++}else if(S.isPointLight){let D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),D.distance=S.distance,D.decay=S.decay,S.castShadow){let W=S.shadow,R=t.get(S);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,R.shadowCameraNear=W.camera.near,R.shadowCameraFar=W.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=S.shadow.matrix,b++}n.point[g]=D,g++}else if(S.isHemisphereLight){let D=e.get(S);D.skyColor.copy(S.color).multiplyScalar(O),D.groundColor.copy(S.groundColor).multiplyScalar(O),n.hemi[m]=D,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=E,n.version=fx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let b=c[m];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Tf(i){let e=new px(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Tf(i),e.set(r,[a])):s>=o.length?(a=new Tf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function _x(i,e,t){let n=new Sr,r=new Ee,s=new Ee,o=new ht,a=new Ho({depthPacking:Nu}),l=new Go,c={},h=t.maxTextureSize,u={[Xn]:jt,[jt]:Xn,[Wt]:Wt},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let m=this.type;this.render=function(A,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Jn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=m!==Un&&this.type===Un,z=m===Un&&this.type!==Un;for(let H=0,D=A.length;H<D;H++){let W=A[H],R=W.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let F=R.getFrameExtents();if(r.multiply(F),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/F.x),r.x=s.x*F.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/F.y),r.y=s.y*F.y,R.mapSize.y=s.y)),R.map===null||O===!0||z===!0){let V=this.type!==Un?{minFilter:tn,magFilter:tn}:{};R.map!==null&&R.map.dispose(),R.map=new Ln(r.x,r.y,V),R.map.texture.name=W.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let B=R.getViewportCount();for(let V=0;V<B;V++){let K=R.getViewport(V);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(o),R.updateMatrices(W,V),n=R.getFrustum(),_(E,I,R.camera,W,this.type)}R.isPointLightShadow!==!0&&this.type===Un&&T(R,I),R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,y,S)};function T(A,E){let I=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,I,d,x,null)}function b(A,E,I,M){let y=null,S=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)y=S;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=y.uuid,O=E.uuid,z=c[L];z===void 0&&(z={},c[L]=z);let H=z[O];H===void 0&&(H=y.clone(),z[O]=H,E.addEventListener("dispose",w)),y=H}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Un?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=I}return y}function _(A,E,I,M,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let O=e.update(A),z=A.material;if(Array.isArray(z)){let H=O.groups;for(let D=0,W=H.length;D<W;D++){let R=H[D],F=z[R.materialIndex];if(F&&F.visible){let B=b(A,F,M,y);A.onBeforeShadow(i,A,E,I,O,B,R),i.renderBufferDirect(I,null,O,B,A,R),A.onAfterShadow(i,A,E,I,O,B,R)}}}else if(z.visible){let H=b(A,z,M,y);A.onBeforeShadow(i,A,E,I,O,H,null),i.renderBufferDirect(I,null,O,H,A,null),A.onAfterShadow(i,A,E,I,O,H,null)}}let L=A.children;for(let O=0,z=L.length;O<z;O++)_(L[O],E,I,M,y)}function w(A){A.target.removeEventListener("dispose",w);for(let I in c){let M=c[I],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var vx={[na]:ia,[ra]:aa,[sa]:la,[Ii]:oa,[ia]:na,[aa]:ra,[la]:sa,[oa]:Ii};function yx(i,e){function t(){let X=!1,we=new ht,Ae=null,ke=new ht(0,0,0,0);return{setMask:function(Me){Ae!==Me&&!X&&(i.colorMask(Me,Me,Me,Me),Ae=Me)},setLocked:function(Me){X=Me},setClear:function(Me,fe,He,Qe,vt){vt===!0&&(Me*=Qe,fe*=Qe,He*=Qe),we.set(Me,fe,He,Qe),ke.equals(we)===!1&&(i.clearColor(Me,fe,He,Qe),ke.copy(we))},reset:function(){X=!1,Ae=null,ke.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,Ae=null,ke=null,Me=null;return{setReversed:function(fe){if(we!==fe){let He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),we=fe;let Qe=Me;Me=null,this.setClear(Qe)}},getReversed:function(){return we},setTest:function(fe){fe?$(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(fe){Ae!==fe&&!X&&(i.depthMask(fe),Ae=fe)},setFunc:function(fe){if(we&&(fe=vx[fe]),ke!==fe){switch(fe){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=fe}},setLocked:function(fe){X=fe},setClear:function(fe){Me!==fe&&(we&&(fe=1-fe),i.clearDepth(fe),Me=fe)},reset:function(){X=!1,Ae=null,ke=null,Me=null,we=!1}}}function r(){let X=!1,we=null,Ae=null,ke=null,Me=null,fe=null,He=null,Qe=null,vt=null;return{setTest:function(pt){X||(pt?$(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(pt){we!==pt&&!X&&(i.stencilMask(pt),we=pt)},setFunc:function(pt,Fn,In){(Ae!==pt||ke!==Fn||Me!==In)&&(i.stencilFunc(pt,Fn,In),Ae=pt,ke=Fn,Me=In)},setOp:function(pt,Fn,In){(fe!==pt||He!==Fn||Qe!==In)&&(i.stencilOp(pt,Fn,In),fe=pt,He=Fn,Qe=In)},setLocked:function(pt){X=pt},setClear:function(pt){vt!==pt&&(i.clearStencil(pt),vt=pt)},reset:function(){X=!1,we=null,Ae=null,ke=null,Me=null,fe=null,He=null,Qe=null,vt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,T=null,b=null,_=null,w=null,A=null,E=new v(0,0,0),I=0,M=!1,y=null,S=null,L=null,O=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=W>=1):R.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=W>=2);let F=null,B={},V=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),ae=new ht().fromArray(V),ie=new ht().fromArray(K);function xe(X,we,Ae,ke){let Me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(X,fe),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Ae;He++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(we+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return fe}let Z={};Z[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ii),te(!1),Q(ic),$(i.CULL_FACE),le(Jn);function $(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function ue(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ge(X,we){return u[X]!==we?(i.bindFramebuffer(X,we),u[X]=we,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function ce(X,we){let Ae=d,ke=!1;if(X){Ae=f.get(we),Ae===void 0&&(Ae=[],f.set(we,Ae));let Me=X.textures;if(Ae.length!==Me.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,He=Me.length;fe<He;fe++)Ae[fe]=i.COLOR_ATTACHMENT0+fe;Ae.length=Me.length,ke=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ae)}function _e(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let j={[ci]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};j[lu]=i.MIN,j[cu]=i.MAX;let U={[hu]:i.ZERO,[uu]:i.ONE,[fu]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[yu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function le(X,we,Ae,ke,Me,fe,He,Qe,vt,pt){if(X===Jn){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),X!==su){if(X!==p||pt!==M){if((m!==ci||_!==ci)&&(i.blendEquation(i.FUNC_ADD),m=ci,_=ci),pt)switch(X){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}T=null,b=null,w=null,A=null,E.set(0,0,0),I=0,p=X,M=pt}return}Me=Me||we,fe=fe||Ae,He=He||ke,(we!==m||Me!==_)&&(i.blendEquationSeparate(j[we],j[Me]),m=we,_=Me),(Ae!==T||ke!==b||fe!==w||He!==A)&&(i.blendFuncSeparate(U[Ae],U[ke],U[fe],U[He]),T=Ae,b=ke,w=fe,A=He),(Qe.equals(E)===!1||vt!==I)&&(i.blendColor(Qe.r,Qe.g,Qe.b,vt),E.copy(Qe),I=vt),p=X,M=!1}function G(X,we){X.side===Wt?ue(i.CULL_FACE):$(i.CULL_FACE);let Ae=X.side===jt;we&&(Ae=!Ae),te(Ae),X.blending===Ri&&X.transparent===!1?le(Jn):le(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let ke=X.stencilWrite;a.setTest(ke),ke&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),he(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function Q(X){X!==iu?($(i.CULL_FACE),X!==S&&(X===ic?i.cullFace(i.BACK):X===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),S=X}function pe(X){X!==L&&(D&&i.lineWidth(X),L=X)}function he(X,we,Ae){X?($(i.POLYGON_OFFSET_FILL),(O!==we||z!==Ae)&&(i.polygonOffset(we,Ae),O=we,z=Ae)):ue(i.POLYGON_OFFSET_FILL)}function me(X){X?$(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Ye(X){X===void 0&&(X=i.TEXTURE0+H-1),F!==X&&(i.activeTexture(X),F=X)}function Ge(X,we,Ae){Ae===void 0&&(F===null?Ae=i.TEXTURE0+H-1:Ae=F);let ke=B[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},B[Ae]=ke),(ke.type!==X||ke.texture!==we)&&(F!==Ae&&(i.activeTexture(Ae),F=Ae),i.bindTexture(X,we||Z[X]),ke.type=X,ke.texture=we)}function N(){let X=B[F];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(X){ae.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ae.copy(X))}function Je(X){ie.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ie.copy(X))}function We(X,we){let Ae=c.get(we);Ae===void 0&&(Ae=new WeakMap,c.set(we,Ae));let ke=Ae.get(X);ke===void 0&&(ke=i.getUniformBlockIndex(we,X.name),Ae.set(X,ke))}function Ie(X,we){let ke=c.get(we).get(X);l.get(we)!==ke&&(i.uniformBlockBinding(we,ke,X.__bindingPointIndex),l.set(we,ke))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,B={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,T=null,b=null,_=null,w=null,A=null,E=new v(0,0,0),I=0,M=!1,y=null,S=null,L=null,O=null,z=null,ae.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:ge,drawBuffers:ce,useProgram:_e,setBlending:le,setMaterial:G,setFlipSided:te,setCullFace:Q,setLineWidth:pe,setPolygonOffset:he,setScissorTest:me,activeTexture:Ye,bindTexture:Ge,unbindTexture:N,compressedTexImage2D:C,compressedTexImage3D:J,texImage2D:Ve,texImage3D:ye,updateUBOMapping:We,uniformBlockBinding:Ie,texStorage2D:Te,texStorage3D:Be,texSubImage2D:se,texSubImage3D:de,compressedTexSubImage2D:oe,compressedTexSubImage3D:Oe,scissor:Le,viewport:Je,reset:tt}}function Mx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return d?new OffscreenCanvas(N,C):cs("canvas")}function x(N,C,J){let se=1,de=Ge(N);if((de.width>J||de.height>J)&&(se=J/Math.max(de.width,de.height)),se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let oe=Math.floor(se*de.width),Oe=Math.floor(se*de.height);u===void 0&&(u=g(oe,Oe));let Te=C?g(oe,Oe):u;return Te.width=oe,Te.height=Oe,Te.getContext("2d").drawImage(N,0,0,oe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+oe+"x"+Oe+")."),Te}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function p(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,C,J,se,de=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let oe=C;if(C===i.RED&&(J===i.FLOAT&&(oe=i.R32F),J===i.HALF_FLOAT&&(oe=i.R16F),J===i.UNSIGNED_BYTE&&(oe=i.R8)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.R8UI),J===i.UNSIGNED_SHORT&&(oe=i.R16UI),J===i.UNSIGNED_INT&&(oe=i.R32UI),J===i.BYTE&&(oe=i.R8I),J===i.SHORT&&(oe=i.R16I),J===i.INT&&(oe=i.R32I)),C===i.RG&&(J===i.FLOAT&&(oe=i.RG32F),J===i.HALF_FLOAT&&(oe=i.RG16F),J===i.UNSIGNED_BYTE&&(oe=i.RG8)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RG8UI),J===i.UNSIGNED_SHORT&&(oe=i.RG16UI),J===i.UNSIGNED_INT&&(oe=i.RG32UI),J===i.BYTE&&(oe=i.RG8I),J===i.SHORT&&(oe=i.RG16I),J===i.INT&&(oe=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),J===i.UNSIGNED_INT&&(oe=i.RGB32UI),J===i.BYTE&&(oe=i.RGB8I),J===i.SHORT&&(oe=i.RGB16I),J===i.INT&&(oe=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),J===i.UNSIGNED_INT&&(oe=i.RGBA32UI),J===i.BYTE&&(oe=i.RGBA8I),J===i.SHORT&&(oe=i.RGBA16I),J===i.INT&&(oe=i.RGBA32I)),C===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),C===i.RGBA){let Oe=de?as:lt.getTransfer(se);J===i.FLOAT&&(oe=i.RGBA32F),J===i.HALF_FLOAT&&(oe=i.RGBA16F),J===i.UNSIGNED_BYTE&&(oe=Oe===gt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(N,C){let J;return N?C===null||C===xi||C===Ur?J=i.DEPTH24_STENCIL8:C===gn?J=i.DEPTH32F_STENCIL8:C===Lr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xi||C===Ur?J=i.DEPTH_COMPONENT24:C===gn?J=i.DEPTH_COMPONENT32F:C===Lr&&(J=i.DEPTH_COMPONENT16),J}function w(N,C){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==tn&&N.minFilter!==Sn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=N.target;C.removeEventListener("dispose",A),I(C),C.isVideoTexture&&h.delete(C)}function E(N){let C=N.target;C.removeEventListener("dispose",E),y(C)}function I(N){let C=n.get(N);if(C.__webglInit===void 0)return;let J=N.source,se=f.get(J);if(se){let de=se[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(N),Object.keys(se).length===0&&f.delete(J)}n.remove(N)}function M(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let J=N.source,se=f.get(J);delete se[C.__cacheKey],o.memory.textures--}function y(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(C.__webglFramebuffer[se]))for(let de=0;de<C.__webglFramebuffer[se].length;de++)i.deleteFramebuffer(C.__webglFramebuffer[se][de]);else i.deleteFramebuffer(C.__webglFramebuffer[se]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[se])}else{if(Array.isArray(C.__webglFramebuffer))for(let se=0;se<C.__webglFramebuffer.length;se++)i.deleteFramebuffer(C.__webglFramebuffer[se]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let se=0;se<C.__webglColorRenderbuffer.length;se++)C.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[se]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=N.textures;for(let se=0,de=J.length;se<de;se++){let oe=n.get(J[se]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(J[se])}n.remove(N)}let S=0;function L(){S=0}function O(){let N=S;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),S+=1,N}function z(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function H(N,C){let J=n.get(N);if(N.isVideoTexture&&me(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let se=N.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(J,N,C);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function D(N,C){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Z(J,N,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function W(N,C){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Z(J,N,C);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function R(N,C){let J=n.get(N);if(N.version>0&&J.__version!==N.version){$(J,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}let F={[mr]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},B={[tn]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},V={[Ou]:i.NEVER,[Gu]:i.ALWAYS,[Bu]:i.LESS,[mc]:i.LEQUAL,[ku]:i.EQUAL,[Hu]:i.GEQUAL,[zu]:i.GREATER,[Vu]:i.NOTEQUAL};function K(N,C){if(C.type===gn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Sn||C.magFilter===fa||C.magFilter===Hs||C.magFilter===gi||C.minFilter===Sn||C.minFilter===fa||C.minFilter===Hs||C.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,F[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,F[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,F[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,B[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,B[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,V[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===tn||C.minFilter!==Hs&&C.minFilter!==gi||C.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ae(N,C){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",A));let se=C.source,de=f.get(se);de===void 0&&(de={},f.set(se,de));let oe=z(C);if(oe!==N.__cacheKey){de[oe]===void 0&&(de[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),de[oe].usedTimes++;let Oe=de[N.__cacheKey];Oe!==void 0&&(de[N.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(C)),N.__cacheKey=oe,N.__webglTexture=de[oe].texture}return J}function ie(N,C,J){return Math.floor(Math.floor(N/J)/C)}function xe(N,C,J,se){let oe=N.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,J,se,C.data);else{oe.sort((ye,Le)=>ye.start-Le.start);let Oe=0;for(let ye=1;ye<oe.length;ye++){let Le=oe[Oe],Je=oe[ye],We=Le.start+Le.count,Ie=ie(Je.start,C.width,4),tt=ie(Le.start,C.width,4);Je.start<=We+1&&Ie===tt&&ie(Je.start+Je.count-1,C.width,4)===Ie?Le.count=Math.max(Le.count,Je.start+Je.count-Le.start):(++Oe,oe[Oe]=Je)}oe.length=Oe+1;let Te=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ye=0,Le=oe.length;ye<Le;ye++){let Je=oe[ye],We=Math.floor(Je.start/4),Ie=Math.ceil(Je.count/4),tt=We%C.width,X=Math.floor(We/C.width),we=Ie,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,tt,X,we,Ae,J,se,C.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function Z(N,C,J){let se=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(se=i.TEXTURE_3D);let de=ae(N,C),oe=C.source;t.bindTexture(se,N.__webglTexture,i.TEXTURE0+J);let Oe=n.get(oe);if(oe.version!==Oe.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let Te=lt.getPrimaries(lt.workingColorSpace),Be=C.colorSpace===Kn?null:lt.getPrimaries(C.colorSpace),Ve=C.colorSpace===Kn||Te===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ye=x(C.image,!1,r.maxTextureSize);ye=Ye(C,ye);let Le=s.convert(C.format,C.colorSpace),Je=s.convert(C.type),We=b(C.internalFormat,Le,Je,C.colorSpace,C.isVideoTexture);K(se,C);let Ie,tt=C.mipmaps,X=C.isVideoTexture!==!0,we=Oe.__version===void 0||de===!0,Ae=oe.dataReady,ke=w(C,ye);if(C.isDepthTexture)We=_(C.format===Nr,C.type),we&&(X?t.texStorage2D(i.TEXTURE_2D,1,We,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,We,ye.width,ye.height,0,Le,Je,null));else if(C.isDataTexture)if(tt.length>0){X&&we&&t.texStorage2D(i.TEXTURE_2D,ke,We,tt[0].width,tt[0].height);for(let Me=0,fe=tt.length;Me<fe;Me++)Ie=tt[Me],X?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Le,Je,Ie.data):t.texImage2D(i.TEXTURE_2D,Me,We,Ie.width,Ie.height,0,Le,Je,Ie.data);C.generateMipmaps=!1}else X?(we&&t.texStorage2D(i.TEXTURE_2D,ke,We,ye.width,ye.height),Ae&&xe(C,ye,Le,Je)):t.texImage2D(i.TEXTURE_2D,0,We,ye.width,ye.height,0,Le,Je,ye.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){X&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,We,tt[0].width,tt[0].height,ye.depth);for(let Me=0,fe=tt.length;Me<fe;Me++)if(Ie=tt[Me],C.format!==cn)if(Le!==null)if(X){if(Ae)if(C.layerUpdates.size>0){let He=Tc(Ie.width,Ie.height,C.format,C.type);for(let Qe of C.layerUpdates){let vt=Ie.data.subarray(Qe*He/Ie.data.BYTES_PER_ELEMENT,(Qe+1)*He/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Qe,Ie.width,Ie.height,1,Le,vt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,ye.depth,Le,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,We,Ie.width,Ie.height,ye.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,ye.depth,Le,Je,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,We,Ie.width,Ie.height,ye.depth,0,Le,Je,Ie.data)}else{X&&we&&t.texStorage2D(i.TEXTURE_2D,ke,We,tt[0].width,tt[0].height);for(let Me=0,fe=tt.length;Me<fe;Me++)Ie=tt[Me],C.format!==cn?Le!==null?X?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Le,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,We,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Le,Je,Ie.data):t.texImage2D(i.TEXTURE_2D,Me,We,Ie.width,Ie.height,0,Le,Je,Ie.data)}else if(C.isDataArrayTexture)if(X){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,We,ye.width,ye.height,ye.depth),Ae)if(C.layerUpdates.size>0){let Me=Tc(ye.width,ye.height,C.format,C.type);for(let fe of C.layerUpdates){let He=ye.data.subarray(fe*Me/ye.data.BYTES_PER_ELEMENT,(fe+1)*Me/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ye.width,ye.height,1,Le,Je,He)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Le,Je,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,ye.width,ye.height,ye.depth,0,Le,Je,ye.data);else if(C.isData3DTexture)X?(we&&t.texStorage3D(i.TEXTURE_3D,ke,We,ye.width,ye.height,ye.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Le,Je,ye.data)):t.texImage3D(i.TEXTURE_3D,0,We,ye.width,ye.height,ye.depth,0,Le,Je,ye.data);else if(C.isFramebufferTexture){if(we)if(X)t.texStorage2D(i.TEXTURE_2D,ke,We,ye.width,ye.height);else{let Me=ye.width,fe=ye.height;for(let He=0;He<ke;He++)t.texImage2D(i.TEXTURE_2D,He,We,Me,fe,0,Le,Je,null),Me>>=1,fe>>=1}}else if(tt.length>0){if(X&&we){let Me=Ge(tt[0]);t.texStorage2D(i.TEXTURE_2D,ke,We,Me.width,Me.height)}for(let Me=0,fe=tt.length;Me<fe;Me++)Ie=tt[Me],X?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Le,Je,Ie):t.texImage2D(i.TEXTURE_2D,Me,We,Le,Je,Ie);C.generateMipmaps=!1}else if(X){if(we){let Me=Ge(ye);t.texStorage2D(i.TEXTURE_2D,ke,We,Me.width,Me.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Je,ye)}else t.texImage2D(i.TEXTURE_2D,0,We,Le,Je,ye);p(C)&&m(se),Oe.__version=oe.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function $(N,C,J){if(C.image.length!==6)return;let se=ae(N,C),de=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let oe=n.get(de);if(de.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+J);let Oe=lt.getPrimaries(lt.workingColorSpace),Te=C.colorSpace===Kn?null:lt.getPrimaries(C.colorSpace),Be=C.colorSpace===Kn||Oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ve=C.isCompressedTexture||C.image[0].isCompressedTexture,ye=C.image[0]&&C.image[0].isDataTexture,Le=[];for(let fe=0;fe<6;fe++)!Ve&&!ye?Le[fe]=x(C.image[fe],!0,r.maxCubemapSize):Le[fe]=ye?C.image[fe].image:C.image[fe],Le[fe]=Ye(C,Le[fe]);let Je=Le[0],We=s.convert(C.format,C.colorSpace),Ie=s.convert(C.type),tt=b(C.internalFormat,We,Ie,C.colorSpace),X=C.isVideoTexture!==!0,we=oe.__version===void 0||se===!0,Ae=de.dataReady,ke=w(C,Je);K(i.TEXTURE_CUBE_MAP,C);let Me;if(Ve){X&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,tt,Je.width,Je.height);for(let fe=0;fe<6;fe++){Me=Le[fe].mipmaps;for(let He=0;He<Me.length;He++){let Qe=Me[He];C.format!==cn?We!==null?X?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,Qe.width,Qe.height,We,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,tt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,Qe.width,Qe.height,We,Ie,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,tt,Qe.width,Qe.height,0,We,Ie,Qe.data)}}}else{if(Me=C.mipmaps,X&&we){Me.length>0&&ke++;let fe=Ge(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,tt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Le[fe].width,Le[fe].height,We,Ie,Le[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,tt,Le[fe].width,Le[fe].height,0,We,Ie,Le[fe].data);for(let He=0;He<Me.length;He++){let vt=Me[He].image[fe].image;X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,vt.width,vt.height,We,Ie,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,tt,vt.width,vt.height,0,We,Ie,vt.data)}}else{X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,We,Ie,Le[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,tt,We,Ie,Le[fe]);for(let He=0;He<Me.length;He++){let Qe=Me[He];X?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,We,Ie,Qe.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,tt,We,Ie,Qe.image[fe])}}}p(C)&&m(i.TEXTURE_CUBE_MAP),oe.__version=de.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ue(N,C,J,se,de,oe){let Oe=s.convert(J.format,J.colorSpace),Te=s.convert(J.type),Be=b(J.internalFormat,Oe,Te,J.colorSpace),Ve=n.get(C),ye=n.get(J);if(ye.__renderTarget=C,!Ve.__hasExternalTextures){let Le=Math.max(1,C.width>>oe),Je=Math.max(1,C.height>>oe);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,oe,Be,Le,Je,C.depth,0,Oe,Te,null):t.texImage2D(de,oe,Be,Le,Je,0,Oe,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),he(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,de,ye.__webglTexture,0,pe(C)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,de,ye.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(N,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let se=C.depthTexture,de=se&&se.isDepthTexture?se.type:null,oe=_(C.stencilBuffer,de),Oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=pe(C);he(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,oe,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,oe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,oe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,N)}else{let se=C.textures;for(let de=0;de<se.length;de++){let oe=se[de],Oe=s.convert(oe.format,oe.colorSpace),Te=s.convert(oe.type),Be=b(oe.internalFormat,Oe,Te,oe.colorSpace),Ve=pe(C);J&&he(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Be,C.width,C.height):he(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Be,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Be,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(C.depthTexture);se.__renderTarget=C,(!se.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let de=se.__webglTexture,oe=pe(C);if(C.depthTexture.format===gr)he(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(C.depthTexture.format===Nr)he(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function _e(N){let C=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let se=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),se){let de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,se.removeEventListener("dispose",de)};se.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=se}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let se=N.texture.mipmaps;se&&se.length>0?ce(C.__webglFramebuffer[0],N):ce(C.__webglFramebuffer,N)}else if(J){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]===void 0)C.__webglDepthbuffer[se]=i.createRenderbuffer(),ge(C.__webglDepthbuffer[se],N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,oe)}}else{let se=N.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ge(C.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(N,C,J){let se=n.get(N);C!==void 0&&ue(se.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&_e(N)}function U(N){let C=N.texture,J=n.get(N),se=n.get(C);N.addEventListener("dispose",E);let de=N.textures,oe=N.isWebGLCubeRenderTarget===!0,Oe=de.length>1;if(Oe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=C.version,o.memory.textures++),oe){J.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[Te]=[];for(let Be=0;Be<C.mipmaps.length;Be++)J.__webglFramebuffer[Te][Be]=i.createFramebuffer()}else J.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Te=0;Te<C.mipmaps.length;Te++)J.__webglFramebuffer[Te]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Te=0,Be=de.length;Te<Be;Te++){let Ve=n.get(de[Te]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&he(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Te=0;Te<de.length;Te++){let Be=de[Te];J.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Te]);let Ve=s.convert(Be.format,Be.colorSpace),ye=s.convert(Be.type),Le=b(Be.internalFormat,Ve,ye,Be.colorSpace,N.isXRRenderTarget===!0),Je=pe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Le,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,J.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),K(i.TEXTURE_CUBE_MAP,C);for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)ue(J.__webglFramebuffer[Te][Be],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be);else ue(J.__webglFramebuffer[Te],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);p(C)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Te=0,Be=de.length;Te<Be;Te++){let Ve=de[Te],ye=n.get(Ve),Le=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Le=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,ye.__webglTexture),K(Le,Ve),ue(J.__webglFramebuffer,N,Ve,i.COLOR_ATTACHMENT0+Te,Le,0),p(Ve)&&m(Le)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,se.__webglTexture),K(Te,C),C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)ue(J.__webglFramebuffer[Be],N,C,i.COLOR_ATTACHMENT0,Te,Be);else ue(J.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,Te,0);p(C)&&m(Te),t.unbindTexture()}N.depthBuffer&&_e(N)}function le(N){let C=N.textures;for(let J=0,se=C.length;J<se;J++){let de=C[J];if(p(de)){let oe=T(N),Oe=n.get(de).__webglTexture;t.bindTexture(oe,Oe),m(oe),t.unbindTexture()}}}let G=[],te=[];function Q(N){if(N.samples>0){if(he(N)===!1){let C=N.textures,J=N.width,se=N.height,de=i.COLOR_BUFFER_BIT,oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(N),Te=C.length>1;if(Te)for(let Ve=0;Ve<C.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Be=N.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ve=0;Ve<C.length;Ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ve]);let ye=n.get(C[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,J,se,0,0,J,se,de,i.NEAREST),l===!0&&(G.length=0,te.length=0,G.push(i.COLOR_ATTACHMENT0+Ve),N.depthBuffer&&N.resolveDepthBuffer===!1&&(G.push(oe),te.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Ve=0;Ve<C.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ve]);let ye=n.get(C[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function pe(N){return Math.min(r.maxSamples,N.samples)}function he(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function me(N){let C=o.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}function Ye(N,C){let J=N.colorSpace,se=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Pi&&J!==Kn&&(lt.getTransfer(J)===gt?(se!==cn||de!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Ge(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=D,this.setTexture3D=W,this.setTextureCube=R,this.rebindTextures=j,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function bx(i,e){function t(n,r=Kn){let s,o=lt.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===dc)return i.RGB;if(n===cn)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===pc)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Gs||n===Ws||n===Xs||n===qs)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ma||n===ba||n===Ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Sa||n===Ea)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wa||n===Sa)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Aa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Ha||n===Ga)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Va)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ts(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:Tx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends qn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Fc,m={},T=t.getContextAttributes(),b=null,_=null,w=[],A=[],E=new Ee,I=null,M=new Kt;M.viewport=new ht;let y=new Kt;y.viewport=new ht;let S=[M,y],L=new ea,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=w[Z];return $===void 0&&($=new yr,w[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=w[Z];return $===void 0&&($=new yr,w[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=w[Z];return $===void 0&&($=new yr,w[Z]=$),$.getHandSpace()};function H(Z){let $=A.indexOf(Z.inputSource);if($===-1)return;let ue=w[$];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||o),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",W);for(let Z=0;Z<w.length;Z++){let $=A[Z];$!==null&&(A[Z]=null,w[Z].disconnect($))}O=null,z=null,p.reset();for(let Z in m)delete m[Z];e.setRenderTarget(b),d=null,f=null,u=null,r=null,_=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",D),r.addEventListener("inputsourceschange",W),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ge=null,ce=null;T.depth&&(ce=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=T.stencil?Nr:gr,ge=T.stencil?Ur:xi);let _e={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(_e),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Ln(f.textureWidth,f.textureHeight,{format:cn,type:Rn,depthTexture:new bs(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ln(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(Z){for(let $=0;$<Z.removed.length;$++){let ue=Z.removed[$],ge=A.indexOf(ue);ge>=0&&(A[ge]=null,w[ge].disconnect(ue))}for(let $=0;$<Z.added.length;$++){let ue=Z.added[$],ge=A.indexOf(ue);if(ge===-1){for(let _e=0;_e<w.length;_e++)if(_e>=A.length){A.push(ue),ge=_e;break}else if(A[_e]===null){A[_e]=ue,ge=_e;break}if(ge===-1)break}let ce=w[ge];ce&&ce.connect(ue)}}let R=new k,F=new k;function B(Z,$,ue){R.setFromMatrixPosition($.matrixWorld),F.setFromMatrixPosition(ue.matrixWorld);let ge=R.distanceTo(F),ce=$.projectionMatrix.elements,_e=ue.projectionMatrix.elements,j=ce[14]/(ce[10]-1),U=ce[14]/(ce[10]+1),le=(ce[9]+1)/ce[5],G=(ce[9]-1)/ce[5],te=(ce[8]-1)/ce[0],Q=(_e[8]+1)/_e[0],pe=j*te,he=j*Q,me=ge/(-te+Q),Ye=me*-te;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ye),Z.translateZ(me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ge=j+me,N=U+me,C=pe-Ye,J=he+(ge-Ye),se=le*U/N*Ge,de=G*U/N*Ge;Z.projectionMatrix.makePerspective(C,J,se,de,Ge,N),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function V(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let $=Z.near,ue=Z.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(ue=p.depthFar)),L.near=y.near=M.near=$,L.far=y.far=M.far=ue,(O!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,z=L.far),L.layers.mask=Z.layers.mask|6,M.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let ge=Z.parent,ce=L.cameras;V(L,ge);for(let _e=0;_e<ce.length;_e++)V(ce[_e],ge);ce.length===2?B(L,M,y):L.projectionMatrix.copy(M.projectionMatrix),K(Z,L,ge)};function K(Z,$,ue){ue===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let ae=null;function ie(Z,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ge=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let U=0;U<ue.length;U++){let le=ue[U],G=null;if(d!==null)G=d.getViewport(le);else{let Q=u.getViewSubImage(f,le);G=Q.viewport,U===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let te=S[U];te===void 0&&(te=new Kt,te.layers.enable(U),te.viewport=new ht,S[U]=te),te.matrix.fromArray(le.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(le.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(G.x,G.y,G.width,G.height),U===0&&(L.matrix.copy(te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(te)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(ue[0]);U&&U.isValid&&U.texture&&p.init(U,r.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<ue.length;U++){let le=ue[U].camera;if(le){let G=m[le];G||(G=new Ts,m[le]=G);let te=u.getCameraImage(le);G.sourceTexture=te}}}}for(let ue=0;ue<w.length;ue++){let ge=A[ue],ce=w[ue];ge!==null&&ce!==void 0&&ce.update(ge,$,c||o)}ae&&ae(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let xe=new wf;xe.setAnimationLoop(ie),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},Gi=new mn,Sx=new it;function Ex(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,T,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,T,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=e.get(m),b=T.envMap,_=T.envMapRotation;b&&(p.envMap.value=b,Gi.copy(_),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),p.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Gi)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let T=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ax(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){let _=b.program;n.uniformBlockBinding(T,_)}function c(T,b){let _=r[T.id];_===void 0&&(g(T),_=h(T),r[T.id]=_,T.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(T,w);let A=e.render.frame;s[T.id]!==A&&(f(T),s[T.id]=A)}function h(T){let b=u();T.__bindingPointIndex=b;let _=i.createBuffer(),w=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let b=r[T.id],_=T.uniforms,w=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,E=_.length;A<E;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,y=I.length;M<y;M++){let S=I[M];if(d(S,A,M,w)===!0){let L=S.__offset,O=Array.isArray(S.value)?S.value:[S.value],z=0;for(let H=0;H<O.length;H++){let D=O[H],W=x(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,L+z,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,b,_,w){let A=T.value,E=b+"_"+_;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{let I=w[E];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return w[E]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(T){let b=T.uniforms,_=0,w=16;for(let E=0,I=b.length;E<I;E++){let M=Array.isArray(b[E])?b[E]:[b[E]];for(let y=0,S=M.length;y<S;y++){let L=M[y],O=Array.isArray(L.value)?L.value:[L.value];for(let z=0,H=O.length;z<H;z++){let D=O[z],W=x(D),R=_%w,F=R%W.boundary,B=R+F;_+=F,B!==0&&w-B<W.storage&&(_+=w-B),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=W.storage}}}let A=_%w;return A>0&&(_+=w-A),T.__size=_,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function p(T){let b=T.target;b.removeEventListener("dispose",p);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Qa=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Ht;let A=0,E=0,I=null,M=-1,y=null,S=new ht,L=new ht,O=null,z=new v(0),H=0,D=t.width,W=t.height,R=1,F=null,B=null,V=new ht(0,0,D,W),K=new ht(0,0,D,W),ae=!1,ie=new Sr,xe=!1,Z=!1,$=new it,ue=new k,ge=new ht,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function j(){return I===null?R:1}let U=n;function le(P,q){return t.getContext(P,q)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let q="webgl2";if(U=le(q,P),U===null)throw le(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let G,te,Q,pe,he,me,Ye,Ge,N,C,J,se,de,oe,Oe,Te,Be,Ve,ye,Le,Je,We,Ie,tt;function X(){G=new X1(U),G.init(),We=new bx(U,G),te=new B1(U,G,e,We),Q=new yx(U,G),te.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),pe=new Z1(U),he=new ax,me=new Mx(U,G,Q,he,te,We,pe),Ye=new z1(_),Ge=new W1(_),N=new e0(U),Ie=new F1(U,N),C=new q1(U,N,pe,Ie),J=new $1(U,C,N,pe),ye=new J1(U,te,me),Te=new k1(he),se=new ox(_,Ye,Ge,G,te,Ie,Te),de=new Ex(_,he),oe=new cx,Oe=new mx(G),Ve=new N1(_,Ye,Ge,Q,J,d,l),Be=new _x(_,J,te),tt=new Ax(U,pe,te,Q),Le=new O1(U,G,pe),Je=new Y1(U,G,pe),pe.programs=se.programs,_.capabilities=te,_.extensions=G,_.properties=he,_.renderLists=oe,_.shadowMap=Be,_.state=Q,_.info=pe}X();let we=new Oc(_,U);this.xr=we,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=G.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=G.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(P){P!==void 0&&(R=P,this.setSize(D,W,!1))},this.getSize=function(P){return P.set(D,W)},this.setSize=function(P,q,ne=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,W=q,t.width=Math.floor(P*R),t.height=Math.floor(q*R),ne===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(D*R,W*R).floor()},this.setDrawingBufferSize=function(P,q,ne){D=P,W=q,R=ne,t.width=Math.floor(P*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(S)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,q,ne,re){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,q,ne,re),Q.viewport(S.copy(V).multiplyScalar(R).round())},this.getScissor=function(P){return P.copy(K)},this.setScissor=function(P,q,ne,re){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,q,ne,re),Q.scissor(L.copy(K).multiplyScalar(R).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(P){Q.setScissorTest(ae=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ne=!0){let re=0;if(P){let Y=!1;if(I!==null){let be=I.texture.format;Y=be===va||be===_a||be===xa}if(Y){let be=I.texture.type,Pe=be===Rn||be===xi||be===Lr||be===Ur||be===pa||be===ma,ze=Ve.getClearColor(),Fe=Ve.getClearAlpha(),Ze=ze.r,Ke=ze.g,Xe=ze.b;Pe?(g[0]=Ze,g[1]=Ke,g[2]=Xe,g[3]=Fe,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ze,x[1]=Ke,x[2]=Xe,x[3]=Fe,U.clearBufferiv(U.COLOR,0,x))}else re|=U.COLOR_BUFFER_BIT}q&&(re|=U.DEPTH_BUFFER_BIT),ne&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ve.dispose(),oe.dispose(),Oe.dispose(),he.dispose(),Ye.dispose(),Ge.dispose(),J.dispose(),Ie.dispose(),tt.dispose(),se.dispose(),we.dispose(),we.removeEventListener("sessionstart",In),we.removeEventListener("sessionend",nh),Mi.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=pe.autoReset,q=Be.enabled,ne=Be.autoUpdate,re=Be.needsUpdate,Y=Be.type;X(),pe.autoReset=P,Be.enabled=q,Be.autoUpdate=ne,Be.needsUpdate=re,Be.type=Y}function Me(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){let q=P.target;q.removeEventListener("dispose",fe),He(q)}function He(P){Qe(P),he.remove(P)}function Qe(P){let q=he.get(P).programs;q!==void 0&&(q.forEach(function(ne){se.releaseProgram(ne)}),P.isShaderMaterial&&se.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ne,re,Y,be){q===null&&(q=ce);let Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,ze=pd(P,q,ne,re,Y);Q.setMaterial(re,Pe);let Fe=ne.index,Ze=1;if(re.wireframe===!0){if(Fe=C.getWireframeAttribute(ne),Fe===void 0)return;Ze=2}let Ke=ne.drawRange,Xe=ne.attributes.position,ot=Ke.start*Ze,xt=(Ke.start+Ke.count)*Ze;be!==null&&(ot=Math.max(ot,be.start*Ze),xt=Math.min(xt,(be.start+be.count)*Ze)),Fe!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Fe.count)):Xe!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,Xe.count));let It=xt-ot;if(It<0||It===1/0)return;Ie.setup(Y,re,ze,ne,Fe);let yt,_t=Le;if(Fe!==null&&(yt=N.get(Fe),_t=Je,_t.setIndex(yt)),Y.isMesh)re.wireframe===!0?(Q.setLineWidth(re.wireframeLinewidth*j()),_t.setMode(U.LINES)):_t.setMode(U.TRIANGLES);else if(Y.isLine){let qe=re.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*j()),Y.isLineSegments?_t.setMode(U.LINES):Y.isLineLoop?_t.setMode(U.LINE_LOOP):_t.setMode(U.LINE_STRIP)}else Y.isPoints?_t.setMode(U.POINTS):Y.isSprite&&_t.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,St=Y._multiDrawCounts,ct=Y._multiDrawCount,nn=Fe?N.get(Fe).bytesPerElement:1,Zi=he.get(re).currentProgram.getUniforms();for(let rn=0;rn<ct;rn++)Zi.setValue(U,"_gl_DrawID",rn),_t.render(qe[rn]/nn,St[rn])}else if(Y.isInstancedMesh)_t.renderInstances(ot,It,Y.count);else if(ne.isInstancedBufferGeometry){let qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,St=Math.min(ne.instanceCount,qe);_t.renderInstances(ot,It,St)}else _t.render(ot,It)};function vt(P,q,ne){P.transparent===!0&&P.side===Wt&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,js(P,q,ne),P.side=Xn,P.needsUpdate=!0,js(P,q,ne),P.side=Wt):js(P,q,ne)}this.compile=function(P,q,ne=null){ne===null&&(ne=P),m=Oe.get(ne),m.init(q),b.push(m),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),P!==ne&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let re=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let be=Y.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let ze=be[Pe];vt(ze,ne,Y),re.add(ze)}else vt(be,ne,Y),re.add(be)}),m=b.pop(),re},this.compileAsync=function(P,q,ne=null){let re=this.compile(P,q,ne);return new Promise(Y=>{function be(){if(re.forEach(function(Pe){he.get(Pe).currentProgram.isReady()&&re.delete(Pe)}),re.size===0){Y(P);return}setTimeout(be,10)}G.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let pt=null;function Fn(P){pt&&pt(P)}function In(){Mi.stop()}function nh(){Mi.start()}let Mi=new wf;Mi.setAnimationLoop(Fn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(P){pt=P,we.setAnimationLoop(P),P===null?Mi.stop():Mi.start()},we.addEventListener("sessionstart",In),we.addEventListener("sessionend",nh),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(q),q=we.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,q,I),m=Oe.get(P,b.length),m.init(q),b.push(m),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ie.setFromProjectionMatrix($,Tn,q.reversedDepth),Z=this.localClippingEnabled,xe=Te.init(this.clippingPlanes,Z),p=oe.get(P,T.length),p.init(),T.push(p),we.enabled===!0&&we.isPresenting===!0){let be=_.xr.getDepthSensingMesh();be!==null&&dl(be,q,-1/0,_.sortObjects)}dl(P,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(F,B),_e=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,_e&&Ve.addToRenderList(p,P),this.info.render.frame++,xe===!0&&Te.beginShadows();let ne=m.state.shadowsArray;Be.render(ne,P,q),xe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=p.opaque,Y=p.transmissive;if(m.setupLights(),q.isArrayCamera){let be=q.cameras;if(Y.length>0)for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Fe=be[Pe];rh(re,Y,P,Fe)}_e&&Ve.render(P);for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Fe=be[Pe];ih(p,P,Fe,Fe.viewport)}}else Y.length>0&&rh(re,Y,P,q),_e&&Ve.render(P),ih(p,P,q);I!==null&&E===0&&(me.updateMultisampleRenderTarget(I),me.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(_,P,q),Ie.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(m=b[b.length-1],xe===!0&&Te.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function dl(P,q,ne,re){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ie.intersectsSprite(P)){re&&ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4($);let Pe=J.update(P),ze=P.material;ze.visible&&p.push(P,Pe,ze,ne,ge.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ie.intersectsObject(P))){let Pe=J.update(P),ze=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ge.copy(P.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ge.copy(Pe.boundingSphere.center)),ge.applyMatrix4(P.matrixWorld).applyMatrix4($)),Array.isArray(ze)){let Fe=Pe.groups;for(let Ze=0,Ke=Fe.length;Ze<Ke;Ze++){let Xe=Fe[Ze],ot=ze[Xe.materialIndex];ot&&ot.visible&&p.push(P,Pe,ot,ne,ge.z,Xe)}}else ze.visible&&p.push(P,Pe,ze,ne,ge.z,null)}}let be=P.children;for(let Pe=0,ze=be.length;Pe<ze;Pe++)dl(be[Pe],q,ne,re)}function ih(P,q,ne,re){let Y=P.opaque,be=P.transmissive,Pe=P.transparent;m.setupLightsView(ne),xe===!0&&Te.setGlobalState(_.clippingPlanes,ne),re&&Q.viewport(S.copy(re)),Y.length>0&&Ks(Y,q,ne),be.length>0&&Ks(be,q,ne),Pe.length>0&&Ks(Pe,q,ne),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function rh(P,q,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new Ln(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Dr:Rn,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let be=m.state.transmissionRenderTarget[re.id],Pe=re.viewport||S;be.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let ze=_.getRenderTarget(),Fe=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(be),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),_e&&Ve.render(ne);let Ke=_.toneMapping;_.toneMapping=$n;let Xe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),xe===!0&&Te.setGlobalState(_.clippingPlanes,re),Ks(P,ne,re),me.updateMultisampleRenderTarget(be),me.updateRenderTargetMipmap(be),G.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,It=q.length;xt<It;xt++){let yt=q[xt],_t=yt.object,qe=yt.geometry,St=yt.material,ct=yt.group;if(St.side===Wt&&_t.layers.test(re.layers)){let nn=St.side;St.side=jt,St.needsUpdate=!0,sh(_t,ne,re,qe,St,ct),St.side=nn,St.needsUpdate=!0,ot=!0}}ot===!0&&(me.updateMultisampleRenderTarget(be),me.updateRenderTargetMipmap(be))}_.setRenderTarget(ze,Fe,Ze),_.setClearColor(z,H),Xe!==void 0&&(re.viewport=Xe),_.toneMapping=Ke}function Ks(P,q,ne){let re=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,be=P.length;Y<be;Y++){let Pe=P[Y],ze=Pe.object,Fe=Pe.geometry,Ze=Pe.group,Ke=Pe.material;Ke.allowOverride===!0&&re!==null&&(Ke=re),ze.layers.test(ne.layers)&&sh(ze,q,ne,Fe,Ke,Ze)}}function sh(P,q,ne,re,Y,be){P.onBeforeRender(_,q,ne,re,Y,be),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(_,q,ne,re,P,be),Y.transparent===!0&&Y.side===Wt&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,_.renderBufferDirect(ne,q,re,Y,P,be),Y.side=Xn,Y.needsUpdate=!0,_.renderBufferDirect(ne,q,re,Y,P,be),Y.side=Wt):_.renderBufferDirect(ne,q,re,Y,P,be),P.onAfterRender(_,q,ne,re,Y,be)}function js(P,q,ne){q.isScene!==!0&&(q=ce);let re=he.get(P),Y=m.state.lights,be=m.state.shadowsArray,Pe=Y.state.version,ze=se.getParameters(P,Y.state,be,q,ne),Fe=se.getProgramCacheKey(ze),Ze=re.programs;re.environment=P.isMeshStandardMaterial?q.environment:null,re.fog=q.fog,re.envMap=(P.isMeshStandardMaterial?Ge:Ye).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",fe),Ze=new Map,re.programs=Ze);let Ke=Ze.get(Fe);if(Ke!==void 0){if(re.currentProgram===Ke&&re.lightsStateVersion===Pe)return ah(P,ze),Ke}else ze.uniforms=se.getUniforms(P),P.onBeforeCompile(ze,_),Ke=se.acquireProgram(ze,Fe),Ze.set(Fe,Ke),re.uniforms=ze.uniforms;let Xe=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=Te.uniform),ah(P,ze),re.needsLights=gd(P),re.lightsStateVersion=Pe,re.needsLights&&(Xe.ambientLightColor.value=Y.state.ambient,Xe.lightProbe.value=Y.state.probe,Xe.directionalLights.value=Y.state.directional,Xe.directionalLightShadows.value=Y.state.directionalShadow,Xe.spotLights.value=Y.state.spot,Xe.spotLightShadows.value=Y.state.spotShadow,Xe.rectAreaLights.value=Y.state.rectArea,Xe.ltc_1.value=Y.state.rectAreaLTC1,Xe.ltc_2.value=Y.state.rectAreaLTC2,Xe.pointLights.value=Y.state.point,Xe.pointLightShadows.value=Y.state.pointShadow,Xe.hemisphereLights.value=Y.state.hemi,Xe.directionalShadowMap.value=Y.state.directionalShadowMap,Xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xe.spotShadowMap.value=Y.state.spotShadowMap,Xe.spotLightMatrix.value=Y.state.spotLightMatrix,Xe.spotLightMap.value=Y.state.spotLightMap,Xe.pointShadowMap.value=Y.state.pointShadowMap,Xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=Ke,re.uniformsList=null,Ke}function oh(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Br.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function ah(P,q){let ne=he.get(P);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function pd(P,q,ne,re,Y){q.isScene!==!0&&(q=ce),me.resetTextureUnits();let be=q.fog,Pe=re.isMeshStandardMaterial?q.environment:null,ze=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pi,Fe=(re.isMeshStandardMaterial?Ge:Ye).get(re.envMap||Pe),Ze=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ke=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Xe=!!ne.morphAttributes.position,ot=!!ne.morphAttributes.normal,xt=!!ne.morphAttributes.color,It=$n;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=_.toneMapping);let yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_t=yt!==void 0?yt.length:0,qe=he.get(re),St=m.state.lights;if(xe===!0&&(Z===!0||P!==y)){let Jt=P===y&&re.id===M;Te.setState(re,P,Jt)}let ct=!1;re.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==St.state.version||qe.outputColorSpace!==ze||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isBatchedMesh&&qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qe.instancingMorph===!1&&Y.morphTexture!==null||qe.envMap!==Fe||re.fog===!0&&qe.fog!==be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Te.numPlanes||qe.numIntersection!==Te.numIntersection)||qe.vertexAlphas!==Ze||qe.vertexTangents!==Ke||qe.morphTargets!==Xe||qe.morphNormals!==ot||qe.morphColors!==xt||qe.toneMapping!==It||qe.morphTargetsCount!==_t)&&(ct=!0):(ct=!0,qe.__version=re.version);let nn=qe.currentProgram;ct===!0&&(nn=js(re,q,Y));let Zi=!1,rn=!1,Wr=!1,Et=nn.getUniforms(),un=qe.uniforms;if(Q.useProgram(nn.program)&&(Zi=!0,rn=!0,Wr=!0),re.id!==M&&(M=re.id,rn=!0),Zi||y!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",P.projectionMatrix),Et.setValue(U,"viewMatrix",P.matrixWorldInverse);let Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(U,ue.setFromMatrixPosition(P.matrixWorld)),te.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Et.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,rn=!0,Wr=!0)}if(Y.isSkinnedMesh){Et.setOptional(U,Y,"bindMatrix"),Et.setOptional(U,Y,"bindMatrixInverse");let Jt=Y.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(U,"boneTexture",Jt.boneTexture,me))}Y.isBatchedMesh&&(Et.setOptional(U,Y,"batchingTexture"),Et.setValue(U,"batchingTexture",Y._matricesTexture,me),Et.setOptional(U,Y,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",Y._indirectTexture,me),Et.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",Y._colorsTexture,me));let fn=ne.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ye.update(Y,ne,nn),(rn||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,Et.setValue(U,"receiveShadow",Y.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(un.envMap.value=Fe,un.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),rn&&(Et.setValue(U,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&md(un,Wr),be&&re.fog===!0&&de.refreshFogUniforms(un,be),de.refreshMaterialUniforms(un,re,R,W,m.state.transmissionRenderTarget[P.id]),Br.upload(U,oh(qe),un,me)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Br.upload(U,oh(qe),un,me),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Et.setValue(U,"center",Y.center),Et.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Et.setValue(U,"normalMatrix",Y.normalMatrix),Et.setValue(U,"modelMatrix",Y.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Jt=re.uniformsGroups;for(let Qt=0,pl=Jt.length;Qt<pl;Qt++){let bi=Jt[Qt];tt.update(bi,nn),tt.bind(bi,nn)}}return nn}function md(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function gd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,q,ne){let re=he.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),he.get(P.texture).__webglTexture=q,he.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ne,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ne=he.get(P);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};let xd=U.createFramebuffer();this.setRenderTarget=function(P,q=0,ne=0){I=P,A=q,E=ne;let re=!0,Y=null,be=!1,Pe=!1;if(P){let Fe=he.get(P);if(Fe.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),re=!1;else if(Fe.__webglFramebuffer===void 0)me.setupRenderTarget(P);else if(Fe.__hasExternalTextures)me.rebindTextures(P,he.get(P.texture).__webglTexture,he.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xe=P.depthTexture;if(Fe.__boundDepthTexture!==Xe){if(Xe!==null&&he.has(Xe)&&(P.width!==Xe.image.width||P.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(P)}}let Ze=P.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let Ke=he.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?Y=Ke[q][ne]:Y=Ke[q],be=!0):P.samples>0&&me.useMultisampledRTT(P)===!1?Y=he.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[ne]:Y=Ke,S.copy(P.viewport),L.copy(P.scissor),O=P.scissorTest}else S.copy(V).multiplyScalar(R).floor(),L.copy(K).multiplyScalar(R).floor(),O=ae;if(ne!==0&&(Y=xd),Q.bindFramebuffer(U.FRAMEBUFFER,Y)&&re&&Q.drawBuffers(P,Y),Q.viewport(S),Q.scissor(L),Q.setScissorTest(O),be){let Fe=he.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,ne)}else if(Pe){let Fe=q;for(let Ze=0;Ze<P.textures.length;Ze++){let Ke=he.get(P.textures[Ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,ne,Fe)}}else if(P!==null&&ne!==0){let Fe=he.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(P,q,ne,re,Y,be,Pe,ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){Q.bindFramebuffer(U.FRAMEBUFFER,Fe);try{let Ze=P.textures[ze],Ke=Ze.format,Xe=Ze.type;if(!te.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-re&&ne>=0&&ne<=P.height-Y&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze),U.readPixels(q,ne,re,Y,We.convert(Ke),We.convert(Xe),be))}finally{let Ze=I!==null?he.get(I).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,q,ne,re,Y,be,Pe,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe)if(q>=0&&q<=P.width-re&&ne>=0&&ne<=P.height-Y){Q.bindFramebuffer(U.FRAMEBUFFER,Fe);let Ze=P.textures[ze],Ke=Ze.format,Xe=Ze.type;if(!te.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,be.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze),U.readPixels(q,ne,re,Y,We.convert(Ke),We.convert(Xe),0);let xt=I!==null?he.get(I).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,xt);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xu(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,be),U.deleteBuffer(ot),U.deleteSync(It),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ne=0){let re=Math.pow(2,-ne),Y=Math.floor(P.image.width*re),be=Math.floor(P.image.height*re),Pe=q!==null?q.x:0,ze=q!==null?q.y:0;me.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,Pe,ze,Y,be),Q.unbindTexture()};let _d=U.createFramebuffer(),vd=U.createFramebuffer();this.copyTextureToTexture=function(P,q,ne=null,re=null,Y=0,be=null){be===null&&(Y!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=Y,Y=0):be=0);let Pe,ze,Fe,Ze,Ke,Xe,ot,xt,It,yt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(ne!==null)Pe=ne.max.x-ne.min.x,ze=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Ze=ne.min.x,Ke=ne.min.y,Xe=ne.isBox3?ne.min.z:0;else{let fn=Math.pow(2,-Y);Pe=Math.floor(yt.width*fn),ze=Math.floor(yt.height*fn),P.isDataArrayTexture?Fe=yt.depth:P.isData3DTexture?Fe=Math.floor(yt.depth*fn):Fe=1,Ze=0,Ke=0,Xe=0}re!==null?(ot=re.x,xt=re.y,It=re.z):(ot=0,xt=0,It=0);let _t=We.convert(q.format),qe=We.convert(q.type),St;q.isData3DTexture?(me.setTexture3D(q,0),St=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(me.setTexture2DArray(q,0),St=U.TEXTURE_2D_ARRAY):(me.setTexture2D(q,0),St=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let ct=U.getParameter(U.UNPACK_ROW_LENGTH),nn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zi=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),Wr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);let Et=P.isDataArrayTexture||P.isData3DTexture,un=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let fn=he.get(P),Jt=he.get(q),Qt=he.get(fn.__renderTarget),pl=he.get(Jt.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let bi=0;bi<Fe;bi++)Et&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(P).__webglTexture,Y,Xe+bi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(q).__webglTexture,be,It+bi)),U.blitFramebuffer(Ze,Ke,Pe,ze,ot,xt,Pe,ze,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||he.has(P)){let fn=he.get(P),Jt=he.get(q);Q.bindFramebuffer(U.READ_FRAMEBUFFER,_d),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,vd);for(let Qt=0;Qt<Fe;Qt++)Et?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,Y,Xe+Qt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,Y),un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jt.__webglTexture,be,It+Qt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Jt.__webglTexture,be),Y!==0?U.blitFramebuffer(Ze,Ke,Pe,ze,ot,xt,Pe,ze,U.COLOR_BUFFER_BIT,U.NEAREST):un?U.copyTexSubImage3D(St,be,ot,xt,It+Qt,Ze,Ke,Pe,ze):U.copyTexSubImage2D(St,be,ot,xt,Ze,Ke,Pe,ze);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else un?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(St,be,ot,xt,It,Pe,ze,Fe,_t,qe,yt.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(St,be,ot,xt,It,Pe,ze,Fe,_t,yt.data):U.texSubImage3D(St,be,ot,xt,It,Pe,ze,Fe,_t,qe,yt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,be,ot,xt,Pe,ze,_t,qe,yt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,be,ot,xt,yt.width,yt.height,_t,yt.data):U.texSubImage2D(U.TEXTURE_2D,be,ot,xt,Pe,ze,_t,qe,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zi),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wr),be===0&&q.generateMipmaps&&U.generateMipmap(St),Q.unbindTexture()},this.initRenderTarget=function(P){he.get(P).__webglFramebuffer===void 0&&me.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?me.setTextureCube(P,0):P.isData3DTexture?me.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?me.setTexture2DArray(P,0):me.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){A=0,E=0,I=null,Q.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Qn=Math.PI,Rf={},Cx=null,If=[[null,"\u0424\u0440\u0435\u0437\u0438\u044F",3474,"freesia",[960,1280,259,476,395,472,344,578]],[null,"\u0422\u043E\u043B\u0438\u043A",4175,"tolik",[344,232,224,91,255,86,248,112]],[null,"\u0410\u043B\u044C\u0444\u0430",2916,"alfa",[207,344,87,135,138,136,111,178]]];function Rx(i,e,t,n,r,s=[],o=1,a=.317){return{size:i,type:e,ear:t,hair:n,colors:r.split(" ").map(l=>parseInt(l,16)),marks:s,width:o,nose:a}}var kc={\u0424\u0440\u0435\u0437\u0438\u044F:Rx(.76,"sable","fold",.024,"4c392d 987452 d5a872 492b21")};function Vc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var tl;function Pf(){if(typeof document>"u")return null;if(tl)return tl;let i=Vc(4729);return tl=Ix(512,256,(e,t,n)=>{e.fillStyle="#bababa",e.fillRect(0,0,t,n),e.lineCap="round";for(let r=0;r<32e3;r++){let s=i()*t,o=i()*(n+36)-36,a=r>=3500,l=a?5+i()*15:13+i()*22,c=l*(.15*Math.sin(s*Qn/64+o*.019)+.13*(i()-.5));e.strokeStyle=i()<.46?"#463f393e":"#ffffff53",e.lineWidth=a?.42+i()*.72:1.9+i()*2.9,e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo(s+c*.22,o+l*.58,s+c,o+l),e.stroke()}}),tl}function Ix(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Ms(n);return r.colorSpace=Ht,r.wrapS=r.wrapT=mr,r.anisotropy=4,r}function Px(i,e=!1){let t=[],n=[],r=[],s=[],o=[],a=[],l=[],c=[],h=[],u=[],f=[],d=[],g=i?Xx(i,c):null,x=new Di;c.push(x);function p(A,E,I,M){let y=new Di;return y.position.set(E,I,M).sub(A.pivot||new k),y.pivot=new k(E,I,M),A.add(y),y.slot=c.length,c.push(y),y}function m(A,E,I,M,y,S,L,O,z){let H=n.length/3;n.push(A,E,I),r.push(M.r,M.g,M.b),s.push(y,S);let[D,W,R]=L.isBone?[L,L,0]:L;return a.push(D.slot||0,W.slot||0,0,0),l.push(1-R,R,0,0),f.push(O>0?1:O,0,0),u.push(...z||[0,0,0]),H}function T(A,E,I,M,y=18,S=2,L=0,O){let z=n.length/3,H=(E.length-1)*S;if(e&&y>=8){let D=L>0?y+1:y,W=y>=32?4:y>=12?2:1,R=S>1?S:2;for(let F=0;F<H;F+=R){let B=z+F*D,V=z+Math.min(F+R,H)*D;for(let K=0;K<y;K+=W){let ae=K+W<y?K+W:L>0?y:0;t.push(B+K,B+ae,V+ae,B+K,V+ae,V+K)}}}for(let D=0;D<=H;D++){let W=Math.min(E.length-2,Math.floor(D/S)),R=D/S-W,F=E[Math.max(0,W-1)],B=E[W],V=E[W+1],K=E[Math.min(W+2,E.length-1)],[ae,ie,xe,Z,$]=B.map((ge,ce)=>.5*(2*ge+R*(V[ce]-F[ce]+R*(2*F[ce]-5*ge+4*V[ce]-K[ce]+R*(3*ge-3*V[ce]+K[ce]-F[ce]))))),ue=L>0?y+1:y;for(let ge=0;ge<ue;ge++){let ce=2*Math.PI*ge/y,_e=Math.sin(ce),j=Math.cos(ce),U=A==="z"?[ie+Math.max(Z,2e-4)*j,xe+Math.max($,2e-4)*_e,ae]:[ie+Math.max(Z,2e-4)*j,ae,xe-Math.max($,2e-4)*_e],le=O?.(U,j,_e,D/H),G=typeof I=="function"?I(...U,j,_e,D/H):I,te=typeof M=="function"?M(...U,j,_e,D/H):M,Q=g?g(U,G,te,L,le):G,pe=m(...U,Q,ge/y,D/H,te,L,le);if(ge===y){d.push([pe-y,pe]);continue}if(L>0&&h.push([pe,L,A,V[0]<B[0]]),D){let he=z+(D-1)*ue+ge,me=z+(D-1)*ue+(ge+1)%ue;o.push(he,me,me+ue,he,me+ue,he+ue)}}}}function b(A,E,I,M,y,S,L,O,z=12){let H=[];for(let D=0;D<=6;D++){let W=Math.PI*D/6;H.push([M-Math.cos(W)*L,E,I,Math.sin(W)*y,Math.sin(W)*S])}T("z",H,O,A,z,1)}function _(A,E,I,M){for(let y=0;y<E;y++)for(let S=0;S<=A;S++){let{p:L,color:O,bind:z}=M(2*S/A-1,y),H=g?g(L,O,z,-1):O,D=m(...L,H,.21*S/A,.11*y/(E-1),z,y<2?-1:1);if(y&&S){let W=D-A-2,R=W+1,F=D-1;if(e&&y%2===0&&S%2===0){let B=D-2*(A+1)-2;I?t.push(B,B+2,D,B,D,D-2):t.push(B,D,B+2,B,D-2,D)}I?o.push(W,R,D,W,D,F):o.push(W,D,R,W,F,D)}}}function w(A,E){let I=new Lt,M=(D,W,R)=>I.setAttribute(D,new ut(W,R));M("position",n,3),I.setIndex(o),I.computeVertexNormals(),I.userData.smoothCount=o.length;let y=Array.from(I.attributes.normal.array),S=Vc(E),L=new k,O=new k,z=new k;for(let[D,W]of d)L.fromArray(y,D*3).add(O.fromArray(y,W*3)).normalize(),L.toArray(y,D*3),L.toArray(y,W*3);for(let[D,W,R,F]of h){if(S()>.64)continue;let B=D*3,V=D*4,K=n[B],ae=n[B+1],ie=n[B+2],xe=R==="z"&&ie>.5&&ae>.765;if(xe&&Math.abs(Math.abs(K)-.073)<.036&&Math.abs(ae-.955)<.023)continue;L.fromArray(y,B),F&&L.negate(),O.set((S()-.5)*.24+(xe?K*4:0),xe&&ae>.99?.42:R==="y"?-.95:-.56,R==="y"?-.18:-.86),O.addScaledVector(L,-L.dot(O)).normalize(),z.crossVectors(L,O).normalize();let Z=W*(.4+S()*.66),$=Z*(.1+S()*.09),ue=n.length/3;O.multiplyScalar(Z*.88).addScaledVector(L,Z*(.21+S()*.22));for(let ge=-1;ge<=1;ge++){let ce=ge===0,_e=ce?O:z,j=ce?1:ge*$;n.push(K+j*_e.x,ae+j*_e.y,ie+j*_e.z),y.push(L.x,L.y,L.z),f.push(1,ge,ce?1:0);let U=ce?1.26:.85;r.push(r[B]*U,r[B+1]*U,r[B+2]*U),s.push(s[D*2]+ge*.014,s[D*2+1]-(ce?.064:0)),u.push(...u.slice(B,B+3)),a.push(...a.slice(V,V+4)),l.push(...l.slice(V,V+4))}o.push(ue,ue+1,ue+2)}M("coatSurface",f,3),M("position",n,3),M("normal",y,3),M("color",r,3),M("uv",s,2),M("portrait",u,3),I.setIndex(o),I.setAttribute("skinIndex",new Li(a,4)),M("skinWeight",l,4),e&&(I.userData.far=t);let H=new vs(I,A);return H.add(x),H.bind(new ys(c)),H.boundingSphere=new pn(new k(0,.69,0),1.52),H.receiveShadow=!0,H}return{root:x,joint:p,loft:T,ell:b,lidStrip:_,finish:w}}var nl={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};for(let[,i,,e]of If)!nl[e]&&kc[i]&&(nl[e]=nl[kc[i].type]);function Lx(i,e){let t=i.portrait,n=t?.[3]||i.type||(i===Cx?"pepper":i.ground?"snow":i.i<0?"honey":i.i===3?"ice":["brindle","soot","fawn","sable","pepper"][e%5]),[r,s,o,a,l,c,h,u,f]=nl[n],{colors:d=[r,s,o,a],hair:g=l,ear:x=c,nose:p=h,width:m=u,marks:T=[]}=i.look||{},[b,_,w,A]=d,E=B=>new v(B),I=(B,V,K)=>B.clone().lerp(V,Math.min(1,Math.max(0,K))),M=(B,V,K)=>Tt.smoothstep(B,V,K),y=E(b),S=E(_),L=E(w),O=E(A),z=E(2629918),H=T.includes("tanPoints")?E(15655114):null,D=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function W(B,V,K,ae,ie){let xe=.014*Math.sin(47*B+13*V)*Math.sin(68*K)+.007*Math.cos(52*V+58*B),Z=n==="justin"||n==="sable"||n==="alma"||n==="pepper",$=I(S,y,M(V+xe,(Z?.49:.65)+.16*K,(Z?.64:.84)+.13*K));if(n==="justin"&&K>.1&&($=I($,y,M(V,.32,.54))),n==="klepa")return I(y,S,Math.max(1-M(V,.32,.49),M(K,.38,.46)*(1-M(V,.6,.77))));if(n==="alfa"||n==="kira"){let ue=n==="alfa"?.072:.049;return I($,L,(1-M(Math.abs(B)+xe,ue*.35,ue))*M(K,.348,.451)*(1-M(V,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&($=I(S,y,M(V+xe,.57,.765)*(1-M(K,.19,.4)))),n==="sanni"&&($=I(L,y,M(V+xe,.43,.69)*(1-M(K,.24,.43)))),n==="brindle"&&($=I($,y,.24+.19*Math.sin(75*K+24*V+5*Math.sin(11*V)))),n==="alma"&&($=I($,y,(1-M(K,.27,.39))*M(V+xe*.9,.422,.542))),n==="mars"){let ue=.09+.04*Math.cos(36*V)+.018*Math.cos(64*B)-Math.abs(B-.014);return I($,L,M(ue+xe,-.007,.019)*M(K,.34,.45)*(1-M(V,.81,.88)))}if(n==="pirate"){let ue=1-M(Math.abs(B-.015)+xe,.022,.103);return I($,L,ue*M(K,.38,.48)*(1-M(V,.72,.84)))}if(n==="justin")return I($,L,(1-M(V+xe,.346,.438))*.91);if(T.includes("bib")&&($=I($,L,M(K,.28,.434)*(1-M(Math.abs(B),.054,.155)))),T.includes("star")){let ue=1-M(Math.abs(B+.009+xe*.46),.007,.029+.024*(1-M(V,.56,.63)));$=I($,E(16249319),ue*M(K,.365,.436)*M(V,.46,.535)*(1-M(V,.665,.72)))}return T.includes("tan")&&($=I($,L,1-M(V+xe,.24,.44))),D||($=I($,L,Math.max(1-M(V+xe,.34,.49),M(K+xe,.32,.46)*(1-M(Math.abs(B),.025,.165))))),$}function R(B,V,K){let ae=Math.abs(B),ie=I(S,y,M(V+.032*Math.sin(B*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(ie=I(ie,L,Math.max((1-M(V,-.075,.012))*M(ae,.025,.085),1-M(ae,.012,.052))),ie=I(ie,y,M(V,.025,.125)*M(ae,.015,.11))),n==="kira"&&(ie=I(ie,L,(1-M(ae,.004,.042))*(1-M(V,-.04,.024)))),n==="klepa"&&(ie=I(y,S,Math.max(1-M(V,-.065,.001),1-M(Math.hypot(ae-.052,V-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(ie=I(S,y,M(ae,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(ie=I(ie,L,.82*(1-M(Math.hypot(ae-.071,V-.042),.028,.07))),ie=I(ie,O,M(ae,.111,.149)*.82)),n==="sanni"&&(ie=I(ie,L,Math.max(1-M(ae,.018,.052),1-M(V,-.02,.04)))),n==="alma"&&(ie=I(ie,S,M(V,.04,.109)*.68)),n==="snow"&&(ie=I(ie,O,M(ae,.065,.132)*M(V,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(ie=I(ie,z,M(K,.09,.235))),!D&&n!=="pirate"&&(ie=I(ie,L,(1-M(V,-.102,-.043))*.8)),T.includes("mask")&&(ie=I(ie,z,M(K,.09,.19))),T.includes("cap")&&(ie=I(ie,O,M(V,-.045,.085))),T.includes("brows")&&(ie=I(ie,L,1-M(Math.hypot(ae-.074,V-.069),.013,.033))),H){let Z=1-M(Math.hypot((ae-.041)/.023,(V-.062)/.022),.39,1),$=M(ae,.03,.063)*(1-M(V,-.064,-.012))*M(K,-.016,.075);ie=I(ie,L,Math.max(Z*M(K,.066,.115),$)),ie=I(ie,H,$*(1-M(K,.19,.305))),ie=I(ie,y,(1-M(ae,.027,.059))*M(K,.09,.19)*M(V,-.101,-.048)),ie=I(ie,H,(1-M(V,-.115,-.072))*M(K,.06,.169))}T.includes("blaze")&&(ie=I(ie,L,1-M(ae,.013,.043))),T.includes("grey")&&(ie=I(ie,E(12236208),M(K,.09,.21)*.93)),T.includes("tan")&&(ie=I(ie,L,(1-M(V,-.08,-.013))*.76));let xe=Math.hypot((ae-.073)/.055,(V-.027)/.038);return ie=I(ie,z,.68*(1-M(xe,.42,1.26))*M(K,.035,.115)),ie}function F(B,V,K){if(!t)return;let[ae,ie,xe,Z,$,ue,ge,ce]=t[4],_e=B/.146,j=(.026-V)/.083,U=M(K,.137,p),le=ge-(xe+$)*.5,G=ce-(ue+Z)*.5,te=(xe+$)*.5+_e*($-xe)+le*U,Q=(Z+ue)*.5+_e*(ue-Z)+Math.max(0,j)*G*.46+Math.min(0,j)*($-xe)*(n==="charlie"?.68:.49)+G*.54*U,pe=Math.hypot((Math.abs(B)-.073)/.033,(V-.027)/.019),he=(n==="mars"?1-.8*M(K,.19,.28):1)*M(pe,.91,1.69)*(1-M(Math.abs(B),.101,.15))*M(V,-.097,-.04)*(1-M(V,.084,.144))*M(K,.035,.115);return[te/ae,1-Q/ie,he]}return{type:n,marks:T,portrait:t,dark:y,tan:S,pale:L,tip:O,hair:g,ear:x,nose:p,width:m,build:f,coat:W,face:R,projection:F,black:D}}function zc(i){let e=i.portrait,t=new Rr({vertexColors:!0,side:Wt,map:Pf(),specular:3420728,shininess:28}),n=e&&new Bt(Rf["dog"+e[2]]);return n&&(n.colorSpace=Ht,n.needsUpdate=!0),t.onBeforeCompile=r=>{n&&(r.uniforms.picture={value:n});let s=`varying vec3 dogUV; varying vec3 coatData;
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
   `)},t.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",t}function Dx(i,e,t){let{joint:n,loft:r,ell:s}=i,{width:o,nose:a,type:l,hair:c,ear:h,face:u,projection:f,tip:d,pale:g,black:x}=e,p=R=>new v(R),m=p(1512726),T=p(592138),b=p(16447469),_=.928,w=.441,A=l==="charlie"||l==="milly"||e.marks.includes("beard"),I=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([R,F,B,V])=>[w+R,0,_+F,B*o,V]);r("z",I,(R,F,B)=>u(R/o,F-_,B-w),t,e.marks.includes("tanPoints")?40:36,3,A?.034:c*.48,R=>{let F=R[0]/o,B=R[1]-_,V=R[2]-w,K=Math.exp(-((V-.137)**2)/.0011-(B-.028)**2/.0011);return A&&(R[1]+=.019*Math.exp(-((Math.abs(F)-.071)**2)/.0016-(B-.062)**2/7e-4)),R[2]-=K*.011*Math.exp(-((Math.abs(F)-.073)**2)/65e-5),f(F,B,V)});let M=n(t,0,_-.085,w+.096),y=e.marks.includes("tanPoints")?p(14273465):x?e.tan:l==="pirate"?p(10194049):g,S=(R,F,B,V)=>[w+R,0,_+B,F*o,V],L=[S(.056,.026,-.086,.026),S(.114,.09,-.093,.052),S(.168,.077,-.114,.039),S(a*.81,.062,-.122,.027),S(a*.937,.049,-.12,.025),S(a*.97,.006,-.119,.005)];r("z",L,(R,F,B)=>F>_-.122?m:y,M,18,2,A?.04:.009),r("z",[S(.117,.017,-.082,.011),S(.165,.079,-.09,.023),S(a*.86,.067,-.104,.022),S(a,.026,-.093,.016)],p(e.motion?2168858:3481121),t,16,2),e.motion&&r("z",[S(.117,.052,-.079,.024),S(.166,.062,-.09,.021),S(a*.65,.05,-.099,.02),S(a*.794,.023,-.102,.015),S(a*.84,.002,-.103,.01)],(R,F,B,V,K)=>p(2693404).multiplyScalar(.69+.19*K+.12*Math.abs(V)),(R,F,B,V,K)=>[t,M,.5-.5*K],12,1);let O=n(M,0,_-.093,w+.146),z=e.motion?Uf(n,O,a):O,H=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:A?.028:.024;r("z",[S(.125,.021,-.085,.009),S(.189,.051,-.088,.015),S(a*.88,.049,-.092,.014),S(a+.006,.046,-.104,.012),S(a+H+.005,.042,-.118-H*.24,.013),S(a+H+.009,.029,-.134-H*.35,.009),S(a+H+.01,.001,-.142-H*.37,.001)],(R,F,B,V,K,ae)=>{let ie=e.motion?.21+.89*Tt.smoothstep(ae,.29,.82):.54+.52*ae;return p(13138051).multiplyScalar(ie*(1-.24*Math.exp(-V*V*65)+.13*K))},z,20,3,-1,(R,F,B,V)=>{e.motion||(R[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*V*V),R[1]+=.008*F*F*V+.006*F*V,R[2]-=.003*Math.exp(-F*F*38)}),r("z",[S(a-.044,.014,-.014,.01),S(a-.027,.041,-.022,.027),S(a-.004,.046,-.023,.031),S(a+.017,.041,-.024,.028),S(a+.024,.022,-.021,.021),S(a+.026,.001,-.026,.002)],(R,F,B)=>{if(l==="simon"){let V=1-Tt.smoothstep(Math.abs(R+.004)+.15*Math.abs(F-_),.016,.046);return p(5652029).lerp(p(13864841),V)}if(l==="belyash"){let V=Math.max(0,1-Math.abs(R)*21+.15*Math.sin(245*R+180*F));return p(4733497).lerp(p(13340034),V*(F>_-.032?.9:.35))}return e.look?p(e.look.nose).multiplyScalar(F>_-.012?1.54:.83):F>_-.012?p(4407105):p(2367779)},t,22,2,-1,(R,F,B)=>{R[0]*=1+.22*B,R[2]-=.003*Math.exp(-F*F*70)*Math.max(0,-B)});let D=[],W=[];for(let R of[-1,1]){s(t,R*.024,_-.022,w+a+.022,.011,.007,.0045,T),s(t,R*.024,_-.014,w+a+.022,.01,.0015,.002,p(5722712));let F=R*.073*o,B=n(t,F,_+.027,w+.129),V=l==="ice"||l==="sanni",K=l==="pirate"&&R===-1;if(D.push({eye:B,pirate:K}),e.look&&Lf[l])Df(i,e,D.at(-1),R,F,_,w);else if(K)r("z",[[w+.123,F,_+.027,.033,.004],[w+.14,F,_+.026,.028,.003],[w+.148,F,_+.027,.014,.002]],m,t,14,1,0,(j,U)=>{j[1]+=.008*U*U,j[2]-=.011*U*R});else{let j=n(B,F,_+.027,w+.147);D.at(-1).pupilBone=j;let U=e.look?p(e.look.iris):p(V?10077142:l==="mars"||l==="justin"?10050341:A?5781811:7685418),le=e.look?.0082:V?.0068:.0091,G=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,le+8e-4,le+8e-4],[.1515,le,le],[.153,2e-4,2e-4]];r("z",G.map(([te,Q,pe])=>[w+te,F,_+.027,Q,pe]),(te,Q,pe,he,me,Ye)=>{let Ge=Math.round(Ye*(G.length-1));return Ge===0?u(te/o,Q-_,pe-w):Ge===1?m.clone().lerp(u(te/o,Q-_,pe-w),.23):Ge===2?me<0?p(4536113):T:Ge<6?p(2169114):Ge<8?U.clone().multiplyScalar((.81-.43*me+.17*Math.sin(he*32+me*19))*(Ge===6?1:.64)):T.clone().lerp(p(3225152),Math.max(0,me)*.52)},(te,Q,pe,he,me,Ye)=>[B,j,Tt.smoothstep(Ye,.38,.77)],26,1,-1,(te,Q,pe,he)=>{let me=Math.max(0,1-he*2);te[1]+=(te[0]-F)*R*(e.look?.19:.13)-.005*pe*Math.abs(Q)*me,e.look&&(te[2]+=.0048,te[1]+=.0013*pe),te[2]-=(te[0]-F)*R*.44}),s(j,F-.004,_+.032,w+.153+R*.0018,.0032,.0026,.0014,b,8),s(j,F+.006,_+.025,w+.152-R*.0026,.0014,.001,9e-4,p(11844801),6)}for(let[j,U]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])s(t,R*j*.084*o,_-.064+(U-.24)*.29,w+U*(a/.317),.0025,.0029,.003,p(3615781),6);if(e.look){let j=p(12167312);r("y",[[_-.119,R*.051,w+a-.063,5e-4,.001],[_-.11,R*.054,w+a-.064,.004,.004],[_-.093,R*.054,w+a-.069,.006,.007]],j,t,8,2);for(let U=0;U<5;U++){let le=_-.061-.003*U,G=w+a-.06+.004*U;r("z",[[G-.077,R*(.133-.004*U)*o,le+.023-.01*U,1e-4,1e-4],[G-.025,R*.097*o,le+.007-.004*U,37e-5,37e-5],[G,R*.058*o,le,55e-5,55e-5]],p(U%2?5654847:14274243),t,5,2)}}let ae=n(t,R*.107*o,_+.085,w-.052),ie=h==="prick"||(e.marks.includes("odd")||!e.look&&l==="justin")&&(l==="bublik"?R<0:R>0),xe=h==="drop",Z=h==="rose",$=e.motion?l==="skay"?n(ae,R*.178*o,_+.186,w-.058):Nf(n,ae,R,ie):null;W.push({node:ae,s:R,foldBone:$,pointed:ie}),l==="skay"&&$&&R>0&&s($,.169*o,_+.177,w-.008,.024,.007,.015,p(14987835),8);let ue=$?(j,U,le,G,te,Q)=>[ae,$,Tt.smoothstep(Q,.55,.84)]:ae,ge=xe?l==="mars"?1:A?.91:.81:Z?.385:l==="ginger"?.38:.5,ce=ie?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,Z?.158:.157,-.012,.037,.058],[.128-ge*.088,Z?.173:.177,.006,.038,.077],[.128-ge*.178,Z?.183:.18,.025,.031,.067],[.128-ge*.224,Z?.188:.168,.054,.021,.043],[.128-ge*.241,Z?.193:.157,.078,.003,.006]],_e=l==="stanley"&&e.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&e.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:e.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?ce.map(([j,U,le,G,te])=>[.07+(j-.07)*.77,.09+(U-.09)*.75,-.055+(le+.055)*.69,G*.82,te*.72]):ce;r("y",_e.map(([j,U,le,G,te])=>[_+j*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),R*U*o*(l==="klepa"||l==="mila"?1.23:1),w+le,G,te]),(j,U,le,G,te,Q)=>{if(ie&&te<0){let pe=Math.max(0,1-1.6*G*G)*Math.sin(Qn*Q),he=p(l==="alma"?6570546:5584693).lerp(g,.26*Math.abs(G));if(e.marks.includes("wideEars")||l==="skay"){let me=p(l==="skay"?5786439:9797998);return d.clone().lerp(me,pe*(1-.64*Q)*(.77+.21*Math.sin(17*G+10*Q)))}return d.clone().lerp(he,pe)}return!ie&&Q>.44&&te<-.4?d.clone().lerp(e.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*G*R+.22*Math.cos(8*G+4*Q)):d.clone().multiplyScalar(.78+.36*Q)},ue,18,3,c*(A?.79:.54),(j,U,le,G)=>{if(e.marks.includes("wideEars")&&(j[0]+=R*.099*G,j[1]+=(R>0?.033:.041)*G),e.look){let te=e.look;if(j[0]=R*.107*o+(j[0]-R*.107*o)*te.earW+R*.15*(te.earSpread-1)*G,j[1]=_+.083+(j[1]-_-.083)*te.earH,l==="shannon"){let Q=Tt.smoothstep(G,.49,1);j[0]+=R*.022*Q,j[1]-=(R<0?.038:.021)*Q,j[2]+=.062*Q}if(l==="ember"&&R>0&&(j[0]+=.046*G,j[1]-=.028*G),l==="judy"&&(j[1]-=.022*G,j[2]-=.104*G,j[0]-=R*.021*G),l==="gladiolus"&&(j[1]+=.019*G,j[0]-=R*.021*G,j[2]-=.035*G),l==="shannon"&&(j[0]+=R*.013*G,j[2]+=.021*G),l==="michael"&&(j[1]-=R*.019*G,j[0]+=R*.019*G),l==="bublik"&&R>0&&(j[1]+=.024*G,j[0]+=.02*G),(l==="lilu"||l==="umka"||l==="michael")&&(j[0]+=R*.062*G),l==="stanley"){let Q=Tt.smoothstep(G,.49,1);j[0]-=R*.019*G,j[1]+=Q*(R<0?.042+.022*U:.016+.014*U-.026*Math.exp(-32*(U-.14)**2)),j[2]+=.022*Q}if(l==="rudik"&&(j[0]+=R*.052*G,j[1]-=.03*G),l==="adel"&&(j[0]-=R*.019*G,j[2]+=.021*G),l==="veterok"&&R<0){let Q=Tt.smoothstep(G,.6,1);j[1]-=.044*Q,j[2]+=.056*Q}if(l==="dimon"&&(j[0]+=R*.023*G,j[1]+=(R<0?.041:.026)*G+.019*Math.sin(Math.PI*G),j[2]-=.034*G),l==="milly"&&(j[0]-=R*.018*G,j[1]+=(R<0?.009:-.026)*G,j[2]-=.048*G),l==="freesia"&&(j[0]-=R*.009*G,j[1]+=.024*G,j[2]+=.021*G),l==="roy"&&(j[1]-=(R<0?.016:.029)*G),l==="tolik"&&(j[0]-=R*.027*G,j[1]+=.024*G),l==="belyash"&&(j[0]+=R*(R>0?.041:.009)*G,j[1]-=(R>0?.013:.056)*G),l==="justin"&&(j[1]-=R*.028*G+.012,j[2]+=.022*G,j[0]+=R*(R<0?.003:-.044)*G,j[1]+=(R<0?.044:.011)*G,j[2]+=(R>0?.022:-.04)*G),l==="alfa"&&(j[1]+=(R<0?.019:.031)*G),l==="leya"&&(j[2]-=.115*G,j[0]-=R*.016*G),l==="alya"&&(j[0]+=R*.022*G,j[1]-=(R>0?.015:.004)*G,j[2]-=.055*G),l==="alma"&&(j[1]+=R*.009*G),l==="ginger"&&(j[0]+=R*(R<0?.045:.008)*G,j[1]+=(R<0?.039:-.019)*G+.022*Math.sin(Math.PI*G),j[2]+=(R<0?-.018:.008)*G),l==="fiona"&&(j[0]+=R*.035*G,j[1]+=(.049-.013*R)*G-.028*Math.sin(Math.PI*G)),l==="klepa"&&(j[0]+=R*.025*G),(l==="klepa"||l==="mila")&&(j[1]+=.032*G,j[0]+=R*.022*G),l==="skay"){let Q=Tt.smoothstep(G,.62,1);j[0]+=R*(.026*Q+.005*G),j[1]-=(R>0?.011:.022)*Q+(R>0?0:.011*G),j[2]+=.066*Q}}ie?(j[0]-=R*.024*G,j[1]-=.028*G,j[2]-=.018*Math.max(0,-le)*(1-U*U)):(j[1]+=.011*R*G-.016*U*R+(Z?.014:0)*Math.sin(G*Qn),j[2]+=.009*Math.cos(U*4+R*G*3)*Math.sin(G*Qn)+.022*Math.sin(G*Qn)*U*R+.038*G*(Z?1:.4),j[0]-=R*.012*G*G)})}return{ears:W,eyes:D,jaw:M,tongue:O}}var Ux={justin:{traits:"4266, 4269, 4271 \u0438 4378. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E, \u043B\u0435\u0432\u043E\u0435 \u0437\u0430\u0433\u043D\u0443\u0442\u043E \u0432\u043F\u0435\u0440\u0451\u0434. \u0422\u0451\u043C\u043D\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0441\u043F\u0438\u043D\u0435.",skull:1.03,muzzle:.94,length:1.06,earW:1.12,earH:1.08,earSpread:1.07,eyes:.98,chest:1.03,legs:1.04,body:1,iris:10047516,nose:1512728,photo:.81,ear:"rose",fur:1.29,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=o((a-.058)/.059,(e-.071+.34*(a-.058))/.036);r.lerp(new v(2434865),.96*s(e,.044,.123)),r.lerp(new v(16179643),.92*l*s(t,-.025,.075)),r.lerp(new v(3420984),.95*o(i/(.022+.03*s(t,.121,.24)),(e+.013)/.083)*s(t,.055,.15)),r.lerp(new v(15255195),.72*o((a-.114)/.042,(e+.035)/.05))}if(n==="ear"&&(r.lerp(new v(2435122),i>0?.89:.68),i<0&&r.lerp(new v(12494212),.52*o((i+.145)/.036,(e-.105)/.042)*s(t,-.057,.015))),n==="body"){let l=Math.sin(87*t+4*Math.sin(52*i)+32*e);r.lerp(new v(5461082),(.15+.13*l)*s(e,.57,.72));let c=s(t,.245,.434);r.lerp(new v(1974310),.95*c*s(e,.462+.45*a,.565+.45*a)),r.lerp(new v(14924938),.9*c*s(e,.738,.865)*(1-s(a,.044,.126)))}n==="tail"&&r.lerp(new v(14337445),.85*s(-t,.495,.665)*(1-s(e,.697,.793))),n==="leg"&&r.lerp(new v(15653305),.84*(1-s(e,.235,.427)))}},belyash:{traits:"4367. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0432\u0438\u0441\u0430\u0435\u0442, \u043D\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u043E\u043C \u043B\u0435\u0432\u043E\u043C \u0440\u044B\u0436\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u0440\u043E\u0437\u043E\u0432\u0430\u0442\u044B\u0439 \u043D\u043E\u0441. \u0413\u043E\u043B\u043E\u0432\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430, \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0449\u0451\u043A\u0443 \u0432\u0438\u0434\u043D\u043E \u043F\u043B\u043E\u0445\u043E.",skull:.97,muzzle:.94,length:1.06,earW:.93,earH:1.15,earSpread:.9,eyes:.97,chest:1.04,legs:1.03,body:1,iris:3744796,nose:9000026,photo:.29,ear:"rose",fur:1.09,paint(i,e,t,n,r,s,o){n==="ear"&&(r.lerp(new v(16248543),.86),i>0&&r.lerp(new v(12550216),.94*o((i-.133)/.059,(e-.098)/.05))),n==="face"&&(r.lerp(new v(14929833),.43*o(i/.039,(e-.047)/.063)),r.lerp(new v(16776438),.84*s(t,.158,.24))),(n==="body"||n==="leg")&&r.lerp(new v(16448246),.53),n==="chin"&&r.lerp(new v(4863795),.86*s(t,.221,.313))}},mila:{traits:"4325. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0441\u0435\u0440\u044B\u0439 \u043B\u043E\u0431 \u0438 \u043A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0443 \u0438 \u0447\u0430\u0441\u0442\u044C \u0449\u0451\u043A.",skull:1.02,muzzle:.95,length:1,earW:1.12,earH:.85,earSpread:1.28,eyes:1.05,chest:1,legs:1,body:1,iris:4401436,nose:2236195,photo:0,ear:"prick",fur:1.16,paint(i,e,t,n,r,s,o){let a=Math.abs(i);n==="face"&&(r.lerp(new v(7366750),.85*s(e,.055,.113)),r.lerp(new v(7560007),.55*o(i/.019,(e-.055)/.056)),r.lerp(new v(15385752),.86*o((a-.072)/.044,(e-.063)/.028)),r.lerp(new v(16180936),.88*s(a,.071,.122)*(1-s(e,-.045,.017))),r.lerp(new v(4797227),.47*o((a-.072)/.037,(e-.016)/.036)*s(t,.04,.109))),n==="ear"&&r.lerp(new v(13279091),.59*s(e,.072,.16)),n==="body"&&r.lerp(new v(16772558),.91*s(t,.232,.387)*(1-s(e,.776,.957)))}},alfa:{traits:"2916 \u0438 4360. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043A\u0440\u0430\u043F \u043D\u0430 \u0433\u043E\u0440\u043B\u0435. \u0423 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0430\u044F \u0432\u0435\u0442\u0432\u044C. \u0427\u0430\u0441\u0442\u044C \u043F\u044F\u0442\u043D\u0430 \u0441\u043A\u0440\u044B\u0442\u0430 \u0440\u0435\u043C\u043D\u0451\u043C.",skull:1.02,muzzle:.99,length:1.1,earW:1.02,earH:.84,earSpread:1.04,eyes:.93,chest:1.02,legs:1,body:1,iris:5649706,nose:1710363,photo:.72,ear:"drop",fur:.84,paint(i,e,t,n,r,s,o){if(n==="face"&&r.lerp(new v(3618361),.57*o(i/.061,(e+.017)/.06)*s(t,.077,.204)),n==="chin"&&r.lerp(new v(10393235),.52*o(i/.048,(t-.209)/.077)),n==="body"){let a=s(t,.315,.413),l=o((i+.066-.62*(e-.546))/.04,(e-.546)/.071),c=o((i-.057+.95*(e-.578))/.032,(e-.578)/.038),h=o((i+.009)/.027,(e-.635)/.065),u=o((i+.006)/.069,(e-.782)/.101),f=.69+.3*Math.sin(177*i+49*e)*Math.sin(194*e-87*t);r.lerp(new v(1644827),a),r.lerp(new v(14934236),a*f*s(Math.max(c,l,h,u),.08,.82))}}},leya:{traits:"4355, 4356 \u0438 2249. \u0421\u0432\u0435\u0442\u043B\u0430\u044F \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0443\u0448\u0438 \u043E\u0442\u0432\u0435\u0434\u0435\u043D\u044B \u043D\u0430\u0437\u0430\u0434. \u0417\u0430 \u0441\u0432\u0435\u0442\u043B\u044B\u043C \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0441\u043F\u0438\u043D\u0430. \u0425\u0432\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u0443\u0447\u0435\u043D \u0432\u0432\u0435\u0440\u0445.",skull:.97,muzzle:.91,length:1.09,earW:.81,earH:.8,earSpread:.84,eyes:1.03,chest:.98,legs:1.02,body:1,iris:3745053,nose:1644829,photo:.32,ear:"rose",fur:1.12,paint(i,e,t,n,r,s,o){n==="face"&&(r.lerp(new v(16775660),.75*s(Math.abs(i),.019,.063)*(1-s(e,.05,.101))),r.lerp(new v(13215605),.51*o((i+.009)/.024,(e-.085)/.066)),r.lerp(new v(5851203),.73*o((Math.abs(i)-.073)/.037,(e-.026)/.022)*s(t,.054,.105)),r.lerp(new v(16379612),.79*s(t,.15,.25))),n==="ear"&&r.lerp(new v(15387807),.63),n==="body"&&(r.lerp(new v(14268294),.89*s(e,.45,.71)*(1-s(t,.118,.296))),r.lerp(new v(16775663),.91*s(t,.146,.338))),n==="tail"&&r.lerp(new v(16774107),.84*s(e,.715,.918))}},kira:{traits:"3971. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A. \u0414\u043B\u0438\u043D\u0430 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0430 \u043F\u043E \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u0443 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430.",skull:.96,muzzle:.92,length:1,earW:1.18,earH:1.23,earSpread:1.13,eyes:1.07,chest:.95,legs:1,body:1,iris:7750956,nose:1578522,photo:.88,ear:"prick",fur:.91,paint(i,e,t,n,r,s,o){if(n==="face"){let a=s(t,.147,.251),l=.006+.027*a;r.lerp(new v(2236451),.96*(1-s(Math.abs(i),.025,.053))),r.lerp(new v(16183784),s(t,.129,.232)*(1-s(Math.abs(i-.003),l*.32,l))*(1-s(e,-.007,.019))),r.lerp(new v(12170673),.43*o(i/.061,(e+.082)/.025)*a)}n==="chin"&&r.lerp(new v(16118249),.96*s(t,.147,.227)),n==="body"&&(r.lerp(new v(1578779),.94*s(t,.32,.42)*(1-s(e,.62,.765))),r.lerp(new v(15722974),.86*o((i+.009)/.046,(e-.761)/.079)*s(t,.322,.431)))}},klepa:{traits:"3909\u20133913 \u0438 4377. \u0423\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u043F\u0440\u0430\u0432\u0430\u044F \u0431\u0440\u043E\u0432\u044C \u0432\u044B\u0448\u0435 \u043B\u0435\u0432\u043E\u0439. \u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E, \u043F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u043D\u0430 \u043B\u0430\u043F\u0430\u0445.",skull:.99,muzzle:.92,length:1.01,earW:1.11,earH:.71,earSpread:1.1,eyes:1.03,chest:1.06,legs:1.02,body:1.02,iris:8865316,nose:1972768,photo:.79,ear:"prick",fur:1.11,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new v(1841697),.95*s(t,.068,.151)*(1-s(a,.026,.057))),r.lerp(new v(15706720),.97*o((a-.047)/.022,(e-(i<0?.075:.065))/.019)*s(t,.018,.079)),r.lerp(new v(14521171),.88*o((a-.057)/.032,(e+.059)/.045)*s(t,.097,.18)),r.lerp(new v(9734019),.8*s(t,.17,.241)*(1-s(e,-.098,-.049)))),n==="chin"&&r.lerp(new v(11379610),.91*s(t,.126,.22)),n==="body"){let l=s(t,.276,.402);r.lerp(new v(1513244),.99*l),r.lerp(new v(15915699),.93*o(i/.078,(e-.806)/.107)*l),r.lerp(new v(14328168),.97*o((a-.093)/.066,(e-.515+.18*a)/.049)*l),r.lerp(new v(15656923),.93*o((i+.005)/.025,(e-.472)/.059)*l)}n==="leg"&&(r.lerp(new v(14394212),.97*(1-s(e,.273,.407))),t>0&&r.lerp(new v(1775901),.98*s(e,.135,.269)*s(a,.089,.129)))}},alya:{traits:"3593\u20133596, 4127 \u0438 4295. \u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438 \u0438 \u0441\u0435\u0434\u043B\u043E. \u0412 \u043F\u043E\u043A\u043E\u0435 \u0443\u0448\u0438 \u0440\u0430\u0437\u0432\u0435\u0434\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u041D\u0430 3596 \u0438\u0445 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",skull:.98,muzzle:.91,length:1.07,earW:1.15,earH:1,earSpread:1.21,eyes:1.03,chest:1.03,legs:.97,body:1.025,iris:11692588,nose:2170144,photo:.87,ear:"rose",fur:.98,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new v(14990726),.85*s(t,-.032,.091)),r.lerp(new v(2104863),.91*s(a,.102,.136)*s(e,-.031,.049)),r.lerp(new v(5323058),.87*o(i/(.011+.038*s(e,.065,.129)),(e-.126)/.064)),r.lerp(new v(15385999),.86*o((a-.057)/.044,(e-.067)/.042)),r.lerp(new v(7491644),.67*o(i/.032,(e+.006)/.028)*s(t,.148,.247)),r.lerp(new v(15259846),.83*(1-s(e,-.078,-.027))*s(t,.123,.23))),n==="ear"&&(r.lerp(new v(3746856),.93*(1-s(a,.109,.154))),r.lerp(new v(14200185),.89*s(a,.134,.206))),n==="body"){let l=s(e,.435+.14*t,.566+.14*t),c=o(i/.074,(e-.696)/.181)*s(t,.315,.448);r.lerp(new v(2104866),.97*l),r.lerp(new v(15719353),.91*c)}n==="leg"&&(r.lerp(new v(14660987),.91*(1-s(e,.328,.522))),r.lerp(new v(16114370),.9*(1-s(e,.067,.145))))}}},Nx={skay:{traits:"\u0413\u0443\u0441\u0442\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u0438 \u043E\u0442\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A\u043E\u043D\u0446\u044B \u0443\u0448\u0435\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E 4375. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043F\u0430\u043B\u044C\u0446\u044B \u0438 \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u043D\u0430 \u0444\u043E\u0442\u043E 4162.",skull:1.04,muzzle:.95,length:1.02,earW:1.14,earH:1.02,earSpread:1.22,eyes:1.03,chest:1.03,legs:1,body:1,iris:10640180,nose:1644313,photo:.89,ear:"prick",fur:1.13,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.025,.11);r.lerp(new v(855569),.88*l*o((a-.078)/.044,(e-.041)/.049)),r.lerp(new v(4209978),.46*l*o(i/.052,(e-.04)/.109)),r.lerp(new v(5788498),.24*s(t,.17,.26)*o((a-.05)/.024,(e+.077)/.032))}n==="ear"&&r.lerp(new v(1644570),.69*s(e,.187,.251)),n==="body"&&(r.lerp(new v(1184535),.61*s(e,.48,.77)),r.lerp(new v(15657183),s(t,.372,.444)*o((i-.009)/.038,(e-.575)/.049)))}},fiona:{traits:"\u0428\u0438\u0440\u043E\u043A\u043E \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0438\u0441\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0449\u0451\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A \u043D\u0430 4376. \u041D\u0430 3941 \u0443\u0437\u043A\u0430\u044F \u0431\u0435\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043C\u0435\u0436\u0434\u0443 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0438 \u0440\u044B\u0436\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.02,muzzle:.98,length:1.05,earW:1.18,earH:.84,earSpread:1.29,eyes:1.07,chest:.97,legs:1,body:1,iris:6897697,nose:1906969,photo:.92,ear:"drop",fur:1.06,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.003,.085);r.lerp(new v(3679260),.86*l*o((a-.116+.25*e)/.022,(e-.082)/.075)),r.lerp(new v(15316075),.73*l*o((a-.057)/.034,(e-.073)/.039)),r.lerp(new v(7557696),.49*l*o(i/.023,(e-.117)/.072)),r.lerp(new v(3680032),.76*l*o((a-.066)/.032,(e-.023)/.033)),r.lerp(new v(15058845),.77*l*o((a-.082)/.069,(e+.067)/.051))}if(n==="chin"&&r.lerp(new v(16050904),.9*s(t,.14,.26)),n==="ear"&&(r.lerp(new v(13341015),.76*s(e,-.045,.124)),r.lerp(new v(5255717),.75*o((a-.15)/.036,(e-.054)/.027))),n==="body"){let l=s(t,.2,.39)*s(e,.45,.69);r.lerp(new v(2695969),.91*Math.max(l,s(e-.09*t,.52,.7)));let c=1-s(Math.abs(i-.006*Math.sin(32*e)),.009,.029+.033*s(e,.56,.81));r.lerp(new v(16182236),s(t,.36,.435)*c*s(e,.49,.59))}n==="leg"&&r.lerp(new v(14063961),.91*(1-s(e,.41,.62)))}},ginger:{traits:"\u041D\u0430 3889 \u0438 3890 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u043E\u0442\u0432\u0451\u0440\u043D\u0443\u0442\u043E \u043D\u0430\u0440\u0443\u0436\u0443, \u043B\u0435\u0432\u043E\u0435 \u043D\u0438\u0436\u0435. \u041D\u0430 3893 \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0437\u0430\u0433\u043D\u0443\u0442\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0445\u0432\u043E\u0441\u0442\u0430 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E 3881.",skull:1.05,muzzle:.97,length:.96,earW:.91,earH:1.04,earSpread:.9,eyes:.98,chest:1,legs:1,body:1.045,iris:7946785,nose:2169884,photo:.63,ear:"rose",fur:.87,paint(i,e,t,n,r,s,o){if(n==="face"){let a=s(t,.005,.087);r.lerp(new v(13994566),.68*s(e,.03,.107)),r.lerp(new v(7684135),.85*a*o((i+.005-.04*e)/.014,(e-.098)/.063)),r.lerp(new v(9063462),.65*s(t,.143,.218)*s(e,-.068,-.014)),r.lerp(new v(15384964),.6*a*o((Math.abs(i)-.098)/.041,(e+.051)/.055)),r.lerp(new v(12952961),.72*s(t,.19,.24)*(1-s(e,-.088,-.049)))}if(n==="chin"&&r.lerp(new v(15784640),.84*s(t,.14,.24)),n==="ear"){let a=o((Math.abs(i)-.139-.28*e)/.02,(e-.082)/.062);r.lerp(new v(7617567),.86*a),r.lerp(new v(14992541),.76*(1-s(e,i<0?.035:.003,i<0?.062:.026)))}(n==="body"||n==="leg")&&(r.lerp(new v(13732419),.85*(1-s(e,.38,.76))),r.lerp(new v(14986601),.65*s(t,.33,.45)*o(i/.11,(e-.62)/.18))),n==="tail"&&r.lerp(new v(15844739),.92*s(e+.23*t,.59,.87))}},mars:{traits:"\u041D\u0430 3857 \u0438 3860 \u0431\u0435\u043B\u044B\u0439 \u043A\u0440\u0430\u043F \u0441\u043B\u0435\u0432\u0430 \u043D\u0430 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0435. \u041D\u0430 \u0432\u0438\u0434\u0435\u043E 4313 \u0431\u0435\u043B\u043E\u0435 \u0433\u043E\u0440\u043B\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u043E \u043E\u0442 \u043F\u044F\u0442\u0435\u043D \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u0421\u043F\u0440\u0430\u0432\u0430 \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043E.",skull:.99,muzzle:1,length:1.03,earW:1.05,earH:.75,earSpread:1.07,eyes:.98,chest:.98,legs:1.065,body:1.02,iris:10313772,nose:1381913,photo:.43,ear:"drop",fur:.91,paint(i,e,t,n,r,s,o){if(n==="body"){let a=s(t,.311,.392),l=o((i+.012-.11*(e-.77))/.056,(e-.795)/.079),c=o((i-.079)/.067,(e-.536-.32*i)/.044),h=o((i+.079)/.065,(e-.533+.33*i)/.023),u=o((i+.083)/.054,(e-.524-.2*i)/.021),f=o((i+.052)/.024,(e-.589)/.036);r.lerp(new v(1710362),a),r.lerp(new v(16117989),a*s(Math.max(l,c,h,u,f),.16,.63))}if(n==="leg"){let a=(t>0?.083:.05)+.009*Math.sin(101*i+23*t);r.lerp(new v(16118501),1-s(e,a-.018,a+.014))}n==="face"&&(r.lerp(new v(1184277),.69*s(t,.102,.193)),r.lerp(new v(15065561),.94*o((i-.027)/.017,(t-.247)/.021)*s(e,-.026,.003)),r.lerp(new v(11314327),.39*s(t,.18,.27)*o((i-.055)/.033,(e+.087)/.02))),n==="chin"&&r.lerp(new v(14736079),.72*s(t,.215,.28)*(1-s(e,-.13,-.11)))}},alma:{traits:"\u0410\u043B\u044C\u043C\u0430 \u0441 \u0413\u0443\u0434\u0432\u0438\u043D\u043E\u043C, \u0432\u0438\u0434\u0435\u043E 894. \u041D\u0430 4251 \u0438 4259 \u0441\u0442\u043E\u044F\u0442 \u043E\u0431\u0430 \u0443\u0445\u0430. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0432\u043E\u0440\u043E\u0442\u043D\u0438\u043A \u0441 \u0442\u0451\u043C\u043D\u044B\u043C\u0438 \u043F\u0440\u044F\u0434\u044F\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430, \u0440\u044B\u0436\u0438\u0435 \u0431\u0451\u0434\u0440\u0430 \u0438 \u043F\u044B\u0448\u043D\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.02,muzzle:.92,length:1.075,earW:1.1,earH:1.075,earSpread:1.09,eyes:.94,chest:1.055,legs:.97,body:1.06,iris:5255970,nose:2301471,photo:.54,ear:"prick",fur:1.22,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.012,.097);r.lerp(new v(13670748),.82*s(e,.02,.095)),r.lerp(new v(8671793),.78*l*o(i/.021,(e-.086)/.064)),r.lerp(new v(16180934),.89*l*o((a-.105)/.059,(e+.018)/.058)),r.lerp(new v(4207149),.81*l*o((a-.091)/.044,(e-.031)/.014)),r.lerp(new v(6444362),.72*s(t,.15,.289)*s(e,-.078,-.027))}if(n==="ear"&&(r.lerp(new v(5846823),.75*o((a-.144)/.027,(e-.152)/.065)),r.lerp(new v(14928546),.72*s(a,.157,.186))),n==="body"){let l=s(t+.024*Math.cos(43*i+29*e),.23,.41)*s(e,.39,.66);r.lerp(new v(1644827),.87*(1-s(t,.12,.27))*s(e,.45,.63)),r.lerp(new v(15586739),.92*l);let c=o((a-.081-.34*(e-.59))/.038,(e-.706)/.151);r.lerp(new v(4207403),l*c*(.7+.23*Math.sin(112*i+43*e)))}n==="leg"&&(r.lerp(new v(12814931),.92*(1-s(t,-.24,-.1))*s(e,.09,.28)*(1-s(e,.45,.65))),r.lerp(new v(16050125),.85*(1-s(e,.13,t>0?.48:.29)))),n==="tail"&&(r.lerp(new v(11828297),.93*(1-s(t,-.71,-.43))),r.lerp(new v(15124380),.84*(1-s(e+.16*t,.55,.68))))}},charlie:{traits:"\u0427\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0433\u0443\u0441\u0442\u044B\u0435 \u0431\u0440\u043E\u0432\u0438 \u043D\u0430 1956. \u0411\u043E\u0440\u043E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0441\u0431\u043E\u043A\u0443 \u043D\u0430 4247. \u0427\u0451\u0440\u043D\u044B\u0435 \u043B\u0430\u043F\u044B \u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442 \u043D\u0430 2567.",skull:1.04,muzzle:1.11,length:1.045,earW:1.07,earH:.79,earSpread:1,eyes:.97,chest:1.07,legs:.99,body:1.025,iris:5453351,nose:1776414,photo:.54,ear:"drop",fur:1.13,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.031,.115),c=o((a-.077)/.054,(e-.066+.29*(a-.07))/.023);r.lerp(new v(4341825),.71*c*l),r.lerp(new v(1118741),.72*o(i/.019,(e-.084)/.077)*l),r.lerp(new v(5325627),.55*s(t,.157,.239)*o((a-.057)/.04,(e+.076)/.038))}n==="chin"&&r.lerp(new v(4997179),(.53+.21*Math.cos(128*i+25*e))*s(t,.135,.229)),(n==="body"||n==="ear"||n==="leg")&&(r.lerp(new v(1250069),.75),n==="body"&&r.lerp(new v(3287334),.47*s(t,.332,.439)*o(i/.134,(e-.626)/.18)))}},tolik:{traits:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C, \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0432\u043E\u043B\u043E\u0441\u043A\u0438 \u043F\u043E\u0434 \u043D\u043E\u0441\u043E\u043C \u043D\u0430 \u0444\u043E\u0442\u043E 4374. \u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0433\u0440\u0443\u0434\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0436\u0438\u0432\u043E\u0442\u0430 \u043D\u0430 3579.",skull:1.04,muzzle:.98,length:.95,earW:1.17,earH:1.05,earSpread:1.1,eyes:1.04,chest:1,legs:.95,body:.96,iris:5255207,nose:2170400,photo:.34,ear:"drop",fur:.82,paint(i,e,t,n,r,s,o){if(n==="face"){let a=Math.abs(i),l=s(t,.033,.115);r.lerp(new v(1118227),.82*l*o((a-.074)/.051,(e-.035)/.047)),r.lerp(new v(4144187),.44*l*o(i/.053,(e-.066)/.11)),r.lerp(new v(10064522),.36*s(t,.188,.29)*o((a-.042)/.036,(e+.089)/.024))}n==="chin"&&r.lerp(new v(10393742),.42*s(t,.205,.29)),n==="body"&&r.lerp(new v(12168348),.7*s(t,.37,.45)*o(i/.061,(e-.559)/.016)),n==="ear"&&r.lerp(new v(3157808),.52*(1-s(e,-.04,.132)))}}},Fx={stanley:{traits:"3288, 3289, 3293 \u0438 3508. \u041D\u0435\u0440\u043E\u0432\u043D\u044B\u0435 \u043A\u0440\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0443\u0448\u0435\u0439, \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u0441\u0435\u0434\u044B\u0435 \u0449\u0451\u043A\u0438. \u041D\u0430 \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u043B\u0430\u043F\u0435 \u0431\u0435\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0432\u044B\u0448\u0435.",skull:1.02,muzzle:.94,length:1.11,earW:1.04,earH:.82,earSpread:1.03,eyes:.98,chest:1.04,legs:1.04,body:1.06,iris:6305828,nose:1776416,photo:.22,ear:"prick",fur:1.14,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.012,.091);r.lerp(new v(1118230),.98*s(e,-.031,.02));let c=o((a-.063)/.044,(e-.066+.39*(a-.063))/.029);r.lerp(new v(13865298),.92*c*l),r.lerp(new v(14066028),.79*o((a-.093)/.052,(e+.012)/.035)*l),r.lerp(new v(15590614),.94*s(a,.048,.095)*(1-s(e,-.057,-.009))),r.lerp(new v(2367782),.96*s(t,.104,.21)*o(i/(.029+.047*s(t,.153,.245)),(e+.013)/.071)),r.lerp(new v(12236207),.71*o((a-.061)/.039,(e+.078)/.025)*s(t,.188,.24))}if(n==="chin"&&r.lerp(new v(12499377),.83*s(t,.135,.234)),n==="ear"){r.lerp(new v(1973020),.78);let l=o((a-.13)/.048,(e-.145)/.068)*s(t,-.062,-.035);r.lerp(new v(14393232),.62*l)}if(n==="body"){r.lerp(new v(1776416),.97*s(e,.357,.54));let l=o(i/.077,(e-.828)/.083),c=o(i/.116,(e-.478+.33*a)/.137);r.lerp(new v(15656923),.96*s(t,.254,.41)*Math.max(l,c))}if(n==="leg"){let l=i<0;r.lerp(new v(2565414),.92*s(e,.314,.54)),r.lerp(new v(12552282),.9*(1-s(e,.25,.44)));let c=t>0?l?.32:.094:l?.25:.12;r.lerp(new v(15854562),.97*(1-s(e+.011*Math.sin(52*i+22*t),c-.044,c+.042)))}n==="tail"&&r.lerp(new v(6906201),.68*(1-s(e,.575,.7))*s(-t,.427,.64))}},simon:{traits:"2544, 2546 \u0438 2549. \u0421\u0442\u043E\u044F\u0447\u0438\u0435 \u0440\u044B\u0436\u0435\u0432\u0430\u0442\u044B\u0435 \u0443\u0448\u0438, \u0440\u043E\u0437\u043E\u0432\u044B\u0439 \u043D\u043E\u0441 \u0438 \u0431\u0435\u043B\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u041F\u0430\u043B\u0435\u0432\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0435 \u0438 \u0431\u0435\u0434\u0440\u0435, \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:.97,muzzle:.91,length:1.09,earW:1.1,earH:1.11,earSpread:1.08,eyes:.95,chest:.99,legs:1.05,body:1.02,iris:7947814,nose:11630964,photo:.84,ear:"prick",fur:1.32,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new v(16776436),.84);let l=o((a-.078)/.038,(e-.068)/.051),c=o((a-.121)/.044,(e-.058)/.056);r.lerp(new v(14653790),.94*Math.max(l,c)*s(t,-.12,.049)),r.lerp(new v(15127752),.54*o(i/.068,(e+.015)/.052)*s(t,.205,.28))}if(n==="ear"&&(r.lerp(new v(14195037),.91*s(e,.051,.172)),r.lerp(new v(14065806),.92*o((a-.138)/.053,(e-.17)/.076)*s(t,-.056,-.033)),r.lerp(new v(16773079),.68*(1-s(e,.056,.124)))),n==="body"||n==="leg"){let l=.012*Math.sin(63*t+19*i)*Math.cos(57*e),c=o((t-.125-.39*(e-.74))/.077,(e+l-.738)/.118),h=o((t+.354+.28*(e-.62))/.102,(e+l-.598)/.159);r.lerp(new v(16776435),.79),r.lerp(new v(14790004),(i>0?.89:.62)*Math.max(c,h)),n==="leg"&&r.lerp(new v(15784388),.52*(1-s(e,.041,.107)))}n==="tail"&&(r.lerp(new v(16775660),.84),r.lerp(new v(15651757),.62*(1-s(-t,.417,.541)))),n==="chin"&&r.lerp(new v(16775663),.8*(1-s(e,-.126,-.106)))}},freesia:{traits:"3474\u20133477. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043B\u0431\u0443, \u043F\u043E\u0434\u043F\u0430\u043B\u0438\u043D\u044B \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445 \u0438 \u0433\u043E\u0440\u043B\u0435. \u0421\u043F\u0438\u043D\u0430 \u0441 \u0440\u044B\u0436\u0438\u043C \u043F\u043E\u0434\u0448\u0451\u0440\u0441\u0442\u043A\u043E\u043C, \u043B\u0430\u043F\u044B \u0440\u044B\u0436\u0438\u0435 \u0434\u043E \u043F\u0430\u043B\u044C\u0446\u0435\u0432.",skull:1.06,muzzle:1.02,length:.98,earW:1.05,earH:.96,earSpread:1.14,eyes:1.03,chest:1.08,legs:.97,body:1.025,iris:8803631,nose:1644570,photo:.69,ear:"fold",fur:1.27,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.031,.076);r.lerp(new v(1775381),.98*s(e,-.054,.051)),r.lerp(new v(10840375),.77*o((a-.061)/.041,(e-.06+.42*(a-.061))/.033)*l),r.lerp(new v(12814929),.89*o((a-.108)/.055,(e+.049-.32*(a-.1))/.052)),r.lerp(new v(4468776),.84*o((a-.08)/.026,(e+.002)/.049)*l),r.lerp(new v(2169883),.92*o(i/.022,(e-.095)/.09)*l),r.lerp(new v(3483171),.94*s(t,.113,.202)),r.lerp(new v(2629147),.75*s(t,.225,.298)*(1-s(e,-.074,-.021)))}if(n==="ear"&&r.lerp(new v(2431511),.86*(1-s(e,.051,.15))),n==="chin"&&r.lerp(new v(4272939),.89),n==="body"||n==="leg"){let l=.5+.5*Math.sin(104*t+68*e+21*i)*Math.sin(79*e-36*t),c=s(e-.12*t+.035*l,.372,.606);r.lerp(new v(10118715),.91),r.lerp(new v(1512726),(.99-.11*l)*c),n==="body"?(r.lerp(new v(3680545),.76*o((t-.264)/.068,(e-.721)/.176)),r.lerp(new v(13802081),.89*s(t,.338,.478)*o(i/.095,(e-.771)/.135))):r.lerp(new v(8998956),.72*(1-s(e,.061,.215)))}n==="tail"&&r.lerp(new v(2301726),.85*s(-t,.428,.706))}},gelya:{traits:"565, 566 \u0438 3478\u20133480. \u0428\u0438\u0440\u043E\u043A\u0430\u044F \u043F\u0430\u043B\u0435\u0432\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430, \u043C\u044F\u0433\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0443\u0448\u0438 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0433\u0443\u0431. \u0413\u0440\u0443\u0434\u044C \u0438 \u043D\u0438\u0437 \u0445\u0432\u043E\u0441\u0442\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u0441\u043F\u0438\u043D\u044B.",skull:1.07,muzzle:1.12,length:1.02,earW:1.04,earH:1.07,earSpread:.98,eyes:.96,chest:1.055,legs:.98,body:1.045,iris:5255457,nose:1644827,photo:.35,ear:"drop",fur:1.19,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new v(15123864),.8),r.lerp(new v(16048062),.87*o((a-.095)/.073,(e+.044)/.066)),r.lerp(new v(12488799),.46*o((a-.086)/.043,(e-.063)/.025)*s(t,.02,.092)),r.lerp(new v(16246221),.82*s(t,.142,.222));let l=o((a-.053)/.039,(e+.09-.18*(a-.05))/.017);r.lerp(new v(3681061),.94*l*s(t,.135,.192))}n==="chin"&&r.lerp(new v(3746856),.93*s(e,-.134,-.102)),n==="ear"&&(r.lerp(new v(11830356),.82),r.lerp(new v(15057559),.84*s(e,-.013,.129))),(n==="body"||n==="leg")&&(r.lerp(new v(13606245),.86),r.lerp(new v(15583635),.73*(1-s(e,.349,.712))),n==="body"?(r.lerp(new v(15981754),.83*s(t,.271,.451)*(1-s(a,.04,.161))),r.lerp(new v(16772046),.63*(1-s(e,.339,.451)))):r.lerp(new v(12290136),.78*(1-s(e,.091,.34)))),n==="tail"&&r.lerp(new v(15979689),.77*(1-s(e,.48,.631)))}},milly:{traits:"4273, 2932, 895 \u0438 948. \u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0433\u0440\u0443\u0434\u0438 \u0438 \u0443\u0448\u0430\u0445, \u0443\u0437\u043A\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0434\u044B\u043C\u0447\u0430\u0442\u044B\u0435 \u043F\u0440\u044F\u0434\u0438 \u043D\u0430 \u0441\u043A\u0443\u043B\u0430\u0445. \u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0445\u0432\u043E\u0441\u0442.",skull:1.03,muzzle:.91,length:1.065,earW:1.19,earH:1.1,earSpread:1.14,eyes:1.055,chest:1.06,legs:.98,body:1.015,iris:8472357,nose:1644828,photo:.43,ear:"fold",fur:1.16,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"&&(r.lerp(new v(2170656),.87),r.lerp(new v(8614754),.55*o((a-.096)/.042,(e+.019)/.052)*s(t,.023,.099)),r.lerp(new v(1184277),.84*o((a-.073)/.044,(e-.034)/.039)*s(t,.023,.099)),r.lerp(new v(7628638),.62*o(i/.041,(e-.039)/.09)*s(t,.064,.148)),r.lerp(new v(1644828),.87*s(t,.175,.273))),n==="ear"&&r.lerp(new v(5983813),.59*s(a,.127,.218)),n==="chin"&&r.lerp(new v(2499624),.87),n==="body"||n==="tail"||n==="leg"){let l=Math.sin(58*t+38*e+3*Math.sin(47*i))*Math.cos(57*e-18*t);r.lerp(new v(1842208),.92),r.lerp(new v(5457732),(.27+.22*l)*s(e,.34,.648)),n==="body"&&r.lerp(new v(1315864),.72*s(t,.218,.441)*(1-s(e,.48,.744))),n==="leg"&&r.lerp(new v(3157296),.53*(1-s(e,.058,.197)))}}}},Ox={adel:{traits:"4023, 4027 \u0438 \u0432\u0438\u0434\u0435\u043E 4031. \u0423\u0437\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0441\u0435\u0434\u0438\u043D\u0430 \u043F\u043E \u043E\u0431\u0435\u0438\u043C \u0441\u0442\u043E\u0440\u043E\u043D\u0430\u043C \u043C\u043E\u0440\u0434\u044B, \u0431\u0435\u043B\u0430\u044F \u0448\u0435\u044F \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0431\u0435\u043B\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B.",skull:1.09,muzzle:1.18,length:.84,earW:.77,earH:.82,earSpread:.78,eyes:.96,chest:1.09,legs:.97,body:1,iris:4795425,nose:1446935,photo:.71,ear:"prick",fur:.87,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new v(3618619),.92),r.lerp(new v(1184278),.94*o((a-.061)/.041,(e-.045)/.057)*s(t,.016,.095)),r.lerp(new v(6776167),.57*o(i/.04,(e-.024)/.085)*s(t,.058,.17)),r.lerp(new v(11841449),.48*o(i/.035,(t-.213)/.017)*s(e,-.04,.002));let l=s(t,.156,.23)*(1-s(e+.004*Math.sin(185*t),-.097,-.037));r.lerp(new v(14999254),l*(.63+.36*s(a,.013,.067)))}if(n==="chin"&&r.lerp(new v(12828346),.79*s(t,.166,.243)*(1-s(e,-.129,-.106))),n==="ear"&&r.lerp(new v(1644828),.46+.47*s(e,.124,.211)),n==="body"){let l=s(e,.66,.79)*s(t+.019*Math.sin(i*31),.209,.278),c=s(t,.258,.407)*(1-s(a,.102,.164));r.lerp(new v(2105382),.98),r.lerp(new v(16051944),Math.max(l,c))}if(n==="leg"){let l=t>0?.36+.08*(t-.25):.089;r.lerp(new v(2302502),.98),r.lerp(new v(15920872),1-s(e+.009*Math.sin(57*i+32*t),l-.028,l+.028))}n==="tail"&&r.lerp(new v(2302502),.79)}},dimon:{traits:"4033, 4034, 4038 \u0438 \u0432\u0438\u0434\u0435\u043E 4041. \u0421\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430 \u043B\u0431\u0443, \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u0430\u0441\u043A\u0430 \u0441 \u0431\u0435\u043B\u044B\u043C \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043A\u043E\u043C. \u0423\u0448\u0438 \u0441\u043B\u043E\u0436\u0435\u043D\u044B \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",skull:1.14,muzzle:1.27,length:.78,earW:1.07,earH:1.02,earSpread:1.18,eyes:1.01,chest:1.12,legs:.96,body:1.01,iris:10771239,nose:1578265,photo:.79,ear:"rose",fur:.92,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,.005,.089);r.lerp(new v(14132851),.92);let c=o((a-.009-.11*e-.004*Math.sin(75*e))/.012,(e-.105)/.059),h=o((a-.049-.3*(e-.084))/.012,(e-.099)/.068);r.lerp(new v(4993057),.85*Math.max(c,h)*l),r.lerp(new v(3548704),.94*l*o((a-.075+.38*(e-.025))/.031,(e-.042)/.052)),r.lerp(new v(3353128),.96*s(t-.34*e,.134,.21)),r.lerp(new v(15062725),.76*o(i/.012,(t-.202)/.017)*s(e,-.03,.004))}if(n==="chin"&&(r.lerp(new v(2170397),.97),r.lerp(new v(16116703),.95*s(t,.166,.223)*(1-s(a,.022,.052))*(1-s(e,-.128,-.102)))),n==="ear"&&(r.lerp(new v(12685411),.82),r.lerp(new v(6437174),.88*o((a-.163)/.047,(e-.106)/.047)*s(t,-.057,.008))),n==="body"){r.lerp(new v(9856834),.65*s(e,.654,.81)*(1-s(t,.086,.319)));let l=s(t,.295,.413)*(1-s(a,.095,.154));r.lerp(new v(16774631),l)}n==="leg"&&(r.lerp(new v(12882273),.94*(1-s(e,.375,.63))),r.lerp(new v(16445666),1-s(e,t>0?.092:.056,t>0?.155:.097))),n==="tail"&&r.lerp(new v(12618843),.84*s(-t,.45,.69))}},veterok:{traits:"3388, 3389 \u0438 3392. \u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u043B\u043E\u0431, \u0442\u0451\u043C\u043D\u044B\u0435 \u0443\u0433\u043E\u043B\u043A\u0438 \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u0440\u043E\u0432\u0430\u0442\u0430\u044F \u043C\u043E\u0440\u0434\u0430. \u0418\u043D\u043E\u0433\u0434\u0430 \u0441\u0433\u0438\u0431\u0430\u0435\u0442 \u043F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E. \u0425\u0432\u043E\u0441\u0442 \u043F\u043E\u0434\u043D\u044F\u0442 \u043A\u0440\u044E\u0447\u043A\u043E\u043C.",skull:.97,muzzle:.93,length:1.05,earW:1.04,earH:1.14,earSpread:1.12,eyes:.97,chest:.98,legs:1.04,body:1.06,iris:6306341,nose:2301990,photo:.45,ear:"prick",fur:1.04,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.014,.099);r.lerp(new v(16050125),.85*s(e,.035,.126)),r.lerp(new v(13149561),.68*o(i/.042,(e-.039)/.056)*l),r.lerp(new v(5390907),.87*l*o((a-.069)/.037,(e-.019)/.039)),r.lerp(new v(16772557),.73*o((a-.106)/.047,(e+.032)/.029)*l),r.lerp(new v(4997952),.88*s(t,.17,.312))}n==="chin"&&r.lerp(new v(5719098),.87*s(t,.125,.25)),n==="ear"&&(r.lerp(new v(15058846),.7),r.lerp(new v(9857363),.72*o((a-.153)/.042,(e-.16)/.079)*s(t,-.062,-.026))),n==="body"&&(r.lerp(new v(11900788),.54*s(e,.58,.797)*(1-s(t,.13,.34))),r.lerp(new v(15785406),.81*s(t,.249,.404))),n==="leg"&&r.lerp(new v(14599068),.91*(1-s(e,.38,.69))),n==="tail"&&r.lerp(new v(10782309),.74*s(e,.77,.94)*s(-t,.47,.628))}},rudik:{traits:"3401, 3404, 3405 \u0438 3407. \u0423\u0448\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B, \u0440\u044B\u0436\u0438\u0435 \u0449\u0451\u043A\u0438, \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C, \u043A\u0440\u0430\u043F \u043D\u0430 \u043B\u0430\u043F\u0430\u0445, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0438\u0441\u0442\u044C \u0445\u0432\u043E\u0441\u0442\u0430. \u041D\u0430 3404 \u043C\u043E\u0440\u0434\u0430 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430.",skull:.94,muzzle:.89,length:1.13,earW:1.06,earH:1.03,earSpread:1.43,eyes:.96,chest:.97,legs:1.08,body:1.035,iris:7816229,nose:1447193,photo:0,ear:"prick",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new v(5324853),.92);let l=s(t,-.027,.073);r.lerp(new v(3353128),.92*l*o((a-.071)/.053,(e-.017)/.045)),r.lerp(new v(11894096),.81*l*o((a-.059)/.033,(e-.062)/.023)),r.lerp(new v(14198129),.96*l*(1-s(e+.14*t,-.026,.018))),r.lerp(new v(3156523),.95*l*(1-s(a,.011,.036+.05*t))*s(e,-.062,.019)),r.lerp(new v(3945521),.87*s(t,.247,.322))}if(n==="chin"&&r.lerp(new v(12554858),.72*(1-s(t,.166,.303))),n==="ear"&&(r.lerp(new v(3944492),.88),r.lerp(new v(11830899),.88*o((a-.139-.61*(e-.132))/.049,(e-.159)/.068)*s(t,-.066,-.03))),n==="body"){let l=.43+.027*Math.sin(17*t+6*i)+.105*s(t,.102,.293);r.lerp(new v(3813936),.95*s(e,l-.047,l+.067)),r.lerp(new v(16248547),Math.max(1-s(e,l-.067,l),s(t,.248,.391)*(1-s(a,.118,.165))))}if(n==="leg"){let l=t>0?.484+.58*(t-.22):.455+.43*(t+.313),c=s(Math.sin(131*i+66*t)*Math.cos(99*e+39*i),.55,.97);r.lerp(new v(4470834),.93),r.lerp(new v(16249065),1-s(e,l-.036,l+.022)),r.lerp(new v(8871493),.61*c*(1-s(e,.16,.383)))}n==="tail"&&r.lerp(new v(15524042),.98*s(-t,.513,.69))}},roy:{traits:"2969, 3310 \u0438 3311. \u0422\u0451\u043C\u043D\u044B\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u0438 \u0443 \u0433\u043B\u0430\u0437, \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0443\u0437\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0433\u0430\u043B\u0441\u0442\u0443\u043A \u043D\u0430 \u0433\u0440\u0443\u0434\u0438. \u041B\u0435\u0432\u0430\u044F \u043F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043B\u0430\u043F\u0430 \u0441\u0432\u0435\u0442\u043B\u0435\u0435 \u043F\u0440\u0430\u0432\u043E\u0439.",skull:1.01,muzzle:.98,length:1.01,earW:1.02,earH:1.07,earSpread:1.02,eyes:1.02,chest:1,legs:1,body:1.025,iris:6766890,nose:1775382,photo:.34,ear:"fold",fur:.91,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){r.lerp(new v(13804141),.94);let l=s(t,.016,.098),c=.072-.4*(e-.028);r.lerp(new v(2432284),.98*l*o((a-c)/(.016+.026*(1-s(e,.021,.078))),(e-.042)/.054)),r.lerp(new v(8739127),.56*l*o(i/.018,(e-.093)/.045)),r.lerp(new v(15783083),.82*l*o((a-.114)/.052,(e+.069)/.046)),r.lerp(new v(3352869),.96*Math.max(s(t,.127,.242),l*o((a-.093)/.043,(e+.036)/.027)))}if(n==="chin"&&r.lerp(new v(15851463),.94*s(t,.177,.288)*(1-s(e,-.13,-.11))),n==="ear"&&(r.lerp(new v(3154720),.93),r.lerp(new v(8871997),.82*o((a-.11)/.058,(e-.132)/.038))),n==="body"){let l=s(e+.023*Math.sin(13*t),.487,.617)*(1-s(t,.076,.31));r.lerp(new v(3485226),.92*l);let c=.029+.041*o((e-.542)/.085,0);r.lerp(new v(16378058),s(t,.325,.41)*(1-s(a,c*.54,c+.019)))}if(n==="leg"){let l=t>0?i>0?.337:.092:.161;r.lerp(new v(12816219),.92*(1-s(e,.31,.565))),r.lerp(new v(15785152),.95*(1-s(e,l-.042,l+.042)))}n==="tail"&&r.lerp(new v(12026453),.91*s(-t,.46,.59))}}},Bx={vincent:{traits:"3408, 3410, 3411, 3413. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0439 \u043B\u043E\u0431, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0434\u0443\u0433\u0438 \u043D\u0430\u0434 \u0443\u0437\u043A\u0438\u043C\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0438 \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u0430\u044F \u043C\u0430\u0441\u043A\u0430. \u0422\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u043F\u043B\u0435\u0447\u0430\u0445.",skull:1.04,muzzle:.98,length:1.13,earW:1.01,earH:1.04,earSpread:1.19,eyes:.94,chest:1.04,legs:1.06,body:1.09,iris:6569513,nose:1513244,photo:.49,ear:"prick",fur:1.2,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.04,.086);r.lerp(new v(4539466),.84),r.lerp(new v(12631738),.9*s(e,.042,.149));let c=o((a-.065)/.056,(e-.063+.42*(a-.065))/.023);r.lerp(new v(14999510),.9*c*l),r.lerp(new v(10394263),.88*o((a-.124)/.039,(e+.012)/.072)),r.lerp(new v(2631471),.88*o(i/.024,(e-.031)/.066)*l),r.lerp(new v(1579296),.85*o((a-.079)/.052,(e-.038+.27*(a-.079))/.013)*l),r.lerp(new v(2565678),.99*s(t,.104,.191)),r.lerp(new v(14998989),.93*c*l),r.lerp(new v(1118486),.92*s(t,.165,.26)*(1-s(e,-.087,-.048)))}if(n==="chin"&&r.lerp(new v(2236709),.95),n==="ear"&&(r.lerp(new v(3157296),.81),r.lerp(new v(10054756),.8*o((a-.139)/.047,(e-.15)/.086)*s(t,-.065,-.031))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(61*e-33*t+18*i)*Math.cos(73*t+39*i);r.lerp(new v(9934229),.84),r.lerp(new v(3749950),(.59+.36*l)*s(e,.45,.77)),r.lerp(new v(2368555),.86*o((t-.183-.46*(e-.66))/.076,(e-.643)/.227)),r.lerp(new v(12565168),.78*o((t-.397)/.13,(e-.798)/.084)),n==="leg"&&r.lerp(new v(15328991),.95*(1-s(e,.088,.192)))}n==="tail"&&(r.lerp(new v(10920090),.81*(1-s(e+.47*-t,.849,.934))),r.lerp(new v(1908003),.9*s(-t,.71,.874)))}},shannon:{traits:"3362, 3364\u20133367, 3369. \u0417\u0430\u0433\u043D\u0443\u0442\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438 \u0443\u0448\u0435\u0439, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u043E\u0432\u0430\u043B\u044B \u0432\u043E\u043A\u0440\u0443\u0433 \u0442\u0451\u043C\u043D\u044B\u0445 \u0433\u043B\u0430\u0437 \u0438 \u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043D\u043E\u0441\u043A\u0438.",skull:.97,muzzle:.91,length:1.07,earW:1.04,earH:.8,earSpread:1.02,eyes:1.08,chest:.94,legs:1.06,body:1.04,iris:5781029,nose:1381399,photo:.65,ear:"prick",fur:1.03,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.023,.074);r.lerp(new v(4802121),.84),r.lerp(new v(11182491),.63*o(i/.071,(e-.121)/.058)),r.lerp(new v(12431005),.76*o((a-.115)/.046,(e+.039)/.058));let c=o((a-.074)/.043,(e-.031+.29*(a-.074))/.049);r.lerp(new v(15851464),.99*l*c),r.lerp(new v(2170401),.88*o((a-.081)/.05,(e-.045-.15*(a-.081))/.012)*l),r.lerp(new v(2433830),.93*o(i/(.018+.032*s(t,.113,.191)),(e-.026)/.089)*l),r.lerp(new v(2697003),.98*s(t,.132,.209)),r.lerp(new v(1381399),.83*s(t,.18,.251)*(1-s(e,-.079,-.027)))}if(n==="ear"&&(r.lerp(new v(3353127),.8),r.lerp(new v(10645593),.87*o((a-.135)/.05,(e-.14)/.052)*s(t,-.062,-.023)),r.lerp(new v(6574154),.77*s(e,.176,.208))),n==="chin"&&r.lerp(new v(2697002),.92*s(t,.095,.163)),n==="body"||n==="leg"){let l=.5+.5*Math.cos(e*82+t*38)*Math.sin(t*61-i*59);r.lerp(new v(10853521),.73),r.lerp(new v(2960432),(.98-.25*l)*s(e+.029*l-.13*t,.457,.65)),r.lerp(new v(14929846),.89*o((e-.783-.4*(t-.351))/.096,(t-.374)/.142)),n==="leg"&&r.lerp(new v(15787220),.96*(1-s(e+.01*Math.sin(t*55),.123,t>0?.266:.194)))}n==="tail"&&r.lerp(new v(9603457),.66*(1-s(e+.49*-t,.838,.924))*(1-s(-t,.69,.8)))}},ember:{traits:"3393, 3396\u20133398. \u041F\u044B\u0448\u043D\u044B\u0435 \u0442\u0451\u043C\u043D\u044B\u0435 \u0449\u0451\u043A\u0438, \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u043D\u0438\u0437 \u043C\u043E\u0440\u0434\u044B, \u0440\u044B\u0436\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0435 \u043B\u0430\u043F\u044B \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043F\u044F\u0442\u043D\u043E \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:1.12,muzzle:.93,length:1.04,earW:1.07,earH:.93,earSpread:1.25,eyes:1.04,chest:1.09,legs:.96,body:1.05,iris:9588777,nose:2366748,photo:.52,ear:"prick",fur:1.38,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.037,.089);r.lerp(new v(2367781),.95),r.lerp(new v(9206898),.62*o((a-.119)/.045,(e+.012-.51*(a-.119))/.029)),r.lerp(new v(15122321),.91*l*o((a-.064)/.037,(e-.039+.36*(a-.064))/.051)),r.lerp(new v(3350557),.85*l*o((a-.081)/.044,(e-.035-.29*(a-.081))/.014)),r.lerp(new v(1644573),.89*l*o(i/.019,(e-.076)/.078)),r.lerp(new v(6965302),.92*s(t,.127,.209)),r.lerp(new v(15785406),.92*s(a,.022,.069)*(1-s(e,-.082,-.012))*s(t,.076,.155)),r.lerp(new v(3548968),.83*o(i/.047,(e+.023)/.048)*s(t,.16,.265))}if(n==="chin"&&r.lerp(new v(15060920),.94),n==="ear"&&(r.lerp(new v(3154467),.81),r.lerp(new v(13736803),.88*o((a-.139)/.055,(e-.143)/.067)*s(t,-.062,-.028))),n==="body"||n==="leg"){let l=.5+.5*Math.sin(62*e+53*t)*Math.cos(37*i-38*t+21*e);r.lerp(new v(2170659),.92),r.lerp(new v(9466460),(.15+.46*l)*o((e-.56)/.228,(t+.18)/.5)),r.lerp(new v(11766114),(.31+.48*l)*o((e-.769)/.082,(t-.391)/.16)),r.lerp(new v(15849137),.92*o(i/.046,(e-.468)/.053)*s(t,.351,.42)),n==="leg"&&r.lerp(new v(13933150),.96*(1-s(e,.231,.394)))}n==="tail"&&r.lerp(new v(9859670),.7*(1-s(e-.43*t,.83,.917)))}},gladiolus:{traits:"67, 3470\u20133473. \u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0432\u0438\u0441\u043A\u0430\u043C, \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0431\u043E\u0440\u043E\u0434\u0430 \u0438 \u0442\u0451\u043C\u043D\u0430\u044F \u0441\u043F\u0438\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u043B\u0435\u0432\u044B\u043C\u0438 \u0431\u043E\u043A\u0430\u043C\u0438.",skull:1.08,muzzle:1.08,length:1.05,earW:.87,earH:.91,earSpread:.98,eyes:.97,chest:1.12,legs:1.01,body:1.12,iris:6305055,nose:1512982,photo:.74,ear:"fold",fur:1.22,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.026,.091);r.lerp(new v(11764301),.92),r.lerp(new v(6109472),.88*o(i/.019,(e-.114)/.078)),r.lerp(new v(5059878),.89*s(a,.097,.149)*s(e,.019,.082)),r.lerp(new v(14793089),.93*o((a-.097)/.064,(e+.028)/.054)),r.lerp(new v(14397300),.81*o((a-.067)/.051,(e-.066)/.029)*l);let c=o((a-.073)/.039,(e-.025-.24*(a-.073))/.024),h=o((a-.118)/.051,(e-.026+.1*(a-.118))/.008);r.lerp(new v(2496785),.98*Math.max(c,h)*s(t,.009,.078)),r.lerp(new v(7492405),.83*s(t,.142,.252)*o(i/.034,(e+.017)/.079)),r.lerp(new v(2958881),.94*s(t,.221,.313))}if(n==="chin"&&r.lerp(new v(9007187),.78*s(t,.114,.241)),n==="ear"&&(r.lerp(new v(4270103),.94),r.lerp(new v(9921329),.83*s(e,.062,.16))),n==="body"||n==="leg"){let l=.5+.5*Math.cos(56*e-29*i)*Math.sin(66*t+21*e);r.lerp(new v(12817760),.85),r.lerp(new v(3748394),(.97-.31*l)*s(e-.19*t+.046*l,.458,.672)),r.lerp(new v(14336667),.92*s(t,.239,.441)),n==="leg"&&r.lerp(new v(12949857),.94*(1-s(e,.25,.48)))}n==="tail"&&(r.lerp(new v(5522486),.91),r.lerp(new v(13937264),.9*s(e,.784,.97)))}},johnny:{traits:"3453, 3455, 3456 \u0438 3459. \u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u0447\u0451\u0440\u043D\u044B\u0439 \u043A\u043B\u0438\u043D \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430, \u0441\u0432\u0435\u0442\u043B\u044B\u0435 \u0441\u043A\u0443\u043B\u044B.",skull:1.01,muzzle:.98,length:1.16,earW:1.06,earH:1.08,earSpread:.97,eyes:.93,chest:1.06,legs:1.04,body:1.03,iris:5846816,nose:1644828,photo:.8,ear:"prick",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.021,.096);r.lerp(new v(12618843),.91);let c=s(e+.48*Math.max(0,a-.063),.041,.097);r.lerp(new v(1843242),.99*c),r.lerp(new v(15384728),.94*o((a-.061)/.044,(e-.064+.39*(a-.061))/.036)*l),r.lerp(new v(1381916),.99*o(i/.015,(e-.078)/.065)*l),r.lerp(new v(15056017),.9*o((a-.122)/.047,(e+.012)/.053)),r.lerp(new v(1842210),.95*o((a-.084)/.057,(e-.029-.12*(a-.084))/.02)*l),r.lerp(new v(3552058),.97*s(t,.113,.19)),r.lerp(new v(15847852),.93*o((a-.06)/.037,(e-.065+.35*(a-.06))/.023)*l),r.lerp(new v(1776160),.97*s(t,.174,.259)*(1-s(e,-.086,-.043)))}if(n==="chin"&&r.lerp(new v(2564903),.87*s(t,.103,.19)),n==="ear"){r.lerp(new v(10050612),.85);let l=o((a-.127)/.049,(e-.181)/.098)*s(t,-.073,-.031);r.lerp(new v(3941158),.97*l),r.lerp(new v(2038556),.76*s(e,.197,.278))}if(n==="body"||n==="leg"){r.lerp(new v(13671785),.85);let l=s(e-.19*t+.019*Math.cos(31*t+15*e),.391,.543);r.lerp(new v(1909033),.98*l),r.lerp(new v(14860692),.88*o((e-.754+.49*a)/.078,(t-.414)/.158)),r.lerp(new v(15783601),.87*o(i/.09,(e-.479)/.091)*s(t,.328,.405)),n==="leg"&&r.lerp(new v(14859406),.87*(1-s(e,.133,.322)))}n==="tail"&&r.lerp(new v(14134907),.76*(1-s(e+.36*-t,.81,1.01)))}}},kx={bublik:{traits:"2528 \u0438 2530. \u041F\u0440\u0430\u0432\u043E\u0435 \u0443\u0445\u043E \u0441\u0442\u043E\u0438\u0442, \u043B\u0435\u0432\u043E\u0435 \u0441\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0422\u0451\u043C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u043E\u0442 \u0433\u043B\u0430\u0437 \u043A \u0443\u0448\u0430\u043C, \u0434\u0432\u043E\u0439\u043D\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438.",skull:.97,muzzle:.93,length:1.04,earW:1.07,earH:1.04,earSpread:1.14,eyes:1.02,chest:.92,legs:1.05,body:1.03,iris:8999725,nose:1907488,photo:.45,ear:"fold",fur:1.12,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.067,.065);r.lerp(new v(4273973),.95),r.lerp(new v(14326625),l*(1-s(e,.052,.145))),r.lerp(new v(15580291),.77*o((a-.093)/.066,(e+.041)/.048)*l);let c=o((e-.026+.24*(a-.073))/.012,(a-.103)/.063),h=o(i/(.01+.23*Math.max(0,e)),(e-.09)/.063);r.lerp(new v(2432542),.89*Math.max(c,h)*l),r.lerp(new v(8543296),.7*o(i/.043,(t-.211)/.072)*s(e,-.045,.003));let u=o((e+.075-.34*(.25-t))/.02,(t-.195)/.061);r.lerp(new v(3156267),.92*Math.max(u,s(t,.222,.298)))}if(n==="chin"&&r.lerp(new v(3024164),s(t,.168,.261)),n==="ear"){r.lerp(new v(3155238),.84);let l=i<0?o((a-.151)/.041,(e-.177)/.057):o((a-.132)/.049,(e-.134)/.043);r.lerp(new v(12356445),.88*l)}if(n==="body"){let l=.485+.07*Math.sin(10*t)+.014*Math.cos(52*t+9*i),c=s(t,.254,.413),h=e-.87*a,u=o((h-.63)/.063,0)+.72*o((h-.496)/.026,0);r.lerp(new v(12882788),.93),r.lerp(new v(3419177),.96*Math.max(s(e,l-.054,l+.13)*(1-c),Math.min(1,u)*c)),r.lerp(new v(16182236),.96*c*o(i/.037,(e-.427)/.063))}n==="leg"&&(r.lerp(new v(14001005),.95),r.lerp(new v(4668210),.92*s(e+.25*t,.378,.679))),n==="tail"&&r.lerp(new v(14003324),.74*s(-t,.495,.656)*(1-s(e,.82,.993)))}},lilu:{traits:"1382, 1384 \u0438 1385. \u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438 \u043D\u0430\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438, \u0447\u0451\u0440\u043D\u0430\u044F \u043C\u043E\u0440\u0434\u0430 \u0438 \u0431\u0435\u043B\u0430\u044F \u0433\u0440\u0443\u0434\u044C. \u041D\u0430 \u0441\u043F\u0438\u043D\u0435 \u0447\u0451\u0440\u043D\u043E\u0435 \u0441\u0435\u0434\u043B\u043E.",skull:1.02,muzzle:1.06,length:.98,earW:1.2,earH:1.04,earSpread:1.19,eyes:1.08,chest:1.02,legs:1.02,body:1.02,iris:7882016,nose:1644315,photo:.73,ear:"prick",fur:1.23,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.016,.087);r.lerp(new v(14001522),.96),r.lerp(new v(16049873),.98*(1-s(e,-.067,.014))*s(a,.037,.106));let c=o((a-.055+.29*(e-.055))/.018,(e-.052)/.032),h=o((e-.03+.2*(a-.073))/.014,(a-.078)/.044);r.lerp(new v(3943206),.98*l*Math.max(c,h));let u=s(t-.39*e,.112,.209),f=o((a-.078)/.031,(e+.046)/.039)*l;r.lerp(new v(2104866),Math.max(u,.97*f))}if(n==="chin"&&r.lerp(new v(2170144),.97*s(t,.121,.189)),n==="ear"){r.lerp(new v(9200714),.88);let l=.148+.61*(e-.128);r.lerp(new v(14992575),.87*o((a-l)/.053,(e-.172)/.081)*s(t,-.089,-.035))}if(n==="body"){r.lerp(new v(13935214),.93);let l=s(e+.032*Math.sin(15*t),.391,.557)*(1-s(t,.023,.274));r.lerp(new v(2104865),.98*l);let c=Math.max(1-s(e,.35,.437),s(t,.278,.449)*(1-s(a,.071,.149)));r.lerp(new v(16775404),.98*c)}n==="leg"&&(r.lerp(new v(14528383),.97),r.lerp(new v(16775145),.94*Math.max(1-s(e,.093,.184),1-s(a,.049,.097)))),n==="tail"&&(r.lerp(new v(3484198),.94),r.lerp(new v(16379612),.99*Math.max(s(-t,.71,.83),1-s(e,.448,.62))))}},judy:{traits:"2361 \u0438 2367\u20132369. \u041C\u044F\u0433\u043A\u0438\u0435 \u0441\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0443\u0448\u0438, \u0442\u0451\u043C\u043D\u044B\u0435 \u0432\u0435\u043A\u0438 \u0438 \u0443\u0433\u043E\u043B\u043A\u0438 \u043F\u0430\u0441\u0442\u0438. \u0411\u0435\u043B\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u0433\u0440\u0443\u0434\u0438, \u043F\u0430\u043B\u044C\u0446\u0430\u0445 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0445 \u043B\u0430\u043F \u0438 \u043A\u043E\u043D\u0446\u0435 \u0445\u0432\u043E\u0441\u0442\u0430.",skull:.98,muzzle:.93,length:1.08,earW:.94,earH:.83,earSpread:.91,eyes:1.04,chest:1.04,legs:.97,body:1.045,iris:5516314,nose:1644058,photo:.47,ear:"fold",fur:1.05,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.065,.055);r.lerp(new v(5849651),.94),r.lerp(new v(13142355),l*(1-s(e,.075,.155))),r.lerp(new v(15582348),.89*l*o((a-.112)/.047,(e+.049)/.066));let c=o((e-.029+.45*(a-.071))/.014,(a-.101)/.055);r.lerp(new v(3416867),.95*c*l),r.lerp(new v(9789497),.74*o(i/.034,(t-.18)/.074)*s(e,-.036,.01));let h=s(t-.73*e,.188,.236);r.lerp(new v(3745570),.96*Math.max(h,l*o((a-.082)/.028,(e+.043)/.035)))}if(n==="chin"&&r.lerp(new v(3548712),.95*s(t,.123,.204)),n==="ear"&&(r.lerp(new v(3746596),.83),r.lerp(new v(11696456),.82*o((a-.144)/.049,(e-.116)/.042))),n==="body"){let l=.496+.079*s(t,-.14,.229)+.019*Math.sin(54*t+19*i);r.lerp(new v(12157261),.89),r.lerp(new v(3615528),.98*s(e,l-.072,l+.083)*(1-s(t,.245,.455)));let c=o((i-.009)/.062,(e-.495)/.092),h=o((i+.005)/.026,(e-.624)/.156);r.lerp(new v(16774625),s(t,.312,.411)*Math.min(1,1.56*c+h))}n==="leg"&&(r.lerp(new v(12946263),.95),r.lerp(new v(4600874),.94*s(e,.47,.671)),t>0&&r.lerp(new v(16775144),1-s(e+.013*Math.sin(52*i),.05,.109))),n==="tail"&&(r.lerp(new v(4206891),.91),r.lerp(new v(16774371),s(e,.965,1.035)))}},umka:{traits:"2994\u20132998. \u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u044B\u0441 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0435\u0442\u043B\u044B\u043C\u0438 \u0431\u0440\u043E\u0432\u044F\u043C\u0438, \u0442\u0451\u043C\u043D\u0430\u044F \u043E\u0431\u0432\u043E\u0434\u043A\u0430 \u043A\u0430\u0440\u0438\u0445 \u0433\u043B\u0430\u0437, \u043A\u0440\u0435\u043C\u043E\u0432\u044B\u0435 \u0449\u0451\u043A\u0438, \u0433\u0443\u0441\u0442\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u0448\u0435\u0440\u0441\u0442\u044C \u043D\u0430 \u0448\u0435\u0435.",skull:1.1,muzzle:1.04,length:1.025,earW:.95,earH:.83,earSpread:1.24,eyes:.98,chest:1.06,legs:1.02,body:1.03,iris:7685153,nose:2104606,photo:.45,ear:"prick",fur:1.1,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.04,.086);r.lerp(new v(4276028),.96);let c=1-s(e+.13*(a-.089),-.033,.036);r.lerp(new v(16050386),.99*c);let h=o(i/.055,(e-.018)/.087),u=o((a-.052)/.047,(e-.051)/.057);r.lerp(new v(13080677),l*Math.min(1,h+u)),r.lerp(new v(16047032),.9*l*o((a-.044)/.025,(e-.072)/.035));let f=o(i/(.01+.22*Math.max(e-.035,0)),(e-.119)/.076),d=o((a-.073)/.037,(e-.027-.16*(a-.073))/.024);r.lerp(new v(2104862),.99*l*Math.max(f,d)),r.lerp(new v(6444104),.78*o(i/.039,(t-.245)/.062)*s(e,-.05,.014))}if(n==="chin"&&r.lerp(new v(16050648),.92),n==="ear"&&(r.lerp(new v(12888455),.92),r.lerp(new v(6509129),.84*o((a-.143-.86*(e-.115))/.039,(e-.139)/.049))),n==="body"){let l=s(t,.238,.48),c=.39+.058*Math.sin(11*t);r.lerp(new v(2105122),.98),r.lerp(new v(15655630),.98*Math.max(1-s(e,c-.044,c+.063),l));let h=o((e-.539-.91*a)/.062,0)+.63*o((e-.686-.8*a)/.058,0);r.lerp(new v(2499877),Math.min(.97,h)*l)}n==="leg"&&(r.lerp(new v(15325370),.98),r.lerp(new v(2828327),.97*s(e,t>0?.48:.35,t>0?.64:.63))),n==="tail"&&(r.lerp(new v(2170656),.96),r.lerp(new v(15126443),.85*s(-t,.468,.642)*(1-s(e,.656,.81))))}},michael:{traits:"\u0412\u0438\u0434\u0435\u043E 4334, 46, 58 \u0438 61 \u0441. \u0428\u0438\u0440\u043E\u043A\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0443\u0448\u0438, \u043F\u0430\u0440\u043D\u044B\u0435 \u0440\u044B\u0436\u0438\u0435 \u0431\u0440\u043E\u0432\u0438, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043E\u0442\u043C\u0435\u0442\u0438\u043D\u0430 \u043D\u0430\u0434 \u043D\u043E\u0441\u043E\u043C, \u0441\u0435\u0434\u0430\u044F \u043A\u0430\u0439\u043C\u0430 \u0433\u0443\u0431.",skull:.98,muzzle:.95,length:1.13,earW:1.09,earH:1.02,earSpread:1.21,eyes:1.07,chest:.97,legs:1.03,body:1.04,iris:4728091,nose:1578522,photo:.63,ear:"prick",fur:1.23,paint(i,e,t,n,r,s,o){let a=Math.abs(i);if(n==="face"){let l=s(t,-.018,.084);r.lerp(new v(2236453),.96);let c=o((a-.047-.23*(e-.069))/.017,(e-.069)/.026),h=o((a-.114)/.05,(e+.054)/.044);r.lerp(new v(13999458),l*Math.min(1,1.25*c+1.18*h)),r.lerp(new v(1380885),.88*l*o((a-.073)/.035,(e-.028)/.024));let u=s(t,.178,.277)*(1-s(e,-.088,-.032));r.lerp(new v(13287863),.93*u);let f=o((i+.004)/(.011+.022*s(t,.201,.276)),(t-.264)/.036);r.lerp(new v(14729902),.93*f*s(e,-.035,.001))}if(n==="chin"&&r.lerp(new v(14143168),.95*s(t,.167,.236)),n==="ear"&&(r.lerp(new v(1644315),.97),r.lerp(new v(10385499),.94*o((a-.158-.71*(e-.132))/.044,(e-.163)/.075)*s(t,-.089,-.038))),n==="body"){r.lerp(new v(2170658),.98);let l=s(t,.313,.455)*(1-s(a,.06,.134));r.lerp(new v(14796450),.97*Math.max(l,1-s(e,.348,.43)))}if(n==="leg"){r.lerp(new v(2433316),.96);let l=t>0?.391:.346;r.lerp(new v(13080160),.98*(1-s(e+.015*Math.sin(42*i+53*t),l-.084,l+.062))),r.lerp(new v(15984598),1-s(e,.074,.148))}n==="tail"&&(r.lerp(new v(2367005),.93),r.lerp(new v(13804918),.91*s(-t,.51,.66)*(1-s(e,.82,1.02))))}}},Lf={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function Df(i,e,t,n,r,s,o,a){let{joint:l,loft:c,ell:h,lidStrip:u}=i,{eye:f}=t,[d,g,x,p,m]=Lf[e.type],T=f.pivot.y,b=e.look?.eyes??1,_=new v(a?.iris??e.look.iris),w=a?.mask??((S,L,O)=>e.face(S/e.width,L,O)),A=l(f,r,T,o+.151),E=l(f,r,T,o+.155),I=l(f,r,T,o+.155);E.name="upperLid",I.name="lowerLid",A.name="pupil",Object.assign(t,{pupilBone:A,upper:E,lower:I,period:p,scan:m,s:n,scale:b,height:d});let M=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,x+7e-4,x+7e-4],[.1523,x,x],[.153,2e-4,2e-4]];c("z",M.map(([S,L,O])=>[o+S,r,T,L,O]),(S,L,O,z,H,D)=>{let W=Math.round(D*8);if(!W)return w(S,L-s,O-o);if(W<4)return new v(W===1?2169882:1512983);if(W===4)return _.clone().multiplyScalar(.25);if(W<7){let R=Math.atan2(H,z),F=1+.14*Math.sin(9*R)+.075*Math.cos(11*R+.7);return _.clone().multiplyScalar(F*(.82-.38*H)*(W===5?1:.74))}return new v(526089).lerp(new v(3160644),.33*Math.max(0,H))},(S,L,O,z,H,D)=>[f,A,Tt.smoothstep(D,.29,.51)],24,1,-1,(S,L,O,z)=>{let H=1-Tt.smoothstep(z,.25,.5);S[1]+=H*((S[0]-r)*n*g*.68-.004*O*Math.abs(L)),S[2]-=(S[0]-r)*n*.44+.012*(1-Tt.smoothstep(z,.125,.29))*Tt.smoothstep(L*n,.6,.98)});let y=o+(e.look?0:.0058);h(f,r-.0046,T+.0053,y+.1485+n*.002,.0028,.00175,.001,new v(13228515),8),h(f,r+.004,T-.005,y+.1475-n*.0018,.00145,75e-5,65e-5,new v(8814452),6);for(let S of[1,-1]){let L=S>0?E:I,O=S>0?.014:.01;u(12,5,S>0,(z,H)=>{let D=Math.max(0,1-z*z)**.81,W=r+z*(.023+.0024*H),R=T+(W-r)*n*g*.68+S*D*(O*d+[0,.0016,.0036,.008,.016][H]),F=o+[.156,.157,.156,.154,.117][H]-.008*z*z-(W-r)*n*.44,B=w(W,R-s,F-o).clone();e.look?.paint(W,R-s,F-o,"face",B,Tt.smoothstep,(K,ae)=>Math.exp(-K*K-ae*ae));let V=H<2?new v(S<0&&H===0?7492938:1446932):B.multiplyScalar([0,0,.32,.72,1][H]);return{p:[W,R,F],color:V,bind:[f,L,D*[1,.99,.9,.51,0][H]]}})}}var zx={justin:[.28,1.05,.04,1.59,.96,-1],belyash:[.05,0,0,1.19,.67,1],alfa:[.12,.24,-.02,1.45,.74,1],leya:[.31,.41,.01,1.68,.78,-1],klepa:[0,0,0,1.38,1.08,-1],alya:[0,0,0,1.16,1.15,1],skay:[.19,.4,-.01,1.43,.93,1],fiona:[0,0,0,1.69,1.04,-1],sanni:[.28,.97,-.34,1.58,1.1,1],ginger:[.15,.22,.02,1.37,.81,-1],mars:[.3,1.12,.15,1.71,.84,1],alma:[.23,.7,-.08,1.32,.89,-1],charlie:[.14,.36,-.03,1.42,.71,1],stanley:[.06,.12,-.06,1.35,.49,-1],simon:[.16,.45,-.04,1.34,1.05,1],freesia:[0,0,0,1.14,.68,-1],gelya:[0,0,0,1.2,.64,1],milly:[.19,.53,-.09,1.63,.74,-1],adel:[0,0,0,1.42,.73,1],dimon:[0,0,0,1.36,.84,-1],veterok:[.23,.81,-.14,1.62,1.14,-1],rudik:[.27,1.01,.13,1.73,1.19,1],roy:[.15,.47,.04,1.31,.7,-1],tolik:[.17,.41,.05,1.58,.65,1],vincent:[.07,0,0,1.28,1.02,1],shannon:[0,0,0,1.56,1.15,-1],ember:[0,0,0,1.19,1.08,1],gladiolus:[0,0,0,1.04,.56,1],johnny:[.27,1.08,.04,1.68,.98,-1],bublik:[0,0,0,1.5,1.06,-1],lilu:[.23,.21,0,1.52,1.12,1],judy:[.32,1.1,.38,1.87,.78,1],umka:[.055,.14,-.04,1.22,1.17,1],michael:[0,0,0,1.16,.97,-1]};function Uf(i,e,t){let n=i(e,0,.812,.441+t-.014);return n.name="tongueTip",(r,s,o,a,l,c)=>[e,n,Tt.smoothstep(c,.42,.8)]}function Nf(i,e,t,n){let r=e.pivot;return i(e,r.x+t*(n?.024:.043),r.y+(n?.086:.029),r.z+(n?0:.044))}function Vx(i,e,t,n,r,s){let o=e(t,0,.596,.116);o.name="ribs",r.name="jaw",s.name="tongue";for(let{node:w,foldBone:A}of n)w.name="ear",A.name="earTip";let[a,l,c,h,u,f]=i.motion,{smoothstep:d,lerp:g}=Tt,x=s.children[0],p,m=0,T=0,b=h*3.1+f;function _(w,A,E,I,M,y,S,L,O){let z=w.visit,H=w.pet||0,D=w.pickup||0,W=w.nap?.front||0,R=p===void 0?0:Math.min(.2,Math.max(0,A-p));p=A;let F=Math.max(w.moving?.65+.35*d(w.speed??1.5,1.3,3.8):0,H,.75*S,O);m+=(F-m)*(1-Math.exp(-R*(F>m?5:1.05))),T+=((w.moving?1:0)-T)*(1-Math.exp(-R*12));let B=d(Math.sin(E*.76+h)+.28*Math.sin(E*1.41),-.81,-.22),V=z?.partLips||0,K=Math.max(m,d(a,.075,.22)*B,.68*V)*(1-W),ae=g((.17+.115*h)*(1-.24*W),h*(.86+.25*m),K);b=(b+2*Qn*R*ae*(1+.064*Math.sin(.93*E)))%(2*Qn);let xe=(.5-.5*Math.cos(b+.17*Math.sin(b)))*(1-.43*K);o.scale.set(1+.036*xe,1+.019*xe,1),o.position.y=o.pivot.y-t.pivot.y+.0045*xe;let Z=Math.max(L,z?.close||0,W),$=Math.max(m,V),ge=g(1.07*a*B,Math.max(a,.104+.095*h),$)*(1+.096*Math.sin(b-.48))+.026*H;r.rotation.x=w.carry?.21:g(-.024+ge*(1-Z),.24,D);let _e=(w.carry?0:(1-d(D,0,.57))*(1-d(Z,.06,.88)))*g(l,Math.max(.29+.346*h,l),$),j=d(r.rotation.x,.025,l>0&&l<.2?.042:.112),U=Math.sin(b-1.11),le=T*Math.sin(4*Qn*y-.76),G=j*d(_e,0,.135),te=(.824+.149*_e+.013*U)*G;s.scale.set(G*(.85+.11*_e),G*(.57+.32*_e),te),s.position.y=-.008+.003*_e,s.rotation.x=-r.rotation.x*.175+.019*U,s.rotation.y=c*.78*_e,x.rotation.set(_e*(.145+.11*U+.099*le*m),_e*(.65*c+.047*Math.sin(E*2.7)),_e*(.37*c-.055*M));let Q=1-(w.nap?.eyes||0);for(let{node:pe,s:he,foldBone:me,pointed:Ye}of n){let Ge=he===f,N=Ye?.38:1,C=(z?.time??-1)-(Ge?0:.124),J=(z?.weight||0)*d(C,0,.18)*(1-d(C,.31,.78)),se=(E+(Ge?.07:0))%(4.1+h*1.2),de=d(se,1.4,1.51)*(1-d(se,1.51,1.83))*(Ge?1:.32),oe=(J+.63*de)*u*Q,Oe=4*Qn*y+(Ge?0:.73),Te=T*N*u*Q,Be=.12*S+.19*H+.14*O;pe.rotation.set(.16*L-.1*I*Q-.16*oe+.082*Te*Math.sin(Oe),Q*I*M*(he*M>0?.23:.09)-he*.11*oe,he*((z?.ears||0)-Be+.103*oe+.084*Te*Math.cos(Oe))+(z?.listen||0)*(he>0?1:.27)),me.rotation.set(.19*Te*Math.sin(Oe-1.06)+N*(.068*oe-.11*H),-.12*he*oe,he*(.13*Te*Math.cos(Oe-.95)-.1*L-.08*Be-.091*oe))}}return{pose:_,skin:(w,A,E)=>[t,o,d(E,-.24,.088)*(1-d(E,.23,.439))]}}function Hx(i,e){return function(n,r,s){let{loft:o,joint:a,ell:l}=n,c=.928,h=.441,u=.302,f=[],d=[],g=D=>new v(D),x=Tt.smoothstep,p=(D,W)=>Math.exp(-D*D-W*W),m=g(16183783),T=g(2633267),b=g(1117714),_=g(13678488),w=i===3,A=i>=2,E=(D,W,R,F)=>[h+D,0,c+W,R,F],I=[[-.198,-.016,.005,.006],[-.17,-.017,.104,.116],[-.112,-.01,.161,.156],[-.047,-.008,.169,.162],[.014,-.006,.175,.156],[.061,-.008,.165,.139],[.094,-.009,.15,.121],[.123,-.01,.124,.097],[.148,-.014,.098,.073],[.169,-.025,.078,.061],[.205,-.039,.068,.054],[.248,-.051,.064,.053],[.276,-.056,.059,.049],[.296,-.054,.05,.043],[.306,-.056,.034,.033],[.311,-.055,.002,.003]];function M(D,W,R){let F=Math.abs(D),B=p((F-.071)/.049,(W-.058)/.031),V=x(W+.48*F+.003*Math.sin(183*D+49*R),.062,.104),K=(1-x(Math.abs(D-.004*Math.sin(33*W)),.003,.014))*x(W,.033,.1),ae=Math.max(1-x(R,-.092,.047),V*(1-B),K),ie=p((F-.07)/.037,(W-.028-.27*(F-.07))/.023)*x(R,.055,.094);return m.clone().lerp(_,.6*p(F/.077,(W-.042)/.086)).lerp(T,ae).lerp(b,Math.min(1,ie*1.19)).multiplyScalar((.54+.46*x(W,-.15,-.045))*(1-.64*x(R,.264,.307)*x(W,-.1,-.046)))}let y=(D,W,R)=>[(499+177*D+44*W)/1024,1-(476-44*D+177*W)/1280,R];o("z",I.map(D=>E(...D)),(D,W,R)=>M(D,W-c,R-h),s,[0,32,52,64][i],Math.min(i+1,3),.014,D=>{let W=D[0],R=Math.abs(W),F=D[1]-c,B=D[2]-h,V=p((R-.07)/.035,(F-.028)/.027),K=x(B,.042,.098),ae=x(B,.13,.298);D[2]+=K*(.01*p((R-.07)/.045,(F-.063)/.021)-.009*V),D[1]-=.024*ae+.019*x(-F,.055,.15)*(1-x(B,.08,.17)),D[1]+=.011*x(R,.065,.114)*(1-x(F,-.071,.019))*K,D[0]*=1-.21*x(-F,.018,.151)*(1-x(B,.086,.16))+.018*p((F+.018)/.031,(B-.084)/.052)+.075*p((F+.05)/.045,(B-.211)/.072);let ie=W/.14-.117*ae,xe=(.028-F)/.14+.32*ae,Z=K*(1-x(R,.112,.166))*(1-x(xe,.38,.76))*(1-x(B,.211,.285))*x(Math.hypot((R-.07)/.03,(F-.028-.25*(R-.07))/.02),1.05,1.6);return y(ie,xe,Z)});let S=a(s,0,c-.069,h+.095),L=a(S,0,c-.077,h+.14),O=r.motion?Uf(a,L,u):L,z=g(2628384),H=(D,W,R,F=18,B)=>o("z",D.map(V=>E(...V)),W,R,F,2,0,B);H([[.083,-.06,.07,.042],[.132,-.068,.076,.04],[.18,-.099,.065,.028],[.246,-.129,.052,.022],[.278,-.142,.042,.017],[.289,-.14,.002,.003]],(D,W,R,F,B)=>z.clone().lerp(m,.57*x(-B,.55,1)),S),H([[.1,-.047,.074,.022],[.154,-.062,.078,.024],[.2,-.09,.07,.017],[.263,-.114,.056,.014],[.294,-.114,.039,.008],[.3,-.112,.002,.003]],z,s),H([[.105,-.061,.074,.021],[.157,-.072,.081,.036],[.201,-.085,.06,.034],[.251,-.115,.049,.03],[.278,-.119,.025,.022]],g(3151903),S),H([[.128,-.068,.021,.005],[.176,-.081,.043,.012],[.237,-.084,.041,.013],[.289,-.119,.037,.011],[.315,-.144,.032,.011],[.334,-.168,.03,.009],[.339,-.18,.023,.006],[.343,-.188,.013,.003],[.344,-.19,.001,.001]],(D,W,R,F,B,V)=>g(13662087).multiplyScalar((.12+.9*x(V,.45,.86))*(1-.29*Math.exp(-F*F*65)+.1*B)),O,22,(D,W,R,F)=>{r.motion||(D[0]-=.058*x(F,.32,.94));let B=x(F,.46,1);D[1]+=(.007*W*W*F-.007*W*F)*(1-x(F,.81,1))-.007*R*B,D[2]+=.009*R*B-.003*Math.exp(-W*W*45)*(1-B)}),o("z",[[u-.042,-.052,.02,.014],[u-.022,-.054,.036,.027],[u,-.056,.037,.031],[u+.014,-.058,.032,.028],[u+.02,-.06,.023,.02],[u+.022,-.061,.001,.001]].map(D=>E(...D)),(D,W,R,F,B)=>g(2499625).multiplyScalar(.55+.55*B+.42*Math.abs(F)),s,A?32:20,2,-1,(D,W,R)=>(D[0]*=1+.17*R,D[2]-=.002*Math.exp(-W*W*68)*Math.max(0,-R),[(510+1280*D[0]+310*(-.056-D[1]+c))/1024,1-(636-320*D[0]+1270*(-.056-D[1]+c))/1280,.78]));for(let D of[-1,1]){if(l(s,D*.0155,c-.064,h+u+.019,.008,.006,.003,b,10),A){l(s,D*.014,c-.07,h+u+.02,.004,9e-4,.001,g(7564656),8);let ae=g(13285785);o("y",[[c-.143,D*.051,h+.248,.001,.002],[c-.131,D*.054,h+.247,.004,.005],[c-.1,D*.054,h+.241,.006,.009]],ae,s,10,2);for(let ie=0;ie<4;ie++)l(S,D*(.009+ie*.009),c-.12,h+.275-ie*.004,.004,.005,.004,ae,8)}if(w)for(let ae=0;ae<6;ae++){let ie=c-.064-.004*ae,xe=h+.244+.004*ae;o("z",[[xe-.084,D*(.142-.005*ae),ie+.025-.011*ae,12e-5,12e-5],[xe-.025,D*.099,ie+.007-.004*ae,43e-5,43e-5],[xe,D*.061,ie,63e-5,63e-5]],g(ae%2?5589059:15326930),s,5,3)}let W=D*.071,R=a(s,W,c+.028,h+.132);if(e)f.push({eye:R}),e(n,r,f.at(-1),D,W,c,h,{mask:M,iris:10077148});else{let ae=a(R,W,c+.028,h+.15);f.push({eye:R,pupilBone:ae});let ie=g(10077148);o("z",[[.109,.035,.025],[.13,.03,.018],[.144,.025,.016],[.149,.021,.014],[.152,.019,.0135],[.153,.016,.013],[.154,.014,.0125],[.155,.011,.011],[.156,.0059,.0059],[.157,.0052,.0052],[.158,2e-4,2e-4]].map(([Z,$,ue])=>[h+Z,W,c+.028,$,ue]),(Z,$,ue,ge,ce,_e)=>{let j=Math.round(_e*10);return j===0?M(Z,$-c,ue-h):j===1?g(4863795):j<6?ce<0?g(2301473):b:j<9?ie.clone().multiplyScalar((j===6?.58:j===7?1:.72)*(.84-.52*ce+.14*Math.cos(32*ge+11*ce))):g(1187110)},(Z,$,ue,ge,ce,_e)=>[R,ae,x(_e,.42,.8)],A?36:20,1,-1,(Z,$,ue,ge)=>{let ce=1-x(ge,.28,.7),_e=D*(Z[0]-W);Z[1]+=.23*_e*ce-.005*ue*Math.abs($)*ce,Z[2]-=_e*.39+.001*$*$}),l(ae,W-.003,c+.032,h+.158+D*.002,.0021,.0015,.001,g(16383231),8),w&&l(ae,W+.006,c+.025,h+.156-D*.003,.001,7e-4,7e-4,g(10137523),6)}let F=a(s,D*.103,c+.09,h-.041),B=r.motion?Nf(a,F,D,!0):null;d.push({node:F,s:D,foldBone:B,pointed:!0});let V=B?(ae,ie,xe,Z,$,ue)=>[F,B,x(ue,.55,.84)]:F;o("y",[[.054,.097,-.045,.055,.035],[.107,.11,-.04,.065,.041],[.16,.119,-.039,.062,.032],[.218,.13,-.042,.042,.027],[.263,.141,-.043,.021,.015],[.272,.142,-.043,.008,.006],[.273,.143,-.045,.001,.002]].map(([ae,ie,xe,Z,$])=>[c+ae*.922,D*ie*.948,h+xe,Z*1.04,$]),(ae,ie,xe,Z,$,ue)=>{let ge=x(-$,.32,.92)*(1-x(ue,.54,.91));return g(10851457).lerp(m,(1-Math.abs(Z))*.58).lerp(g(4532770),ge)},V,A?32:18,i+1,.017,(ae,ie,xe,Z)=>(ae[2]-=.023*Math.max(0,-xe)*(1-ie*ie)*Math.sin(Z*Math.PI),ae[0]+=D*.004*Z*(D===1?1:-1),y(ae[0]/.14,(.028+c-ae[1])/.14,x(-xe,.12,.65)*(1-x(Z,.54,.78))*.88)))}if(A){let D=[s.parent,s,.37],W=g(4995117),R=g(9201210);o("y",[[.754,0,.332,.183,.212],[.759,0,.332,.185,.215],[.782,0,.337,.182,.208],[.786,0,.337,.179,.205]],(F,B,V,K,ae,ie)=>ie<.22||ie>.78?R:W,D,48,1,0,F=>{F[1]-=.033*x(F[2],.32,.52)}),l(D,.024,.732,.546,.012,.014,.005,R),l(D,.024,.708,.546,.018,.018,.004,R,18)}return{jaw:S,tongue:L,eyes:f,ears:d}}}function Gx(i,e){let t=new Rr({vertexColors:!0,side:Wt,map:Pf(),specular:3420728,shininess:39});return t.customProgramCacheKey=()=>"sanni-"+i,t.onBeforeCompile=n=>{let r=`varying vec3 dogUV; varying vec3 coatData;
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
    specularStrength*=coatData.x<0.0?1.6:coatData.x>0.5?0.035:0.14;`)},t}function Wx(i,e){let t=i.geometry,n=t.attributes,r=n.position,s=n.color,o=n.coatSurface,a=i.skeleton.bones,l=Tt.smoothstep,c=new v(1909030),h=new v(16381161),u=new v;for(let f=0;f<r.count;f++){let d=a[n.skinIndex.getX(f)],g=r.getX(f),x=r.getY(f),p=r.getZ(f);if(o.getX(f)<.5)continue;if(o.getZ(f)===1){let b=d===a[1]?.28:.58,_=w=>(r.array[3*f-3+w]+r.array[3*f+3+w])*.5;r.setXYZ(f,_(0)*(1-b)+b*g,_(1)*(1-b)+b*x,_(2)*(1-b)+b*p)}if(d.pivot?.z===-.415){let b=l(x,.906,1.06)*l(p,-.668,-.46);u.copy(c).lerp(h,b),s.setXYZ(f,u.r,u.g,u.b)}if(d!==a[1])continue;if(e>1&&x<.83&&x>.37&&p>.386){let b=l(p,.386,.485)*l(x,.37,.53)*(1-l(x,.67,.78));n.portrait.setXYZ(f,.431+g*1.07,1-(.787+(.609-x)*.77),b*.9)}let m=l(p,.286,.474)*(1-l(Math.abs(g),.086,.2)),T=1-l(Math.abs(x-.678-.54*Math.abs(g)),.008,.032);u.copy(h).lerp(c,l(x+.015*Math.sin(48*p+17*g),.43,.633)*(1-m*.99*(1-T*.89))),u.multiplyScalar((.6+.4*l(.84-x,.04,.16))*(.92+.08*Math.sin(40*g+17*p))),s.setXYZ(f,u.r,u.g,u.b)}if(e===1){t.setIndex(Array.from(t.index.array.subarray(0,t.userData.smoothCount)));return}e===3&&Ff(i)}function Ff(i,e=1,t=4300){let n=i.geometry,r=n.attributes,s=r.position,o=r.coatSurface,a=i.skeleton.bones,l=Object.fromEntries(Object.entries(r).map(([p,m])=>[p,Array.from(m.array)])),c=Array.from(n.index.array),h=Vc(t),u=new k,f=new k,d=new k;function g(p,m,T,b,_=1){let w=l.position.length/3;u.fromBufferAttribute(r.normal,p),f.copy(b).normalize(),d.crossVectors(f,u).normalize();for(let A of[-1,0,1]){for(let[I,M]of Object.entries(r))for(let y=0;y<M.itemSize;y++)l[I].push(M.array[p*M.itemSize+y]);let E=l.position.length-3;for(let I=0;I<3;I++)l.position[E+I]+=A?A*T*d.getComponent(I):m*f.getComponent(I),l.color[E+I]*=_*(A?.84:1.19);l.coatSurface[E+1]=A,l.coatSurface[E+2]=A?0:1,l.uv[l.uv.length-1]-=A?0:.034}c.push(w,w+1,w+2)}let x=new k;for(let p=0;p<s.count;p++){if(o.getX(p)<.5||o.getZ(p)||o.getY(p))continue;let m=s.getX(p),T=s.getY(p),b=s.getZ(p),_=a[r.skinIndex.getX(p)],w=_===a[2]&&Math.abs(m)>.096&&b<.56,A=_===a[1]&&T>.52,E=_.parent===a[2]&&_.pivot.y>1,I=_.pivot?.z===-.415;if(!(!w&&!A&&!E&&!I)&&!(A&&b<.14||w&&b<.31))for(let M=0;M<(E||A?2:3);M++)x.set(m*(E?1.8:4.7)+h()*.42-.21,E?.85:w?(T-.95)*6-.24:-.94,h()*.58-.41),I&&x.set(m*7,1,h()-.6),g(p,e*(E?.008:w?.014:.034)*(.51+h()*.81),22e-5+h()*39e-5,x,.69+h()*.56)}for(let[p,m]of Object.entries(r))n.setAttribute(p,new Pt(new m.array.constructor(l[p]),m.itemSize));n.setIndex(c)}function Xx(i,e){let t=Tt.smoothstep,n=(r,s)=>Math.exp(-r*r-s*s);return(r,s,o,a,l)=>{let c=o.isBone?o:o[0],h=e[2],u=e[3],[f,d,g]=r,x=Math.abs(f),p=d-.928,m=g-.441,T=s.clone(),b=c.parent===h&&c!==u&&c.pivot.y>1||c.parent?.parent===h&&c.parent.pivot.y>1,_=c.parent===h&&c!==u&&!b?c:!b&&c.parent?.parent===h&&c.parent!==u?c.parent:null;if(_)return a===0&&(r[2]+=.0058),r[0]=_.pivot.x+(f-_.pivot.x)*i.eyes,r[1]=_.pivot.y+(d-_.pivot.y)*i.eyes,T;if(c===h||c===u||c.parent===u){let w=t(m,.137,.218),A=1+(i.skull-1)*(1-t(m,.045,.112));r[0]*=A+(i.muzzle*.93-A)*w,r[1]-=.013*t(m,.152,.298),c===u&&(r[0]*=.86),c===h&&a===0&&p<-.042&&(r[0]*=.9),c===h&&a<0&&(r[0]*=.89,r[1]=.887+(d-.9)*1.06),c===h&&a===0&&m>.268&&p>-.04&&(r[0]*=.89),c===h&&a>0&&(r[0]*=1-.102*t(-p,.022,.13)*(1-w)),c.parent===u&&(r[0]*=.81,r[0]-=.016*t(m,.2,.34),r[1]-=.014*t(m,.21,.33),T.multiplyScalar(.24+.67*t(m,.22,.33))),a>0&&(i.paint(f,p,m,c===u?"chin":"face",T,t,n),T.multiplyScalar((.57+.43*t(p,-.148,-.064))*(1-.46*n((x-.073)/.037,(p-.027)/.026)*t(m,.05,.101))),l&&(l[2]*=i.photo))}else if(b&&a>0)i.paint(f,p,m,"ear",T,t,n),i.ear==="prick"&&T.multiplyScalar(.86+.14*Math.sin(74*f+12*p));else if(c===e[1]||c.pivot?.z===-.415){let w=c!==e[1];!w&&a>0&&(r[0]*=1+(i.chest-1)*t(g,-.12,.14)),a>0&&(i.paint(f,d,g,w?"tail":"body",T,t,n),T.multiplyScalar(1-.48*n((d-.79)/.097,(g-.46)/.14)))}else!b&&(a>0||d>.03)&&i.paint(f,d,g,"leg",T,t,n);return T}}function qx(i,e){return i<(e===3?2.12:e===2?1.94:2)?3:i<=(e===1?7.85:e?8.15:8)?2:1}var Yx={looks:{...Ux,...Nx,...Fx,...Ox,...Bx,...kx,sanni:{traits:"\u0413\u043E\u043B\u0443\u0431\u044B\u0435 \u0433\u043B\u0430\u0437\u0430, \u0431\u0435\u043B\u044B\u0435 \u0449\u0451\u043A\u0438, \u0443\u0437\u043A\u0430\u044F \u0442\u0451\u043C\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u043D\u0430 \u043B\u0431\u0443.",photo:1}},prepare(i){if(!i.portrait||(i.motion=zx[i.type],i.type==="sanni"))return;let e=this.looks[i.type];if(!e)throw Error("\u041D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F "+i.type);i.look=e,i.hair*=e.fur,i.ear=e.ear,i.nose=.15+(i.nose-.15)*e.length},material(i){let e=i.portrait&&Rf["dog"+i.portrait[2]];if(!e||i.look?.photo===0)return zc({...i,portrait:null});let t=new Bt(e);return t.colorSpace=Ht,t.needsUpdate=!0,Gx(3,t)},levels(i,e){let t=i.geometry,n=t.index.count;e.type==="sanni"?Wx(i,3):Ff(i,Math.min(1.48,e.hair/.036),e.portrait?.[2]||211);let r=t.index.count,s=t.userData.far,o=new t.index.array.constructor(r+s.length);o.set(t.index.array),o.set(s,r),t.setIndex(new Pt(o,1)),delete t.userData.far;let a=i.material,l=zc({...e,portrait:null}),c=[null,[r,s.length],[0,n],[0,r]];return h=>{let u=qx(h,i.userData.level);return u===i.userData.level?!1:(i.userData.level=u,t.setDrawRange(...c[u]),i.material=u===1?l:a,!0)}}},Zx={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function Of(i,e=0){let t=Yx,n=If.find(F=>F[3]===i);if(!n)throw Error("\u041D\u0435\u0442 \u0441\u043E\u0431\u0430\u043A\u0438 \u0432 \u0441\u0445\u0435\u043C\u0435: "+i);let r={portrait:n,look:kc[n[1]]},s=Lx(r,e);t&&t.prepare(s);let o=Px(s.look,!!t),{root:a,joint:l,ell:c,loft:h}=o,{type:u,build:f,hair:d,dark:g,pale:x,tan:p,coat:m}=s,T=l(a,0,.59,-.302),b=l(T,0,.928,.441),{ears:_,eyes:w,jaw:A,tongue:E}=(t&&u==="sanni"?Hx(3,Df):Dx)(o,s,b),I=s.motion?Vx(s,l,T,_,A,E):null;r.mouthAnchor=new bt,r.mouthAnchor.position.set(0,-.123,s.nose*.965),b.add(r.mouthAnchor);let M=(F,B,V)=>Tt.smoothstep(F,B,V);h("z",(u==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([F,B,V,K])=>[F,0,B,V*f,K]),m,I?.skin??T,24,2,d);let S=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],L=u==="alma"||u==="justin"||u==="milly"?1.14:u==="skay"||u==="tolik"?1.09:1;if(h("y",S.map(([F,B,V,K])=>[F,0,B,V*f*L,K]),m,(F,B)=>[T,b,M(B,.726,.948)],24,2,d*1.35),["ice","charlie","tolik","pirate"].includes(u)||r.i<0||s.marks.includes("tanPoints")){let F=s.marks.includes("tanPoints")?624775:u==="ice"?12134444:u==="charlie"?3815731:u==="tolik"?4278131:3690832;h("y",[[.787,0,.337,.157*f,.185],[.793,0,.337,.161*f,.19],[.827,0,.35,.157*f,.181],[.832,0,.35,.15*f,.172]],(B,V,K,ae,ie)=>u==="tolik"&&Math.cos(14*Math.atan2(ae,ie))>Math.abs(V-.809)*47?new v(11375211):new v(F),[T,b,.35],24,1),u==="ice"&&h("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new v(F),[T,b,.35],10,1),(u==="tolik"||u==="pirate")&&c(T,0,.771,.533,.026,.032,.006,new v(13151859))}let O=l(T,0,.705,-.415),z=s.marks.includes("curl")||["leya","sanni","kira"].includes(u)||u==="ginger"||u==="ice"||u==="snow",H={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[u]??(z?1.49:1),D=Zx[u]??(u==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:u==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:u==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:u==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:z?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);h("z",D.map(([F,B,V])=>[-F,0,B,V*H,V*H]),(F,B,V,K,ae,ie)=>ie>.8&&u==="pepper"?x:g,O,14,2,d*1.45);let W=[];for(let F of[-1,1])for(let B of[!0,!1]){let V=F*(B?.102:.111)*f,K=B?.263:-.317,ae=l(a,V,.318,K),ie=l(a,V,.052,K),xe=B?l(a,V,.052,K):ie,Z=B?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],$=(ce,_e,j)=>{if(s.marks.includes("tanPoints"))return x.clone().lerp(m(ce,_e,j),M(_e,B?.163:.135,B?.294:.268));let U=u==="mars"?B?.076:.04:u==="justin"?.39:.255;return(s.black&&u!=="mars"?p:x).clone().lerp(m(ce,_e,j),M(_e,U-.035,U+.075))};h("y",Z.map(([ce,_e,j,U])=>[ce,V,K+_e,j,U]),$,(ce,_e)=>_e<.3?[xe,ae,M(_e,.064,.305)]:[ae,T,M(_e,.3,.565)],14,2,d*.47);let ue=$(V,.04,K);c(ie,V,.048,K+.015,.053,.044,.071,ue);let ge=u==="skay"||s.marks.includes("toes")?new v(15656923):ue;for(let ce=-1;ce<=1;ce++)c(ie,V+ce*.029,.032,K+.064-.01*Math.abs(ce),.024,.029,.045,ge,8),c(ie,V+ce*.029,.021,K+.102-.01*Math.abs(ce),.009,.008,.015,new v(4472632),6);W.push({front:B,s:F,knee:ae,paw:ie,wrist:xe,x:V,z:K})}let R=o.finish(t?t.material(s):zc(s),e*81+323);return t.levels(R,s)(1),R.userData.resident=i,{mesh:R,body:T,head:b,tail:O,ears:_,eyes:w,jaw:A,tongue:E,legs:W,P:s}}var _i=6.4,vi=2.5,Ue=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Ct=(i,e,t,n)=>Ue(i,e,n)*(1-Ue(e,t,n)),il=class{constructor(e=!1){this.paused=e,this.time=0,this.total=14e3,this.choose()}choose(){this.before=this.total,this.intro=this.paused||this.total===25e3?vi:0,this.age=10,this.action="",this.celebrating=!1,this.finale=this.total===25e3&&this.paused?_i:0,this.repeating=!1}get active(){return!this.paused||this.repeating}advance(e){this.active&&(this.time+=e,this.age+=e,this.intro=Math.min(vi,this.intro+e),this.total===25e3&&(this.finale=Math.min(_i,this.finale+e),this.finale===_i&&(this.repeating=!1)))}react(e="pet"){this.action=e,this.celebrating=e==="gift",this.age=this.active?0:e==="scope"?1.1:.76}change(e,t=!1){let n=this.total===25e3;this.before=t&&!this.paused?this.total:e,this.total=e,(e!==25e3||!n)&&(this.repeating=!1,this.finale=e===25e3&&this.paused?_i:0),this.celebrating=!1,this.action="",this.age=10,t&&(e!==25e3||this.active)&&this.react("gift")}pause(){this.paused=!this.paused,this.repeating=!1,this.intro=vi,this.age=10,this.total===25e3&&(this.finale=_i)}replay(){this.total===25e3&&(this.choose(),this.finale=0,this.repeating=!0)}};function kf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Bf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Bf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Zs=new k;function xn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Zs.copy(e),Zs[n]=0,Zs.normalize();let c=.5*o/(o+a),h=1-Zs.angleTo(i)/l;return Math.sign(Zs[t])===1?h*c:a/(o+a)+c+c*(1-h)}var sl=class i extends ui{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new k,p=.5/o;for(let m=0,T=0;m<u.length;m+=3,T+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*s,u[m+1]=h.y*Math.sign(l.y)+c.y*s,u[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[T+0]=xn(x,c,"z","y",s,n),d[T+1]=1-xn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[T+0]=1-xn(x,c,"z","y",s,n),d[T+1]=1-xn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[T+0]=1-xn(x,c,"x","z",s,e),d[T+1]=xn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[T+0]=1-xn(x,c,"x","z",s,e),d[T+1]=1-xn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[T+0]=1-xn(x,c,"x","y",s,e),d[T+1]=1-xn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[T+0]=xn(x,c,"x","y",s,e),d[T+1]=1-xn(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:ee,cos:ve,PI:De}=Math,kt=(...i)=>new k(...i);function zr(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Ce(i,e=0,t=0,n=0){let r=new Gn;return i?.add(r),r.position.set(e,t,n),r}var al=new Map,Hc=new Map;function ll(i,e){return Hc.has(i)||Hc.set(i,e()),Hc.get(i)}function $e(i,e=!1){if(i.isMaterial)return i;let t=i+"-"+e;return al.has(t)||al.set(t,e?new hi({color:i}):new Zn({color:i,roughness:.72})),al.get(t)}function hn(i,e,t,n,r,s){let o=new Gt(e,$e(t));return o.castShadow=o.receiveShadow=!o.material.isMeshBasicMaterial,o.position.set(n,r,s),i.add(o),o}var Jx=new Cr(1,16,10),zf=new Cr(1,8,6);function Se(i,e,t,n,r,s,o=s,a=s){let l=hn(i,Math.max(s,o,a)>.23?Jx:zf,e,t,n,r);return l.scale.set(s,o,a),l}function Ne(i,e,t,n,r,s,o,a,l=.025){let c=ll([s,o,a,l].join(),()=>new sl(s,o,a,1,Math.min(s/2,o/2,a/2,l)));return hn(i,c,e,t,n,r)}function je(i,e,t,n,r,s,o,a=s,l=40){let c=ll("c"+[a/s,l].join(),()=>new ws(1,a/s,1,l)),h=hn(i,c,e,t,n,r);return h.scale.set(s,o,s),h}function zt(i,e,t,n,r,s,o){return hn(i,ll("tor"+[s,o],()=>new Ns(s,o,10,64)),e,t,n,r)}function Rt(i,e,t,n,r=24){let s=new fi(t.map(o=>kt(...o)));return hn(i,new Fs(s,r,n,8,!1),e,0,0,0)}function wt(i,e,t,n,r,s,o){let a=ll(e,()=>{let c=new Yn;if(e==="heart")c.moveTo(0,-.86),c.bezierCurveTo(-.3,-.56,-1,.02,-.88,.5),c.bezierCurveTo(-.79,.98,-.25,1,0,.59),c.bezierCurveTo(.25,1,.79,.98,.88,.5),c.bezierCurveTo(1,.02,.3,-.56,0,-.86);else{let u=e==="star"?5:4;for(let f=0;f<u*2;f++){let d=f*De/u,g=f%2?u===4?.28:.49:1;c[f?"lineTo":"moveTo"](ee(d)*g,ve(d)*g)}}return c.closePath(),new di(c,{depth:.2,steps:1,bevelThickness:.075,bevelSize:.06,bevelSegments:3}).center()}),l=hn(i,a,t,n,r,s);return l.scale.setScalar(o),l}var ol;function at(i,e,t,n,r,s,o=.7){if(!ol){let l=new Uint8Array(16384);for(let c=0;c<4096;c++){let h=Math.hypot(c%64-31.5,Math.floor(c/64)-31.5)/32;l.set([255,255,255,255*Math.max(0,1-h)**2.4],4*c)}ol=new Ui(l,64,64),ol.needsUpdate=!0}let a=new _s(new br({map:ol,color:e,depthWrite:!1,blending:zs,opacity:o}));return a.position.set(t,n,r),a.scale.set(s,s,1),i.add(a),a}function dt(i,e=!1){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),n=new Map;i.traverse(r=>{if(!r.isMesh||r.isSkinnedMesh||r.isInstancedMesh)return;let s=[r.geometry.id,r.material.type].join();n.has(s)||n.set(s,[]),n.get(s).push(r)});for(let r of n.values()){if(r.length<3)continue;let s=r[0],o=new wr(s.geometry,$e(16777215,s.material.isMeshBasicMaterial),r.length);o.castShadow=s.castShadow,o.receiveShadow=s.receiveShadow,r.forEach((a,l)=>{o.setMatrixAt(l,new it().multiplyMatrices(t,a.matrixWorld)),o.setColorAt(l,a.material.color),a.removeFromParent()}),i.add(o)}if(e)for(let r of[!1,!0]){let s=[];if(i.traverse(l=>{!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||l.material===al.get(l.material.color.getHex()+"-"+r)&&s.push(l)}),s.length<2)continue;let o=s.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();c.applyMatrix4(new it().multiplyMatrices(t,l.matrixWorld));let h=new Float32Array(3*c.attributes.position.count);for(let u=0;u<h.length;u+=3)l.material.color.toArray(h,u);return c.setAttribute("color",new Pt(h,3)),l.removeFromParent(),c}),a=$e(16777215,r).clone();a.vertexColors=!0,hn(i,kf(o),a,0,0,0)}}function Vf(i,e){let t=[],n=new v(10265002),r=new v;i.traverse(o=>{if(o.isSprite){let a=o.material.opacity;t.push(l=>{o.material.opacity=l*a,o.visible=l>0})}if(o.isMesh)if(o.userData.indicator=e,o.isInstancedMesh){let a=Array.from({length:o.count},(l,c)=>{let h=new v;return o.getColorAt(c,h),h});t.push(l=>{a.forEach((c,h)=>o.setColorAt(h,r.lerpColors(n,c,l))),o.instanceColor.needsUpdate=!0})}else{let a=o.material.color;o.material=o.material.clone(),t.push(l=>o.material.color.lerpColors(n,a,l))}});let s;return o=>{if(o!==s){s=o;for(let a of t)a(o)}}}function Ut(i,e,t){let n=new wr(zf,$e(16777215,!0),e),r=new bt;n.frustumCulled=!1,n.instanceMatrix.setUsage(zi);for(let s=0;s<e;s++)n.setColorAt(s,new v(t[s%t.length]));return i.add(n),s=>{for(let o=0;o<e;o++)s(r,o),r.updateMatrix(),n.setMatrixAt(o,r.matrix);n.instanceMatrix.needsUpdate=!0}}function cl(i,e,t,n,r=1){let s=Ce(i,e,t,n);s.scale.setScalar(r),Se(s,$e(16763761,!0),0,0,0,.117,.152,.117),Se(s,$e(16773564,!0),0,0,.012,.123,.119,.122);for(let o of[-1,1])je(s,11557431,0,.148*o,0,.067,.036,.076,12);return Se(s,16035670,0,-.196,0,.029,.052,.029),at(s,16750138,0,0,.121,1.12,.85),s}function $x(i){let e=Ce(i),t=1472401;Se(e,t,0,0,0,.235,.166,.149),Se(e,16749630,-.065,-.022,.075,.161,.132,.097),Se(e,t,-.141,.135,0,.154,.146,.15),Se(e,16770748,-.17,.102,.083,.115,.083,.058),Se(e,1910081,-.194,.164,.128,.034),Se(e,$e(16773598,!0),-.203,.177,.155,.01),je(e,15633476,-.358,.117,0,.006,.198,.056,8).rotation.z=De*.5,Se(e,1393524,.243,.023,0,.176,.052,.085).rotation.z=.23,dt(e);let n=[-1,1].map(r=>{let s=Ce(e,0,.055,.118*r);for(let o=0;o<3;o++){let a=Se(s,[4576471,1748158,1864090][o],.061+o*.061,.14-o*.038,0,.068,.181,.039);a.rotation.z=-.43-o*.27}return dt(s),s});return(r,s,o)=>{let a=1.44*r,l=ee(4.5*r);e.position.set(1.33+.36*ee(a)-.5*s+.26*o,2.01+.28*ve(a)+.075*l+.53*s-.33*o,-.47+.41*ve(a)),e.rotation.set(.11*l,.26+.36*ve(a),-.13*ve(a)-.28*s),n.forEach((c,h)=>c.rotation.x=(h?1:-1)*(.99+.95*ee(r*(o?21:17))))}}function Hf(i,e){let n=$e(10942445,!0);je(e,1455960,0,-.726,0,2.957,.287,2.72,80),je(e,2195092,0,-.59,0,2.938,.096,2.91,80);for(let[c,h,u,f]of[[-.578,2.92,16757337,.054],[-.773,2.82,12154695,.031],[-.53,2.85,2863034,.018]])zt(e,u,0,c,0,h,f).rotation.x=De/2;for(let c=0;c<45;c++){let h=c*2.4,u=2.41+.38*(.5+.5*ee(c*7.1)),f=Ce(e,u*ee(h),-.536,u*ve(h));f.rotation.y=h,Se(f,c%2?6016963:3645101,0,0,0,.06+.123*(c%3),.007,.014)}for(let c of[-1.77,-1.47,-1.15,-.93,.48,.66,1.26,1.48,1.92,2.6,3]){let h=Ce(e,2.636*ee(c),-.524,2.636*ve(c));h.rotation.y=c,Se(h,5482615,0,.006,0,.247,.037,.173);for(let u=0;u<7;u++){let f=Ce(h);f.rotation.y=2*De*u/7,Se(f,u%2?16737416:16756378,.089,.092,0,.107,.041,.067).rotation.z=.64}Se(h,$e(16768909,!0),0,.136,0,.072)}let r=Ce(e);r.rotation.y=-.632;for(let c of[-1,1])for(let h=0;h<4;h++)Se(r,h%2?4418931:6850430,c*(.365+.078*ee(h*4.77)),.034-h*.174,2.22+h*.099,.183,.143,.18),Se(r,8106060,c*.367,.14-h*.173,2.2+h*.096,.147,.069,.151);for(let c=0;c<11;c++){let h=(c-5)*.064;Rt(r,[2863034,5625555,8510433][c%3],[[h,.03,1.47],[h,.061,2.23],[h,.016,2.403],[h,-.185,2.511],[h,-.54,2.587]],.061,12),Se(r,n,h,-.485,2.611+.063*ee(c),.105,.068+.035*ve(c*1.7),.118)}at(r,6485501,0,-.374,2.72,1.53,.39);let s=Ut(i,38,[14090235,8774390,16775920]),o=[16740667,16768128].map(c=>{let h=Ce(i);Se(h,c,0,0,0,.145,.05,.058),Se(h,16772557,.042,.024,0,.043,.037,.054);for(let u of[-1,1])Se(h,c,-.153,.014,.032*u,.068,.023,.027).rotation.y=u*.56;return dt(h),h}),a=Ut(i,36,[16751724,16765335,16770737,8774390]),l=$x(i);return(c,h,u)=>{l(c,h,u),s((f,d)=>{let g=(d*.636+c*(1.17+.088*(d%3)))%1,x=.29*ee(d*5.15),p=2.35+.32*g,m=d%3?.104-.59*g*g:-.461+.18*ee(De*g);f.position.set(x*ve(.632)-p*ee(.632),m,p*ve(.632)+x*ee(.632)),f.scale.set(.019,.024+.048*(d%3?g:0),.018)}),a((f,d)=>{let g=d%4,x=Math.floor(d/4),p=[-.91,-.36,.176,.815][g]+.027*ee(c*2.1+x),m=2.425+.052*x;f.position.set(m*ee(p),-.527,m*ve(p)),f.rotation.set(0,p,0),f.scale.set(.056+.047*ee(3.4*c+x*2.3+g),.006,.012)}),o.forEach((f,d)=>{let g=c*.41+d*2.67+.18*h,x=2.635+.095*ee(c*2.7+d);f.position.set(x*ee(g),-.505+.028*ee(2*c+d),x*ve(g)),f.scale.setScalar(1.27+.11*u),f.rotation.y=g+.21*ee(7*c+d)})}}function Gc(i,e,t,n,r,s,o=7){let a=Ce(i,t,n,r);for(let l=0;l<o;l++){let c=2*De*l/o;Se(a,e,s*.56*ee(c),s*.56*ve(c),0,.28*s,.49*s,.18*s).rotation.z=-c}return Se(a,16759591,0,0,.17*s,.41*s,.41*s,.24*s),a}function Kx(i){let e=i.children.find(o=>o.isInstancedMesh),t=new bt,n=new En().setFromAxisAngle(new k(1,0,0),-.33),r=e.count-1;e.instanceMatrix.setUsage(zi),e.frustumCulled=!1,t.scale.set(.0476,.0833,.0306);let s;return o=>{let a=(1-o)*.88;if(a!==s){s=a;for(let l=0;l<r;l++){let c=l*2*De/r,h=a*(1-.09*(l%2)),u=.0952*ve(h);t.position.set(ee(c)*u,ve(c)*u,.0952*ee(h)).applyQuaternion(n),t.rotation.set(h,0,-c,"ZXY"),t.quaternion.premultiply(n),t.updateMatrix(),e.setMatrixAt(l,t.matrix)}e.instanceMatrix.needsUpdate=!0}}}function jx(i){let e=Ut(i,104,[16766373,16745883,16737660,16772038]),t=at(i,16742765,.94,3.112,-.34,2.77,.57);return(n,r)=>{let s=Ue(3.84,5.91,r);t.material.opacity=s*(.48+.074*ve(2*n)),e((o,a)=>{let l=2*De*a/104,c=Ue(.51+1.67*(a%13)/13,4.14+1.68*(a%13)/13,r),h=.95*ee(De*c),u=16*ee(l)**3,f=13*ve(l)-5*ve(2*l)-2*ve(3*l)-ve(4*l),d=.042*(1+.024*s*ee(2*n)+.042*ee(17*a)),g=-1.24+.89*ve(4.44*a),x=2.86+.31*ee(.96*a);o.position.set(g*(1-c)+(.994+d*u)*c+h*ve(5.2*c+a),x*(1-c)+(3.127+d*f)*c+h*(.49+.44*ee(7*c+a)),-.1+c*.88+.12*ee(2.44*a)+h*.47),o.rotation.set(3.1*h+ee(l),.31*ve(a),-l+h*7.6);let p=Ue(0,.134,c)*(.89+.16*ve(a));o.scale.set(.084,.047,.034).multiplyScalar(p)})}}function Wc(i,e,t){for(let r=1;r<e.length;r++){let[s,o,a]=e[r],[l,c,h]=e[r-1],u=Math.hypot(s-l,o-c,a-h),f=t*(1-.65*r/e.length),d=je(i,10377537,(s+l)/2,(o+c)/2,(a+h)/2,f,u,f*1.35,12);d.quaternion.setFromUnitVectors(d.position.clone().set(0,1,0),d.position.clone().set(s-l,o-c,a-h).normalize()),Se(i,10377537,s,o,a,f*1.05)}}function Xc(i,e){let t=Ce(i),n=Ce(t);Se(n,5515828,0,0,0,.032,.13,.037);let r=[-1,1].map(s=>{let o=Ce(t);return Se(o,e,.122*s,.071,0,.135,.09,.024).rotation.z=s*.51,Se(o,e,.09*s,-.067,0,.085,.068,.025).rotation.z=-s*.41,Se(o,16775375,.16*s,.089,.023,.04,.034,.012),Rt(n,5977146,[[0,.11,0],[.015*s,.15,0],[.046*s,.175,0]],.006,5),dt(o),o});return dt(n,!0),t.traverse(s=>{s.castShadow=!1}),{g:t,wings:r}}function Gf(){let i=Ce(),e=Ce(i),t=zr(891),n=[],r=15354473,s=2720614;je(e,11821130,0,-.415,0,2.38,.54,2.06,72),je(e,14850915,0,-.68,0,2.11,.085,2.08,72),je(e,2521450,0,-.25,0,2.42,.26,2.4,72),je(e,7777636,0,-.07,0,2.38,.15,2.38,72);for(let[E,I,M,y]of[[-.175,2.4,.046,16104811],[-.37,2.38,.038,16761191],[-.08,2.365,.056,3834978]])zt(e,y,0,E,0,I,M).rotation.x=De/2;for(let E=0;E<50;E++){let I=2*De*E/50;Se(e,16764040,2.414*ee(I),-.273,2.414*ve(I),.037,.053,.037)}for(let E=0;E<19;E++){let I=1.49+E*.18,M=Ce(e,2.14*ee(I),0,2.14*ve(I));M.rotation.y=I,Ne(M,15975053,0,.33,0,.24,.68,.095,.044),Ne(M,15975053,0,.645,0,.17,.17,.086,.016).rotation.z=De/4;for(let y of[.23,.52])Ne(M,13469794,0,y,-.066,.408,.075,.05)}Wc(e,[[-1.28,-.02,-.88],[-1.47,.85,-.95],[-1.26,1.66,-1.03],[-1.54,2.26,-1.05],[-1.43,2.86,-1.1]],.198),Wc(e,[[-1.38,1.45,-1],[-.95,2.13,-1.06],[-.47,2.33,-1.14],[.04,2.86,-1.23]],.116),Wc(e,[[-1.36,1.7,-1],[-2,2.05,-.79],[-2.15,2.44,-.71]],.106);let o=Hf(i,e),a=[],l=[],c=jx(i),h=[15548770,16349560,16753551,16761772,12465499];for(let[E,I,M,y]of[[-2.02,2.45,-.76,.49],[-1.43,2.83,-1.06,.73],[-.75,2.71,-1.21,.56],[-.09,2.94,-1.49,.49],[-.64,3.21,-1.29,.44]]){let S=Ce(i,E,I,M),L=Ce(S);a.push({crown:S,blossom:L});for(let O=0;O<21;O++){let z=O*2.4,H=t()*2-1,D=y*.74*Math.sqrt(1-H*H),W=y*(.33+.27*t());Se(S,h[(O+2)%5],D*ve(z),H*y*.57,D*ee(z),W,W*.86,W)}dt(S);for(let O=0;O<18;O++){let z=O*2.4,H=O<9?.86:.54;Gc(L,[16773088,16751216,16768389,16336224][O%4],y*H*ve(z),y*H*.69*ee(z),y*.94,.074+.036*(O%2),5)}dt(L)}for(let[E,I,M,y]of[[-2.04,2.38,-.64,.67],[-1.65,2.54,-.27,.39],[-.83,2.69,-.55,.61],[-.39,2.8,-.81,.42],[.12,2.96,-1.17,.73]])je(e,9455157,E,I-y/2,M,.011,y,.011,7),cl(e,E,I-y,M);for(let[E,I,M]of[[-1.8,.99,1],[-1.52,1.15,.66],[1.68,.74,.96],[1.94,.57,.67]]){let y=Ce(e,E,.04,I);y.scale.setScalar(M),je(y,16768945,0,.164,0,.074,.318,.118,12),Se(y,15485e3,0,.346,0,.235,.151,.235);for(let S=0;S<5;S++)Se(y,16773071,.168*ee(S*1.257),.432,.168*ve(S*1.257),.037)}for(let E=0;E<8;E++){let I=E*2.4;Se(e,14338459,.6*ee(I)+.32,.014,.72+.154*E,.22,.027,.16).rotation.y=I}let u=[1398599,3378273,7978590,2528628,10144343];for(let E=0;E<142;E++){let I=t()*2*De,M=1.62+t()*.61,y=M*ee(I),S=M*ve(I);if(!(S>1&&Math.abs(y-.36)<.77)){for(let L=0;L<3;L++){let O=(.07+t()*.15)*(S<0?1.52:1);Se(e,u[(E+L)%5],y,.65*O,S,O*.42,O,O*.23).rotation.set(.45+t()*.8,I+t()*3,t()-.5)}E%4===0&&(Gc(e,E%8?16764732:16774623,y,.32+t()*.13,S,.093,5).rotation.x=-.48)}}Rt(e,s,[[2.04,0,.29],[2.25,1.35,.04],[2.25,2.44,-.1],[1.87,3.18,-.21],[.61,3.59,-.41]],.031);let d=Array.from({length:24/2},(E,I)=>{let M=-2.07+I*4.14/11;return[M,.47+Math.abs(M)*.04,Math.sqrt(2.22**2-M*M)]});d.push([2.17,.9,.13],[2.24,1.25,.04],[2.26,1.61,0],[2.26,1.97,-.04],[2.26,2.33,-.09],[2.18,2.68,-.13],[2.04,3,-.17],[1.81,3.25,-.23],[1.5,3.4,-.27],[1.17,3.51,-.32],[.82,3.57,-.38],[.47,3.61,-.43]),d.forEach(([E,I,M],y)=>{y<24/2&&Rt(e,s,[[E,0,M],[E+.03,I*.68,M],[E,I,M]],.015,7);for(let L of[-1,1])Se(e,s,E+.084*L,I-.19,M-.07,.061,.14,.03).rotation.z=-L*.87;let S=Ce(i,E,I,M);Gc(S,[16276360,16755234,r,16774622,12221652][y%5],0,0,0,.17).rotation.x=-.33,dt(S),n.push(S),l.push(Kx(S))}),je(e,11560521,-1.69,.55,.44,.024,1.1);let g=Ce(i,-1.69,1.13,.53);for(let E=0;E<6;E++){let I=Ce(g);I.rotation.z=De*E/3,Se(I,E%2?3129010:16759353,.07,.17,0,.098,.192,.036).rotation.z=-.66}Se(g,16772820,0,0,.052,.082);let x=Xc(i,5623004),p=Xc(i,16751139),m=Ut(i,44,h),T=Ut(i,41,[16765044,16775833,16773070]),b=Array.from({length:8},()=>at(i,16757815,0,0,0,.45)),_=Array.from({length:6},(E,I)=>Xc(i,[16742484,16761395,5699034][I%3])),w=at(i,16757601,-1.2,2.5,-1.87,4,.65),A=at(i,6344366,1.31,1.8,-1.75,4,.42);return dt(g),dt(e,!0),{root:i,marks:n,open:(E,I)=>l[E](I),span:6.74,center:1.13,pitch:.304,light:[-1.3,2.49,.73],pet:[.32,.005,.16,2.2,-.68],angle:.095,animate(E,I,M,y,S,{age:L,points:O,finale:z}){let H=Ue(.49,3.67,z);a.forEach(({crown:F,blossom:B},V)=>{let K=Ue(.19+V*.34,1.64+V*.37,z);F.scale.setScalar(.91+.139*K+.07*ee(De*K)),B.scale.setScalar(.68+.56*K+.11*ee(De*K)),B.rotation.z=.17*(1-K)}),c(E,z),o(E,I,H),g.rotation.z=-E*1.35-I*4.3-S*De;let D=Ue(.05,.64,L)*(1-Ue(1.09,1.46,L)),W=Ue(1.11,1.78,L)*(1-Ue(1.85,3.15,L)),R=Ct(0,.73,1.71,L);x.g.position.set(-.42+.39*ve(E*1.7)-.45*R-.42*H,2.72+.21*ee(E*3)-.47*R,.65+.64*I),x.g.rotation.z=-.37*ve(E*1.7),x.wings.forEach((F,B)=>F.rotation.y=(B-.5)*(.9+ee(E*16+1))),p.g.position.set(1.51+.21*ve(E*.85)+.85*W,1.11+.28*ee(E*1.9)+1.19*W,.69+.42*ee(E)),p.g.position.lerp(O.nose,D),p.g.position.y+=.078*D,p.g.rotation.z=.29*ee(E*1.9),p.g.scale.setScalar(1-.48*D),p.wings.forEach((F,B)=>F.rotation.y=(B-.5)*(.93+ee(E*16)*(1-.68*D))),w.material.opacity=.6+.1*ve(E)+.24*H,A.material.opacity=.33+.07*ee(E)+.21*I,_.forEach(({g:F,wings:B},V)=>{let K=V*De/3+E*.88,ae=V*.05,ie=Ue(1.12+ae,2.022+ae,L),xe=Ue(1.12+ae,1.48+ae,L)*(1-Ue(2.36,3.22,L));F.visible=xe>0||H>0,F.position.set(.03+2.39*ve(K),1.81+1.23*ee(K)-.36*H,.77+.85*ve(K*.9)),F.position.lerp(O.nose,1-ie),F.scale.setScalar(Math.max(.61*H,.83*xe)*(1+.054*ee(6*E+V))),F.rotation.z=.33*ee(E*3+V),B.forEach((Z,$)=>Z.rotation.y=($-.5)*(1.08+ee(E*16+V)))}),T((F,B)=>{let V=B*2.39+.32*E,K=.5+.5*ee(3*E+B);F.position.set(2.44*ee(V),1.37+1.14*ee(.75*E+3.1*B)+.1*ve(2*E+B),.29+1.2*ve(V)),F.scale.setScalar(.011+.024*K),B<b.length&&(b[B].position.copy(F.position),b[B].material.opacity=.45+K*.52)}),m((F,B)=>{let V=(E*.46+B*1.71)%4.5;F.position.set(-1.35+B%7*.42+.67*ee(B*3+V*1.6)+I*.5+.26*y,3.56-V,-1+1.52*ve(B*27+V)),F.rotation.set(E+B,.3*B,E*.88),F.scale.set(.051,.022,.035).multiplyScalar(V<3.51?1:0)})}}}var hl=16772819,Wf=1603715,Xf=2109514,Qx=16695141;function qf(i){let e=Ce(i,-1.207,2.185,-1.326);Ne(e,hl,0,0,-.038,1.98,1.487,.118,.049);let t=$e(4475272,!0).clone();Ne(e,t,0,0,.026,1.854,1.388,.052,.025);let n=Se(e,$e(16768669,!0),-.31,.302,.058,.176,.176,.016),r=at(e,16763761,-.31,.302,.072,.77,.41),s=Ce(e);for(let h of[-1,1])Ne(s,hl,.677*h,0,.126,.041,1.407,.053);Ne(s,hl,0,.028,.11,1.892,.035,.038);for(let h=0;h<9;h++){let u=(h-4)*.21,f=.14+.26*(1+ee(h*2.7))*.5;Ne(s,$e(h%2?3750242:3223889,!0),u,-.69+.5*f,.064,.209,f,.017,.007);for(let d=0;d<2;d++)Ne(s,$e(h%2?16362097:16770733,!0),u+.04*d,-.723+f,.078,.021,.033,.011,.002)}dt(s,!0);let o=Ce(e);for(let h=0;h<7;h++){let u=(h-3)*.153;Se(o,h%2?13292779:11253990,u,.065*ve(7.7*h),0,.19,.139,.029)}dt(o);let a=Ut(e,39,[9954303,11130879,10007796]),l=new v(7555447),c=new v(2505063);return(h,u)=>{let f=Ue(.16,.76,.5-.5*ve(.48*h))*(1-Ue(.18,2.63,u));t.color.lerpColors(l,c,f),n.position.x=-.265-.084*ve(h*.32),r.position.x=n.position.x,r.material.opacity=.67-.54*f,o.position.set(.194*ee(h*.71),.146+.114*f,.094),o.scale.setScalar(.68+.32*f),a((d,g)=>{let x=(h*1.14+g*.352)%1;d.position.set(.741*ee(g*7.13)+.18*(.5-x),.603-1.21*x,.105),d.scale.set(.008,.066,.007).multiplyScalar(f*ee(De*x)),d.rotation.z=-.194})}}function qc(i,e,t,n,r){let s=t.localToWorld(e.clone()).project(n);return Math.hypot((s.x-i.x)*n.right,(s.y-i.y)*n.top)<r*n.zoom}function Yf(i){let e=kt(-1.593,1.09,.61),t=Ce(i,...e.toArray()),n=Ce(t);for(let u of[-1,1])Rt(n,8699859,[[0,.44,0],[.197*u,.54,0],[.204*u,.745,0],[.139*u,.836,0]],.025),Se(n,Xf,u*.122,.842,0,.062,.047,.05);Rt(n,Xf,[[0,.44,0],[-.211,.276,.017],[-.234,.091,.022],[-.164,-.051,.045],[0,0,0]],.041),Rt(n,16154977,[[0,.44,.026],[-.211,.276,.046],[-.234,.091,.052],[-.164,-.051,.077],[0,0,.046]],.02),je(n,Wf,0,0,.032,.17,.078).rotation.x=De/2,zt(n,Qx,0,0,.076,.156,.023),je(n,hl,0,0,.075,.132,.029).rotation.x=De/2,wt(n,"heart",15089745,0,0,.098,.079),dt(n,!0);let r=at(t,16752491,0,0,.113,.84,.83),s=Ce(i,-1.476,1.519,1.368);Ne(s,Wf,0,0,0,1.543,.611,.124,.092),Ne(s,$e(1258834,!0),0,0,.063,1.438,.506,.052,.06);let o=wt(s,"heart",$e(16740456,!0),-.544,0,.113,.106),a=Ut(s,83,[8257509,11662539]),l=kt(),c=kt(),h=u=>Math.exp(-((u-.39)**2)/.003)*.042-Math.exp(-((u-.48)**2)/93e-5)*.103+Math.exp(-((u-.526)**2)/67e-5)*.209-Math.exp(-((u-.59)**2)/.001)*.081+Math.exp(-((u-.77)**2)/.009)*.05;return{scope:t,display:s,releaseAt(u,f){let d=qc(u,l,i,f,.92);return c.copy(d?t.position:e),d},hit(u,f){return qc(u,t.position,i,f,.36)?"scope":qc(u,l,i,f,.792)?"stroke":null},listen(u,{age:f,action:d,points:g,drag:x,finale:p}){l.copy(g.forehead).lerp(g.chest,.49);let m=d==="scope"?Ue(0,.61,f)*(1-Ue(3.88,4.52,f)):0,T=Ue(1.71,2.11,p)*(1-Ue(5.56,6.1,p)),b=m*(1-T);if(t.position.copy(e).lerp(g.chest,b),d==="scope"&&f<.61&&c.lengthSq()&&t.position.lerp(c,1-b),(d!=="scope"||f>=.61)&&c.setScalar(0),t.position.z+=.119*b,x){let{point:_,camera:w}=x,A=i.localToWorld(g.chest.clone()).project(w).z,E=i.worldToLocal(kt(_.x,_.y,A).unproject(w));t.position.copy(E)}t.rotation.set(-.178-.12*b,-.22,.16+1.62*b),r.material.opacity=.58+.17*ee(4*u)+.18*b,s.visible=b>.04&&!x,s.visible&&(s.scale.setScalar(Ue(.045,.69,b)),s.rotation.y=-i.rotation.y,o.scale.setScalar(.104+.021*Math.max(0,ee(7*u))**2),a((_,w)=>{let A=w/82;_.position.set(-.374+A*1.01,h((A*.92+u*.79)%1),.101),_.scale.set(.011,.014+.011*Math.abs(_.position.y)*8,.009)}))}}}var ei=16101724,e_=12795972,qi=16772817,Zf=3744054,t_=1600630;function Jf(i,e,t,n,r){let s=Ce(i,e,t,n),o=Ce(s),a=r?qi:12941628;Se(o,r?15561314:2397340,0,.219,0,.187,.198,.155),Se(o,a,0,.479,0,.237,.217,.202),Se(o,qi,0,.421,.172,.12,.082,.051),Se(o,Zf,0,.449,.214,.04,.027,.02);for(let c of[-1,1]){let h=Ce(o,c*.157,.637,0);h.rotation.z=-c*.25,Se(h,a,0,r?.114:0,0,.085,r?.218:.093,.056),Se(h,15832448,0,r?.125:0,.031,.053,r?.151:.06,.032),Se(o,Zf,.096*c,.513,.186,.024,.031,.022),Se(o,qi,.096*c-.006,.527,.203,.009),Se(o,a,.136*c,.079,.092,.098,.077,.108),Se(o,a,.196*c,.235,0,.076,.121,.072).rotation.z=c*.48,Se(o,16163476,.151*c,.442,.15,.043,.023,.013)}return wt(o,"heart",$e(16764006,!0),0,.237,.158,.061),dt(o),(c,h,u,f)=>{let d=3.1*c+(r?0:De),g=Math.max(0,ee(d))**2;s.position.y=t+(.054+.19*h+(u?.157:0))*g,s.rotation.set(.062*ve(d)-.12*h,(r?-.46:.53)+.22*ve(d*.5),.107*ee(d)+.21*f)}}function $f(i,e){Ne(e,1591128,0,-.301,0,4.96,.29,3.61,.14),Ne(e,ei,0,-.215,0,4.962,.067,3.64,.033),Ne(e,t_,0,3.291,-1.62,5.02,.216,.51,.099),Ne(e,ei,0,3.337,-1.345,5.09,.071,.089,.032);for(let c=0;c<20;c++)Ne(e,c%2?16742756:qi,-2.36+c*.248,3.245,-1.34,.25,.147,.175,.064);let t=Ce(e,0,3.33,-1.235);je(t,e_,0,0,0,.452,.128,.452,48).rotation.x=De/2,zt(t,ei,0,0,.074,.439,.042);for(let c of[0,De/2])Ne(t,$e(16773335,!0),0,0,.094,.582,.19,.074,.041).rotation.z=c;at(t,16750148,0,0,.159,1.66,.35);for(let c of[-1,1]){Ne(e,2454658,c*2.365,1.675,-1.396,.162,3.17,.145,.05),Ne(e,ei,c*2.365,1.675,-1.313,.035,3.17,.031),cl(e,c*2.347,2.677,-1.147,1.19),je(e,ei,c*2.347,3.01,-1.147,.016,.32);for(let h=0;h<4;h++){let u=-1.24+c*(.425+h*.108);Rt(e,h%2?16286056:13390157,[[u,2.932,-1.184],[u+c*.124,2.658,-1.184],[-1.24+c*(.688+h*.043),1.944,-1.163],[u+c*.083,1.495,-1.157]],.072,12)}Ne(e,ei,-1.24+c*.75,1.957,-1.066,.241,.077,.064)}Ne(e,ei,-1.239,2.961,-1.184,1.87,.058,.094);for(let c=0;c<10;c++)Ne(e,2980224,-2.435,.798,-1.39+c*.277,.085,1.427,.267);let n=Ce(e,-2.49,.767,.23);n.rotation.y=-De/2,je(n,ei,0,0,0,.411,.059).rotation.x=De/2,Se(n,qi,0,-.088,.043,.181,.14,.037);for(let c=0;c<4;c++)Se(n,qi,(c-1.5)*.136,.174-.04*(c-1.5)**2,.043,.059,.079,.034);for(let c=0;c<3;c++)Ne(e,[qi,16748656,16763508][c],1.382,1.318+c*.137,-.676,.577,.144,.58,.067),Ne(e,15571810,1.225,1.318+c*.137,-.382,.064,.125,.018);for(let c=0;c<25;c++)Se(e,$e(16761710,!0),-2.27+c*.189,-.333,1.802,.026,.026,.015);let r=Jf(i,1.36,1.647,-.548,!0),s=Jf(i,-1.71,.075,.306,!1),o=Ce(i);Se(o,15882575,0,0,0,.161);for(let c of[0,De/2])zt(o,ei,0,0,0,.156,.016).rotation.y=c;wt(o,"star",$e(16774350,!0),0,0,.163,.077),at(o,16748103,0,0,.164,.62,.48);let a=Ut(i,40,[16766072,16772257,16755063]),l=at(i,16760166,-.72,1.56,.36,2.44,.36);return(c,h,u,f)=>{r(c,h,u,f),s(c,h,u,f);let d=2.24*c;o.position.set(-1.61+.28*ve(d)+.68*h,.237+.56*Math.abs(ee(d))+.83*h,1.28+.07*ve(d)),o.rotation.z=3*ve(d)+f,l.material.opacity=.31+.08*ve(2*c)+.18*h,a((g,x)=>{let p=(x*.382+.19*c)%1,m=-1.06+.45*p+(.37+.62*p)*ve(x*13+c);g.position.set(m,1.948-1.2*p,.272+.52*ee(x+c)),(u||h>.01)&&(g.position.x+=1.38*(u?1:h)*(1+ee(x*2.33))),g.scale.setScalar((.009+.016*(u?1:h))*ee(De*p))})}}var ti=1805453,Kf=7000775,_n=16774365,Yc=13007694,Yi=16741979,Vr=2311002;function n_(i,e,t,n,r,s){let o=r*.285;je(i,_n,e,t+r*.435,n,o,r*.87),je(i,s,e,t+r*.925,n,o*.84,r*.15),je(i,s,e,t+r*.41,n,o*1.025,r*.33),Ne(i,_n,e,t+r*.41,n+o,.08,.04,.01)}function i_(i,e,t,n){je(i,15300951,e,t+.155,n,.21,.31,.149),je(i,16759178,e,t+.29,n,.224,.059);for(let r=0;r<8;r++){let s=2.4*r,o=r%2?.13:.079;Se(i,[4291672,6861939,4036729][r%3],e+o*ve(s),t+.45+r*.016,n+o*ee(s),.089,.27,.043).rotation.set(0,-s,-o*5.7,"YXZ")}}function r_(i,e,t,n){zt(i,ti,e,t,n,.29,.04),je(i,_n,e,t,n,.29,.04).rotation.x=De/2;for(let r=0;r<12;r++){let s=r*De/6;Ne(i,Vr,e+.242*ee(s),t+.242*ve(s),n+.025,.015,.037,.014).rotation.z=-s}Rt(i,Vr,[[e-.1,t+.093,n+.03],[e,t,n+.03],[e+.173,t+.112,n+.03]],.014,15),Se(i,Yi,e,t,n+.04,.031)}function jf(){let i=Ce(),e=Ce(i),t=[],n=$f(i,e);Ne(e,ti,0,-.17,0,4.87,.35,3.54,.168),Ne(e,_n,0,-.039,0,4.83,.14,3.51,.062);for(let g=-4;g<=4;g++)for(let x=-3;x<=3;x++)Ne(e,(g+x)%2?5742494:16768426,g*.53,.043,x*.485,.522,.04,.477,.012);Ne(e,ti,0,1.58,-1.62,4.85,3.45,.29,.14),Ne(e,3373444,0,1.65,-1.48,4.62,3.17,.085,.043);for(let g=0;g<10;g++)for(let x=0;x<3;x++)Ne(e,8436140,-2.066+g*.459,.28+x*.468,-1.41,.448,.46,.046,.023);Ne(e,_n,0,1.418,-1.352,4.658,.105,.18,.039),Ne(e,3572103,-2.34,.81,-.14,.19,1.52,3.08,.06),Ne(e,16106121,-2.34,1.56,-.14,.218,.088,3.13);let r=qf(i),s=Yf(i);r_(e,.05,2.29,-1.32);let o=Ce(i,.05,2.29,-1.24);Ne(o,Yi,0,.088,0,.019,.205,.018);let a=Ce(i,.05,2.29,-1.218);Ne(a,Vr,0,.083,0,.011,.217,.016);let l=Ce(i,1.657,.976,-.178);Ne(l,_n,0,0,0,1.095,.32,.067,.028),Ne(l,ti,0,.012,.059,.28,.044,.064),Ne(l,Yc,0,-.092,-.304,.99,.049,.56);let c=Ce(i,1.66,1.38,.33);Ne(c,16761416,0,0,0,.47,.13,.12,.06);for(let g of[-1,1])for(let x of[-1,1])Se(c,16761416,.216*g,.066*x,0,.096);wt(c,"heart",Yi,0,0,.071,.058);for(let g=0;g<2;g++){Ne(e,Yc,1.4,1.76+g*.482,-1.151,1.48,.089,.51);for(let x=0;x<5;x++)n_(e,.86+x*.257,1.806+g*.482,-1.132,x%2?.31:.377,[Yi,ti,15707968,6326460,Kf][(x+g)%5])}Ne(e,Kf,1.657,.627,-.708,1.199,1.11,1.04,.063);for(let g=0;g<2;g++)Ne(e,_n,1.657,.29+g*.343,-.178,1.095,.32,.067,.028),Ne(e,ti,1.657,.301+g*.343,-.119,.28,.044,.064);Ne(e,Yc,1.654,1.192,-.69,1.302,.112,1.139,.048),i_(e,1.933,1.249,-.511),Ne(e,ti,-.157,.295,.33,1.918,.463,1.119,.117),Ne(e,_n,-.157,.552,.33,2.66,.237,1.945,.118),Ne(e,5347486,-.157,.679,.33,2.586,.139,1.897,.067),Ne(e,16283993,-.157,.757,.323,2.317,.07,1.742,.028);for(let g=0;g<14;g++)Ne(e,_n,-1.22+g*.164,.795,.32,.033,.008,1.71);let h=Ce(e,1.617,.073,.971);h.rotation.y=-.31,Ne(h,Yi,0,.382,0,1.018,.725,.502,.085),Ne(h,_n,0,.74,0,.472,.312,.126,.055),Ne(h,Yi,0,.731,.005,.32,.177,.14);for(let g of[-1,1])Ne(h,15096137,.368*g,.379,.008,.075,.74,.503,.023);for(let g of[0,De/2])Ne(h,_n,0,.387,.26,.401,.128,.046).rotation.z=g;let u=Ce(i,0,.045,1.7);Ne(u,ti,0,0,.592,4.89,.081,1.35,.04),Ne(u,Yi,0,.035,.601,4.73,.043,1.232,.017);for(let g=0;g<13;g++)Se(u,_n,-2.14+g*.356,.059,1.155,.044,.009,.02);dt(u,!0),je(e,ti,-1.873,.14,-.329,.346,.155),Rt(e,Vr,[[-1.873,.14,-.329],[-1.873,1.74,-.329],[-1.774,2.418,-.329],[-1.367,2.54,-.304],[-1.159,2.29,-.19]],.046);let f=Ce(i,-1.161,2.294,-.19);je(f,16758582,0,-.092,0,.144,.312,.351),Se(f,$e(16773045,!0),0,-.26,0,.31,.082,.31),at(f,16768669,0,-.34,.06,.86,.75);let d=g=>[4.42*(g-.5),3.24-.321*ee(De*g)**2,-1.04+.04*ee(g*4)];Rt(e,Vr,Array.from({length:15},(g,x)=>d(x/14)),.017,32);for(let g=0;g<24;g++){let[x,p,m]=d((g+.5)/24),T=Ce(i,x,p,m);je(e,Vr,x,p-.04,m,.008,.08,.008,6);let b=Ce(T,0,-.126,0);wt(b,"heart",$e(g%2?16742243:16769413,!0),0,0,0,.087),at(b,16761171,0,0,.03,.43,.84),t.push(b)}return dt(e,!0),{root:i,marks:t,toy:c,rug:u,...s,light:[-1.1,2.05,.26],span:6.46,center:1.592,pitch:.264,angle:.294,pet:[-.172,.8,.336,1.59,.44],animate(g,x,p,m,T,b){let _=b.finale,w=Ue(.24,1.41,_),A=Ue(1.24,2.16,_);r(g,_),s.listen(g,b),u.visible=A>0,u.scale.z=A,n(g,b.action==="scope"?0:x,p,m),a.rotation.z=-.66*g,f.rotation.z=.53+.073*ve(g*1.6)+x*.22,o.rotation.z=-2*De*T-.52*x;let E=p?Ue(0,.717,_):b.action==="scope"?0:x;l.position.z=-.178+.57*E,c.visible=E>.025,c.scale.setScalar(E*(1-.134*w)),c.position.set(1.66,.99+.69*E+.06*ee(4*g)+.18*m,.33),c.position.lerp(b.points.mouth,w),c.position.y+=.36*Ct(.24,.91,1.41,_),c.rotation.z=.16*ee(4*g)*(1-w)+.36*m+.093*w*ee(5*g)+2*De*w,c.rotation.y=-b.points.mouth.x*.51*w,t.forEach((I,M)=>I.rotation.z=.19*ee(M*.88-5*g)*(p?1:.45+.55*x))}}}function Qf(i,e,t){let n=Ce(i),r=Ce(n),s=Ce(n,-.69,.097,0),o=[[-.73,.11,.04],[-.56,.04,.092],[-.37,.03,.165],[-.14,.02,.262],[.09,.01,.306],[.31,.011,.293],[.49,.032,.24],[.61,.043,.125],[.65,.018,.016]],a=[],l=[],c=[],h=new v(e),u=new v(16772567),f=20;for(let p=0;p<o.length;p++){let[m,T,b]=o[p];for(let _=0;_<f;_++){let w=_*2*De/f;a.push(m,T+b*ve(w),b*.9*ee(w)),c.push(...(ve(w)<-.54?u:h).toArray());let A=p*f+_,E=p*f+(_+1)%f;p&&l.push(A-f,E-f,A,A,E-f,E)}}let d=new Lt;d.setAttribute("position",new ut(a,3)),d.setAttribute("color",new ut(c,3)),d.setIndex(l),d.computeVertexNormals(),hn(r,d,new Zn({vertexColors:!0,side:Wt}),0,0,0);let g=[];for(let p of[-1,1]){Se(s,e,-.136,p*.098,0,.202,.078,.051).rotation.z=-p*.57;let m=Ce(n,.023,-.113,.216*p);Se(m,4555721,-.127,-.078,0,.22,.076,.044).rotation.z=.62,g.push(m),Se(r,1582916,.318,.04,p*.261,.038),Se(r,$e(16775915,!0),.327,.055,p*.291,.012),Rt(r,3428988,[[.385,-.066,p*.228],[.454,-.092,p*.182],[.568,-.059,p*.095]],.01,8);for(let T=0;T<4;T++)Se(r,$e(10479086,!0),-.38+.083*T,.055+.031*ve(T*1.6),p*(.146+.027*T),.015)}dt(r),at(n,7188479,0,.034,-.25,1.64,.43);let x=Ut(n,9,[12316671,9614847]);return n.traverse(p=>{p.castShadow=!1}),(p,m,T,b,_)=>{n.visible=_>0,n.visible&&(n.scale.setScalar(t*_),n.position.set(m,T+.122*ee(2.15*p),b),n.rotation.set(.19*ve(p),-.15+.22*ee(p*.71),.124*ve(2*p)),s.rotation.z=.51*ve(p*3),g.forEach((w,A)=>w.rotation.z=.36*ee(3*p+A*.71)),x((w,A)=>{let E=(p*.93+A/9)%1;w.position.set(.13-.18*E+.24*E*ve(7*A),.29+.28*ee(De*E),.128*E*ee(A)),w.scale.setScalar(.021*(1-E))}))}}function ed(i){let e=Qf(i,7636976,1.17),t=Qf(i,7062988,.713);return(n,r,s)=>{let o=(.125+n*.067+r*.165)%1,a=l=>Ue(0,.157,l)*(1-Ue(.824,.977,l))*(1-s);e(n,-3.41+6.78*o,1.01+.39*ee(o*De),-2.5,a(o)),t(n+1,-4.27+6.78*o,.78+.53*ee(o*De),-2.34,a(o-.114))}}var ul=15570770,Hr=$e(16768656,!0);function td(i,e,t,n,r,s){let o=Ce(i,e,t,n);o.scale.setScalar(r),o.rotation.z=.31;let a=Ce(o);Se(a,s,0,0,0,.438);for(let h=0;h<5;h++){let u=1.257*h;Se(a,16767900,.428*ee(u),.019,.428*ve(u),.048,.033,.048)}for(let[h,u]of[[-.17,ul],[.072,16758149],[.145,16752484],[.246,ul]]){let f=Math.sqrt(.191844-h**2);je(o,u,0,h,0,f+.01,.058,f+.009,36)}let l=Ce(o);l.rotation.x=.195;for(let[h,u,f]of[[.62,.054,Hr],[.726,.018,ul],[.787,.009,Hr]])zt(l,f,0,0,0,h,u).rotation.x=De/2;at(o,16746067,0,0,-.268,2.4,.65);let c=Se(o,Hr,0,0,0,.047);return h=>{a.rotation.y=.72*h,l.rotation.x=.195+.147*ee(h*.71),o.rotation.z=.31+.086*ve(h*.62),c.position.set(.901*ve(h),-.167*ee(h),.901*ee(h))}}function nd(i,e){let t=zr(797),n=td(e,2.38,3.029,-1.77,.892,15033443),r=Ce(e,-2.61,.07,-2.32),s=td(r,0,0,0,.573,6393071),o=ed(e),a=Ut(e,140,[16767127,16777208,12564735]),l=Array.from({length:140},()=>[(t()-.5)*6.32,-1.32+4.82*t(),-2.41+1.6*t()]),c=Ut(i,38,[16763764,16746619,16772018]),h=at(e,5664767,-1.375,2.39,-2.816,5.7,.54),u=Ut(e,275,[7830263,7774687,14847209,13289982]),f=Ut(i,91,[16765031,16773280,9813503,16487542]),d=Ut(e,48,[16763764,10722047,11530751]),g=Array.from({length:275},()=>[(t()-.5)*8,(t()-.5)*1.23,t(),t()]);at(e,8483583,.8,1.22,-1.945,5.27,.55);let x=Array.from({length:3},(T,b)=>{let _=Ce(e);for(let w=0;w<14;w++){let A=.128+t()*.228;Se(_,[16095897,15312839,11247335][b],.178*w-.72,.11*ee(w),t()*.16,A*1.53,A*.78,A)}return dt(_),_}),p=[];for(let T=-3;T<=3;T++){let b=Ce(i,T*.567,-.93+.026*T*T,.71),_=.675-Math.abs(T)*.089;je(b,ul,0,-_/2,0,.008,_,.008,6),Se(b,Hr,0,-_+.166,0,.027),wt(b,T%2?"spark":"star",Hr,0,-_,0,T===0?.146:.098),at(b,16751188,0,-_,.016,.79,.78),p.push(b)}let m=Ce(i);return wt(m,"star",Hr,0,0,0,.177),at(m,16758076,0,0,.06,1.35,.96),(T,b,{age:_,points:w,finale:A})=>{let E=Ue(.49,2.54,A),I=Ct(.03,1.66,3.56,A),M=Ue(.09,3.42,A);h.material.opacity=.31+.063*ee(T)+.32*b+.53*E,n(T),s(-T*.73),r.position.y=.12+.21*ee(.83*T)-.56*E,o(T,M,E),x.forEach((S,L)=>{let O=(L*.333+.084*T+.72*M)%1;S.position.set(3.52-7.04*O,[.084,-.472,-.88][L]+.072*ve(T+L)-1.62*E,-1.77+L*.356),S.scale.setScalar((1-E)*Ue(0,.257,O)*(1-Ue(.743,1,O))),S.visible=E<1}),p.forEach((S,L)=>S.rotation.z=.14*ee(2*T+.48*L)+.28*b-.89*I),a((S,L)=>{S.position.set(...l[L]);let O=.003+(.011+.007*(L%3))*(.5+.5*ve(T*2.3+L));S.scale.set(O,O*1.14,O)}),u((S,L)=>{let[O,z,H,D]=g[L];S.position.set(O,-.64+.196*O+.347*ee(O)+z*(.34+H),-2.94-H),S.scale.setScalar((.005+D*.022)*E*(.79+.21*ee(L+2*T)))}),d((S,L)=>{let O=(L*.318+T*.37+M*2.28)%1;S.position.set(4.1-8.2*O,2.08+2.52*ve(7*L)-1.77*O,-3.3),S.scale.set(.011+.35*I,.014,.014).multiplyScalar(I*ee(De*O)),S.rotation.z=.215}),f((S,L)=>{let O=(T*.437+L/91+M*1.22)%1;S.position.set(-1.37-O*(1.9+1.4*I),-.38-.47*O+.21*ee(T*3-5*O)+O*.54*ee(L),.22+.673*ve(L)),S.scale.set(.016+.019*(L%3)+.09*I,.023,.023).multiplyScalar((1-O)*(.57+.82*I+.37*E))});let y=Ct(.07,.87,1.89,_);m.position.set(1.055+.16*ve(T),1.81+.25*ee(2.31*T),.416).lerp(w.nose,y),m.position.x+=.172*y,m.position.y+=.018*y,m.rotation.z=.34*ee(2.31*T)+2*De*b,m.scale.setScalar(1-.48*y),c((S,L)=>{let O=(L/38+T*.51)%1,z=O*(.41+.66*b),H=L*2.4+T;S.position.set(m.position.x+z*(.61+.56*ve(H)),m.position.y+z*ee(H)-.733*O,m.position.z-O),S.scale.setScalar((.024+.018*b)*(1-O))})}}var s_={theta:[6.903,-12.04],sirius:[6.753,-16.72],mirzam:[6.378,-17.96],nu:[6.61,-19.26],omicron1:[6.903,-24.18],sigma:[7.029,-27.94],adhara:[6.98,-28.97],furud:[6.338,-30.06],kappa:[6.83,-32.51],aludra:[7.401,-29.3],wezen:[7.14,-26.39],omicron2:[7.051,-23.83],iota:[6.935,-17.06],muliphein:[7.063,-15.63]};function o_(i){if(typeof i!="string")return kt(i[0],i[1]-.34,-2.16);let[e,t]=s_[i],n=-(t+16.72)*.18,r=(e-6.753)*1.84;return kt(n+.17*r-1.85,2.77+.84*r-.12*n,-2.16)}var a_=["theta",[-3.04,3.27],[-2.86,3.05],"sirius","mirzam",[-2.31,2.53],[-2.12,2.71],"nu","omicron1","sigma","adhara","furud",[.14,2.21],"kappa",[1.18,2.81],[.71,3.2],"aludra",[1.06,3.98],"wezen","omicron2","iota","muliphein",[-1.81,3.99],[-2.38,3.67]].map(o_),id=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[10,13],[13,14],[14,15],[15,18],[18,16],[16,17],[18,19],[19,20],[20,21],[21,22],[22,23],[23,0],[3,20],[3,7],[8,19],[9,18]];function rd(i,e){let t=new fi([[-2.39,1.18,-.9],[-1.806,1.66,-.91],[-.98,1.65,-.99],[-.56,2.13,-1.16],[-.47,3.08,-1.23],[.18,3.47,-1.26],[.84,2.86,-1.3],[1.53,3.14,-1.3]].map(x=>kt(...x))),n=[],r=[],s=[],o=[],a=$e(16772533,!0),l=kt(0,1,0),c=kt();for(let x=0;x<24;x++){let p=t.getPointAt(x/23),m=Ce(i,...p.toArray()),T=Ce(m),b=x%3===0||x===23,_=wt(T,b?"star":"spark",a,0,0,0,b?.128:.089);if(at(T,16761180,0,0,.05,.668,.72),x>0){let w=je(T,a,0,0,0,.009,1,.009,6);o.push(w)}r.push(m),e.push(T),n.push(p),s.push(_)}let h=id.map(()=>je(i,$e(16767382,!0),0,0,0,.012,1,.012,6)),u=at(r[3],9168127,0,0,.01,1.4),f=wt(i,"spark",$e(16774866,!0),-2.455,2.965,-2.12,.049);function d(x,p,m,T){c.subVectors(m,p),x.scale.set(T,c.length(),T),x.position.copy(p).lerp(m,.5),x.quaternion.setFromUnitVectors(l,c.normalize())}let g=kt();return(x,p)=>{let m=Ue(2.26,4.78,p);r.forEach((T,b)=>{let _=Ue(2.16+.028*b,4.35+.029*b,p);if(T.position.copy(n[b]).lerp(a_[b],_),T.position.y+=.36*ee(Math.PI*_)*ee(b*.62),b){let A=o[b-1];A.visible=m<.4,A.visible&&d(A,g,c.subVectors(r[b-1].position,T.position),.009*(1-Ue(0,.4,m)))}let w=(b%3&&b!==23?.089:.128)*(1-m)+m*(b===3?.17:b%3===0?.092:.059);s[b].scale.setScalar(w*(1+.133*m*ee(x*3+b)))}),id.forEach(([T,b],_)=>{let w=h[_],A=Ue(4.16+_*.032,4.81+_*.032,p);w.visible=A>0,w.visible&&d(w,r[T].position,r[b].position,.012*A)}),f.visible=m===1,u.material.opacity=m*(.78+.21*ve(x*3))}}function sd(i,e,t,n,r){let s=new Yn;s.moveTo(-2.51,t),s.bezierCurveTo(-2.22,t-.96,-1.23,-.76,0,-.76),s.bezierCurveTo(1.23,-.76,2.18,t-.88,2.46,t+.098),s.bezierCurveTo(1.02,-.13,-1.02,-.13,-2.51,t);let o=new di(s,{depth:n,bevelThickness:.062,bevelSize:.069,bevelSegments:4,curveSegments:26});hn(i,o,r,0,e,-n/2)}function l_(i){let e=new Yn;e.moveTo(.224,.83),e.bezierCurveTo(-.91,.73,-1.126,-.76,-.028,-.857),e.bezierCurveTo(.271,-.887,.633,-.788,.78,-.468),e.bezierCurveTo(-.086,-.757,-.555,.343,.224,.83);let t=new di(e,{depth:.112,bevelThickness:.039,bevelSize:.031,bevelSegments:5,curveSegments:27}),n=hn(i,t,$e(16770721,!0),-1.383,2.53,-1.207);n.rotation.z=.137,at(i,16763755,-1.544,2.547,-1.58,3.8,.61)}function od(){let i=Ce(),e=Ce(i),t=[],n=zr(386),r=16692577,s=11821633,o=Ce(),a=Ce(o);l_(a);let l=rd(o,t),c=nd(i,o);sd(e,-.033,.333,1.42,6897710),sd(e,.022,.333,1.498,2115447),Ne(e,s,0,.019,0,3.85,.097,1.464,.038);for(let _=0;_<8;_++)Ne(e,_%2?12875587:13667149,0,.078,-.633+_*.18,3.79,.047,.171);for(let _ of[-1,1]){for(let w of[0,-.108])Rt(e,w?12152894:r,[[-2.544,.357+w,_*.788],[-1.42,.133+w,_*.803],[.02,.087+w,_*.805],[1.433,.165+w,_*.804],[2.537,.451+w,_*.788]],w?.035:.054);for(let w=-2;w<=2;w++){let A=-.318+.051*w*w;zt(e,r,w*.675,A,_*.823,.122,.028),je(e,$e(16764517,!0),w*.675,A,_*.826,.105,.044).rotation.x=De/2,at(e,16749625,w*.675,A,_*.91,.485,.46)}}for(let _ of[-2.174,2.161]){let w=Ce(e,_,.327,0);je(w,s,0,-.023,0,.066,.401);for(let A of[.15,.544])je(w,r,0,A,0,.205,.068);je(w,3429744,0,.651,0,.032,.157,.232),je(w,$e(16768909,!0),0,.347,0,.161,.337);for(let A=0;A<4;A++)je(w,6966081,.159*ee(A*De/2),.333,.159*ve(A*De/2),.018,.356);at(w,16751942,0,.377,.162,1.19,.93)}je(e,s,1.518,1.565,-.353,.043,3.01),Se(e,r,1.518,3.061,-.353,.088);let h=new Lt,u=[],f=[];for(let _=0;_<=12;_++)for(let w=0;w<=12;w++){let A=_/12,E=w/12,I=13*_+w;u.push(1.56+E*(1-A)*.948+.12*ee(De*E),.769+A*1.877+.22*E*(1-A),-.31+.247*ee(De*E)*(1-A)),_<12&&w<12&&f.push(I,I+1,I+13,I+13,I+1,I+14)}h.setAttribute("position",new ut(u,3)),h.setIndex(f),h.computeVertexNormals(),hn(e,h,new Zn({color:16746870,side:Wt}),0,0,0),Rt(e,r,[[1.524,.79,-.335],[2.003,.867,-.103],[2.494,1.006,-.305]],.035),Rt(e,r,[[1.542,2.642,-.31],[2.075,1.817,-.305],[2.489,1.018,-.302]],.022);for(let _=0;_<32;_++){let w=-2.24+_*.144;Se(e,r,w,-.116+.038*w*w,.817,.021)}for(let _ of[-1,1]){let w=_*1.815;wt(e,"spark",$e(16768906,!0),w,-.034,.833,.13);for(let A=0;A<3;A++)Se(e,r,w+_*(.137+.082*A),.027+.044*A,.837,.038,.071,.023).rotation.z=-_*.749}let d=_=>[-2.159+3.68*_,.91+1.69*_-.795*ee(De*_),-.49];Rt(e,14125894,Array.from({length:16},(_,w)=>d(w/15)),.014);for(let _=1;_<18;_++){let[w,A,E]=d(_/18);Se(e,$e(_%2?16764782:16751490,!0),w,A-.041,E,.046,.069,.046),_%3===0&&at(e,16756306,w,A-.041,E+.054,.574,.72)}let g=Ce(i,1.527,2.873,-.332);Ne(g,15290974,.256,0,0,.51,.239,.047,.016),wt(g,"heart",$e(16772308,!0),.212,-.01,.04,.083);let x=Ce(i);for(let _=0;_<26;_++){let w=2*De*_/26,A=.25+.21*n(),E=1.96+.38*n();Se(x,[7828930,15120603,6312610,9736156][_%4],E*ee(w),-.8+.118*ee(_*2.39),1.126*ve(w),A*1.35,A,A*1.24)}for(let _=0;_<11;_++)Se(x,7764687,(n()-.5)*3.46,-.979,.442*ee(_),.66,.431,.84);dt(x);let p=x.children.filter(_=>_.isInstancedMesh).map(_=>(_.instanceMatrix.setUsage(zi),{o:_,start:_.instanceMatrix.array.slice()})),m=Ce(o);for(let _=0;_<82;_++){let w=(n()-.5)*6.46,A=n()*4-.15;_%13===0?wt(m,"spark",$e(16180735,!0),w,A,-1.8,.074):Se(m,$e(16575452,!0),w,A,-1.8,n()*.014+.006)}let T=Ce(i,.942,.67,.675);zt(T,r,0,0,0,.305,.039);for(let _=0;_<4;_++)Ne(T,s,0,0,0,.045,.838,.048).rotation.z=_*De/4;Se(T,r,0,0,.04,.108),wt(T,"spark",$e(16773842,!0),0,0,.15,.082);let b=Ce(i);wt(b,"star",$e(16770692,!0),0,0,0,.139);for(let _=1;_<=7;_++)Se(b,$e(_%2?16764520:16749190,!0),-.117*_,.039*_,.01,.063-_*.006);return at(b,16752457,0,0,.04,.82),dt(T,!0),dt(b),dt(e,!0),dt(m),{root:i,backdrop:o,marks:t,light:[-1.41,1.96,.28],span:6.86,center:1.012,pitch:.182,angle:-.149,pet:[-.288,.087,.014,1.911,.813],animate(_,w,A,E,I,M){let y=M.finale,S=Ue(.55,2.91,y),L=Ct(.03,1.52,3.28,y);c(_,w,M),l(_,y),a.scale.setScalar(1-.66*S),a.position.set(-.19-2.37*S,.097+.034*S,0),o.position.y=.019*ve(.6*_),T.rotation.z=-.47*ee(_*1.33)-w*2.7-I*De;let O=Ue(1.63,3.84,y);b.visible=O>0&&O<1,b.position.set(-2.31+4.8*O,3.38-.53*O+.28*ee(De*O),-.99),b.scale.setScalar(ee(De*O));for(let z=0;z<u.length;z+=3)h.attributes.position.array[z+2]=u[z+2]+(u[z]-1.56)*(.116*ee(3*_+u[z+1]*4)+.21*w+.35*L);if(h.attributes.position.needsUpdate=!0,h.computeVertexNormals(),i.position.y=.056*ee(1.48*_)+.22*L-.106*S,i.rotation.z=.03*ee(1.15*_)+.04*w+.138*L,S<1)for(let{o:z,start:H}of p){for(let D=0;D<z.count;D++){let W=D*16+12;z.instanceMatrix.array[W]=H[W]+.154*ve(1.03*_+.77*D),z.instanceMatrix.array[W+1]=H[W+1]+.067*ee(1.87*_+D*1.41),z.instanceMatrix.array[W+2]=H[W+2]+.135*ee(1.2*_+.45*D)}z.instanceMatrix.needsUpdate=!0}x.position.set(-.37*L,.037*ve(1.88*_)-2.84*S,0),x.visible=S<1,x.scale.y=1-S,x.rotation.z=-i.rotation.z,g.rotation.y=.371*ve(2*_)+.41*E}}}function ad(i,e){let t=kt(),n=kt(),r=kt(),s=kt();function o(a,l){for(let c=a;c!==e;c=c.parent)c.updateMatrix(),l.applyMatrix4(c.matrix)}return{nose:t,mouth:n,chest:r,forehead:s,follow(){o(i.head,t.set(0,.01,i.P.nose+.017)),o(i.head,n.set(0,-.116,i.P.nose-.006)),o(i.head,s.set(0,.043,0)),o(i.body,r.set(-.084,-.014,.732))}}}function c_(i,e){let t=e.finale,n=Ct(.74,1.52,2.13,t),r=Ue(2.07,2.94,t),s=Ue(1.95,2.4,t)*(1-Ue(5.31,6.03,t)),o=Ue(3,4.23,t),a=Ue(4.21,5.83,t),l=De*2*(t-2)*1.78,c=Ue(2.32,3.54,t),h=Ue(3.83,4.65,t),u=Ue(5.22,6.17,t);i.mesh.position.x+=.42*Ue(.14,1.12,t)+.73*r-2.37*o+1.33*a,i.mesh.position.y+=-.714*r+.39*ee(De*r)+.085*s*(.5+.5*ee(l*2)),i.mesh.position.z+=1.91*r+.27*ee(De*o)-.09*a,i.mesh.rotation.y+=-.26*Ue(1.13,2.13,t)-1.6*c+2.67*h-1.72*u,i.body.rotation.x+=.53*n+.12*s*ve(l)-.21*ee(2*De*r),i.body.position.y-=.088*n,i.head.rotation.x+=.31*n-.045*s*ve(l),i.head.rotation.y+=.31*n+.11*s+.56*u,i.head.rotation.z+=.13*s*ee(l),i.jaw.rotation.x+=.18*Ue(1.32,1.55,t),i.tongue.scale.z=1-.56*Ue(1.27,1.55,t),i.tail.rotation.y+=s*.72*ee(l);for(let f of i.legs){let d=l+(f.front?0:De)+f.s*.62,g=.116*s*Math.max(0,ee(d))+.084*n*Number(f.front),x=.172*s*ve(d)+.084*n*Number(f.front);f.paw.position.y+=g,f.paw.position.z+=x,f.wrist.position.copy(f.paw.position),f.knee.position.z+=x*.56-.047*n,f.knee.position.y+=g*.47-.056*n,f.paw.rotation.x+=.51*s*ee(d)}}function ld(i,e,t,n){let{time:r,age:s,k:o,beat:a,celebrating:l,yaw:c,action:h,finale:u}=n,[f,d,g,,x]=e,p=i.mesh,m=t==="garden"?Ct(1.06,1.23,1.65,s):0,T=t==="garden"?Ct(.36,.98,1.23,s):0,b=t==="clinic"&&h!=="scope"?o:0,_=t==="sky"?Ct(.15,.83,1.76,s):0,w=l?Ct(0,.36,1.72,s):0,A=Ct(3.5,4,5.4,r%11.3)-.73*Ct(7.5,8.14,9.21,r%11.3),E=Ct(.54,.65,1.22,r%7.5),I=Ue(.24,1.01,u)*(1-Ue(4.8,6.36,u)),M=.095*ee(r*1.17)+.17*A+.19*w;p.position.set(f,d+.073*_,g),p.rotation.y=x,i.body.rotation.x=.114*m-.105*_,i.body.position.y=.59+.007*ee(r*3)-.041*m-.012*b;let y=-x*.766+.135*A-.29*ee(c),S=y+(-x-.1-y)*w;i.head.rotation.set(-.084+.023*ee(r*1.7)+.33*m-.136*T-.14*_-.17*b-.074*w,S+.178*_-.26*T,M+.24*b+.12*_+.08*a),i.jaw.rotation.x=.082+.024*ve(r*5)+.071*o+.122*m,i.tongue.rotation.x=-i.jaw.rotation.x*.33,i.tongue.scale.z=1,i.tail.rotation.set(.16*ve(r*4.5)+.23*o,.16+(.32+.45*b+.16*I)*ee(r*5.7)+o*.38*ee(r*10),0);for(let{s:O,node:z}of i.ears)z.rotation.z=O*(.098+.032*ve(r*4.7)+b*.39+.21*m+.19*E+.064*I);let L=Math.max(Ct(2.01,2.084,2.19,r%6.13),Ct(4.45,4.55,4.65,r%8.76));for(let{eye:O,pupilBone:z}of i.eyes)O.scale.y=1-.94*Math.max(L,m,b*.92),z&&z.rotation.set(-.14*w-.24*_,.12*A-.19*w*ee(x),0);for(let{s:O,front:z,knee:H,paw:D,wrist:W,x:R,z:F}of i.legs){let B=z?(O===-1?.212*b+.038*a*b:0)+_*(O===1?.147:.041):0;D.position.set(R,.052+B,F+B*.709),W.position.copy(D.position),H.position.set(R,.318+B*.4,F+B*.19),D.rotation.x=.34*B}t==="clinic"&&u&&c_(i,n)}var h_={garden:Gf,clinic:jf,sky:od},u_={garden:[16772571,10530272,16770762,16758688],clinic:[16772825,12624302,16771010,11330303],sky:[12110591,14519982,16768709,10739455]};function cd(i){let e=new gs,t=h_[i](),{root:n,pet:r,marks:s}=t,[o,a,l,c,h]=r;e.add(n),t.backdrop&&e.add(t.backdrop);let u=Of(Ji.care[i][0]),f=u.mesh;f.castShadow=!0,f.frustumCulled=!1,f.position.set(o,a,l),f.scale.setScalar(c),f.rotation.y=h,n.add(f);let d=ad(u,n),g=f.material.onBeforeCompile;f.material.onBeforeCompile=function(L,O){g.call(this,L,O),L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.6);
      outgoingLight += vec3(.38,.132,.052)*edge*smoothstep(-.5,.9,normal.y);
      #include <opaque_fragment>
    `)};let x=Ce(u.body,0,.178,.633);x.rotation.x=.279;let p=zt(x,13446208,0,0,0,.177,.034);p.rotation.x=De/2,p.scale.set(1,1.08,1),wt(x,"heart",16431944,0,-.045,.217,.048);let[m,T,b,_]=u_[i],w=new Bs(m,T,1.46),A=new Pr(b,1.96);A.position.set(-3.88,6.24,4.811),A.castShadow=!0,Object.assign(A.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:.25,far:16}),A.shadow.mapSize.set(1024,1024),A.shadow.normalBias=.014,A.shadow.bias=-38e-5;let E=new Pr(_,2.4);E.position.set(1.42,2.37,-3.69);let I=new ks(16757598,1,4.7,1.75);I.position.set(...t.light),e.add(w,A,E),n.add(I);let M=s.map(Vf),y=Array.from({length:8},(L,O)=>wt(n,O%3?"heart":"spark",$e(O%3?16732772:16768087,!0),0,0,0,.1));function S({time:L,age:O=10,total:z,before:H=z,yaw:D=0,tilt:W=0,celebrating:R=!1,action:F="pet",intro:B=vi,finale:V=_i}){let K=z===25e3,ae=K?V:0,ie=Math.min(1,O/(R?2.16:1.88)),xe=ie===1?0:ee(ie*De)**1.4,Z=ee(ie*De*4)*xe,$=1-Ue(0,vi,B),ue=i==="sky"?2*De*Ue(.59,5.88,ae):0;n.rotation.y=t.angle+D+$*(i==="clinic"?-.36:.48)+ue,n.rotation.x=W,I.intensity=1.5+.13*ee(L*2.7)+.4*z/25e3+xe*1.1+.44*Ue(1,4,ae);let ge={time:L,age:O,yaw:D,action:F,celebrating:R,k:xe,beat:Z,finale:ae,points:d,drag:t.drag};ld(u,r,i,ge),d.follow(),t.animate(L,xe,K,Z,z/25e3,ge),s.forEach((ce,_e)=>{let j=$i(z,_e);M[_e](j);let U=j>0&&(_e===s.length-1||$i(z,_e+1)===0);if(ce.scale.setScalar(1+(U?.22:0)*xe),t.open){let le=R?$i(H,_e):j,G=.78*Math.max(0,_e/24-H/25e3),te=Ue(G,G+.93,O);t.open(_e,le+(j-le)*te)}}),y.forEach((ce,_e)=>{if(ce.visible=ie<1&&R&&i!=="sky",!ce.visible)return;let j=1+ie*(1.12+_e%3*.31);ce.position.set(d.forehead.x+j*(_e%2?1:-1),d.forehead.y-.57+ie*(1.14+_e%4*.212),d.forehead.z-.15),ce.scale.setScalar((_e%3?.091:.075)*xe),ce.rotation.set(0,-n.rotation.y,.23*ee(L*5+_e))})}return Object.assign(t,{name:i,scene:e,update:S,dog:f,points:d})}function hd(i,e,t=1){let n=Math.max(i.span/e,i.span*.883)/t,r=new Oi(-e*n/2,e*n/2,n/2,-n/2,.01,50);return r.userData={h:n,aspect:e},Zc(i,r,{}),r}function Zc(i,e,{intro:t=vi,finale:n=_i,total:r,age:s=10}){let{h:o,aspect:a}=e.userData,l=r===25e3?n:0,c=1-Ue(0,vi,t),h=Ct(0,.85,2.33,s),u=i.pitch+.074*c,f=i.center+.11*c,d=1+.168*c-.023*h,g=0;if(i.name==="sky"){let p=Ct(0,2.79,5.98,l);u+=.136*p,d+=.215*p+.057*Ue(1.4,4.9,l),f+=.154*p+.14*Ue(1.4,4.9,l)}if(i.name==="garden"){let p=Ue(.85,4.45,l);u+=.101*p,f+=.21*p,d+=.123*p}if(i.name==="clinic"){let p=Ue(1.76,3.06,l);g=i.dog.position.x*.153,f-=.254*p,d+=.084*p}let x=o*d/2;e.top=x,e.bottom=-x,e.right=a*x,e.left=-e.right,e.position.set(g,f+10*ee(u),10*ve(u)),e.lookAt(g,f,0),e.updateProjectionMatrix(),e.updateMatrixWorld()}function ud(i,e){let t=new Qa({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});t.shadowMap.enabled=!0,t.shadowMap.type=ta;let n={},r=matchMedia("(prefers-reduced-motion: reduce)"),s=new il(r.matches),o,a,l,c=1,h=0,u=0,f=0,d=!0,g=new Map;function x(){let y=i.clientWidth,S=i.clientHeight;!y||!S||!a||(t.setPixelRatio(Math.min(y<540?1.55:1.8,window.devicePixelRatio,1350/Math.max(y,S))),t.setSize(y,S,!1),l=hd(a,y/S,c),o=e.bind(a.scene,l,()=>{d=!0}),d=!0)}function p(){h=u=0,c=1,x()}function m(y){n[y]||(n[y]=cd(y)),a&&(a.drag=null),g.clear(),a=n[y],s.choose(),p()}function T(y){s.react(y),d=!0}function b(y,S=!1){y===25e3&&s.total!==25e3&&p(),s.change(y,S),d=!0}function _(y){if(requestAnimationFrame(_),!a||!l||document.hidden||!d&&(!s.active||y-f<30))return;let S=f?Math.min(.18,(y-f)/1e3):0;f=y,s.advance(S);let L={...s,yaw:h,tilt:u};a.update(L),Zc(a,l,L),t.render(a.scene,l),e.frame(i),o(),d=!1}let w=Tt.clamp;function A(){let[y,S]=g.values();return Math.hypot(y.x-S.x,y.y-S.y)}let E=new Ee;function I(y){let S=i.getBoundingClientRect();return E.set(2*(y.clientX-S.left)/S.width-1,1-2*(y.clientY-S.top)/S.height)}function M(y){let S=g.get(y.pointerId);g.delete(y.pointerId),S&&(S.hit==="scope"?(a.drag=null,y.type==="pointerup"&&(!S.moved||a.releaseAt(I(y),l))&&T("scope"),d=!0):!S.moved&&y.type==="pointerup"&&T(S.hit||"pet"))}i.addEventListener("pointerdown",y=>{if(y.button!==0||!l)return;i.setPointerCapture(y.pointerId);let S=a.hit?.(I(y),l);if(g.set(y.pointerId,{x:y.clientX,y:y.clientY,moved:!1,hit:S}),g.size>1){a.drag=null;for(let L of g.values())L.moved=!0,L.hit=null}}),i.addEventListener("pointermove",y=>{let S=g.get(y.pointerId);if(!S)return;let L=y.clientX-S.x,O=y.clientY-S.y;if(!S.moved&&Math.hypot(L,O)<4)return;let z=g.size===2?A():0;S.x=y.clientX,S.y=y.clientY,S.moved=!0,z>1?(c=w(c*A()/z,.79,1.84),x()):S.hit==="scope"?(a.drag={point:I(y).clone(),camera:l},d=!0):S.hit==="stroke"?(s.age>.43||s.action!=="stroke")&&T("stroke"):(h+=L*.009,u=w(u+O*.004,-.21,.39),d=!0)});for(let y of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(y,M);return i.addEventListener("keydown",y=>{if(y.key==="ArrowLeft")h-=.18;else if(y.key==="ArrowRight")h+=.18;else if(y.key==="Home")p();else if(y.key==="Enter"||y.key===" ")T();else return;d=!0,y.preventDefault()}),i.addEventListener("dogport-capture",()=>{d=!0}),i.addEventListener("dogport-replay",()=>{s.total===25e3&&(s.replay(),p())}),new ResizeObserver(x).observe(i),requestAnimationFrame(_),{choose:m,home:p,react:T,get paused(){return s.paused},scrub(y){b(y)},setTotal(y,S=!1){b(y,!S)},pause(){s.pause(),d=!0}}}var st=i=>document.getElementById(i),dd=[...document.querySelectorAll("[data-scene]")],$c=[...document.querySelectorAll("[data-amount]")],fl=st("amount"),Js=st("dialog"),Gr=i=>i.toLocaleString("ru-RU")+" \u20BD",f_={garden:"\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0431\u0430\u0431\u043E\u0447\u0435\u043A",clinic:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",sky:"\u041F\u043E\u0439\u043C\u0430\u0442\u044C \u0437\u0432\u0435\u0437\u0434\u0443"},d_={garden:["\u0421\u0430\u0434","\u0437\u0430\u0431\u043E\u0442\u044B","\u041F\u0451\u0441 \u0432 \u0446\u0432\u0435\u0442\u0443\u0449\u0435\u043C \u0441\u0430\u0434\u0443","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421\u0435\u0440\u044B\u0435 \u0446\u0432\u0435\u0442\u044B \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u043E \u0441\u043E\u0431\u0440\u0430\u0442\u044C.","\u0421\u0430\u0434 \u0440\u0430\u0441\u0446\u0432\u0451\u043B!"],clinic:["\u0414\u043E\u0431\u0440\u044B\u0439","\u0434\u043E\u043A\u0442\u043E\u0440","\u041F\u0451\u0441 \u0432 \u0432\u0435\u0442\u0435\u0440\u0438\u043D\u0430\u0440\u043D\u043E\u043C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0435","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043F\u0440\u0438\u0451\u043C \u0432\u0435\u0442\u0435\u0440\u0438\u043D\u0430\u0440\u0430 \u0438 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421\u0435\u0440\u044B\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438 \u0437\u0430\u0433\u043E\u0440\u0430\u044E\u0442\u0441\u044F \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043D\u043E\u0441\u043E\u043C.","\u0412\u0441\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438 \u0433\u043E\u0440\u044F\u0442!"],sky:["\u041A\u0443\u0440\u0441 \u043D\u0430","\u0437\u0432\u0451\u0437\u0434\u044B","\u041F\u0451\u0441 \u043D\u0430 \u043F\u0430\u0440\u0443\u0441\u043D\u0438\u043A\u0435 \u0441\u0440\u0435\u0434\u0438 \u043E\u0431\u043B\u0430\u043A\u043E\u0432","\u0421\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435. \u0421 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043D\u043E\u0441\u043E\u043C \u0441\u0435\u0440\u044B\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u043D\u0430\u0434 \u043B\u043E\u0434\u043A\u043E\u0439 \u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438.","\u0412\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u0437\u0430\u0436\u0433\u043B\u0438\u0441\u044C!"]},yi="garden",Vt=14e3,fd,Zt,Kc=gh(st("view"),"care"),p_=xh(25e3,i=>{Vt=i,st("thanks").hidden=!0,Zt?.scrub(i),jc()}),$s=()=>Vt===25e3;function jc(){let[i,e,t,n,r]=d_[yi];st("title").replaceChildren(i+" ",Object.assign(document.createElement("em"),{textContent:e})),st("copy").textContent=$s()?r+" \u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043D\u0430 \u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u043E\u0431\u0440\u0430\u043D\u0430. \u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0432 \u0434\u0435\u043C\u043E.":n,st("raised").textContent=Gr(Vt),st("remaining").textContent=$s()?"\u0426\u0435\u043B\u044C \u0434\u0435\u043C\u043E \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0431\u0440\u0430\u0442\u044C "+Gr(25e3-Vt),st("percent").textContent=vh(Vt)+"%",p_(Vt),document.querySelector(".care-meter .fill").style.width=Vt*100/25e3+"%",st("help").querySelector("span").textContent=$s()?"\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0435\u043C\u043E \u0437\u0430\u043D\u043E\u0432\u043E":"\u041F\u043E\u043C\u043E\u0447\u044C \u0441 \u043B\u0435\u0447\u0435\u043D\u0438\u0435\u043C";let s=f_[yi];st("pet-action").textContent=s,st("scope").hidden=!Zt||yi!=="clinic",Zt&&(document.querySelector(".hint").textContent=yi==="clinic"?"\u041F\u043E\u0433\u043B\u0430\u0434\u044C\u0442\u0435 \u0422\u043E\u043B\u0438\u043A\u0430 \u0438\u043B\u0438 \u043F\u043E\u0434\u043D\u0435\u0441\u0438\u0442\u0435 \u043A \u043D\u0435\u043C\u0443 \u0441\u0442\u0435\u0442\u043E\u0441\u043A\u043E\u043F. \u0424\u043E\u043D \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C.":"\u041F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0441\u0446\u0435\u043D\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E"),st("view").setAttribute("aria-label",t+". \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u0446\u0435\u043D\u0443 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0432\u043F\u0440\u0430\u0432\u043E \u0438 \u0432\u043B\u0435\u0432\u043E. \u041F\u0440\u043E\u0431\u0435\u043B \u2014 \xAB"+s+"\xBB."),Zt||(st("fallback").setAttribute("aria-label",t),Mh(st("fallback"),yi,Vt))}function Qc(i){yi=i,Kc.select(i),document.body.dataset.theme=i,dd.forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.scene===i))),st("thanks").hidden=!0,Zt?.choose(i),jc()}function Jc(){let i=Zt.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E":"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E";st("pause").title=i,st("pause").setAttribute("aria-label",i),st("pause-icon").setAttribute("d",Zt.paused?"M7 5v14l11-7z":"M8 6v12m8-12v12")}function eh(){let i=_h(fl.value,Vt);for(let e of $c)e.disabled=+e.dataset.amount>25e3-Vt,e.setAttribute("aria-pressed",String(+e.dataset.amount===i));return st("error").textContent=i?"":"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E "+Gr(25e3-Vt)+".",fl.setAttribute("aria-invalid",String(!i)),st("confirm").disabled=!i,st("confirm").textContent=i?"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C "+Gr(i):"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",i}function th(i){fl.value=i,eh()}for(let i of dd)i.addEventListener("click",()=>Qc(i.dataset.scene));for(let i of $c)i.addEventListener("click",()=>th(i.dataset.amount));fl.addEventListener("input",eh);st("rest").addEventListener("click",()=>th(25e3-Vt));st("close").addEventListener("click",()=>Js.close());st("help").addEventListener("click",()=>{if($s()){Vt=14e3,Zt?.setTotal(Vt,!0),Qc(yi);return}st("rest").textContent="\u0412\u043D\u0435\u0441\u0442\u0438 \u043E\u0441\u0442\u0430\u0442\u043E\u043A \xB7 "+Gr(25e3-Vt),th(Math.min(500,25e3-Vt)),Js.showModal(),$c.find(i=>i.getAttribute("aria-pressed")==="true")?.focus()});Js.querySelector("form").addEventListener("submit",i=>{i.preventDefault();let e=eh();!e||!Js.open||(Js.close(),Vt+=e,Kc.gift(e),Zt?.setTotal(Vt),jc(),clearTimeout(fd),st("thanks").textContent=$s()?"\u0423\u0440\u0430! \u0426\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u0421\u043F\u0430\u0441\u0438\u0431\u043E! +"+Gr(e),st("thanks").hidden=!1,fd=setTimeout(()=>{st("thanks").hidden=!0},3200))});st("view").getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})?(Zt=ud(st("view"),Kc),st("scope").addEventListener("click",()=>Zt.react("scope")),st("pet").addEventListener("click",()=>Zt.react()),st("pause").addEventListener("click",()=>{Zt.pause(),Jc()}),st("home").addEventListener("click",Zt.home),matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",i=>{i.matches&&!Zt.paused&&(Zt.pause(),Jc())}),Jc()):(st("view").hidden=!0,st("fallback").hidden=!1,document.querySelector(".tools").hidden=!0,document.querySelector(".hint").textContent="\u0414\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 WebGL 2.");Qc(yi);})();
