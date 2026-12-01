import{readFileSync,writeFileSync,mkdirSync,readdirSync}from'node:fs';
const ER=e=>{throw e},Fl=Math.floor,fin=x=>isFinite(x)?x:ER('#NUM!');
const toNum=v=>{
if(typeof v!='string')return typeof v=='number'?v:typeof v=='boolean'?(v?1:0):0;
let m=/^ *([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%)? *$/.exec(v);
if(!m)ER('#VALUE!');
return Number(m[1])/(m[3]?100:1);};
const toTxt=v=>typeof v=='string'?v:v===undefined?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toBool=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===undefined?false:(v=v.toLowerCase())=='true'?true:v=='false'?false:ER('#VALUE!');
const cmp2=(a,b)=>typeof a=='number'?a<b?-1:a>b?1:0:typeof a=='string'?((a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0):(a?1:0)-(b?1:0);
const CK=(c,r)=>String.fromCharCode(65+c)+r;
const rect=(a,b)=>{let x=a.charCodeAt(0)-65,y=b.charCodeAt(0)-65,p=+a.slice(1),q=+b.slice(1);return[x<y?x:y,p<q?p:q,x<y?y:x,p<q?q:p];};
const rngCells=(a,b)=>{let[x0,y0,x1,y1]=rect(a,b),o=[];for(let r=y0;r<=y1;r++)for(let c=x0;c<=x1;c++)o.push(CK(c,r));return o;};
function tok(s){return s.match(/"([^"]|"")*"|\$?[A-Za-z]+\$?\d*|\d*\.?\d+|<=|>=|<>|[&+\-*/^%(),:=<>]/g)||[];}
let T=[],P=0;
const pk=()=>T[P],nx=()=>T[P++];
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const RF=w=>{let m=/^\$?([A-Z])\$?(\d+)$/.exec(w);return m&&+m[2]>=1&&+m[2]<=999?m[1]+ +m[2]:0;};
function parse(s){try{T=tok(s);P=0;return pe(1);}catch{return['err','#VALUE!'];}}
function pe(m){let l=pu();for(;;){let t=pk(),L=t&&LV[t];if(!L||L<m)break;let o=nx(),r=pe(L+1);l=['bin',o,l,r];}return l;}
function pu(){if(pk()=='-'){nx();return['neg',pu()];}if(pk()=='+'){nx();return pu();}let e=pR();while(pk()=='%'){nx();e=['pct',e];}return e;}
function pR(){
let t=nx();if(!t)return['err','#NAME?'];
if(t[0]=='"')return['str',t.slice(1,-1).replace(/""/g,'"')];
if(t[0]>='0'&&t[0]<='9'||t[0]=='.')return['num',+t];
if(t=='('){let e=pe(1);if(pk()==')')nx();return e;}
if(t[0]=='$'||t[0]>='A'){let f=RF(t);
if(f){if(pk()==':'){nx();let g=RF(nx()||'');if(g)return['rng',f,g];return['err','#NAME?'];}return['ref',f];}
let u=t.toUpperCase();
if(u=='TRUE')return['bl',true];
if(u=='FALSE')return['bl',false];
if(pk()=='('){nx();let a=[];
if(pk()!=')'){for(;;){a.push(pe(1));if(pk()!=',')break;nx();}}
if(pk()==')')nx();return['call',u,a];}
return['err','#NAME?'];}
return['err','#NAME?'];}
let V,F,ED,CY,MM;
const sv=k=>{try{return cellVal(k)}catch(e){return null}};
function cellVal(r){if(r in F){
if(r in CY)ER('#CIRC!');
let m=MM[r];if(m!==undefined){if(m.e)throw m.e;return m;}
let v;try{v=ev(F[r]);}catch(e){v={e:typeof e=='string'?e:'#VALUE!'};MM[r]=v;throw v.e;}
MM[r]=v;return v;}return V[r];}
function ev(n){if(!n)return undefined;let k=n[0];
if(k=='num'||k=='str'||k=='bl')return n[1];
if(k=='err')ER(n[1]);if(k=='ref')return cellVal(n[1]);if(k=='rng')ER('#VALUE!');
if(k=='neg'||k=='pct'){let a=toNum(ev(n[1]));return k=='neg'?-a||0:a/100;}
if(k=='bin')return bn(n[1],n[2],n[3]);if(k=='call')return cl(n[1],n[2]);ER('#VALUE!');}
function bn(o,l,r){let a=ev(l),cp=LV[o]==1,A=cp?a:o=='&'?toTxt(a):toNum(a),b=ev(r);
if(o=='&')return A+toTxt(b);if(cp)return cv(a,b,o);let B=toNum(b);
if(o==='+')return fin(A+B);if(o==='-')return fin(A-B);if(o==='*')return fin(A*B);
if(o==='/'){if(!B)ER('#DIV/0!');return fin(A/B);}
if(!A&&!B)ER('#NUM!');if(!A&&B<0)ER('#DIV/0!');return fin(Math.pow(A,B));}
function cv(a,b,o){let c;
if(a===undefined&&b===undefined)c=0;
else{if(a===undefined)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===undefined)b=typeof a=='number'?0:typeof a=='string'?'':false;
let ra=typeof a=='number'?0:typeof a=='string'?1:2,rb=typeof b=='number'?0:typeof b=='string'?1:2;
c=ra!=rb?ra<rb?-1:1:cmp2(a,b);}
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
function lk(v,vs,t){let b=-1;
for(let i=0;i<vs.length;i++){let x=vs[i];
if(typeof x!=typeof v)continue;let c=cmp2(x,v);
if(!t){if(!c)return i;}else if(t>0){if(c>0)break;b=i;}else{if(c<0)break;b=i;}}
return b;}
const na=x=>Math.trunc(toNum(ev(x)));
const ac=x=>x&&x[0]=='ref'?[[cellVal(x[1])],0]:x&&x[0]=='rng'?[rngCells(x[1],x[2]).map(k=>cellVal(k)),0]:[[ev(x)],1];
function tb(x){if(!x||x[0]!='ref'&&x[0]!='rng')ER('#VALUE!');return rect(x[1],x[2]||x[1]);}
function cl(nm,a){
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){let s=0,c=0,mn=1/0,mx=-1/0;
for(let x of a){let r=ac(x);for(let v of r[0]){if(r[1])v=toNum(v);if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;}}}
return nm=='SUM'?fin(s):nm=='AVERAGE'?c?fin(s)/c:ER('#DIV/0!'):nm=='MIN'?c?mn:0:c?mx:0;}
if(nm=='COUNT'){let c=0;
for(let x of a){if(x&&x[0]=='ref'){if(typeof sv(x[1])=='number')c++;}
else if(x&&x[0]=='rng'){for(let k of rngCells(x[1],x[2]))if(typeof sv(k)=='number')c++;}
else{let v;try{v=ev(x);}catch{continue;}if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){try{toNum(v);c++;}catch{}}}}
return c;}
if(nm=='IF'){let b=toBool(ev(a[0]));return b?ev(a[1]):(a[2]?ev(a[2]):false);}
if(nm=='VLOOKUP'){let v=ev(a[0]);if(v===undefined)ER('#N/A');
let R=tb(a[1]),cn=na(a[2]),ap=true;
if(a[3])ap=toBool(ev(a[3]));
if(cn<1)ER('#VALUE!');if(cn>R[2]-R[0]+1)ER('#REF!');
let i=lk(v,rngCells(CK(R[0],R[1]),CK(R[0],R[3])).map(sv),ap?1:0);
if(i<0)ER('#N/A');return cellVal(CK(R[0]+cn-1,R[1]+i));}
if(nm=='INDEX'){let R=tb(a[0]),w=R[2]-R[0]+1,h=R[3]-R[1]+1,row=na(a[1]),col=1;
if(a[2])col=na(a[2]);else if(h==1&&w>1){col=row;row=1;}
if(row<1||col<1)ER('#VALUE!');if(row>h||col>w)ER('#REF!');
return cellVal(CK(R[0]+col-1,R[1]+row-1));}
if(nm=='MATCH'){let v=ev(a[0]);if(v===undefined)ER('#N/A');
let R=tb(a[1]),ty=1;
if(a[2]){let n=na(a[2]);ty=n>0?1:n<0?-1:0;}
if(R[3]-R[1]>0&&R[2]-R[0]>0)ER('#N/A');
let i=lk(v,rngCells(CK(R[0],R[1]),CK(R[2],R[3])).map(sv),ty);
if(i<0)ER('#N/A');return i+1;}
if(nm=='CONCAT'){let s='';
for(let x of a){let r=ac(x);for(let v of r[0])s+=toTxt(v);}
return s;}
if(nm=='LEFT'||nm=='RIGHT'){let s=toTxt(ev(a[0])),n=1;
if(a[1])n=na(a[1]);if(n<0)ER('#VALUE!');
return nm=='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n));}
if(nm=='LEN')return toTxt(ev(a[0])).length;
if(nm=='DATE'){let y=na(a[0]),m=na(a[1]),d=na(a[2]);
if(y<1900||y>9999)ER('#NUM!');
let t=y*12+m-1,y2=Fl(t/12),D=new Date(0);D.setUTCFullYear(y2,t-y2*12,1);
let s=(D.getTime()+22091616e5)/864e5+d-1;
if(!isFinite(s)||s<61||s>2958465)ER('#NUM!');return s;}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){let f=Fl(toNum(ev(a[0])));
if(f<61||f>2958465)ER('#NUM!');let D=new Date(f*864e5-22091616e5);
return nm=='YEAR'?D.getUTCFullYear():nm=='MONTH'?D.getUTCMonth()+1:D.getUTCDate();}
ER('#NAME?');}
function refs(n,o){if(!n)return;
if(n[0]=='ref')o.add(n[1]);
else if(n[0]=='rng')for(let k of rngCells(n[1],n[2]))o.add(k);
else if(n[0]=='call')for(let x of n[2])refs(x,o);
else if(n[0]=='bin'){refs(n[2],o);refs(n[3],o);}
else if(n[0]=='neg'||n[0]=='pct')refs(n[1],o);}
function cyc(f){let s=new Set(),st=[...ED[f]];
while(st.length){let x=st.pop();if(x==f)return true;if(s.has(x))continue;s.add(x);for(let y of ED[x])st.push(y);}
return false;}
const fmt=v=>v===undefined?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e;
for(let id of readdirSync('/input').sort()){
V={};F={};MM={};
let wb=readFileSync('/input/'+id+'/workbook.txt','utf8');
for(let ln of wb.split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),r=ln.slice(0,t),c=ln.slice(t+1);
if(c[0]=='=')F[r]=parse(c.slice(1));
else V[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;}
ED={};CY={};
for(let r in F){let s=new Set();refs(F[r],s);ED[r]=[...s].filter(k=>F[k]);}
for(let r in F)if(cyc(r))CY[r]=1;
let out=[];
for(let r in F){let v;try{v=cellVal(r);}catch(e){v={e};}out.push(r+'\t'+fmt(v));}
mkdirSync('/output/'+id,{recursive:true});
writeFileSync('/output/'+id+'/values.txt',out.join('\n')+'\n');}
