// Exact integer replay. Node.js, no dependencies.
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const product=sz=>sz.reduce((a,n)=>a.flatMap(s=>Array.from({length:n},(_,j)=>[...s,j])),[[]]);
let T=Array.from({length:8},()=>[]),I=[],F=[];
function block(states,initial,finish,step){
  const off=I.length, map=new Map(states.map((s,i)=>[s.join(","),i]));
  for(const s of states){
    I.push(+initial(s)); F.push(finish(s));
    for(let a=0;a<8;a++) T[a].push(step(s,a).map(v=>off+map.get(v.join(","))));
  }
}
for(const [core,sign] of [[[0,1,2],1],[[1,2],-1]]) for(const order of perm(core)){
  const r=order.length, states=product([2,...Array(r-1).fill(3),2]);
  block(states,s=>s.every(x=>!x),
    s=>s[0]!==1&&s.slice(1,r).every((v,j)=>v===1||v===0&&(order[j]+1)%3===order[j+1])?sign:0,
    (s,a)=>{let out=[];for(let j=0;j<=r;j++){
      if(j>0&&s[j]===0&&(a>>order[j-1]&1))continue;
      let v=[...s];v[j]=j===0?(a>>order[0]&1?0:1):j===r?1:(a>>order[j]&1?1:2);
      out.push(v);
    }return out;});
}
for(let C=0;C<4;C++){
  let sa=!!(C&1),sb=!!(C&2);
  block(product(C?[2,2]:[2,2,2,2]),s=>s.every(x=>!x),
    s=>!s[1]&&(C||s[2]&&s[3])?-1:0,
    (s,a)=>{let [seen,pending,da=1,db=1]=s,isA=!(a&1),adjB=isA&&!!(a&4),adjA=!isA&&!(a&2),vs=[];
      if(isA){vs.push([1,pending,da,+!!(db||adjB)]);vs.push([seen,+!!(pending||!(sb&&adjB)),da,db]);}
      else{vs.push([seen,0,+!!(da||adjA),db]);if(seen||sa&&adjA)vs.push([seen,pending,da,db]);}
      return vs.map(v=>C?v.slice(0,2):v);
    });
}
block([[0]],()=>true,()=>1,s=>[s]);
const D=I.length, zero=()=>Array(D).fill(0n);
if(D!==269||T.flat().flat().some(j=>!Number.isInteger(j)))throw Error("states");
I=I.map(BigInt);F=F.map(BigInt);
function mv(v,a,rev=false){let u=zero();if(!rev)v.forEach((x,i)=>{if(x)for(let j of T[a][i])u[j]+=x});else for(let i=0;i<D;i++)for(let j of T[a][i])u[i]+=v[j];return u}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function val(w){let v=I;for(let a of w)v=mv(v,+a);return dot(v,F)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function prim(v,j){let d=0n;for(let k=j;k<v.length;k++){d=gcd(d,v[k]);if(d===1n)break}if(d>1n)for(let k=j;k<v.length;k++)v[k]/=d}
function insert(B,v){for(let j=0;j<v.length;j++)if(v[j]){
  if(!B[j]){prim(v,j);if(v[j]<0n)for(let k=j;k<v.length;k++)v[k]=-v[k];B[j]=v;return true}
  let a=v[j],b=B[j][j],g=gcd(a,b),aa=a/g,bb=b/g;
  for(let k=j;k<v.length;k++)v[k]=bb*v[k]-aa*B[j][k];prim(v,j+1);
}return false}
function reach(first,rev){let B=Array(D).fill(null),Q=[];let add=v=>{if(insert(B,v))Q.push(v)};add([...first]);for(let i=0;i<Q.length;i++)for(let a=0;a<8;a++)add(mv(Q[i],a,rev));return Q}
let A=reach(I,false),O=reach(F,true),P=Array(O.length).fill(null);
for(let a of A)insert(P,O.map(b=>dot(a,b)));
if(A.length!==144||O.length!==144||P.filter(Boolean).length!==90)throw Error("Hankel");
let B=[];
for(let a=0;a<8;a++){if(val(""+a)!==0n)throw Error("singleton");for(let b=0;b<8;b++)if(val(""+a+b)>0n)B.push(""+a+b)}
let bad2=new Set(B);
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)if(![["",a,b],["",a,c],["",b,c]].some(x=>bad2.has(x.join("")))&&val(""+a+b+c)>0n)B.push(""+a+b+c);
const listed="02 04 05 06 07 12 13 14 15 16 17 21 22 23 24 25 26 31 32 33 34 35 36 37 42 43 46 47 52 53 56 57 62 63 003 277".split(" ");
if(B.join(" ")!==listed.join(" "))throw Error("word bank");
let states=[{mask:0,p:0,q:0}],idx=new Map([["0,0,0",0]]),U=[];
for(let i=0;i<states.length;i++){let {mask,p,q}=states[i],ts=[];
  for(let a=0;a<8;a++){
    if(B.some(w=>w.length===2&&+w[1]===a&&(mask>>+w[0]&1))){ts.push(-1);continue;}
    let pp=p+(+("003"[p])===a),qq=q+(+("277"[q])===a);
    if(pp===3||qq===3){ts.push(-1);continue;}
    let m=mask|1<<a,k=[m,pp,qq].join(",");
    if(!idx.has(k)){idx.set(k,states.length);states.push({mask:m,p:pp,q:qq})}ts.push(idx.get(k));
  }U.push(ts);
}
let bank=states.map(()=>Array(D).fill(null)),work=[],attempts=0;
function add(q,v){attempts++;if(dot(v,F)!==0n)throw Error("nonzero avoidance series");if(insert(bank[q],v))work.push({q,v});}
add(0,[...I]);for(let i=0;i<work.length;i++){let {q,v}=work[i];for(let a=0;a<8;a++)if(U[q][a]>=0)add(U[q][a],mv(v,a));}
if(states.length!==111||work.length!==1778||attempts!==3749)throw Error("closure");
console.log("complete word bank",B,"DFA states",states.length,"block rank",work.length);
// Independent literal tournament census.
const edges=n=>{let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e};
function adj(n,m){let a=Array(n).fill(0);edges(n).forEach(([i,j],k)=>{if(m>>k&1)a[j]|=1<<i;else a[i]|=1<<j});return a}
function H(a,n,mask){let f=new Int32Array((1<<n)*n);
  for(let i=0;i<n;i++)if(mask>>i&1)f[(1<<i)*n+i]=1;
  for(let s=1;s<=mask;s++)if((s&mask)===s)for(let i=0;i<n;i++)if(f[s*n+i]){
    let q=a[i]&mask&~s;while(q){let b=q&-q,j=31-Math.clz32(b);q^=b;f[(s|b)*n+j]+=f[s*n+i]}
  }let o=0;for(let i=0;i<n;i++)o+=f[mask*n+i];return o;
}
function slack(a,n){let G=Array(n).fill(0);
  for(let i=1;i<n;i++)if(a[0]>>i&1)for(let j=1;j<n;j++)if((a[j]&1)&&(a[i]>>j&1)){G[i]|=1<<j;G[j]|=1<<i}
  let d=0;for(let s=0;s<(1<<n);s+=2){let y=true;for(let i=1;i<n;i++)if(!(s>>i&1)&&!(s&G[i])){y=false;break}d+=y}
  return H(a,n,(1<<n)-1)-H(a,n,(1<<n)-2)-d+1;
}
function induced(a,p){let m=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++,k++)if(a[p[j]]>>p[i]&1)m|=1<<k;return m;}
let table={},expect={3:[],4:[],5:[40,41,43,65,66,67,68,69,70,71,72,73,75,76,77,78,81,85,93],6:[87,356]};
for(let n=3;n<=6;n++){
 let e=edges(n),P=perm(Array.from({length:n-1},(_,i)=>i+1)).map(p=>[0,...p]),tab=new Int32Array(1<<e.length),positive=0,minimal=0,classes=new Map();
 for(let m=0;m<tab.length;m++){let a=adj(n,m),s=slack(a,n);tab[m]=s;if(s<0)throw Error("negative");if(!s)continue;positive++;
   let min=n===3||Array.from({length:n-1},(_,i)=>i+1).every(v=>table[n-1][induced(a,Array.from({length:n},(_,i)=>i).filter(i=>i!==v))]===0);
   if(min){minimal++;let k=Math.min(...P.map(p=>induced(a,p)));classes.set(k,s);}
 }table[n]=tab;let result=[...classes].sort((a,b)=>a[0]-b[0]);
 if(result.map(x=>x[0]).join(",")!==expect[n].join(","))throw Error("rooted basis");
 console.log("n",n,"positive",positive,"minimal",minimal,"class masks/slack",result);
}
