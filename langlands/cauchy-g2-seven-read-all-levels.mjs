// Exact mixed-prime extension and seventh read. All integer arithmetic is exact
// on observed bounds; each modulus squared is checked against the safe range.
const ps=[[1,0],[0,1],[-1,-1]],W=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(const s of [1,-1])
  W.push([s*ps[i][0],s*ps[i][1],s*ps[j][0],s*ps[j][1]]);
const qs=[[1,1],[1,2],[1,3],[2,1]];
function rankPivot(ap){
  const A=Float64Array.from(ap),rows=A.length/4;let last=1,r=0;
  for(let k=0;k<4;k++){
    let pi=-1,pj=-1,b=1e12;
    for(let i=k;i<rows;i++)for(let j=k;j<4;j++){let t=Math.abs(A[4*i+j]);if(t&&t<b){pi=i;pj=j;b=t}}
    if(pi<0)break;
    for(let j=k;j<4;j++){let z=A[4*k+j];A[4*k+j]=A[4*pi+j];A[4*pi+j]=z}
    for(let i=k;i<rows;i++){let z=A[4*i+k];A[4*i+k]=A[4*i+pj];A[4*i+pj]=z}
    const p=A[4*k+k];
    for(let i=k+1;i<rows;i++)for(let j=k+1;j<4;j++){
      let x=(p*A[4*i+j]-A[4*i+k]*A[4*k+j])/last;
      if(!Number.isSafeInteger(x))throw Error("rank");A[4*i+j]=x;
    }
    for(let i=k+1;i<rows;i++)A[4*i+k]=0;last=p;r++;
  }
  return [r,Math.abs(last)];
}
function inv(x,M){
  let a=x,b=M,u=1,v=0;
  while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}
  if(a!==1)throw Error("inv");return ((u%M)+M)%M;
}
function snf(ap,p,M,K){
  if(4*M*M>Number.MAX_SAFE_INTEGER)throw Error("unsafe modular products");
  const mod=x=>((x%M)+M)%M,val=x=>{if(!x)return K;let v=0;while(x%p===0){v++;x/=p}return v};
  let A=Float64Array.from(ap,mod),rows=A.length/4,
    V=Float64Array.from([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),e=[];
  for(let k=0;k<4;k++){
    let best=K,pi=-1,pj=-1;
    for(let i=k;i<rows;i++)for(let j=k;j<4;j++){
      let v=val(A[4*i+j]);if(v<best){best=v;pi=i;pj=j;if(!best)break}if(!best)break;
    }
    if(best===K)break;
    for(let j=0;j<4;j++){let z=A[4*k+j];A[4*k+j]=A[4*pi+j];A[4*pi+j]=z}
    for(let i=0;i<rows;i++){let z=A[4*i+k];A[4*i+k]=A[4*i+pj];A[4*i+pj]=z}
    for(let i=0;i<4;i++){let z=V[4*i+k];V[4*i+k]=V[4*i+pj];V[4*i+pj]=z}
    let d=p**best,u=inv(A[4*k+k]/d,M);
    for(let j=k;j<4;j++)A[4*k+j]=mod(A[4*k+j]*u);
    if(A[4*k+k]!==d)throw Error("pivot");
    for(let i=k+1;i<rows;i++){
      let q=A[4*i+k]/d;if(!Number.isInteger(q))throw Error("row");
      if(q)for(let j=k;j<4;j++)A[4*i+j]=mod(A[4*i+j]-q*A[4*k+j]);
    }
    for(let j=k+1;j<4;j++){
      let q=A[4*k+j]/d;if(!Number.isInteger(q))throw Error("col");
      if(q){
        for(let i=k;i<rows;i++)A[4*i+j]=mod(A[4*i+j]-q*A[4*i+k]);
        for(let i=0;i<4;i++)V[4*i+j]=mod(V[4*i+j]-q*V[4*i+k]);
      }
    }
    e.push(best);
  }
  for(let i=0;i<rows;i++)for(let j=0;j<4;j++)
    if(A[4*i+j]!==((i===j&&i<e.length)?p**e[i]:0))throw Error("diagonal");
  return {V,e};
}
function prod(B,V,M){
  const C=Array(16).fill(0);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let z=0;for(let h=0;h<4;h++)z+=B[4*i+h]*V[4*h+j];
    C[4*i+j]=((z%M)+M)%M;
  }return C;
}
function primesOf(n){let q=[];for(let p=2;p*p<=n;p++)if(n%p===0){q.push(p);while(n%p===0)n/=p}if(n>1)q.push(n);return q}
function branchMatrix(l,m,w,v){return [
 l*(1-v[0]),-l*v[1],m*(w[0]-v[0]),m*(w[1]-v[1]),
 -l*v[2],l*(1-v[3]),m*(w[2]-v[2]),m*(w[3]-v[3])]}
let stats={branches:0,primeTests:0,maskIntersectionTests:0,sevenFailures:0,maxdet:0,maxTorsion:0,extendedBranches:0,extendedFailures:0};
function check(raw,Bs,allow7=true){
 let [rank,det]=rankPivot(raw);stats.maxdet=Math.max(stats.maxdet,det);
 if(det>=65537)throw Error("minor bound");const P=65537;
 // P is larger than the Hadamard bound on every <=4 minor in the six/seven banks.
 const rational=snf(raw,P,P,1);if(rational.e.length!==rank)throw Error("rank equality");
 let good=[];for(let vi=0;vi<12;vi++){let C=prod(Bs[vi],rational.V,P);if(C.every((z,k)=>k%4<rank||z===0))good.push(vi)}
 if(!good.length)return false;
 let masks=new Set([good.reduce((a,v)=>a|(1<<v),0)]);
 for(let p of primesOf(det)){
   if(p===7&&!allow7)continue;
   // 2^K or p^K > the 15^4 minor bound for the extended branch.
   let K=1;while(p**K<=50625)K++;
   let M=p**K,{V,e}=snf(raw,p,M,K);
   if(e.length!==rank)throw Error("rank mismatch");
   let a=e.length?Math.max(...e):0,ss=e.reduce((s,v)=>s+v,0);
   if(2*a>K)throw Error("precision");
   let Cands=good.map(vi=>[vi,prod(Bs[vi],V,M)]),T=p**ss,ma=p**a,local=new Set();
   stats.maxTorsion=Math.max(stats.maxTorsion,T);
   for(let ix=0;ix<T;ix++){
     stats.primeTests++;let t=ix,y=Array(4).fill(0);
     for(let j=0;j<rank;j++){let z=t%(p**e[j]);t=Math.floor(t/(p**e[j]));y[j]=z*p**(a-e[j])}
     let m=0;for(let [vi,C] of Cands){
       let ok=true;for(let i=0;i<4;i++){let z=0;for(let j=0;j<rank;j++)z+=C[4*i+j]*y[j];if(z%ma){ok=false;break}}
       if(ok)m|=1<<vi;
     }local.add(m);
   }
   let nxt=new Set();for(let m of masks)for(let n of local){stats.maskIntersectionTests++;nxt.add(m&n)}
   if(nxt.has(0))return false;masks=nxt;
 }return true;
}
for(let w of W){
 const Bs=W.map(v=>[v[0]-1,v[1],0,0,v[2],v[3]-1,0,0,0,0,v[0]-w[0],v[1]-w[1],0,0,v[2]-w[2],v[3]-w[3]]);
 let bank=qs.map(([l,m])=>W.map(v=>branchMatrix(l,m,w,v)));
 for(let a of bank[0])for(let b of bank[1])for(let c of bank[2])for(let d of bank[3]){
   let raw=[...a,...b,...c,...d];stats.branches++;
   if(check(raw,Bs,true))continue;
   stats.sevenFailures++;
   if(!check(raw,Bs,false))throw Error("six fails away from 7");
   for(let v of W){
     stats.extendedBranches++;
     if(!check([...raw,...branchMatrix(1,5,w,v)],Bs,true))stats.extendedFailures++;
   }
 }
}
const expected={branches:248832,primeTests:650156,maskIntersectionTests:516575,sevenFailures:2,maxdet:400,maxTorsion:81,extendedBranches:24,extendedFailures:0};
if(JSON.stringify(stats)!==JSON.stringify(expected))throw Error("unexpected certificate counts");
console.log(JSON.stringify(stats,null,2));
