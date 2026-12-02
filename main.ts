import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'fs';
const I='#VALUE!',J='#DIV/0!',K='#REF!',L='#N/A',M='#NUM!',N='#NAME?',O='#CIRC!';
const E=v=>v&&typeof v=='object',e=c=>({e:c});
let S;
function n(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;const m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%?)\s*$/.exec(v);if(!m)throw e(I);return m[4]?+m[1]/100:+m[1]}
function t(v){return typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+''}
function u(v){return typeof v=='boolean'?v:typeof v=='number'?v!==0:v==null?false:({'true':true,'false':false}[v.toLowerCase()]??(()=>{throw e(I)})())}
function o(a,b){const k=(v,w)=>v==null?(typeof w=='number'?[0,0]:typeof w=='string'?[1,'']:[2,0]):typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];const x=k(a,b),y=k(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)}
function s(a){const t=[];a.replace(/\s+|(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<=|>=|<>|[=+*/^%(),:&<>-])/g,(m,w,x,y2,z2,v)=>{if(w)t.push(['n',+w]);else if(x)t.push(['s',x.slice(1,-1).replace(/""/g,'"')]);else if(y2){y2=y2.replace(/\$/g,'').toUpperCase();t.push(['r',y2.charCodeAt()-65,+y2.slice(1)])}else if(z2){const w2=z2.toUpperCase();t.push(w2=='TRUE'?['b',true]:w2=='FALSE'?['b',false]:['w',w2])}else if(v)t.push(['o',v])});return t}
function p(a){let i=0;const q=()=>a[i],x=()=>a[i++],w=o2=>{const t=q();return t&&t[0]=='o'&&t[1]==o2};
function pr(){const t=x();if(!t)return['c','',[]];if('nsb'.includes(t[0]))return t;if(t[0]=='r'){if(w(':')){x();const u2=x();if(u2&&u2[0]=='r')return['r',Math.min(t[1],u2[1]),Math.min(t[2],u2[2]),Math.max(t[1],u2[1]),Math.max(t[2],u2[2])]}return['r',t[1],t[2]]}
if(t[0]=='w'){if(w('(')){x();const g=[];if(!w(')')){do{g.push(ex(1))}while(w(',')&&x())}if(q())x();return['c',t[1],g]}return['c','',[]]}
if(t[0]=='o'&&t[1]=='('){const e2=ex(1);if(q())x();return e2}return['c','',[]]}
function ex(mn){let t=q(),l;if(t&&t[0]=='o'&&'+-'.includes(t[1])){x();l=['u',t[1],ex(7)]}else l=pr();for(;;){t=q();if(!t||t[0]!='o')break;if(t[1]=='%'){if(6<mn)break;x();l=['p',l];continue}const pr2=+PR[OPS.indexOf(t[1])];if(!pr2||pr2<mn)break;x();const r2=ex(pr2+1);l=['x',t[1],l,r2]}return l}
return ex(1)}
function V(a,b){const d=S.get(a+','+b);if(!d)return null;if(d.v!==undefined)return d.v;if(d.x)throw e(O);d.x=1;try{return d.v=X(d.a)}finally{d.x=0}}
function q(a){return a.length==3?[a[1],a[2],a[1],a[2]]:a.slice(1)}
function l(a,s2){const o2=[];for(let r2=a[1];r2<=a[3];r2++)for(let c2=a[0];c2<=a[2];c2++){try{o2.push(V(c2,r2))}catch(err){if(s2)o2.push(err);else throw err}}return o2}
function h(a,b,c){let f=-1;for(let i=0;i<b.length;i++){const d=b[i];if(d==null||E(d)||typeof d!=typeof a)continue;const g2=o(a,d);if(c===0){if(g2==0)return i}else if((c===1?g2:-g2)>=0)f=i;else break}return f}
function m(a,b,c){if(a=='/'&&c===0)throw e(J);if(a=='^'&&b===0){if(c===0)throw e(M);if(c<0)throw e(J)}const d={'+':b+c,'-':b-c,'*':b*c,'/':b/c,'^':b**c}[a];if(!isFinite(d))throw e(M);return d}
function it(b,f,s2){for(const d of b){if(d[0]=='r')for(const v of l(q(d),s2))f(v,1);else{let v;if(s2){try{v=X(d)}catch(err){v=err}}else v=X(d);f(v,0)}}}
function g(a,b){let c=0,d=0,w2=Infinity,x2=-Infinity;it(b,(v,r)=>{const w=r?v:n(v);if(w===+w){c+=w;d++;w2=w<w2?w:w2;x2=w>x2?w:x2}});if(a=='sum'||a=='avg'){if(!isFinite(c))throw e(M);if(a=='sum')return c;if(d===0)throw e(J);return c/d}if(d===0)return 0;return a=='min'?w2:x2}
const OPS='=<><><=>=&+-*/^',PR='111111111233445';
const LR=(b,a)=>{const d=t(X(b[0])),f=b.length===2?n(X(b[1]))|0:1;if(f<0)throw e(I);return a=='LEFT'?d.slice(0,f):d.slice(d.length-f)};
const Y=(b,a)=>{const f=n(X(b[0]))|0;if(f<61||f>2958465)throw e(M);const h2=new Date((f-25569)*864e5);return a=='YEAR'?h2.getUTCFullYear():a=='MONTH'?h2.getUTCMonth()+1:h2.getUTCDate()};
const F={SUM:b=>g('sum',b),AVERAGE:b=>g('avg',b),MIN:b=>g('min',b),MAX:b=>g('max',b),COUNT:b=>{let c=0;it(b,(v,r)=>{if(v===+v)c++;else if(!r&&typeof v=='boolean')c++;else if(!r&&typeof v=='string'){try{n(v);c++}catch(_){}}},1);return c},CONCAT:b=>{let c='';it(b,v=>c+=t(v));return c},IF:b=>u(X(b[0]))?X(b[1]):b.length===3?X(b[2]):false,VLOOKUP:b=>{const c=X(b[0]);if(c==null)throw e(L);if(b[1][0]!='r')throw e(I);const i=n(X(b[2]))|0,p2=b.length===4?u(X(b[3])):true,B=q(b[1]);if(i<1)throw e(I);if(B[0]+i-1>B[2])throw e(K);const y2=h(c,l([B[0],B[1],B[0],B[3]],1),p2?1:0);if(y2<0)throw e(L);return V(B[0]+i-1,B[1]+y2)},INDEX:b=>{if(b[0][0]!='r')throw e(I);const B=q(b[0]),d0=B[3]-B[1]+1,f0=B[2]-B[0]+1;let i2=n(X(b[1]))|0,j2=1;if(b.length===2){if(d0===1&&f0>1){j2=i2;i2=1}}else j2=n(X(b[2]))|0;if(i2<1||j2<1)throw e(I);if(i2>d0||j2>f0)throw e(K);return V(B[0]+j2-1,B[1]+i2-1)},MATCH:b=>{const c=X(b[0]);if(c==null)throw e(L);if(b[1][0]!='r')throw e(I);const f=b.length===3?Math.sign(n(X(b[2]))):1,B=q(b[1]);if(B[3]>B[1]&&B[2]>B[0])throw e(L);const y2=h(c,l(B,1),f);if(y2<0)throw e(L);return y2+1},LEFT:LR,RIGHT:LR,LEN:b=>t(X(b[0])).length,DATE:b=>{const[y2,m2,d2]=b.map(d=>n(X(d))|0);if(y2<1900||y2>9999)throw e(M);const h2=Math.round(Date.UTC(y2,m2-1,d2)/864e5+25569);if(h2<61||h2>2958465)throw e(M);return h2},YEAR:Y,MONTH:Y,DAY:Y};
function j(a,b){const f=F[a];if(!f)throw e(N);return f(b,a)}
function X(a){switch(a[0]){
case'n':case's':case'b':return a[1];
case'r':if(a.length!=3)throw e(I);return V(a[1],a[2]);
case'p':return n(X(a[1]))/100;
case'u':{const b=X(a[2]);if(a[1]=='+')return b;return -n(b)||0}
case'x':{const b=X(a[2]),c=X(a[3]),d=a[1];if(d=='&')return t(b)+t(c);if('=<><><=>='.includes(d)){const f=o(b,c);return{'=':f==0,'<>':f!=0,'<':f<0,'>':f>0,'<=':f<=0,'>=':f>=0}[d]}return m(d,n(b),n(c))}
case'c':return j(a[1],a[2])}}
function R(a){const c=new Map(),d=[];for(let b of a.split('\n')){const[g2,h2]=b.split('\t');if(!h2)continue;const i=g2.charCodeAt()-65,k2=+g2.slice(1);if(h2[0]=='='){c.set(i+','+k2,{a:p(s(h2.slice(1)))});d.push([i,k2])}else{const v=h2[0]=="'"?h2.slice(1):h2=='TRUE'?true:h2=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(h2)?+h2:h2;c.set(i+','+k2,{v})}}
S=c;
return d.map(([i,k2])=>{let w2;try{w2=V(i,k2)}catch(err){w2=err.e?err:e(I)}const v2=typeof w2=='number'?''+(w2||0):typeof w2=='string'?JSON.stringify(w2):typeof w2=='boolean'?w2?'TRUE':'FALSE':E(w2)?w2.e:'0';return String.fromCharCode(65+i)+k2+'\t'+v2+'\n'}).join('')}
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output';
B(IN).forEach(id=>{const o=OUT+'/'+id;A(o,{recursive:true});D(o+'/values.txt',R(C(IN+'/'+id+'/workbook.txt','utf8')))})
