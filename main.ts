import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const ES='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),[D,V,R,N,A,U,C]=ES,ie=v=>v&&v.e,fn=x=>isFinite(x)?x:U,ty=v=>v==null?'z':ie(v)?'e':(typeof v)[0],th=e=>{throw e},TOK=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pa=s=>{const ts=[...s.matchAll(TOK)];let i=0;
const op=v=>ts[i]?.[5]==v,P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{const t=ts[i++];if(!t)throw 0;
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=t[3].replaceAll('$','').split(':').map(cr),a=p[0],b=p[1]||a;return p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n'];for(i++;!op(')');op(',')&&i++)a.push(xp(0));i++;return['f',w,a]}
const e=xp(0);i++;return e};
const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:pr(),pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const xp=m=>{let a=pc();while(P[ts[i]?.[5]]>m){const o=ts[i++][5];a=['b',o,a,xp(P[o])]}return a};
const t=xp(0);if(i!=ts.length)throw 0;return t},
wb=t=>{
const cm={},fs=[];
for(const l of t.split('\n'))if(l){const[rf,s]=l.split('\t'),[c,r]=cr(rf);const x={c,r,rf,f:s[0]=='='};
if(x.f){try{x.a=pa(s.slice(1))}catch{x.v=V;x.d=1}fs.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cm[r*32+c]=x}
const wk=(n,o)=>{const k=n[0];if(k=='r'){const g=cm[n[2]*32+n[1]];if(g&&g.f)o.add(g)}else if(k=='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else if(k=='b'){wk(n[2],o);wk(n[3],o)}else if(k=='f')for(const a of n[2])wk(a,o);else if(k=='u'||k=='p')wk(n[2]||n[1],o)};
for(const f of fs){const o=new Set();if(f.a)wk(f.a,o);f.dp=[...o]}
for(const f of fs){const seen=new Set(),st=[...f.dp];while(st.length){const w=st.pop();if(w==f){f.cc=1;break}if(seen.has(w))continue;seen.add(w);st.push(...w.dp)}}
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>{const t=ty(v);return t=='e'?th(v):t=='n'?v:t=='z'?0:t=='b'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:th(V))(NUMRE.exec(v))},
tt=v=>{const t=ty(v);return t=='e'?th(v):t=='s'?v:t=='z'?'':t=='b'?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15)))},
tb=v=>{const t=ty(v);return t=='e'?th(v):t=='b'?v:t=='z'?!1:t=='n'?v!=0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:th(V))(v.toUpperCase())},
rk=v=>'nsb'.indexOf(ty(v)),
od=(a,b)=>{if(a==null)a=b==null?null:ty(b)=='n'?0:ty(b)=='s'?'':!1;else if(b==null)b=ty(a)=='n'?0:ty(a)=='s'?'':!1;const ra=rk(a),rb=rk(b);if(ra!=rb)return ra<rb?-1:1;if(ra==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
gt=(c,r)=>{const x=cm[r*32+c];if(!x)return null;if(!x.f||x.cc)return x.cc?C:x.v;if(!x.d){x.d=1;try{x.v=ev(x.a)??0}catch(e){x.v=ie(e)?e:V}}return x.v},
gv=(c,r)=>{const v=gt(c,r);if(ie(v))throw v;return v},
rq=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null,
co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o},
ec=n=>{try{return ev(n)}catch(e){if(ie(e))return e;throw e}},
ea=(a,f)=>{for(const x of a){const q=rq(x);if(q)for(const v of co(q))f(v,1);else f(ec(x),0)}},
ns=a=>{const o=[];ea(a,(v,r)=>{if(r){ie(v)?th(v):ty(v)=='n'&&o.push(v)}else o.push(tn(v))});return o},
ex=(a,hi)=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)if(hi?v>m:v<m)m=v;return m},
lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x==null||ie(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
ia=n=>Math.trunc(tn(ev(n))),ck=(a,l,h)=>{if(a.length<l||a.length>h)throw V},
sd=(a,l)=>{ck(a,1,2);const t=tt(ev(a[0])),n=a.length==2?ia(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):n==0?'':t.slice(-n)},
pt=(a,k)=>{ck(a,1,1);const n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)throw U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
lq=a=>{const v=ev(a[0]);if(v==null)throw A;const q=rq(a[1]);if(!q)throw V;return[v,q]};
const F={
SUM:a=>fn(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);if(!x.length)throw D;return fn(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;ea(a,(v,r)=>{if(ty(v)=='n'||!r&&(ty(v)=='b'||ty(v)=='s'&&NUMRE.test(v)))n++});return n},
IF:a=>{ck(a,2,3);return tb(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{ck(a,3,4);const[v,q]=lq(a),c=ia(a[2]),ap=a.length==4?tb(ev(a[3])):!0;if(c<1)throw V;if(c>q[2]-q[0]+1)throw R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw A;return gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{ck(a,2,3);const q=rq(a[0]);if(!q)throw V;let r=ia(a[1]),c=a.length==3?ia(a[2]):1;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw R;return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{ck(a,2,3);const[v,q]=lq(a),t=a.length==3?Math.sign(ia(a[2])):1;if(q[1]!=q[3]&&q[0]!=q[2])throw A;const k=lk(v,co(q),t);if(k<0)throw A;return k+1},
CONCAT:a=>{let s='';ea(a,v=>s+=tt(v));return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{ck(a,1,1);return tt(ev(a[0])).length},
DATE:a=>{ck(a,3,3);const p=a.map(ia);if(p[0]<1900||p[0]>9999)throw U;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))throw U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
ev=n=>{const k=n[0];
if(k=='l'||k=='r')return k=='l'?n[1]:gv(n[1],n[2]);
if(k=='g'||k=='n')throw k=='g'?V:N;
if(k=='u')return n[1]=='+'?ev(n[2]):0-tn(ev(n[2]));
if(k=='p')return tn(ev(n[1]))/100;
if(k=='f')return F[n[1]]?F[n[1]](n[2]):th(N);
const op=n[1],a=ec(n[2]),b=ec(n[3]);
if(op=='&')return tt(a)+tt(b);
if('=<>'.includes(op[0])){ie(a)?th(a):ie(b)?th(b):0;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:o<0?op[0]=='<':o>0?op[0]=='>':op.length>1}
const x=tn(a),y=tn(b);
return op=='+'?fn(x+y):op=='-'?fn(x-y):op=='*'?fn(x*y):op=='/'?y==0?th(D):fn(x/y):x==0&&y==0?th(U):x==0&&y<0?th(D):fn(x**y)},
fm=v=>ie(v)?v.e:(t=>t=='b'?v?'TRUE':'FALSE':t=='s'?JSON.stringify(v):''+(v||0))(ty(v));
return fs.map(x=>x.rf+'\t'+fm(gt(x.c,x.r))+'\n').join('')};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});let t='';try{t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{}let out;try{out=wb(t)}catch{out=t.split('\n').filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}fs.writeFileSync(O+'/'+id+'/values.txt',out)}
