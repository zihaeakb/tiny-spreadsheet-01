import{readFileSync as rf,readdirSync as rd,mkdirSync as mk,writeFileSync as wf}from"node:fs";
const Y1={e:"#VALUE!"},Y2={e:"#NUM!"},Y3={e:"#DIV/0!"},Y4={e:"#N/A"},Y5={e:"#REF!"},Y6={e:"#NAME?"},Y7={e:"#CIRC!"};
const F=v=>v&&typeof v=="object";
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
function N(v){if(v==null)return 0;if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;let m=R.exec(v);if(!m)throw Y1;return Number(m[1])/(m[2]?100:1)}
function S(v){if(F(v))throw v;if(v==null)return"";if(typeof v=="string")return v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return""+(+v.toPrecision(15))}
function G(v){if(typeof v=="boolean")return v;if(typeof v=="number")return v!=0;if(v==null)return false;let s=v.toLowerCase();if(s=="true")return true;if(s=="false")return false;throw Y1}
function K(v){return typeof v=="number"?0:typeof v=="string"?1:2}
function P(a,b){if(a==null&&b==null)return 0;let z=v=>typeof v=="number"?0:typeof v=="string"?"":false;if(a==null)a=z(b);else if(b==null)b=z(a);let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function Q(w){let m=/^\$?([A-Z])\$?(\d+)$/.exec(w);if(!m)return null;let r=+m[2];if(r<1||r>999)return null;return m[1]+r}
function J(s){let p=0;
function sp(){while(s[p]==" "||s[p]=="\t")p++}
function pr(){sp();let c=s[p];
if(c>="0"&&c<="9"){let m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return["n",+m[0]]}
if(c=='"'){let o="";p++;while(p<s.length){if(s[p]=='"'){if(s[p+1]=='"'){o+='"';p+=2}else{p++;break}}else o+=s[p++]}return["s",o]}
if(/[A-Za-z$_]/.test(c)){let m=/^[A-Za-z$_][A-Za-z0-9$_]*/.exec(s.slice(p)),w=m[0];p+=w.length;sp();
if(s[p]=="("){p++;let B=[];sp();while(s[p]!=")"){B.push(E(0));sp();if(s[p]==",")p++}sp();if(s[p]==")")p++;return["c",w.toUpperCase(),B]}
let u=w.toUpperCase();if(u=="TRUE")return["l",true];if(u=="FALSE")return["l",false];
let V=Q(w);if(!V)return["e","#NAME?"];sp();
if(s[p]==":"){p++;sp();let m2=/^[A-Za-z$_][A-Za-z0-9$_]*/.exec(s.slice(p));if(!m2)return["e","#NAME?"];p+=m2[0].length;let V2=Q(m2[0]);if(!V2)return["e","#NAME?"];return["g",V,V2]}
return["f",V]}
if(c=="("){p++;let e=E(0);sp();if(s[p]==")")p++;return e}
return["e","#VALUE!"]}
function un(){sp();let c=s[p];if(c=="-"||c=="+"){p++;return["u",c,un()]}let e=pr();for(;;){sp();if(s[p]=="%"){p++;e=["p",e]}else break}return e}
const BP={"=":1,"<":1,">":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function E(mn){let l=un();for(;;){sp();let t=s.slice(p,p+2),o="",b=0;if(t=="<="||t==">="||t=="<>" ){o=t;b=1}else{b=BP[s[p]]||0;o=s[p]}if(!b||b<mn)break;p+=o.length;l=["o",o,l,E(b+1)]}return l}
return E(0)}
let cells,circ;
function V(r){let c=cells[r];if(!c)return null;if(c.t!="f")return c.v;if(c.u!==undefined)return c.u;if(circ[r])return c.u=Y7;try{c.u=X(c.a)}catch(e){c.u=e}return c.u}
function Z(r){return[r.charCodeAt(0)-65,+r.slice(1)-1]}
function RC(a){let p=Z(a[1]),q=Z(a[0]=="f"?a[1]:a[2]),b=Math.min(p[0],q[0]),e=Math.max(p[0],q[0]),f=Math.min(p[1],q[1]),g=Math.max(p[1],q[1]),o=[];for(let r=f;r<=g;r++)for(let c=b;c<=e;c++)o.push(String.fromCharCode(65+c)+(r+1));return{r:o,w:e-b+1,h:g-f+1}}
function W(a){let t=RC(a);return{cells:t.r.map(V),w:t.w,h:t.h}}
function O(n,o){if(!Array.isArray(n))return;if(n[0]=="f"||n[0]=="g"){for(let r of RC(n).r)o.add(r);return}for(let x of n)O(x,o)}
function L(v,l,t){let a=-1;for(let i=0;i<l.length;i++){let c=l[i];if(F(c)||c==null||K(c)!=K(v))continue;let d=P(c,v);if(t==0){if(!d)return i}else{if(t==1?d>0:d<0)break;a=i}}return a}
const I=Date.UTC(1899,11,30);
function D(y,m,d){if(y<1900||y>9999)throw Y2;let s=Date.UTC(y,m-1,d);if(s!==s)throw Y2;let t=(s-I)/864e5;if(!isFinite(t)||t<61||t>2958465)throw Y2;return t}
const GI=a=>Math.trunc(N(X(a)));
const VH=A=>{let v=X(A[0]);if(v==null)throw Y4;if(A[1][0]!="f"&&A[1][0]!="g")throw Y1;return[v,W(A[1])]};
function X(n){let k=n[0];switch(k){
case"n":case"s":case"l":return n[1];
case"e":throw{e:n[1]};
case"f":{let v=V(n[1]);if(F(v))throw v;return v}
case"g":throw Y1;
case"p":return N(X(n[1]))/100;
case"u":{let v=X(n[2]);return n[1]=="+"?v:-N(v)||0}
case"o":{let o=n[1];if(o=="&")return S(X(n[2]))+S(X(n[3]));
if(o[0]=="="||o[0]=="<"||o[0]==">"){let c=P(X(n[2]),X(n[3]));return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}
let x=N(X(n[2])),y=N(X(n[3])),r;if(o=="^"){if(x==0&&y==0)throw Y2;if(x==0&&y<0)throw Y3;r=Math.pow(x,y)}else if(o=="+")r=x+y;else if(o=="-")r=x-y;else if(o=="*")r=x*y;else{if(y==0)throw Y3;r=x/y}if(!isFinite(r))throw Y2;return r}
case"c":{let v=$(n[1],n[2]);if(F(v))throw v;return v}throw Y1}}
function $(z,A){switch(z){
case"SUM":case"AVERAGE":case"MIN":case"MAX":{let s=0,c=0,mn=Infinity,mx=-Infinity;for(let a of A){if(a[0]=="f"||a[0]=="g"){for(let v of W(a).cells){if(F(v))throw v;if(typeof v=="number"){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}}}else{let x=N(X(a));s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x}}if((z=="SUM"||z=="AVERAGE")&&!isFinite(s))throw Y2;if(z=="SUM")return s;if(z=="AVERAGE"){if(!c)throw Y3;return s/c}if(z=="MIN")return c?mn:0;return c?mx:0}
case"COUNT":{let c=0;for(let a of A){if(a[0]=="f"||a[0]=="g"){for(let v of W(a).cells)if(typeof v=="number")c++}else{let v;try{v=X(a)}catch(e){continue}if(typeof v=="number"||typeof v=="boolean")c++;else if(typeof v=="string"){try{N(v);c++}catch(_){}}}}return c}
case"IF":{if(G(X(A[0])))return X(A[1]);return A.length==3?X(A[2]):false}
case"VLOOKUP":{let[v,t]=VH(A);let ci=GI(A[2]),ap=true;if(A.length==4)ap=G(X(A[3]));if(ci<1)throw Y1;if(ci>t.w)throw Y5;let f=t.cells.filter((_,i)=>i%t.w==0);let i=L(v,f,ap?1:0);if(i<0)throw Y4;return t.cells[i*t.w+ci-1]}
case"INDEX":{if(A[0][0]!="f"&&A[0][0]!="g")throw Y1;let t=W(A[0]),row=1,col=1;if(A.length==2){let x=GI(A[1]);if(t.h==1&&t.w>1)col=x;else row=x}else{row=GI(A[1]);col=GI(A[2])}if(row<1||col<1)throw Y1;if(row>t.h||col>t.w)throw Y5;return t.cells[(row-1)*t.w+col-1]}
case"MATCH":{let[v,t]=VH(A),ty=1;if(A.length==3){let ti=GI(A[2]);ty=ti>0?1:ti<0?-1:0}if(t.h>1&&t.w>1)throw Y4;let i=L(v,t.cells,ty);if(i<0)throw Y4;return i+1}
case"CONCAT":{let s="";for(let a of A){if(a[0]=="f"||a[0]=="g"){for(let v of W(a).cells){if(F(v))throw v;s+=S(v)}}else s+=S(X(a))}return s}
case"LEFT":case"RIGHT":{let s=S(X(A[0])),n=1;if(A.length==2)n=GI(A[1]);if(n<0)throw Y1;if(z=="LEFT")return s.slice(0,n);return n==0?"":s.slice(-n)}
case"LEN":return S(X(A[0])).length;
case"DATE":return D(GI(A[0]),GI(A[1]),GI(A[2]));
case"YEAR":case"MONTH":case"DAY":{let s=Math.floor(N(X(A[0])));if(s<61||s>2958465)throw Y2;let d=new Date(I+s*864e5);return z=="YEAR"?d.getUTCFullYear():z=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
}throw Y6}
function U(v){if(F(v))return v.e;if(v==null)return"0";if(typeof v=="number")return String(v);if(typeof v=="boolean")return v?"TRUE":"FALSE";return JSON.stringify(v)}
for(let id of rd("/input").sort()){let ls=rf("/input/"+id+"/workbook.txt","utf8").split("\n");cells={};
for(let ln of ls){if(!ln)continue;let[r,ct]=ln.split("\t");
if(ct[0]=="=")cells[r]={t:"f",a:J(ct.slice(1))};
else if(ct[0]=="'")cells[r]={t:"s",v:ct.slice(1)};
else if(ct=="TRUE"||ct=="FALSE")cells[r]={t:"b",v:ct=="TRUE"};
else if(/^-?\d+(\.\d+)?$/.test(ct))cells[r]={t:"n",v:Number(ct)};
else cells[r]={t:"s",v:ct}}
let ad={};
for(let ref in cells){let c=cells[ref];if(c.t!="f")continue;let o=new Set();O(c.a,o);ad[ref]=[...o].filter(r=>cells[r]&&cells[r].t=="f")}
circ={};
for(let st in ad){let s=new Set(),q=[...ad[st]],h=false;while(q.length){let x=q.pop();if(x==st){h=true;break}if(s.has(x))continue;s.add(x);q.push(...ad[x])}if(h)circ[st]=1}
let ou="";
for(let r in cells)if(cells[r].t=="f")ou+=r+"\t"+U(V(r))+"\n";
mk("/output/"+id,{recursive:true});wf("/output/"+id+"/values.txt",ou)}
