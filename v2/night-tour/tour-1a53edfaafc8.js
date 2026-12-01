var Y=[{x:112,y:334,label:{tr:"Festival panosu",ru:"\u0429\u0438\u0442 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u044F"}},{x:242,y:275,label:{tr:"Bat\u0131 iskelesi",ru:"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u043F\u0440\u0438\u0447\u0430\u043B"}},{x:391,y:314,label:{tr:"Orta iskele",ru:"\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u0438\u0447\u0430\u043B"}},{x:548,y:248,label:{tr:"K\xF6pr\xFC iskelesi",ru:"\u041F\u0440\u0438\u0447\u0430\u043B \u0443 \u043C\u043E\u0441\u0442\u0430"}},{x:692,y:303,label:{tr:"Seyir teras\u0131",ru:"\u0421\u043C\u043E\u0442\u0440\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430"}}],_=[{id:"pink",light:"#ff91ba",label:{tr:"Pembe",ru:"\u0420\u043E\u0437\u043E\u0432\u044B\u0439"}},{id:"violet",light:"#cc9bff",label:{tr:"Mor",ru:"\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439"}},{id:"blue",light:"#8de8ff",label:{tr:"Mavi",ru:"\u0421\u0438\u043D\u0438\u0439"}}],D=["pink","violet","blue"],ve=[[222,243],[372,275],[529,221]],ye=`
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12" fill="none" stroke="#fdd293" stroke-opacity=".27" stroke-width="9"/>
  <path d="M444 194c36 0 73 0 102-7s55-10 77-14 59-10 81-11 62-2 89-1" fill="none" stroke="#fff4be" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
  <path d="M448 210h28m-21 7h17m4 8h20m-43 8h23m40-20h19m51-7h38m-31 13h46m-55 12h24" stroke="#ff91ba" stroke-opacity=".54" stroke-width="2" stroke-linecap="round"/>
  <path d="M602 190h31m20 6h32m-66 10h19m27 6h32m-62 15h40m-28 9h20" stroke="#cc9bff" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>
  <path d="M702 175h35m-34 9h21m18 13h32m-50 13h47m-44 13h16m6 11h29m-65 11h22" stroke="#8de8ff" stroke-opacity=".56" stroke-width="2" stroke-linecap="round"/>
`,W={tr:"K\xF6pr\xFCye en yak\u0131n fener su gibi mavi. G\xFCn bat\u0131m\u0131n\u0131n pembesi, g\xF6ky\xFCz\xFCn\xFCn morundan daha bat\u0131da.",ru:"\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u043A \u043C\u043E\u0441\u0442\u0443 \u0444\u043E\u043D\u0430\u0440\u044C \u0441\u0438\u043D\u0438\u0439, \u043A\u0430\u043A \u0440\u0435\u043A\u0430. \u0420\u043E\u0437\u043E\u0432\u044B\u0439 \u0444\u043E\u043D\u0430\u0440\u044C \u0437\u0430\u043A\u0430\u0442\u0430 \u0441\u0442\u043E\u0438\u0442 \u0437\u0430\u043F\u0430\u0434\u043D\u0435\u0435 \u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u043E\u0433\u043E."},be={tr:{board:"Festival panosunda \xFC\xE7 fener i\xE7in bir not var.",read:"Festival notunu oku",station:"Bu iskelenin feneri i\xE7in bir renk se\xE7.",selected:"Se\xE7ili renk",needClue:"\xD6nce festival panosundaki notu oku.",needLights:"Her iskeleye u\u011Fray\u0131p bir renk se\xE7. Ard\u0131ndan bu terasa d\xF6n.",ready:"\xDC\xE7 fener de haz\u0131r. Seyir teras\u0131ndaki d\xFC\u011Fmeyle k\xF6pr\xFCy\xFC yakmay\u0131 dene.",submit:"K\xF6pr\xFCy\xFC yak",feedback:e=>`Do\u011Fru renkteki fener say\u0131s\u0131 ${e}/3. \u0130skeleden renkleri de\u011Fi\u015Ftirebilirsin.`,complete:"\xDC\xE7 fener ayn\u0131 anda yand\u0131. Renkleri nehrin \xFCzerinde dans ediyor!"},ru:{board:"\u041D\u0430 \u0449\u0438\u0442\u0435 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u044F \u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u043A\u0430 \u043E \u0442\u0440\u0451\u0445 \u0444\u043E\u043D\u0430\u0440\u044F\u0445.",read:"\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u043A\u0443",station:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0432\u0435\u0442 \u0444\u043E\u043D\u0430\u0440\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u043F\u0440\u0438\u0447\u0430\u043B\u0435.",selected:"\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0446\u0432\u0435\u0442",needClue:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0439 \u0437\u0430\u043F\u0438\u0441\u043A\u0443 \u043D\u0430 \u0449\u0438\u0442\u0435 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u044F.",needLights:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0432\u0435\u0442 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u043F\u0440\u0438\u0447\u0430\u043B\u0435 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F \u043D\u0430 \u0441\u043C\u043E\u0442\u0440\u043E\u0432\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443.",ready:"\u0412\u0441\u0435 \u0442\u0440\u0438 \u0444\u043E\u043D\u0430\u0440\u044F \u0433\u043E\u0442\u043E\u0432\u044B. \u041D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0436\u0435\u0447\u044C \u043C\u043E\u0441\u0442.",submit:"\u0417\u0430\u0436\u0435\u0447\u044C \u043C\u043E\u0441\u0442",feedback:e=>`\u0412\u0435\u0440\u043D\u044B\u0445 \u0446\u0432\u0435\u0442\u043E\u0432 ${e}/3. \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043D\u0430 \u043F\u0440\u0438\u0447\u0430\u043B\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0446\u0432\u0435\u0442\u0430.`,complete:"\u0412\u0441\u0435 \u0442\u0440\u0438 \u0444\u043E\u043D\u0430\u0440\u044F \u0437\u0430\u0436\u0433\u043B\u0438\u0441\u044C. \u0418\u0445 \u0446\u0432\u0435\u0442\u0430 \u0442\u0430\u043D\u0446\u0443\u044E\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435!"}};function ge(e,r){let n=e.map((o,l)=>{let h=_.find(({id:t})=>t===o);if(!h)return"";let[i,a]=ve[l];return`
      <g transform="translate(${i} ${a})" fill="${h.light}">
        <circle r="19" opacity=".17"/><circle r="11" opacity=".31"/><circle r="6"/>
        <circle r="2" fill="#fff5ed"/>
      </g>
    `}).join("");return r?ye+n:n}function we(){let e=!1,r=!1,n=null,o=new Array(D.length).fill(null);function l(a,t=[]){return{hint:a,actions:t,complete:r,overlay:ge(o,r)}}function h(a,t){let s=be[t];if(r)return l(s.complete);if(!Number.isInteger(a)||a<0||a>=Y.length)return l("");if(a===0)return l(e?W[t]:s.board,e?[]:[{id:"read-board",label:s.read}]);if(!e)return l(s.needClue);if(a===Y.length-1){let u=o.every(Boolean),d=n===null?u?s.ready:s.needLights:s.feedback(n);return l(d,u?[{id:"light-bridge",label:s.submit}]:[])}let f=_.find(({id:u})=>u===o[a-1]),g=f?`${s.selected} \xB7 ${f.label[t]}. ${W[t]}`:`${s.station} ${W[t]}`;return l(g,_.map(({id:u,label:d})=>({id:u,label:d[t]})))}function i(a,t,s){return h(a,s).actions.some(({id:f})=>f===t)&&(t==="read-board"?e=!0:t==="light-bridge"?(n=o.filter((f,g)=>f===D[g]).length,r=n===D.length):(o[a-1]=t,n=null)),h(a,s)}return{view:h,act:i}}var Me=`
  <defs>
    <linearGradient id="han-sky" x2="0" y2="1">
      <stop stop-color="#161735"/><stop offset="1" stop-color="#714472"/>
    </linearGradient>
    <linearGradient id="han-wave" x2="0" y2="1">
      <stop stop-color="#172a51"/><stop offset=".55" stop-color="#252c65"/><stop offset="1" stop-color="#49376d"/>
    </linearGradient>
    <linearGradient id="han-land" x2="0" y2="1">
      <stop stop-color="#35304d"/><stop offset="1" stop-color="#191a34"/>
    </linearGradient>
    <linearGradient id="han-beam" x2="0" y2="1">
      <stop stop-color="#ffce96" stop-opacity=".64"/><stop offset="1" stop-color="#ffce96" stop-opacity="0"/>
    </linearGradient>
    <pattern id="han-planks" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#604864"/>
      <path d="M0 0v12 M5 4h3 M7 9h3" stroke="#291d3a" stroke-opacity=".44"/>
    </pattern>
    <g id="han-tree">
      <path d="M0 4v25" stroke="#807192" stroke-width="2"/>
      <path d="M0 0c-13 0-19 7-20 14 2 6 8 8 15 7 11 3 21-1 22-7C18 6 11 1 0 0Z" fill="#34415b"/>
      <path d="M-19 14C-9 12-7 6 0 4c7 0 13 3 18 10" fill="none" stroke="#755484" stroke-opacity=".8"/>
    </g>
    <g id="han-lamp">
      <path d="M0 0v21M-3 21h6" fill="none" stroke="#574360" stroke-width="2"/>
      <circle r="8" fill="#fcb693" fill-opacity=".12"/>
      <rect x="-2.5" y="-3" width="5" height="6" rx="1" fill="#ffe1ae"/>
    </g>
  </defs>
  <rect width="800" height="420" fill="url(#han-sky)"/>
  <circle cx="163" cy="68" r="37" fill="#e58aba" opacity=".15"/>
  <circle cx="163" cy="68" r="24" fill="#fbb1c4"/>
  <path d="M138 70h51m-44 12h36m-26 8h13" stroke="#d670a7" stroke-width="2" opacity=".55"/>
  <path d="M44 60h2m32-31h2m126 20h2m50 35h2m46-53h2m91 24h2m25-32h2m47 75h2m81-57h2m67 46h2m40-58h2m59 37h2m48-22h2" stroke="#ffe0db" stroke-linecap="round" opacity=".74"/>
  <path d="M0 129 84 99l41 19 63-21 77 17 58-19 47 21 41-13 66 8 45-18 83 21 73-25 122 39v87H0Z" fill="#41345b"/>
  <path d="M0 135h23v-15h25v-18h11v18h27v11h16v-23h22v18h17V94h23v30h14v-14h26v14h25v-18h27v28h22v-18h38v5h12v-25h20v42h22v-21h17v-34h24v40h21v-13h26v13h19v-15h23v18h18v-29h29v32h29v-13h19v10h21v-28h14v32h17v-19h24v12h17v-18h29v30h18v-14h18v12h29v-16h23v20h19v-13h19v27H0Z" fill="#211e3d"/>
  <path d="M30 127h10m28 0h9m32-11h7m30-13h12m-12 8h12m27 6h13m40-4h13m39 10h13m28-20h9m48-11h11m-11 9h11m-11 9h11m36 7h15m50-12h11m44 19h11m25-16h5m29 10h11m45 4h13m41 8h13m42-10h8" stroke="#ffba90" stroke-dasharray="2 3" stroke-width="2" opacity=".78"/>
  <path d="M0 150c125-9 190-4 278-7s145 18 248 11 201-19 274-11v277H0Z" fill="url(#han-wave)"/>
  <path d="M0 157q130-11 250-5t250 5 300-5" fill="none" stroke="#9e70a0" stroke-opacity=".52" stroke-width="2"/>
  <path d="M25 181h77m13 8h29m34-15h57m32-5h32m36 24h85m-403 36h93m28-10h66m94 16h65m40-23h95m-185 54h78m286-45h72m-34 59h60m-54 32h50m-364 63h64m31-221h45m-368 66h28m25 59h68m-21 30h32" fill="none" stroke="#a783c8" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>
  <path d="M111 160h65l-10 7h-45z M133 174h22l-5 4h-13z M476 209h28l-3 14h-21z M738 204h24l10 35h-42z" fill="#efa3bd" opacity=".16"/>
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12v9c-89-3-130 1-183 12s-99 21-180 20Z" fill="#3c2954"/>
  <path d="M437 189c88 1 129-9 180-20s95-14 183-12" fill="none" stroke="#ffc98d" stroke-width="2"/>
  <path d="M490 198v23h11v-24m242-37v57h10v-56" fill="none" stroke="#3b2d58" stroke-width="5"/>
  <path d="M529 185v-50h7v49m174-21v-45h7v44" fill="#815394" stroke="#bc83a8" stroke-width="2"/>
  <path d="M532 134Q617 205 713 117M461 189l71-55m181-17 68 39" fill="none" stroke="#ecadbc" stroke-opacity=".75" stroke-width="1.5"/>
  <path d="M549 147v37m19-27v24m19-16v13m19-10v7m19-6v2m19-6v3m19-10v7m19-19v18m18-27v25" fill="none" stroke="#ecadbc" stroke-opacity=".52"/>
  <path d="M444 194c36 0 73 0 102-7s55-10 77-14 59-10 81-11 62-2 89-1" fill="none" stroke="#ffda9d" stroke-width="3" stroke-dasharray="2 15" stroke-linecap="round"/>
  <path d="M492 198h17l19 58h-46zm67-9h19l19 67h-54zm70-14h18l19 81h-58zm68-11h18l42 104h-89z" fill="url(#han-beam)" opacity=".37"/>
  <path d="M216 205h68l-13 9h-41Z" fill="#221d41" stroke="#b37eaa"/>
  <path d="M224 204h51v3h-51zM235 197h28l6 7h-40z" fill="#c5869e"/>
  <path d="M236 198h10v5h-10zm15 0h10v5h-10z" fill="#ffe0a2"/>
  <path d="M212 224h81m-62 7h40" stroke="#c892c0" stroke-opacity=".38" stroke-width="2" stroke-linecap="round"/>
  <path d="M0 321c56-18 103-24 150-10 85-35 126 22 230 19 116-1 175-34 216-34 66 0 111-8 204-5v129H0Z" fill="url(#han-land)"/>
  <path d="M0 321c56-18 103-24 150-10 85-35 126 22 230 19 116-1 175-34 216-34 66 0 111-8 204-5" fill="none" stroke="#bf809c" stroke-opacity=".53" stroke-width="3"/>
  <path d="M112 334 242 275 391 314 548 248 692 303" fill="none" stroke="#251d3a" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 331 242 272 391 311 548 245 692 300" fill="none" stroke="#bc867c" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 331 242 272 391 311 548 245 692 300" fill="none" stroke="url(#han-planks)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m183 288 1-47 20-9h62v55m93 15 1-53 40-11 24 11v54m98-50v-38l26-10 28 10v56" fill="none" stroke="#241c35" stroke-width="2"/>
  <path d="M206 271v-27l14-10h44l13 13v24l-15 17h-42zm148 44v-33l17-14h44l16 16v29l-16 17h-45zm164-68v-26l17-13h33l17 14v27l-17 15h-33zm133 57v-33l17-14h51l18 15v31l-18 17h-50z" fill="url(#han-planks)" stroke="#d1a499" stroke-width="2"/>
  <path d="M31 358c64-13 112 4 196 0s132-18 188-8 140 17 211-4 121-16 174-14" fill="none" stroke="#795873" stroke-opacity=".5" stroke-width="6"/>
  <path d="M30 378c64-13 117 2 190 6s141-20 196-9 142 30 213 8 122-19 171-15" fill="none" stroke="#27243c" stroke-width="14"/>
  <path d="M70 327v-39m31 28v-28m-34-1h36v25H67z" fill="#48334d" stroke="#dd9a86" stroke-width="2"/>
  <path d="M73 292h24v14H73z" fill="#a46872"/>
  <path d="M78 297h14m-14 4h14" stroke="#ffe4b2" stroke-width="1" stroke-dasharray="3 2"/>
  <use href="#han-lamp" x="222" y="243"/><use href="#han-lamp" x="372" y="275"/>
  <use href="#han-lamp" x="529" y="221"/><use href="#han-lamp" x="666" y="272"/>
  <path d="M715 277h11v15h-11zm-8 16h24v5h-24z" fill="#ad777c" stroke="#433149"/>
  <path d="M714 276h13" stroke="#ffd19e" stroke-width="2"/>
  <use href="#han-tree" x="39" y="311"/><use href="#han-tree" x="32" y="368"/>
  <use href="#han-tree" x="149" y="354"/><use href="#han-tree" x="210" y="366"/>
  <use href="#han-tree" x="289" y="352"/><use href="#han-tree" x="481" y="363"/>
  <use href="#han-tree" x="578" y="341"/><use href="#han-tree" x="607" y="357"/>
  <use href="#han-tree" x="707" y="348"/><use href="#han-tree" x="779" y="312"/>
  <path d="M262 391h23m27-28h17m97 2h13m96-33h14m207 54h15" stroke="#da8eaf" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 5"/>
`,ae={id:"han",name:{tr:"Han Nehri",ru:"\u0420\u0435\u043A\u0430 \u0425\u0430\u043D"},intro:{tr:"\u0130skeleleri dola\u015F ve festival k\xF6pr\xFCs\xFCn\xFCn \xFC\xE7 fenerini yak.",ru:"\u041E\u0431\u043E\u0439\u0434\u0438 \u043F\u0440\u0438\u0447\u0430\u043B\u044B \u0438 \u0437\u0430\u0436\u0433\u0438 \u0442\u0440\u0438 \u0444\u043E\u043D\u0430\u0440\u044F \u043D\u0430 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u044C\u043D\u043E\u043C \u043C\u043E\u0441\u0442\u0443."},color:"#f5aec6",art:Me,points:Y,paths:[[0,1],[1,2],[2,3],[3,4]],createQuest:we};var se=[{x:100,y:319,label:{tr:"M\xFC\u015Fteri masas\u0131",ru:"\u0421\u0442\u043E\u043B\u0438\u043A \u0433\u043E\u0441\u0442\u044F"}},{x:230,y:312,label:{tr:"Pazar soka\u011F\u0131",ru:"\u0420\u044B\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}},{x:311,y:157,label:{tr:"Tava tezg\xE2h\u0131",ru:"\u0416\u0430\u0440\u043E\u0432\u043D\u044F"}},{x:472,y:290,label:{tr:"Pirin\xE7 tezg\xE2h\u0131",ru:"\u0420\u0438\u0441\u043E\u0432\u0430\u044F \u043B\u0430\u0432\u043A\u0430"}},{x:596,y:147,label:{tr:"Sos tezg\xE2h\u0131",ru:"\u041B\u0430\u0432\u043A\u0430 \u0441\u043E\u0443\u0441\u043E\u0432"}},{x:706,y:300,label:{tr:"\u0130\xE7ecek tezg\xE2h\u0131",ru:"\u041B\u0430\u0432\u043A\u0430 \u043D\u0430\u043F\u0438\u0442\u043A\u043E\u0432"}}],xe=[[0,1],[1,2],[1,3],[2,3],[2,4],[3,4],[3,5],[4,5]],ze=new Map([[2,[{id:"bindaetteok",label:{tr:"Ma\u015F fasulyeli krep",ru:"\u0411\u043B\u0438\u043D \u0438\u0437 \u043C\u0430\u0448\u0430"}},{id:"hotteok",label:{tr:"Tar\xE7\u0131nl\u0131 krep",ru:"\u0411\u043B\u0438\u043D \u0441 \u043A\u043E\u0440\u0438\u0446\u0435\u0439"}}]],[3,[{id:"tteokbokki",label:{tr:"Ac\u0131l\u0131 pirin\xE7 keki",ru:"\u041E\u0441\u0442\u0440\u044B\u0435 \u0440\u0438\u0441\u043E\u0432\u044B\u0435 \u043A\u043B\u0451\u0446\u043A\u0438"}},{id:"gimbap",label:{tr:"Deniz yosunlu pirin\xE7 rulosu",ru:"\u0420\u0438\u0441\u043E\u0432\u044B\u0439 \u0440\u0443\u043B\u0435\u0442 \u0432 \u0432\u043E\u0434\u043E\u0440\u043E\u0441\u043B\u044F\u0445"}}]],[4,[{id:"chili-dip",label:{tr:"Ac\u0131 biber sosu",ru:"\u0421\u043E\u0443\u0441 \u0447\u0438\u043B\u0438"}},{id:"soy-dip",label:{tr:"Ac\u0131s\u0131z soya sosu",ru:"\u041C\u044F\u0433\u043A\u0438\u0439 \u0441\u043E\u0435\u0432\u044B\u0439 \u0441\u043E\u0443\u0441"}}]],[5,[{id:"barley-tea",label:{tr:"So\u011Fuk arpa \xE7ay\u0131",ru:"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u044F\u0447\u043C\u0435\u043D\u043D\u044B\u0439 \u0447\u0430\u0439"}},{id:"sikhye",label:{tr:"So\u011Fuk pirin\xE7 \u015Ferbeti",ru:"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0441\u043B\u0430\u0434\u043A\u0438\u0439 \u0440\u0438\u0441\u043E\u0432\u044B\u0439 \u043D\u0430\u043F\u0438\u0442\u043E\u043A"}}]]]),P=new Map([[2,"bindaetteok"],[3,"gimbap"],[4,"soy-dip"],[5,"barley-tea"]]),$e={bindaetteok:'<ellipse rx="11" ry="7" fill="#ecb96e"/><path d="M-5-2h1m0 4h1m4-6h1m1 4h1m3 2h1" stroke="#718267" stroke-linecap="round"/>',hotteok:'<ellipse rx="11" ry="7" fill="#e99f69"/><path d="M-6 2c-2-8 12-8 12-2 0 4-8 4-8 1 0-2 4-2 4-1" fill="none" stroke="#925040" stroke-width="1.5"/>',gimbap:'<circle r="9" fill="#528576"/><circle r="6.4" fill="#f3ddb5"/><path d="M-3.5-2.8h7v5.6h-7z" fill="#dc8d63"/><circle r="1.7" fill="#719577"/>',tteokbokki:'<path d="M-7 6 6-7m-2 13L9 1" stroke="#d97061" stroke-width="5" stroke-linecap="round"/><path d="M-8 6 7-8" stroke="#f49b72" stroke-linecap="round"/>',"soy-dip":'<ellipse cy="1" rx="10" ry="6" fill="#eed0a6"/><ellipse cy="0" rx="8" ry="4.3" fill="#995f55"/><path d="M-4-1h4" stroke="#fcb08d" stroke-linecap="round"/>',"chili-dip":'<ellipse cy="1" rx="10" ry="6" fill="#eed0a6"/><ellipse cy="0" rx="8" ry="4.3" fill="#e26362"/><path d="M-5 0Q0 3 4-2l1-2" fill="none" stroke="#fff1ba" stroke-linecap="round"/>',"barley-tea":'<path d="M-6-7H6L4.5 8h-9Z" fill="#e1a56b" stroke="#f6ddb5"/><path d="M-3-7v-4h3m0 9 2 2-2 2-2-2Z" fill="none" stroke="#f7e5cd" stroke-linejoin="round"/>',sikhye:'<path d="M-6-7H6L4.5 8h-9Z" fill="#f1d5a4" stroke="#fff0d3"/><path d="M-3-7v-4h3M-2 1h1m3 1h1m-2 3h1" stroke="#a87583" fill="none" stroke-linecap="round"/>'};function oe(e,r){let n=[...P.keys()].map((l,h)=>{let i=$e[e.get(l)];return`
      <g transform="translate(${56+38*h} 23)">
        <circle r="15" fill="${i?"#54394b":"#2c1f37"}" stroke="#e2a884" stroke-opacity="${i?".7":".33"}"/>
        ${i??'<circle r="2" fill="#caa49e" opacity=".65"/>'}
      </g>`}).join("");return`
    <g transform="translate(294 348)">
      <rect x="1" y="3" width="211" height="45" rx="22.5" fill="#180f21" opacity=".85"/>
      <rect width="211" height="45" rx="22.5" fill="#38263e" stroke="${r?"#aaca92":"#a66f6d"}"/>
      ${r?'<path d="m13 23 5 5 10-12" fill="none" stroke="#ccedb3" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M11 18h17l2 14H9Z" fill="#b5756b"/><path d="M15 20v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#ffdbb2" stroke-width="1.6"/>'}
      ${n}
    </g>`}var Ze={tr:{start:"Bir m\xFC\u015Fteri sipari\u015F vermek i\xE7in masada bekliyor.",startAway:"Sipari\u015Fi almak i\xE7in \xF6nce m\xFC\u015Fteri masas\u0131na u\u011Fra.",take:"Sipari\u015Fi al",request:"Sipari\u015F: ma\u015F fasulyeli bir tava at\u0131\u015Ft\u0131rmal\u0131\u011F\u0131, yosuna sar\u0131lm\u0131\u015F pirin\xE7, ac\u0131s\u0131z sos ve so\u011Fuk, \u015Fekersiz bir i\xE7ecek.",selection:(e,r)=>`Sepet: ${e}/${r}.`,carrying:e=>`Buradan ald\u0131\u011F\u0131n: ${e}.`,return:"Sepet dolu. Teslim etmek i\xE7in masaya d\xF6n.",deliver:"Sipari\u015Fi teslim et",wrong:e=>`M\xFC\u015Fteri \u015Fu tezg\xE2hlardaki \xFCr\xFCnleri de\u011Fi\u015Ftirmeni istiyor: ${e}.`,complete:"M\xFC\u015Fteri sipari\u015Fi be\u011Fendi. Gwangjang Pazar\u0131 damgas\u0131 senin!"},ru:{start:"\u0413\u043E\u0441\u0442\u044C \u0436\u0434\u0451\u0442 \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C \u0438 \u0433\u043E\u0442\u043E\u0432 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0437\u0430\u043A\u0430\u0437.",startAway:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u0441\u0442\u043E\u043B\u0438\u043A\u0443 \u0433\u043E\u0441\u0442\u044F \u0438 \u043F\u0440\u0438\u043C\u0438 \u0437\u0430\u043A\u0430\u0437.",take:"\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0437\u0430\u043A\u0430\u0437",request:"\u0417\u0430\u043A\u0430\u0437: \u0437\u0430\u043A\u0443\u0441\u043A\u0430 \u0438\u0437 \u043C\u0430\u0448\u0430 \u0441 \u0436\u0430\u0440\u043E\u0432\u043D\u0438, \u0440\u0438\u0441 \u0432 \u0432\u043E\u0434\u043E\u0440\u043E\u0441\u043B\u044F\u0445, \u043D\u0435\u043E\u0441\u0442\u0440\u044B\u0439 \u0441\u043E\u0443\u0441 \u0438 \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u043D\u0430\u043F\u0438\u0442\u043E\u043A \u0431\u0435\u0437 \u0441\u0430\u0445\u0430\u0440\u0430.",selection:(e,r)=>`\u0412 \u043A\u043E\u0440\u0437\u0438\u043D\u0435: ${e}/${r}.`,carrying:e=>`\u0422\u044B \u0432\u0437\u044F\u043B\u0430 \u0437\u0434\u0435\u0441\u044C: ${e}.`,return:"\u041A\u043E\u0440\u0437\u0438\u043D\u0430 \u043F\u043E\u043B\u043D\u0430. \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F \u043A \u0441\u0442\u043E\u043B\u0438\u043A\u0443 \u0441 \u0437\u0430\u043A\u0430\u0437\u043E\u043C.",deliver:"\u041E\u0442\u043D\u0435\u0441\u0442\u0438 \u0437\u0430\u043A\u0430\u0437",wrong:e=>`\u0413\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0441\u0438\u0442 \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438\u0437 \u044D\u0442\u0438\u0445 \u043B\u0430\u0432\u043E\u043A: ${e}.`,complete:"\u0413\u043E\u0441\u0442\u044E \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u043B\u0441\u044F \u0437\u0430\u043A\u0430\u0437. \u0428\u0442\u0430\u043C\u043F \u0440\u044B\u043D\u043A\u0430 \u041A\u0432\u0430\u043D\u0447\u0436\u0430\u043D \u0442\u0432\u043E\u0439!"}};function Se(){let e=new Map,r=!1,n=!1,o=[];function l(i,a){let t=Ze[a];if(n)return{hint:t.complete,actions:[],complete:n,overlay:oe(e,n)};if(!r)return{hint:i===0?t.start:t.startAway,actions:i===0?[{id:"take-order",label:t.take}]:[],complete:n};let s=e.size===P.size,f=ze.get(i)??[],g=f.find(({id:p})=>p===e.get(i)),u=[t.request,t.selection(e.size,P.size)];g&&u.push(t.carrying(g.label[a])),s&&i!==0&&!o.length&&u.push(t.return),o.length&&u.push(t.wrong(o.map(p=>se[p].label[a]).join(", ")));let d=f.map(({id:p,label:c})=>({id:p,label:c[a]}));return i===0&&s&&d.push({id:"deliver",label:t.deliver}),{hint:u.join(" "),actions:d,complete:n,overlay:oe(e,n)}}function h(i,a,t){let s=l(i,t);return s.actions.some(({id:f})=>f===a)?(a==="take-order"?r=!0:a==="deliver"?(o=[...P].filter(([f,g])=>e.get(f)!==g).map(([f])=>f),n=o.length===0):(e.set(i,a),o=o.filter(f=>f!==i||P.get(i)!==a)),l(i,t)):s}return{view:l,act:h}}function N(e,r,n,o,l){return`
    <g transform="translate(${e} ${r})">
      <ellipse cx="0" cy="28" rx="94" ry="68" fill="url(#gw-market-pool)"/>
      <path d="M-65 47-49 57h113l21-10-12-5H-68Z" fill="#140f20" opacity=".8"/>
      <path d="M-54-10v57m108-57v57" stroke="#573345" stroke-width="5"/>
      <rect x="-53" y="12" width="106" height="27" fill="#382536"/>
      <path d="M-53 12h106v8H-53z" fill="#a76b60"/>
      <path d="M-44 25v10m21-10v10m21-10v10m21-10v10m23-10v10"
        stroke="#6b4450" stroke-width="1.5"/>
      <path d="M-54-36h107L69-12H-68Z" fill="${n}"/>
      <path d="M-39-36h17l-5 24h-20Zm52 0h18l6 24H16Zm30 0h10L69-12H53Z" fill="${o}"/>
      <path d="M-68-12h137v6q-9 10-17 1-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-17 0-9 9-18 0Z" fill="${o}"/>
      <path d="M-64-12H65" stroke="#ffedc9" stroke-opacity=".56" stroke-width="1.4"/>
      <circle cx="-56" cy="-1" r="3" fill="#fff0b0"/>
      <circle cx="57" cy="-1" r="3" fill="#fff0b0"/>
      ${l}
    </g>`}var He=`
  <defs>
    <linearGradient id="gw-market-sky" x2="0" y2="1">
      <stop stop-color="#211633"/><stop offset="1" stop-color="#4c2947"/>
    </linearGradient>
    <linearGradient id="gw-market-floor" x2="0" y2="1">
      <stop stop-color="#633a50"/><stop offset="1" stop-color="#2a1b37"/>
    </linearGradient>
    <radialGradient id="gw-market-pool" cy=".35">
      <stop stop-color="#ed986f" stop-opacity=".42"/><stop offset="1" stop-color="#ed986f" stop-opacity="0"/>
    </radialGradient>
    <pattern id="gw-market-bricks" width="48" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-19)">
      <path d="M0 0h48v10H0M24 10v10M0 0v10" fill="none" stroke="#f4b597" stroke-opacity=".13"/>
    </pattern>
    <g id="gw-market-lantern">
      <path d="M0-12v7m0 12v5" stroke="#e37b63" stroke-width="1.3"/>
      <path d="M-6-4Q0-8 6-4v7q-6 7-12 0Z" fill="#f8795b"/>
      <ellipse cy="0" rx="2.8" ry="5.6" fill="#ffd28c"/>
      <path d="M-4-5h8M-4 5h8" stroke="#ffe0a2" stroke-width="1.1"/>
    </g>
  </defs>
  <rect width="800" height="420" fill="url(#gw-market-sky)"/>
  <circle cx="104" cy="43" r="23" fill="#e99697" opacity=".14"/>
  <circle cx="104" cy="43" r="16" fill="#f3c7b1" opacity=".82"/>
  <path d="M0 110V70h45v24h13V56h29v59h45V86h33v13h18V54h51v39h49V79h33v32h32V59h34V39h10v20h19v49h38V84h38v10h31V67h60v43h54V81h57v22h19V60h33v12h59v35h64v78H0Z" fill="#22182f"/>
  <path d="M26 93v4m48-32v8m70 24v4m62-35v4m152 6v8m15-8v8m194-7v6m18-6v6m70 10v7m71-19v6"
    stroke="#e39f82" stroke-opacity=".49" stroke-width="4" stroke-linecap="round"/>
  <path d="M0 174Q159 158 271 109Q409 123 539 109Q662 126 800 164V420H0Z" fill="url(#gw-market-floor)"/>
  <path d="M0 174Q159 158 271 109Q409 123 539 109Q662 126 800 164V420H0Z" fill="url(#gw-market-bricks)"/>
  <path d="M0 386Q172 346 236 279T331 146M238 283Q381 246 467 263T800 344M471 263Q539 213 607 139" fill="none" stroke="#a47176" stroke-opacity=".24" stroke-width="37"/>
  <path d="M0 385Q172 345 236 279M360 262q71-13 110 0M720 329l80 15" fill="none" stroke="#f9b9a2" stroke-opacity=".25" stroke-width="1.5"/>
  <g fill="#302036" stroke="#704459" stroke-width="2">
    <path d="M0 0h800v13l-58 11H604l-30-10H438l-47 10H273L232 13H143l-50 13H0Z"/>
    <path d="M0 113h93l31 33-37 16H0ZM669 114h131v54h-88l-55-39Z"/>
    <path d="M0 420v-19l58-19h124l23 13h147l50 18h107l32-16h186l45-17 28 4v36Z"/>
  </g>
  <g fill="none" stroke="#ab726f" stroke-opacity=".44">
    <path d="M12 122h76l20 23m571-23h107m-704 272h101l23 13m340 1h171"/>
    <path d="M0 52Q195 108 398 42Q584 97 800 42" stroke="#1b142c" stroke-width="2"/>
    <path d="M195 181q62-14 123-28m58 176q98-23 169 4m95 27 94 18" />
  </g>
  <g>
    <use href="#gw-market-lantern" x="48" y="69"/><use href="#gw-market-lantern" x="143" y="83"/>
    <use href="#gw-market-lantern" x="228" y="82"/><use href="#gw-market-lantern" x="349" y="62"/>
    <use href="#gw-market-lantern" x="431" y="62"/><use href="#gw-market-lantern" x="511" y="76"/>
    <use href="#gw-market-lantern" x="642" y="77"/><use href="#gw-market-lantern" x="761" y="62"/>
  </g>
  <g transform="translate(95 244)">
    <ellipse cx="0" cy="15" rx="94" ry="76" fill="url(#gw-market-pool)"/>
    <path d="M-37 20v33m70-33v33" stroke="#58384b" stroke-width="5"/>
    <ellipse cy="22" rx="48" ry="21" fill="#9a635d"/>
    <ellipse cy="18" rx="48" ry="17" fill="#c3876c" stroke="#e4a77b" stroke-width="2"/>
    <path d="m-5 7 28-4 9 10-28 4z" fill="#f3dbb3"/>
    <path d="m4 8 13-2m-11 5 17-2" stroke="#c59079" stroke-width="1"/>
    <ellipse cx="-21" cy="18" rx="12" ry="5" fill="#f8d7aa"/>
    <path d="M-27 4h12l-2 14h-8Z" fill="#a64b51" stroke="#ef9a6d"/>
    <path d="M56-10h23v18H56zm-123 38h21v16h-21z" fill="#a9656f"/>
    <path d="M59 8v9m18-9v9m-141 27v8m15-8v8" stroke="#452b41" stroke-width="3"/>
  </g>
  ${N(311,100,"#d76c65","#edaa75",`
      <ellipse cx="-19" cy="10" rx="24" ry="8" fill="#30242e" stroke="#5b4449" stroke-width="2"/>
      <ellipse cx="-25" cy="8" rx="9" ry="4.3" fill="#e6ab61"/>
      <ellipse cx="-9" cy="10" rx="8" ry="4" fill="#f2bc71"/>
      <path d="M5 10 21 5" stroke="#453341" stroke-width="3"/>
      <path d="M-25 1q-5-5 1-9m14 8q-5-5 1-9" fill="none" stroke="#ffedcc" stroke-opacity=".65"/>
    `)}
  ${N(472,231,"#4e8980","#93ac8a",`
      <ellipse cy="10" rx="31" ry="6.5" fill="#e1a77b"/>
      <g fill="#35756d" stroke="#bce0a7" stroke-width="1.2">
        <ellipse cx="-16" cy="8" rx="7" ry="4.6"/><ellipse cx="-1" cy="9" rx="7" ry="4.6"/><ellipse cx="15" cy="10" rx="7" ry="4.6"/>
      </g>
      <path d="M-17 8h2m13 1h2m14 1h2" stroke="#f5ba88" stroke-width="2"/>
    `)}
  ${N(596,90,"#af5b71","#d999a1",`
      <path d="M-27 10v-8l3-3v-4h5v4l3 3v8Zm15 2V3l3-3v-5h5v5l3 3v9Zm16 1V5l3-3v-4h5v4l3 3v8Z" fill="#d9756d" stroke="#f9c894" stroke-width="1"/>
      <ellipse cx="26" cy="11" rx="10" ry="4" fill="#7f493b" stroke="#e9b888"/>
    `)}
  ${N(706,240,"#80649c","#bf93ba",`
      <path d="M-28 0h16l-2 14h-12Zm22-3h15L7 12H-4Zm21 3h16l-2 14H17Z" fill="#d99466" stroke="#ffd8a4" stroke-width="1.2"/>
      <path d="M-21 1v-5l4-3M1-1v-6l4-3M23 2v-6l4-3" fill="none" stroke="#f4d0c0" stroke-width="1.4"/>
    `)}
  <g fill="#3b283e" stroke="#825563" stroke-width="1.5">
    <path d="M156 167h47l-7 32h-35zm207 206h58l-7 19h-44zm263-29h35l-5 22h-25zm127-138h38l-8 24h-24z"/>
  </g>
  <g fill="#79917f">
    <path d="M179 175q-17-2-26-15 17-1 26 15 0-15 14-24 0 16-14 24 12-6 23-5-10 10-23 5Z"/>
    <path d="M644 350q-11-3-16-13 12 0 16 13 0-11 10-17 0 12-10 17 10-3 15-3-5 7-15 3Z"/>
  </g>
  <g fill="#edb18a" opacity=".58">
    <circle cx="217" cy="219" r="2"/><circle cx="251" cy="364" r="2"/><circle cx="334" cy="327" r="2.3"/>
    <circle cx="532" cy="294" r="2"/><circle cx="569" cy="369" r="1.9"/><circle cx="725" cy="375" r="2"/>
    <circle cx="752" cy="181" r="2.2"/><circle cx="55" cy="194" r="2"/>
  </g>`,ie={id:"market",name:{tr:"Gwangjang Pazar\u0131",ru:"\u0420\u044B\u043D\u043E\u043A \u041A\u0432\u0430\u043D\u0447\u0436\u0430\u043D"},intro:{tr:"M\xFC\u015Fterinin sipari\u015Fini dinle, d\xF6rt tezg\xE2htan al\u0131\u015Fveri\u015F yap ve sepeti masaya g\xF6t\xFCr.",ru:"\u041F\u0440\u0438\u043C\u0438 \u0437\u0430\u043A\u0430\u0437 \u0433\u043E\u0441\u0442\u044F, \u0432\u044B\u0431\u0435\u0440\u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0432 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043B\u0430\u0432\u043A\u0430\u0445 \u0438 \u043E\u0442\u043D\u0435\u0441\u0438 \u043A\u043E\u0440\u0437\u0438\u043D\u0443 \u043A \u0441\u0442\u043E\u043B\u0438\u043A\u0443."},color:"#ffc183",art:He,points:se,paths:xe,createQuest:Se};var he=[{x:105,y:329,label:{tr:"Tepe giri\u015Fi",ru:"\u0412\u0445\u043E\u0434 \u043D\u0430 \u0445\u043E\u043B\u043C"}},{x:246,y:256,label:{tr:"Fener teras\u0131",ru:"\u0422\u0435\u0440\u0440\u0430\u0441\u0430 \u0444\u043E\u043D\u0430\u0440\u0435\u0439"}},{x:410,y:301,label:{tr:"\xC7am seyirli\u011Fi",ru:"\u0421\u043E\u0441\u043D\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430"}},{x:547,y:251,label:{tr:"R\xFCzg\xE2r balkonu",ru:"\u0411\u0430\u043B\u043A\u043E\u043D \u0432\u0435\u0442\u0440\u043E\u0432"}},{x:674,y:170,label:{tr:"G\xF6zlemevi",ru:"\u041E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0438\u044F"}}],Ae=[[0,1],[1,2],[1,3],[2,3],[3,4]],R={gold:{x:185,y:166,color:"#ffc977",symbol:"\u2726",tr:"K\u0131v\u0131lc\u0131m",ru:"\u0418\u0441\u043A\u0440\u0430",shape:"M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5Z"},rose:{x:102,y:112,color:"#ffa7cb",symbol:"\u25B2",tr:"\xDC\xE7gen",ru:"\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A",shape:"M0-9 9 7H-9Z"},teal:{x:188,y:72,color:"#88efdc",symbol:"\u25C6",tr:"Elmas",ru:"\u0420\u043E\u043C\u0431",shape:"M0-10 8 0 0 10-8 0Z"},violet:{x:269,y:112,color:"#c4a4ff",symbol:"\u271A",tr:"Art\u0131",ru:"\u041F\u043B\u044E\u0441",shape:"M-3-9h6v6h6v6H3v6h-6V3h-6v-6h6Z"},white:{x:305,y:70,color:"#fff2db",symbol:"\u25CB",tr:"Halka",ru:"\u041A\u043E\u043B\u044C\u0446\u043E",shape:"M-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0Zm4 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0Z"}},Le=["gold","rose","teal","violet"],X={1:{tr:"U\xE7urtman\u0131n ipi k\u0131v\u0131lc\u0131mda ba\u015Flar. \u0130kinci i\u015Faret \xFC\xE7gen.",ru:"\u0425\u0432\u043E\u0441\u0442 \u0437\u043C\u0435\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0443 \u0438\u0441\u043A\u0440\u044B. \u0412\u0442\u043E\u0440\u043E\u0439 \u0437\u043D\u0430\u043A \u2014 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A."},2:{tr:"Elmas, \xFC\xE7genin hemen ard\u0131ndan gelir.",ru:"\u0420\u043E\u043C\u0431 \u0438\u0434\u0451\u0442 \u0441\u0440\u0430\u0437\u0443 \u0437\u0430 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u043C."},3:{tr:"Art\u0131 u\xE7urtmay\u0131 tamamlar. Halka bu desenin d\u0131\u015F\u0131nda kal\u0131r.",ru:"\u041F\u043B\u044E\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442 \u0437\u043C\u0435\u044F. \u041A\u043E\u043B\u044C\u0446\u043E \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432\u043D\u0435 \u0443\u0437\u043E\u0440\u0430."}},J={tr:{intro:"\xDC\xE7 seyir noktas\u0131nda g\xF6ky\xFCz\xFCn\xFC incele, g\xF6zlemevinde Sofia\u2019n\u0131n u\xE7urtmas\u0131n\u0131 y\u0131ld\u0131zlardan \xE7iz.",start:"Fener teras\u0131, \xE7am seyirli\u011Fi ve r\xFCzg\xE2r balkonundaki \xFC\xE7 ipucunu topla.",found:"Bulunan ipu\xE7lar\u0131",observe:"G\xF6ky\xFCz\xFCn\xFC incele",visit:"Buradan u\xE7urtman\u0131n bir par\xE7as\u0131 g\xF6r\xFCn\xFCyor.",missing:"\u0130pucu i\xE7in u\u011Framan gereken yerler",connect:"\u0130pu\xE7lar\u0131n\u0131 s\u0131rayla uygula. U\xE7urtma i\xE7in d\xF6rt y\u0131ld\u0131z se\xE7.",selected:"Ba\u011Flanan y\u0131ld\u0131zlar",undo:"Son y\u0131ld\u0131z\u0131 \xE7\u0131kar",check:"U\xE7urtmay\u0131 kontrol et",retry:"Bu s\u0131ra ipu\xE7lar\u0131na uymuyor. Son y\u0131ld\u0131z\u0131 \xE7\u0131kar\u0131p s\u0131ray\u0131 d\xFCzeltebilir veya ba\u015Ftan \xE7izebilirsin.",reset:"Ba\u015Ftan \xE7iz",done:"U\xE7urtma g\xF6ky\xFCz\xFCnde parl\u0131yor. Namsan damgan\u0131 kazand\u0131n!"},ru:{intro:"\u0418\u0437\u0443\u0447\u0438 \u043D\u0435\u0431\u043E \u043D\u0430 \u0442\u0440\u0451\u0445 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u0445, \u0430 \u0432 \u043E\u0431\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0438\u0438 \u0441\u043E\u0431\u0435\u0440\u0438 \u0438\u0437 \u0437\u0432\u0451\u0437\u0434 \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u043E\u0433\u043E \u0437\u043C\u0435\u044F \u0421\u043E\u0444\u0438\u0438.",start:"\u041D\u0430\u0439\u0434\u0438 \u0442\u0440\u0438 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0435 \u0444\u043E\u043D\u0430\u0440\u0435\u0439, \u0443 \u0441\u043E\u0441\u0435\u043D \u0438 \u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u0435 \u0432\u0435\u0442\u0440\u043E\u0432.",found:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043E\u043A \u043D\u0430\u0439\u0434\u0435\u043D\u043E",observe:"\u0418\u0437\u0443\u0447\u0438\u0442\u044C \u043D\u0435\u0431\u043E",visit:"\u041E\u0442\u0441\u044E\u0434\u0430 \u0432\u0438\u0434\u043D\u0430 \u0447\u0430\u0441\u0442\u044C \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u043E\u0433\u043E \u0437\u043C\u0435\u044F.",missing:"\u0417\u0430\u0433\u043B\u044F\u043D\u0438 \u0441\u044E\u0434\u0430 \u0437\u0430 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430\u043C\u0438",connect:"\u0421\u043B\u0435\u0434\u0443\u0439 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430\u043C \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u0412\u044B\u0431\u0435\u0440\u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0437\u0432\u0435\u0437\u0434\u044B \u0434\u043B\u044F \u0437\u043C\u0435\u044F.",selected:"\u0421\u043E\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\u0435 \u0437\u0432\u0451\u0437\u0434\u044B",undo:"\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044E\u044E \u0437\u0432\u0435\u0437\u0434\u0443",check:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0443\u0437\u043E\u0440",retry:"\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430\u043C\u0438. \u0423\u0431\u0435\u0440\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044E\u044E \u0437\u0432\u0435\u0437\u0434\u0443 \u0438\u043B\u0438 \u043D\u0430\u0447\u043D\u0438 \u0437\u0430\u043D\u043E\u0432\u043E.",reset:"\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E",done:"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0437\u043C\u0435\u0439 \u0441\u0438\u044F\u0435\u0442 \u0432 \u043D\u0435\u0431\u0435. \u0422\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430 \u0448\u0442\u0430\u043C\u043F \u041D\u0430\u043C\u0441\u0430\u043D\u0430!"}};function le(e,r){let n=e.map(a=>R[a]),l=(r?[...n,n[0]]:n).map(({x:a,y:t})=>`${a},${t}`).join(" "),h=n.map(({x:a,y:t})=>`<circle cx="${a}" cy="${t}" r="14"/>`).join("");return`<g stroke="#fff1d2" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="${l}" opacity=".72"/>${h}${r?'<path d="M185 176c-9 11 8 12 3 21s-15 9-16 17m7-16 13 3m-17 4-9 3"/>':""}
  </g>`}function Ge(){let e=new Set,r=[],n=!1,o=!1;function l(i,a){let t=J[a];if(o)return{hint:t.done,actions:[],complete:o,overlay:le(r,o)};if(X[i]){let d=e.has(i);return{hint:d?`${X[i][a]} \xB7 ${t.found} ${e.size}/3`:t.visit,actions:d?[]:[{id:"observe",label:t.observe}],complete:o}}if(i!==4)return{hint:t.start,actions:[],complete:o};if(e.size<3){let p=[1,2,3].filter(c=>!e.has(c)).map(c=>he[c].label[a]).join(", ");return{hint:`${t.missing} \xB7 ${p}`,actions:[],complete:o}}let s=r.map(d=>R[d][a]).join(" \u2192 "),f=Object.values(X).map(d=>d[a]).join(" "),g=[n?t.retry:t.connect,f,`${t.selected} ${r.length}/4${s?` \xB7 ${s}`:""}`].join(" "),u=r.length===4?[{id:"check",label:t.check}]:Object.entries(R).filter(([d])=>!r.includes(d)).map(([d,p])=>({id:d,label:`${p.symbol} ${p[a]}`}));return r.length&&u.push({id:"undo",label:t.undo}),r.length>1&&u.push({id:"reset",label:t.reset}),{hint:g,actions:u,complete:o,overlay:r.length?le(r,o):""}}function h(i,a,t){if(!l(i,t).actions.some(s=>s.id===a))return l(i,t);switch(n=!1,a){case"observe":e.add(i);break;case"undo":r.pop();break;case"reset":r.length=0;break;case"check":o=Le.every((s,f)=>s===r[f]),n=!o;break;default:r.push(a)}return l(i,t)}return{view:l,act:h}}var Ce=Object.values(R).map(({x:e,y:r,color:n,shape:o})=>`
  <circle cx="${e}" cy="${r}" r="14" fill="${n}" opacity=".16"/>
  <path d="${o}" transform="translate(${e} ${r})" fill="${n}" fill-rule="evenodd"/>
`).join(""),je=`
  <defs>
    <linearGradient id="nt-namsan-sky" x2="0" y2="1">
      <stop stop-color="#161735"/>
      <stop offset=".62" stop-color="#343366"/>
      <stop offset="1" stop-color="#9b5670"/>
    </linearGradient>
    <linearGradient id="nt-namsan-hill" x2=".82" y2="1">
      <stop stop-color="#2e585d"/>
      <stop offset=".63" stop-color="#182e45"/>
      <stop offset="1" stop-color="#151b36"/>
    </linearGradient>
    <linearGradient id="nt-namsan-tower" x2="1" y2="0">
      <stop stop-color="#6f61a5"/>
      <stop offset=".5" stop-color="#dfbbd8"/>
      <stop offset="1" stop-color="#755881"/>
    </linearGradient>
    <radialGradient id="nt-namsan-moon">
      <stop stop-color="#ffe2c9" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffe2c9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nt-namsan-lamp">
      <stop stop-color="#ffce91" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffce91" stop-opacity="0"/>
    </radialGradient>
    <pattern id="nt-namsan-windows" width="32" height="22" patternUnits="userSpaceOnUse">
      <path d="M5 4h3m8 0h3m7 11h3M8 15h3" stroke="#f6af9d" stroke-width="2" opacity=".55"/>
    </pattern>
    <path id="nt-namsan-city-shape" d="M0 219h14v-18h11v18h13v-32h18v20h14v-14h14v39h9v-22h24v-17h11v34h9v-14h16v31h11v-24h22v-35h11v34h23v-50h20v42h15v-25h20v32h13v-10h15v23h16v-45h16v24h15v-34h17v44h18v-24h15v21h20v-30h12v17h14v-29h23v33h13v-13h16v33h22v-50h12v27h23v-21h27v19h20v-15h14v31h13v-22h10v-24h16v25h28v-22h26v29h20v-47h24v29h17v-26h19v33h25v-27h13v-12h25v59H0Z"/>
    <g id="nt-namsan-pine">
      <path d="M0 0h3v27H0z" fill="#624c67"/>
      <path d="M1 0-9 13h5l-10 11h30L6 13h5Z" fill="#25585a"/>
      <path d="M1 0 1 24h15L6 13h5Z" fill="#37706a"/>
    </g>
    <g id="nt-namsan-lantern">
      <circle cy="-11" r="20" fill="url(#nt-namsan-lamp)" opacity=".64"/>
      <path d="M0 0v-17h10" fill="none" stroke="#e0b0aa" stroke-width="2"/>
      <path d="M5-15h9l-2 7H7Z" fill="#ffdb9a"/>
      <path d="M5-15h9" stroke="#884f68" stroke-width="2"/>
    </g>
  </defs>
  <path d="M0 0h800v420H0Z" fill="url(#nt-namsan-sky)"/>
  <circle cx="545" cy="72" r="78" fill="url(#nt-namsan-moon)" opacity=".41"/>
  <path d="M571 52a27 27 0 1 1-39-5c-1 18 20 33 39 5Z" fill="#ffe1c1"/>
  <path d="M23 32h3m34 75h3m285-68h3m37 100h3m47-68h3m41 52h3m92-108h3m174 101h3m16-52h3M424 31h3m53 128h3m148-91h3" stroke="#ebe4fc" stroke-width="2" stroke-linecap="round" opacity=".8"/>
  <path d="M33 176c55-14 123-17 163-15m207-64c32-12 68-15 119-13m48 41c45-10 112-16 171-15m-354 73c53-13 110-14 187-14" fill="none" stroke="#d1a5d5" stroke-width="3" opacity=".19" stroke-linecap="round"/>
  <path d="M32 105h316m-158-69v154M65 143h250M67 77h250M110 57v109m154-109v109" stroke="#aaa5d7" opacity=".15" stroke-dasharray="2 6" fill="none"/>
  <rect x="66" y="54" width="254" height="132" rx="8" fill="#1e1e3d" fill-opacity=".72" stroke="#aca2dd" stroke-opacity=".31"/>
  <path d="M72 71V60h12m218 0h12v11m0 98v11h-12m-218 0H72v-11" stroke="#c3a9e3" stroke-opacity=".65" fill="none"/>
  ${Ce}
  <g opacity=".78"><use href="#nt-namsan-city-shape" fill="#53415d"/><use href="#nt-namsan-city-shape" fill="url(#nt-namsan-windows)"/></g>
  <path d="M0 265c61-40 118-54 180-52 82 3 127 43 198 47 122 8 151-58 242-65 61-5 116 5 180-20v245H0Z" fill="#365964"/>
  <path d="M0 317c87-12 146-89 216-93 99-5 132 72 201 43 34-14 65-48 109-61 36-11 60-10 91-25 34-17 74-43 103-45 30-2 68 19 80 25v259H0Z" fill="url(#nt-namsan-hill)"/>
  <path d="M0 375c46 0 87-9 136-46 60-47 118-47 158-29m-237 74c78-32 99-60 163-60 45 0 109 34 174 23 62-11 103-70 153-76m10 51c36-13 80-50 107-73 47-42 85-54 136-40M294 380c59 13 121-4 174-31s83-34 124-40" fill="none" stroke="#7ea8a8" stroke-opacity=".18"/>
  <path d="M105 329 246 256 410 301 547 251 674 170M246 256l301-5" fill="none" stroke="#a97788" stroke-width="21" stroke-linejoin="round" stroke-linecap="round" opacity=".44"/>
  <path d="M105 329 246 256 410 301 547 251 674 170M246 256l301-5" fill="none" stroke="#deb2a4" stroke-width="2" opacity=".48"/>
  <path d="M73 331v-36h64v36m-66-34 34-23 34 23m-57 7h46" fill="none" stroke="#d8aeae" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M199 258v-15h94v15m-87-16v-11m25 11v-11m25 11v-11m26 11v-11" fill="none" stroke="#c49da4" stroke-width="2"/>
  <use href="#nt-namsan-lantern" x="202" y="249"/>
  <use href="#nt-namsan-lantern" x="276" y="249"/>
  <use href="#nt-namsan-pine" x="375" y="274"/>
  <use href="#nt-namsan-pine" x="443" y="277"/>
  <use href="#nt-namsan-pine" x="457" y="288"/>
  <use href="#nt-namsan-pine" x="472" y="314" opacity=".72"/>
  <path d="M517 237h58m-49 0v-11m17 11v-11m18 11v-11m-39 1c18-5 36-5 54 0m-26 13 23 16m-60-17-10 14" fill="none" stroke="#bcaad4" stroke-width="2" stroke-linecap="round"/>
  <path d="M539 224v-14l12 4-12 4m28 6v-17l13 5-13 4" fill="none" stroke="#feb2b7" stroke-width="2" stroke-linejoin="round"/>
  <path d="M654 165h76l-13-15h-49Z" fill="#8f6c99" stroke="#eac3d8" stroke-width="2"/>
  <path d="M654 165h76v10h-76Z" fill="#483857"/>
  <path d="M677 151 686 69h12l8 82Z" fill="url(#nt-namsan-tower)"/>
  <path d="M692 23v43m0-31 6 3m-6 7-6 3" fill="none" stroke="#f3b1cc" stroke-width="3" stroke-linecap="round"/>
  <path d="M679 58h26l7 7-4 11h-32l-4-11Z" fill="#aa78a6" stroke="#e8a9c7" stroke-width="2"/>
  <path d="M676 67h32m-28 3h24m-20 23h18" stroke="#ffdbaa" stroke-width="2" stroke-linecap="round"/>
  <path d="M686 117h12m-13 9h14m-15 10h16" stroke="#eee0eb" stroke-width="2" opacity=".52"/>
  <use href="#nt-namsan-lantern" x="637" y="171"/>
  <use href="#nt-namsan-lantern" x="736" y="179"/>
  <g opacity=".86">
    <use href="#nt-namsan-pine" x="37" y="349" transform="scale(1.09 1)"/>
    <use href="#nt-namsan-pine" x="64" y="369"/>
    <use href="#nt-namsan-pine" x="167" y="350"/>
    <use href="#nt-namsan-pine" x="188" y="341"/>
    <use href="#nt-namsan-pine" x="232" y="375"/>
    <use href="#nt-namsan-pine" x="736" y="264"/>
    <use href="#nt-namsan-pine" x="752" y="285"/>
    <use href="#nt-namsan-pine" x="774" y="239"/>
    <use href="#nt-namsan-pine" x="761" y="355"/>
    <use href="#nt-namsan-pine" x="792" y="347"/>
  </g>
  <path d="M0 404c81-16 132-16 195-9 123 15 245 13 335-22 115-45 193-28 270-69v116H0Z" fill="#121832" opacity=".64"/>
`,ce={id:"namsan",name:{tr:"Namsan Tepesi",ru:"\u0425\u043E\u043B\u043C \u041D\u0430\u043C\u0441\u0430\u043D"},intro:{tr:J.tr.intro,ru:J.ru.intro},color:"#c4a4ff",art:je,points:he,paths:Ae,createQuest:Ge};var O=Object.freeze(["han","market","namsan"]),de=e=>`seoulEncore:v2:nightTour:${e}`;function pe(e=()=>globalThis.localStorage){let r=new Set,n=new Set;function o(){try{let a=e();n=new Set(O.filter(t=>a.getItem(de(t))==="1"))}catch{}let h=new Set([...r,...n]),i=new Set([...r].filter(a=>!n.has(a)));return{earned:h,pending:i}}function l(h){if(!O.includes(h))throw new RangeError(`Unknown night tour route: ${h}`);let a=!o().earned.has(h);if(r.add(h),!n.has(h))try{e().setItem(de(h),"1"),n.add(h)}catch{}return{...o(),saved:n.has(h),first:a}}return{read:o,award:l}}var Te="http://www.w3.org/2000/svg";var Ee={tr:{back:"Tur haritas\u0131na d\xF6n",moves:"Yak\u0131ndaki duraklar",walking:"Yolda\u2026"},ru:{back:"\u041A \u043A\u0430\u0440\u0442\u0435 \u0442\u0443\u0440\u0430",moves:"\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438",walking:"\u0412 \u043F\u0443\u0442\u0438\u2026"}};function H(e,r,n){let o=document.createElement(e);return o.className=r,n!==void 0&&(o.textContent=n),o}function S(e,r){let n=document.createElementNS(Te,e);for(let[o,l]of Object.entries(r))n.setAttribute(o,l);return n}function I(e,r){let n=H("button",e,r);return n.type="button",n}function fe(e,r){return Math.hypot(r.x-e.x,r.y-e.y)}function Qe(e,r,n,o){let l=e.map(()=>1/0),h=[],i=new Set(e.keys());for(l[n]=0;i.size;){let a;for(let t of i)(a===void 0||l[t]<l[a])&&(a=t);if(!Number.isFinite(l[a]))break;if(a===o){let t=[];for(let s=o;s!==n;s=h[s])t.push(s);return t.reverse()}i.delete(a);for(let t of r[a]){let s=l[a]+fe(e[a],e[t]);s>=l[t]||(l[t]=s,h[t]=a)}}return[]}function Ve(e,r,n,o){let l=S("svg",{class:"tour-route-map tour-map",viewBox:"0 0 800 420","data-tour-map":"","aria-hidden":"true"}),h=S("g",{"pointer-events":"none"});h.innerHTML=e.art;let i=S("g",{"data-tour-overlay":"","pointer-events":"none"}),a=S("g",{"pointer-events":"none"});for(let[d,p]of e.paths){let c=e.points[d],v=e.points[p];a.append(S("path",{class:"tour-map-path",d:`M ${c.x} ${c.y} L ${v.x} ${v.y}`,fill:"none",stroke:"#e5daff","stroke-width":3,"stroke-dasharray":"4 8","stroke-linecap":"round"}))}let t=e.points.map(({x:d,y:p,label:c},v)=>{let A=S("g",{class:"tour-map-point",transform:`translate(${d} ${p})`,"data-tour-point":v,"data-current":"false","data-reachable":"false"}),M=S("title",{});return M.textContent=c[n],A.append(M,S("circle",{r:30,fill:"transparent"}),S("circle",{class:"tour-map-point-ring",r:12,fill:"#211833",stroke:e.color,"stroke-width":3}),S("circle",{r:4,fill:e.color,"pointer-events":"none"})),A.addEventListener("click",()=>o(v)),A}),s=S("g",{class:"tour-map-player tour-marker","pointer-events":"none"});s.append(S("circle",{r:15,fill:e.color,stroke:"#fff8ff","stroke-width":2.5}),S("path",{d:"M 0 -7 Q 1 -1 7 0 Q 1 1 0 7 Q -1 1 -7 0 Q -1 -1 0 -7 Z",fill:"#221433"})),l.append(h,i,a,...t,s);function f(d,p){s.setAttribute("transform",`translate(${d} ${p})`)}function g(d){let p=r[d];t.forEach((c,v)=>{c.dataset.current=String(v===d),c.dataset.reachable=String(p.includes(v)),c.classList.toggle("is-current",v===d),c.classList.toggle("is-reachable",p.includes(v))})}function u(d){i.innerHTML=d??""}return{svg:l,position:f,select:g,showOverlay:u}}function ue(e,r,n,o,l){let h=Ee[n],i=r.createQuest(),a=r.points.map(()=>[]);for(let[y,x]of r.paths)a[y].push(x),a[x].push(y);let t=0,s=null,f=!1,g=!1,u=H("section","tour-route tour-player");u.style.setProperty("--tour-route-color",r.color);let d=H("header","tour-route-header"),p=I("tour-back tour-button",h.back);p.dataset.tourBack="",p.addEventListener("click",l);let c=H("h2","tour-route-title",r.name[n]);c.tabIndex=-1,d.append(p,c);let v=H("p","tour-route-intro",r.intro[n]),A=H("div","tour-map-frame"),M=Ve(r,a,n,k);A.append(M.svg);let T=H("div","tour-route-controls"),L=H("h3","tour-location");L.tabIndex=-1;let z=H("p","tour-hint");z.dataset.tourHint="",z.setAttribute("role","status");let E=H("div","tour-actions tour-route-actions"),C=H("p","tour-result tour-reward");C.setAttribute("role","status"),C.hidden=!0;let j=H("div","tour-moves tour-route-navigation");j.setAttribute("role","group"),j.setAttribute("aria-label",h.moves),T.append(L,z,E,C,j),u.append(d,v,A,T),e.replaceChildren(u);function Q(y=i.view(t,n)){e.dataset.tourAt=String(t),L.textContent=r.points[t].label[n],z.textContent=y.hint,M.select(t),M.showOverlay(y.overlay);let x=document.activeElement?.dataset.tourAction,$=y.actions.map(({id:w,label:Z})=>{let G=I("tour-action tour-button",Z);return G.dataset.tourAction=w,G.addEventListener("click",()=>Q(i.act(t,w,n))),G});if(E.replaceChildren(...$),E.hidden=$.length===0,j.replaceChildren(...a[t].map(w=>{let Z=I("tour-move tour-button",r.points[w].label[n]);return Z.dataset.tourMove=String(w),Z.addEventListener("click",G=>k(w,G.detail===0)),Z})),x!==void 0&&($.find(Z=>Z.dataset.tourAction===x)??$[0]??L).focus({preventScroll:!0}),y.complete&&!f){f=!0;let w=o(r.id);w?.message&&(C.textContent=w.message,C.dataset.saved=String(w.saved),C.dataset.allComplete=String(w.allComplete),C.hidden=!1)}}function U(y,x){s=null,t=y;let $=r.points[t];M.position($.x,$.y),u.removeAttribute("aria-busy"),Q(),x&&(E.firstElementChild??L).focus({preventScroll:!0})}function k(y,x=!1){if(g||s!==null||y===t)return;let $=Qe(r.points,a,t,y);if(!$.length)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){U(y,x);return}z.textContent=h.walking,u.setAttribute("aria-busy","true");for(let q of[...E.children,...j.children])q.disabled=!0;let w=$.map((q,B)=>{let V=r.points[q],F=r.points[B===0?t:$[B-1]];return{from:F,to:V,length:fe(F,V)}}),Z;function G(q){Z??=q;let B=(q-Z)*540/1e3;for(let{from:V,to:F,length:K}of w){if(B<K){let ne=B/K;M.position(V.x+(F.x-V.x)*ne,V.y+(F.y-V.y)*ne),s=window.requestAnimationFrame(G);return}B-=K}U(y,x)}s=window.requestAnimationFrame(G)}let b=r.points[t];return M.position(b.x,b.y),Q(),c.focus({preventScroll:!0}),{destroy(){g=!0,s!==null&&window.cancelAnimationFrame(s),u.parentNode===e&&(delete e.dataset.tourAt,u.remove())}}}var ee=[ae,ie,ce],te={tr:{title:"Seul Gece Turu",intro:"Bir rota se\xE7, g\xF6revini tamamla ve pasaportuna bir damga ekle.",close:"Gece turunu kapat",passport:"Tur pasaportu",progress:e=>`${e}/3 damga`,earned:"Damga kazan\u0131ld\u0131",locked:"Hen\xFCz kazan\u0131lmad\u0131",open:"Rotaya \xE7\u0131k",replay:"Tekrar oyna",saved:"Damga pasaportuna eklendi.",alreadySaved:"Bu rotan\u0131n damgas\u0131 pasaportunda.",pending:"Damgan \u015Fimdilik bu oturumda. Taray\u0131c\u0131ya kaydedilemedi.",pendingAtlas:"Baz\u0131 damgalar yaln\u0131zca bu oturumda g\xF6r\xFCn\xFCyor.",retrySave:"Kayd\u0131 yeniden dene",finaleTitle:"Seul\u2019den bir gece kart\u0131",finaleText:"Suyun \u0131\u015F\u0131\u011F\u0131n\u0131, pazar\u0131n sesini ve Namsan\u2019\u0131n y\u0131ld\u0131zlar\u0131n\u0131 tek gecede toplad\u0131n.",finaleUnlocked:"\xDC\xE7 damgay\u0131 da toplad\u0131n! Gece kart\u0131n pasaportunda a\xE7\u0131ld\u0131."},ru:{title:"\u041D\u043E\u0447\u043D\u043E\u0439 \u0442\u0443\u0440 \u043F\u043E \u0421\u0435\u0443\u043B\u0443",intro:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442, \u0432\u044B\u043F\u043E\u043B\u043D\u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0448\u0442\u0430\u043C\u043F \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043D\u043E\u0447\u043D\u043E\u0439 \u0442\u0443\u0440",passport:"\u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u044F",progress:e=>`\u0428\u0442\u0430\u043C\u043F\u044B: ${e} \u0438\u0437 3`,earned:"\u0428\u0442\u0430\u043C\u043F \u043F\u043E\u043B\u0443\u0447\u0435\u043D",locked:"\u0428\u0442\u0430\u043C\u043F \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D",open:"\u0412 \u043F\u0443\u0442\u044C",replay:"\u041F\u0440\u043E\u0439\u0442\u0438 \u0441\u043D\u043E\u0432\u0430",saved:"\u0428\u0442\u0430\u043C\u043F \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0442\u0432\u043E\u0439 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.",alreadySaved:"\u0428\u0442\u0430\u043C\u043F \u044D\u0442\u043E\u0433\u043E \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430 \u0443\u0436\u0435 \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435.",pending:"\u0428\u0442\u0430\u043C\u043F \u043F\u043E\u043B\u0443\u0447\u0435\u043D \u043D\u0430 \u044D\u0442\u0443 \u0438\u0433\u0440\u0443. \u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0435\u0433\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C.",pendingAtlas:"\u041D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0448\u0442\u0430\u043C\u043F\u044B \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u0435.",retrySave:"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435",finaleTitle:"\u041D\u043E\u0447\u043D\u0430\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430 \u0438\u0437 \u0421\u0435\u0443\u043B\u0430",finaleText:"\u0417\u0430 \u043E\u0434\u043D\u0443 \u043D\u043E\u0447\u044C \u0442\u044B \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0441\u0432\u0435\u0442 \u0440\u0435\u043A\u0438, \u0437\u0432\u0443\u043A\u0438 \u0440\u044B\u043D\u043A\u0430 \u0438 \u0437\u0432\u0451\u0437\u0434\u044B \u043D\u0430\u0434 \u041D\u0430\u043C\u0441\u0430\u043D\u043E\u043C.",finaleUnlocked:"\u0412\u0441\u0435 \u0442\u0440\u0438 \u0448\u0442\u0430\u043C\u043F\u0430 \u0441\u043E\u0431\u0440\u0430\u043D\u044B! \u0412 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0430\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430."}},qe={han:'<path d="M3 9c2-3 4-3 6 0s4 3 6 0 4-3 6 0M3 15c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',market:'<path d="M4 10v10h16V10M2 10l2-6h16l2 6H2Zm7 0 1-6m5 6-1-6m-5 16v-6h6v6"/>',namsan:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>'};function m(e,r,n){let o=document.createElement(e);return o.className=r,n!==void 0&&(o.textContent=n),o}function re(e,r){let n=m("button",e,r);return n.type="button",n}function me(e,r){let n=m("img",r);n.alt="",n.width=800,n.height=420;let o=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">${e.art}</svg>`;return n.src=`data:image/svg+xml,${encodeURIComponent(o)}`,n}function ke(e,r){let n=m("span",r);return n.setAttribute("aria-hidden","true"),n.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${qe[e]}</svg>`,n}function Ye(e){let r=pe(),n=m("header","tour-chrome"),o=m("h2","tour-title");o.id="night-tour-title";let l=re("tour-close","\xD7");l.dataset.tourClose="";let h=m("div","tour-content");n.append(o,l),e.append(n,h);let i,a,t="ru";function s(p){i?.destroy(),i=void 0,e.dataset.tourScreen=p,h.replaceChildren(),e.scrollTop=0}function f(p){s("atlas");let c=te[t],{earned:v,pending:A}=r.read(),M=m("p","tour-intro",c.intro),T=m("div","tour-grid"),L;for(let k of ee){let b=re("tour-card");b.dataset.tourRoute=k.id,b.style.setProperty("--tour-card-color",k.color);let y=me(k,"tour-card-art"),x=m("span","tour-card-cover");x.append(y,ke(k.id,"tour-card-icon"));let $=m("span","tour-card-label",k.name[t]),w=m("span","tour-card-action",v.has(k.id)?c.replay:c.open),Z=m("span","tour-card-arrow","\u2197");Z.setAttribute("aria-hidden","true"),w.append(Z);let G=m("span","tour-card-caption");G.append($,w),b.append(x,G),b.addEventListener("click",()=>g(k)),T.append(b),k.id===p&&(L=b)}let z=m("section","tour-passport"),E=m("header","tour-passport-header");E.append(m("h3","tour-passport-title",c.passport),m("p","tour-progress",c.progress(v.size)));let C=m("ul","tour-stamps");for(let k of ee){let b=m("li","tour-stamp");b.dataset.tourStamp=k.id,b.dataset.earned=String(v.has(k.id)),b.style.setProperty("--tour-card-color",k.color);let y=m("span","tour-sr-only",v.has(k.id)?c.earned:c.locked),x=m("span","tour-stamp-name",k.name[t]);b.append(ke(k.id,"tour-stamp-icon"),x,y),C.append(b)}if(z.append(E,C),A.size>0){let k=m("div","tour-pending"),b=re("tour-button",c.retrySave);b.addEventListener("click",()=>{for(let y of A)r.award(y);f(),(h.querySelector(".tour-pending button")||l).focus()}),k.append(m("p","",c.pendingAtlas),b),z.append(k)}let j=m("section","tour-finale");j.dataset.tourFinale="",j.hidden=v.size!==O.length;let Q=m("div","tour-finale-art");Q.setAttribute("aria-hidden","true");for(let k of ee)Q.append(me(k,"tour-finale-panel"));let U=m("div","tour-finale-copy");U.append(m("h3","tour-finale-title",c.finaleTitle),m("p","",c.finaleText)),j.append(Q,U),h.append(M,T,z,j),L?.focus()}function g(p){s("route");let c=te[t];i=ue(h,p,t,()=>{let{earned:v,pending:A,saved:M,first:T}=r.award(p.id),L=v.size===O.length,z=M?T?c.saved:c.alreadySaved:c.pending;return L&&T&&(z+=` ${c.finaleUnlocked}`),M&&A.size>0&&(z+=` ${c.pendingAtlas}`),{message:z,saved:M,allComplete:L}},()=>f(p.id))}function u(){e.open&&e.close()}l.addEventListener("click",u),e.addEventListener("close",()=>{e.open||(s("atlas"),a?.focus(),a=void 0)});function d(p){if(e.open)return;t=p==="tr"?"tr":"ru";let c=te[t];a=document.activeElement,o.textContent=c.title,l.setAttribute("aria-label",c.close),e.lang=t,f(),e.showModal(),l.focus()}return{open:d,close:u}}export{Ye as createNightTour};
