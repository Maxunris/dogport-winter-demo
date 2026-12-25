(()=>{var Vf={food:{road:["sanni","tolik","justin","freesia"],kitchen:["justin","sanni","tolik","freesia"],mill:["freesia","sanni","justin"]},kennels:{yard:["alfa","justin","sanni"],wood:["justin"],snow:["sanni"]},care:{garden:["freesia"],clinic:["tolik"],sky:["alfa"]}};var u0={road:["\u0421\u0430\u043D\u043D\u0438 \u0438 \u0422\u043E\u043B\u0438\u043A","\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u043C\u0438\u0441\u043A\u0430\u043C","842f49"],kitchen:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u0423\u0436\u0438\u043D \u0443 \u0448\u0435\u0444\u0430","833943"],mill:["\u0424\u0440\u0435\u0437\u0438\u044F","\u041D\u0430 \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0435","623776"],yard:["\u0410\u043B\u044C\u0444\u0430","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438","266675"],wood:["\u0414\u0436\u0430\u0441\u0442\u0438\u043D","\u041C\u043E\u0439 \u0442\u0451\u043F\u043B\u044B\u0439 \u0443\u0433\u043E\u043B\u043E\u043A","813744"],snow:["\u0421\u0430\u043D\u043D\u0438","\u041F\u043E\u0434 \u0441\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0441\u0438\u044F\u043D\u0438\u0435\u043C","235778"],garden:["\u0424\u0440\u0435\u0437\u0438\u044F","\u0412 \u0441\u0430\u0434\u0443 \u0443 \u0431\u0430\u0431\u043E\u0447\u0435\u043A","8d365b"],clinic:["\u0422\u043E\u043B\u0438\u043A","\u0421\u0435\u0440\u0434\u0446\u0435 \u0440\u044F\u0434\u043E\u043C","336272"],sky:["\u0410\u043B\u044C\u0444\u0430","\u041A\u0443\u0440\u0441 \u043D\u0430 \u0437\u0432\u0451\u0437\u0434\u044B","443486"]};function yh(i){let t=Array.from(i.trim().replace(/\s+/gu," ")).slice(0,18).join("");return t?t+", \u0441\u043F\u0430\u0441\u0438\u0431\u043E!":"\u041B\u043E\u0432\u0438 \u043B\u0430\u043F\u0443!"}function vh(i,t){let e=Math.min(1,Math.max(0,(t-.24)*2.8));i.save(),i.translate(360,1022),i.rotate(-.16);let n=1+.32*Math.sin(Math.PI*e);i.scale(n,n),i.globalAlpha=.12+.88*e,i.strokeStyle=i.fillStyle="#ffcb9c",i.lineWidth=3,i.beginPath(),i.arc(0,0,66,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(-26,12),i.bezierCurveTo(-7,-19,7,-19,26,12),i.bezierCurveTo(49,44,12,30,0,30),i.bezierCurveTo(-12,30,-49,44,-26,12),i.fill();for(let[s,r,o]of[[-32,-10,-.5],[-11,-28,-.16],[11,-28,.16],[32,-10,.5]])i.beginPath(),i.ellipse(s,r,9,13,o,0,Math.PI*2),i.fill();for(let s=0;s<10;s++)i.rotate(Math.PI/5),i.globalAlpha=Math.sin(Math.PI*e),i.beginPath(),i.moveTo(0,70+44*e),i.lineTo(0,76+78*e),i.stroke();i.restore()}function Gf(i,t,e,n,s){let[r,o,a]=u0[t],l=i.createRadialGradient(360,580,80,360,600,720);l.addColorStop(0,"#"+a),l.addColorStop(.83,"#211b40"),l.addColorStop(1,"#14152c"),i.fillStyle=l,i.fillRect(0,0,720,1280),i.save();for(let h=0;h<72;h++){let f=(h*173+57)%717,m=(97*h+1278-s*12%1280+1280)%1280,u=Math.sin(s*2+h*51);i.globalAlpha=.5+u*.33,i.fillStyle="#ffebc0";let g=h%7===0?6+u*2:1+h%3;i.fillRect(f-g,m-1,g*2,2),i.fillRect(f-1,m-g,2,g*2)}i.restore();function c(h,f,m,u,g="Rubik",x=600){i.fillStyle=u,i.textAlign="center",i.font=x+" "+m+"px "+g+", sans-serif";let p=634/Math.max(1,i.measureText(h).width);p<1&&(i.font=x+" "+Math.floor(m*p)+"px "+g+", sans-serif"),i.fillText(h,360,f,640)}if(c("\u0414 \u041E \u0413 \u041F \u041E \u0420 \u0422",127,26,"#ffcb9c"),c(yh(e),244,86,"#fff7e6","Caveat",700),c(o,311,34,"#ffe7d7","Rubik",450),n?.width&&n.height){let h=n.naturalWidth||n.width,f=n.naturalHeight||n.height,m=Math.min(720/h,618/f),u=h*m,g=f*m;i.save(),i.roundRect&&(i.beginPath(),i.roundRect(360-u/2,634-g/2,u,g,34),i.clip()),i.drawImage(n,360-u/2,634-g/2,u,g),i.restore()}vh(i,s),c(r,1150,53,"#ffce99","Caveat",700),c("\u0414\u0435\u043C\u043E \u0441\u0431\u043E\u0440\u0430  \xB7  \u0411\u0435\u0437 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439",1222,25,"#f9eaf4","Rubik",450)}var Hf=7e3;function f0(i){return["video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp8","video/webm"].find(e=>i?.isTypeSupported?.(e))}function Wf(i,t,{illustrate:e=Gf,portrait:n,crop:s,onClose:r}={}){let o=document.createElement("dialog");o.className="postcard",o.setAttribute("aria-labelledby","card-title"),o.innerHTML=`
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
    </div>`,document.body.append(o);let a=J=>o.querySelector(J),l=a("canvas"),c=l.getContext("2d",{alpha:!1}),h=a("input"),f=a(".record-card"),m=a("a"),u=a(".send-card"),g=a("small"),x=a(".save-card"),p=document.createElement("canvas"),d=p.getContext("2d"),v=l.captureStream&&f0(window.MediaRecorder),S=matchMedia("(prefers-reduced-motion: reduce)"),_,T,b,E,A,y,M,w,U,O;function B(J){if(!o.open||!J.width||!J.height)return;let rt=performance.now();if(rt-O<30)return;O=rt;let{x:ot,y:St,width:Z,height:$}=s?.(J)??{x:0,y:0,width:J.width,height:J.height},at=Math.min(1,1080/Z,1080/$),ut=Math.round(Z*at),pt=Math.round($*at);(p.width!==ut||p.height!==pt)&&(p.width=ut,p.height=pt),d.clearRect(0,0,ut,pt),d.drawImage(J,ot,St,Z,$,0,0,ut,pt),b=p}function k(J){let rt=(b instanceof HTMLImageElement&&!b.naturalWidth?null:b)||(E?.naturalWidth?E:null);e(c,_,h.value,rt,S.matches?1:(J-w)/1e3),f.disabled=!rt||!!y,x.disabled=!rt||!!y}function N(J){o.open&&(J-U>36&&(k(J),U=J,y&&(g.textContent="\u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E \u0432\u0438\u0434\u0435\u043E \xB7 "+Math.max(1,Math.ceil((Hf-J+w)/1e3))+" \u0441")),M=requestAnimationFrame(N))}function V(){A&&URL.revokeObjectURL(m.href),A=null,m.removeAttribute("href"),u.hidden=m.hidden=!0,f.hidden=!v,g.textContent=v?"\u0418\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435":"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443"}function I(){if(!y)return;let{recorder:J,stream:rt,timer:ot}=y;y=null,clearTimeout(ot),J?.state==="recording"&&J.stop(),rt.getTracks().forEach(St=>St.stop()),h.disabled=!1}function G(){I(),V(),g.textContent="\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443."}f.onclick=()=>{if(!(!v||y||!o.open)){V();try{let J=l.captureStream(24),rt=y={stream:J},ot=rt.recorder=new MediaRecorder(J,{mimeType:v,videoBitsPerSecond:42e5}),St=[];ot.ondataavailable=Z=>{Z.data.size&&St.push(Z.data)},ot.onerror=()=>{y===rt&&G()},ot.onstop=()=>{if(y!==rt)return;if(!rt.ended||!St.length){G();return}I();let Z=v.split(";")[0],$=Z.split("/")[1];A=new File(St,["dogport",_].join("-")+"."+$,{type:Z}),m.href=URL.createObjectURL(A),m.download=A.name,m.hidden=!1,m.textContent="\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E \xB7 "+$.toUpperCase(),f.hidden=!0,g.textContent="\u0413\u043E\u0442\u043E\u0432\u043E. \u0412\u0438\u0434\u0435\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u043E \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",u.hidden=!navigator.canShare?.({files:[A]})},f.disabled=x.disabled=h.disabled=!0,w=performance.now(),O=-1/0,T&&i.dispatchEvent(new Event("dogport-replay")),ot.start(),k(w),rt.timer=setTimeout(()=>{y===rt&&ot.state==="recording"&&(rt.ended=!0,ot.stop())},Hf)}catch{G()}}},u.onclick=async()=>{if(A)try{await navigator.share({files:[A]})}catch(J){J.name!=="AbortError"&&(g.textContent="\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0444\u0430\u0439\u043B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.")}},x.onclick=()=>{k(performance.now()),l.toBlob(J=>{if(!J||!o.open)return;let rt=document.createElement("a");rt.href=URL.createObjectURL(J),rt.download="dogport-"+_+".png",rt.click(),setTimeout(()=>URL.revokeObjectURL(rt.href),3e4)})},h.oninput=()=>{V(),k(performance.now())};let q=()=>{document.hidden&&y&&G()};function X(){cancelAnimationFrame(M),I(),V(),h.value="",document.removeEventListener("visibilitychange",q),p.width=p.height=1,b=E=null}return o.onclose=()=>{o.open||(X(),r?.())},a(".dismiss-card").onclick=()=>o.close(),o.onclick=J=>{if(J.target!==o)return;let rt=o.getBoundingClientRect();(J.clientX<rt.left||J.clientX>rt.right||J.clientY<rt.top||J.clientY>rt.bottom)&&o.close()},{frame:B,get visible(){return o.open},open(J,rt){X(),_=J,T=rt,w=performance.now(),U=O=-1/0;let ot=document.querySelector("canvas#fallback:not([hidden]),img#preview:not([hidden])");ot&&(b=ot),E=new Image,E.src=n?.(J)??"./dogs/"+Vf[t][J][0]+".webp",o.showModal(),document.addEventListener("visibilitychange",q),i.dispatchEvent(new Event("dogport-capture")),N(w)},close(){o.open&&o.close()}}}var d0={crystal:["\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440","#081a32","#14575e","#a2f6ec"],play:["\u0417\u0438\u043C\u043D\u044F\u044F \u043A\u0430\u0440\u0443\u0441\u0435\u043B\u044C","#231338","#853358","#ffb49d"],magic:["\u0421\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0441\u0438\u044F\u043D\u0438\u0435","#090f29","#1a3769","#92e8ff"]};function Xf(i,t,e,n,s){let r=Math.min(i.width,i.height*30.25/32.4),o=Math.max(0,Math.min(t-r,i.x+(i.width-r)/2)),a=Math.max(0,Math.min(e-r,i.y+i.height*.45-r*.465));return{x:o*n/t,y:a*s/e,width:r*n/t,height:r*s/e}}function p0(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),i.beginPath();for(let s=0;s<6;s++)i.moveTo(0,0),i.lineTo(0,-1),i.moveTo(-.25,-.74),i.lineTo(0,-.52),i.lineTo(.25,-.74),i.rotate(Math.PI/3);i.lineWidth=1.8/n,i.stroke(),i.restore()}function qf(i,t,e,n,s){let[r,o,a,l]=d0[t],c=i.createLinearGradient(0,0,0,1280);if(c.addColorStop(0,o),c.addColorStop(.52,a),c.addColorStop(1,o),i.fillStyle=c,i.fillRect(0,0,720,1280),n?.width&&n.height)if(!!n.naturalWidth){i.save(),i.beginPath(),i.arc(360,626,285,0,Math.PI*2),i.clip();let m=Math.min(n.naturalWidth,n.naturalHeight);i.drawImage(n,(n.naturalWidth-m)/2,0,m,m,75,341,570,570),i.restore()}else{i.drawImage(n,0,0,n.width,1,0,0,720,272),i.drawImage(n,0,272,720,720),i.drawImage(n,0,n.height-1,n.width,1,0,992,720,288);let m=i.createLinearGradient(0,0,0,1280);m.addColorStop(0,o),m.addColorStop(.15,o+"c7"),m.addColorStop(.26,o+"00"),m.addColorStop(.72,o+"00"),m.addColorStop(.85,o+"ca"),m.addColorStop(1,o),i.fillStyle=m,i.fillRect(0,0,720,1280)}i.save(),i.fillStyle="#ffedcd";for(let f=0;f<122;f++){let m=(f*163+13)%720,u=(s*(8+f%9)+f*73+37)%1280;if(u>274&&u<990)continue;i.globalAlpha=.46+.32*Math.sin(f*3+s*1.65);let g=f%9===1?4:1+f%2;i.fillRect(m-g,u-1,g*2,2),i.fillRect(m-1,u-g,2,g*2)}i.restore(),i.strokeStyle=l;for(let[f,m,u]of[[48,85,24],[672,85,24],[106,45,11],[614,45,11]]){let g=m+Math.sin(s*1.5+f)*3;i.beginPath(),i.moveTo(f,0),i.lineTo(f,g-u),i.lineWidth=1,i.stroke(),p0(i,f,g,u)}function h(f,m,u,g,x=640){i.font=u,i.fillStyle=g,i.textAlign="center",i.fillText(f,360,m,x)}h("\u0414 \u041E \u0413 \u041F \u041E \u0420 \u0422",82,"600 26px Rubik",l),h(yh(e),179,"700 88px Caveat","#fff7db"),h(r,246,"500 37px Rubik","#fff1d2"),i.save(),i.translate(360,1038),i.scale(.79,.79),i.translate(-360,-1022),vh(i,s),i.restore(),h("\u0413\u0435\u043B\u044F, \u0421\u0430\u043D\u043D\u0438 \u0438 \u0410\u043B\u044C\u0444\u0430",1158,"700 56px Caveat","#ffda96"),h("\u0421\u0435\u043D\u043E \u0434\u043B\u044F \u043F\u0440\u0438\u044E\u0442\u0430  \xB7  \u0414\u0435\u043C\u043E \u0431\u0435\u0437 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439",1222,"450 25px Rubik","#fff7e8")}var Fd=0,uu=1,Od=2;var fu=1,Bd=2,di=3,Ii=0,Xe=1,un=2,Di=0,Ts=1,ca=2,du=3,pu=4,zd=5,Ki=100,kd=101,Vd=102,Gd=103,Hd=104,Wd=200,Xd=201,qd=202,Yd=203,gl=204,xl=205,Zd=206,Jd=207,$d=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,Xl=0,ql=1,Yl=2,ws=3,Zl=4,Jl=5,$l=6,Kl=7,jl=0,ip=1,sp=2,Ui=0,rp=1,op=2,ap=3,lp=4,cp=5,hp=6,up=7,jh="attached",fp="detached",mu=300,Ns=301,Fs=302,Ql=303,tc=304,ha=306,Sr=1e3,$i=1001,_l=1002,Ke=1003,dp=1004;var ua=1005;var nn=1006,ec=1007;var rs=1008;var ii=1009,gu=1010,xu=1011,Wr=1012,nc=1013,os=1014,Hn=1015,Xr=1016,ic=1017,sc=1018,qr=1020,_u=35902,yu=35899,vu=1021,Mu=1022,Sn=1023,Tr=1026,Yr=1027,rc=1028,oc=1029,bu=1030,ac=1031;var lc=1033,fa=33776,da=33777,pa=33778,ma=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,yc=37811,vc=37812,Mc=37813,bc=37814,Sc=37815,Tc=37816,wc=37817,Ec=37818,Ac=37819,Cc=37820,Rc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Uc=36284,Nc=36285,Fc=36286;var Po=2300,yl=2301,ml=2302,Qh=2400,tu=2401,eu=2402;var pp=3200,mp=3201;var Oc=0,gp=1,Ni="",Oe="srgb",Es="srgb-linear",Lo="linear",me="srgb";var bs=7680;var nu=519,xp=512,_p=513,yp=514,Su=515,vp=516,Mp=517,bp=518,Sp=519,vl=35044,Tu=35048;var wu="300 es",jn=2e3,Do=2001;var Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Mr=Math.PI/180,wr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Eu(i,t){return(i%t+t)%t}function m0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function g0(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function x0(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function _0(i,t=1){return t-Math.abs(Eu(i,t*2)-t)}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function v0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function M0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function b0(i,t){return i+Math.random()*(t-i)}function S0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(Yf=i);let t=Yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function w0(i){return i*Mr}function E0(i){return i*wr}function A0(i){return(i&i-1)===0&&i!==0}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function R0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),m=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne={DEG2RAD:Mr,RAD2DEG:wr,generateUUID:Qn,clamp:te,euclideanModulo:Eu,mapLinear:m0,inverseLerp:g0,lerp:Co,damp:x0,pingpong:_0,smoothstep:y0,smootherstep:v0,randInt:M0,randFloat:b0,randFloatSpread:S0,seededRandom:T0,degToRad:w0,radToDeg:E0,isPowerOfTwo:A0,ceilPowerOfTwo:C0,floorPowerOfTwo:R0,setQuaternionFromProperEuler:I0,normalize:pe,denormalize:Kn},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],m=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==m||c!==u||h!==g){let p=1-a,d=l*m+c*u+h*g+f*x,v=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let T=Math.sqrt(S),b=Math.atan2(T,d*v);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}let _=a*v;if(l=l*p+m*_,c=c*p+u*_,h=h*p+g*_,f=f*p+x*_,p===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],m=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*m,t[e+1]=l*g+h*m+c*f-a*u,t[e+2]=c*g+h*u+a*m-l*f,t[e+3]=h*g-a*f-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),m=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*h*f+c*u*g,this._y=c*u*f-m*h*g,this._z=c*h*g+m*u*f,this._w=c*h*f-m*u*g;break;case"YXZ":this._x=m*h*f+c*u*g,this._y=c*u*f-m*h*g,this._z=c*h*g-m*u*f,this._w=c*h*f+m*u*g;break;case"ZXY":this._x=m*h*f-c*u*g,this._y=c*u*f+m*h*g,this._z=c*h*g+m*u*f,this._w=c*h*f-m*u*g;break;case"ZYX":this._x=m*h*f-c*u*g,this._y=c*u*f+m*h*g,this._z=c*h*g-m*u*f,this._w=c*h*f+m*u*g;break;case"YZX":this._x=m*h*f+c*u*g,this._y=c*u*f+m*h*g,this._z=c*h*g-m*u*f,this._w=c*h*f-m*u*g;break;case"XZY":this._x=m*h*f-c*u*g,this._y=c*u*f-m*h*g,this._z=c*h*g+m*u*f,this._w=c*h*f+m*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],m=n+a+f;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,m=Math.sin(e*h)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new D,Zf=new ti,$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],m=n[2],u=n[5],g=n[8],x=s[0],p=s[3],d=s[6],v=s[1],S=s[4],_=s[7],T=s[2],b=s[5],E=s[8];return r[0]=o*x+a*v+l*T,r[3]=o*p+a*S+l*b,r[6]=o*d+a*_+l*E,r[1]=c*x+h*v+f*T,r[4]=c*p+h*S+f*b,r[7]=c*d+h*_+f*E,r[2]=m*x+u*v+g*T,r[5]=m*p+u*S+g*b,r[8]=m*d+u*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,m=a*l-h*r,u=c*r-o*l,g=e*f+n*m+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=m*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bh.makeScale(t,e)),this}rotate(t){return this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new $t;function Au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){let i=Uo("canvas");return i.style.display="block",i}var Jf={};function Er(i){i in Jf||(Jf[i]=!0,console.warn(i))}function wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:$f,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var le=P0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Uo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sh(s[o].image)):r.push(Sh(s[o]))}else r=Sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D0=0,Th=new D,Be=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=nn,o=rs,a=Sn,l=ii,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Qn(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=mu;Be.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],m=l[1],u=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-m)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(u+1)/2,T=(d+1)/2,b=(h+m)/4,E=(f+x)/4,A=(g+p)/4;return S>_&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(m-h)/v,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),Oa.subVectors(this.max,go),rr.subVectors(t.a,go),or.subVectors(t.b,go),ar.subVectors(t.c,go),Wi.subVectors(or,rr),Xi.subVectors(ar,or),_s.subVectors(rr,ar);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-_s.z,_s.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,_s.z,0,-_s.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-_s.y,_s.x,0];return!wh(e,rr,or,ar,Oa)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,rr,or,ar,Oa))?!1:(Ba.crossVectors(Wi,Xi),e=[Ba.x,Ba.y,Ba.z],wh(e,rr,or,ar,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],Zn=new D,Fa=new ei,rr=new D,or=new D,ar=new D,Wi=new D,Xi=new D,_s=new D,go=new D,Oa=new D,Ba=new D,ys=new D;function wh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var U0=new ei,xo=new D,Eh=new D,cn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):U0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Eh)),this.expandByPoint(xo.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wi=new D,Ah=new D,za=new D,qi=new D,Ch=new D,ka=new D,Rh=new D,ji=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(za),a=qi.dot(this.direction),l=-qi.dot(za),c=qi.lengthSq(),h=Math.abs(1-o*o),f,m,u,g;if(h>0)if(f=o*l-a,m=o*a-l,g=r*h,f>=0)if(m>=-g)if(m<=g){let x=1/h;f*=x,m*=x,u=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),u=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ah).addScaledVector(za,m),u}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){Ch.subVectors(e,t),ka.subVectors(n,t),Rh.crossVectors(Ch,ka);let o=this.direction.dot(Rh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,t);let l=a*this.direction.dot(ka.crossVectors(qi,ka));if(l<0)return null;let c=a*this.direction.dot(Ch.cross(qi));if(c<0||l+c>o)return null;let h=-a*qi.dot(Rh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,m,u,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,m,u,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,m,u,g,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=m,d[3]=u,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,u=l*f,g=c*h,x=c*f;e[0]=m+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,u=l*f,g=c*h,x=c*f;e[0]=m-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=m*c+x,e[1]=l*f,e[5]=x*c+m,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-m*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=m-x*f}else if(t.order==="XZY"){let m=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=m*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Yi.crossVectors(n,xn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Yi.crossVectors(n,xn)),Yi.normalize(),Va.crossVectors(xn,Yi),s[0]=Yi.x,s[4]=Va.x,s[8]=xn.x,s[1]=Yi.y,s[5]=Va.y,s[9]=xn.y,s[2]=Yi.z,s[6]=Va.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],m=n[9],u=n[13],g=n[2],x=n[6],p=n[10],d=n[14],v=n[3],S=n[7],_=n[11],T=n[15],b=s[0],E=s[4],A=s[8],y=s[12],M=s[1],w=s[5],U=s[9],O=s[13],B=s[2],k=s[6],N=s[10],V=s[14],I=s[3],G=s[7],q=s[11],X=s[15];return r[0]=o*b+a*M+l*B+c*I,r[4]=o*E+a*w+l*k+c*G,r[8]=o*A+a*U+l*N+c*q,r[12]=o*y+a*O+l*V+c*X,r[1]=h*b+f*M+m*B+u*I,r[5]=h*E+f*w+m*k+u*G,r[9]=h*A+f*U+m*N+u*q,r[13]=h*y+f*O+m*V+u*X,r[2]=g*b+x*M+p*B+d*I,r[6]=g*E+x*w+p*k+d*G,r[10]=g*A+x*U+p*N+d*q,r[14]=g*y+x*O+p*V+d*X,r[3]=v*b+S*M+_*B+T*I,r[7]=v*E+S*w+_*k+T*G,r[11]=v*A+S*U+_*N+T*q,r[15]=v*y+S*O+_*V+T*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],m=t[10],u=t[14],g=t[3],x=t[7],p=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*a*m+n*c*m+s*a*u-n*l*u)+x*(+e*l*u-e*c*m+r*o*m-s*o*u+s*c*h-r*l*h)+p*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+d*(-s*a*h-e*l*f+e*a*m+s*o*f-n*o*m+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],m=t[10],u=t[11],g=t[12],x=t[13],p=t[14],d=t[15],v=f*p*c-x*m*c+x*l*u-a*p*u-f*l*d+a*m*d,S=g*m*c-h*p*c-g*l*u+o*p*u+h*l*d-o*m*d,_=h*x*c-g*f*c+g*a*u-o*x*u-h*a*d+o*f*d,T=g*f*l-h*x*l-g*a*m+o*x*m+h*a*p-o*f*p,b=e*v+n*S+s*_+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=v*E,t[1]=(x*m*r-f*p*r-x*s*u+n*p*u+f*s*d-n*m*d)*E,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*d+n*l*d)*E,t[3]=(f*l*r-a*m*r-f*s*c+n*m*c+a*s*u-n*l*u)*E,t[4]=S*E,t[5]=(h*p*r-g*m*r+g*s*u-e*p*u-h*s*d+e*m*d)*E,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*E,t[7]=(o*m*r-h*l*r+h*s*c-e*m*c-o*s*u+e*l*u)*E,t[8]=_*E,t[9]=(g*f*r-h*x*r-g*n*u+e*x*u+h*n*d-e*f*d)*E,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*E,t[12]=T*E,t[13]=(h*x*s-g*f*s+g*n*m-e*x*m-h*n*p+e*f*p)*E,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*E,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*m+e*a*m)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,m=r*c,u=r*h,g=r*f,x=o*h,p=o*f,d=a*f,v=l*c,S=l*h,_=l*f,T=n.x,b=n.y,E=n.z;return s[0]=(1-(x+d))*T,s[1]=(u+_)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(m+d))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+S)*E,s[9]=(p-v)*E,s[10]=(1-(m+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Do)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),m=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Do)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new D,Jn=new ee,N0=new D(0,0,0),F0=new D(1,1,1),Yi=new D,Va=new D,xn=new D,jf=new ee,Qf=new ti,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],m=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,td=new D,cr=new ti,Ei=new ee,Ga=new D,_o=new D,B0=new D,z0=new ti,ed=new D(1,0,0),nd=new D(0,1,0),id=new D(0,0,1),sd={type:"added"},k0={type:"removed"},hr={type:"childadded",child:null},Ih={type:"childremoved",child:null},ue=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Vn,n=new ti,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(_o,Ga,this.up):Ei.lookAt(Ga,_o,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ei),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k0),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),m=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ue.DEFAULT_UP=new D(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new D,Ai=new D,Ph=new D,Ci=new D,ur=new D,fr=new D,rd=new D,Lh=new D,Dh=new D,Uh=new D,Nh=new he,Fh=new he,Oh=new he,ci=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ai.subVectors(n,e),Ph.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ai),l=$n.dot(Ph),c=Ai.dot(Ai),h=Ai.dot(Ph),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,u=(c*l-a*h)*m,g=(o*h-a*l)*m;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ai.subVectors(t,e),$n.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),$n.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),Lh.subVectors(t,n);let l=ur.dot(Lh),c=fr.dot(Lh);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,s);let h=ur.dot(Dh),f=fr.dot(Dh);if(h>=0&&f<=h)return e.copy(s);let m=l*f-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);Uh.subVectors(t,r);let u=ur.dot(Uh),g=fr.dot(Uh);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(fr,a);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return rd.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(rd,a);let d=1/(p+x+m);return o=x*d,a=m*d,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Eu(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bh(o,r,t+1/3),this.g=Bh(o,r,t),this.b=Bh(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return le.workingToColorSpace($e.copy(this),t),Math.round(te($e.r*255,0,255))*65536+Math.round(te($e.g*255,0,255))*256+Math.round(te($e.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Oe){le.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Ha);let n=Co(Zi.h,Ha.h,e),s=Co(Zi.s,Ha.s,e),r=Co(Zi.l,Ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Mt;Mt.NAMES=Ep;var V0=0,Gn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Ts,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ni=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new D,Wa=new ft,G0=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var As=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=0,zn=new ee,zh=new ue,dr=new D,_n=new ei,yo=new ei,Fe=new D,fe=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Au(t)?Fo:As)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(_n.min,yo.min),_n.expandByPoint(Fe),Fe.addVectors(_n.max,yo.max),_n.expandByPoint(Fe)):(_n.expandByPoint(yo.min),_n.expandByPoint(yo.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),Fe.add(dr)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,h=new D,f=new D,m=new ft,u=new ft,g=new ft,x=new D,p=new D;function d(A,y,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,M),m.fromBufferAttribute(r,A),u.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(m),g.sub(m);let w=1/(u.x*g.y-g.x*u.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(w),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(w),a[A].add(x),a[y].add(x),a[M].add(x),l[A].add(p),l[y].add(p),l[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,y=v.length;A<y;++A){let M=v[A],w=M.start,U=M.count;for(let O=w,B=w+U;O<B;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new D,_=new D,T=new D,b=new D;function E(A){T.fromBufferAttribute(s,A),b.copy(T);let y=a[A];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(b,y);let w=_.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,w)}for(let A=0,y=v.length;A<y;++A){let M=v[A],w=M.start,U=M.count;for(let O=w,B=w+U;O<B;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let m=0,u=t.count;m<u;m+=3){let g=t.getX(m+0),x=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,m=new c.constructor(l.length*h),u=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let d=0;d<h;d++)m[g++]=c[u++]}return new Ae(m,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,m=c.length;f<m;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let m=0,u=f.length;m<u;m++)h.push(f[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new ee,vs=new ji,Xa=new cn,ad=new D,qa=new D,Ya=new D,Za=new D,kh=new D,Ja=new D,ld=new D,$a=new D,Pe=class extends ue{constructor(t=new fe,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(kh.fromBufferAttribute(f,t),o?Ja.addScaledVector(kh,h):Ja.addScaledVector(kh.sub(e),h))}e.add(Ja)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Xa.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Xa,ad)===null||vs.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),vs.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,m=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let p=m[g],d=o[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=v,T=S;_<T;_+=3){let b=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);s=Ka(this,d,t,n,c,h,f,b,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=g,d=x;p<d;p+=3){let v=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);s=Ka(this,o,t,n,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let p=m[g],d=o[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let _=v,T=S;_<T;_+=3){let b=_,E=_+1,A=_+2;s=Ka(this,d,t,n,c,h,f,b,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=g,d=x;p<d;p+=3){let v=p,S=p+1,_=p+2;s=Ka(this,o,t,n,c,h,f,v,S,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function W0(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:i}}function Ka(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qa),i.getVertexPosition(l,Ya),i.getVertexPosition(c,Za);let h=W0(i,t,e,n,qa,Ya,Za,ld);if(h){let f=new D;ci.getBarycoord(ld,qa,Ya,Za,f),s&&(h.uv=ci.getInterpolatedAttribute(s,a,l,c,f,new ft)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,l,c,f,new ft)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new D,materialIndex:0};ci.getNormal(qa,Ya,Za,m.normal),h.face=m,h.barycoord=f}return h}var yn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],m=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function g(x,p,d,v,S,_,T,b,E,A,y){let M=_/E,w=T/A,U=_/2,O=T/2,B=b/2,k=E+1,N=A+1,V=0,I=0,G=new D;for(let q=0;q<N;q++){let X=q*w-O;for(let J=0;J<k;J++){let rt=J*M-U;G[x]=rt*v,G[p]=X*S,G[d]=B,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[d]=b>0?1:-1,h.push(G.x,G.y,G.z),f.push(J/E),f.push(1-q/A),V+=1}}for(let q=0;q<A;q++)for(let X=0;X<E;X++){let J=m+X+k*q,rt=m+X+k*(q+1),ot=m+(X+1)+k*(q+1),St=m+(X+1)+k*q;l.push(J,rt,St),l.push(rt,ot,St),I+=6}a.addGroup(u,I,y),u+=I,m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ap={clone:Os,merge:je},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oo=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new D,cd=new ft,hd=new ft,He=class extends Oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,Tl=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new He(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new He(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new He(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new He(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new He(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,m,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends Be{constructor(t=[],e=Ns,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Di});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=nn),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kn=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&m>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var zo=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new D,Ir=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pr=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,vo=new D,xr=new D,_r=new D,yr=new ft,Mo=new ft,Cp=new ee,ja=new D,bo=new D,Qa=new D,ud=new ft,Vh=new ft,fd=new ft,Vo=class extends ue{constructor(t=new Pr){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ko(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Ir(n,3,0,!1)),gr.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new ft(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Cp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tl(ja.set(-.5,-.5,0),_r,o,xr,s,r),tl(bo.set(.5,-.5,0),_r,o,xr,s,r),tl(Qa.set(.5,.5,0),_r,o,xr,s,r),ud.set(0,0),Vh.set(1,0),fd.set(1,1);let a=t.ray.intersectTriangle(ja,bo,Qa,!1,vo);if(a===null&&(tl(bo.set(-.5,.5,0),_r,o,xr,s,r),Vh.set(0,1),a=t.ray.intersectTriangle(ja,Qa,bo,!1,vo),a===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:ci.getInterpolation(vo,ja,bo,Qa,ud,Vh,fd,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function tl(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mo.x=r*yr.x-s*yr.y,Mo.y=s*yr.x+r*yr.y):Mo.copy(yr),i.copy(t),i.x+=Mo.x,i.y+=Mo.y,i.applyMatrix4(Cp)}var dd=new D,pd=new he,md=new he,J0=new D,gd=new ee,el=new D,Gh=new cn,xd=new ee,Hh=new ji,Go=class extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),t.ray.intersectsSphere(Gh)!==!1&&(xd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,t),md.fromBufferAttribute(s.attributes.skinWeight,t),dd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=md.getComponent(r);if(o!==0){let a=pd.getComponent(r);gd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(J0.copy(dd).applyMatrix4(gd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Cs=class extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ho=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ke,h=Ke,f,m){super(null,o,a,l,c,h,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new ee,$0=new ee,Wo=class i{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:$0;_d.multiplyMatrices(a,e[r]),_d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ho(e,t,t,Sn,Hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cs),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Lr=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new ee,yd=new ee,nl=[],vd=new ei,K0=new ee,So=new Pe,To=new cn,vn=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),vd.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),To.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),yd.multiplyMatrices(n,vr),So.matrixWorld=yd,So.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,rc,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wh=new D,j0=new D,Q0=new $t,li=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new cn,tg=new ft(.5,.5),il=new D,Dr=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],m=r[6],u=r[7],g=r[8],x=r[9],p=r[10],d=r[11],v=r[12],S=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,d-g,T-v).normalize(),s[1].setComponents(c+o,u+h,d+g,T+v).normalize(),s[2].setComponents(c+a,u+f,d+x,T+S).normalize(),s[3].setComponents(c-a,u-f,d-x,T-S).normalize(),n)s[4].setComponents(l,m,p,_).normalize(),s[5].setComponents(c-l,u-m,d-p,T-_).normalize();else if(s[4].setComponents(c-l,u-m,d-p,T-_).normalize(),e===jn)s[5].setComponents(c+l,u+m,d+p,T+_).normalize();else if(e===Do)s[5].setComponents(l,m,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=tg.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qi=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},El=new D,Al=new D,Md=new ee,wo=new ji,sl=new cn,Xh=new D,bd=new D,Cl=class extends ue{constructor(t=new fe,e=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)El.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=El.distanceTo(Al);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Md.copy(s).invert(),wo.copy(t.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=c){let d=h.getX(x),v=h.getX(x+1),S=rl(this,t,wo,l,d,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(u),d=rl(this,t,wo,l,x,p,g-1);d&&e.push(d)}}else{let u=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=u,p=g-1;x<p;x+=c){let d=rl(this,t,wo,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=rl(this,t,wo,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,s),Al.fromBufferAttribute(a,r),e.distanceSqToSegment(El,Al,Xh,bd)>n)return;Xh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xh);if(!(c<t.near||c>t.far))return{distance:c,point:bd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sd=new D,Td=new D,Ur=class extends Cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sd.distanceTo(Td);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rs=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new ee,iu=new ji,ol=new cn,al=new D,Nr=class extends ue{constructor(t=new fe,e=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;wd.copy(s).invert(),iu.copy(t.ray).applyMatrix4(wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=m,x=u;g<x;g++){let p=c.getX(g);al.fromBufferAttribute(f,p),Ed(al,p,l,s,t,e,this)}}else{let m=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=m,x=u;g<x;g++)al.fromBufferAttribute(f,g),Ed(al,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ed(i,t,e,n,s,r,o){let a=iu.distanceSqToPoint(i);if(a<e){let l=new D;iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends Be{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ke,this.minFilter=Ke,this.generateMipmaps=!1,this.needsUpdate=!0}};var Li=class extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qo=class extends Be{constructor(t,e,n=os,s,r,o,a=Ke,l=Ke,c,h=Tr,f=1){if(h!==Tr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yo=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Fr=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,m=3;f<=e;f++,m+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],m=[],u=[],g=0,x=[],p=n/2,d=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(u,2));function v(){let _=new D,T=new D,b=0,E=(e-t)/n;for(let A=0;A<=r;A++){let y=[],M=A/r,w=M*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,B=O*l+a,k=Math.sin(B),N=Math.cos(B);T.x=w*k,T.y=-M*n+p,T.z=w*N,f.push(T.x,T.y,T.z),_.set(k,E,N).normalize(),m.push(_.x,_.y,_.z),u.push(O,1-M),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let M=x[y][A],w=x[y+1][A],U=x[y+1][A+1],O=x[y][A+1];(t>0||y!==0)&&(h.push(M,w,O),b+=3),(e>0||y!==r-1)&&(h.push(w,U,O),b+=3)}c.addGroup(d,b,0),d+=b}function S(_){let T=g,b=new ft,E=new D,A=0,y=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*M,0),m.push(0,M,0),u.push(.5,.5),g++;let w=g;for(let U=0;U<=s;U++){let B=U/s*l+a,k=Math.cos(B),N=Math.sin(B);E.x=y*N,E.y=p*M,E.z=y*k,f.push(E.x,E.y,E.z),m.push(0,M,0),b.x=k*.5+.5,b.y=N*.5*M+.5,u.push(b.x,b.y),g++}for(let U=0;U<s;U++){let O=T+U,B=w+U;_===!0?h.push(B,B+1,O):h.push(B+1,B,O),A+=3}c.addGroup(d,A,_===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Or=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new D,_=new D,T=new D;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],_),u(e[b+2],T),l(S,_,T,v)}function l(v,S,_,T){let b=T+1,E=[];for(let A=0;A<=b;A++){E[A]=[];let y=v.clone().lerp(_,A/b),M=S.clone().lerp(_,A/b),w=b-A;for(let U=0;U<=w;U++)U===0&&A===b?E[A][U]=y:E[A][U]=y.clone().lerp(M,U/w)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){let M=Math.floor(y/2);y%2===0?(m(E[A][M+1]),m(E[A+1][M]),m(E[A][M])):(m(E[A][M+1]),m(E[A+1][M+1]),m(E[A+1][M]))}}function c(v){let S=new D;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let v=new D;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=p(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;o.push(_,1-T)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],_=o[v+2],T=o[v+4],b=Math.max(S,_,T),E=Math.min(S,_,T);b>.9&&E<.1&&(S<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function u(v,S){let _=v*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){let v=new D,S=new D,_=new D,T=new D,b=new ft,E=new ft,A=new ft;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(v).add(S).add(_).divideScalar(3);let w=p(T);x(b,M+0,v,w),x(E,M+2,S,w),x(A,M+4,_,w)}}function x(v,S,_,T){T<0&&v.x===1&&(o[S]=v.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ll=new D,cl=new D,qh=new D,hl=new ci,Zo=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Mr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),m={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:p,c:d}=hl;if(x.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),hl.getNormal(qh),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let S=(v+1)%3,_=f[v],T=f[S],b=hl[h[v]],E=hl[h[S]],A=`${_}_${T}`,y=`${T}_${_}`;y in m&&m[y]?(qh.dot(m[y].normal)<=r&&(u.push(b.x,b.y,b.z),u.push(E.x,E.y,E.z)),m[y]=null):A in m||(m[A]={index0:c[v],index1:c[S],normal:qh.clone()})}}for(let g in m)if(m[g]){let{index0:x,index1:p}=m[g];ll.fromBufferAttribute(a,x),cl.fromBufferAttribute(a,p),u.push(ll.x,ll.y,ll.z),u.push(cl.x,cl.y,cl.z)}this.setAttribute("position",new Ht(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,u=(o-h)/m;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ee;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(te(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*f+this.aX,c=m*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;m*=h,u*=h,s(o,a,m,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ul=new D,Yh=new Ru,Zh=new Ru,Jh=new Ru,ui=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ul.subVectors(s[0],s[1]).add(s[0]),c=ul);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(m),u),p=Math.pow(m.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Yh.initNonuniformCatmullRom(c.x,f.x,m.x,h.x,g,x,p),Zh.initNonuniformCatmullRom(c.y,f.y,m.y,h.y,g,x,p),Jh.initNonuniformCatmullRom(c.z,f.z,m.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,f.x,m.x,h.x,this.tension),Zh.initCatmullRom(c.y,f.y,m.y,h.y,this.tension),Jh.initCatmullRom(c.z,f.z,m.z,h.z,this.tension));return n.set(Yh.calc(l),Zh.calc(l),Jh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ad(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function eg(i,t){let e=1-i;return e*e*t}function ng(i,t){return 2*(1-i)*i*t}function ig(i,t){return i*i*t}function Ro(i,t,e,n){return eg(i,t)+ng(i,e)+ig(i,n)}function sg(i,t){let e=1-i;return e*e*e*t}function rg(i,t){let e=1-i;return 3*e*e*i*t}function og(i,t){return 3*(1-i)*i*i*t}function ag(i,t){return i*i*i*t}function Io(i,t,e,n,s){return sg(i,t)+rg(i,e)+og(i,n)+ag(i,s)}var Jo=class extends Mn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ts=class extends Mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y),Io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},es=class extends Mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ad(a,l.x,c.x,h.x,f.x),Ad(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:ui,CubicBezierCurve:Jo,CubicBezierCurve3:ts,EllipseCurve:Br,LineCurve:$o,LineCurve3:zr,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:es,SplineCurve:jo}),kr=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}},Qo=class extends kr{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $o(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ko(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jo(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},We=class extends Qo{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qo().fromJSON(s))}return this}};function lg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dg(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let m=e;m<s;m+=e){let u=i[m],g=i[m+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function Rp(i,t,e,n,s){let r;if(s===Tg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cd(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(na(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hg(i,n,s,r):cg(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ug(Is(i),t),ta(i,t,e,n,s,r,2)):o===2&&fg(i,t,e,n,s,r):ta(Is(i),t,e,n,s,r,1);break}}}function cg(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),m=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=m&&g.y>=f&&g.y<=u&&Ao(s,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,m=o.y,u=Math.min(a,l,c),g=Math.min(h,f,m),x=Math.max(a,l,c),p=Math.max(h,f,m),d=su(u,g,t,e,n),v=su(x,p,t,e,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=d&&_&&_.z<=v;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&Ao(a,h,l,f,c,m,S.x,S.y)&&Ee(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ao(a,h,l,f,c,m,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=d;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&Ao(a,h,l,f,c,m,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ao(a,h,l,f,c,m,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ug(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&Pp(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mg(o,a)){let l=Lp(o,a);o=Is(o,o.next),l=Is(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Rp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vg(c))}s.sort(pg);for(let r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mg(i,t){let e=gg(i,t);if(!e)return t;let n=Lp(e,i);return Is(n,n.next),Is(e,e.next)}function gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&xg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function xg(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function _g(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ao(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ip(i,t,e,n,s,r,o,a)}function Mg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bg(i,t)&&(ea(i,t)&&ea(t,i)&&Sg(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Vr(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function Pp(i,t,e,n){let s=dl(Ee(i,t,e)),r=dl(Ee(i,t,n)),o=dl(Ee(e,n,i)),a=dl(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&fl(i,e,t)||r===0&&fl(i,n,t)||o===0&&fl(e,i,n)||a===0&&fl(e,t,n))}function fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function bg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lp(i,t){let e=ru(i.i,i.x,i.y),n=ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cd(i,t,e,n){let s=ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ou=class{static triangulate(t,e,n=2){return lg(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Rd(t),Id(n,t);let o=t.length;e.forEach(Rd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Id(n,e[l]);let a=ou.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sn=class i extends fe{constructor(t=new We([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:wg,S,_=!1,T,b,E,A;d&&(S=d.getSpacedPoints(h),_=!0,m=!1,T=d.computeFrenetFrames(h,!1),b=new D,E=new D,A=new D),m||(p=0,u=0,g=0,x=0);let y=a.extractPoints(c),M=y.shape,w=y.holes;if(!Ss.isClockWise(M)){M=M.reverse();for(let st=0,F=w.length;st<F;st++){let j=w[st];Ss.isClockWise(j)&&(w[st]=j.reverse())}}function O(st){let j=10000000000000001e-36,K=st[0];for(let dt=1;dt<=st.length;dt++){let ct=dt%st.length,mt=st[ct],Yt=mt.x-K.x,Vt=mt.y-K.y,P=Yt*Yt+Vt*Vt,C=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(K.x),Math.abs(K.y)),Y=j*C*C;if(P<=Y){st.splice(ct,1),dt--;continue}K=mt}}O(M),w.forEach(O);let B=w.length,k=M;for(let st=0;st<B;st++){let F=w[st];M=M.concat(F)}function N(st,F,j){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(F,j)}let V=M.length;function I(st,F,j){let K,dt,ct,mt=st.x-F.x,Yt=st.y-F.y,Vt=j.x-st.x,P=j.y-st.y,C=mt*mt+Yt*Yt,Y=mt*P-Yt*Vt;if(Math.abs(Y)>Number.EPSILON){let nt=Math.sqrt(C),ht=Math.sqrt(Vt*Vt+P*P),it=F.x-Yt/nt,Nt=F.y+mt/nt,vt=j.x-P/ht,Lt=j.y+Vt/ht,Dt=((vt-it)*P-(Lt-Nt)*Vt)/(mt*P-Yt*Vt);K=it+mt*Dt-st.x,dt=Nt+Yt*Dt-st.y;let gt=K*K+dt*dt;if(gt<=2)return new ft(K,dt);ct=Math.sqrt(gt/2)}else{let nt=!1;mt>Number.EPSILON?Vt>Number.EPSILON&&(nt=!0):mt<-Number.EPSILON?Vt<-Number.EPSILON&&(nt=!0):Math.sign(Yt)===Math.sign(P)&&(nt=!0),nt?(K=-Yt,dt=mt,ct=Math.sqrt(C)):(K=mt,dt=Yt,ct=Math.sqrt(C/2))}return new ft(K/ct,dt/ct)}let G=[];for(let st=0,F=k.length,j=F-1,K=st+1;st<F;st++,j++,K++)j===F&&(j=0),K===F&&(K=0),G[st]=I(k[st],k[j],k[K]);let q=[],X,J=G.concat();for(let st=0,F=B;st<F;st++){let j=w[st];X=[];for(let K=0,dt=j.length,ct=dt-1,mt=K+1;K<dt;K++,ct++,mt++)ct===dt&&(ct=0),mt===dt&&(mt=0),X[K]=I(j[K],j[ct],j[mt]);q.push(X),J=J.concat(X)}let rt;if(p===0)rt=Ss.triangulateShape(k,w);else{let st=[],F=[];for(let j=0;j<p;j++){let K=j/p,dt=u*Math.cos(K*Math.PI/2),ct=g*Math.sin(K*Math.PI/2)+x;for(let mt=0,Yt=k.length;mt<Yt;mt++){let Vt=N(k[mt],G[mt],ct);ut(Vt.x,Vt.y,-dt),K===0&&st.push(Vt)}for(let mt=0,Yt=B;mt<Yt;mt++){let Vt=w[mt];X=q[mt];let P=[];for(let C=0,Y=Vt.length;C<Y;C++){let nt=N(Vt[C],X[C],ct);ut(nt.x,nt.y,-dt),K===0&&P.push(nt)}K===0&&F.push(P)}}rt=Ss.triangulateShape(st,F)}let ot=rt.length,St=g+x;for(let st=0;st<V;st++){let F=m?N(M[st],J[st],St):M[st];_?(E.copy(T.normals[0]).multiplyScalar(F.x),b.copy(T.binormals[0]).multiplyScalar(F.y),A.copy(S[0]).add(E).add(b),ut(A.x,A.y,A.z)):ut(F.x,F.y,0)}for(let st=1;st<=h;st++)for(let F=0;F<V;F++){let j=m?N(M[F],J[F],St):M[F];_?(E.copy(T.normals[st]).multiplyScalar(j.x),b.copy(T.binormals[st]).multiplyScalar(j.y),A.copy(S[st]).add(E).add(b),ut(A.x,A.y,A.z)):ut(j.x,j.y,f/h*st)}for(let st=p-1;st>=0;st--){let F=st/p,j=u*Math.cos(F*Math.PI/2),K=g*Math.sin(F*Math.PI/2)+x;for(let dt=0,ct=k.length;dt<ct;dt++){let mt=N(k[dt],G[dt],K);ut(mt.x,mt.y,f+j)}for(let dt=0,ct=w.length;dt<ct;dt++){let mt=w[dt];X=q[dt];for(let Yt=0,Vt=mt.length;Yt<Vt;Yt++){let P=N(mt[Yt],X[Yt],K);_?ut(P.x,P.y+S[h-1].y,S[h-1].x+j):ut(P.x,P.y,f+j)}}}Z(),$();function Z(){let st=s.length/3;if(m){let F=0,j=V*F;for(let K=0;K<ot;K++){let dt=rt[K];pt(dt[2]+j,dt[1]+j,dt[0]+j)}F=h+p*2,j=V*F;for(let K=0;K<ot;K++){let dt=rt[K];pt(dt[0]+j,dt[1]+j,dt[2]+j)}}else{for(let F=0;F<ot;F++){let j=rt[F];pt(j[2],j[1],j[0])}for(let F=0;F<ot;F++){let j=rt[F];pt(j[0]+V*h,j[1]+V*h,j[2]+V*h)}}n.addGroup(st,s.length/3-st,0)}function $(){let st=s.length/3,F=0;at(k,F),F+=k.length;for(let j=0,K=w.length;j<K;j++){let dt=w[j];at(dt,F),F+=dt.length}n.addGroup(st,s.length/3-st,1)}function at(st,F){let j=st.length;for(;--j>=0;){let K=j,dt=j-1;dt<0&&(dt=st.length-1);for(let ct=0,mt=h+p*2;ct<mt;ct++){let Yt=V*ct,Vt=V*(ct+1),P=F+K+Yt,C=F+dt+Yt,Y=F+dt+Vt,nt=F+K+Vt;Bt(P,C,Y,nt)}}}function ut(st,F,j){l.push(st),l.push(F),l.push(j)}function pt(st,F,j){et(st),et(F),et(j);let K=s.length/3,dt=v.generateTopUV(n,s,K-3,K-2,K-1);L(dt[0]),L(dt[1]),L(dt[2])}function Bt(st,F,j,K){et(st),et(F),et(K),et(F),et(j),et(K);let dt=s.length/3,ct=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function et(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Eg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,t.options)}},wg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],m=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ft(o,1-l),new ft(c,1-f),new ft(m,1-g),new ft(x,1-d)]:[new ft(a,1-l),new ft(h,1-f),new ft(u,1-g),new ft(p,1-d)]}};function Eg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends fe{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new D,m=new ft,u=new D,g=new D,x=new D,p=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,u.x=d*1,u.y=-p,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,u.x=d*1,u.y=-p,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let v=0;v<=e;v++){let S=n+v*h*s,_=Math.sin(S),T=Math.cos(S);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*_,f.y=t[b].y,f.z=t[b].x*T,o.push(f.x,f.y,f.z),m.x=v/e,m.y=b/(t.length-1),a.push(m.x,m.y);let E=l[3*b+0]*_,A=l[3*b+1],y=l[3*b+0]*T;c.push(E,A,y)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let _=S+v*t.length,T=_,b=_+t.length,E=_+t.length+1,A=_+1;r.push(T,b,A),r.push(E,A,b)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ns=class i extends Rl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ps=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,m=e/l,u=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let v=d*m-o;for(let S=0;S<c;S++){let _=S*f-r;g.push(_,-v,0),x.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let S=v+c*d,_=v+c*(d+1),T=v+1+c*(d+1),b=v+1+c*d;u.push(S,_,b),u.push(_,T,b)}this.setIndex(u),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var De=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,m=new D,u=[],g=[],x=[],p=[];for(let d=0;d<=n;d++){let v=[],S=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let b=T/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),m.copy(f).normalize(),x.push(m.x,m.y,m.z),p.push(b+_,1-S),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let S=h[d][v+1],_=h[d][v],T=h[d+1][v],b=h[d+1][v+1];(d!==0||o>0)&&u.push(S,_,b),(d!==n-1||l<Math.PI)&&u.push(_,T,b)}this.setIndex(u),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,f=new D,m=new D;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let x=g/s*r,p=u/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),m.subVectors(f,h).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,v=(s+1)*u+g;o.push(x,p,v),o.push(p,d,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hn=class i extends fe{constructor(t=new es(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ft,h=new D,f=[],m=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(u,2));function x(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),v(),d()}function p(S){h=t.getPointAt(S/e,h);let _=o.normals[S],T=o.binormals[S];for(let b=0;b<=s;b++){let E=b/s*Math.PI*2,A=Math.sin(E),y=-Math.cos(E);l.x=y*_.x+A*T.x,l.y=y*_.y+A*T.y,l.z=y*_.z+A*T.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let T=(s+1)*(S-1)+(_-1),b=(s+1)*S+(_-1),E=(s+1)*S+_,A=(s+1)*(S-1)+_;g.push(T,b,A),g.push(b,E,A)}}function v(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)c.x=S/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sa=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ls=class extends Gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ll=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-n;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,l=2*n-e;break;case eu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,d=-m*p+2*m*x-m*g,v=(1+m)*p+(-1.5-2*m)*x+(-.5+m)*g+1,S=(-1-u)*p+(1.5+u)*x+.5*g,_=u*p-u*x;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+v*o[c+T]+S*o[l+T]+_*o[f+T];return r}},Nl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*h;return r}},Fl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pl(e,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pl(t.times,Array),values:pl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ag(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,m=f-n,u=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[m+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,m=o*n;for(let u=0;u!==n;++u)e[m+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=yl;var is=class extends bn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Po;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends bn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Po;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,m=c.length;f<m;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dp=new Vl,Gl=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$h=new ee,Pd=new D,Ld=new D,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dd=new ee,Eo=new D,Kh=new D,au=class extends Hl{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Eo),Kh.copy(n.position),Kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kh),n.updateMatrixWorld(),s.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd,n.coordinateSystem,n.reversedDepth)}},aa=class extends Gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},la=class extends Oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends Hl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wl=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Iu="\\[\\]\\.:\\/",Cg=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",Rg="[^"+Iu.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Ug=new RegExp("^"+Ig+Pg+Lg+Dg+"$"),Ng=["material","materials","bones","map"],cu=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=cu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var Ud=new ee,Us=class{constructor(t,e,n=0,s=1/0){this.ray=new ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(t,e=!0,n=[]){return hu(t,this,n,e),n.sort(Nd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hu(t[s],this,n,e);return n.sort(Nd),n}};function Nd(i,t){return i.distance-t.distance}function hu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hu(r[o],t,e,!0)}}function Lu(i,t,e,n){let s=Fg(n);switch(e){case vu:return i*t;case rc:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case bu:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(i){switch(i){case ii:case gu:return{byteLength:1,components:1};case Wr:case xu:case Xr:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case os:case nc:case Hn:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function im(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let m=0;for(let u=1;u<f.length;u++){let g=f[m],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,f[m]=x)}f.length=m+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,kx=`struct PhysicalMaterial {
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
}`,Vx=`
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,y1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Gg,alphahash_pars_fragment:Hg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:$g,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,cube_uv_reflection_fragment:fx,defaultnormal_vertex:dx,displacementmap_pars_vertex:px,displacementmap_vertex:mx,emissivemap_fragment:gx,emissivemap_pars_fragment:xx,colorspace_fragment:_x,colorspace_pars_fragment:yx,envmap_fragment:vx,envmap_common_pars_fragment:Mx,envmap_pars_fragment:bx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Ux,envmap_vertex:Tx,fog_vertex:wx,fog_pars_vertex:Ex,fog_fragment:Ax,fog_pars_fragment:Cx,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Ix,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Lx,lights_pars_begin:Dx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Fx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Bx,lights_physical_fragment:zx,lights_physical_pars_fragment:kx,lights_fragment_begin:Vx,lights_fragment_maps:Gx,lights_fragment_end:Hx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:$x,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:o_,normal_pars_fragment:a_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:x_,project_vertex:__,dithering_fragment:y_,dithering_pars_fragment:v_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:T_,shadowmap_vertex:w_,shadowmask_pars_fragment:E_,skinbase_vertex:A_,skinning_pars_vertex:C_,skinning_vertex:R_,skinnormal_vertex:I_,specularmap_fragment:P_,specularmap_pars_fragment:L_,tonemapping_fragment:D_,tonemapping_pars_fragment:U_,transmission_fragment:N_,transmission_pars_fragment:F_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:k_,background_vert:V_,background_frag:G_,backgroundCube_vert:H_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:q_,depth_vert:Y_,depth_frag:Z_,distanceRGBA_vert:J_,distanceRGBA_frag:$_,equirect_vert:K_,equirect_frag:j_,linedashed_vert:Q_,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:o1,meshnormal_vert:a1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:_1,sprite_vert:y1,sprite_frag:v1},Tt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},pi={basic:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([Tt.lights,Tt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};pi.physical={uniforms:je([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Bc={r:0,b:0,g:0},Bs=new Vn,M1=new ee;function b1(i,t,e,n,s,r,o){let a=new Mt(0),l=r===!0?0:1,c,h,f=null,m=0,u=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,T=g(S);T===null?d(a,l):T&&T.isColor&&(d(T,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===ha)?(h===void 0&&(h=new Pe(new yn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Os(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(Bs)),h.material.toneMapped=le.getTransfer(T.colorSpace)!==me,(f!==T||m!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,m=T.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Pe(new Ps(2,2),new ze({name:"BackgroundMaterial",uniforms:Os(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==me,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||m!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,m=T.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,_){S.getRGB(Bc,Cu(i)),n.buffers.color.setClear(Bc.r,Bc.g,Bc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:p,dispose:v}}function S1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(M,w,U,O,B){let k=!1,N=f(O,U,w);r!==N&&(r=N,c(r.object)),k=u(M,O,U,B),k&&g(M,O,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(M,w,U,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,w,U){let O=U.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let k=B[w.id];k===void 0&&(k={},B[w.id]=k);let N=k[O];return N===void 0&&(N=m(l()),k[O]=N),N}function m(M){let w=[],U=[],O=[];for(let B=0;B<e;B++)w[B]=0,U[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:O,object:M,attributes:{},index:null}}function u(M,w,U,O){let B=r.attributes,k=w.attributes,N=0,V=U.getAttributes();for(let I in V)if(V[I].location>=0){let q=B[I],X=k[I];if(X===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(M,w,U,O){let B={},k=w.attributes,N=0,V=U.getAttributes();for(let I in V)if(V[I].location>=0){let q=k[I];q===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let X={};X.attribute=q,q&&q.data&&(X.data=q.data),B[I]=X,N++}r.attributes=B,r.attributesNum=N,r.index=O}function x(){let M=r.newAttributes;for(let w=0,U=M.length;w<U;w++)M[w]=0}function p(M){d(M,0)}function d(M,w){let U=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),B[M]!==w&&(i.vertexAttribDivisor(M,w),B[M]=w)}function v(){let M=r.newAttributes,w=r.enabledAttributes;for(let U=0,O=w.length;U<O;U++)w[U]!==M[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function S(M,w,U,O,B,k,N){N===!0?i.vertexAttribIPointer(M,w,U,B,k):i.vertexAttribPointer(M,w,U,O,B,k)}function _(M,w,U,O){x();let B=O.attributes,k=U.getAttributes(),N=w.defaultAttributeValues;for(let V in k){let I=k[V];if(I.location>=0){let G=B[V];if(G===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let q=G.normalized,X=G.itemSize,J=t.get(G);if(J===void 0)continue;let rt=J.buffer,ot=J.type,St=J.bytesPerElement,Z=ot===i.INT||ot===i.UNSIGNED_INT||G.gpuType===nc;if(G.isInterleavedBufferAttribute){let $=G.data,at=$.stride,ut=G.offset;if($.isInstancedInterleavedBuffer){for(let pt=0;pt<I.locationSize;pt++)d(I.location+pt,$.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<I.locationSize;pt++)p(I.location+pt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let pt=0;pt<I.locationSize;pt++)S(I.location+pt,X/I.locationSize,ot,q,at*St,(ut+X/I.locationSize*pt)*St,Z)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<I.locationSize;$++)d(I.location+$,G.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<I.locationSize;$++)p(I.location+$);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let $=0;$<I.locationSize;$++)S(I.location+$,X/I.locationSize,ot,q,X*St,X/I.locationSize*$*St,Z)}}else if(N!==void 0){let q=N[V];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(I.location,q);break;case 3:i.vertexAttrib3fv(I.location,q);break;case 4:i.vertexAttrib4fv(I.location,q);break;default:i.vertexAttrib1fv(I.location,q)}}}}v()}function T(){A();for(let M in n){let w=n[M];for(let U in w){let O=w[U];for(let B in O)h(O[B].object),delete O[B];delete w[U]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let U in w){let O=w[U];for(let B in O)h(O[B].object),delete O[B];delete w[U]}delete n[M.id]}function E(M){for(let w in n){let U=n[w];if(U[M.id]===void 0)continue;let O=U[M.id];for(let B in O)h(O[B].object),delete O[B];delete U[M.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function T1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function l(c,h,f,m){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],m[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,m,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*m[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function E1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let u=f.length!==0||m||n!==0||s;return s=m,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=h(f,m,0)},this.setState=function(f,m,u){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,_=d.clippingState||null;l.value=_,_=h(g,m,S,u);for(let T=0;T!==S;++T)_[T]=e[T];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,m,u,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=u+x*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,_=u;S!==x;++S,_+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function A1(i){let t=new WeakMap;function e(o,a){return a===Ql?o.mapping=Ns:a===tc&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jr=4,Up=[.125,.215,.35,.446,.526,.582],Vs=20,Du=new la,Np=new Mt,Uu=null,Nu=0,Fu=0,Ou=!1,ks=(1+Math.sqrt(5))/2,Zr=1/ks,Fp=[new D(-ks,Zr,0),new D(ks,Zr,0),new D(-Zr,0,ks),new D(Zr,0,ks),new D(0,ks,-Zr),new D(0,ks,Zr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],C1=new D,Vc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=C1}=r;Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uu,Nu,Fu),this._renderer.xr.enabled=Ou,t.scissorTest=!1,zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Xr,format:Sn,colorSpace:Es,depthBuffer:!1},s=Op(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Op(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=I1(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Du)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,u=f.toneMapping;f.getClearColor(Np),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ni({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new Pe(new yn,x),d=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(Np),d=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;zc(s,_*T,S>2?T:0,T,T),f.setRenderTarget(s),d&&f.render(p,l),f.render(t,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ns||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;zc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Du)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fp[(s-r-1)%Fp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Pe(this._lodPlanes[s],c),m=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Vs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Vs;p>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vs}`);let d=[],v=0;for(let E=0;E<Vs;++E){let A=E/x,y=Math.exp(-A*A/2);d.push(y),E===0?v+=y:E<p&&(v+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=g,m.mipInt.value=S-n;let _=this._sizeLods[s],T=3*_*(s>S-Jr?s-S+Jr:0),b=4*(this._cubeSize-_);zc(e,T,b,3*_,2*_),l.setRenderTarget(e),l.render(f,Du)}};function R1(i){let t=[],e=[],n=[],s=i,r=i-Jr+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Jr?l=Up[o-i+Jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,m=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,p=2,d=1,v=new Float32Array(x*g*u),S=new Float32Array(p*g*u),_=new Float32Array(d*g*u);for(let b=0;b<u;b++){let E=b%3*2/3-1,A=b>2?0:-1,y=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(y,x*g*b),S.set(m,p*g*b);let M=[b,b,b,b,b,b];_.set(M,d*g*b)}let T=new fe;T.setAttribute("position",new Ae(v,x)),T.setAttribute("uv",new Ae(S,p)),T.setAttribute("faceIndex",new Ae(_,d)),t.push(T),s>Jr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Op(i,t,e){let n=new hi(i,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I1(i,t,e){let n=new Float32Array(Vs),s=new D(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Bp(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zp(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function P1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===tc,h=l===Ns||l===Fs;if(c||h){let f=t.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Vc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Vc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function L1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D1(i,t,e,n){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let u=r.get(m);u&&(t.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let u in m)t.update(m[u],i.ARRAY_BUFFER)}function c(f){let m=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let S=0,_=v.length;S<_;S+=3){let T=v[S+0],b=v[S+1],E=v[S+2];m.push(T,b,b,E,E,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let S=0,_=v.length/3-1;S<_;S+=3){let T=S+0,b=S+1,E=S+2;m.push(T,b,b,E,E,T)}}else return;let p=new(Au(m)?Fo:As)(m,1);p.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){let m=r.get(f);if(m){let u=f.index;u!==null&&m.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function U1(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*o),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*o,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];e.update(p,n,1)}function f(m,u,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m.length;d++)c(m[d]/o,u[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=u[v]*x[v];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function N1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F1(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==f){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};m!==void 0&&m.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*T*4*f),E=new No(b,_,T,f);E.type=Hn,E.needsUpdate=!0;let A=S*4;for(let M=0;M<f;M++){let w=p[M],U=d[M],O=v[M],B=_*T*4*M;for(let k=0;k<w.count;k++){let N=k*A;u===!0&&(s.fromBufferAttribute(w,k),b[B+N+0]=s.x,b[B+N+1]=s.y,b[B+N+2]=s.z,b[B+N+3]=0),g===!0&&(s.fromBufferAttribute(U,k),b[B+N+4]=s.x,b[B+N+5]=s.y,b[B+N+6]=s.z,b[B+N+7]=0),x===!0&&(s.fromBufferAttribute(O,k),b[B+N+8]=s.x,b[B+N+9]=s.y,b[B+N+10]=s.z,b[B+N+11]=O.itemSize===4?s.w:1)}}m={count:f,texture:E,size:new ft(_,T)},n.set(a,m),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function O1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sm=new Be,kp=new qo(1,1),rm=new No,om=new Sl,am=new Bo,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),Ne(e,n)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),Ne(e,n)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Hp.set(n),i.uniformMatrix4fv(this.addr,!1,Hp),Ne(e,n)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function J1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kp.compareFunction=Su,r=kp):r=sm,e.setTexture2D(t||r,s)}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||am,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rm,s)}function iy(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return k1;case 35666:return V1;case 35674:return G1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}function sy(i,t){i.uniform1fv(this.addr,t)}function ry(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function oy(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function ay(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function ly(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cy(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hy(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uy(i,t){i.uniform1iv(this.addr,t)}function fy(i,t){i.uniform2iv(this.addr,t)}function dy(i,t){i.uniform3iv(this.addr,t)}function py(i,t){i.uniform4iv(this.addr,t)}function my(i,t){i.uniform1uiv(this.addr,t)}function gy(i,t){i.uniform2uiv(this.addr,t)}function xy(i,t){i.uniform3uiv(this.addr,t)}function _y(i,t){i.uniform4uiv(this.addr,t)}function yy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function My(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function by(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function Sy(i){switch(i){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return by}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iy(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sy(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function Ty(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),o=Bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(e,c===void 0?new zu(a,i,t):new ku(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vu(a),qp(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ty(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wy=37297,Ey=0;function Ay(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zp=new $t;function Cy(i){le._getMatrix(Zp,le.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ay(i.getShaderSource(t),a)}else return r}function Ry(i,t){let e=Cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Iy(i,t){let e;switch(t){case rp:e="Linear";break;case op:e="Reinhard";break;case ap:e="Cineon";break;case lp:e="ACESFilmic";break;case hp:e="AgX";break;case up:e="Neutral";break;case cp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new D;function Py(){le.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Dy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ga(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(Ny,Oy)}var Fy=new Map;function Oy(i,t){let e=Qt[t];if(e===void 0){let n=Fy.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gu(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(By,zy)}function zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ky(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Vy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Fs:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Hy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function Wy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ky(e),c=Vy(e),h=Gy(e),f=Hy(e),m=Wy(e),u=Ly(e),g=Dy(r),x=s.createProgram(),p,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Gu(o),o=$p(o,e),o=Kp(o,e),a=Gu(a),a=$p(a,e),a=Kp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=v+p+o,_=v+d+a,T=Yp(s,s.VERTEX_SHADER,S),b=Yp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(b)||"",k=U.trim(),N=O.trim(),V=B.trim(),I=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{let q=Jp(s,T,"vertex"),X=Jp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+q+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||V==="")&&(G=!1);G&&(w.diagnostics={runnable:I,programLog:k,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(T),s.deleteShader(b),A=new $r(s,x),y=Uy(s,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,wy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var qy=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}};function Yy(i,t,e,n,s,r,o){let a=new Cr,l=new Hu,c=new Set,h=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,w,U,O){let B=U.fog,k=O.geometry,N=y.isMeshStandardMaterial?U.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),I=V&&V.mapping===ha?V.image.height:null,G=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,X=q!==void 0?q.length:0,J=0;k.morphAttributes.position!==void 0&&(J=1),k.morphAttributes.normal!==void 0&&(J=2),k.morphAttributes.color!==void 0&&(J=3);let rt,ot,St,Z;if(G){let de=pi[G];rt=de.vertexShader,ot=de.fragmentShader}else rt=y.vertexShader,ot=y.fragmentShader,l.update(y),St=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);let $=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ut=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,Bt=!!y.map,et=!!y.matcap,L=!!V,st=!!y.aoMap,F=!!y.lightMap,j=!!y.bumpMap,K=!!y.normalMap,dt=!!y.displacementMap,ct=!!y.emissiveMap,mt=!!y.metalnessMap,Yt=!!y.roughnessMap,Vt=y.anisotropy>0,P=y.clearcoat>0,C=y.dispersion>0,Y=y.iridescence>0,nt=y.sheen>0,ht=y.transmission>0,it=Vt&&!!y.anisotropyMap,Nt=P&&!!y.clearcoatMap,vt=P&&!!y.clearcoatNormalMap,Lt=P&&!!y.clearcoatRoughnessMap,Dt=Y&&!!y.iridescenceMap,gt=Y&&!!y.iridescenceThicknessMap,At=nt&&!!y.sheenColorMap,qt=nt&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,wt=!!y.specularColorMap,Kt=!!y.specularIntensityMap,z=ht&&!!y.transmissionMap,yt=ht&&!!y.thicknessMap,bt=!!y.gradientMap,It=!!y.alphaMap,xt=y.alphaTest>0,lt=!!y.alphaHash,Ut=!!y.extensions,Jt=Ui;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Jt=i.toneMapping);let ye={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:ot,defines:y.defines,customVertexShaderID:St,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:ut,instancingColor:ut&&O.instanceColor!==null,instancingMorph:ut&&O.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Es,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:et,envMap:L,envMapMode:L&&V.mapping,envMapCubeUVHeight:I,aoMap:st,lightMap:F,bumpMap:j,normalMap:K,displacementMap:m&&dt,emissiveMap:ct,normalMapObjectSpace:K&&y.normalMapType===gp,normalMapTangentSpace:K&&y.normalMapType===Oc,metalnessMap:mt,roughnessMap:Yt,anisotropy:Vt,anisotropyMap:it,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Lt,dispersion:C,iridescence:Y,iridescenceMap:Dt,iridescenceThicknessMap:gt,sheen:nt,sheenColorMap:At,sheenRoughnessMap:qt,specularMap:Ft,specularColorMap:wt,specularIntensityMap:Kt,transmission:ht,transmissionMap:z,thicknessMap:yt,gradientMap:bt,opaque:y.transparent===!1&&y.blending===Ts&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:xt,alphaHash:lt,combine:y.combine,mapUv:Bt&&x(y.map.channel),aoMapUv:st&&x(y.aoMap.channel),lightMapUv:F&&x(y.lightMap.channel),bumpMapUv:j&&x(y.bumpMap.channel),normalMapUv:K&&x(y.normalMap.channel),displacementMapUv:dt&&x(y.displacementMap.channel),emissiveMapUv:ct&&x(y.emissiveMap.channel),metalnessMapUv:mt&&x(y.metalnessMap.channel),roughnessMapUv:Yt&&x(y.roughnessMap.channel),anisotropyMapUv:it&&x(y.anisotropyMap.channel),clearcoatMapUv:Nt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:qt&&x(y.sheenRoughnessMap.channel),specularMapUv:Ft&&x(y.specularMap.channel),specularColorMapUv:wt&&x(y.specularColorMap.channel),specularIntensityMapUv:Kt&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:yt&&x(y.thicknessMap.channel),alphaMapUv:It&&x(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(K||Vt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Bt||It),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===me,decodeVideoTextureEmissive:ct&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ut&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)M.push(w),M.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(v(M,y),S(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let M=g[y.type],w;if(M){let U=pi[M];w=Ap.clone(U.uniforms)}else w=y.uniforms;return w}function T(y,M){let w;for(let U=0,O=h.length;U<O;U++){let B=h[U];if(B.cacheKey===M){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Xy(i,M,y,r),h.push(w)),w}function b(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function Zy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,m,u,g,x,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:m,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=p),t++,d}function a(f,m,u,g,x,p){let d=o(f,m,u,g,x,p);u.transmission>0?n.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,m,u,g,x,p){let d=o(f,m,u,g,x,p);u.transmission>0?n.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,m){e.length>1&&e.sort(f||Jy),n.length>1&&n.sort(m||tm),s.length>1&&s.sort(m||tm)}function h(){for(let f=t,m=i.length;f<m;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function $y(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Mt};break;case"SpotLight":e={position:new D,direction:new D,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qy=0;function tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ev(i){let t=new Ky,e=jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ee,o=new ee;function a(c){let h=0,f=0,m=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,g=0,x=0,p=0,d=0,v=0,S=0,_=0,T=0,b=0,E=0;c.sort(tv);for(let y=0,M=c.length;y<M;y++){let w=c[y],U=w.color,O=w.intensity,B=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=U.r*O,f+=U.g*O,m+=U.b*O;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],O);E++}else if(w.isDirectionalLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,I=e.get(w);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.directionalShadow[u]=I,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=w.shadow.matrix,v++}n.directional[u]=N,u++}else if(w.isSpotLight){let N=t.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(U).multiplyScalar(O),N.distance=B,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[x]=N;let V=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,V.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[x]=V.matrix,w.castShadow){let I=e.get(w);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.spotShadow[x]=I,n.spotShadowMap[x]=k,_++}x++}else if(w.isRectAreaLight){let N=t.get(w);N.color.copy(U).multiplyScalar(O),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=N,p++}else if(w.isPointLight){let N=t.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let V=w.shadow,I=e.get(w);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,I.shadowCameraNear=V.camera.near,I.shadowCameraFar=V.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=w.shadow.matrix,S++}n.point[g]=N,g++}else if(w.isHemisphereLight){let N=t.get(w);N.skyColor.copy(w.color).multiplyScalar(O),N.groundColor.copy(w.groundColor).multiplyScalar(O),n.hemi[d]=N,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=m;let A=n.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=u,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=E,n.version=Qy++)}function l(c,h){let f=0,m=0,u=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let S=c[d];if(S.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(S.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function nm(i){let t=new ev(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function nv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(i,t,e){let n=new Dr,s=new ft,r=new ft,o=new he,a=new Ll({depthPacking:mp}),l=new Dl,c={},h=e.maxTextureSize,f={[Ii]:Xe,[Xe]:Ii,[un]:un},m=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let d=this.type;this.render=function(b,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Di),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=d!==di&&this.type===di,B=d===di&&this.type!==di;for(let k=0,N=b.length;k<N;k++){let V=b[k],I=V.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let G=I.getFrameExtents();if(s.multiply(G),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,I.mapSize.y=r.y)),I.map===null||O===!0||B===!0){let X=this.type!==di?{minFilter:Ke,magFilter:Ke}:{};I.map!==null&&I.map.dispose(),I.map=new hi(s.x,s.y,X),I.map.texture.name=V.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let q=I.getViewportCount();for(let X=0;X<q;X++){let J=I.getViewport(X);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(o),I.updateMatrices(V,X),n=I.getFrustum(),_(E,A,I.camera,V,this.type)}I.isPointLightShadow!==!0&&this.type===di&&v(I,A),I.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(y,M,w)};function v(b,E){let A=t.update(x);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hi(s.x,s.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,A,m,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,A,u,x,null)}function S(b,E,A,y){let M=null,w=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)M=w;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=M.uuid,O=E.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let k=B[O];k===void 0&&(k=M.clone(),B[O]=k,E.addEventListener("dispose",T)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,y===di?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=A}return M}function _(b,E,A,y,M){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let O=t.update(b),B=b.material;if(Array.isArray(B)){let k=O.groups;for(let N=0,V=k.length;N<V;N++){let I=k[N],G=B[I.materialIndex];if(G&&G.visible){let q=S(b,G,y,M);b.onBeforeShadow(i,b,E,A,O,q,I),i.renderBufferDirect(A,null,O,q,b,I),b.onAfterShadow(i,b,E,A,O,q,I)}}}else if(B.visible){let k=S(b,B,y,M);b.onBeforeShadow(i,b,E,A,O,k,null),i.renderBufferDirect(A,null,O,k,b,null),b.onAfterShadow(i,b,E,A,O,k,null)}}let U=b.children;for(let O=0,B=U.length;O<B;O++)_(U[O],E,A,y,M)}function T(b){b.target.removeEventListener("dispose",T);for(let A in c){let y=c[A],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var ov={[Xl]:ql,[Yl]:$l,[Zl]:Kl,[ws]:Jl,[ql]:Xl,[$l]:Yl,[Kl]:Zl,[Jl]:ws};function av(i,t){function e(){let z=!1,yt=new he,bt=null,It=new he(0,0,0,0);return{setMask:function(xt){bt!==xt&&!z&&(i.colorMask(xt,xt,xt,xt),bt=xt)},setLocked:function(xt){z=xt},setClear:function(xt,lt,Ut,Jt,ye){ye===!0&&(xt*=Jt,lt*=Jt,Ut*=Jt),yt.set(xt,lt,Ut,Jt),It.equals(yt)===!1&&(i.clearColor(xt,lt,Ut,Jt),It.copy(yt))},reset:function(){z=!1,bt=null,It.set(-1,0,0,0)}}}function n(){let z=!1,yt=!1,bt=null,It=null,xt=null;return{setReversed:function(lt){if(yt!==lt){let Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),yt=lt;let Jt=xt;xt=null,this.setClear(Jt)}},getReversed:function(){return yt},setTest:function(lt){lt?$(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(lt){bt!==lt&&!z&&(i.depthMask(lt),bt=lt)},setFunc:function(lt){if(yt&&(lt=ov[lt]),It!==lt){switch(lt){case Xl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=lt}},setLocked:function(lt){z=lt},setClear:function(lt){xt!==lt&&(yt&&(lt=1-lt),i.clearDepth(lt),xt=lt)},reset:function(){z=!1,bt=null,It=null,xt=null,yt=!1}}}function s(){let z=!1,yt=null,bt=null,It=null,xt=null,lt=null,Ut=null,Jt=null,ye=null;return{setTest:function(de){z||(de?$(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(de){yt!==de&&!z&&(i.stencilMask(de),yt=de)},setFunc:function(de,Si,ai){(bt!==de||It!==Si||xt!==ai)&&(i.stencilFunc(de,Si,ai),bt=de,It=Si,xt=ai)},setOp:function(de,Si,ai){(lt!==de||Ut!==Si||Jt!==ai)&&(i.stencilOp(de,Si,ai),lt=de,Ut=Si,Jt=ai)},setLocked:function(de){z=de},setClear:function(de){ye!==de&&(i.clearStencil(de),ye=de)},reset:function(){z=!1,yt=null,bt=null,It=null,xt=null,lt=null,Ut=null,Jt=null,ye=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},m=new WeakMap,u=[],g=null,x=!1,p=null,d=null,v=null,S=null,_=null,T=null,b=null,E=new Mt(0,0,0),A=0,y=!1,M=null,w=null,U=null,O=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(I)[1]),N=V>=1):I.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),N=V>=2);let G=null,q={},X=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),rt=new he().fromArray(X),ot=new he().fromArray(J);function St(z,yt,bt,It){let xt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<bt;Ut++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(yt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return lt}let Z={};Z[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(ws),j(!1),K(uu),$(i.CULL_FACE),st(Di);function $(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function at(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ut(z,yt){return f[z]!==yt?(i.bindFramebuffer(z,yt),f[z]=yt,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=yt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function pt(z,yt){let bt=u,It=!1;if(z){bt=m.get(yt),bt===void 0&&(bt=[],m.set(yt,bt));let xt=z.textures;if(bt.length!==xt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ut=xt.length;lt<Ut;lt++)bt[lt]=i.COLOR_ATTACHMENT0+lt;bt.length=xt.length,It=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,It=!0);It&&i.drawBuffers(bt)}function Bt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let et={[Ki]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Vd]:i.FUNC_REVERSE_SUBTRACT};et[Gd]=i.MIN,et[Hd]=i.MAX;let L={[Wd]:i.ZERO,[Xd]:i.ONE,[qd]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,yt,bt,It,xt,lt,Ut,Jt,ye,de){if(z===Di){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),z!==zd){if(z!==p||de!==y){if((d!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),d=Ki,_=Ki),de)switch(z){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,S=null,T=null,b=null,E.set(0,0,0),A=0,p=z,y=de}return}xt=xt||yt,lt=lt||bt,Ut=Ut||It,(yt!==d||xt!==_)&&(i.blendEquationSeparate(et[yt],et[xt]),d=yt,_=xt),(bt!==v||It!==S||lt!==T||Ut!==b)&&(i.blendFuncSeparate(L[bt],L[It],L[lt],L[Ut]),v=bt,S=It,T=lt,b=Ut),(Jt.equals(E)===!1||ye!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ye),E.copy(Jt),A=ye),p=z,y=!1}function F(z,yt){z.side===un?at(i.CULL_FACE):$(i.CULL_FACE);let bt=z.side===Xe;yt&&(bt=!bt),j(bt),z.blending===Ts&&z.transparent===!1?st(Di):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let It=z.stencilWrite;a.setTest(It),It&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function K(z){z!==Fd?($(i.CULL_FACE),z!==w&&(z===uu?i.cullFace(i.BACK):z===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),w=z}function dt(z){z!==U&&(N&&i.lineWidth(z),U=z)}function ct(z,yt,bt){z?($(i.POLYGON_OFFSET_FILL),(O!==yt||B!==bt)&&(i.polygonOffset(yt,bt),O=yt,B=bt)):at(i.POLYGON_OFFSET_FILL)}function mt(z){z?$(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+k-1),G!==z&&(i.activeTexture(z),G=z)}function Vt(z,yt,bt){bt===void 0&&(G===null?bt=i.TEXTURE0+k-1:bt=G);let It=q[bt];It===void 0&&(It={type:void 0,texture:void 0},q[bt]=It),(It.type!==z||It.texture!==yt)&&(G!==bt&&(i.activeTexture(bt),G=bt),i.bindTexture(z,yt||Z[z]),It.type=z,It.texture=yt)}function P(){let z=q[G];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(z){rt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function qt(z){ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function Ft(z,yt){let bt=c.get(yt);bt===void 0&&(bt=new WeakMap,c.set(yt,bt));let It=bt.get(z);It===void 0&&(It=i.getUniformBlockIndex(yt,z.name),bt.set(z,It))}function wt(z,yt){let It=c.get(yt).get(z);l.get(yt)!==It&&(i.uniformBlockBinding(yt,It,z.__bindingPointIndex),l.set(yt,It))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,q={},f={},m=new WeakMap,u=[],g=null,x=!1,p=null,d=null,v=null,S=null,_=null,T=null,b=null,E=new Mt(0,0,0),A=0,y=!1,M=null,w=null,U=null,O=null,B=null,rt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:at,bindFramebuffer:ut,drawBuffers:pt,useProgram:Bt,setBlending:st,setMaterial:F,setFlipSided:j,setCullFace:K,setLineWidth:dt,setPolygonOffset:ct,setScissorTest:mt,activeTexture:Yt,bindTexture:Vt,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Dt,texImage3D:gt,updateUBOMapping:Ft,uniformBlockBinding:wt,texStorage2D:vt,texStorage3D:Lt,texSubImage2D:nt,texSubImage3D:ht,compressedTexSubImage2D:it,compressedTexSubImage3D:Nt,scissor:At,viewport:qt,reset:Kt}}function lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,f,m=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,C){return u?new OffscreenCanvas(P,C):Uo("canvas")}function x(P,C,Y){let nt=1,ht=Vt(P);if((ht.width>Y||ht.height>Y)&&(nt=Y/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(nt*ht.width),Nt=Math.floor(nt*ht.height);f===void 0&&(f=g(it,Nt));let vt=C?g(it,Nt):f;return vt.width=it,vt.height=Nt,vt.getContext("2d").drawImage(P,0,0,it,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+Nt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,C,Y,nt,ht=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=C;if(C===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),C===i.RGBA){let Nt=ht?Lo:le.getTransfer(nt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=Nt===me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,C){let Y;return P?C===null||C===os||C===qr?Y=i.DEPTH24_STENCIL8:C===Hn?Y=i.DEPTH32F_STENCIL8:C===Wr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===os||C===qr?Y=i.DEPTH_COMPONENT24:C===Hn?Y=i.DEPTH_COMPONENT32F:C===Wr&&(Y=i.DEPTH_COMPONENT16),Y}function T(P,C){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ke&&P.minFilter!==nn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function b(P){let C=P.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&h.delete(C)}function E(P){let C=P.target;C.removeEventListener("dispose",E),M(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let Y=P.source,nt=m.get(Y);if(nt){let ht=nt[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(P),Object.keys(nt).length===0&&m.delete(Y)}n.remove(P)}function y(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let Y=P.source,nt=m.get(Y);delete nt[C.__cacheKey],o.memory.textures--}function M(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let ht=0;ht<C.__webglFramebuffer[nt].length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[nt][ht]);else i.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)i.deleteFramebuffer(C.__webglFramebuffer[nt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=P.textures;for(let nt=0,ht=Y.length;nt<ht;nt++){let it=n.get(Y[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Y[nt])}n.remove(P)}let w=0;function U(){w=0}function O(){let P=w;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function B(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function k(P,C){let Y=n.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,P,C);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function N(P,C){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Z(Y,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function V(P,C){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Z(Y,P,C);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function I(P,C){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){$(Y,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let G={[Sr]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},q={[Ke]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},X={[xp]:i.NEVER,[Sp]:i.ALWAYS,[_p]:i.LESS,[Su]:i.LEQUAL,[yp]:i.EQUAL,[bp]:i.GEQUAL,[vp]:i.GREATER,[Mp]:i.NOTEQUAL};function J(P,C){if(C.type===Hn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===nn||C.magFilter===ec||C.magFilter===ua||C.magFilter===rs||C.minFilter===nn||C.minFilter===ec||C.minFilter===ua||C.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,G[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,G[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,G[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,q[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ke||C.minFilter!==ua&&C.minFilter!==rs||C.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function rt(P,C){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",b));let nt=C.source,ht=m.get(nt);ht===void 0&&(ht={},m.set(nt,ht));let it=B(C);if(it!==P.__cacheKey){ht[it]===void 0&&(ht[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[it].usedTimes++;let Nt=ht[P.__cacheKey];Nt!==void 0&&(ht[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&y(C)),P.__cacheKey=it,P.__webglTexture=ht[it].texture}return Y}function ot(P,C,Y){return Math.floor(Math.floor(P/Y)/C)}function St(P,C,Y,nt){let it=P.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,nt,C.data);else{it.sort((gt,At)=>gt.start-At.start);let Nt=0;for(let gt=1;gt<it.length;gt++){let At=it[Nt],qt=it[gt],Ft=At.start+At.count,wt=ot(qt.start,C.width,4),Kt=ot(At.start,C.width,4);qt.start<=Ft+1&&wt===Kt&&ot(qt.start+qt.count-1,C.width,4)===wt?At.count=Math.max(At.count,qt.start+qt.count-At.start):(++Nt,it[Nt]=qt)}it.length=Nt+1;let vt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let gt=0,At=it.length;gt<At;gt++){let qt=it[gt],Ft=Math.floor(qt.start/4),wt=Math.ceil(qt.count/4),Kt=Ft%C.width,z=Math.floor(Ft/C.width),yt=wt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Kt,z,yt,bt,Y,nt,C.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Z(P,C,Y){let nt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=i.TEXTURE_3D);let ht=rt(P,C),it=C.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+Y);let Nt=n.get(it);if(it.version!==Nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);let vt=le.getPrimaries(le.workingColorSpace),Lt=C.colorSpace===Ni?null:le.getPrimaries(C.colorSpace),Dt=C.colorSpace===Ni||vt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let gt=x(C.image,!1,s.maxTextureSize);gt=Yt(C,gt);let At=r.convert(C.format,C.colorSpace),qt=r.convert(C.type),Ft=S(C.internalFormat,At,qt,C.colorSpace,C.isVideoTexture);J(nt,C);let wt,Kt=C.mipmaps,z=C.isVideoTexture!==!0,yt=Nt.__version===void 0||ht===!0,bt=it.dataReady,It=T(C,gt);if(C.isDepthTexture)Ft=_(C.format===Yr,C.type),yt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Ft,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,At,qt,null));else if(C.isDataTexture)if(Kt.length>0){z&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Kt[0].width,Kt[0].height);for(let xt=0,lt=Kt.length;xt<lt;xt++)wt=Kt[xt],z?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,wt.width,wt.height,At,qt,wt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,wt.width,wt.height,0,At,qt,wt.data);C.generateMipmaps=!1}else z?(yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,gt.width,gt.height),bt&&St(C,gt,At,qt)):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,At,qt,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,Kt[0].width,Kt[0].height,gt.depth);for(let xt=0,lt=Kt.length;xt<lt;xt++)if(wt=Kt[xt],C.format!==Sn)if(At!==null)if(z){if(bt)if(C.layerUpdates.size>0){let Ut=Lu(wt.width,wt.height,C.format,C.type);for(let Jt of C.layerUpdates){let ye=wt.data.subarray(Jt*Ut/wt.data.BYTES_PER_ELEMENT,(Jt+1)*Ut/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Jt,wt.width,wt.height,1,At,ye)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,wt.width,wt.height,gt.depth,At,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,wt.width,wt.height,gt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,wt.width,wt.height,gt.depth,At,qt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,wt.width,wt.height,gt.depth,0,At,qt,wt.data)}else{z&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Kt[0].width,Kt[0].height);for(let xt=0,lt=Kt.length;xt<lt;xt++)wt=Kt[xt],C.format!==Sn?At!==null?z?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,wt.width,wt.height,At,qt,wt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,wt.width,wt.height,0,At,qt,wt.data)}else if(C.isDataArrayTexture)if(z){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,gt.width,gt.height,gt.depth),bt)if(C.layerUpdates.size>0){let xt=Lu(gt.width,gt.height,C.format,C.type);for(let lt of C.layerUpdates){let Ut=gt.data.subarray(lt*xt/gt.data.BYTES_PER_ELEMENT,(lt+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,At,qt,Ut)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,At,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,gt.width,gt.height,gt.depth,0,At,qt,gt.data);else if(C.isData3DTexture)z?(yt&&e.texStorage3D(i.TEXTURE_3D,It,Ft,gt.width,gt.height,gt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,At,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,gt.width,gt.height,gt.depth,0,At,qt,gt.data);else if(C.isFramebufferTexture){if(yt)if(z)e.texStorage2D(i.TEXTURE_2D,It,Ft,gt.width,gt.height);else{let xt=gt.width,lt=gt.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ft,xt,lt,0,At,qt,null),xt>>=1,lt>>=1}}else if(Kt.length>0){if(z&&yt){let xt=Vt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,It,Ft,xt.width,xt.height)}for(let xt=0,lt=Kt.length;xt<lt;xt++)wt=Kt[xt],z?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,At,qt,wt):e.texImage2D(i.TEXTURE_2D,xt,Ft,At,qt,wt);C.generateMipmaps=!1}else if(z){if(yt){let xt=Vt(gt);e.texStorage2D(i.TEXTURE_2D,It,Ft,xt.width,xt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,At,qt,gt);p(C)&&d(nt),Nt.__version=it.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function $(P,C,Y){if(C.image.length!==6)return;let nt=rt(P,C),ht=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let it=n.get(ht);if(ht.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+Y);let Nt=le.getPrimaries(le.workingColorSpace),vt=C.colorSpace===Ni?null:le.getPrimaries(C.colorSpace),Lt=C.colorSpace===Ni||Nt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,gt=C.image[0]&&C.image[0].isDataTexture,At=[];for(let lt=0;lt<6;lt++)!Dt&&!gt?At[lt]=x(C.image[lt],!0,s.maxCubemapSize):At[lt]=gt?C.image[lt].image:C.image[lt],At[lt]=Yt(C,At[lt]);let qt=At[0],Ft=r.convert(C.format,C.colorSpace),wt=r.convert(C.type),Kt=S(C.internalFormat,Ft,wt,C.colorSpace),z=C.isVideoTexture!==!0,yt=it.__version===void 0||nt===!0,bt=ht.dataReady,It=T(C,qt);J(i.TEXTURE_CUBE_MAP,C);let xt;if(Dt){z&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,qt.width,qt.height);for(let lt=0;lt<6;lt++){xt=At[lt].mipmaps;for(let Ut=0;Ut<xt.length;Ut++){let Jt=xt[Ut];C.format!==Sn?Ft!==null?z?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,0,0,Jt.width,Jt.height,Ft,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,Kt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,0,0,Jt.width,Jt.height,Ft,wt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,Kt,Jt.width,Jt.height,0,Ft,wt,Jt.data)}}}else{if(xt=C.mipmaps,z&&yt){xt.length>0&&It++;let lt=Vt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At[lt].width,At[lt].height,Ft,wt,At[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,At[lt].width,At[lt].height,0,Ft,wt,At[lt].data);for(let Ut=0;Ut<xt.length;Ut++){let ye=xt[Ut].image[lt].image;z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,0,0,ye.width,ye.height,Ft,wt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,Kt,ye.width,ye.height,0,Ft,wt,ye.data)}}else{z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ft,wt,At[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Kt,Ft,wt,At[lt]);for(let Ut=0;Ut<xt.length;Ut++){let Jt=xt[Ut];z?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,0,0,Ft,wt,Jt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,Kt,Ft,wt,Jt.image[lt])}}}p(C)&&d(i.TEXTURE_CUBE_MAP),it.__version=ht.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function at(P,C,Y,nt,ht,it){let Nt=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),Lt=S(Y.internalFormat,Nt,vt,Y.colorSpace),Dt=n.get(C),gt=n.get(Y);if(gt.__renderTarget=C,!Dt.__hasExternalTextures){let At=Math.max(1,C.width>>it),qt=Math.max(1,C.height>>it);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,Lt,At,qt,C.depth,0,Nt,vt,null):e.texImage2D(ht,it,Lt,At,qt,0,Nt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ht,gt.__webglTexture,0,dt(C)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ht,gt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let nt=C.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,it=_(C.stencilBuffer,ht),Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=dt(C);ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,it,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,P)}else{let nt=C.textures;for(let ht=0;ht<nt.length;ht++){let it=nt[ht],Nt=r.convert(it.format,it.colorSpace),vt=r.convert(it.type),Lt=S(it.internalFormat,Nt,vt,it.colorSpace),Dt=dt(C);Y&&ct(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Lt,C.width,C.height):ct(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,Lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ht=nt.__webglTexture,it=dt(C);if(C.depthTexture.format===Tr)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(C.depthTexture.format===Yr)ct(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Bt(P){let C=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){let ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=nt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let nt=P.texture.mipmaps;nt&&nt.length>0?pt(C.__webglFramebuffer[0],P):pt(C.__webglFramebuffer,P)}else if(Y){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=i.createRenderbuffer(),ut(C.__webglDepthbuffer[nt],P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}else{let nt=P.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ut(C.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,C,Y){let nt=n.get(P);C!==void 0&&at(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Bt(P)}function L(P){let C=P.texture,Y=n.get(P),nt=n.get(C);P.addEventListener("dispose",E);let ht=P.textures,it=P.isWebGLCubeRenderTarget===!0,Nt=ht.length>1;if(Nt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=C.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[vt]=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)Y.__webglFramebuffer[vt][Lt]=i.createFramebuffer()}else Y.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let vt=0;vt<C.mipmaps.length;vt++)Y.__webglFramebuffer[vt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let vt=0,Lt=ht.length;vt<Lt;vt++){let Dt=n.get(ht[vt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let vt=0;vt<ht.length;vt++){let Lt=ht[vt];Y.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt]);let Dt=r.convert(Lt.format,Lt.colorSpace),gt=r.convert(Lt.type),At=S(Lt.internalFormat,Dt,gt,Lt.colorSpace,P.isXRRenderTarget===!0),qt=dt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),J(i.TEXTURE_CUBE_MAP,C);for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)at(Y.__webglFramebuffer[vt][Lt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Lt);else at(Y.__webglFramebuffer[vt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(C)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let vt=0,Lt=ht.length;vt<Lt;vt++){let Dt=ht[vt],gt=n.get(Dt),At=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),J(At,Dt),at(Y.__webglFramebuffer,P,Dt,i.COLOR_ATTACHMENT0+vt,At,0),p(Dt)&&d(At)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),J(vt,C),C.mipmaps&&C.mipmaps.length>0)for(let Lt=0;Lt<C.mipmaps.length;Lt++)at(Y.__webglFramebuffer[Lt],P,C,i.COLOR_ATTACHMENT0,vt,Lt);else at(Y.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,vt,0);p(C)&&d(vt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function st(P){let C=P.textures;for(let Y=0,nt=C.length;Y<nt;Y++){let ht=C[Y];if(p(ht)){let it=v(P),Nt=n.get(ht).__webglTexture;e.bindTexture(it,Nt),d(it),e.unbindTexture()}}}let F=[],j=[];function K(P){if(P.samples>0){if(ct(P)===!1){let C=P.textures,Y=P.width,nt=P.height,ht=i.COLOR_BUFFER_BIT,it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(P),vt=C.length>1;if(vt)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let gt=n.get(C[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,ht,i.NEAREST),l===!0&&(F.length=0,j.length=0,F.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(F.push(it),j.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let gt=n.get(C[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function dt(P){return Math.min(s.maxSamples,P.samples)}function ct(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(P){let C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Yt(P,C){let Y=P.colorSpace,nt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Es&&Y!==Ni&&(le.getTransfer(Y)===me?(nt!==Sn||ht!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=I,this.rebindTextures=et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ct}function cv(i,t){function e(n,s=Ni){let r,o=le.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Sn)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===bu)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===Tc||n===wc||n===Ec||n===Ac||n===Cc||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,m=null,u=null,g=null,x=typeof XRWebGLBinding<"u",p=new Xu,d={},v=e.getContextAttributes(),S=null,_=null,T=[],b=[],E=new ft,A=null,y=new He;y.viewport=new he;let M=new He;M.viewport=new he;let w=[y,M],U=new Wl,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=T[Z];return $===void 0&&($=new Rr,T[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=T[Z];return $===void 0&&($=new Rr,T[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=T[Z];return $===void 0&&($=new Rr,T[Z]=$),$.getHandSpace()};function k(Z){let $=b.indexOf(Z.inputSource);if($===-1)return;let at=T[$];at!==void 0&&(at.update(Z.inputSource,Z.frame,c||o),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<T.length;Z++){let $=b[Z];$!==null&&(b[Z]=null,T[Z].disconnect($))}O=null,B=null,p.reset();for(let Z in d)delete d[Z];t.setRenderTarget(S),u=null,m=null,f=null,s=null,_=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ut=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?Yr:Tr,ut=v.stencil?qr:os);let Bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(Bt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new hi(m.textureWidth,m.textureHeight,{format:Sn,type:ii,depthTexture:new qo(m.textureWidth,m.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new hi(u.framebufferWidth,u.framebufferHeight,{format:Sn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Z){for(let $=0;$<Z.removed.length;$++){let at=Z.removed[$],ut=b.indexOf(at);ut>=0&&(b[ut]=null,T[ut].disconnect(at))}for(let $=0;$<Z.added.length;$++){let at=Z.added[$],ut=b.indexOf(at);if(ut===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=b.length){b.push(at),ut=Bt;break}else if(b[Bt]===null){b[Bt]=at,ut=Bt;break}if(ut===-1)break}let pt=T[ut];pt&&pt.connect(at)}}let I=new D,G=new D;function q(Z,$,at){I.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(at.matrixWorld);let ut=I.distanceTo(G),pt=$.projectionMatrix.elements,Bt=at.projectionMatrix.elements,et=pt[14]/(pt[10]-1),L=pt[14]/(pt[10]+1),st=(pt[9]+1)/pt[5],F=(pt[9]-1)/pt[5],j=(pt[8]-1)/pt[0],K=(Bt[8]+1)/Bt[0],dt=et*j,ct=et*K,mt=ut/(-j+K),Yt=mt*-j;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),pt[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Vt=et+mt,P=L+mt,C=dt-Yt,Y=ct+(ut-Yt),nt=st*L/P*Vt,ht=F*L/P*Vt;Z.projectionMatrix.makePerspective(C,Y,nt,ht,Vt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function X(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let $=Z.near,at=Z.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(at=p.depthFar)),U.near=M.near=y.near=$,U.far=M.far=y.far=at,(O!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,B=U.far),U.layers.mask=Z.layers.mask|6,y.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let ut=Z.parent,pt=U.cameras;X(U,ut);for(let Bt=0;Bt<pt.length;Bt++)X(pt[Bt],ut);pt.length===2?q(U,y,M):U.projectionMatrix.copy(y.projectionMatrix),J(Z,U,ut)};function J(Z,$,at){at===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let rt=null;function ot(Z,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let at=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let ut=!1;at.length!==U.cameras.length&&(U.cameras.length=0,ut=!0);for(let L=0;L<at.length;L++){let st=at[L],F=null;if(u!==null)F=u.getViewport(st);else{let K=f.getViewSubImage(m,st);F=K.viewport,L===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let j=w[L];j===void 0&&(j=new He,j.layers.enable(L),j.viewport=new he,w[L]=j),j.matrix.fromArray(st.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(st.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(F.x,F.y,F.width,F.height),L===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ut===!0&&U.cameras.push(j)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let L=f.getDepthInformation(at[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<at.length;L++){let st=at[L].camera;if(st){let F=d[st];F||(F=new Yo,d[st]=F);let j=f.getCameraImage(st);F.sourceTexture=j}}}}for(let at=0;at<T.length;at++){let ut=b[at],pt=T[at];ut!==null&&pt!==void 0&&pt.update(ut,$,c||o)}rt&&rt(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let St=new im;St.setAnimationLoop(ot),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}},zs=new Vn,fv=new ee;function dv(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Cu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,v,S,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),m(p,d),d.isMeshPhysicalMaterial&&u(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,v,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Xe&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Xe&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let v=t.get(d),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,zs.copy(_),zs.x*=-1,zs.y*=-1,zs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),p.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(zs)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,v,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*v,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,v){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xe&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let v=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let _=S.program;n.uniformBlockBinding(v,_)}function c(v,S){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let b=t.render.frame;r[v.id]!==b&&(m(v),r[v.id]=b)}function h(v){let S=f();v.__bindingPointIndex=S;let _=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){let S=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,E=_.length;b<E;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,M=A.length;y<M;y++){let w=A[y];if(u(w,b,y,T)===!0){let U=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],B=0;for(let k=0;k<O.length;k++){let N=O[k],V=x(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,U+B,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,_,T){let b=v.value,E=S+"_"+_;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{let A=T[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let S=v.uniforms,_=0,T=16;for(let E=0,A=S.length;E<A;E++){let y=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,w=y.length;M<w;M++){let U=y[M],O=Array.isArray(U.value)?U.value:[U.value];for(let B=0,k=O.length;B<k;B++){let N=O[B],V=x(N),I=_%T,G=I%V.boundary,q=I+G;_+=G,q!==0&&T-q<V.storage&&(_+=T-q),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=V.storage}}}let b=_%T;return b>0&&(_+=T-b),v.__size=_,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function p(v){let S=v.target;S.removeEventListener("dispose",p);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Gc=class{constructor(t={}){let{canvas:e=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,v=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Oe;let b=0,E=0,A=null,y=-1,M=null,w=new he,U=new he,O=null,B=new Mt(0),k=0,N=e.width,V=e.height,I=1,G=null,q=null,X=new he(0,0,N,V),J=new he(0,0,N,V),rt=!1,ot=new Dr,St=!1,Z=!1,$=new ee,at=new D,ut=new he,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function et(){return A===null?I:1}let L=n;function st(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let H="webgl2";if(L=st(H,R),L===null)throw st(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let F,j,K,dt,ct,mt,Yt,Vt,P,C,Y,nt,ht,it,Nt,vt,Lt,Dt,gt,At,qt,Ft,wt,Kt;function z(){F=new L1(L),F.init(),Ft=new cv(L,F),j=new w1(L,F,t,Ft),K=new av(L,F),j.reversedDepthBuffer&&m&&K.buffers.depth.setReversed(!0),dt=new N1(L),ct=new Zy,mt=new lv(L,F,K,ct,j,Ft,dt),Yt=new A1(_),Vt=new P1(_),P=new Vg(L),wt=new S1(L,P),C=new D1(L,P,dt,wt),Y=new O1(L,C,P,dt),gt=new F1(L,j,mt),vt=new E1(ct),nt=new Yy(_,Yt,Vt,F,j,wt,vt),ht=new dv(_,ct),it=new $y,Nt=new nv(F),Dt=new b1(_,Yt,Vt,K,Y,u,l),Lt=new rv(_,Y,j),Kt=new pv(L,dt,j,K),At=new T1(L,F,dt),qt=new U1(L,F,dt),dt.programs=nt.programs,_.capabilities=j,_.extensions=F,_.properties=ct,_.renderLists=it,_.shadowMap=Lt,_.state=K,_.info=dt}z();let yt=new qu(_,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=F.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=F.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(N,V,!1))},this.getSize=function(R){return R.set(N,V)},this.setSize=function(R,H,Q=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,V=H,e.width=Math.floor(R*I),e.height=Math.floor(H*I),Q===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(N*I,V*I).floor()},this.setDrawingBufferSize=function(R,H,Q){N=R,V=H,I=Q,e.width=Math.floor(R*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,H,Q,tt){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,H,Q,tt),K.viewport(w.copy(X).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,H,Q,tt){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,H,Q,tt),K.scissor(U.copy(J).multiplyScalar(I).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){K.setScissorTest(rt=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){q=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Q=!0){let tt=0;if(R){let W=!1;if(A!==null){let _t=A.texture.format;W=_t===lc||_t===ac||_t===oc}if(W){let _t=A.texture.type,Et=_t===ii||_t===os||_t===Wr||_t===qr||_t===ic||_t===sc,Pt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Wt=Pt.r,Zt=Pt.g,kt=Pt.b;Et?(g[0]=Wt,g[1]=Zt,g[2]=kt,g[3]=Rt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Wt,x[1]=Zt,x[2]=kt,x[3]=Rt,L.clearBufferiv(L.COLOR,0,x))}else tt|=L.COLOR_BUFFER_BIT}H&&(tt|=L.DEPTH_BUFFER_BIT),Q&&(tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Dt.dispose(),it.dispose(),Nt.dispose(),ct.dispose(),Yt.dispose(),Vt.dispose(),Y.dispose(),wt.dispose(),Kt.dispose(),nt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ai),yt.removeEventListener("sessionend",Nf),gs.stop()};function bt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=dt.autoReset,H=Lt.enabled,Q=Lt.autoUpdate,tt=Lt.needsUpdate,W=Lt.type;z(),dt.autoReset=R,Lt.enabled=H,Lt.autoUpdate=Q,Lt.needsUpdate=tt,Lt.type=W}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let H=R.target;H.removeEventListener("dispose",lt),Ut(H)}function Ut(R){Jt(R),ct.remove(R)}function Jt(R){let H=ct.get(R).programs;H!==void 0&&(H.forEach(function(Q){nt.releaseProgram(Q)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Q,tt,W,_t){H===null&&(H=pt);let Et=W.isMesh&&W.matrixWorld.determinant()<0,Pt=r0(R,H,Q,tt,W);K.setMaterial(tt,Et);let Rt=Q.index,Wt=1;if(tt.wireframe===!0){if(Rt=C.getWireframeAttribute(Q),Rt===void 0)return;Wt=2}let Zt=Q.drawRange,kt=Q.attributes.position,se=Zt.start*Wt,ge=(Zt.start+Zt.count)*Wt;_t!==null&&(se=Math.max(se,_t.start*Wt),ge=Math.min(ge,(_t.start+_t.count)*Wt)),Rt!==null?(se=Math.max(se,0),ge=Math.min(ge,Rt.count)):kt!=null&&(se=Math.max(se,0),ge=Math.min(ge,kt.count));let Ce=ge-se;if(Ce<0||Ce===1/0)return;wt.setup(W,tt,Pt,Q,Rt);let ve,xe=At;if(Rt!==null&&(ve=P.get(Rt),xe=qt,xe.setIndex(ve)),W.isMesh)tt.wireframe===!0?(K.setLineWidth(tt.wireframeLinewidth*et()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(W.isLine){let Gt=tt.linewidth;Gt===void 0&&(Gt=1),K.setLineWidth(Gt*et()),W.isLineSegments?xe.setMode(L.LINES):W.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else W.isPoints?xe.setMode(L.POINTS):W.isSprite&&xe.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Gt=W._multiDrawStarts,Te=W._multiDrawCounts,ce=W._multiDrawCount,mn=Rt?P.get(Rt).bytesPerElement:1,ir=ct.get(tt).currentProgram.getUniforms();for(let gn=0;gn<ce;gn++)ir.setValue(L,"_gl_DrawID",gn),xe.render(Gt[gn]/mn,Te[gn])}else if(W.isInstancedMesh)xe.renderInstances(se,Ce,W.count);else if(Q.isInstancedBufferGeometry){let Gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Te=Math.min(Q.instanceCount,Gt);xe.renderInstances(se,Ce,Te)}else xe.render(se,Ce)};function ye(R,H,Q){R.transparent===!0&&R.side===un&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,Na(R,H,Q),R.side=Ii,R.needsUpdate=!0,Na(R,H,Q),R.side=un):Na(R,H,Q)}this.compile=function(R,H,Q=null){Q===null&&(Q=R),d=Nt.get(Q),d.init(H),S.push(d),Q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),R!==Q&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let tt=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _t=W.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let Pt=_t[Et];ye(Pt,Q,W),tt.add(Pt)}else ye(_t,Q,W),tt.add(_t)}),d=S.pop(),tt},this.compileAsync=function(R,H,Q=null){let tt=this.compile(R,H,Q);return new Promise(W=>{function _t(){if(tt.forEach(function(Et){ct.get(Et).currentProgram.isReady()&&tt.delete(Et)}),tt.size===0){W(R);return}setTimeout(_t,10)}F.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let de=null;function Si(R){de&&de(R)}function ai(){gs.stop()}function Nf(){gs.start()}let gs=new im;gs.setAnimationLoop(Si),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(R){de=R,yt.setAnimationLoop(R),R===null?gs.stop():gs.start()},yt.addEventListener("sessionstart",ai),yt.addEventListener("sessionend",Nf),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(H),H=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,A),d=Nt.get(R,S.length),d.init(H),S.push(d),$.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ot.setFromProjectionMatrix($,jn,H.reversedDepth),Z=this.localClippingEnabled,St=vt.init(this.clippingPlanes,Z),p=it.get(R,v.length),p.init(),v.push(p),yt.enabled===!0&&yt.isPresenting===!0){let _t=_.xr.getDepthSensingMesh();_t!==null&&xh(_t,H,-1/0,_.sortObjects)}xh(R,H,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(G,q),Bt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Bt&&Dt.addToRenderList(p,R),this.info.render.frame++,St===!0&&vt.beginShadows();let Q=d.state.shadowsArray;Lt.render(Q,R,H),St===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=p.opaque,W=p.transmissive;if(d.setupLights(),H.isArrayCamera){let _t=H.cameras;if(W.length>0)for(let Et=0,Pt=_t.length;Et<Pt;Et++){let Rt=_t[Et];Of(tt,W,R,Rt)}Bt&&Dt.render(R);for(let Et=0,Pt=_t.length;Et<Pt;Et++){let Rt=_t[Et];Ff(p,R,Rt,Rt.viewport)}}else W.length>0&&Of(tt,W,R,H),Bt&&Dt.render(R),Ff(p,R,H);A!==null&&E===0&&(mt.updateMultisampleRenderTarget(A),mt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,H),wt.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],St===!0&&vt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function xh(R,H,Q,tt){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ot.intersectsSprite(R)){tt&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let Et=Y.update(R),Pt=R.material;Pt.visible&&p.push(R,Et,Pt,Q,ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ot.intersectsObject(R))){let Et=Y.update(R),Pt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ut.copy(Et.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Pt)){let Rt=Et.groups;for(let Wt=0,Zt=Rt.length;Wt<Zt;Wt++){let kt=Rt[Wt],se=Pt[kt.materialIndex];se&&se.visible&&p.push(R,Et,se,Q,ut.z,kt)}}else Pt.visible&&p.push(R,Et,Pt,Q,ut.z,null)}}let _t=R.children;for(let Et=0,Pt=_t.length;Et<Pt;Et++)xh(_t[Et],H,Q,tt)}function Ff(R,H,Q,tt){let W=R.opaque,_t=R.transmissive,Et=R.transparent;d.setupLightsView(Q),St===!0&&vt.setGlobalState(_.clippingPlanes,Q),tt&&K.viewport(w.copy(tt)),W.length>0&&Ua(W,H,Q),_t.length>0&&Ua(_t,H,Q),Et.length>0&&Ua(Et,H,Q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Of(R,H,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new hi(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Xr:ii,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let _t=d.state.transmissionRenderTarget[tt.id],Et=tt.viewport||w;_t.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);let Pt=_.getRenderTarget(),Rt=_.getActiveCubeFace(),Wt=_.getActiveMipmapLevel();_.setRenderTarget(_t),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Bt&&Dt.render(Q);let Zt=_.toneMapping;_.toneMapping=Ui;let kt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),St===!0&&vt.setGlobalState(_.clippingPlanes,tt),Ua(R,Q,tt),mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t),F.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ge=0,Ce=H.length;ge<Ce;ge++){let ve=H[ge],xe=ve.object,Gt=ve.geometry,Te=ve.material,ce=ve.group;if(Te.side===un&&xe.layers.test(tt.layers)){let mn=Te.side;Te.side=Xe,Te.needsUpdate=!0,Bf(xe,Q,tt,Gt,Te,ce),Te.side=mn,Te.needsUpdate=!0,se=!0}}se===!0&&(mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t))}_.setRenderTarget(Pt,Rt,Wt),_.setClearColor(B,k),kt!==void 0&&(tt.viewport=kt),_.toneMapping=Zt}function Ua(R,H,Q){let tt=H.isScene===!0?H.overrideMaterial:null;for(let W=0,_t=R.length;W<_t;W++){let Et=R[W],Pt=Et.object,Rt=Et.geometry,Wt=Et.group,Zt=Et.material;Zt.allowOverride===!0&&tt!==null&&(Zt=tt),Pt.layers.test(Q.layers)&&Bf(Pt,H,Q,Rt,Zt,Wt)}}function Bf(R,H,Q,tt,W,_t){R.onBeforeRender(_,H,Q,tt,W,_t),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,H,Q,tt,R,_t),W.transparent===!0&&W.side===un&&W.forceSinglePass===!1?(W.side=Xe,W.needsUpdate=!0,_.renderBufferDirect(Q,H,tt,W,R,_t),W.side=Ii,W.needsUpdate=!0,_.renderBufferDirect(Q,H,tt,W,R,_t),W.side=un):_.renderBufferDirect(Q,H,tt,W,R,_t),R.onAfterRender(_,H,Q,tt,W,_t)}function Na(R,H,Q){H.isScene!==!0&&(H=pt);let tt=ct.get(R),W=d.state.lights,_t=d.state.shadowsArray,Et=W.state.version,Pt=nt.getParameters(R,W.state,_t,H,Q),Rt=nt.getProgramCacheKey(Pt),Wt=tt.programs;tt.environment=R.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(R.isMeshStandardMaterial?Vt:Yt).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",lt),Wt=new Map,tt.programs=Wt);let Zt=Wt.get(Rt);if(Zt!==void 0){if(tt.currentProgram===Zt&&tt.lightsStateVersion===Et)return kf(R,Pt),Zt}else Pt.uniforms=nt.getUniforms(R),R.onBeforeCompile(Pt,_),Zt=nt.acquireProgram(Pt,Rt),Wt.set(Rt,Zt),tt.uniforms=Pt.uniforms;let kt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=vt.uniform),kf(R,Pt),tt.needsLights=a0(R),tt.lightsStateVersion=Et,tt.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.directionalShadowMap.value=W.state.directionalShadowMap,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotShadowMap.value=W.state.spotShadowMap,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMap.value=W.state.pointShadowMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=Zt,tt.uniformsList=null,Zt}function zf(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function kf(R,H){let Q=ct.get(R);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function r0(R,H,Q,tt,W){H.isScene!==!0&&(H=pt),mt.resetTextureUnits();let _t=H.fog,Et=tt.isMeshStandardMaterial?H.environment:null,Pt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Es,Rt=(tt.isMeshStandardMaterial?Vt:Yt).get(tt.envMap||Et),Wt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!Q.morphAttributes.position,se=!!Q.morphAttributes.normal,ge=!!Q.morphAttributes.color,Ce=Ui;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ce=_.toneMapping);let ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xe=ve!==void 0?ve.length:0,Gt=ct.get(tt),Te=d.state.lights;if(St===!0&&(Z===!0||R!==M)){let tn=R===M&&tt.id===y;vt.setState(tt,R,tn)}let ce=!1;tt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Te.state.version||Gt.outputColorSpace!==Pt||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==Rt||tt.fog===!0&&Gt.fog!==_t||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==vt.numPlanes||Gt.numIntersection!==vt.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Zt||Gt.morphTargets!==kt||Gt.morphNormals!==se||Gt.morphColors!==ge||Gt.toneMapping!==Ce||Gt.morphTargetsCount!==xe)&&(ce=!0):(ce=!0,Gt.__version=tt.version);let mn=Gt.currentProgram;ce===!0&&(mn=Na(tt,H,W));let ir=!1,gn=!1,mo=!1,we=mn.getUniforms(),On=Gt.uniforms;if(K.useProgram(mn.program)&&(ir=!0,gn=!0,mo=!0),tt.id!==y&&(y=tt.id,gn=!0),ir||M!==R){K.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),we.setValue(L,"projectionMatrix",R.projectionMatrix),we.setValue(L,"viewMatrix",R.matrixWorldInverse);let ln=we.map.cameraPosition;ln!==void 0&&ln.setValue(L,at.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&we.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&we.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,gn=!0,mo=!0)}if(W.isSkinnedMesh){we.setOptional(L,W,"bindMatrix"),we.setOptional(L,W,"bindMatrixInverse");let tn=W.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(L,"boneTexture",tn.boneTexture,mt))}W.isBatchedMesh&&(we.setOptional(L,W,"batchingTexture"),we.setValue(L,"batchingTexture",W._matricesTexture,mt),we.setOptional(L,W,"batchingIdTexture"),we.setValue(L,"batchingIdTexture",W._indirectTexture,mt),we.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(L,"batchingColorTexture",W._colorsTexture,mt));let Bn=Q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&gt.update(W,Q,mn),(gn||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,we.setValue(L,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(On.envMap.value=Rt,On.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(On.envMapIntensity.value=H.environmentIntensity),gn&&(we.setValue(L,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&o0(On,mo),_t&&tt.fog===!0&&ht.refreshFogUniforms(On,_t),ht.refreshMaterialUniforms(On,tt,I,V,d.state.transmissionRenderTarget[R.id]),$r.upload(L,zf(Gt),On,mt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&($r.upload(L,zf(Gt),On,mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&we.setValue(L,"center",W.center),we.setValue(L,"modelViewMatrix",W.modelViewMatrix),we.setValue(L,"normalMatrix",W.normalMatrix),we.setValue(L,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let tn=tt.uniformsGroups;for(let ln=0,_h=tn.length;ln<_h;ln++){let xs=tn[ln];Kt.update(xs,mn),Kt.bind(xs,mn)}}return mn}function o0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function a0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,Q){let tt=ct.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(R.texture).__webglTexture=H,ct.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let Q=ct.get(R);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0};let l0=L.createFramebuffer();this.setRenderTarget=function(R,H=0,Q=0){A=R,b=H,E=Q;let tt=!0,W=null,_t=!1,Et=!1;if(R){let Rt=ct.get(R);if(Rt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),tt=!1;else if(Rt.__webglFramebuffer===void 0)mt.setupRenderTarget(R);else if(Rt.__hasExternalTextures)mt.rebindTextures(R,ct.get(R.texture).__webglTexture,ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let kt=R.depthTexture;if(Rt.__boundDepthTexture!==kt){if(kt!==null&&ct.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Et=!0);let Zt=ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?W=Zt[H][Q]:W=Zt[H],_t=!0):R.samples>0&&mt.useMultisampledRTT(R)===!1?W=ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[Q]:W=Zt,w.copy(R.viewport),U.copy(R.scissor),O=R.scissorTest}else w.copy(X).multiplyScalar(I).floor(),U.copy(J).multiplyScalar(I).floor(),O=rt;if(Q!==0&&(W=l0),K.bindFramebuffer(L.FRAMEBUFFER,W)&&tt&&K.drawBuffers(R,W),K.viewport(w),K.scissor(U),K.setScissorTest(O),_t){let Rt=ct.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Rt.__webglTexture,Q)}else if(Et){let Rt=H;for(let Wt=0;Wt<R.textures.length;Wt++){let Zt=ct.get(R.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,Zt.__webglTexture,Q,Rt)}}else if(R!==null&&Q!==0){let Rt=ct.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rt.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(R,H,Q,tt,W,_t,Et,Pt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){K.bindFramebuffer(L.FRAMEBUFFER,Rt);try{let Wt=R.textures[Pt],Zt=Wt.format,kt=Wt.type;if(!j.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-tt&&Q>=0&&Q<=R.height-W&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(H,Q,tt,W,Ft.convert(Zt),Ft.convert(kt),_t))}finally{let Wt=A!==null?ct.get(A).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,H,Q,tt,W,_t,Et,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt)if(H>=0&&H<=R.width-tt&&Q>=0&&Q<=R.height-W){K.bindFramebuffer(L.FRAMEBUFFER,Rt);let Wt=R.textures[Pt],Zt=Wt.format,kt=Wt.type;if(!j.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,se),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt),L.readPixels(H,Q,tt,W,Ft.convert(Zt),Ft.convert(kt),0);let ge=A!==null?ct.get(A).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,ge);let Ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wp(L,Ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,se),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(se),L.deleteSync(Ce),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,Q=0){let tt=Math.pow(2,-Q),W=Math.floor(R.image.width*tt),_t=Math.floor(R.image.height*tt),Et=H!==null?H.x:0,Pt=H!==null?H.y:0;mt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Et,Pt,W,_t),K.unbindTexture()};let c0=L.createFramebuffer(),h0=L.createFramebuffer();this.copyTextureToTexture=function(R,H,Q=null,tt=null,W=0,_t=null){_t===null&&(W!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=W,W=0):_t=0);let Et,Pt,Rt,Wt,Zt,kt,se,ge,Ce,ve=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(Q!==null)Et=Q.max.x-Q.min.x,Pt=Q.max.y-Q.min.y,Rt=Q.isBox3?Q.max.z-Q.min.z:1,Wt=Q.min.x,Zt=Q.min.y,kt=Q.isBox3?Q.min.z:0;else{let Bn=Math.pow(2,-W);Et=Math.floor(ve.width*Bn),Pt=Math.floor(ve.height*Bn),R.isDataArrayTexture?Rt=ve.depth:R.isData3DTexture?Rt=Math.floor(ve.depth*Bn):Rt=1,Wt=0,Zt=0,kt=0}tt!==null?(se=tt.x,ge=tt.y,Ce=tt.z):(se=0,ge=0,Ce=0);let xe=Ft.convert(H.format),Gt=Ft.convert(H.type),Te;H.isData3DTexture?(mt.setTexture3D(H,0),Te=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(mt.setTexture2DArray(H,0),Te=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(H,0),Te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let ce=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ir=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),mo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);let we=R.isDataArrayTexture||R.isData3DTexture,On=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Bn=ct.get(R),tn=ct.get(H),ln=ct.get(Bn.__renderTarget),_h=ct.get(tn.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,_h.__webglFramebuffer);for(let xs=0;xs<Rt;xs++)we&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(R).__webglTexture,W,kt+xs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(H).__webglTexture,_t,Ce+xs)),L.blitFramebuffer(Wt,Zt,Et,Pt,se,ge,Et,Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ct.has(R)){let Bn=ct.get(R),tn=ct.get(H);K.bindFramebuffer(L.READ_FRAMEBUFFER,c0),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,h0);for(let ln=0;ln<Rt;ln++)we?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,W,kt+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,W),On?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,_t,Ce+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,_t),W!==0?L.blitFramebuffer(Wt,Zt,Et,Pt,se,ge,Et,Pt,L.COLOR_BUFFER_BIT,L.NEAREST):On?L.copyTexSubImage3D(Te,_t,se,ge,Ce+ln,Wt,Zt,Et,Pt):L.copyTexSubImage2D(Te,_t,se,ge,Wt,Zt,Et,Pt);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else On?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Te,_t,se,ge,Ce,Et,Pt,Rt,xe,Gt,ve.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,_t,se,ge,Ce,Et,Pt,Rt,xe,ve.data):L.texSubImage3D(Te,_t,se,ge,Ce,Et,Pt,Rt,xe,Gt,ve):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,se,ge,Et,Pt,xe,Gt,ve.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,se,ge,ve.width,ve.height,xe,ve.data):L.texSubImage2D(L.TEXTURE_2D,_t,se,ge,Et,Pt,xe,Gt,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ir),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,mo),_t===0&&H.generateMipmaps&&L.generateMipmap(Te),K.unbindTexture()},this.initRenderTarget=function(R){ct.get(R).__webglFramebuffer===void 0&&mt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?mt.setTextureCube(R,0):R.isData3DTexture?mt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?mt.setTexture2DArray(R,0):mt.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,K.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var{PI:Wc,sin:Zu,cos:Ju}=Math,fn=ne.smoothstep,jr=(...i)=>new D(...i),lm=8.18,xa=(i,t,e,n)=>fn(i,t,e)*(1-fn(i,e,n));function mv(i,t){let e=[],n=jr(0,1,0);for(let m=0;m<6;m++){let p=function(_,T,b,E,A){let y=T.clone().sub(_);e.push({from:_,width:b,start:E+g,duration:A,length:y.length(),direction:new ti().setFromUnitVectors(n,y.normalize())})},u=m*Wc/3,g=.13*(m%3),x=(_,T,b)=>jr(_*Ju(u)-T*Zu(u),_*Zu(u)+T*Ju(u),b),d=x(0,1.76,.04),v=x(0,2.52,-.13),S=x(0,3.46,-.32);p(x(0,0,0),d,.132,.38,.76),p(d,v,.103,1.12,.51),p(v,S,.094,1.61,.78);for(let _ of[-1,1]){let T=x(.52*_,1.07,-.2);p(x(0,.44,0),T,.072,.63,.54),p(T,d,.065,1.14,.42);let b=x(.65*_,2.25,.16);p(d,b,.098,1.14,.54),p(b,x(1.05*_,2.56,.24),.076,1.67,.46),p(b,x(.7*_,2.71,.26),.072,1.72,.5),p(v,x(.56*_,2.98,-.19),.084,1.84,.6);let E=x(.18*_,3.12,-.17);p(x(0,2.84,-.19),E,.06,2.04,.38),p(E,S,.056,2.41,.4)}}e.sort((m,u)=>m.start-u.start);let s=new ke(.56,1,1,5).translate(0,.5,0),r=new vn(s,t(16777215),e.length),o=new vn(new ns,t(16773553),12);r.frustumCulled=o.frustumCulled=!1,i.add(r,o);let a=new Mt(10479103),l=new Mt(15794175),c=new Mt(16764007),h=new Mt,f=new ue;return m=>{let u=0;for(let g of e){if(m<=g.start)break;let x=fn(m,g.start,g.start+g.duration);f.position.copy(g.from),f.quaternion.copy(g.direction),f.scale.set(g.width,x*g.length,g.width),f.updateMatrix(),r.setMatrixAt(u,f.matrix);let p=g.from.length()+g.length*.5,d=m-5.22-p*.2;h.copy(a).lerp(l,.38+.55*(1-x)).lerp(c,xa(d,0,.24,.68)),r.setColorAt(u++,h)}r.count=u,r.visible=u>0,r.instanceMatrix.needsUpdate=!0,u&&(r.instanceColor.needsUpdate=!0);for(let g=0;g<6;g++){let x=g*Wc/3,p=xa(m,5.67,6,6.56),d=3.46+.14*p;f.position.set(-d*Zu(x),d*Ju(x),-.3);let v=fn(m,2.58+.13*(g%3),3.12+.13*(g%3))*(1+1.48*p);for(let S=0;S<2;S++)f.rotation.set(0,0,x+S*Wc/2),f.scale.set(.078,S?.16:.245,.078).multiplyScalar(v),f.updateMatrix(),o.setMatrixAt(g*2+S,f.matrix)}o.visible=m>2.58,o.instanceMatrix.needsUpdate=!0}}function gv(i,t,e){let n=[-1,0,1].map(l=>new ts(jr(3.05*l,1.29,l?1.7:2.86),jr(l?5.8*l:-1.35,4.35,4.1),jr(l?3.14*l:1.55,7.88,l?1.02:3.72),jr(0,lm,.99))),s=n.map(()=>t(i,0,0,0,1.62,16750641,1)),r=13,o=new ue,a=new vn(new De(1,8,6),e(16772774),n.length*r);return a.frustumCulled=!1,i.add(a),l=>{a.visible=l>3.04&&l<5.13,s.forEach((c,h)=>{if(c.visible=a.visible,!a.visible)return;let f=3.04+h*.2,m=fn(l,f,f+.24)*(1-fn(l,4.84,5.13));c.material.opacity=.94*m;for(let u=0;u<r;u++){let g=fn(l-u*.029,f,4.79+h*.06);n[h].getPoint(g,o.position),u||c.position.copy(o.position),o.scale.setScalar((u?.108:.17)*(1-u/r)*m),o.updateMatrix(),a.setMatrixAt(h*r+u,o.matrix)}}),a.visible&&(a.instanceMatrix.needsUpdate=!0)}}function xv(i,t,e,n){let s=new We;s.moveTo(0,.78),s.bezierCurveTo(-.62,1.76,-1.48,1.24,-1.48,.46),s.bezierCurveTo(-1.48,-.21,-.51,-1,0,-1.46),s.bezierCurveTo(.51,-1,1.48,-.21,1.48,.46),s.bezierCurveTo(1.48,1.24,.62,1.76,0,.78);let r=(g,x,p)=>new sn(g,{depth:p,bevelSize:x,bevelThickness:x,bevelSegments:3,curveSegments:12});t(i,r(s,.217,.13),e(16764531,{emissive:10440203,roughness:.31}));let o=r(s,.105,.31),{position:a}=o.attributes,l=[],c=new Mt,h=new Mt(12982594),f=new Mt(16741717);for(let g=0;g<a.count;g++){let x=fn(a.getY(g)-.23*a.getX(g),-1.42,1.31);c.copy(h).lerp(f,x),l.push(c.r,c.g,c.b)}o.setAttribute("color",new Ht(l,3)),t(i,o,e(16777215,{vertexColors:!0,roughness:.27,emissive:6686742}),0,0,.13);let m=new We;m.moveTo(0,-.52),m.bezierCurveTo(-.93,-.85,-.44,.095,0,.095),m.bezierCurveTo(.44,.095,.93,-.85,0,-.52);let u=[m];for(let g of[-1,1])for(let x of[!1,!0]){let p=new We;p.absellipse(g*(x?.235:.615),x?.47:.19,.15,x?.237:.2,0,2*Wc,!1,g*(x?-.19:-.47)),u.push(p)}t(i,r(u,.024,.044),n(16773563),0,0,.548)}function cm({world:i,group:t,mesh:e,flat:n,material:s,glow:r}){let o=t(i),a=t(o),l=t(a);o.name="crystal-finale",o.visible=!1;let c=mv(a,n),h=gv(o,r,n);xv(l,e,s,n);let f=r(a,0,0,-.14,7,9691135,.48),m=new Mt(16752720),u=e(a,new ns(.39),n(16777180),0,0,.37),g=r(a,0,0,.45,2.4,16760916,.85),x=-1;return({age:p})=>{if(o.visible=p>=0,!o.visible||(p=Math.min(p,6.6),x===p))return;x=p;let d=fn(p,.12,2.64),v=fn(p,4.69,5.63),S=xa(p,5.25,5.64,5.96)+.65*xa(p,5.96,6.15,6.57);a.position.set(0,lm+1.12*(1-d),0),a.rotation.set(-.08,.08+.57*(1-fn(p,.3,3.62)),-.84*(1-fn(p,.41,4.78))),c(p),h(p),u.visible=p>.1&&p<4.91,u.rotation.y=p*2,u.scale.setScalar(fn(p,.1,.56)*(1-v)),f.material.opacity=fn(p,.23,2.45)*(.46+.22*S),f.material.color.setHex(6473983).lerp(m,v),g.visible=p>.1&&p<4.69,g.material.opacity=.7*xa(p,.1,.7,4.69),l.visible=v>0,l.position.set(0,-.06,.27),l.rotation.set(0,(1-v)*1.4,-.23*(1-v)),l.scale.setScalar(v*(1+.1*S))}}function um(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<i.length;++h){let f=i[h],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[m].attributes.position.count}l.setIndex(f)}for(let h in r){let f=hm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<f;++m){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][m]);let g=hm(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function hm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ae(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let m=0,u=h.count;m<u;m++)for(let g=0;g<e;g++){let x=h.getComponent(m,g);a.setComponent(m+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:fm,sin:dn,cos:as}=Math,ls=2*fm,Gs=ne.smoothstep,to=16773055,_a=15019338,Xc=16757566,Qr=16767603,Ku=6154721,Hs=(i,t,e)=>new D(i,t,e);function ya(){let i=[];function t(n,s){let r=n.index?n.toNonIndexed():n,o=new Mt(s),a=new Float32Array(r.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);return r.setAttribute("color",new Ae(a,3)),i.push(r),r}function e(n,s,r,o,a,l=a,c=a){return t(new De(1,10,7),n).scale(a,l,c).translate(s,r,o)}return{add:t,ball:e,geometry:()=>um(i)}}function _v(i,t,e){let{add:n,ball:s,geometry:r}=ya();function o(f,m,u,g=.014){n(new sn(f,{depth:u,curveSegments:5,bevelSegments:2,bevelSize:g,bevelThickness:g}),m).translate(0,0,-u/2)}let a=new We;a.moveTo(-.45,.14),a.bezierCurveTo(-.73,.42,-.8,-.01,-1.03,.12),a.quadraticCurveTo(-.95,-.22,-.63,-.09),a.lineTo(-.47,-.03),o(a,t,.1);let l=new We;l.moveTo(-.51,.19),l.bezierCurveTo(-.21,.31,.05,.06,.24,.46),l.quadraticCurveTo(.36,.67,.56,.63),l.lineTo(.65,.77),l.lineTo(.68,.56),l.lineTo(.92,.33),l.quadraticCurveTo(.95,.19,.79,.19),l.lineTo(.57,.27),l.quadraticCurveTo(.54,.12,.57,.02),l.lineTo(.81,.057),l.lineTo(.88,-.25),l.lineTo(.77,-.27),l.lineTo(.7,-.08),l.lineTo(.46,-.16),l.lineTo(.62,-.52),l.lineTo(.51,-.58),l.lineTo(.23,-.19),l.quadraticCurveTo(-.07,-.26,-.29,-.17),l.lineTo(-.47,-.33),l.lineTo(-.35,-.55),l.lineTo(-.47,-.6),l.lineTo(-.68,-.32),l.lineTo(-.56,-.18),l.lineTo(-.88,-.42),l.lineTo(-.96,-.31),l.lineTo(-.66,.018),l.quadraticCurveTo(-.65,.14,-.51,.19),o(l,i,.28,.036);let c=new We;c.moveTo(.54,.62),c.quadraticCurveTo(.31,.77,.13,.54),c.lineTo(-.04,.42),c.lineTo(.075,.4),c.lineTo(-.1,.24),c.bezierCurveTo(.31,.16,.22,.59,.54,.62),o(c,t,.32);let h=new We;return h.moveTo(-.37,.23),h.quadraticCurveTo(-.09,.16,.18,.27),h.lineTo(.09,-.02),h.quadraticCurveTo(-.11,-.19,-.3,-.05),o(h,e,.37),s(Qr,-.1,.045,0,.063,.063,.22),s(3152946,.584,.459,0,.046,.048,.193),n(new yn(.046,.22,.372),e).rotateZ(-.64).translate(.745,.353,0),r()}function yv(){let i=ya(),t=ya(),e=(r,o,a,l)=>i.add(new fi(r,a,6,64),l).rotateX(fm/2).translate(0,o,0),n=(r,o,a,l)=>i.add(new ke(r,r,o,60),l).translate(0,a,0);n(2.42,.19,-1.48,_a),n(2.39,.045,-1.365,to),e(2.41,-1.56,.055,Xc),e(2.42,-1.4,.046,Qr),n(.105,2.38,-.3,Xc),n(2.57,.16,.664,_a),e(2.59,.77,.048,Qr);let s=[[2.62,.76],[2.5,.83],[1.61,.975],[.88,1.15],[.36,1.34],[.01,1.39]].map(([r,o])=>new ft(r,o));for(let r=0;r<12;r++){let o=ls/12,a=r*o+o/2,l=r%2?_a:to;i.add(new ia(s,6,r*o,o),l),i.add(new De(1,14,8),l).scale(.684,.236,.135).translate(0,.64,2.5).rotateY(a),t.ball(16774845,2.645*dn(a),.62,2.645*as(a),.079)}for(let r=0;r<36;r++){let o=r*ls/36;t.ball(r%3?16773045:Ku,2.433*dn(o),-1.48,2.433*as(o),.052)}i.ball(Xc,0,1.36,0,.34,.11,.34);for(let r=0;r<3;r++){let o=r*ls/3;i.add(new ke(.036,.036,2.24,8),Qr).translate(1.86*dn(o),-.3,1.86*as(o))}return[i.geometry(),t.geometry()]}function $u(i){let{add:t,ball:e,geometry:n}=ya();for(let s=0;s<24;s++){let r=s*ls/24,o=s%2?.54:.91,a=o*as(r),l=o*dn(r),c=.37*dn(5*r+.6),h=s%2?Qr:s%4?i:to,f=new es(Hs(a*.2,l*.2,0),Hs(a*.6,l*.6+.09,c*.65),Hs(a,l-.085,c));t(new hn(f,6,s%2?.014:.021,5),h),e(h,a,l-.085,c,s%2?.027:.048),s%2===0&&e(to,a*1.15,l*1.15-.15,c*1.1,.027)}return n()}function dm({world:i,group:t,mesh:e,flat:n,material:s,glow:r,shapeStar:o}){let a=t(i),l=t(a),c=t(l);a.name="carousel-finale",a.visible=!1;let h=s(16777215,{vertexColors:!0,metalness:.1,roughness:.36,emissive:3281697}),f=n(16777215,{vertexColors:!0}),[m,u]=yv();e(c,m,h),e(c,u,f);let g=[[to,_a,236955],[Ku,2185086,_a],[16758896,11282241,495e3]].map((w,U)=>{let O=U*ls/3,B=e(c,_v(...w),h,1.86*dn(O),0,1.86*as(O));return B.rotation.y=O-.1*dn(2*O),B}),x=new sn(o,{depth:.115,bevelSize:.038,bevelThickness:.033,bevelSegments:2}),p=e(l,x,n(16772502),0,1.69,0),d=r(l,0,1.69,-.13,1.62,16755757,.53),v=[$u(Ku),$u(16737380),$u(Xc)],S=n(16775359),_=ya();for(let w=0;w<10;w++)_.ball(w===0?to:Qr,0,-.116*w,0,.098-.009*w);let T=_.geometry(),b=Hs(0,1,0),E=new D;function A(w,U,O,B,k,N,V=!1){let I=t(a);I.position.set(U,O,B);let G=e(I,v[N],V?f:n(16777215,{vertexColors:!0,transparent:!0,depthWrite:!1})),q=e(I,x,S,0,0,.03),X=r(I,0,0,0,1.88,[4583399,16732763,16755765][N]),J=Math.sign(U),rt=J?e(a,T,f):null,ot=new es(Hs(-.86+J*2.35,6.84,-4.58),Hs(U*.82,O+.25,-1.7),Hs(U,O,B));return St=>{let Z=St-w;if(rt&&(rt.visible=Z>=-.57&&Z<0,rt.visible)){let pt=1+Z/.57;ot.getPoint(pt,rt.position),rt.quaternion.setFromUnitVectors(b,ot.getTangent(pt,E)),rt.scale.setScalar(Gs(pt,0,.28))}if(I.visible=Z>=0&&(V||Z<1.38),!I.visible)return;let $=Gs(Z,0,.64),at=V?1:1-Gs(Z,.65,1.38),ut=1-(1-$)**2;I.scale.setScalar(k*(.06+.94*ut)),I.position.y=O-(V?0:.46*Gs(Z,.48,1.38)),G.rotation.set(.16*J,-.26*J,J*(.42*$-.29)),V||(G.material.opacity=at),q.rotation.z=J*ls*(1-$),q.scale.setScalar((.26+.29*(1-$))*at),X.material.opacity=(.46+.47*(1-$))*at}}let y=[A(.24,0,9.3,.12,2.26,2),A(1.2,-4.06,9.24,.62,1.8,0),A(1.63,4.27,9.11,.58,1.81,1),A(3.21,5.17,8.47,1.37,1.63,0),A(3.6,-5.17,8.47,1.37,1.63,1),A(5.41,-4.48,9.28,.6,1.65,1,!0),A(5.61,4.48,9.28,.6,1.65,0,!0)],M=-1;return({age:w})=>{if(w===M||(M=w,a.visible=w>=0,!a.visible))return;for(let N of y)N(w);let U=Gs(w,.46,1.84),O=Gs(w,4.28,6.55),B=U*(1-O),k=1-Gs(w,.42,6.38);l.visible=U>0,l.position.set(.56*dn(w*1.67)*B,9.3+.95*U+(.13*dn(w*2.9)-.2)*B,.25+1.24*B),l.scale.setScalar(U*(1+.07*dn(w*3.47)*B)),l.rotation.set(.067+.089*B*as(2.43*w),0,.1*dn(3.18*w)*B),c.rotation.y=-1.62*ls*k,g.forEach((N,V)=>{let I=ls*(V/3+w*.87);N.position.y=-.51+.132*B*dn(I),N.rotation.z=.067+.115*B*as(I)}),p.rotation.y=-.1+.73*B*dn(4*w),p.scale.setScalar(.54+.075*B*as(5.4*w)),d.material.opacity=.53+.24*B*dn(5.4*w)}}var{sin:pn,cos:va,PI:cs,sqrt:pm}=Math,Ws=ne.smoothstep;function vv(i,t){let r=new fe,o=[],a=[],l=[],c=new Ae(new Float32Array(720*3*3),3);c.setUsage(Tu);for(let m=0;m<3;m++)for(let u=0;u<144;u++)for(let g=0;g<5;g++){let x=l.length;a.push(u/143,g/4),l.push(m),u&&g&&o.push(x-5-1,x-1,x,x-5-1,x,x-5)}r.setIndex(o),r.setAttribute("position",c),r.setAttribute("uv",new Ht(a,2)),r.setAttribute("layer",new Ht(l,1));let h=new ze({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:un,uniforms:{age:{value:0}},vertexShader:`
   attribute float layer;
   varying vec3 v;
   void main(){
    v=vec3(uv,layer);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec3 v;
   uniform float age;
   void main(){
    float u=v.x,h=v.y,b=v.z;
    float t=.71*age+1.79*b;
    float x=u+.007*sin(24.*u-t)+.014*h*sin(11.*u+t);
    float ridge=.5+.5*cos(73.*x+1.8*sin(27.*u+t)-t);
    float rays=.5+.5*cos(313.*x-2.*t+sin(103.*x+t));
    float glow=exp(-19.*abs(h-.13));
    float height=1.-smoothstep(.15,1.,h);
    float green=.5+.5*sin(9.*u-1.6*t+.6*b);
    vec3 hem=mix(vec3(.01,.56,1.),vec3(.11,1.,.47),green);
    vec3 crown=mix(vec3(.17,.04,.94),vec3(.88,.16,.82),.5+.5*sin(12.*u+t));
    vec3 color=mix(hem,crown,smoothstep(.15,.83,h));
    color+=glow*vec3(.45,.7,.5);
    float opacity=glow*.52+(.44+.25*ridge+.19*rays)*height;
    float border=smoothstep(.0,.13,min(u,1.-u))*smoothstep(.0,.125,h);
    float sweep=mix(u,1.-u,step(.5,b)*step(b,1.5));
    float light=smoothstep(.02,1.26,age-.33*b-1.08*sweep);
    gl_FragColor=vec4(color,min(1.,opacity)*border*light);
    #include <colorspace_fragment>
   }`}),f=t(i,r,h);return f.name="aurora-curtains",f.frustumCulled=!1,m=>{h.uniforms.age.value=m;let u=0;for(let g=0;g<3;g++)for(let x=0;x<144;x++){let p=(x/143-.5)*(13.5+1.1*g),d=p/7.9,v=1.36*p-.85*m+2.42*g,S=(-5.18+1.66*g)*(1-.65*d*d)+.55*pn(v)+.18*va(2.4*v),_=5.76+.89*g-1.62*d*d+.77*pn(.75*p+.74*m+2.25*g)+.21*va(v);for(let T=0;T<5;T++){let b=T/4,E=p*(1-.15*b)+.39*b*pn(.8*p+.61*m),A=S*(1-.17*b)+.27*b*va(v),y=3.62+pm(9.27**2-E*E-A*A);c.setXYZ(u++,E,_+(y-_)*b,A)}}c.needsUpdate=!0}}function ju(i,t,e=!1){let n=new ui(i.map(u=>new D(...u))),s=e?64:24,r=e?48:20,o=[],a=[],l=[],c=new Mt(5330123),h=new Mt(2274271),f=new Mt(16774873);for(let u=0;u<=s;u++){let{x:g,y:x,z:p}=n.getPoint(u/s);for(let d=0;d<r;d++){let v=d/r*2*cs,S=va(v),_=u*r+d,T=u*r+(d+1)%r;o.push(g,x+p*S,p*t*pn(v));let b=h.clone().lerp(c,Ws(S,-.25,1));e&&b.lerp(f,Ws(-S+.21*Ws(g,1.45,3.3),.25,.33)),l.push(b.r,b.g,b.b),u<s&&a.push(_,T,_+r,T,T+r,_+r)}}let m=new fe;return m.setIndex(a),m.setAttribute("position",new Ht(o,3)),m.setAttribute("color",new Ht(l,3)),m.computeVertexNormals(),{geo:m,path:n}}function Mv(i,{group:t,mesh:e,flat:n}){let s=t(i);s.name="aurora-whale";let r=new ze({vertexColors:!0,vertexShader:`
   varying vec3 paint;
   varying vec3 normalView;
   varying vec3 toEye;
   void main(){
    paint=color;
    normalView=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    toEye=-p.xyz;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec3 paint;
   varying vec3 normalView;
   varying vec3 toEye;
   void main(){
    vec3 n=normalize(normalView),eye=normalize(toEye);
    float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.);
    float key=dot(n,normalize(vec3(.45,.65,.6)));
    float pearl=pow(max(0.,dot(n,normalize(vec3(.25,.68,.73)))),16.);
    vec3 c=paint*(.81+.28*key)+rim*vec3(.23,.66,.68)+pearl*vec3(.13,.25,.24);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`}),{geo:o,path:a}=ju([[-2.92,.76,.17],[-2.25,.36,.33],[-1.33,.06,.81],[-.19,.02,1.28],[.95,.05,1.53],[1.92,.1,1.44],[2.67,.1,1.16],[3.16,0,.65],[3.31,-.07,0]],.92,!0);e(s,o,r);let l=t(s);l.position.set(-2.83,.71,0);let c=ju([[0,0,.12],[.45,.08,.36],[1,.23,.35],[1.59,.23,.17],[1.93,.11,0]],.44).geo,h=ju([[0,0,.26],[.54,-.055,.43],[1.18,-.21,.33],[1.78,-.2,.15],[2,-.12,0]],.49).geo,f=[],m=[];function u(d,v,S,_=0){let{x:T,y:b,z:E}=a.getPoint(d);return new D(T,b+v*E,S*(.92*E*pm(1-v*v)+_))}for(let d of[-1,1]){let v=e(l,c,r);v.rotation.z=cs+d*.86,v.scale.y=d;let S=e(s,h,r,.19,-.32,d*1.04);S.rotation.order="ZYX",f.push(S);let _=u(.598,.1,d),T=(A,y,M,w=M,U=M)=>m.push({p:A,color:y,w:M,h:w,d:U});T(_,16776434,.274,.296,.107),T(_.clone().add(new D(.025,.01,d*.075)),1054009,.23,.255,.099),T(_.clone().add(new D(.104,.11,d*.164)),16777215,.07),T(_.clone().add(new D(-.052,-.057,d*.166)),7925247,.036),T(u(.572,-.161,d),16747935,.24,.093,.069);for(let[A,y,M]of[[.186,.27,.078],[.234,.59,.096],[.285,.31,.053],[.324,.61,.12],[.377,.4,.077],[.457,.68,.065]])T(u(A,y,d),11009023,M);let b=[[.664,-.04],[.683,-.154],[.727,-.211],[.792,-.214],[.856,-.17],[.92,-.095],[1,0]],E=new ui(b.map(([A,y])=>u(A,y,d,.014)));e(s,new hn(E,28,.039,6),n(1520220)),T(E.getPoint(0),1520220,.043)}let g=new vn(new De(1,12,8),n(16777215),m.length),x=new ue;m.forEach(({p:d,color:v,w:S,h:_,d:T},b)=>{x.position.copy(d),x.scale.set(S,_,T),x.updateMatrix(),g.setMatrixAt(b,x.matrix),g.setColorAt(b,new Mt(v))}),s.add(g);function p(d){let v=Ws(d,1.07,3.34),S=Ws(d,1.11,5.3);s.visible=v>0,s.scale.setScalar(v),s.position.set(-4.3+4.7*S,5.08+2.15*v+.85*pn(cs*S),-3.15+3.26*v),s.rotation.set(.05*pn(d*2),.31-.53*S,.46*(1-v)+.09*pn(1.7*d+.8),"YXZ"),l.rotation.set(-.42+.18*va(d*2.7),.12*pn(2*d),-.54+.22*pn(d*3.1));for(let[_,T]of f.entries()){let b=_?1:-1;T.rotation.set(-b*.38,-b*.43,cs+.68+.19*pn(2.9*d+.41))}}return{whale:s,swim:p}}function bv(i,{group:t,mesh:e,glow:n,shapeStar:s,material:r,flat:o}){let a=t(i);a.name="aurora-fountain",a.position.set(.82,1.51,0);let l=o(11534335);for(let f of[-1,1]){let m=new ts(new D,new D(.06*f,1.26,0),new D(1.04*f,1.49,.14),new D(1.29*f,.91,.08));e(a,new hn(m,24,.048,7),l);let u=e(a,new De(1,12,8),l,1.44*f,.69,.08);u.scale.set(.088,.156,.088),u.rotation.z=f*.48}let c=e(a,new sn(s,{depth:.15,bevelSize:.069,bevelThickness:.063,bevelSegments:3}),r(16767561,{emissive:16751115,emissiveIntensity:.67,roughness:.36})),h=n(a,0,2.14,-.38,4,16755503,.81);return f=>{let m=Ws(f,3.65,4.52),u=Ws(f,4.02,5.64);a.visible=m>0,a.scale.setScalar(m),c.visible=u>0,c.position.y=2.19*u+.54*pn(cs*u),c.scale.setScalar(u*(1+.11*pn(cs*u))),c.rotation.set(0,.35+2*cs*u,-.21+.34*pn(4*f)),h.position.y=c.position.y,h.material.opacity=u*(.72+.21*pn(cs*u))}}function mm(i){let{world:t,group:e,mesh:n}=i,s=e(t);s.name="aurora-finale",s.visible=!1;let r=vv(s,n),{whale:o,swim:a}=Mv(s,i),l=bv(o,i),c=-1;return({age:h})=>{s.visible=h>=0,!(!s.visible||h===c)&&(c=h,r(h),a(h),l(h))}}var Sv={winter:["crystal","play","magic"],food:["road","kitchen","mill"],kennels:["yard","wood","snow"],care:["garden","clinic","sky"]};function gm(i,t,e){if(!Sv[t]?.includes(e)||!/^[a-z]+$/.test(i))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u043E\u0431\u0430\u043A\u0435");return"../profiles/"+i+"/?from="+t+"-"+e}var mi=i=>i.toLocaleString("ru-RU")+" \u20BD";function Qu(i,t){let e=i.replace(/[ \u00a0\u202f]/g,""),n=Number(e);return/^[0-9]+$/.test(e)&&Number.isSafeInteger(n)&&n>0&&n<=t?n:0}function xm(){let i=27500;return{get total(){return i},get remaining(){return 5e4-i},seek(t){if(!Number.isInteger(t)||t<0||t>5e4)throw new RangeError;i=t},add(t){let e=Qu(t,5e4-i);return i+=e,e}}}var{sin:gi,cos:no,PI:eo}=Math,Tv=ne.smoothstep,wv=(i,t,e)=>new D(i*no(t),i*gi(t),e);function _m({world:i,group:t,mesh:e,box:n,dot:s,flat:r,material:o,glow:a}){let l=t(i),c=t(l),h=t(c),f=[];c.position.set(-.86,5.08,-4.88),c.rotation.y=-.12;for(let u of[-1,1])n(c,12073280,u*1.1,-2.5,0,.24,5.45,.24,0,0,u*.4),n(c,16763760,u*1.1,-2.5,.125,.075,5.45,.03,0,0,u*.4);let m=o(14175058,{metalness:.27,roughness:.48});for(let u of[2.83,3.16])e(h,new fi(u,.077,8,84),m);e(h,new fi(3,.032,5,84),r(16768907));for(let u=0;u<72;u++){let g=2*eo*u/72;s(h,u%3?16770723:16752491,3.15*no(g),3.15*gi(g),.079,.057)}for(let u=0;u<8;u++){let g=u*eo/4;for(let d of[-.055,.055])n(h,16563045,1.42*no(g+d),1.42*gi(g+d),0,2.88,.047,.045,0,0,g+d);let x=t(h);x.position.copy(wv(3.1,g,.28)),f.push(x);let p=[15088701,2011051,16750936,6665439][u%4];n(x,p,0,-.52,0,.76,.35,.51),n(x,16773324,0,-.33,0,.8,.07,.53),n(x,16771481,0,-.18,.05,.54,.24,.31,0,0,0,!0),n(x,p,0,.01,0,.82,.16,.53),n(x,14939647,0,.12,0,.85,.09,.55);for(let d of[-.27,0,.27])n(x,p,d,-.18,.24,.036,.34,.031);a(x,0,-.16,.33,.92,16756305,.65)}e(c,new ke(.56,.56,.47,36),m,0,0,.12).rotation.x=eo/2,s(c,16768896,0,0,.37,.31),a(c,0,0,.72,1.93,16751678,.86);for(let u of[-1,1]){let g=t(l);g.position.set(u*4.34,0,4.35),g.rotation.y=u<0?0:eo;for(let x=0;x<18;x++){let p=(x-10)*eo/7,d=x<10?new D(0,.1+.17*x,0):new D(.38*(1-no(p)),1.78+.38*gi(p),0),v=e(g,new ke(.109,.109,.19,9),x%2?m:r(16773598));v.position.copy(d),x>=10&&(v.rotation.z=-p)}}return(u,g,x)=>{l.visible=u,u&&(h.rotation.z=.095*g+x,f.forEach((p,d)=>p.rotation.z=-h.rotation.z+.045*gi(g*2+d)))}}function ym({world:i,group:t,mesh:e,flat:n,material:s,glow:r,dot:o,instance:a,shapeStar:l}){let c=t(i),h=t(c),f=t(c);h.position.set(-3.3,7.99,-1.8);let m=new We;m.moveTo(.76,1.52),m.bezierCurveTo(-1.9,1.96,-2.55,-1.68,-.08,-1.74),m.quadraticCurveTo(1,-1.7,1.46,-.64),m.bezierCurveTo(-.15,-1.47,-1.01,.88,.76,1.52),e(h,new sn(m,{depth:.15,bevelSize:.034,bevelThickness:.03,bevelSegments:3}),n(16770965)),r(h,-.3,0,-.18,6,16761456,.48);let u=new sn(l,{depth:.09,bevelSize:.014,bevelThickness:.02,bevelSegments:2}),g=[[.5,7.35],[1.68,7.8],[2.76,7.45],[3.52,8.48],[4.9,8.23],[4.52,6.98],[2.76,7.45]],x=[];for(let[v,S]of g.slice(0,-1)){let _=e(f,u,n(16774324),v,S,-1.6);x.push(_),r(f,v,S,-1.62,1.44,16764531,.79)}e(f,new hn(p(g),64,.014,5,!1),n(16772021));function p(v){let S=new kr,_=v.map(([T,b])=>new D(T,b,-1.62));return _.slice(1).forEach((T,b)=>S.add(new zr(_[b],T))),S}let d=new ns(1);for(let v of[-1,1])for(let S=0;S<9;S++){let _=v*(3.25+.41*S),T=5.16-.17*S,b=.56+.47*no(S*2);a(c,d,[7916252,8371199,13432831][S%3],_,b*.55,T,.26,b,.22,S,.2,.27*gi(S)),o(c,12123391,_,b*1.51,T,.034)}return(v,S,_,T=1)=>{c.visible=v,v&&(h.visible=f.visible=T>0,h.scale.setScalar(T),f.scale.setScalar(T),h.rotation.z=.12*gi(S*.69),h.position.y=7.99+.16*no(S*.85),f.rotation.z=.03*gi(S*.5),x.forEach((b,E)=>b.scale.setScalar(.28+.066*gi(S*1.83+E)+.24*_)))}}function vm(i,t,e){i.forEach(({hay:n,ghost:s},r)=>{let o=Tv(e,1.25+(14-r)*.205,2.55+(14-r)*.205);if(n.position.set(0,0,0),n.scale.setScalar(1),n.rotation.set(0,0,0),s.visible=!1,!o)return;let{position:a,rotation:l}=t[r];n.position.copy(a).sub(n.parent.position).multiplyScalar(o),n.position.y+=4*o*(1-o)*(1.96+r*.094),n.rotation.y=l*o,n.rotation.z=.28*gi(eo*o),n.scale.lerp(new D(.76,.55,.49),o)})}var qc=i=>Math.max(0,Math.min(1,i));function Mm(i,t){let s=document.createElement("canvas"),r=s.getContext("2d",{alpha:!1});s.width=512,s.height=256,r.fillStyle="#000",r.fillRect(0,0,512,256);let o=new Li(s);o.minFilter=nn,o.magFilter=nn,o.generateMipmaps=!1;let a=new Xo(1,1);a.minFilter=a.magFilter=nn;let l=new ft;i.onBeforeRender=E=>{E.getDrawingBufferSize(l),(a.image.width!==l.x||a.image.height!==l.y)&&(a.dispose(),a.image.width=l.x,a.image.height=l.y,a.needsUpdate=!0),E.copyFramebufferToTexture(a)};let c={screen:{value:a},pixels:{value:l},ink:{value:0},clock:{value:0},mode:{value:0},progress:{value:0},shake:{value:0},marks:{value:o}},h=new ze({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`
   varying vec3 vNormal;
   varying vec3 vView;
   varying vec3 vLocal;
   varying vec2 vUv;
   void main(){
    vec4 mv=modelViewMatrix*vec4(position,1.0);
    vNormal=normalize(normalMatrix*normal);
    vView=-mv.xyz;
    vLocal=normalize(position);
    vUv=uv;
    gl_Position=projectionMatrix*mv;
   }
  `,fragmentShader:`
   uniform sampler2D screen;uniform vec2 pixels;uniform float ink;uniform float clock;
   uniform float mode;
   uniform float progress;
   uniform float shake;
   uniform sampler2D marks;
   varying vec3 vNormal;
   varying vec3 vView;
   varying vec3 vLocal;
   varying vec2 vUv;

   float hash(vec2 p){
    p=fract(p*vec2(123.34,345.45));
    p+=dot(p,p+34.345);
    return fract(p.x*p.y);
   }
   void main(){
    vec3 n=normalize(vNormal),v=normalize(vView);
    float facing=clamp(abs(dot(n,v)),0.0,1.0);
    float rim=pow(1.0-facing,2.25);
    float fine=hash(floor(vUv*vec2(390.0,190.0)));
    float frost=smoothstep(.15,.94,rim)*(0.58+0.42*fine);

    vec3 d1=normalize(vec3(-.78,.13,.61));
    vec3 d2=normalize(vec3(.71,.34,.61));
    float band1=pow(max(dot(n,d1),0.0),38.0)*(.36+.64*pow(abs(n.y),.34));
    float band2=pow(max(dot(n,d2),0.0),74.0);
    float sweep=pow(max(dot(n,normalize(vec3(sin(clock*.075)*.22-.33,.76,.56))),0.0),92.0);
    float bands=band1*.58+band2*.74+sweep*(.08+.18*shake);

    float hue=clock*.055+vLocal.y*3.1+atan(vLocal.z,vLocal.x)*.72;
    vec3 pearl=.5+.5*cos(hue+vec3(0.0,2.094,4.188));
    vec3 cold=mix(vec3(.63,.86,1.0),vec3(.77,.71,1.0),step(.5,mode));
    cold=mix(cold,vec3(.66,.91,1.0),step(1.5,mode));

    vec3 mark=texture2D(marks,vUv).rgb;
    float cleared=mark.r;
    float nose=mark.g*(1.0-cleared*.82);
    float wetEdge=smoothstep(.05,.72,cleared)*(1.0-smoothstep(.77,1.0,cleared));
    float lively=step(.5,mode)*(1.0-step(1.5,mode));
    frost*=mix(1.0,.12,cleared);
    frost*=.7+.3*step(1.5,mode);

    vec3 color=mix(cold,pearl,.18+.18*rim);
    color+=vec3(.91,.97,1.0)*(bands+frost*.25);
    color+=vec3(.47,.86,1.0)*wetEdge*.18;
    color=mix(color,vec3(.79,.91,1.0),nose*.48);
    float alpha=.014+rim*(.30+.13*step(1.5,mode))+frost*.29+bands*.45;
    alpha+=ink*.14*(1.0-cleared)*(.76+.24*fine);
    color=mix(color,vec3(.85,1.,1.),cleared*.82);
    alpha+=cleared*.30+wetEdge*.31;
    alpha+=nose*.31+wetEdge*.08+lively*.018*(.5+.5*sin(clock*1.7));
    alpha*=1.0+.12*shake*sin(clock*11.0+vLocal.x*9.0);
    alpha*=.92+.08*progress;
    vec2 uv=gl_FragCoord.xy/pixels;
    vec2 shift=n.xy*(.001+.018*rim+.003*(1.0-facing))*pixels.y/pixels;
    vec3 refracted=vec3(texture2D(screen,uv-shift*1.10).r,texture2D(screen,uv-shift).g,texture2D(screen,uv-shift*.88).b);
    gl_FragColor=vec4(mix(refracted,color,clamp(alpha,0.0,.86)),1.0);
   }
  `});i.material=h,i.renderOrder=Math.max(i.renderOrder||0,9);let f=new Us,m=new ft,u=null,g=0,x=0;function p(E,A){m.set(qc((E+1)*.5)*2-1,qc((A+1)*.5)*2-1),t.updateMatrixWorld(),i.updateWorldMatrix(!0,!1),f.setFromCamera(m,t);let y=f.intersectObject(i,!1)[0];return y&&y.uv?y.uv:null}function d(E){return{x:E.x*512,y:(1-E.y)*256}}function v(E,A,y=0){r.strokeStyle="#ff0000",r.lineWidth=5,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(E.x+y,E.y),r.lineTo(A.x+y,A.y),r.stroke(),r.strokeStyle="rgba(255,40,0,.42)",r.lineWidth=7,r.stroke()}function S(E,A){let y=p(E,A),M=performance.now();if(!y)return u=null,!1;let w=d(y);if(!u||M-g>220)v(w,w);else if(Math.abs(w.x-u.x)>512*.5){let U=w.x>u.x?-512:512;v(u,{x:w.x+U,y:w.y}),v({x:u.x-U,y:u.y},w)}else v(u,w);return u=w,g=M,o.needsUpdate=!0,!0}function _(E,A){let y=p(E,A);if(!y)return!1;let M=d(y),w=34;for(let U of[-512,0,512]){let O=M.x+U,B=r.createRadialGradient(O,M.y,w*.12,O,M.y,w);B.addColorStop(0,"rgba(0,255,0,.88)"),B.addColorStop(.52,"rgba(0,220,0,.52)"),B.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=B,r.beginPath(),r.ellipse(O,M.y,w,w*.72,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(0,20,0,.76)",r.beginPath(),r.ellipse(O-w*.28,M.y+w*.05,w*.11,w*.16,-.18,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(O+w*.28,M.y+w*.05,w*.11,w*.16,.18,0,Math.PI*2),r.fill()}return u=null,o.needsUpdate=!0,!0}function T(){r.fillStyle="#000",r.fillRect(0,0,512,256),u=null,o.needsUpdate=!0}function b(E,A,y,M,w=!1){if(c.ink.value=w?1:0,E<x&&(x=E),c.clock.value=E,c.mode.value=Math.max(0,Math.min(2,A|0)),c.progress.value=qc(y),c.shake.value=qc(M),E-x>.16){let U=1-Math.exp(-(E-x)*.29);r.fillStyle=`rgba(0,0,0,${Math.min(.09,U)})`,r.fillRect(0,0,512,256),o.needsUpdate=!0,x=E}}return{update:b,trace:S,tap:_,clear:T}}var rn=Math.PI,{sin:Ve,cos:tf,max:Ma,min:Ev,abs:Av,sqrt:bm}=Math,Cv=i=>Ma(0,Ev(1,i)),io=(i,t=0,e=1)=>ne.smoothstep(i,t,e),ef=(i,t,e,n,s)=>io(i,t,e)*(1-io(i,n,s)),Xs=i=>i*i*(3-2*i);function Sm(i,t){let e=new kn;i.add(e);let n=new Fr(1,10),s=new Fr(1,8),r=[],o=null,a=null,l=0,c=0,h=1;function f(_,T,b,E=.82){if(r.length>=42){let w=r.shift();e.remove(w.group),w.material.dispose()}let A=new kn,y=new ni({color:10205137,transparent:!0,opacity:.27,depthWrite:!1}),M=new Pe(n,y);M.scale.set(.071*E,.105*E,1),M.position.y=-.018,A.add(M);for(let w=-1;w<=1;w++){let U=new Pe(s,y);U.scale.set(.027*E,.041*E,1),U.position.set(w*.046*E,.073*E,0),A.add(U)}A.position.set(_,.023,T),A.rotation.set(-rn/2,0,b),e.add(A),r.push({group:A,material:y,age:0})}function m(_){for(let T=r.length-1;T>=0;T--){let b=r[T];b.age+=_,b.material.opacity=.27*(1-io(b.age,3.2,6.2)),b.group.scale.setScalar(1-.12*io(b.age,4.2,6.2)),b.age>=6.2&&(e.remove(b.group),b.material.dispose(),r.splice(T,1))}}function u(_,T,b,E="trot"){for(let A of _.legs){let y=(A.s>0?rn:0)+(A.front?0:rn),M=Ve(T+y),w=Ma(0,M)*b;A.paw.position.y+=w,A.wrist!==A.paw&&(A.wrist.position.y+=w),A.knee.position.y+=w*.42,A.paw.position.z+=(E==="bow"&&A.front?.14:tf(T+y)*.055)*b/.14,A.paw.rotation.x+=(A.front?-.42:.28)*w/.14}}function g(_,T,b,E,A=0){let y=T*(3.25+b*1.35)*rn*2+A,M=Ve(y),w=Ma(0,M),U=Ma(0,-M);_.mesh.position.y+=(.18+.25*b)*w*w*E,_.body.position.y-=U*.055*(.45+.55*b)*E,_.body.rotation.x+=.075*tf(y)*E,_.head.rotation.x-=.09*w*E,u(_,y,(.075+.075*w)*E,"hop")}function x(_,T){let b=ef(_,0,.08,.78,1)*bm(T);if(!b)return;let E=t[0];g(E,_,T,b),E.tail.rotation.y+=Ve(l*13)*.48*b;let A=t[1],y=Ve(_*rn),M=Ve(_*rn*7);A.mesh.position.x+=M*.16*T*b,A.mesh.position.z+=Av(M)*.08*T*b,A.mesh.rotation.y+=Ve(_*rn*3)*.22*T*b,A.body.rotation.x+=(-.22*y+.09*M)*T*b,A.head.rotation.x+=.19*y*T*b,A.tail.rotation.y+=Ve(l*17)*.7*b,u(A,_*rn*14,.13*T*b,"trot");let w=t[2],U=io(_,.05,.54),O=ef(_,.52,.64,.82,.96)*T;w.mesh.rotation.y+=rn*2*Xs(U),w.body.position.y-=O*.12,w.body.rotation.x+=O*.48,w.head.rotation.x+=O*.28,w.tail.rotation.y+=Ve(l*15)*.64*b;for(let B of w.legs)B.front&&(B.paw.position.z+=O*.18,B.paw.position.y-=O*.012,B.knee.position.y-=O*.06)}function p(_,T){let b=ef(_,0,.055,.92,1)*bm(T);b&&(t.forEach((E,A)=>{let y=_*rn*16+A*2.08,M=Ma(0,Ve(y)),w=Ve(y*.5);E.mesh.position.y+=M*M*(.11+.045*T)*b,E.mesh.position.x+=w*(A===1?.105:.065)*b,E.mesh.rotation.y+=w*(A===2?.32:.19)*b,E.body.rotation.z+=w*.13*b,E.head.rotation.z-=w*.16*b,E.tail.rotation.y+=Ve(l*18+A)*.72*b,u(E,y,.115*b,"dance")}),t[2].mesh.rotation.y+=rn*2*Xs(io(_,.69,.91)))}function d(){let _=t[1],T=_.mesh.position.clone(),b=new D(ne.clamp(T.x*.55,-2.35,2.35),0,6.72);a={age:0,start:T,target:b,startYaw:_.mesh.rotation.y,last:_.mesh.position.clone()},c=0,h=1}function v(_){if(!a)return;let T=t[1],b=a;b.age+=_;let E=b.age,A=T.mesh.position.clone(),y=T.mesh.rotation.y,M,w,U=!1,O=E*24,B=Math.atan2(b.target.x-b.start.x,b.target.z-b.start.z),k=B+rn;if(E<.28){let N=Xs(E/.28);M=b.start,w=ne.lerp(b.startYaw,B,N)}else if(E<1.22){let N=Xs((E-.28)/.94);M=b.start.clone().lerp(b.target,N),w=B,U=!0}else if(E<1.72){M=b.target,w=B;let N=Ve((E-1.22)/.5*rn);T.body.position.y-=N*.065,T.head.rotation.x-=N*.2,T.tail.rotation.y+=Ve(l*19)*.8}else if(E<2.02){let N=Xs((E-1.72)/.3);M=b.target,w=B+rn*N}else if(E<3.12){let N=Xs((E-2.02)/1.1);M=b.target.clone().lerp(b.start,N),w=k,U=!0}else if(E<3.52){let N=Xs((E-3.12)/.4);M=b.start.clone().lerp(A,N),w=ne.lerp(k,y,N)}else{a=null;return}if(T.mesh.position.copy(M),T.mesh.rotation.y=w,U){T.body.position.y+=.025*Ve(O*2),T.body.rotation.x+=.055*Ve(O*2),T.head.rotation.x-=.045*Ve(O*2),T.tail.rotation.y+=Ve(l*17)*.55,u(T,O,.145,"trot");let N=M.distanceTo(b.last);if(c-=N,c<=0){let V=h*.105;f(M.x+tf(w)*V,M.z-Ve(w)*V,w,1.04),h*=-1,c=.27}}b.last.copy(M)}function S(_){for(let T of t){if(!T.shadow)continue;T.shadow.position.x=T.mesh.position.x,T.shadow.position.z=T.mesh.position.z,T.shadow.rotation.z=T.mesh.rotation.y-rn/2;let b=_?ne.clamp(T.mesh.position.y,0,.7):0;T.shadow.scale.set(1.5*(1-b*.24),.75*(1-b*.24),1)}}return{update(_,T,b,E){l=T,m(_);let A=!!a||!!o;if(a&&v(_),o){o.age+=_;let y=o.dance?4:2.45,M=Cv(o.age/y);o.dance?p(M,o.strength):x(M,o.strength),M>=1&&(o=null)}S(A)},shake(_=1,T=!1){let b=ne.clamp(_,0,1);o=b?{age:0,strength:b,dance:!!T}:null,a=null},tap(){o=null,d()},clear(){o=null,a=null,c=0,S(!1);for(let _ of r)e.remove(_.group),_.material.dispose();r.length=0}}}var{sin:qe,cos:si,PI:Tn,max:Tm}=Math,nf=ne.smoothstep;function wm(i,t,e){let s=new ue,r=new Mt,o=new vn(new De(1,8,6),new ni,48);o.name="winter-play",o.frustumCulled=!1,o.visible=!1,i.add(o);let a=[16737877,16768100,7471103,16753883],l=-100,c=!1;function h(u,g,x,p,d,v){s.position.set(g,x,p),s.scale.setScalar(d),s.updateMatrix(),o.setMatrixAt(u,s.matrix),o.setColorAt(u,r.setHex(v))}function f(u,g){let x=u.legs.find(p=>p.front&&p.s>0);x.paw.position.y+=g*.23,x.paw.position.z+=g*.15,x.wrist!==x.paw&&x.wrist.position.copy(x.paw.position),x.knee.position.y+=g*.09,u.head.rotation.z+=g*.24}function m(u,g){let x=(g-l)/(c?3.2:3.9);if(e.position.y=.158,o.visible=x>=0&&x<1,!o.visible)return;let p=nf(x,0,.1)*(1-nf(x,.8,1)),d=x*2*Tn,[v,S,_]=t;if(u===0&&c){let T=x*3%1,b=4*T*(1-T)*(1-x);e.position.y+=2.35*b,e.position.x+=.66*qe(d)*p,_.head.rotation.x-=.86*b,f(_,p*(1-T));for(let E=0;E<48;E++){let A=E*2*Tn/48,y=T*1.52;h(E,e.position.x+y*si(A),.08+qe(Tn*T)*(.22+.12*qe(E)),e.position.z+y*qe(A),.088*(1-T)*p,14680063)}}else if(u===0){v.head.rotation.y+=.55*qe(d*12)*p,v.body.rotation.z+=.13*qe(d*12-.6)*p;for(let{node:b,s:E}of v.ears)b.rotation.z+=E*.51*p*qe(d*12-1);let T=v.mesh.position;for(let b=0;b<48;b++){let E=b/48,A=d*2+E*Tn*3+b%2*Tn,y=.58+E;h(b,T.x+y*si(A),T.y+.25+E*2.7,T.z+y*qe(A),(.09-.05*E)*p,b%2?11132927:16777215)}}else if(u===1&&c){let T=_.mesh.position,b=v.mesh.position;for(let[E,A]of[_,v].entries()){let y=Tm(0,si(d*3+E*Tn))*p;f(A,y),A.head.rotation.x-=(.32+.25*y)*p}for(let E=0;E<48;E++){let A=Math.floor(E/12),y=E%12,M=.5-.5*si(d*1.5+A*Tn/2-y*.032);h(E,ne.lerp(T.x,b.x,M),1.31+b.y*M+M*(1-M)*10,2.1+.36*qe(A),p*(y===0?.215:.09*(1-y/12)),a[A])}}else if(u===1)t.forEach((T,b)=>{let E=.5+.5*si(d*4-b*2*Tn/3),A=T.mesh.position;f(T,E*p);for(let y=0;y<16;y++){let M=d+y*Tn/8,w=.75+.27*E;h(16*b+y,A.x+w*si(M),A.y+.075+.23*E,A.z+w*qe(M),(.05+.065*E)*p,a[b])}});else if(c){for(let T of t)T.head.rotation.y+=.61*qe(d-Tn/2)*p,T.head.rotation.x-=.47*p;for(let T=0;T<48;T++){let b=Tm(0,x-T*.006),E=T/48;h(T,-5.7*si(Tn*b),6.9-3*b+1.24*qe(Tn*b)+.22*E*qe(T),1.9+.3*si(T)*E,p*(T===0?.29:.14*(1-E)),T%2?16768118:16777164)}}else{f(S,p*(.5+.5*qe(d*3)));for(let T of t)T.head.rotation.x-=.4*p;for(let T=0;T<48;T++){let b=T<24,E=Math.floor((T-24)/6),A=2*Tn*T/(b?24:6),y=b?.97*si(A):(E-1.5)*.81+.28*si(A),M=b?.69*qe(A)-.22*si(2*A):1.24-.46*Math.abs(E-1.5)+.37*qe(A),w=nf(x,.004*T,.29+.004*T);h(T,y*w+(1-w)*4.9,5.25+M*w+(1-w)*3,1.52,.109*p*(.9+.2*qe(T+d*2)),b?9699314:16769945)}}o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}return{update:m,trigger(u,g=!1){l=u,c=g},clear(){l=-100}}}var ba=new D;function Wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ba.copy(t),ba[n]=0,ba.normalize();let c=.5*o/(o+a),h=1-ba.angleTo(i)/l;return Math.sign(ba[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Yc=class i extends yn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,m=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new D,p=.5/o;for(let d=0,v=0;d<f.length;d+=3,v+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[d+0]=h.x*Math.sign(l.x)+c.x*r,f[d+1]=h.y*Math.sign(l.y)+c.y*r,f[d+2]=h.z*Math.sign(l.z)+c.z*r,m[d+0]=c.x,m[d+1]=c.y,m[d+2]=c.z,Math.floor(d/g)){case 0:x.set(1,0,0),u[v+0]=Wn(x,c,"z","y",r,n),u[v+1]=1-Wn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-Wn(x,c,"z","y",r,n),u[v+1]=1-Wn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-Wn(x,c,"x","z",r,t),u[v+1]=Wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[v+0]=1-Wn(x,c,"x","z",r,t),u[v+1]=1-Wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[v+0]=1-Wn(x,c,"x","y",r,t),u[v+1]=1-Wn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=Wn(x,c,"x","y",r,t),u[v+1]=1-Wn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Sa=Math.PI,Zc,Rv={};function Em(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Iv(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Li(n);return s.colorSpace=Oe,s.wrapS=s.wrapT=Sr,s.anisotropy=4,s}function Pv(){if(Zc)return Zc;let i=Em(4729);return Zc=Iv(512,256,(t,e,n)=>{t.fillStyle="#bababa",t.fillRect(0,0,e,n),t.lineCap="round";for(let s=0;s<32e3;s++){let r=i()*e,o=i()*(n+36)-36,a=s>=3500,l=a?5+i()*15:13+i()*22,c=l*(.15*Math.sin(r*Sa/64+o*.019)+.13*(i()-.5));t.strokeStyle=i()<.46?"#463f393e":"#ffffff53",t.lineWidth=a?.42+i()*.72:1.9+i()*2.9,t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+c*.22,o+l*.58,r+c,o+l),t.stroke()}}),Zc}function Lv(i,t=!1){let e=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[],f=[],m=[],u=[],x=new Cs;c.push(x);function p(b,E,A,y){let M=new Cs;return M.position.set(E,A,y).sub(b.pivot||new D),M.pivot=new D(E,A,y),b.add(M),M.slot=c.length,c.push(M),M}function d(b,E,A,y,M,w,U,O,B){let k=n.length/3;n.push(b,E,A),s.push(y.r,y.g,y.b),r.push(M,w);let[N,V,I]=U.isBone?[U,U,0]:U;return a.push(N.slot||0,V.slot||0,0,0),l.push(1-I,I,0,0),m.push(O>0?1:O,0,0),f.push(...B||[0,0,0]),k}function v(b,E,A,y,M=18,w=2,U=0,O){let B=n.length/3,k=(E.length-1)*w;if(t&&M>=8){let N=U>0?M+1:M,V=M>=32?4:M>=12?2:1,I=w>1?w:2;for(let G=0;G<k;G+=I){let q=B+G*N,X=B+Math.min(G+I,k)*N;for(let J=0;J<M;J+=V){let rt=J+V<M?J+V:U>0?M:0;e.push(q+J,q+rt,X+rt,q+J,X+rt,X+J)}}}for(let N=0;N<=k;N++){let V=Math.min(E.length-2,Math.floor(N/w)),I=N/w-V,G=E[Math.max(0,V-1)],q=E[V],X=E[V+1],J=E[Math.min(V+2,E.length-1)],[rt,ot,St,Z,$]=q.map((ut,pt)=>.5*(2*ut+I*(X[pt]-G[pt]+I*(2*G[pt]-5*ut+4*X[pt]-J[pt]+I*(3*ut-3*X[pt]+J[pt]-G[pt]))))),at=U>0?M+1:M;for(let ut=0;ut<at;ut++){let pt=2*Math.PI*ut/M,Bt=Math.sin(pt),et=Math.cos(pt),L=b==="z"?[ot+Math.max(Z,2e-4)*et,St+Math.max($,2e-4)*Bt,rt]:[ot+Math.max(Z,2e-4)*et,rt,St-Math.max($,2e-4)*Bt],st=O?.(L,et,Bt,N/k),F=typeof A=="function"?A(...L,et,Bt,N/k):A,j=typeof y=="function"?y(...L,et,Bt,N/k):y,K=F,dt=d(...L,K,ut/M,N/k,j,U,st);if(ut===M){u.push([dt-M,dt]);continue}if(U>0&&h.push([dt,U,b,X[0]<q[0]]),N){let ct=B+(N-1)*at+ut,mt=B+(N-1)*at+(ut+1)%at;o.push(ct,mt,mt+at,ct,mt+at,ct+at)}}}}function S(b,E,A,y,M,w,U,O,B=12){let k=[];for(let N=0;N<=6;N++){let V=Math.PI*N/6;k.push([y-Math.cos(V)*U,E,A,Math.sin(V)*M,Math.sin(V)*w])}v("z",k,O,b,B,1)}function _(b,E,A,y){for(let M=0;M<E;M++)for(let w=0;w<=b;w++){let{p:U,color:O,bind:B}=y(2*w/b-1,M),k=O,N=d(...U,k,.21*w/b,.11*M/(E-1),B,M<2?-1:1);if(M&&w){let V=N-b-2,I=V+1,G=N-1;if(t&&M%2===0&&w%2===0){let q=N-2*(b+1)-2;A?e.push(q,q+2,N,q,N,N-2):e.push(q,N,q+2,q,N-2,N)}A?o.push(V,I,N,V,N,G):o.push(V,N,I,V,G,N)}}}function T(b,E){let A=new fe,y=(N,V,I)=>A.setAttribute(N,new Ht(V,I));y("position",n,3),A.setIndex(o),A.computeVertexNormals(),A.userData.smoothCount=o.length;let M=Array.from(A.attributes.normal.array),w=Em(E),U=new D,O=new D,B=new D;for(let[N,V]of u)U.fromArray(M,N*3).add(O.fromArray(M,V*3)).normalize(),U.toArray(M,N*3),U.toArray(M,V*3);for(let[N,V,I,G]of h){if(w()>.64)continue;let q=N*3,X=N*4,J=n[q],rt=n[q+1],ot=n[q+2],St=I==="z"&&ot>.5&&rt>.765;if(St&&Math.abs(Math.abs(J)-.073)<.036&&Math.abs(rt-.955)<.023)continue;U.fromArray(M,q),G&&U.negate(),O.set((w()-.5)*.24+(St?J*4:0),St&&rt>.99?.42:I==="y"?-.95:-.56,I==="y"?-.18:-.86),O.addScaledVector(U,-U.dot(O)).normalize(),B.crossVectors(U,O).normalize();let Z=V*(.4+w()*.66),$=Z*(.1+w()*.09),at=n.length/3;O.multiplyScalar(Z*.88).addScaledVector(U,Z*(.21+w()*.22));for(let ut=-1;ut<=1;ut++){let pt=ut===0,Bt=pt?O:B,et=pt?1:ut*$;n.push(J+et*Bt.x,rt+et*Bt.y,ot+et*Bt.z),M.push(U.x,U.y,U.z),m.push(1,ut,pt?1:0);let L=pt?1.26:.85;s.push(s[q]*L,s[q+1]*L,s[q+2]*L),r.push(r[N*2]+ut*.014,r[N*2+1]-(pt?.064:0)),f.push(...f.slice(q,q+3)),a.push(...a.slice(X,X+4)),l.push(...l.slice(X,X+4))}o.push(at,at+1,at+2)}y("coatSurface",m,3),y("position",n,3),y("normal",M,3),y("color",s,3),y("uv",r,2),y("portrait",f,3),A.setIndex(o),A.setAttribute("skinIndex",new As(a,4)),y("skinWeight",l,4),t&&(A.userData.far=e);let k=new Go(A,b);return k.add(x),k.bind(new Wo(c)),k.boundingSphere=new cn(new D(0,.69,0),1.52),k.receiveShadow=!0,k}return{root:x,joint:p,loft:v,ell:S,lidStrip:_,finish:T}}function Dv(i,t,e){let{joint:n,loft:s,ell:r}=i,{width:o,nose:a,type:l,hair:c,ear:h,face:f,projection:m,tip:u,pale:g,black:x}=t,p=I=>new Mt(I),d=p(1512726),v=p(592138),S=p(16447469),_=.928,T=.441,b=l==="charlie"||l==="milly"||t.marks.includes("beard"),A=[[-.186,-.017,.005,.006],[-.161,-.005,.086,.099],[-.107,.002,.134,.137],[-.05,.006,.154,.15],[.016,.004,.157,.148],[.063,0,.148,.135],[.098,-.006,.136,.109],[.125,-.014,.117,.091],[.143,-.019,.103,.078],[.157,-.025,.094,.069],[.182,-.034,.083,.061],[a*.73,-.046,.077,.055],[a*.87,-.056,.079,.059],[a*.958,-.055,.066,.059],[a+.001,-.054,.044,.045],[a+.009,-.055,.002,.002]].map(([I,G,q,X])=>[T+I,0,_+G,q*o,X]);s("z",A,(I,G,q)=>f(I/o,G-_,q-T),e,t.marks.includes("tanPoints")?40:36,3,b?.034:c*.48,I=>{let G=I[0]/o,q=I[1]-_,X=I[2]-T,J=Math.exp(-((X-.137)**2)/.0011-(q-.028)**2/.0011);return b&&(I[1]+=.019*Math.exp(-((Math.abs(G)-.071)**2)/.0016-(q-.062)**2/7e-4)),I[2]-=J*.011*Math.exp(-((Math.abs(G)-.073)**2)/65e-5),m(G,q,X)});let y=n(e,0,_-.085,T+.096),M=t.marks.includes("tanPoints")?p(14273465):x?t.tan:l==="pirate"?p(10194049):g,w=(I,G,q,X)=>[T+I,0,_+q,G*o,X],U=[w(.056,.026,-.086,.026),w(.114,.09,-.093,.052),w(.168,.077,-.114,.039),w(a*.81,.062,-.122,.027),w(a*.937,.049,-.12,.025),w(a*.97,.006,-.119,.005)];s("z",U,(I,G,q)=>G>_-.122?d:M,y,18,2,b?.04:.009),s("z",[w(.117,.017,-.082,.011),w(.165,.079,-.09,.023),w(a*.86,.067,-.104,.022),w(a,.026,-.093,.016)],p(t.motion?2168858:3481121),e,16,2),t.motion&&s("z",[w(.117,.052,-.079,.024),w(.166,.062,-.09,.021),w(a*.65,.05,-.099,.02),w(a*.794,.023,-.102,.015),w(a*.84,.002,-.103,.01)],(I,G,q,X,J)=>p(2693404).multiplyScalar(.69+.19*J+.12*Math.abs(X)),(I,G,q,X,J)=>[e,y,.5-.5*J],12,1);let O=n(y,0,_-.093,T+.146),B=t.motion?flexTongue(n,O,a):O,k=l==="johnny"||l==="judy"?.054:l==="mars"?.048:l==="justin"?.038:b?.028:.024;s("z",[w(.125,.021,-.085,.009),w(.189,.051,-.088,.015),w(a*.88,.049,-.092,.014),w(a+.006,.046,-.104,.012),w(a+k+.005,.042,-.118-k*.24,.013),w(a+k+.009,.029,-.134-k*.35,.009),w(a+k+.01,.001,-.142-k*.37,.001)],(I,G,q,X,J,rt)=>{let ot=t.motion?.21+.89*ne.smoothstep(rt,.29,.82):.54+.52*rt;return p(13138051).multiplyScalar(ot*(1-.24*Math.exp(-X*X*65)+.13*J))},B,20,3,-1,(I,G,q,X)=>{t.motion||(I[0]+=(l==="judy"?.036:l==="mars"?.022:l==="justin"?-.009:.004)*X*X),I[1]+=.008*G*G*X+.006*G*X,I[2]-=.003*Math.exp(-G*G*38)}),s("z",[w(a-.044,.014,-.014,.01),w(a-.027,.041,-.022,.027),w(a-.004,.046,-.023,.031),w(a+.017,.041,-.024,.028),w(a+.024,.022,-.021,.021),w(a+.026,.001,-.026,.002)],(I,G,q)=>{if(l==="simon"){let X=1-ne.smoothstep(Math.abs(I+.004)+.15*Math.abs(G-_),.016,.046);return p(5652029).lerp(p(13864841),X)}if(l==="belyash"){let X=Math.max(0,1-Math.abs(I)*21+.15*Math.sin(245*I+180*G));return p(4733497).lerp(p(13340034),X*(G>_-.032?.9:.35))}return t.look?p(t.look.nose).multiplyScalar(G>_-.012?1.54:.83):G>_-.012?p(4407105):p(2367779)},e,22,2,-1,(I,G,q)=>{I[0]*=1+.22*q,I[2]-=.003*Math.exp(-G*G*70)*Math.max(0,-q)});let N=[],V=[];for(let I of[-1,1]){r(e,I*.024,_-.022,T+a+.022,.011,.007,.0045,v),r(e,I*.024,_-.014,T+a+.022,.01,.0015,.002,p(5722712));let G=I*.073*o,q=n(e,G,_+.027,T+.129),X=l==="ice"||l==="sanni",J=l==="pirate"&&I===-1;if(N.push({eye:q,pirate:J}),t.look&&Am[l])Uv(i,t,N.at(-1),I,G,_,T);else if(J)s("z",[[T+.123,G,_+.027,.033,.004],[T+.14,G,_+.026,.028,.003],[T+.148,G,_+.027,.014,.002]],d,e,14,1,0,(et,L)=>{et[1]+=.008*L*L,et[2]-=.011*L*I});else{let et=n(q,G,_+.027,T+.147);N.at(-1).pupilBone=et;let L=t.look?p(t.look.iris):p(X?10077142:l==="mars"||l==="justin"?10050341:b?5781811:7685418),st=t.look?.0082:X?.0068:.0091,F=[[.118,.034,.023],[.133,.031,.019],[.141,.026,.016],[.14,.023,.014],[.145,.017,.0135],[.147,.0146,.013],[.149,.0128,.012],[.151,st+8e-4,st+8e-4],[.1515,st,st],[.153,2e-4,2e-4]];s("z",F.map(([j,K,dt])=>[T+j,G,_+.027,K,dt]),(j,K,dt,ct,mt,Yt)=>{let Vt=Math.round(Yt*(F.length-1));return Vt===0?f(j/o,K-_,dt-T):Vt===1?d.clone().lerp(f(j/o,K-_,dt-T),.23):Vt===2?mt<0?p(4536113):v:Vt<6?p(2169114):Vt<8?L.clone().multiplyScalar((.81-.43*mt+.17*Math.sin(ct*32+mt*19))*(Vt===6?1:.64)):v.clone().lerp(p(3225152),Math.max(0,mt)*.52)},(j,K,dt,ct,mt,Yt)=>[q,et,ne.smoothstep(Yt,.38,.77)],26,1,-1,(j,K,dt,ct)=>{let mt=Math.max(0,1-ct*2);j[1]+=(j[0]-G)*I*(t.look?.19:.13)-.005*dt*Math.abs(K)*mt,t.look&&(j[2]+=.0048,j[1]+=.0013*dt),j[2]-=(j[0]-G)*I*.44}),r(et,G-.004,_+.032,T+.153+I*.0018,.0032,.0026,.0014,S,8),r(et,G+.006,_+.025,T+.152-I*.0026,.0014,.001,9e-4,p(11844801),6)}for(let[et,L]of[[.72,.224],[.84,.244],[.69,.258],[.86,.268]])r(e,I*et*.084*o,_-.064+(L-.24)*.29,T+L*(a/.317),.0025,.0029,.003,p(3615781),6);if(t.look){let et=p(12167312);s("y",[[_-.119,I*.051,T+a-.063,5e-4,.001],[_-.11,I*.054,T+a-.064,.004,.004],[_-.093,I*.054,T+a-.069,.006,.007]],et,e,8,2);for(let L=0;L<5;L++){let st=_-.061-.003*L,F=T+a-.06+.004*L;s("z",[[F-.077,I*(.133-.004*L)*o,st+.023-.01*L,1e-4,1e-4],[F-.025,I*.097*o,st+.007-.004*L,37e-5,37e-5],[F,I*.058*o,st,55e-5,55e-5]],p(L%2?5654847:14274243),e,5,2)}}let rt=n(e,I*.107*o,_+.085,T-.052),ot=h==="prick"||(t.marks.includes("odd")||!t.look&&l==="justin")&&(l==="bublik"?I<0:I>0),St=h==="drop",Z=h==="rose",$=t.motion?l==="skay"?n(rt,I*.178*o,_+.186,T-.058):flexEar(n,rt,I,ot):null;V.push({node:rt,s:I,foldBone:$,pointed:ot}),l==="skay"&&$&&I>0&&r($,.169*o,_+.177,T-.008,.024,.007,.015,p(14987835),8);let at=$?(et,L,st,F,j,K)=>[rt,$,ne.smoothstep(K,.55,.84)]:rt,ut=St?l==="mars"?1:b?.91:.81:Z?.385:l==="ginger"?.38:.5,pt=ot?[[.044,.109,-.061,.049,.036],[.083,.113,-.054,.063,.042],[.132,.128,-.053,.06,.034],[.204,.147,-.058,.039,.023],[.259,.162,-.063,.014,.01],[.274,.164,-.062,.002,.002]]:[[.071,.088,-.055,.047,.046],[.125,.115,-.044,.051,.056],[.145,.135,-.026,.041,.046],[.132,Z?.158:.157,-.012,.037,.058],[.128-ut*.088,Z?.173:.177,.006,.038,.077],[.128-ut*.178,Z?.183:.18,.025,.031,.067],[.128-ut*.224,Z?.188:.168,.054,.021,.043],[.128-ut*.241,Z?.193:.157,.078,.003,.006]],Bt=l==="stanley"&&t.look?[[.058,.096,-.055,.046,.039],[.102,.122,-.048,.065,.037],[.151,.141,-.045,.061,.033],[.186,.146,-.04,.056,.028],[.195,.149,-.041,.047,.019],[.199,.148,-.043,.035,.005]]:(l==="skay"||l==="shannon")&&t.look?[[.044,.106,-.061,.05,.04],[.099,.123,-.047,.07,.046],[.164,.132,-.051,.059,.034],[.23,.14,-.045,.056,.037],[.256,.151,-.049,.045,.03],[.251,.163,-.045,.03,.021],[.231,.17,-.035,.007,.006]]:t.marks.includes("wideEars")?[[.046,.107,-.048,.052,.044],[.1,.108,-.049,.069,.046],[.15,.122,-.056,.058,.04],[.211,.137,-.059,.037,.026],[.235,.145,-.057,.022,.017],[.243,.151,-.053,.004,.004]]:l==="belyash"?pt.map(([et,L,st,F,j])=>[.07+(et-.07)*.77,.09+(L-.09)*.75,-.055+(st+.055)*.69,F*.82,j*.72]):pt;s("y",Bt.map(([et,L,st,F,j])=>[_+et*(l==="klepa"?.64:l==="mila"?.72:l==="kira"?1.09:1),I*L*o*(l==="klepa"||l==="mila"?1.23:1),T+st,F,j]),(et,L,st,F,j,K)=>{if(ot&&j<0){let dt=Math.max(0,1-1.6*F*F)*Math.sin(Sa*K),ct=p(l==="alma"?6570546:5584693).lerp(g,.26*Math.abs(F));if(t.marks.includes("wideEars")||l==="skay"){let mt=p(l==="skay"?5786439:9797998);return u.clone().lerp(mt,dt*(1-.64*K)*(.77+.21*Math.sin(17*F+10*K)))}return u.clone().lerp(ct,dt)}return!ot&&K>.44&&j<-.4?u.clone().lerp(t.tan,l==="justin"?.41:.19).multiplyScalar(.82+.34*F*I+.22*Math.cos(8*F+4*K)):u.clone().multiplyScalar(.78+.36*K)},at,18,3,c*(b?.79:.54),(et,L,st,F)=>{if(t.marks.includes("wideEars")&&(et[0]+=I*.099*F,et[1]+=(I>0?.033:.041)*F),t.look){let j=t.look;if(et[0]=I*.107*o+(et[0]-I*.107*o)*j.earW+I*.15*(j.earSpread-1)*F,et[1]=_+.083+(et[1]-_-.083)*j.earH,l==="shannon"){let K=ne.smoothstep(F,.49,1);et[0]+=I*.022*K,et[1]-=(I<0?.038:.021)*K,et[2]+=.062*K}if(l==="ember"&&I>0&&(et[0]+=.046*F,et[1]-=.028*F),l==="judy"&&(et[1]-=.022*F,et[2]-=.104*F,et[0]-=I*.021*F),l==="gladiolus"&&(et[1]+=.019*F,et[0]-=I*.021*F,et[2]-=.035*F),l==="shannon"&&(et[0]+=I*.013*F,et[2]+=.021*F),l==="michael"&&(et[1]-=I*.019*F,et[0]+=I*.019*F),l==="bublik"&&I>0&&(et[1]+=.024*F,et[0]+=.02*F),(l==="lilu"||l==="umka"||l==="michael")&&(et[0]+=I*.062*F),l==="stanley"){let K=ne.smoothstep(F,.49,1);et[0]-=I*.019*F,et[1]+=K*(I<0?.042+.022*L:.016+.014*L-.026*Math.exp(-32*(L-.14)**2)),et[2]+=.022*K}if(l==="rudik"&&(et[0]+=I*.052*F,et[1]-=.03*F),l==="adel"&&(et[0]-=I*.019*F,et[2]+=.021*F),l==="veterok"&&I<0){let K=ne.smoothstep(F,.6,1);et[1]-=.044*K,et[2]+=.056*K}if(l==="dimon"&&(et[0]+=I*.023*F,et[1]+=(I<0?.041:.026)*F+.019*Math.sin(Math.PI*F),et[2]-=.034*F),l==="milly"&&(et[0]-=I*.018*F,et[1]+=(I<0?.009:-.026)*F,et[2]-=.048*F),l==="freesia"&&(et[0]-=I*.009*F,et[1]+=.024*F,et[2]+=.021*F),l==="roy"&&(et[1]-=(I<0?.016:.029)*F),l==="tolik"&&(et[0]-=I*.027*F,et[1]+=.024*F),l==="belyash"&&(et[0]+=I*(I>0?.041:.009)*F,et[1]-=(I>0?.013:.056)*F),l==="justin"&&(et[1]-=I*.028*F+.012,et[2]+=.022*F,et[0]+=I*(I<0?.003:-.044)*F,et[1]+=(I<0?.044:.011)*F,et[2]+=(I>0?.022:-.04)*F),l==="alfa"&&(et[1]+=(I<0?.019:.031)*F),l==="leya"&&(et[2]-=.115*F,et[0]-=I*.016*F),l==="alya"&&(et[0]+=I*.022*F,et[1]-=(I>0?.015:.004)*F,et[2]-=.055*F),l==="alma"&&(et[1]+=I*.009*F),l==="ginger"&&(et[0]+=I*(I<0?.045:.008)*F,et[1]+=(I<0?.039:-.019)*F+.022*Math.sin(Math.PI*F),et[2]+=(I<0?-.018:.008)*F),l==="fiona"&&(et[0]+=I*.035*F,et[1]+=(.049-.013*I)*F-.028*Math.sin(Math.PI*F)),l==="klepa"&&(et[0]+=I*.025*F),(l==="klepa"||l==="mila")&&(et[1]+=.032*F,et[0]+=I*.022*F),l==="skay"){let K=ne.smoothstep(F,.62,1);et[0]+=I*(.026*K+.005*F),et[1]-=(I>0?.011:.022)*K+(I>0?0:.011*F),et[2]+=.066*K}}ot?(et[0]-=I*.024*F,et[1]-=.028*F,et[2]-=.018*Math.max(0,-st)*(1-L*L)):(et[1]+=.011*I*F-.016*L*I+(Z?.014:0)*Math.sin(F*Sa),et[2]+=.009*Math.cos(L*4+I*F*3)*Math.sin(F*Sa)+.022*Math.sin(F*Sa)*L*I+.038*F*(Z?1:.4),et[0]-=I*.012*F*F)})}return{ears:V,eyes:N,jaw:y,tongue:O}}var Am={vincent:[.79,.16,.0084,4.87,.76],shannon:[1.06,.12,.0093,3.94,.98],ember:[.9,.24,.008,5.16,.71],gladiolus:[.89,.16,.0082,4.56,.69],johnny:[.73,.19,.0078,3.76,1],bublik:[.87,.17,.0082,4.24,.91],lilu:[1.02,.08,.009,3.62,.92],judy:[.83,.14,.0085,4.18,.88],umka:[.93,.19,.0081,4.63,.69],michael:[1.04,.1,.0095,5.02,.78],justin:[.97,.14,.0081,4.12,.91],belyash:[.96,.11,.0094,4.46,.76],alfa:[.84,.16,.0083,3.83,.97],leya:[1.06,.08,.0095,4.34,.72],klepa:[.99,.13,.0087,4.03,.88],alya:[1.01,.12,.0082,5.08,.65],skay:[.94,.18,.0084,4.94,.61],fiona:[1.02,.15,.0091,3.69,.99],sanni:[.88,.23,.0077,4.71,.74],ginger:[.81,.19,.008,4.52,.81],mars:[.82,.17,.0081,4.78,.79],alma:[.75,.18,.008,4.39,.7],charlie:[.94,.11,.009,3.81,.95],stanley:[.84,.15,.0087,4.12,.86],simon:[.97,.09,.0083,4.43,.78],freesia:[.91,.18,.0082,4.36,.81],gelya:[.77,.14,.0086,4.91,.66],milly:[1.05,.09,.0091,3.68,.97],adel:[.86,.21,.0091,4.07,.94],dimon:[.95,.13,.0079,3.97,.91],veterok:[.85,.23,.0084,4.62,.75],rudik:[.82,.17,.0082,4.54,.79],roy:[.93,.12,.0089,5.29,.59],tolik:[1.03,.07,.0094,3.56,1]};function Uv(i,t,e,n,s,r,o,a){let{joint:l,loft:c,ell:h,lidStrip:f}=i,{eye:m}=e,[u,g,x,p,d]=Am[t.type],v=m.pivot.y,S=t.look?.eyes??1,_=new Mt(a?.iris??t.look.iris),T=a?.mask??((w,U,O)=>t.face(w/t.width,U,O)),b=l(m,s,v,o+.151),E=l(m,s,v,o+.155),A=l(m,s,v,o+.155);E.name="upperLid",A.name="lowerLid",b.name="pupil",Object.assign(e,{pupilBone:b,upper:E,lower:A,period:p,scan:d,s:n,scale:S,height:u});let y=[[.118,.033,.022],[.137,.029,.019],[.144,.023,.014],[.148,.016,.014],[.15,.0138,.0138],[.151,.0126,.0126],[.152,x+7e-4,x+7e-4],[.1523,x,x],[.153,2e-4,2e-4]];c("z",y.map(([w,U,O])=>[o+w,s,v,U,O]),(w,U,O,B,k,N)=>{let V=Math.round(N*8);if(!V)return T(w,U-r,O-o);if(V<4)return new Mt(V===1?2169882:1512983);if(V===4)return _.clone().multiplyScalar(.25);if(V<7){let I=Math.atan2(k,B),G=1+.14*Math.sin(9*I)+.075*Math.cos(11*I+.7);return _.clone().multiplyScalar(G*(.82-.38*k)*(V===5?1:.74))}return new Mt(526089).lerp(new Mt(3160644),.33*Math.max(0,k))},(w,U,O,B,k,N)=>[m,b,ne.smoothstep(N,.29,.51)],24,1,-1,(w,U,O,B)=>{let k=1-ne.smoothstep(B,.25,.5);w[1]+=k*((w[0]-s)*n*g*.68-.004*O*Math.abs(U)),w[2]-=(w[0]-s)*n*.44+.012*(1-ne.smoothstep(B,.125,.29))*ne.smoothstep(U*n,.6,.98)});let M=o+(t.look?0:.0058);h(m,s-.0046,v+.0053,M+.1485+n*.002,.0028,.00175,.001,new Mt(13228515),8),h(m,s+.004,v-.005,M+.1475-n*.0018,.00145,75e-5,65e-5,new Mt(8814452),6);for(let w of[1,-1]){let U=w>0?E:A,O=w>0?.014:.01;f(12,5,w>0,(B,k)=>{let N=Math.max(0,1-B*B)**.81,V=s+B*(.023+.0024*k),I=v+(V-s)*n*g*.68+w*N*(O*u+[0,.0016,.0036,.008,.016][k]),G=o+[.156,.157,.156,.154,.117][k]-.008*B*B-(V-s)*n*.44,q=T(V,I-r,G-o).clone();t.look?.paint(V,I-r,G-o,"face",q,ne.smoothstep,(J,rt)=>Math.exp(-J*J-rt*rt));let X=k<2?new Mt(w<0&&k===0?7492938:1446932):q.multiplyScalar([0,0,.32,.72,1][k]);return{p:[V,I,G],color:X,bind:[m,U,N*[1,.99,.9,.51,0][k]]}})}}var Nv={red:[10634776,13461545,16106884,8532239,.037,"fold",.32,1,1],black:[1513241,2434344,3552314,1184277,.023,"fold",.31,1,1],belyash:[15263193,16184299,16776436,12562072,.034,"fold",.324,1.02,1.06],leya:[13479300,15655369,16775402,14137232,.038,"rose",.346,.94,.96],mila:[8611407,12884332,15785920,6767916,.033,"prick",.305,.97,1],alfa:[1513241,2499111,13815759,1446938,.009,"drop",.335,1.09,1.14],kira:[1644573,2433831,16051938,1512732,.019,"prick",.276,.96,.93],klepa:[1513244,11695432,15323826,1907488,.021,"prick",.287,.97,1.01],alya:[3549734,12749650,14204047,8607289,.018,"prick",.311,.97,.94],skay:[1052948,2105638,3684412,1250072,.026,"fold",.318,1,.98],fiona:[4798251,12484162,15850170,8671279,.012,"drop",.34,.89,.86],sanni:[2368556,7892839,16643815,4471096,.043,"prick",.306,1.04,1.09],ginger:[10903593,13602377,15187586,12019242,.014,"fold",.277,.91,.92],mars:[1513241,2631207,14998986,1907482,.013,"drop",.32,1.04,1.02],pirate:[4270880,10775362,14337704,4598559,.016,"rose",.318,1,.97],alma:[2500395,12159317,15918539,11567953,.041,"prick",.33,1.01,1.14],charlie:[1381914,2961460,4803147,2039845,.049,"drop",.297,1.09,1.08],tolik:[1381913,2565931,4341305,1645085,.012,"drop",.345,1.03,1.13],justin:[2434865,11634268,15785149,6841957,.032,"fold",.307,1.07,1.15],honey:[9194020,11893573,15783084,6042658,.021,"drop",.342,1.07,1.12],snow:[15129798,15984592,16774881,5255717,.032,"drop",.304,.96,.98],ice:[3552567,9341316,16247768,2631206,.031,"prick",.31,1,.95],pepper:[3420723,9206889,15590349,4077362,.022,"fold",.295,.96,.98],brindle:[3745567,9986108,14069125,3153689,.02,"rose",.334,.97,1],fawn:[11301961,13608052,15982526,6965301,.025,"prick",.317,.91,.93],soot:[2499880,4736065,13418922,2565157,.032,"fold",.312,1.05,1.03],sable:[3484713,10188630,14862227,3417634,.036,"prick",.339,.97,.99]};function Fv(i,t){let e=i.portrait,n=e?.[3]||i.type||(i===jumper?"pepper":i.ground?"snow":i.i<0?"honey":i.i===3?"ice":["brindle","soot","fawn","sable","pepper"][t%5]),[s,r,o,a,l,c,h,f,m]=Nv[n],{colors:u=[s,r,o,a],hair:g=l,ear:x=c,nose:p=h,width:d=f,marks:v=[]}=i.look||{},[S,_,T,b]=u,E=q=>new Mt(q),A=(q,X,J)=>q.clone().lerp(X,Math.min(1,Math.max(0,J))),y=(q,X,J)=>ne.smoothstep(q,X,J),M=E(S),w=E(_),U=E(T),O=E(b),B=E(2629918),k=v.includes("tanPoints")?E(15655114):null,N=["black","charlie","tolik","mars","kira","skay","alfa","adel","milly"].includes(n);function V(q,X,J,rt,ot){let St=.014*Math.sin(47*q+13*X)*Math.sin(68*J)+.007*Math.cos(52*X+58*q),Z=n==="justin"||n==="sable"||n==="alma"||n==="pepper",$=A(w,M,y(X+St,(Z?.49:.65)+.16*J,(Z?.64:.84)+.13*J));if(n==="justin"&&J>.1&&($=A($,M,y(X,.32,.54))),n==="klepa")return A(M,w,Math.max(1-y(X,.32,.49),y(J,.38,.46)*(1-y(X,.6,.77))));if(n==="alfa"||n==="kira"){let at=n==="alfa"?.072:.049;return A($,U,(1-y(Math.abs(q)+St,at*.35,at))*y(J,.348,.451)*(1-y(X,.73,.86)))}if((n==="alya"||n==="mila"||n==="fiona")&&($=A(w,M,y(X+St,.57,.765)*(1-y(J,.19,.4)))),n==="sanni"&&($=A(U,M,y(X+St,.43,.69)*(1-y(J,.24,.43)))),n==="brindle"&&($=A($,M,.24+.19*Math.sin(75*J+24*X+5*Math.sin(11*X)))),n==="alma"&&($=A($,M,(1-y(J,.27,.39))*y(X+St*.9,.422,.542))),n==="mars"){let at=.09+.04*Math.cos(36*X)+.018*Math.cos(64*q)-Math.abs(q-.014);return A($,U,y(at+St,-.007,.019)*y(J,.34,.45)*(1-y(X,.81,.88)))}if(n==="pirate"){let at=1-y(Math.abs(q-.015)+St,.022,.103);return A($,U,at*y(J,.38,.48)*(1-y(X,.72,.84)))}if(n==="justin")return A($,U,(1-y(X+St,.346,.438))*.91);if(v.includes("bib")&&($=A($,U,y(J,.28,.434)*(1-y(Math.abs(q),.054,.155)))),v.includes("star")){let at=1-y(Math.abs(q+.009+St*.46),.007,.029+.024*(1-y(X,.56,.63)));$=A($,E(16249319),at*y(J,.365,.436)*y(X,.46,.535)*(1-y(X,.665,.72)))}return v.includes("tan")&&($=A($,U,1-y(X+St,.24,.44))),N||($=A($,U,Math.max(1-y(X+St,.34,.49),y(J+St,.32,.46)*(1-y(Math.abs(q),.025,.165))))),$}function I(q,X,J){let rt=Math.abs(q),ot=A(w,M,y(X+.032*Math.sin(q*14),.02,.16));if((n==="justin"||n==="alma"||n==="ice"||n==="pepper")&&(ot=A(ot,U,Math.max((1-y(X,-.075,.012))*y(rt,.025,.085),1-y(rt,.012,.052))),ot=A(ot,M,y(X,.025,.125)*y(rt,.015,.11))),n==="kira"&&(ot=A(ot,U,(1-y(rt,.004,.042))*(1-y(X,-.04,.024)))),n==="klepa"&&(ot=A(M,w,Math.max(1-y(X,-.065,.001),1-y(Math.hypot(rt-.052,X-.075),.016,.031)))),(n==="alya"||n==="fiona")&&(ot=A(w,M,y(rt,.09,.157)*.68)),(n==="ice"||n==="sanni")&&(ot=A(ot,U,.82*(1-y(Math.hypot(rt-.071,X-.042),.028,.07))),ot=A(ot,O,y(rt,.111,.149)*.82)),n==="sanni"&&(ot=A(ot,U,Math.max(1-y(rt,.018,.052),1-y(X,-.02,.04)))),n==="alma"&&(ot=A(ot,w,y(X,.04,.109)*.68)),n==="snow"&&(ot=A(ot,O,y(rt,.065,.132)*y(X,-.075,.024))),(n==="pirate"||n==="brindle"||n==="sable"||n==="pepper")&&(ot=A(ot,B,y(J,.09,.235))),!N&&n!=="pirate"&&(ot=A(ot,U,(1-y(X,-.102,-.043))*.8)),v.includes("mask")&&(ot=A(ot,B,y(J,.09,.19))),v.includes("cap")&&(ot=A(ot,O,y(X,-.045,.085))),v.includes("brows")&&(ot=A(ot,U,1-y(Math.hypot(rt-.074,X-.069),.013,.033))),k){let Z=1-y(Math.hypot((rt-.041)/.023,(X-.062)/.022),.39,1),$=y(rt,.03,.063)*(1-y(X,-.064,-.012))*y(J,-.016,.075);ot=A(ot,U,Math.max(Z*y(J,.066,.115),$)),ot=A(ot,k,$*(1-y(J,.19,.305))),ot=A(ot,M,(1-y(rt,.027,.059))*y(J,.09,.19)*y(X,-.101,-.048)),ot=A(ot,k,(1-y(X,-.115,-.072))*y(J,.06,.169))}v.includes("blaze")&&(ot=A(ot,U,1-y(rt,.013,.043))),v.includes("grey")&&(ot=A(ot,E(12236208),y(J,.09,.21)*.93)),v.includes("tan")&&(ot=A(ot,U,(1-y(X,-.08,-.013))*.76));let St=Math.hypot((rt-.073)/.055,(X-.027)/.038);return ot=A(ot,B,.68*(1-y(St,.42,1.26))*y(J,.035,.115)),ot}function G(q,X,J){if(!e)return;let[rt,ot,St,Z,$,at,ut,pt]=e[4],Bt=q/.146,et=(.026-X)/.083,L=y(J,.137,p),st=ut-(St+$)*.5,F=pt-(at+Z)*.5,j=(St+$)*.5+Bt*($-St)+st*L,K=(Z+at)*.5+Bt*(at-Z)+Math.max(0,et)*F*.46+Math.min(0,et)*($-St)*(n==="charlie"?.68:.49)+F*.54*L,dt=Math.hypot((Math.abs(q)-.073)/.033,(X-.027)/.019),ct=(n==="mars"?1-.8*y(J,.19,.28):1)*y(dt,.91,1.69)*(1-y(Math.abs(q),.101,.15))*y(X,-.097,-.04)*(1-y(X,.084,.144))*y(J,.035,.115);return[j/rt,1-K/ot,ct]}return{type:n,marks:v,portrait:e,dark:M,tan:w,pale:U,tip:O,hair:g,ear:x,nose:p,width:d,build:m,coat:V,face:I,projection:G,black:N}}function Ov(i){let t=i.portrait,e=new Ls({vertexColors:!0,side:un,map:Pv(),specular:3420728,shininess:28}),n=t&&new Be(Rv["dog"+t[2]]);return n&&(n.colorSpace=Oe,n.needsUpdate=!0),e.onBeforeCompile=s=>{n&&(s.uniforms.picture={value:n});let r=`varying vec3 dogUV; varying vec3 coatData;
`;s.vertexShader="attribute vec3 portrait; attribute vec3 coatSurface;"+r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 dogUV=portrait;coatData=coatSurface;`);let o=i.type==="mila"?.18:i.type==="belyash"?.4:.92,a=n?"diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(picture,dogUV.xy).rgb*1.08,dogUV.z*"+o+");":"";s.fragmentShader=r+(n?`uniform sampler2D picture;
`:"")+s.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`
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
   `)},e.customProgramCacheKey=()=>n?"dog-portrait":"dog-coat",e}var Bv={johnny:[[.39,.68,.054],[.49,.73,.079],[.58,.837,.078],[.649,.943,.072],[.65,1.016,.057],[.607,1.067,.041],[.525,1.097,.004]],vincent:[[.39,.68,.054],[.49,.665,.07],[.59,.609,.078],[.69,.559,.081],[.78,.53,.071],[.84,.564,.05],[.862,.61,.006]],bublik:[[.39,.68,.048],[.49,.694,.055],[.59,.753,.054],[.65,.85,.047],[.657,.945,.036],[.62,1,.022],[.565,1.052,.003]],lilu:[[.39,.68,.05],[.49,.681,.056],[.59,.629,.053],[.69,.575,.047],[.76,.531,.04],[.823,.53,.023],[.853,.559,.004]],judy:[[.39,.68,.053],[.49,.723,.062],[.6,.79,.055],[.71,.853,.045],[.77,.911,.037],[.817,.98,.024],[.792,1.043,.003]],umka:[[.39,.68,.065],[.49,.698,.077],[.59,.695,.073],[.69,.69,.067],[.76,.715,.052],[.81,.764,.034],[.827,.842,.004]],michael:[[.39,.68,.048],[.49,.71,.051],[.59,.78,.05],[.666,.872,.044],[.712,.968,.032],[.722,1.05,.023],[.69,1.1,.003]],gladiolus:[[.39,.68,.059],[.49,.708,.07],[.6,.781,.07],[.68,.862,.062],[.72,.954,.054],[.711,1.03,.041],[.65,1.1,.003]],stanley:[[.39,.68,.054],[.49,.666,.06],[.59,.609,.056],[.69,.559,.048],[.78,.57,.036],[.83,.642,.026],[.819,.724,.004]],simon:[[.39,.68,.054],[.485,.711,.069],[.583,.765,.068],[.66,.86,.06],[.671,.95,.054],[.62,1.04,.04],[.553,1.072,.004]],milly:[[.39,.68,.057],[.49,.724,.066],[.59,.763,.066],[.671,.799,.062],[.737,.867,.052],[.765,.947,.039],[.742,1.046,.005]],veterok:[[.39,.68,.053],[.498,.738,.06],[.576,.79,.06],[.629,.875,.054],[.628,.981,.05],[.574,1.052,.034],[.488,1.087,.004]],adel:[[.39,.68,.044],[.49,.665,.038],[.59,.641,.03],[.68,.632,.026],[.754,.654,.02],[.816,.708,.012],[.844,.763,.003]],dimon:[[.39,.68,.05],[.49,.666,.048],[.582,.621,.041],[.657,.59,.032],[.734,.573,.026],[.793,.58,.016],[.844,.614,.003]],rudik:[[.39,.68,.049],[.483,.636,.055],[.555,.542,.047],[.613,.445,.038],[.696,.393,.031],[.781,.387,.022],[.835,.414,.003]]};function Cm(i,t=0){let n=Fv(i,t),s=Lv(n.look,!1),{root:r,joint:o,ell:a,loft:l}=s,{type:c,build:h,hair:f,dark:m,pale:u,tan:g,coat:x}=n,p=o(r,0,.59,-.302),d=o(p,0,.928,.441),{ears:v,eyes:S,jaw:_,tongue:T}=Dv(s,n,d),b=n.motion?buildBreathing(n,o,p,v,_,T):null;i.mouthAnchor=new ue,i.mouthAnchor.position.set(0,-.123,n.nose*.965),d.add(i.mouthAnchor);let E=(V,I,G)=>ne.smoothstep(V,I,G);l("z",(c==="tolik"?[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.581,.161,.201],[-.132,.58,.158,.207],[-.027,.58,.169,.212],[.081,.58,.181,.223],[.191,.579,.189,.24],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]:[[-.488,.628,.012,.02],[-.465,.602,.1,.132],[-.395,.593,.163,.188],[-.312,.589,.175,.209],[-.218,.609,.149,.18],[-.132,.62,.135,.169],[-.027,.59,.158,.205],[.081,.57,.181,.235],[.191,.573,.189,.244],[.267,.589,.176,.248],[.342,.624,.154,.226],[.403,.657,.128,.176],[.443,.685,.084,.112],[.464,.676,.008,.01]]).map(([V,I,G,q])=>[V,0,I,G*h,q]),x,b?.skin??p,24,2,f);let y=[[.493,.316,.095,.082],[.576,.315,.147,.13],[.664,.314,.161,.163],[.732,.313,.163,.19],[.799,.333,.145,.182],[.861,.37,.127,.164],[.917,.421,.123,.14],[.99,.436,.075,.078]],M=c==="alma"||c==="justin"||c==="milly"?1.14:c==="skay"||c==="tolik"?1.09:1;if(l("y",y.map(([V,I,G,q])=>[V,0,I,G*h*M,q]),x,(V,I)=>[p,d,E(I,.726,.948)],24,2,f*1.35),["ice","charlie","tolik","pirate"].includes(c)||i.i<0||n.marks.includes("tanPoints")){let V=n.marks.includes("tanPoints")?624775:c==="ice"?12134444:c==="charlie"?3815731:c==="tolik"?4278131:3690832;l("y",[[.787,0,.337,.157*h,.185],[.793,0,.337,.161*h,.19],[.827,0,.35,.157*h,.181],[.832,0,.35,.15*h,.172]],(I,G,q,X,J)=>c==="tolik"&&Math.cos(14*Math.atan2(X,J))>Math.abs(G-.809)*47?new Mt(11375211):new Mt(V),[p,d,.35],24,1),c==="ice"&&l("y",[[.654,.104,.491,.017,.007],[.714,.09,.513,.018,.008],[.81,.056,.524,.015,.008]],new Mt(V),[p,d,.35],10,1),(c==="tolik"||c==="pirate")&&a(p,0,.771,.533,.026,.032,.006,new Mt(13151859))}let w=o(p,0,.705,-.415),U=n.marks.includes("curl")||["leya","sanni","kira"].includes(c)||c==="ginger"||c==="ice"||c==="snow",O={alma:1.45,klepa:1.15,tolik:.94,simon:1.46,milly:1.48,veterok:1.29,freesia:1.23}[c]??(U?1.49:1),B=Bv[c]??(c==="justin"?[[.39,.68,.054],[.49,.708,.061],[.6,.731,.058],[.705,.766,.053],[.79,.815,.047],[.835,.886,.032],[.826,.956,.003]]:c==="klepa"?[[.39,.68,.054],[.49,.674,.062],[.6,.651,.058],[.69,.655,.053],[.762,.684,.049],[.817,.749,.034],[.835,.787,.003]]:c==="alma"?[[.387,.678,.061],[.479,.686,.071],[.552,.713,.081],[.659,.745,.086],[.756,.759,.078],[.85,.78,.053],[.95,.789,.003]]:c==="charlie"?[[.39,.68,.054],[.49,.738,.06],[.56,.84,.05],[.574,.94,.045],[.547,1.02,.04],[.48,1.06,.029],[.407,1.061,.003]]:U?[[.39,.68,.054],[.49,.722,.063],[.61,.809,.061],[.65,.91,.059],[.616,.99,.058],[.514,1.015,.044],[.446,.971,.004]]:[[.387,.678,.061],[.479,.666,.066],[.552,.621,.062],[.659,.557,.052],[.756,.514,.041],[.844,.5,.027],[.914,.526,.002]]);l("z",B.map(([V,I,G])=>[-V,0,I,G*O,G*O]),(V,I,G,q,X,J)=>J>.8&&c==="pepper"?u:m,w,14,2,f*1.45);let k=[];for(let V of[-1,1])for(let I of[!0,!1]){let G=V*(I?.102:.111)*h,q=I?.263:-.317,X=o(r,G,.318,q),J=o(r,G,.052,q),rt=I?o(r,G,.052,q):J,ot=I?[[.048,.019,.042,.062],[.102,.003,.035,.038],[.156,-.006,.032,.036],[.263,-.015,.039,.045],[.34,-.037,.048,.055],[.41,-.042,.059,.069],[.516,-.006,.075,.088],[.628,.007,.077,.102],[.723,-.027,.051,.056],[.745,-.047,.015,.024]]:[[.048,.01,.042,.053],[.121,-.029,.035,.041],[.206,-.077,.034,.037],[.249,-.081,.041,.045],[.309,-.029,.048,.062],[.389,.048,.073,.088],[.463,.029,.094,.125],[.575,.001,.1,.136],[.669,-.003,.087,.11],[.747,.008,.018,.02]],St=(at,ut,pt)=>{if(n.marks.includes("tanPoints"))return u.clone().lerp(x(at,ut,pt),E(ut,I?.163:.135,I?.294:.268));let Bt=c==="mars"?I?.076:.04:c==="justin"?.39:.255;return(n.black&&c!=="mars"?g:u).clone().lerp(x(at,ut,pt),E(ut,Bt-.035,Bt+.075))};l("y",ot.map(([at,ut,pt,Bt])=>[at,G,q+ut,pt,Bt]),St,(at,ut)=>ut<.3?[rt,X,E(ut,.064,.305)]:[X,p,E(ut,.3,.565)],14,2,f*.47);let Z=St(G,.04,q);a(J,G,.048,q+.015,.053,.044,.071,Z);let $=c==="skay"||n.marks.includes("toes")?new Mt(15656923):Z;for(let at=-1;at<=1;at++)a(J,G+at*.029,.032,q+.064-.01*Math.abs(at),.024,.029,.045,$,8),a(J,G+at*.029,.021,q+.102-.01*Math.abs(at),.009,.008,.015,new Mt(4472632),6);k.push({front:I,s:V,knee:X,paw:J,wrist:rt,x:G,z:q})}return{mesh:s.finish(Ov(n),t*81+323),body:p,head:d,tail:w,ears:v,eyes:S,jaw:_,tongue:T,legs:k,P:n}}var Dn=xm(),Ct=i=>document.getElementById(i),uh=i=>[...document.querySelectorAll(i)],gf=uh(".tag"),Um=uh("nav button"),oe=Math.PI,{sin:Ot,cos:re,abs:qn,min:Re,max:_e,sqrt:ih}=Math,yi=(...i)=>new D(...i),ao=i=>_e(0,Re(1,i)),be=(i,t=0,e=1)=>ne.smoothstep(i,t,e),Rm=781,jt=()=>(Rm=Math.imul(Rm,1664525)+1013904223>>>0)/4294967296;function kv(i){try{return new Gc({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"})}catch(t){throw Ct("notice").hidden=!1,Ct("notice").textContent="\u0414\u043B\u044F \u0441\u043D\u0435\u0436\u043D\u043E\u0433\u043E \u0448\u0430\u0440\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0441 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439 3D.",uh("button, input").forEach(e=>e.disabled=!0),t}}var rf=kv(Ct("view")),nr=new zo,vi=new He(39,1,.028,130);function Le(i=nr){let t=new kn;return i.add(t),t}var ae=Le(),zi=Le(),Bi=Le(ae),$c=Le(ae),of=Le(ae),Un=(i,t={})=>new sa({color:i,...t}),Pn=(i,t={})=>new ni({color:i,...t});function Se(i,t,e,n=0,s=0,r=0){let o=new Pe(t,e);return i.add(o),o.position.set(n,s,r),o}function fh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Li(n);return s.colorSpace=Oe,s}function Vv(i){return fh(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,"ff"],[.19,"ac"],[.49,"46"],[1,"00"]])e.addColorStop(n,i+s);t.fillStyle=e,t.fillRect(0,0,128,128)})}var dh=Vv("#ffffff"),Gv=Pn(1058631,{map:dh,transparent:!0,opacity:.76,depthWrite:!1}),Hv=new Ps;function uo(i,t,e,n,s,r=.012,o=Gv){let a=Se(i,Hv,o,t,r,e);return a.scale.set(n,s,1),a.rotation.x=-oe/2,a}function Nn(i,t,e,n,s,r=16755268,o=.64){let a=new Vo(new Pr({map:dh,color:r,transparent:!0,opacity:o,depthWrite:!1,blending:ca}));return i.add(a),a.position.set(t,e,n),a.scale.setScalar(s),a}var lo=new yn,xf=new De(1,10,7),Kc=new Or(1,1,9),Ra=new ke(1,1,1,8),Aa=new Map,Ta=new ue;function In(i,t,e,n,s,r,o,a,l,c=0,h=0,f=0,m=!1){let u=i.id+"-"+t.id+"-"+m;Aa.has(u)||Aa.set(u,{p:i,geo:t,basic:m,rows:[]}),Ta.position.set(n,s,r),Ta.rotation.set(h,c,f,"YXZ"),Ta.scale.set(o,a,l),Ta.updateMatrix(),Aa.get(u).rows.push([Ta.matrix.clone(),new Mt(e)])}function _f(){for(let{p:i,geo:t,basic:e,rows:n}of Aa.values()){let s=new vn(t,e?Pn(16777215):Un(16777215),n.length);n.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),i.add(s)}Aa.clear()}var Yn=(i,...t)=>In(i,lo,...t),fo=(i,t,e,n,s,r)=>In(i,xf,t,e,n,s,r,r,r,0,0,0,!0),sh=14084346,Wv=10176568,_i=6766130,Im=4220020,Xv=16765550,Nm=new oa(13689855,10921930,1.34),yf=new Hr(11656447,2.1),Fm=new Hr(16764040,2.1);yf.position.set(-5,9,-4);Fm.position.set(6,5,4);nr.add(Nm,yf,Fm);var vf=new aa(16752681,13,7,1.65);vf.position.set(-1,2.65,2.6);ae.add(vf);var rh=Se(nr,new De(104,40,30),new ze({side:Xe,uniforms:{top:{value:new Mt},low:{value:new Mt},clock:{value:0},a:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec3 v;uniform vec3 top,low;uniform float clock,a;
void main(){vec3 d=normalize(v);float h=d.y+.19;vec3 col=mix(low,top,smoothstep(-.35,.43,h));float x=atan(d.x,-d.z);float ridge=.22+.09*sin(x*5.+clock*.17)+.04*sin(x*11.-clock*.1);float g=exp(-abs(h-ridge)*10.)*(.75+.25*sin(117.*x+sin(28.*x+clock*.12)));col+=vec3(.039,.35,.27)*g*a;gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}));function qv(i,t,e,n){let s=jt();In(i,Ra,_i,t,n*.2,e,.05*n,.4*n,.05*n);for(let r=0;r<4;r++){let o=n*(.235-r*.037),a=n*(.28+r*.185);In(i,Kc,[1193540,1658967,2188394,3503220][r],t,a,e,o,n*.48,o,r+s),In(i,Kc,r<2?11192037:15333374,t,a+n*.047,e,o*.85,n*.37,o*.85,r+s)}if(i===ae){uo(i,t,e,n*.91,n*.55);for(let r=0;r<6;r++)for(let o=0;o<9;o++){let a=r*.45+o*oe*2/9,l=(.17-.022*r)*n*(.8+jt()*.28),c=(.21+.127*r+jt()*.055)*n;for(let h=0;h<2;h++)In(i,Kc,h?13953018:1394772,t+l*Ot(a)*.67,c+n*h*.034,e+l*re(a)*.67,l*(h?.53:.63),l*1.86,l*.62,a,-.91);r%2===0&&o%2===0&&fo(i,16767880,t+l*Ot(a)*1.45,c-l*.31,e+l*re(a)*1.45,.042)}}}for(let i of[[-7.9,-4,4.7],[-7.35,-1,3.8],[-6,4.3,2.9],[6.9,-3.6,4.9],[7.6,-1.7,3.2],[6.7,3.3,2.7],[-4.5,-5.7,4.3],[2,-6.2,4.8],[5.3,-5,3.6]])qv(ae,...i);var IT=Se(ae,new ke(8.67,8.52,.44,96),Un(12967414),0,-.224,0);for(let i=0;i<105;i++){let t=i*6.28/105,e=7.68+jt()*.45;In(ae,xf,14413823,e*re(t),-.09,e*Ot(t),.38+jt()*.35,.13+jt()*.28,.43+jt()*.38)}var Mf=[],af=[];function bf(i,t,e,n,s){let r=Le(ae);r.position.set(i,t,e);let o=Se(r,lo,Pn(16765315),0,0,0);o.scale.set(n*.64,n*.54,n*.15);let a=Nn(r,0,0,.07,n*4),l=uo(r,0,.55,n*4,n*5,-t+.035,Pn(16756799,{map:dh,transparent:!0,depthWrite:!1}));return Mf.push({order:s,face:o,halo:a,pool:l}),r}function Om(i,t,e,n,s){function r(c,h){return[i+c*re(e)+h*Ot(e),t-c*Ot(e)+h*re(e)]}function o(c,h,f,m,u,g,x,p=0){let[d,v]=r(c,f);Yn(ae,x,d,h,v,m,u,g,e,p)}let a=s*n,l=uo(ae,i,t,a*1.8,6);l.rotation.z=e,o(0,.82,0,a,1.64,1.7,_i);for(let c of[-1,1])o(0,1.88,c*.5,a+.28,.17,1.23,3228757,c*.29),o(0,2,c*.5,a+.31,.15,1.26,sh,c*.29);o(0,1.62,1.01,a+.31,.17,.13,Wv);for(let c=0;c<n;c++){let h=(c-(n-1)/2)*s,f=[9718072,4547959,11294523,4153961][c%4];for(let p=0;p<8;p++)o(h+(p-3.5)*s/8,.8,.86,s/8-.012,1.6,.09,f);o(h-.22,.57,.928,.57,1.14,.11,2367016),o(h-.22,.61,.983,.47,1.06,.04,5847600),o(h+.31,1,.94,.46,.43,.09,_i);let[m,u]=r(h,1.35);af.push({position:yi(m,.207,u),rotation:e});let[g,x]=r(h+.31,1.005);bf(g,1,x,.59,(c+(e?10:0))/16).rotation.y=e,Mf.at(-1).section=af.length-1,o(h+.31,1,1.063,.037,.39,.04,_i),o(h+.31,1,1.063,.42,.04,.04,_i),o(h-s/2,.83,1.02,.08,1.66,.08,4733497);for(let p=0;p<4;p++){let d=p/4,[v,S]=r(h+(d-.5)*s,1.19),_=1.67-.18*Ot(oe*d);fo(of,[16766599,16742757,16772530,15773526][p],v,_,S,.046),p===2&&Nn(of,v,_,S,.48,16755776,.5)}for(let p=0;p<6;p++)o(h-s/2+p*s/6,.39,1.7,.021,.78,.021,Im)}for(let c of[.12,.78])o(0,c,1.7,a,.048,.045,Im);o(0,.82,1.7,a,.04,.06,sh)}Om(-.2,-4.32,0,10,1.19);Om(-5.76,.49,oe/2,5,1.27);for(let i of[4.1,5.9])for(let t of[-1.6,.18])Yn(ae,_i,i,.92,t,.15,1.84,.15);for(let i=0;i<2;i++)In(ae,new Or(1,1,4),i?sh:3556180,5,2+i*.12,-.71,1.84,.93,1.84,oe/4);Yn(ae,_i,5,.3,-1.44,2,.15,.41);bf(5,1.55,-.67,.61,.95);uo(ae,5,-.67,4,3.8);for(let i=0;i<34;i++)Yn(ae,i%2?10125426:11771017,-4+i*.27,.011,-2.04,.253,.055,.86);for(let i=0;i<17;i++)Yn(ae,i%2?10125426:11111547,-3.57,.013,-1.54+i*.27,.9,.056,.25);for(let i of[-1,1])for(let t=0;t<8;t++){let e=i*(3.25+.41*t),n=4.46-.11*t;if(Yn(ae,_i,e,.4,n,.15,.8,.13),Yn(ae,sh,e,.83,n,.18,.08,.17),t<7)for(let s of[.24,.61])Yn(ae,9523767,e+.2*i,s,n-.06,.46,.1,.09,i*.26)}for(let i=0;i<12;i++){let t=i/11,e=-5.4+t*10.8,n=3.35+1.29*Ot(oe*t);Yn(Bi,_i,e,.41,n,.074,.82,.074),Yn(Bi,_i,e,1.05,n,.3,.06,.3);let s=bf(e,.91,n,.37,t*.9);Bi.add(s),s.rotation.y=.23*e/5,s.userData.trail=!0}var Sf=Le(zi),Bm=fh(2048,128,(i,t,e)=>{i.fillStyle="#622e1c",i.fillRect(0,0,t,e);for(let n=0;n<680;n++){let s=jt()*e,r=jt()*t;i.beginPath(),i.moveTo(r,s),i.bezierCurveTo(r+200,s+5*Ot(r),r+350,s-8,r+jt()*800,s+2),i.strokeStyle=n%2?"#e495531e":"#210e095e",i.lineWidth=.2+jt()*1.7,i.stroke()}});Bm.anisotropy=4;for(let[i,t,e,n,s]of[[8.9,9.12,-.4,.31,13473612],[8.93,9.54,-1.04,1.02,16777215],[9.61,9.67,-1.6,.18,15578472],[9.68,9.75,-1.87,.39,3546917],[9.17,9.23,-.76,.06,16239748]]){let r=s===16777215?Un(s,{map:Bm,roughness:.48}):Un(s,{metalness:.39,roughness:.29});Se(Sf,new ke(i,t,n,128),r,0,e,0)}var zm=fh(1024,128,(i,t,e)=>{i.fillStyle="#341b18",i.fillRect(0,0,t,e),i.strokeStyle="#dea856",i.lineWidth=7,i.strokeRect(4,4,t-8,e-8),i.fillStyle="#ffe2a1",i.font="bold 92px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("D O G P O R T",512,70);for(let n of[62,962])i.save(),i.translate(n,64),i.rotate(oe/4),i.fillRect(-14,-14,28,28),i.restore()});zm.anisotropy=8;var PT=Se(Sf,new ke(9.105,9.541,.698,64,1,!0,-.29,.58),Pn(16777215,{map:zm}),0,-1.1,0);for(let i=0;i<74;i++){let t=oe*2*i/74;qn(t-oe)>2.83||fo(Sf,Xv,9.39*Ot(t),-1.18,9.39*re(t),i%3?.041:.083)}var km=Se(zi,new De(9.43,112,72,0,oe*2,0,1.974),Pn(16777215),0,3.62,0),js=Mm(km,vi),Vm=[],oh=Le(zi),lf=Le(zi);function Jc(i,t,e,n,s,r,o){let a=3.62+ih(88.7-t*t-n*n),l=a-e,c=Le(i);c.position.set(t,a,n),Vm.push(c),Se(c,Ra,Pn(14336920),0,-l*.5,0).scale.set(.012,l,.012);let f=Le(c);if(f.position.y=-l,f.scale.setScalar(r),s===1)Se(f,new De(1,32,22),new Ls({color:o,specular:16777215,shininess:47})),Se(f,new ke(.24,.28,.3,12),Un(16042101),0,1.07,0),Se(f,new fi(1,.039,6,40),Pn(16770741)).rotation.x=oe/2,Nn(f,-.32,.48,.9,.51,16776438,.87);else{let m=Pn(o);for(let u=0;u<6;u++){let g=Le(f);g.rotation.z=u*oe/3,Se(g,lo,m,0,.49,0).scale.set(.059,.98,.066);for(let x of[-1,1]){let p=Se(g,lo,m,.14*x,.61,0);p.rotation.z=-x*.83,p.scale.set(.06,.43,.06)}}Nn(f,0,0,.01,2.4,o,.33)}}for(let i of[-1,1])Jc(lf,4*i,7.89+i*.34,-1.2,0,.69,16771259),Jc(lf,6.1*i,6.57-i*.42,-1.62,0,.36,15269119),Jc(oh,3.6*i,7.92+i*.53,-1.16,1,.62,i===1?15287131:5685984),Jc(oh,5.63*i,6.63-i*.3,-1.08,1,.37,i===1?15441712:15811152);for(let i of[-1,1]){let t=[];for(let e=0;e<=32;e++){let n=e/32,s=i*(.22+6.6*n),r=8.67-.72*n-1.1*Ot(n*oe);t.push(yi(s,r,-2)),e%2===1&&(fo($c,16768908,s,r,-2,.075),e%4===1&&Nn($c,s,r,-1.9,.76,16757566,.9))}Se($c,new hn(new ui(t),36,.016,4,!1),Un(10979412))}var Gm=[];for(let i=0;i<1250;i++){let t=jt()*6.28,e=jt()*2-1.3;Gm.push(42*Ot(t)*re(e),42*Ot(e),42*re(t)*re(e))}var cf=Le();for(let i=0;i<78;i++){let t=jt()*oe*2,e=jt()*2-1.15;Nn(cf,40*re(e)*Ot(t),40*Ot(e),40*re(e)*re(t),.7+jt()*3,i%3?16760433:9628415,.32+jt()*.38)}var Hm=new Nr(new fe().setAttribute("position",new Ht(Gm,3)),new Rs({color:16777215,size:.178,opacity:.78,transparent:!0,depthWrite:!1,fog:!1}));nr.add(Hm);_f();var hf=fh(512,256,(i,t,e)=>{i.fillStyle="#be742b",i.fillRect(0,0,t,e);for(let n=0;n<5900;n++){let s=jt()*590-50,r=jt()*290-20,o=jt()*120,a=jt()*47-23;i.lineWidth=.5+jt()*2.9,i.strokeStyle=["#ffd970","#edb749","#ffe391","#a26120","#d68b2a","#8e511f"][n%6],i.beginPath(),i.moveTo(s,r),i.lineTo(s+o*.61,r+a*.39),i.lineTo(s+o,r+a),i.stroke()}});hf.anisotropy=4;var Yv=Un(16768899,{map:hf,bumpMap:hf,bumpScale:.043,emissive:6105859}),Zv=Un(8667170),Pm=new Yc(1.34,.628,1.42,3,.093),Jv=Pn(7833238,{transparent:!0,opacity:.44,depthWrite:!1}),Wm=new Qi({color:13819111,transparent:!0,opacity:.73,depthWrite:!1}),$v=new Qi({color:16768900}),Tf=new fe,Xm=[],qm=[];for(let i=0;i<320;i++){let t=jt()*1.25-.625,e=jt()*.57-.285,n=.703;i<100?(n=jt()*1.35-.675,e=.31):i<160&&(t=i%2?.664:-.664,n=jt()*1.31-.655),Xm.push(t,e,n,t+(jt()-.5)*.24,e+(jt()-.45)*.13,n+(jt()-.5)*.11);let s=new Mt(i%2?16768113:15177779);qm.push(s.r,s.g,s.b,s.r,s.g,s.b)}Tf.setAttribute("position",new Ht(Xm,3));Tf.setAttribute("color",new Ht(qm,3));var Kv=new Qi({vertexColors:!0}),jv=new Zo(new yn(1.31,.605,1.38)),wa=[],wf=.48,Lm=[0,5,9,12,14,15],Ym=1.36,Zm=.64;for(let i=0;i<5;i++)for(let t=0;t<5-i;t++){let e=((4-i)/2-t)*Ym,n=Le(ae);n.position.set(e,i*Zm+.32,wf);let s=Se(n,Pm,Jv);s.add(new Ur(jv,Wm));let r=Le(n);Se(r,Pm,Yv),r.add(new Ur(Tf,Kv));for(let o of[-.4,.4])Se(r,lo,Zv,o,0,0).scale.set(.035,.636,1.427);wa.push({ghost:s,hay:r})}uo(ae,0,wf,10,3.8);var jc=Le(ae);jc.position.set(3.54,.085,1.55);for(let i=0;i<12;i++){let t=i/12;In(jc,Ra,16761427,t*.56,.095*Ot(t*oe),0,.009,.054,.009,0,0,-1.57+.5*re(t*oe));for(let e=0;e<10;e++){let n=t*.56+jt()*.047,s=.095*Ot(n/.56*oe)+.007;In(jc,Kc,14809855,n,s+jt()*.006,jt()*.01,.002,.006+jt()*.019,.002,0,.4,jt()-.5)}i%2===1&&In(jc,Ra,16767603,t*.56,.095*Ot(t*oe)+.016,.002,.003,.055,.003,0,0,-.8)}_f();var Rn=[{type:"honey",look:{colors:[13875858,15390132,16773081,12031348],ear:"drop",hair:.02,nose:.305}},{type:"sanni"},{type:"alfa"}].map((i,t)=>{let e=Cm({...i,i:t},t);return ae.add(e.mesh),e.mesh.frustumCulled=!1,e.mesh.scale.setScalar([.93,1.06,1][t]),e.shadow=uo(ae,0,0,1.5,.75),e}),uf=Se(ae,new De(.158,16,12),Un(14494756),-2.6,.15,2.52),so=[0,1,0,1,2,1,2,3,2,3,4,3,4,5,4,3,2,1,0,1,2,3,2,1,0],Oi=0,xi=0,wn=0,qs=0,Ea=0,hs=0,ah=0,Ia=0;function Dm(i){return i===0?yi(4.24,0,.99):yi((5-i)*Ym*.5+.28,i*Zm,wf+.26)}function Qc(i,t,e,n,s,r,o,a,l,c=0){i.body.rotation.z=0,i.body.position.y=.59-r+.015*Ot(3*t)+n*.042*Ot(2*e),i.body.rotation.x=s,i.head.rotation.set(.046*Ot(2.1*t)-s*.37+c*.59,.25*Ot(1.54*t)*(n?.4:1),.09*re(t*1.6)),i.tail.rotation.y=.54*Ot(t*6.8),i.tail.rotation.x=.17*re(t*5),i.jaw.rotation.x=.095+.043*Ot(t*6),i.tongue.rotation.x=-i.jaw.rotation.x*.33;for(let{s:h,node:f}of i.ears)f.rotation.z=h*(.084+.072*re(t*6)+o*.17);for(let{eye:h}of i.eyes)h.scale.y=1-.93*Math.pow(_e(0,re(t*1.6)),170);for(let{front:h,s:f,knee:m,paw:u,wrist:g,x,z:p}of i.legs){let d=e+(f>0?oe:0)+(h?0:oe),v=h?1:-1,S=_e(0,Ot(d))*.158*n+(h?a:o*.119),_=-re(d)*.24*n+(h?l:-o*.165);h&&(S+=c*.145*_e(0,Ot(t*11+f*1.57)),_+=c*.17*re(t*11+f*1.57)),u.position.set(x,.052+S,p+_),g.position.copy(u.position),m.position.set(x,.318+(S-r)*.45,p+.51*_-v*(S*.32+r*.49)),u.rotation.x=.26*n*_e(0,Ot(d))+(h?-.26:.46)*o}}var Qv=Array.from({length:15},(i,t)=>Se(ae,lo,Pn(t%3?16764522:16774090)));function tM(i,t,e){if(_e(xi,Oi)>e&&(Oi=xi=e,wn=0,hs=so.indexOf(e),qs=Ea=0),wn+=i*(1+ah*.45),wn>=1.88)if(wn%=1.88,Oi=xi,Ea=qs,e===0)xi=0,qs=0,hs=0;else{for(let d=0;d<so.length;d++)if(hs=(hs+1)%(so.length-1),so[hs]<=e&&qn(so[hs]-Oi)===1){xi=so[hs];break}qs=xi>Oi?-1:1}let n=Rn[0],s=xi!==Oi,r=be(wn,.68,1.38),o=ao((wn-.68)/.7),a=s?4*o*(1-o):0,l=s?be(wn,.4,.605)*(1-be(wn,.605,.765)):0,c=s?be(wn,1.305,1.47)*(1-be(wn,1.47,1.73)):0,h=Dm(Oi),f=Dm(xi);Qv.forEach((d,v)=>{let S=ao((wn-1.355)/.49);d.visible=s&&S>0&&S<1,d.visible&&(d.position.copy(f),d.position.x+=.22*qs+Ot(v*1.72)*S*.52,d.position.z+=.24+re(v*1.72)*S*.39,d.position.y+=S*(1-S)*(.54+.055*v),d.rotation.set(3*S,v+S*7,v+S*5),d.scale.set(.079,.014,.014).multiplyScalar(1-S))}),n.mesh.position.lerpVectors(h,f,r),n.mesh.position.y+=(xi>Oi?.53:.6)*a,n.mesh.rotation.y=1.495*(Ea+(qs-Ea)*be(wn,.015,.42));let m=s?-.26*Ot(2*oe*o)-.15*l+.15*c:.055*Ot(t*3)+.29*(1-be(t,.3,2.7));Qc(n,t,0,0,m,.106*l+.105*c,a,.11*a+.13*l,.21*a);let u=Rn[1],g=t*.447-1.94;u.mesh.position.set(2.32*Ot(g)+.69,.014,3.03+.49*re(g)),u.mesh.rotation.y=Math.atan2(2.32*re(g),-.49*Ot(g)),Qc(u,t,Ia,1,.04*Ot(Ia*2),0,0,0,0);let x=Rn[2],p=be(Ot(1.6*t),-.35,.4);x.mesh.position.set(-3.16,0,1.61),x.mesh.rotation.y=.55+.23*re(t),Qc(x,t,0,0,.44*p,.087*p,0,0,0,p),uf.position.x=-2.69+.14*p,uf.position.z=2.27+.11*p,Rn.forEach(({mesh:d,shadow:v},S)=>{v.position.copy(d.position),v.position.y=S?.018:_e(0,d.position.y-a*.56)+.014,v.rotation.z=d.rotation.y-oe/2,v.visible=S!==0||!a})}var Jm=Array.from({length:2250},()=>[jt()*6.28,jt(),jt()*10,.46+jt()*.72]),Ef=new fe,ff=new Ae(new Float32Array(Jm.length*3),3);Ef.setAttribute("position",ff);var lh=new Nr(Ef,new Rs({size:.18,map:dh,transparent:!0,opacity:.94,depthWrite:!1,color:16777215}));lh.frustumCulled=!1;nr.add(lh);var Af=[],$m=[];for(let i=0;i<=220;i++){let t=i/220;Af.push(yi(-5.4+10.8*t,1.05-.23*qn(Ot(11*oe*t)),3.35+1.29*Ot(oe*t)))}var Km=new ui(Af);Se(Bi,new hn(Km,220,.012,4,!1),Un(5785401));var eM=Se(Bi,new hn(Km,220,.019,5,!1),Pn(16764267));for(let i=0;i<22;i++){let t=Af[5+10*i];$m.push(Nn(Bi,t.x,t.y-.018,t.z,.63,16750642,.83))}var Ys=Le(zi);Ys.position.set(0,9.3,.12);var ph=new We;for(let i=0;i<10;i++){let t=oe*.5+i*oe*.2,e=i%2?.32:.76;ph[i?"lineTo":"moveTo"](re(t)*e,Ot(t)*e)}ph.closePath();Se(Ys,new sn(ph,{depth:.075,bevelSize:.034,bevelThickness:.038,bevelSegments:2}),Un(16768105,{emissive:13592839}));var nM=Nn(Ys,0,0,.25,3,16759353,.64),th=Se(zi,Ra,Un(14992792),0,11.3,.12);th.scale.set(.016,2.77,.016);var Cf={world:ae,group:Le,mesh:Se,box:Yn,dot:fo,flat:Pn,material:Un,glow:Nn,instance:In,shapeStar:ph},iM=_m(Cf),sM=ym(Cf),rM=Rn.map((i,t)=>{let e=Le(ae);e.position.set([2.77,0,-2.77][t],.02,[2.6,3.54,2.6][t]),In(e,xf,14322481,0,.065,0,1.15,.135,.77);for(let n=0;n<90;n++){let s=jt()*2*oe,r=ih(jt());Yn(e,[16765034,16768899,13203751][n%3],r*1.08*re(s),.18-.08*r*r,r*.74*Ot(s),.37,.034,.049,jt()*oe)}return Nn(e,0,.35,0,2.65,16750644,.37),e}),oM=Array.from({length:5},()=>Nn(ae,0,0,0,.19,12643071,.11)),aM=Array.from({length:17},()=>Nn(Bi,0,0,0,.23,16764006,1)),Xt=0,zt=0,ie=0,df=0,Ln=!1,co=!0,ki=0,ds=0,an=0,Cn,Xn,on,pf=!0,Zs=0,ch,Vi=matchMedia("(prefers-reduced-motion: reduce)"),Pa=["crystal","play","magic"],lM=["\u0421\u043D\u0435\u0436\u043D\u044B\u0439 <em>\u0448\u0430\u0440</em>","\u0417\u0438\u043C\u043D\u044F\u044F <em>\u043A\u0430\u0440\u0443\u0441\u0435\u043B\u044C</em>","\u0421\u0435\u0432\u0435\u0440\u043D\u043E\u0435 <em>\u0441\u0438\u044F\u043D\u0438\u0435</em>"],Rf=0,mf=0,If=0,Ge,us=!1,jm=["\u0420\u0438\u0441\u043E\u0432\u0430\u0442\u044C","\u041A\u0440\u0443\u0442\u0438\u0442\u044C","\u0417\u0430\u0436\u0435\u0447\u044C"],cM=["\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0448\u0430\u0440\u0430, \u0438 \u0410\u043B\u044C\u0444\u0430 \u043F\u043E\u0434\u0431\u0440\u043E\u0441\u0438\u0442 \u043C\u044F\u0447","\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0448\u0430\u0440\u0430, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0436\u043E\u043D\u0433\u043B\u0451\u0440\u043E\u0432","\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0448\u0430\u0440\u0430, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u0430\u0434\u0430\u044E\u0449\u0443\u044E \u0437\u0432\u0435\u0437\u0434\u0443"],hM=[["\u041F\u043E\u0434\u043B\u043E\u0436\u0438\u0448\u044C \u043C\u043D\u0435 \u0441\u0435\u043D\u0430? \u042F \u0443\u0436\u0435 \u0432\u044B\u0431\u0440\u0430\u043B\u0430 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0441\u043D\u0430.","\u0413\u0435\u043B\u044F"],["\u0410 \u043C\u043E\u0436\u043D\u043E \u044F \u043F\u0435\u0440\u0432\u0430\u044F \u0437\u0430\u0440\u043E\u044E\u0441\u044C \u0432 \u0441\u0435\u043D\u043E \u043F\u043E \u0441\u0430\u043C\u044B\u0435 \u0443\u0448\u0438?","\u0421\u0430\u043D\u043D\u0438"],["\u041A\u0430\u043A \u0436\u0435 \u0432\u043A\u0443\u0441\u043D\u043E \u0437\u0438\u043C\u043E\u0439 \u043F\u0430\u0445\u043D\u0435\u0442 \u043B\u0435\u0442\u043E\u043C!","\u0410\u043B\u044C\u0444\u0430"],["\u0421 \u0432\u0435\u0440\u0445\u043D\u0435\u0433\u043E \u0442\u044E\u043A\u0430 \u044F \u043F\u043E\u0447\u0442\u0438 \u0434\u043E\u0441\u0442\u0430\u044E \u0434\u043E \u0437\u0432\u0451\u0437\u0434!","\u0413\u0435\u043B\u044F"],["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u043D\u0430\u0441 \u0431\u0443\u0434\u0435\u0442 \u0442\u0451\u043F\u043B\u0430\u044F \u043D\u043E\u0447\u044C.","\u0413\u0435\u043B\u044F, \u0421\u0430\u043D\u043D\u0438 \u0438 \u0410\u043B\u044C\u0444\u0430"]],bi=Sm(ae,Rn),Qs=wm(ae,Rn,uf),Ze=!1,Ca=-20,Qm=null,La=0,ms=0,tr=-1,En=0,Ye=!1,An=null,eh=0,Js=-100,ps=0,Gi=-100,ro=Le(zi);for(let i=0;i<68;i++){let t=i/68*oe*2,e=2.36*Ot(t)**3,n=7.6+.15*(13*re(t)-5*re(2*t)-2*re(3*t)-re(4*t));fo(ro,16768896,e,n,0,.086),i%3===0&&Nn(ro,e,n,0,.68,16756789,.63)}_f();var oo=6.6,uM=[cm,dm,mm],sf=[],$s,mh=!1,nh=!1;function fM(i){Ye&&!sf[Xt]&&(sf[Xt]=uM[Xt](Cf));for(let[t,e]of sf.entries())e?.({age:Ye&&t===Xt?En:-1,t:zt,dt:i,still:Ln||Vi.matches})}function gh(i=!1){nh=i,Ye=!0,tr=zt,Qs.clear(),bi.clear(),Gi=Ca=Js=-100,ds=ki=ps=an=ms=0,Ze&&(po(!1),js.clear()),!Ln&&(!Vi.matches||i)&&bi.shake(1,!0)}function t0(){Dn.remaining||(ie=1,An=null,co=!1,La=0,Ln&&Hi(!1),gh(!0),$s?.visible&&e0(0),Qe())}function Pf(){let i=!Dn.remaining;Ct("give").hidden=i,Ct("replay").hidden=!i,Ct("postcard").hidden=!mh}function dM(){let i=Ye?Re(Ge.height*.14,on?27:36):0,t=Math.max(32.4*Xn/(Ge.height-i),30.25*Xn/Ge.width),e=Vi.matches?0:be(zt-Gi,0,.7)*(1-be(zt-Gi,3.38,4.33)),n=_e(ps,(on?.71:.93)*e),s=t*(1-.42*n),r=[.21,.161,.286][Xt]+ds,o=[.18,-.18,.4][Xt]+ki+(Ze?0:.036*Ot(zt*.24)),a=[4.59,4.62,4.66][Xt];if(Ye){let h=be(En,0,5.25),f=Ot(oe*h);o+=([.1,-.05,.14][Xt]-[.18,-.18,.4][Xt])*h+[.19,-.26,.2][Xt]*f,r+=([.17,.155,.2][Xt]-[.21,.161,.286][Xt])*h+.064*f,a+=([4.76,4.72,4.95][Xt]-a)*h,s*=1-.028*f}let l=yi(0,a-(on?3.5:2.56)*n,.46),c=yi(Ot(o)*re(r),Ot(r),re(o)*re(r)).multiplyScalar(s).add(l);vi.position.copy(c),vi.lookAt(l),vi.updateMatrixWorld(),rh.position.copy(c),Hm.position.copy(c),cf.position.copy(c),cf.rotation.y=zt*.018}function Da(){let i=Ct("page").getBoundingClientRect(),t=Ct("stage").getBoundingClientRect();Cn=i.width,Xn=i.height,on=t.left-i.left<Cn*.25,Ge={x:t.left-i.left,y:t.top-i.top,width:t.width,height:Math.max(1,t.height)};let e=Re(devicePixelRatio,on?1.75:1.45),n=$s?.visible?_e(e,Re(2.4,720/Re(t.width,t.height*30.25/32.4))):e;rf.setPixelRatio(Re(n,Math.sqrt(235e4/(Cn*Xn)))),rf.setSize(Cn,Xn,!1),vi.setViewOffset(Cn,Xn,Cn*.5-Ge.x-t.width*.5,Xn*.5-Ge.y-t.height*.45,Cn,Xn),vi.updateProjectionMatrix(),Qe()}function e0(i=0){if(zt+=i,df+=i,an=_e(0,an-i*.38),ah=_e(0,ah-i*.46),co&&(ie=Dn.total/5e4*be(df,0,2.9)),An){let p=be(zt-An.start,0,1.52);ie=p===1?An.next:An.old+(An.next-An.old)*p,p===1&&(An=null)}let t=ie===1?5e4:Re(Math.round(ie*5e4),49999),e=t*wa.length/5e4,n=Math.floor(e),s=0;wa.forEach(({ghost:p,hay:d},v)=>{let S=ao(e-v);p.children[0].material=v===n?$v:Wm,d.rotation.set(0,0,0),d.position.set(0,0,0),d.scale.set(1,1,1),p.visible=S<1,d.visible=S>0,d.scale.y=_e(.001,S),d.position.y=-.32*(1-S),S===1&&Lm.includes(v)&&(s=Lm.indexOf(v)+1)}),Ia+=i*(.9+Math.hypot(2.32*re(zt*.447-1.94),.49*Ot(zt*.447-1.94))*.447*5.49),ie===1&&!Ye?gh():ie<1&&(Ye=!1,tr=-1),En=Ye?Vi.matches&&!nh?oo:Re(oo,zt-tr):0,tM(i,zt,Ye?0:s),Ye&&vm(wa,af,En);let r=be(En,3.8,5.75);rM.forEach((p,d)=>{if(p.visible=r>0,p.scale.setScalar(r*1.14),Rn[d].mesh.scale.setScalar([.93,1.06,1][d]*(1+.54*r)),!r)return;let v=Rn[d];v.mesh.position.lerp(p.position,r),v.mesh.position.y+=.14*r,v.mesh.rotation.y=v.mesh.rotation.y*(1-r)+[-.29,.21,.56][d]*r,Qc(v,zt+d,Ia,1-r,-.09*r,.085*r,0,0,0),v.tail.rotation.y+=.42*r*Ot(zt*8)}),Ye&&En>=oo-.001&&!us?(us=!0,nh&&Vi.matches&&(Ln=!0,nh=!1,Hi(!0)),Ct("report").hidden=!1,Ct("appealShort").hidden=!0):us&&(!Ye||En<oo)&&(us=!1,Ct("report").hidden=!0,Ct("appealShort").hidden=!1),bi.update(i,zt,Xt,ie),Qs.update(Xt,zt),Rn.forEach(({mesh:p,shadow:d},v)=>{d.position.x=p.position.x,d.position.z=p.position.z,d.rotation.z=p.rotation.y-oe/2,v&&(d.position.y=.018)});let o=be(If-zt,0,1),a=be(Rf-zt,0,1);mf+=i*a*1.42,iM(Xt===1,zt,mf+oe*2*be(En,.18,5.9)),sM(Xt===2,zt,o,1-be(En,0,1)),fM(i);let l=Xt===2?_e(o,be(ie,.05,.97)):ie;of.visible=Xt!==2||ie>=.5,$c.visible=Xt===1;let c=1-be(En,0,.55);Ys.visible=th.visible=Xt!==2&&c>0,Ys.scale.setScalar(c),th.scale.y=2.77*c,th.position.y=11.3+1.385*(1-c);for(let p of oh.children)qn(p.position.x)<4&&p.scale.setScalar(1-be(En,.4,1.2));pM();let h=(on?730:900)+Math.floor(1130*an);Ef.setDrawRange(0,h),eh+=i*an*4.8;for(let p=0;p<h;p++){let[d,v,S,_]=Jm[p],T=(S*1.22-(zt*_*(Xt===1?.92:.69)-eh*.78*_)%12.2+12.2)%12.2,b=ih(v)*ih(_e(0,84-(T-3.6)**2)),E=d+Ot(zt*.72+p)*.066+eh*(1.15-v);ff.setXYZ(p,b*re(E),T,b*Ot(E))}lh.material.size=(on?.255:.19)+an*.133,ff.needsUpdate=!0,Mf.forEach(({face:p,halo:d,pool:v,order:S,section:_})=>{let T=_!==void 0?ao(e-_):Xt===2?_e(o,be(ie,.055+.45*S,.105+.45*S)):.36+.64*be(ie-S,-.045,.04),b=T*(.91+.09*Ot(zt*3+S*46));p.material.color.setHex(3950166).lerp(new Mt(16768911),T),d.material.opacity=b*.84,v.material.opacity=b*.78}),eM.geometry.setDrawRange(0,30*Math.floor(220*l)),$m.forEach((p,d)=>p.visible=d/22<l),Ys.rotation.y=.4*Ot(zt*1.9),Ys.rotation.z=.13*re(zt*1.6)+.25*an*Ot(zt*9),nM.material.opacity=.4+ie*.5;let f=Rn[0].head.localToWorld(yi(0,-.076,.295));if(oM.forEach((p,d)=>{let v=(zt*.71+d*.034)%1;p.position.copy(f),p.position.z+=.08+.31*v,p.position.y+=v*.19,p.position.x+=.094*Ot(zt*3+d*.3)*v,p.material.opacity=.094*Ot(oe*v),p.scale.setScalar(.05+.27*v)}),aM.forEach((p,d)=>{let v=ao(l-d*.004);p.position.set(-5.4+10.8*v,.99+.17*Ot(zt*4+d),3.35+1.29*Ot(oe*v)+.07*re(zt+d)),p.scale.setScalar(.52-d*.023)}),vf.intensity=(Xt===2?1.8:5)+ie*9,rh.material.uniforms.clock.value=zt,rh.material.uniforms.a.value=Xt===2?ne.lerp(.79+1.24*_e(o,ie),.45,be(En,.1,1.8)):Xt===0?.34:.016,Bi.position.y=-1.38*be(En,3.68,5.25),ae.rotation.z=.065*an*Ot(zt*12),zi.rotation.z=ae.rotation.z,lh.rotation.z=zi.rotation.z,dM(),Js>=0&&zt-Js>1.17){let p=Rn[1].head.localToWorld(yi(0,-.076,.295)).project(vi);js.tap(p.x,p.y),Js=-100}js.update(zt,Xt,ie,an,Ze),rf.render(nr,vi),$s?.frame(Fn);let m=[];if(Rn.forEach(({mesh:p},d)=>{let v=p.getWorldPosition(yi());v.y+=1.38,v.project(vi);let S=(1+v.x)*Cn/2,_=(1-v.y)*Xn/2,T=gf[d];if(Ye){T.hidden=Ze,m.push({el:T,x:S});return}if(T.hidden=Ze||v.z>1||S<Ge.x||S>Ge.x+Ge.width||_<Ge.y+26||_>Ge.y+Ge.height,!T.hidden){S=_e(on?32:44,Re(Cn-(on?32:44),S));for(let b=0;b<3;b++){let E=m.find(([A,y])=>qn(A-S)<(on?59:86)&&qn(y-_)<(on?29:36));if(E)_=E[1]-(on?30:37);else break}m.push([S,_]),T.style.left=S+"px",T.style.top=_+"px"}}),Ye){let p=Re(Ge.width/3,on?87:116);m.sort((d,v)=>d.x-v.x).forEach(({el:d},v)=>{d.style.left=Ge.x+Ge.width*.5+(v-1)*p+"px",d.style.top=Ge.y+Ge.height-(on?5:12)+"px"})}let u=mi(t);Ct("money").textContent!==u&&(Ct("money").textContent=u,Ct("range").value=t,Ct("range").style.setProperty("--p",ie*100+"%"),Ct("baleCount").textContent="\u0422\u044E\u043A\u043E\u0432 "+n+" \u0438\u0437 "+wa.length,Ct("remainder").textContent=t===5e4?"\u0426\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430":"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+mi(5e4-t),Ct("range").setAttribute("aria-valuetext",u+" \u0438\u0437 "+mi(5e4)+". "+Ct("baleCount").textContent+". "+Ct("remainder").textContent));let g=Ye?us?"report":"delivery":An?"adding":"collecting";Ct("page").dataset.phase!==g&&(Ct("page").dataset.phase=g);let x=hM[ie===1?4:ie>.7?3:ie>.4?2:ie>.1?1:0];Xt===0&&ie<.14&&(x=["\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0441\u0442\u0435\u043A\u043B\u0430. \u042F \u043F\u043E\u0434\u0431\u0435\u0433\u0443 \u043F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F!","\u0421\u0430\u043D\u043D\u0438"]),Xt===1&&ie<.14&&(x=["\u041F\u043E\u0442\u0440\u044F\u0441\u0438 \u0448\u0430\u0440 \u0434\u0432\u0430\u0436\u0434\u044B. \u041C\u044B \u0442\u0443\u0442 \u043A\u043E\u0435-\u0447\u0442\u043E \u043E\u0442\u0440\u0435\u043F\u0435\u0442\u0438\u0440\u043E\u0432\u0430\u043B\u0438!","\u0410\u043B\u044C\u0444\u0430"]),Xt===1&&ie>.7&&ie<1&&(x=["\u042F \u043F\u043E\u0439\u043C\u0430\u043B \u0441\u043D\u0435\u0436\u0438\u043D\u043A\u0443! \u041E\u0439, \u043A\u0443\u0434\u0430 \u043E\u043D\u0430 \u0434\u0435\u043B\u0430\u0441\u044C?","\u0421\u0430\u043D\u043D\u0438"]),Xt===2&&ie<.1&&(x=["\u0421\u043A\u043E\u0440\u043E \u0441\u0442\u0435\u043C\u043D\u0435\u0435\u0442. \u0417\u0430\u0436\u0436\u0451\u043C \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u0432\u043E \u0434\u0432\u043E\u0440\u0435?","\u0413\u0435\u043B\u044F"]),Xt===2&&ie>.49&&ie<.75&&(x=["\u0412\u0438\u0434\u0438\u0448\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u0443? \u0422\u0435\u043F\u0435\u0440\u044C \u0438 \u043C\u043E\u0439 \u0434\u043E\u043C\u0438\u043A \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F!","\u0410\u043B\u044C\u0444\u0430"]),Xt===2&&ie>=.75&&ie<1&&(x=["\u0422\u044B \u0442\u043E\u0436\u0435 \u0432\u0438\u0434\u0438\u0448\u044C, \u043A\u0430\u043A \u043D\u0435\u0431\u043E \u043F\u0435\u0440\u0435\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F?","\u0421\u0430\u043D\u043D\u0438"]),ie===1&&(x=us?[["\u041F\u043E\u0439\u043C\u0430\u043B\u0430 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E! \u0422\u0435\u043F\u0435\u0440\u044C \u0438 \u043B\u0430\u043F\u0430\u043C \u0442\u0435\u043F\u043B\u043E.","\u0413\u0435\u043B\u044F"],["\u0415\u0449\u0451 \u043A\u0440\u0443\u0436\u043E\u043A, \u0438 \u0441\u043F\u0430\u0442\u044C \u043D\u0430 \u0441\u0432\u0435\u0436\u0435\u043C \u0441\u0435\u043D\u0435!","\u0421\u0430\u043D\u043D\u0438"],["\u0412\u0438\u0434\u0435\u043B\u0438 \u043A\u0438\u0442\u0430? \u041E\u043D \u043F\u043E\u0434\u0430\u0440\u0438\u043B \u043D\u0430\u043C \u0437\u0432\u0435\u0437\u0434\u0443!","\u0410\u043B\u044C\u0444\u0430"]][Xt]:["\u0412\u0435\u0441\u044C \u0434\u0432\u043E\u0440 \u0432 \u0441\u0431\u043E\u0440\u0435! \u0420\u0430\u0437\u043B\u043E\u0436\u0438\u043C \u0441\u0435\u043D\u043E \u043F\u043E \u0432\u043E\u043B\u044C\u0435\u0440\u0430\u043C.","\u0421\u0430\u043D\u043D\u0438"]),Xt===1&&ie===Dn.total/5e4&&ie<1&&(x=["\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E! \u0410 \u043C\u044B \u043F\u043E\u043A\u0430\u0436\u0435\u043C \u0442\u0430\u043D\u0435\u0446.","\u0410\u043B\u044C\u0444\u0430"]),zt<La&&!us&&(x=Qm),Ze&&(x=["\u041D\u0430\u0440\u0438\u0441\u0443\u0439 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435. \u042F \u043F\u043E\u043A\u0430\u0436\u0443 \u0442\u0435\u0431\u0435 \u0444\u043E\u043A\u0443\u0441!","\u0413\u0435\u043B\u044F"]),zt<ms&&(x=["\u041C\u044B \u0442\u043E\u0436\u0435 \u0442\u0435\u0431\u044F \u043B\u044E\u0431\u0438\u043C!","\u0413\u0435\u043B\u044F, \u0421\u0430\u043D\u043D\u0438 \u0438 \u0410\u043B\u044C\u0444\u0430"]),Ct("quote").textContent!=="\xAB"+x[0]+"\xBB"&&(Ct("quote").textContent="\xAB"+x[0]+"\xBB",Ct("speaker").textContent=" \u2014 "+x[1])}function pM(){for(let[i,t]of Vm.entries())t.rotation.z=.028*Ot(zt*1.3+i)+an*.18*Ot(zt*6+i*.67);ro.visible=zt<ms,ro.scale.setScalar(1+.036*Ot(zt*7)),oh.visible=Xt===1&&!ro.visible,lf.visible=Xt===0&&!ro.visible}var Mi=document.querySelector("dialog");function Qe(){pf=!0,!ch&&!document.hidden&&(ch=requestAnimationFrame(n0))}function n0(i){if(ch=null,document.hidden)return;let t=(i-Zs)/1e3;if(t>=(on?.031:.016)||pf){let e=!Ln&&!Mi.open&&!oi.open;e0(e&&Zs?Re(.12,t):0),pf=!1,Zs=i}!Ln&&!Mi.open&&!oi.open&&(ch=requestAnimationFrame(n0))}function Hi(i){Ln=i,Zs=0,Ct("pause").innerHTML='<svg viewBox="0 0 24 24">'+(Ln?'<path d="M7 4L20 12 7 20Z" fill="currentColor"/>':'<path stroke-width="4" d="M8 5v14M16 5v14"/>')+"</svg>",Ct("pause").title=Ct("pause").ariaLabel=Ln?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",Qe()}function Lf(i){Mi.open&&Mi.close(),Ct("payment").open&&Ct("payment").close(),$s?.close(),Xt=i,co=Dn.remaining>0,df=Vi.matches?24:0,ie=co?0:1,Pf(),Rf=mf=If=0,us=!1,Ct("report").hidden=!0,Ct("appealShort").hidden=!1,Ct("special").textContent=jm[i],wn=hs=Ea=qs=xi=Oi=an=ah=Ia=zt=ds=ki=eh=ps=0,Gi=Ca=Js=-100,Ye=!1,La=ms=0,tr=-1,An=null,js.clear(),bi.clear(),Qs.clear(),po(!1),er=null,Bi.visible=i===2,nr.fog=null,Ct("page").dataset.mode=i;let t=rh.material.uniforms;t.top.value.setHex([268850,2298936,396583][i]),t.low.value.setHex([808800,8465746,1457258][i]),Nm.intensity=[1.17,1.21,.83][i],yf.color.setHex([9626623,13945599,8833791][i]),Um.forEach((e,n)=>e.setAttribute("aria-pressed",n===i)),document.querySelector("h1").innerHTML=lM[i],Hi(Vi.matches)}function Df(){Lf(_e(0,Pa.indexOf(location.hash.slice(1))))}Um.forEach((i,t)=>i.onclick=()=>{location.hash==="#"+Pa[t]?Lf(t):location.hash=Pa[t]});window.onhashchange=Df;Ct("again").onclick=()=>{mh=!1,Dn.seek(27500),Lf(Xt)};Ct("replay").onclick=t0;Ct("postcard").onclick=()=>{mh&&($s??($s=Wf(Fn,"winter",{onClose:Da,illustrate:qf,portrait:()=>gf[0].firstElementChild.src,crop:i=>Xf(Ge,Cn,Xn,i.width,i.height)})),$s.open(Pa[Xt],!Dn.remaining))};Ct("pause").onclick=()=>Hi(!Ln);Ct("home").onclick=()=>{Gi=-100,ki=ds=ps=0,po(!1),Qe()};Ct("range").step=1;Ct("range").oninput=i=>{An=null,co=!1,La=0,Dn.seek(+i.target.value),ie=Dn.total/5e4,Ln&&ie===1&&(gh(),tr=zt-oo),Pf(),Qe()};function Ks(i,t,e=3.6){Qm=[i,t],La=zt+e,Qe()}function i0(i){let t=zt-Ca<3.6;Qs.trigger(zt),Js=-100,Ca=zt,an=i,bi.shake(i,t),t?(Gi=zt,Ks("\u0420\u0430\u0437, \u0434\u0432\u0430, \u0442\u0440\u0438! \u041B\u0430\u043F\u044B \u0432 \u0442\u0430\u043A\u0442!","\u0413\u0435\u043B\u044F, \u0421\u0430\u043D\u043D\u0438 \u0438 \u0410\u043B\u044C\u0444\u0430",4.2),Ca=-100):Xt===1?Ks("\u0414\u0430\u0432\u0430\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437! \u0421\u0435\u0439\u0447\u0430\u0441 \u0441\u0442\u0430\u043D\u0446\u0443\u0435\u043C!","\u0410\u043B\u044C\u0444\u0430"):Ks(Xt===0?"\u0413\u0435\u043B\u044F, \u043E\u0442\u0440\u044F\u0445\u043D\u0438 \u0441\u043D\u0435\u0433 \u0441 \u0443\u0448\u0435\u0439!":"\u0421\u043C\u043E\u0442\u0440\u0438, \u0432 \u043D\u0435\u0431\u0435 \u0441\u043B\u0435\u0434 \u043E\u0442 \u043B\u0430\u043F\u044B!","\u0421\u0430\u043D\u043D\u0438"),Hi(!1)}Ct("action").onclick=()=>{Ze&&(po(!1),ms=0),i0(1)};Ct("special").onclick=()=>{Xt===0?(Ze&&(js.clear(),ms=0),po(!Ze)):Xt===1?(Qs.trigger(zt),Rf=zt+4.8,bi.shake(1,!0),an=.55,Ks("\u041A\u0442\u043E \u0441\u043E \u043C\u043D\u043E\u0439 \u0432 \u043F\u043B\u044F\u0441?","\u0410\u043B\u044C\u0444\u0430",4),Hi(!1)):(Qs.trigger(zt),If=zt+6.6,an=.42,bi.shake(.73,!1),Ks("\u0421\u043C\u043E\u0442\u0440\u0438, \u0437\u0432\u0451\u0437\u0434\u044B \u043D\u0430\u0434 \u043D\u0430\u0448\u0438\u043C \u0434\u0432\u043E\u0440\u043E\u043C!","\u0421\u0430\u043D\u043D\u0438",4),Hi(!1))};gf.forEach((i,t)=>i.onclick=()=>{Ct("tail-link").href=gm(["gelya","sanni","alfa"][t],"winter",Pa[Xt]),Ct("photo").src=i.firstElementChild.src,Ct("photo").alt=Ct("name").textContent=i.textContent,Ct("story").textContent=["\u042F \u043F\u0435\u0440\u0432\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u0442\u044E\u043A. \u0410 \u0441 \u0432\u0435\u0440\u0445\u043D\u0435\u0433\u043E \u0432\u0438\u0434\u043D\u043E \u0432\u0435\u0441\u044C \u043D\u0430\u0448 \u0434\u0432\u043E\u0440!","\u0411\u0435\u0433\u0443 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0442\u044C \u0441\u0435\u043D\u043E! \u041F\u043E\u043A\u0430 \u0413\u0435\u043B\u044F \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0432\u044B\u0448\u0435, \u044F \u0443\u0441\u043F\u0435\u044E \u043E\u0431\u0435\u0436\u0430\u0442\u044C \u0434\u0432\u043E\u0440.","\u042F \u0442\u0443\u0442 \u043C\u044F\u0447\u0438\u043A \u0432 \u0441\u043D\u0435\u0433\u0443 \u0438\u0449\u0443. \u041F\u043E\u043C\u043D\u044E, \u0447\u0442\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0435\u0433\u043E \u0443 \u0441\u0430\u043C\u043E\u0433\u043E \u0441\u0442\u043E\u0433\u0430."][t],Mi.showModal()});Ct("close").onclick=()=>Mi.close();Mi.onclick=i=>{i.target===Mi&&Mi.close()};Mi.onclose=()=>{Zs=0,Qe()};function po(i){Ze=i,Xt===0?Ct("special").setAttribute("aria-pressed",i):Ct("special").removeAttribute("aria-pressed"),Ct("special").textContent=Ze?"\u0421\u0442\u0435\u0440\u0435\u0442\u044C":jm[Xt],Ct("page").classList.toggle("ink",i),Ct("hint").textContent=Ze?"\u041D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435":cM[Xt],Ze&&(ps=0,Gi=-100),Qe()}var er,Fn=Ct("view");Fn.addEventListener("dogport-capture",Da);Fn.addEventListener("dogport-replay",t0);function Uf(i){let t=Fn.getBoundingClientRect();return[(i.clientX-t.left)*2/Cn-1,1-(i.clientY-t.top)*2/Xn]}function mM(i){if(i.length<10)return!1;let t=i.map(a=>a[0]),e=i.map(a=>a[1]),n=_e(...t)-Re(...t),s=_e(...e)-Re(...e);if(Re(n,s)<28||n/s>2.6||s/n>2.4||Math.hypot(t.at(-1)-t[0],e.at(-1)-e[0])>_e(n,s)*.47)return!1;let r=(_e(...t)+Re(...t))*.5,o=t[e.indexOf(_e(...e))];return qn(o-r)<n*.36&&i.some(([a,l])=>a<r-.13*n&&l<Re(...e)+.36*s)&&i.some(([a,l])=>a>r+.13*n&&l<Re(...e)+.36*s)}Fn.onpointerdown=i=>{!i.isPrimary||i.button!==0||(Gi=-100,er={id:i.pointerId,x:i.clientX,y:i.clientY,dx:0,dy:0,at:i.timeStamp,yaw:ki,angle:ds,dir:0,flips:0,anchor:i.clientX,stamp:i.timeStamp,points:[[i.clientX,i.clientY]]},Fn.setPointerCapture(i.pointerId),Ze&&js.trace(...Uf(i)),Qe())};Fn.onpointermove=i=>{let t=er;if(!t||t.id!==i.pointerId)return;let e=i.clientX,n=i.clientY;if(Ze){js.trace(...Uf(i))&&t.points.length<2e3&&t.points.push([e,n]),Qe();return}t.dx=_e(t.dx,qn(e-t.x)),t.dy=_e(t.dy,qn(n-t.y));let s=e-t.anchor,r=i.timeStamp-t.stamp;if(qn(s)>_e(15,Re(34,Cn*.04))){let o=Math.sign(s);r<260&&qn(s)/_e(1,r)>.17?(t.dir&&o!==t.dir&&t.flips++,t.flips>=2&&(!t.shaken||i.timeStamp-t.triggerAt>620)&&(t.triggerAt=i.timeStamp,i0(Re(1,.7+qn(s)/180)),t.flips=0,t.shaken=!0,ki=t.yaw,ds=t.angle),t.dir=o):(t.dir=0,t.flips=0),t.stamp=i.timeStamp,t.anchor=e}t.shaken||(ki=t.yaw-(e-t.x)*3.45/Cn,ds=ne.clamp(t.angle+(n-t.y)*1.6/Xn,-.1,.59)),Qe()};Fn.onpointerup=i=>{let t=er;if(!(!t||t.id!==i.pointerId)){if(er=null,Ze)mM(t.points)&&(ms=zt+5,bi.shake(1,!0),Hi(!1));else if(t.dx<8&&t.dy<8&&i.timeStamp-t.at<600){let e=Uf(i),n=new Us;n.setFromCamera(new ft(...e),vi),n.intersectObject(km,!1).length&&(Qs.trigger(zt,!0),bi.tap(),Js=zt,Ks(["\u0421\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u0410\u043B\u044C\u0444\u0430 \u043F\u043E\u0434\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043C\u044F\u0447!","\u0413\u0435\u043B\u044F \u0438 \u0410\u043B\u044C\u0444\u0430 \u043D\u0430\u0443\u0447\u0438\u043B\u0438\u0441\u044C \u0436\u043E\u043D\u0433\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C!","\u0421\u043A\u043E\u0440\u0435\u0435 \u0437\u0430\u0433\u0430\u0434\u044B\u0432\u0430\u0439 \u0436\u0435\u043B\u0430\u043D\u0438\u0435! \u0417\u0432\u0435\u0437\u0434\u0430 \u043F\u0430\u0434\u0430\u0435\u0442!"][Xt],"\u0421\u0430\u043D\u043D\u0438"),Hi(!1))}Qe()}};Fn.onlostpointercapture=()=>er=null;Fn.onpointercancel=()=>er=null;Fn.onwheel=i=>{Ze||(i.preventDefault(),ps=ao(ps-i.deltaY*.0017),Qe())};document.onvisibilitychange=()=>{Zs=0,document.hidden||Qe()};window.onresize=Da;Vi.onchange=Df;var oi=Ct("payment"),ho=Ct("cash"),fs=0;function hh(){let i=Qu(ho.value,fs),t=i>0;return Ct("submit").disabled=!t,Ct("issues").classList.toggle("error",!t),ho.setAttribute("aria-invalid",!t),Ct("issues").textContent=t?"\u0412 \u043F\u0440\u0438\u043C\u0435\u0440\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0441\u043E\u0431\u0440\u0430\u0442\u044C "+mi(fs-i):"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u043E\u0442 1 \u0434\u043E "+mi(fs),Ct("submit").textContent=t?"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C "+mi(i):"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0432\u0437\u043D\u043E\u0441",uh("#amounts button").forEach(e=>e.setAttribute("aria-pressed",+e.value===i)),t?i:0}Ct("give").onclick=()=>{if(!Dn.remaining){Ct("again").click();return}fs=Dn.remaining,Ct("amounts").replaceChildren();for(let i of[...new Set([500,1e3,5e3,fs].map(t=>Re(fs,t)))]){let t=document.createElement("button");t.type="button",t.value=i,t.textContent=i===fs?"\u041E\u0441\u0442\u0430\u0442\u043E\u043A "+mi(i):mi(i),t.onclick=()=>{ho.value=i,hh()},Ct("amounts").append(t)}ho.value=Re(fs,1e3),hh(),oi.showModal()};ho.oninput=hh;Ct("cancel").onclick=oi.querySelector(".dismiss").onclick=()=>oi.close();oi.onclick=i=>{i.target===oi&&oi.close()};oi.onclose=()=>{Zs=0,Qe()};Ct("payform").onsubmit=i=>{if(i.preventDefault(),!oi.open||!hh())return;let t=Dn.add(ho.value);if(!t)return;mh=!0,Pf(),oi.close(),po(!1),ms=0,Gi=-100,co=!1,Ye=!1,tr=-1,ds=ki=ps=0;let e=Dn.total/5e4;Vi.matches||Ln?(ie=e,An=null):(An={old:ie,next:e,start:zt},bi.shake(.72,!1),an=.47),Ln&&e===1&&(gh(),tr=zt-oo),Ks("\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E\u0431\u0430\u0432\u0438\u043B\u0438 "+mi(t)+" \u043A \u043F\u0440\u0438\u043C\u0435\u0440\u0443. \u0414\u0435\u043D\u044C\u0433\u0438 \u043D\u0435 \u0441\u043F\u0438\u0441\u0430\u043B\u0438\u0441\u044C.","\u0414\u043E\u0433\u043F\u043E\u0440\u0442",3.3)};Fn.onkeydown=i=>{(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),ki+=i.key==="ArrowRight"?.2:-.2,Qe())};var s0=new ResizeObserver(Da);s0.observe(Ct("stage"));s0.observe(Ct("page"));Df();Da();})();
