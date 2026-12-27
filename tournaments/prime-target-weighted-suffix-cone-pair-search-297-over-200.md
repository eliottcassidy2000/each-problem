# Prime/7p physical grammar: independently rounded weighted suffix certificate below 0.743 short-arm exponent

Use the [S198 positive source maps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md), [exact source growth and basic rewrite](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724), and [first rank-one exclusion and rank-two collision family](https://github.com/eliottcassidy2000/each-problem/commit/6fcc504ba486ca6dafa6f92a2e201f4d607d6ef5). The following is an independently checked seven-letter block / five-letter suffix-cone certificate. It establishes a weighted language bound for prime and 7p targets, not universal coverage.

## Extend the rank-one taboo

Use chronological digits O,Z,J=0,1,2 and T=OJ. A direct multiplication (or induction in k using O's recurrence on the image of T) gives
```
T O^k T = v_k r
v_k=(2^(k+1)-1,0,1,0)^T, r=(3,2,6,5), k>=0.
```
In fact v_k=Z^(k+1)b is a physical source. Thus the same factorization as for T² applies: r A b is 5 or >=9 and the remaining scalar is >=18. All subwords OJ O^k OJ are forbidden in any prime or 7p witness. For the inverse search we only need finitely many of these exclusions. The earlier family OJ OZ O^k OJ = OJ JJ O^k OJ permits the indicated lexicographic reductions; direct matrix multiplication also checks three longer reductions:
```
21 -> 02
022202 -> 020102
02220102 -> 02012202
022011202 -> 022001202
022201002 -> 020122002
```
All decrease lexicographic order and preserve lengths and literal responses. Together with the earlier k>=0 collision family, their finite subset defines an avoidance language containing a normalized witness for every realized prime/7p target.

## Weighted count and full pair enumeration

Use integer positive row P=(8,5,13,10), and W(y)=P y. The three products P O,P Z,P J are respectively (13,10,23,20), (16,13,21,21), (13,8,23,21); W increases at every step. Since P<=8u entrywise for u=(1,1,2,2), each positive bilinear form F>=3 U(y)U(z)>= (3/64) W(y)W(z).

At a chronological automaton state j retain its last at most five letters, with matrix C_j. Any physical prefix ending there has y=C_j x for some nonnegative x. For a seven-letter legal block G ending in state k, take
```
rho(j,G)=min_{i:(P C_j)_i>0} (P G C_j)_i/(P C_j)_i.
```
This is a rigorous lower multiplicative growth on the suffix cone. Fix s=297/200. The weighted transition adds an outward-rounded integer upper bound to 10^7 rho(j,G)^(-s). It suffices to find a positive integer vector v with T v<= (999/1000)10^7 v. Then the total weight of all length-7 blocks decays geometrically in block count. The finitely many partial tails are harmless since W increases. Consequently the sum of W(G_w b)^(-s) over all normalized words is finite.

The replay below uses 245 states, 898 legal length-seven blocks before state-specific restrictions, 172195 legal state/block terms, and 67113 reduced rational growth ratios. Exact final cross-products give max row ratio <0.996350, min v=28323. Therefore
```
number of words of W<=X = O(X^(297/200)),
shorter-arm candidate count = O(F^(297/400)) = O(F^0.7425),
total physical pair enumeration = O(F^(297/200) polylog F).
```
The last statement follows by enumerating both arms with the joint product bound W(y)W(z)<=(64/3)F, checking each actual bilinear value, and pruning chronological prefixes as W monotonically increases. The count of all explored valid pairs is bounded by the product of the two convergent weight sums times ((64/3)F)^s; each rejected child contributes constant extra work. Working integers and depth have O(log F) bits, using the earlier growth bound. This also allows the permitted singleton forms separately. Numerical F, not binary input length, appears in these exponents.

## Reproduction (plain JavaScript)

The floating iterations below merely select a trial integer vector. Every weight is rounded upward by an exact power comparison and the final inequality uses only BigInt. Failure of any exact check rejects the certificate.

```js
const chars="012",A=[
 [[1,0,1,0],[1,2,1,2],[0,0,0,0],[0,0,1,1]],
 [[2,1,1,1],[0,1,0,0],[0,0,1,1],[0,0,0,0]],
 [[0,1,0,1],[0,0,0,0],[1,0,1,1],[0,0,1,0]]
],I=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
const row=(v,M)=>M[0].map((_,j)=>v.reduce((s,x,i)=>s+x*M[i][j],0));
const mat=w=>[...w].reduce((m,c)=>mul(A[Number(c)],m),I);
const rew=[["21","02"],["022202","020102"],["02220102","02012202"],
["022011202","022001202"],["022201002","020122002"]];
for(const [x,y] of rew)if(JSON.stringify(mat(x))!==JSON.stringify(mat(y)))throw Error(x);
const forbid=[...rew.map(x=>x[0]),
 ...Array.from({length:10},(_,k)=>"02"+"0".repeat(k+1)+"2"),
 ...Array.from({length:7},(_,k)=>"0222"+"0".repeat(k+2)+"2")];
const S=5,L=7,P=[8,5,13,10];
const prefixes=[...new Set(forbid.flatMap(p=>Array.from({length:p.length},(_,i)=>p.slice(0,i))))];
const next=(s,c)=>{
 const t=s+c;if(forbid.some(p=>t.endsWith(p)))return null;
 let q=t.slice(-S);for(const p of prefixes)if(p.length>q.length&&t.endsWith(p))q=p;
 return q;
};
let states=[""],map=new Map([["",0]]),trans=[];
for(let j=0;j<states.length;j++){
 const ns=[...chars].map(c=>next(states[j],c));
 trans.push(ns.map(q=>{if(q===null)return -1;
  if(!map.has(q)){map.set(q,states.length);states.push(q)}return map.get(q)}));
}
const N=states.length,ratios=Array.from({length:N},()=>[]),blocks=new Map();
function recBlocks(w,G){
 if(w.length===L){blocks.set(w,row(P,G));return}
 for(let i=0;i<3;i++){const v=w+i;
  if(!forbid.some(p=>v.endsWith(p)))recBlocks(v,mul(A[i],G))}
}
recBlocks("",I);
for(let j=0;j<N;j++){
 const C=mat(states[j].slice(-S)),den=row(P,C);
 for(const [word,pg] of blocks){
  let q=j;for(const c of word){q=trans[q][Number(c)];if(q<0)break}
  if(q<0)continue;
  const num=row(pg,C);let i=-1;
  for(let k=0;k<4;k++)if(den[k]&&(i<0||num[k]*den[i]<num[i]*den[k]))i=k;
  ratios[j].push([q,num[i],den[i]]);
 }
}
if(N!==245||blocks.size!==898||ratios.reduce((s,r)=>s+r.length,0)!==172195)throw Error("bank");
const approx=ratios.map(rs=>{
 const m=new Float64Array(N);for(const [q,a,b] of rs)m[q]+=(a/b)**(-1.49);
 return m;
});
let trial=new Float64Array(N).fill(1);
for(let i=0;i<50;i++){
 const z=approx.map(r=>r.reduce((s,a,k)=>s+a*trial[k],0)),mx=Math.max(...z);
 trial=Float64Array.from(z,x=>x/mx);
}
const v=Array.from(trial,x=>BigInt(Math.round(100000*x)));
const scale=10000000n,expa=297n,expb=200n,s=297/200,cache=new Map();
const gcd=(a,b)=>b?gcd(b,a%b):a;
const T=ratios.map(rs=>{
 const r=Array(N).fill(0n);
 for(let [j,a,b] of rs){
  const g=gcd(a,b);a/=g;b/=g;const key=a+"/"+b;
  let w=cache.get(key);
  if(w===undefined){
   const left=BigInt(a)**expa,right=scale**expb*BigInt(b)**expa;
   w=BigInt(Math.ceil(Number(scale)*(a/b)**(-s)));
   while(w**expb*left<right)w++;
   while(w>0n&&(w-1n)**expb*left>=right)w--;
   cache.set(key,w);
  }
  r[j]+=w;
 }
 return r;
});
if(cache.size!==67113)throw Error("ratio count");
let max=0;
for(let i=0;i<N;i++){
 const sum=T[i].reduce((s,x,j)=>s+x*v[j],0n);
 if(v[i]<=0n||1000n*sum>999n*scale*v[i])throw Error("exact cone test");
 max=Math.max(max,Number(sum)/Number(scale*v[i]));
}
console.log(N,cache.size,max,Math.min(...v.map(Number)));
```

The automaton stores the longest relevant prefix-suffix or the last five symbols, whichever is longer, so forbidden words crossing a block boundary are checked exactly. The retained suffix represents a physical cone, not an arbitrary vector. The computation certifies the upper transfer spectral bound; it does not assert completeness of the rewrite system, convergence to an optimal growth exponent, or a solution to the odd-target coverage problem.
