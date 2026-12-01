import*as fs from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const E=c=>["E",c],isE=v=>Array.isArray(v),TR=Math.trunc,FI=isFinite;
const V=()=>E("#VALUE!"),A=()=>E("#N/A"),U=()=>E("#NUM!"),H=()=>E("#REF!"),D=()=>E("#DIV/0!");
const TY=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const DF=(v,t)=>v==null?[0,"",false][TY(t)]:v;
const RN=s=>{s=s.trim();let p=s.endsWith("%");if(p)s=s.slice(0,-1);if(!/^[+-]?[0-9.eE]+$/.test(s))return V();let n=Number(s);return isNaN(n)?V():n/(p?100:1)};
const TN=v=>v==null?0:typeof v=="number"?v:typeof v=="boolean"?v?1:0:isE(v)?v:RN(v);
const TT=v=>v==null?"":typeof v=="string"?v:typeof v=="boolean"?v?"TRUE":"FALSE":isE(v)?v:+v.toPrecision(15)+"";
const TB=v=>v==null?false:typeof v=="boolean"?v:typeof v=="number"?v!==0:isE(v)?v:({"true":1,"false":0}[v.trim().toLowerCase()]??V());
const CP=(a,b)=>{let x=TY(a),y=TY(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const LK=(L,v,t)=>{let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||isE(c)||typeof c!=typeof v)continue;let d=CP(c,v);if(!t){if(!d)return i}else{if(d>0&&t>0||d<0&&t<0)break;b=i}}return b};
const DS=(y,m,d)=>new Date(0).setUTCFullYear(y,m,d)/864e5;
const TK=f=>(f.match(/"((?:""|[^"])*)"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|<=|>=|<>|\d+\.?\d*|\.\d+|\S/g)||[]).map(s=>s[0]=='"'?["s",s.slice(1,-1).replace(/""/g,'"')]:/^[0-9.]/.test(s)?["n",+s]:/^[A-Za-z$]/.test(s)?["w",s.toUpperCase()]:["o",s]);
let T,P,GR;
const pk=()=>T[P]||["o",")"],nx=()=>T[P++]||["o",")"];
const RF=w=>{let m=/^\$?([A-Z])\$?(\d+)$/.exec(w);return m&&m[2]>0&&m[2]<1000?m:null};
const B=(s,c)=>()=>{let l=s();for(;;){let t=pk();if(!c.includes(t[1][0]))break;let o=nx()[1];l=["o",o,l,s()]}return l};
function pS(){let t=pk();if(t[0]=="o"&&"+-".includes(t[1])){nx();return t[1]=="+"?pS():["u","-",pS()]}return pT()}
function pT(){let l=pR();while(pk()[1]=="%"){nx();l=["p",l]}return l}
function pR(){let t=nx();if(t[0]=="n"||t[0]=="s")return[t[0],t[1]];if(t[1]=="("){let e=pC();return nx(),e}if(t[0]=="w"){let w=t[1];if(w=="TRUE"||w=="FALSE")return["b",w=="TRUE"];let m=RF(w);if(m){let c=m[1].charCodeAt()-65,r=+m[2]-1;GR.push(r*26+c);if(pk()[1]==":"){nx();let u=nx(),q=u&&u[0]=="w"?RF(u[1]):null;if(!q)return["e","#REF!"];let c2=q[1].charCodeAt()-65,r2=+q[2]-1,g=["R",Math.min(c,c2),Math.min(r,r2),Math.max(c,c2),Math.max(r,r2)];GR.push(...CO(g));return g}return["r",c,r]}if(pk()[1]=="("){nx();let a=[];while(pk()[1]!=")"){a.push(pC());if(pk()[1]==",")nx()}nx();return["c",w,a]}return["e","#NAME?"]}return["e","#NAME?"]}
const pP=B(pS,"^"),pM=B(pP,"*/"),pA=B(pM,"+-"),pK=B(pA,"&"),pC=B(pK,"=<>");
let C,M;
const ec=k=>{if(M.has(k))return M.get(k);let c=C.get(k),v;if(!c)v=null;else if(c.f)v=c.y?E("#CIRC!"):ev(c.f);else v=c.v;M.set(k,v);return v};
const CO=x=>{let q=[];if(x[0]=="r")q.push(x[2]*26+x[1]);else for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++)q.push(r*26+c);return q};
const BD=t=>t[0]=="r"?[t[1],t[2],t[1],t[2]]:[t[1],t[2],t[3],t[4]];
const ev=n=>{switch(n[0]){case"n":case"s":case"b":return n[1];case"e":return E(n[1]);case"r":return ec(n[2]*26+n[1]);case"R":return V();case"p":case"u":{let v=ev(n[0]=="p"?n[1]:n[2]);if(isE(v))return v;v=TN(v);if(isE(v))return v;v=n[0]=="p"?v/100:-v;return FI(v)?v:U()}case"o":return eo(n);default:return ek(n)}};
const eo=n=>{let o=n[1],l=ev(n[2]);if(isE(l))return l;let r=ev(n[3]);if(isE(r))return r;if(o=="&")return TT(l)+TT(r);if("=<>".includes(o[0])){l=DF(l,r);r=DF(r,l);let d=CP(l,r);return{"=":d==0,"<>":d!=0,"<":d<0,">":d>0,"<=":d<=0,">=":d>=0}[o]}l=TN(l);if(isE(l))return l;r=TN(r);if(isE(r))return r;if(o<"0"){if(o=="/"&&r==0)return D();let v=o=="+"?l+r:o=="-"?l-r:o=="*"?l*r:l/r;return FI(v)?v:U()}if(!l)return!r?U():r<0?D():0;let v=Math.pow(l,r);return FI(v)?v:U()};
const ek=n=>{let f=n[1],a=n[2];const q=v=>{if(isE(v))throw v;return v},WN=(l,h)=>a.length<l||a.length>h,Z=x=>TR(q(TN(q(ev(x))))),G0=()=>{let v=q(ev(a[0]));if(v==null)throw A();let t=a[1];if(t[0]!="r"&&t[0]!="R")throw V();return[v,t]};try{
if(f=="IF"){if(WN(2,3))return V();let c=q(TB(q(ev(a[0]))));return c?ev(a[1]):a.length>2?ev(a[2]):false}
if("SUM,AVERAGE,MIN,MAX,".includes(f+",")){if(WN(1,99))return V();let s=0,k=0,mn=Infinity,mx=-Infinity;const AD=v=>{s+=v;k++;if(v<mn)mn=v;if(v>mx)mx=v};for(let x of a){if(x[0]=="r"||x[0]=="R"){for(let j of CO(x)){let v=q(ec(j));if(typeof v=="number")AD(v)}}else AD(q(TN(q(ev(x)))))}if(!FI(s))return U();if(f=="SUM")return s;if(f=="AVERAGE")return k?s/k:D();if(f=="MIN")return k?mn:0;return k?mx:0}
if(f=="COUNT"){if(WN(1,99))return V();let k=0;for(let x of a){if(x[0]=="r"||x[0]=="R"){for(let j of CO(x))if(typeof ec(j)=="number")k++}else{let v=ev(x);if(isE(v))continue;if(typeof v=="number"||typeof v=="boolean")k++;else if(typeof v=="string"&&typeof RN(v)=="number")k++}}return k}
if(f=="CONCAT"){if(WN(1,99))return V();let s="";for(let x of a){if(x[0]=="r"||x[0]=="R"){for(let j of CO(x))s+=TT(q(ec(j)))}else s+=TT(q(ev(x)))}return s}
if(f=="VLOOKUP"){if(WN(3,4))return V();let[v,t]=G0();let c=Z(a[2]);let p=true;if(a.length>3)p=q(TB(q(ev(a[3]))));if(c<1)return V();let g=BD(t);if(c>g[2]-g[0]+1)return H();let L=CO(["R",g[0],g[1],g[0],g[3]]).map(ec);let i=LK(L,v,p?1:0);if(i<0)return A();return ec((g[1]+i)*26+g[0]+c-1)}
if(f=="INDEX"){if(WN(2,3))return V();let t=a[0];if(t[0]!="r"&&t[0]!="R")return V();let g=BD(t),w=g[2]-g[0]+1,h=g[3]-g[1]+1;let r=Z(a[1]);let o=1;if(a.length>2)o=Z(a[2]);else if(h==1&&w>1){o=r;r=1}if(r<1||o<1)return V();if(r>h||o>w)return H();return ec((g[1]+r-1)*26+g[0]+o-1)}
if(f=="MATCH"){if(WN(2,3))return V();let[v,t]=G0();let y=1;if(a.length>2){y=Z(a[2]);y=y>0?1:y<0?-1:0}let g=BD(t),w=g[2]-g[0]+1,h=g[3]-g[1]+1;if(h>1&&w>1)return A();let L=CO(["R",g[0],g[1],g[2],g[3]]).map(ec);let i=LK(L,v,y);return i<0?A():i+1}
if(f=="LEFT"||f=="RIGHT"||f=="LEN"){if(WN(1,2))return V();let v=TT(q(ev(a[0])));if(f=="LEN")return a.length==1?v.length:V();let k=1;if(a.length>1)k=Z(a[1]);if(k<0)return V();return f=="LEFT"?v.slice(0,k):k==0?"":v.slice(-k)}
if(f=="DATE"){if(WN(3,3))return V();let g=a.map(Z);if(g[0]<1900||g[0]>9999)return U();let s=DS(g[0],g[1]-1,g[2])+25569;return FI(s)&&s>=61&&s<=2958465?s:U()}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){if(WN(1,1))return V();let v=Z(a[0]);if(v<61||v>2958465)return U();let t=new Date((v-25569)*864e5);return f=="YEAR"?t.getUTCFullYear():f=="MONTH"?t.getUTCMonth()+1:t.getUTCDate()}
return E("#NAME?")}catch(e){if(isE(e))return e;throw e}};
const FM=v=>isE(v)?v[1]:v==null?"0":typeof v=="number"?v+"":typeof v=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v);
for(let i=1;i<=10;i++){let id="i"+("00"+i).slice(-3),L=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n").filter(x=>x);C=new Map();M=new Map();let F=[];
for(let s of L){let p=s.split("\t"),rf=p[0],ct=p[1],m=/^([A-Z])(\d+)$/.exec(rf),c=m[1].charCodeAt()-65,r=+m[2]-1,k=r*26+c;
if(ct[0]=="="){GR=[];T=TK(ct.slice(1));P=0;let f=pC();C.set(k,{f:f,g:GR});F.push([k,rf])}else C.set(k,{v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+\.?\d*$/.test(ct)?+ct:ct})}
let FK=new Set(F.map(x=>x[0]));
for(let o of C.values())if(o.f)o.e=new Set(o.g.filter(x=>FK.has(x)));
const CY=(k,t=k,s=new Set([k]))=>[...C.get(k).e].some(x=>x==t||!s.has(x)&&s.add(x)&&CY(x,t,s));
for(let k of FK)C.get(k).y=CY(k);
let out=[];for(let[k,rf]of F){let v;try{v=ec(k)}catch{v=V()}out.push(rf+"\t"+FM(v))}
fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",out.join("\n")+"\n")}
