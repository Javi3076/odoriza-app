// Español de Latinoamérica a sonidos (los símbolos que entiende la voz). Reglas propias, sin diccionarios externos
const NU=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'],DE=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],CE=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
const apo=t=>t.replace(/veintiuno$/,'veintiún').replace(/uno$/,'un');
export function num(n){if(n<30)return NU[n];if(n<100)return DE[n/10|0]+(n%10?' y '+NU[n%10]:'');if(n===100)return'cien';if(n<1000)return CE[n/100|0]+(n%100?' '+num(n%100):'');if(n<1e6){const m=n/1000|0;return(m===1?'mil':apo(num(m))+' mil')+(n%1000?' '+num(n%1000):'')}if(n<1e12){const m=Math.floor(n/1e6);return(m===1?'un millón':apo(num(m))+' millones')+(n%1e6?' '+num(n%1e6):'')}return String(n).split('').map(d=>NU[+d]).join(' ')}
// Palabras en inglés que salen en Odoriza, escritas como se dicen
const EN={white:'uáit',tea:'ti',sugar:'shúgar',cookies:'kúkis',toilet:'tóilet',air:'éir',spray:'espréi',stronger:'estrónguer',men:'men',in:'in',black:'blak',latin:'látin',lover:'lóver',sam:'sam',beer:'bir',cap:'cap',boutique:'butík',coffee:'cófi',house:'jáus',shop:'shop',store:'estór',center:'sénter',gym:'yim',fitness:'fítnes',spa:'espá',lounge:'láunch',grill:'gril',burger:'búrguer',pizza:'pítsa',hot:'jot',dog:'dog',whatsapp:'uátsap',pdf:'pe de efe',gps:'ge pe ese',wifi:'uáifi',excel:'éxel',word:'uórd',email:'iméil',ok:'okéi',odi:'ódi',the:'de',and:'and',lodge:'lodch',suites:'suíts',mall:'mol',splash:'esplásh',fresh:'fresh',ocean:'óushan',summer:'sámer',cotton:'cóton',baby:'béibi',lemon:'lémon',love:'lov',energy:'éneryi',glady:'gládi',good:'gud',ocotepeque:'ocotepeque'};
const ABR={'dr.':'doctor','dra.':'doctora','lic.':'licenciado','licda.':'licenciada','ing.':'ingeniero','sr.':'señor','sra.':'señora','av.':'avenida','bo.':'barrio','col.':'colonia','tel.':'teléfono','núm.':'número','no.':'número','etc.':'etcétera','km':'kilómetros','ml':'mililitros','hrs':'horas','min':'minutos','a.m.':'de la mañana','p.m.':'de la tarde'};
const LET={a:'a',b:'be',c:'se',d:'de',e:'e',f:'éfe',g:'je',h:'áche',i:'i',j:'jóta',k:'ka',l:'éle',m:'éme',n:'éne',ñ:'éñe',o:'o',p:'pe',q:'ku',r:'érre',s:'ése',t:'te',u:'u',v:'be',w:'dóble be',x:'ékis',y:'ye',z:'séta'};
export function limpia(t){t=String(t).normalize('NFC').replace(/[«»"“”()\[\]*_]/g,' ').replace(/[–—]/g,', ').replace(/…/g,'.').replace(/½/g,' y medio').replace(/¼/g,' un cuarto').replace(/¾/g,' tres cuartos');
 t=t.replace(/https?:\/\/\S+/g,'').replace(/\bL\.?\s?(\d[\d,]*)(?:\.(\d\d))?(?!\d)/g,(m,a,b)=>a.replace(/,/g,'')+' lempiras'+(+b?' con '+ +b:'')).replace(/(\d{1,2}):(\d\d)/g,(m,h,x)=>+h+(+x?' y '+ +x:' en punto')).replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d+)\s?%/g,'$1 por ciento').replace(/\+/g,' más ').replace(/&/g,' y ').replace(/#\s?(?=\d)/g,'número ').replace(/(\d)\/(\d)/g,'$1 de $2').replace(/(\d)°/g,'$1 grados');
 t=t.replace(/(^|[\s,])(dr|dra|lic|licda|ing|sr|sra|av|bo|col|tel|núm|no|etc|a\.m|p\.m)\.(?=\s|$|,)/gi,(m,a,b)=>/^no$/i.test(b)&&!/no\.\s\d/i.test(m)?m:a+ABR[b.toLowerCase()+'.']).replace(/(\d)\s?(km|ml|hrs|min)\b/gi,(m,a,b)=>a+' '+ABR[b.toLowerCase()]);
 t=t.replace(/\b(\d+)\.(\d+)\b/g,(m,a,b)=>num(+a)+' punto '+(b.length<3?num(+b):b.split('').map(d=>NU[+d]).join(' ')));
 t=t.replace(/\b(\d{4})[- ]?(\d{4})\b/g,(m,a,b)=>(a+b).match(/../g).map(x=>num(+x)).join(', '));
 t=t.replace(/(\d+)(\s+(?!y\b|de\b|a\b|en\b|por\b|con\b)([a-zñáéíóú]+))?/gi,(m,a,b,p)=>{let n=num(+a);if(p&&/uno$/.test(n))n=/(as?|ción|sión|dad)$/i.test(p)&&!/^d[ií]as?$/i.test(p)?n.replace(/uno$/,'una'):apo(n);return n+(b||'')});return t}
const VO='aeiouáéíóú',AC='áéíóú',SI={á:'a',é:'e',í:'i',ó:'o',ú:'u'},ATO=new Set('el la los las lo de del al a en y e o u que se me te le les nos con por sin mi tu su sus mis tus un una unos unas si ni es'.split(' '));
const ver=c=>VO.includes(c),deb=c=>'iuü'.includes(c),fue=c=>'aeoáéíóú'.includes(c);
function silabas(w){ // devuelve los índices donde está la vocal fuerte de cada sílaba
 const N=[];let i=0;while(i<w.length){if(!ver(w[i])&&w[i]!=='ü'){i++;continue}let j=i;while(j<w.length&&(ver(w[j])||w[j]==='ü'||w[j]==='h'&&ver(w[j+1]||'')&&ver(w[j-1])&&(deb(w[j+1])||deb(w[j-1]))))j++;const g=[];for(let k=i;k<j;k++)if(w[k]!=='h')g.push(k);let nu=[];
  for(let k=0;k<g.length;k++){const c=w[g[k]];if(fue(c))nu.push(g[k])}if(!nu.length)nu=[g[g.length-1]];N.push(...nu);i=j}return N}
function palabra(w,sig){const o=w;w=w.toLowerCase().replace(/[àâä]/g,'a').replace(/[èêë]/g,'e').replace(/[ìîï]/g,'i').replace(/[òôö]/g,'o').replace(/ç/g,'s');
 if(!/[aeiouáéíóúüy]/.test(w)||o.length===1&&!/^[aeouyAEOUY]$/.test(o)||/^[A-ZÑ]{2,3}$/.test(o)&&!/^(SAN|LOS|LAS|EL|LA|DE|DEL|SAM|AIR|MEN|IN|CON|SIN|SOL|MAR|REY|LUZ|TEA|UN|SPA|BAR|RIO|HOT|DOG|SU|TU|MI)$/.test(o)){return[...w].map(c=>LET[c]?LET[c].split(' ').map(x=>palabra(x)).join(' '):'').filter(Boolean).join(' ')}
 w=w.replace(/x(?=áv|avi)/,'j').replace(/^m[eé]xic/,m=>m.replace('x','j')).replace(/^oaxac/,'oajac').replace(/^x/,'s');
 const mente=w.length>7&&w.endsWith('mente');
 // y como vocal al final o sola
 let q=w.replace(/y$/,'I').replace(/y(?=[^aeiouáéíóúI])/g,'i');const W=q.replace('I','i');
 const S=silabas(W.replace(/([gq])u(?=[eiéí])/g,'$1\u0001'));let t=[...W].findIndex(c=>AC.includes(c));
 const at=ATO.has(w);if(t<0){const fin=W[W.length-1];if(S.length===1)t=S[0];else t=/[aeiouns]$/.test(fin)&&!q.endsWith('I')?S[S.length-2]:S[S.length-1]}
 let r='';const L=W.length;const inic=k=>k===0||/[nls]/.test(W[k-1]);
 for(let k=0;k<L;k++){const c=W[k],n=W[k+1]||'',a=W[k-1]||'';let x='';
  if(ver(c)||c==='ü'){const b=SI[c]||(c==='ü'?'u':c),nuc=S.includes(k);if(nuc)x=(k===t&&!at?'ˈ':'')+b;else{const pv=n&&(ver(n)||n==='h'&&ver(W[k+2]||''));x=b==='i'?(pv?(k===0||a==='h'&&k===1?'j':'j'):'ɪ'):b==='u'?(pv?'w':'ʊ'):b}r+=x;continue}
  switch(c){
   case'b':case'v':x=k===0&&!sig||'mnbv'.includes(a)&&a||n==='v'?'b':'β';if(n==='v')x='b';break;
   case'c':if(n==='h'){x='tʃ';k++}else x='eiéí'.includes(n)&&n?'s':'k';break;
   case'd':x=k===0&&!sig||a==='n'||a==='l'?'d':'ð';break;
   case'f':x='f';break;
   case'g':if('eiéí'.includes(n)&&n)x='x';else{x=k===0&&!sig||a==='n'?'ɡ':'ɣ';if(n==='u'&&'eiéí'.includes(W[k+2]||'#'))k++}break;
   case'h':x='';if(a==='s'&&0)x='';break;
   case'j':x='x';break;case'k':x='k';break;
   case'l':if(n==='l'){x='ʝ';k++}else x='l';break;
   case'm':x='m';break;
   case'n':x='bvpm'.includes(n)&&n?'m':'gckqj'.includes(n)&&n&&!(n==='c'&&'eiéíh'.includes(W[k+2]||'#'))&&!(n==='g'&&'eiéí'.includes(W[k+2]||'#'))?'ŋ':'n';break;
   case'ñ':x='ɲ';break;case'p':if(n==='h'){x='f';k++}else if(k===0&&n==='s')x='';else x='p';break;
   case'q':x='k';if(n==='u'&&'eiéí'.includes(W[k+2]||'#'))k++;break;
   case'r':if(n==='r'){x='r';k++}else x=inic(k)?'r':'ɾ';break;
   case's':if(n==='h'){x='ʃ';k++}else x='s';if(n==='s')k++;break;
   case't':x='t';if(n==='t')k++;break;
   case'w':x='w';break;
   case'x':x='ks';break;
   case'y':x='ʝ';break;case'z':x='s';break;default:x=''}
  r+=x}
 r=r.replace(/sks|kss/g,'ks').replace(/^w/,'w');
 // el acento va antes de la consonante de esa sílaba no hace falta: la voz lo espera pegado a la vocal
 return r}
const EXT=new Map(Object.entries(EN));
export function sonidos(t){t=limpia(t);const P=t.match(/[\p{L}]+|[.,;:!?¡¿]/gu)||[];let r='',pau=1;for(const p of P){if(/[.,;:!?]/.test(p)){r=r.trimEnd();if(!/[.,;:!?]$/.test(r))r+=p;r+=' ';pau=1;continue}if(/[¡¿]/.test(p))continue;const e=EXT.get(p.toLowerCase());r+=(e?e.split(' ').map((x,i)=>palabra(x,!pau||i)).join(' '):palabra(p,!pau))+' ';pau=0}return r.trim()}
// Parte el texto en frases cortas para que empiece a sonar rápido
export function frases(t){const F=[];for(const x of limpia(t).split(/(?<=[.!?;])\s+|\n+/)){let s=x.trim();while(s.length>130){let c=s.lastIndexOf(',',130);if(c<30)c=s.lastIndexOf(' ',130);if(c<30)c=130;F.push(s.slice(0,c+1).trim());s=s.slice(c+1).trim()}if(!/\p{L}/u.test(s))continue;const u=F.length-1;if(u>=0&&(F[u].length<(u?34:20)||u&&s.length<22)&&F[u].length+s.length<150)F[u]+=(/[.!?;,:]$/.test(F[u])?' ':'. ')+s;else F.push(s)}return F}
export function ids(t,M){let s=sonidos(t);if(!/[.!?,;:]$/.test(s))s+='.';const o=[M['^'][0],M._[0]];for(const c of s.normalize('NFD'))if(M[c])o.push(M[c][0],M._[0]);o.push(M.$[0]);return o}
export const MAPA={" ":[3],"!":[4],"\"":[150],"#":[149],"$":[2],"'":[5],"(":[6],")":[7],",":[8],"-":[9],".":[10],"0":[130],"1":[131],"2":[132],"3":[133],"4":[134],"5":[135],"6":[136],"7":[137],"8":[138],"9":[139],":":[11],";":[12],"?":[13],"X":[156],"^":[1],"_":[0],"a":[14],"b":[15],"c":[16],"d":[17],"e":[18],"f":[19],"g":[154],"h":[20],"i":[21],"j":[22],"k":[23],"l":[24],"m":[25],"n":[26],"o":[27],"p":[28],"q":[29],"r":[30],"s":[31],"t":[32],"u":[33],"v":[34],"w":[35],"x":[36],"y":[37],"z":[38],"æ":[39],"ç":[40],"ð":[41],"ø":[42],"ħ":[43],"ŋ":[44],"œ":[45],"ǀ":[46],"ǁ":[47],"ǂ":[48],"ǃ":[49],"ɐ":[50],"ɑ":[51],"ɒ":[52],"ɓ":[53],"ɔ":[54],"ɕ":[55],"ɖ":[56],"ɗ":[57],"ɘ":[58],"ə":[59],"ɚ":[60],"ɛ":[61],"ɜ":[62],"ɞ":[63],"ɟ":[64],"ɠ":[65],"ɡ":[66],"ɢ":[67],"ɣ":[68],"ɤ":[69],"ɥ":[70],"ɦ":[71],"ɧ":[72],"ɨ":[73],"ɪ":[74],"ɫ":[75],"ɬ":[76],"ɭ":[77],"ɮ":[78],"ɯ":[79],"ɰ":[80],"ɱ":[81],"ɲ":[82],"ɳ":[83],"ɴ":[84],"ɵ":[85],"ɶ":[86],"ɸ":[87],"ɹ":[88],"ɺ":[89],"ɻ":[90],"ɽ":[91],"ɾ":[92],"ʀ":[93],"ʁ":[94],"ʂ":[95],"ʃ":[96],"ʄ":[97],"ʈ":[98],"ʉ":[99],"ʊ":[100],"ʋ":[101],"ʌ":[102],"ʍ":[103],"ʎ":[104],"ʏ":[105],"ʐ":[106],"ʑ":[107],"ʒ":[108],"ʔ":[109],"ʕ":[110],"ʘ":[111],"ʙ":[112],"ʛ":[113],"ʜ":[114],"ʝ":[115],"ʟ":[116],"ʡ":[117],"ʢ":[118],"ʦ":[155],"ʰ":[145],"ʲ":[119],"ˈ":[120],"ˌ":[121],"ː":[122],"ˑ":[123],"˞":[124],"ˤ":[146],"̃":[141],"̧":[140],"̩":[144],"̪":[142],"̯":[143],"̺":[152],"̻":[153],"β":[125],"ε":[147],"θ":[126],"χ":[127],"ᵻ":[128],"↑":[151],"↓":[148],"ⱱ":[129]};
