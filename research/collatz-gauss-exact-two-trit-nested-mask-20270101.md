# Exact two-trit unit minima and nested-block capacity
2027-01-01. Extends [two-register recursion](https://github.com/eliottcassidy2000/each-problem/commit/ae4817a051d22af47216a339e4ee00449385a262), [Lagrange's one-trit first-at-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/285571cdab147d35ea5a7ca9db4fe822560adb33), [canonical complete-block image theorem](https://github.com/eliottcassidy2000/each-problem/commit/5718d6af38a1c011275396be29a0aa422e30a977), and Hadamard's independently obtained exact least-unit filter.

**Result:** the non-1-basin part of an arbitrary synchronous-collision-free bank has reciprocal mass <0.2189 on importing the published 2^71 finite computation. General separated banks add at most 1.5 for the two convergent phases. The finite verification is Bařina's published result (https://link.springer.com/article/10.1007/s11227-025-07337-0), not a new independent replay to that height. This is an upper bound, not a contradiction with hypothetical divergence.

## Period theorem and marked registers

Fix b, N=2^b. For x>N, first-at-b status among all positive starts has period 3N by Lagrange. For least-unit-at-b status (x is a unit and no smaller positive unit has the same b-th image) a period is **9N**. Proof: fix parity word with q odd steps and image y. Other words with fewer odds cannot compete and words with more odds always yield smaller starts when available, using the affine carry bounds in Lagrange. For equal q, availability and whether their input is a unit depend on y modulo 3^(q+1): legal inverse steps consume q ternary digits and the unit test consumes one more. All words of equal q have the same slope, so their relative input order is independent of the output once they are legal. Any larger-odd-count unit rival gives a unit rival with exactly q+1 odd steps: trace backwards from y through q+1 odd inverse steps, then fill the remaining clock by doubles. If the intermediate were divisible by 3, no later odd inverse could ever occur and the original rival could not be a unit. Conversely such a q+1 unit rival is itself a larger-count unit rival. Its existence depends on y modulo 3^(q+2), including the extra input-unit digit. Adding 9N to x keeps its own parity word, adds 9*3^q to y, and preserves all these tests. This is a period, not a general least-period assertion. At b=1 period 3N already fails for the unit filter: x=4 is not least-unit, x=10 is, since their odd inverse competitors are 1 and 3 respectively.

Use A for absolute class minima and U for least-unit class minima (see previous proof). These minima satisfy the corresponding b-clock filters. For the 20-bit prefix, exact physical replay counts 493825 first-at-clock occurrences across the next three lifts, and 1261504 least-unit-at-clock occurrences across the next NINE lifts. The smaller same-q unit competitor can have a DIFFERENT residue mod 3; requiring equality unnecessarily loses precision.

## Nested block sieve WITH exact cyclic mask capacities

For each length-20 word retain its actual phase mask M on Z/3 (A) or Z/9 (U), not just cardinality. For length-d continuation, the next physical lifts move in steps s=2^(d−20) modulo the mask period. Let c_M(L) be the maximum number of allowed marks on L consecutive steps in this cyclic order, maximizing over initial offset. It is nondecreasing in L. For X=m2^d and a given full parity word, label physical blocks i=1..m. The canonical image inequality gives T^t(n) <= i*2^(d−t)*3^q_t for a start in block i and t<=d. Thus a forced hit of the verified basin by the bound at some prefix kills an initial run of blocks. The surviving blocks are a suffix beginning at some B (or empty). Among this suffix at most c_M(m−B+1) allowed lifts exist. Decompose it as

 c_M(m−B+1) = sum_{i=B}^m [c_M(m−i+1)−c_M(m−i)].

Now for each i and each odd count at depth 20, initialize a killed Pascal row with the weighted mask histogram of those NONNEGATIVE differences. Apply the guard i*2^(d−t)*3^q<=2^71 at every t=20..d. Summing the final rows over i yields valid separate upper budgets of admissible starts by q for A and U. Each word has been charged at most its exact maximal cyclic mask capacity on its permitted block suffix; no independence assumption or asynchronous injectivity. Beyond d=205 skip the killing and use the full mask capacity, which only enlarges the bound.

For each q cutoff charge its high tail and recurse into U(m3^q) for the low images (all surviving final images are units; the all-even image is <=m). Use previous unit interpolation and A/U increment caps, then sum by parts on eight cuts/octave through 15*2^600. Exact finite numerator 218558473835641/10^15, ordinary previously certified tail <0.00034, so total <0.2189.

## Replay (standalone JavaScript)
```js
const N=2**20,seenA=new Set(),seenU=new Set(),maskA=new Uint16Array(N),maskU=new Uint16Array(N),qv=new Uint8Array(N);
for(let x=1;x<=10*N;x++){
 let y=x,q=0;for(let i=0;i<20;i++){if(y%2){y=(3*y+1)/2;q++}else y/=2}
 if(!Number.isSafeInteger(y))throw Error("range");
 const idx=(x-1)%N,z=Math.floor((x-1)/N);
 if(x<=N)qv[idx]=q;
 if(z<=3&&!seenA.has(y)){seenA.add(y);if(z)maskA[idx]|=1<<(z-1)}
 if(x%3!==0&&!seenU.has(y)){seenU.add(y);if(z)maskU[idx]|=1<<(z-1)}
}
let ha=Array.from({length:21},()=>Array(8).fill(0)),hu=Array.from({length:21},()=>Array(512).fill(0));
for(let i=0;i<N;i++){ha[qv[i]][maskA[i]]++;hu[qv[i]][maskU[i]]++}
const J=600,Q=10n**15n,p=[1n];for(let i=1;i<=J;i++)p.push(p.at(-1)*3n);
const ceil=(a,b)=>(a+b-1n)/b,units=x=>x-x/3n,V=1n<<71n,grid=8;
let X=[0n],U=[0n],A=[0n],h=0n;
function lookup(y){let lo=1,hi=X.length;while(lo<hi){let mid=(lo+hi)>>1;if(X[mid]<y)lo=mid+1;else hi=mid}let i=lo,v=U[i-1]+units(y)-units(X[i-1]);return i<X.length&&U[i]<v?U[i]:v}
function next(row,d){let r=Array(d+1).fill(0n);row.forEach((v,k)=>{r[k]+=v;r[k+1]+=v});return r}
function capacity(mask,len,s,step){let mx=0;for(let i=0;i<s;i++){let v=0;for(let j=0;j<len;j++)v+=(mask>>((i+j*step)%s))&1;mx=Math.max(mx,v)}return mx}
const W={},CA={},CU={};
for(let z=0;z<6;z++){
 let step=2**z;
 for(let L=0;L<=15;L++)for(const [tag,H,s] of [["a",ha,3],["u",hu,9]]){
  W[tag+","+z+","+L]=H.map(row=>row.reduce((a,v,mask)=>a+BigInt(v*capacity(mask,L,s,step)),0n));
 }
}
function kill(row,d,b){row=row.slice();let qmin=0;for(let t=20;t<=d;t++){while(qmin<=t&&(BigInt(b)*p[qmin]<<BigInt(d-t))<=V)qmin++;if(t>20)row=next(row,t);for(let q=0;q<qmin&&q<=t;q++)row[q]=0n;}return row}
function convolve(row,d){for(let t=21;t<=d;t++)row=next(row,t);return row}
for(let d=0;d<=J;d++){
 if(d>=20){
  let z=(d-20)%6;
  for(let m=8;m<16;m++){if(d<=205)continue;for(const [tag,O] of [["a",CA],["u",CU]]){
   let key=z+","+m;
   if(!O[key])O[key]=convolve(W[tag+","+z+","+m],d);
   else for(let t=d-5;t<=d;t++)O[key]=next(O[key],t)
  }}
 }
 for(let m=d?grid:1;m<2*grid;m++){
  let M=BigInt(m),x=M<<BigInt(d),f=A.at(-1)+x-X.at(-1),u=U.at(-1)+units(x)-units(X.at(-1));
  let triv=x>V?x-V:0n,unittriv=x>V?units(x)-units(V):0n;if(f>triv)f=triv;if(u>unittriv)u=unittriv;
  if(f>0n){
   let z=(d-20)%6,a,b;
   if(d<=205){
    a=Array(d+1).fill(0n);b=Array(d+1).fill(0n);
    for(let block=1;block<=m;block++){let L=m-block+1;for(const [tag,R] of [["a",a],["u",b]]){
     let w=W[tag+","+z+","+L].map((v,q)=>v-W[tag+","+z+","+(L-1)][q]);if(w.every(x=>x===0n))continue;
     let r=kill(w,d,block);for(let q=0;q<=d;q++)R[q]+=r[q]
    }}
   }else{a=CA[z+","+m];b=CU[z+","+m]}
   let ta=a.reduce((a,b)=>a+b,0n),tb=b.reduce((a,b)=>a+b,0n);if(ta<f)f=ta;if(tb<u)u=tb;
   for(let q=0;q<=d;q++){ta-=a[q];tb-=b[q];let y=M*p[q];if(y>=x)break;let v=lookup(y),f2=ta+v,u2=tb+v;if(f2<f)f=f2;if(u2<u)u=u2;}
  }
  if(u>f)u=f;X.push(x);U.push(u);A.push(f);
 }
}
for(let i=A.length-2;i>=0;i--)if(A[i]>A[i+1])A[i]=A[i+1];
for(let i=1;i<X.length;i++){let delta=A[i]-A[i-1];h+=ceil(Q*delta,X[i-1]+1n)}
if(h!==218558473835641n)throw Error("finite");
let a=50n**603n,b=51n**602n,c=97n**603n,e=100n**602n;
if(100000n*(a*e+c*b)>=34n*b*e)throw Error("tail");
if(10000n*h*b*e+10000n*Q*(a*e+c*b)>=2189n*Q*b*e)throw Error("total");
console.log(h.toString());
```

Archive links: [dyadic octahedral shells](https://github.com/eliottcassidy2000/math/commit/600f80035b28bf88afe72adc32c5eb6aa161b9e5), [collision-free wheel thinning](https://github.com/eliottcassidy2000/math/commit/592417764730d9f68a13ad95f8375a0f3c44922b), [marked endpoint ports](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289). The central new operation is telescoping the increasing mask capacity along nested physical blocks, rather than multiplying total phase counts by a common killed prefix.
