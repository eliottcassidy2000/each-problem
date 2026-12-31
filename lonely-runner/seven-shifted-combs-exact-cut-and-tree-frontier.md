# Seven shifted combs at radius 2/25: an exact 835-vector frontier

This completes the cut and maximum-spanning-tree stage of the [finite pair-overlap reduction](https://github.com/eliottcassidy2000/each-problem/commit/71243a3069e494daaf152f3dce4e7770bbe4b2ad). It does **not** resolve the remaining phase-cover tests.

For seven distinct positive integer frequencies, normalize by their common gcd and sort. If their shifted open bad combs of radius 2/25 cover the circle for any phases, the vector must be in the list printed by the integer program below: **835 vectors**, largest entry 300, largest sum 847, 112 with sum at most 75. The original displayed ratio list is correct, but has **24** rather than 23 unordered pairs, so there are 48 oriented ratios. This gives at most 96 elements instead of 92 in the coarse unfiltered rational bank.

## Exact cut enumeration

At bad interval length lambda, use the exact minimum overlap J from the source. A spanning tree proves noncoverage when its summed minima exceed 7 lambda - 1, by the occupied-forest count. At lambda=4/25 its threshold is 3/25. If the graph on edges J>1/50 is connected, such a tree exists. Otherwise take one of the smallest components as A (1<=|A|<=3), and B its complement. All cross ratios belong to the 48-member bank R obtained by testing coprime pq<=44. Normalize the least member of A to 1 and name b=min B. Then b belongs to R, every other member of A lies in bR strictly above 1, and every other member x in B lies above b in R and satisfies x/a in R for all a in A. These tests are both necessary and sufficient for this particular cut, so enumerating them cannot miss any disconnected graph. Normalize and deduplicate the velocity vectors only after the tree tests.

The cut enumeration gives 12,271,512, 445,437 and 71,993 normalized-cut records (not distinct vectors) for |A|=1,2,3. Using edge weights floor(10^6*625*J) is rigorous: a passing tree is a literal lower certificate. The counts surviving are 4,445, 8,756, and 11,580 records; these normalize to 1,081 distinct vectors. Exact rational Kruskal on the survivors finds no precision ambiguity; 246 are equalities and 835 are strict failures. The smallest maximum tree sum is 9/100, achieved for instance at (3,4,6,8,12,18,24).

## The 246 equalities do not cover

An open cover of the compact circle has a strictly positive margin in the radius, so it would also cover for *all sufficiently small decreases* of lambda. This is stronger than requiring a cover at one fixed smaller length. Take lambda_1=159999/10^6 and lambda_0=4/25. Each individual J is affine on [lambda_1,lambda_0]. Indeed, with fixed floors the two terms lambda^2-fg/(pq) and lambda^2-(1-f)(1-g)/(pq) are affine; switching can only occur at a rational multiple of 1/(p+q), along with floor walls at multiples of 1/p or 1/q. As p,q<=300 on the survivors, no such wall strictly between these endpoints is possible (its reduced denominator is <=600). For each equality vector, choose a tree lexicographically maximizing (sum J at lambda_0, sum J at lambda_1) by Kruskal. It reaches exactly the threshold at lambda_0 and beats it strictly at lambda_1. The same tree thus beats it at every interior lambda, ruling out cover at lambda_0 by compactness. All 246 checks use exact fractions.

This is distinct from the general experiments in [Blanco–Criado–Santos, §5.3](https://arxiv.org/html/2603.24784v2#S5.SS3), which tested seven-vector sums up to 75 for their shifted-conjecture threshold. The present length is 4/25 and the analytic reduction is global in the frequencies, but the 835 surviving continuous tests are not settled here.

Archive bridges: [decorated square-magic bicliques](https://github.com/eliottcassidy2000/math/commit/2f9a8fcb0c30b1bef80123ef71be25e2814881b2) motivated retaining both anchors and their named cross conditions; [Erdős–Straus spanning forest credits](https://github.com/eliottcassidy2000/math/commit/be02b40cb52fdac480cc058ba9a3626d61ee5779) similarly charge only edges that cannot create cyclic overcount; [angular fixed-digit comparison](https://github.com/eliottcassidy2000/math/commit/5b350cbada8f87600e13fbd2d72ba12adf7c5b5a) tracks which angular information a finite scalar observer forgets. Here the remaining phases are not reconstructed by pair minima.

## Reproduce (JavaScript, no dependencies)

```js
function roundedFrontier() {
const gcd=(a,b)=>b?gcd(b,a%b):a, rat=(a,b)=>{const d=gcd(a,b);return [a/d,b/d];}, key=a=>a.join("/"), mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]), div=(a,b)=>mul(a,[b[1],b[0]]);
const pairs=[];
for(let p=1;p<=44;p++)for(let q=p+1;p*q<=44;q++)if(gcd(p,q)===1){
  const a=4*p%25,b=4*q%25;
  if(2*Math.min(a*b,(25-a)*(25-b))>=7*p*q)pairs.push([p,q]);
}
const R=pairs.flatMap(a=>[a,[a[1],a[0]]]).sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
const SR=new Set(R.map(key)), all=new Map();
for(const b of R)for(const r of R){const x=mul(b,r);all.set(key(x),x);}
for(const r of R)all.set(key(r),r);
const V=[...all.values()],ids=new Map(V.map((v,i)=>[key(v),i])),n=V.length,W=new Int32Array(n*n),D=1000000;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const [p,q]=div(V[i],V[j]),f=4*p%25,h=4*q%25;
  const a=D*(16*p*q-Math.min(f*h,(25-f)*(25-h))),b=p*q;
  const exactA=BigInt(D)*(16n*BigInt(b)-BigInt(Math.min(f*h,(25-f)*(25-h))));
  if(!Number.isSafeInteger(a)||BigInt(a)!==exactA)throw Error("inexact input");
  W[i*n+j]=Number(exactA/BigInt(b));
}
const fails=new Map(),counts=[0,0,0,0],failsn=[0,0,0,0],U=new Int32Array(7),Q=new Int32Array(7);
let success=Infinity;
function check(A,B){
  counts[A.length]++;
  for(let i=0;i<7;i++)Q[i]=i<A.length?A[i]:B[i-A.length];
  let mask=1,t=0;
  for(let i=1;i<7;i++)U[i]=W[Q[0]*n+Q[i]];
  for(let h=0;h<6;h++){
    let u=-1,v=-1;
    for(let j=1;j<7;j++)if(!(mask>>j&1)&&U[j]>v){v=U[j];u=j;}
    t+=v;mask|=1<<u;
    const off=Q[u]*n;
    for(let j=1;j<7;j++)if(!(mask>>j&1)){const z=W[off+Q[j]];if(z>U[j])U[j]=z;}
  }
  if(t>75*D){success=Math.min(success,t);return;}
  failsn[A.length]++;
  const P=[...Q].map(id=>V[id]);
  const l=P.reduce((a,p)=>a*p[1]/gcd(a,p[1]),1);
  if(!Number.isSafeInteger(l))throw Error("unsafe LCM");
  const T=P.map(p=>p[0]*(l/p[1])).sort((a,b)=>a-b);
  if(!T.every(Number.isSafeInteger))throw Error("unsafe normalized period");
  const c=T.reduce(gcd);fails.set(T.map(x=>x/c).join(","),t);
}
function choose(G,m,at,arr,cb){
  if(m===0){cb(arr);return;}
  for(let j=at;j<=G.length-m;j++){arr.push(G[j]);choose(G,m-1,j+1,arr,cb);arr.pop();}
}
const one=ids.get("1/1"),rids=R.map(r=>ids.get(key(r)));
choose(rids,6,0,[],B=>check([one],B));
for(let a=2;a<=3;a++)for(let bi=0;bi<R.length;bi++){
  const b=R[bi],G=R.map(r=>mul(b,r)).filter(r=>key(r)!==key(b)&&r[0]>r[1]);
  choose(G,a-1,0,[],AA=>{
    const eligible=R.slice(bi+1).filter(x=>AA.every(z=>SR.has(key(div(x,z))))).map(x=>ids.get(key(x)));
    const A=[one,...AA.map(x=>ids.get(key(x)))];
    choose(eligible,6-a,0,[rids[bi]],B=>check(A,B));
  });
}
const F=[...fails.keys()].sort();
return {pairs,counts,failsn,F,success,maxsum:Math.max(...F.map(s=>s.split(",").reduce((a,b)=>a+Number(b),0))),maxv:Math.max(...F.map(s=>Math.max(...s.split(",").map(Number))))};
}
function equalityFilter(F) {
const gb=(a,b)=>b?gb(b,a%b):a, gg=(a,b)=>b?gg(b,a%b):a;
const eq=(a,b)=>a[0]*b[1]===a[1]*b[0], gt=(a,b)=>a[0]*b[1]>a[1]*b[0];
const add=(a,b)=>{const x=a[0]*b[1]+b[0]*a[1], y=a[1]*b[1], d=gb(x,y);return [x/d,y/d];};
const weight=(p,q,l,d)=>{const n=p*q,f=l*p%d,h=l*q%d,b=f*h,c=(d-f)*(d-h);return [l*l*n-(b<c?b:c),d*d*n];};
const cmp=(a,b)=>gt(a,b)?-1:gt(b,a)?1:0;
function tree(V){
 const E=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
   const a=gg(V[i],V[j]),p=BigInt(V[i]/a),q=BigInt(V[j]/a);
   E.push([i,j,weight(p,q,4n,25n),weight(p,q,159999n,1000000n)]);
 }
 E.sort((a,b)=>cmp(a[2],b[2])||cmp(a[3],b[3]));
 let C=[0,1,2,3,4,5,6],X=[0n,1n],Y=[0n,1n];
 for(const [i,j,w,u] of E)if(C[i]!==C[j]){
   const c=C[j];C=C.map(x=>x===c?C[i]:x);X=add(X,w);Y=add(Y,u);
 } return [X,Y];
}
let equality=0,cleared=0,strict=[],min=null;
for(const s of F){
 const V=s.split(",").map(Number),[X,Y]=tree(V);
 if(gt(X,[3n,25n]))throw Error("unexpected precision ambiguity");
 if(eq(X,[3n,25n])){equality++;if(gt(Y,[119993n,1000000n]))cleared++;else strict.push(V);}
 else strict.push(V);
 if(!min||gt(min,X))min=X;
}
return {equality,cleared,strict,min:min.map(String)};
}
const A = roundedFrontier(), B = equalityFilter(A.F);
console.log({ratios:A.pairs.length,cuts:A.counts,roundedFailures:A.failsn,
  equality:B.equality,cleared:B.cleared,remaining:B.strict.length,minimum:B.min});
for(const v of B.strict) console.log(v.join(","));
```
