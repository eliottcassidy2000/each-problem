# Joint skew multiplicities in directions d and 2d

Write R_j=|S∩(S+jd)| for uniform skew S in an odd abelian group G of order n, and write ℓ=ord(d), t=n/ℓ, k=(ℓ−1)/2. The [parallel exact marginal proof](https://github.com/eliottcassidy2000/math/commit/81a8ef9db9ce202025944107a1ac54d08437492c) agrees with [transfer 332–334](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). The joint law has a two-state transfer and gives
```
R₂ ≥ (n−3)/2−2R₁;
Cov(R₁,R₂) = −1/4 if ℓ≥5, and (n−3)/8 if ℓ=3.
```

## One register per translation edge

On the zero coset, let e_j be the equality bit on two adjacent first-half skew choices, j=1,…,k−1. These are independent fair bits. The d count is their sum. Every step-two edge paired by reflection away from endpoints contributes one iff its successive e bits agree. The step-two edges meeting the middle antipode contribute 1−e_(k−1) together; the step across zero has complementary endpoints and contributes zero. Thus R₂ for this coset is the number of equal adjacencies on the list of e bits with one appended terminal 0. For ℓ=3 there are no bits and both contributions are zero.

On a pair of noncentral cosets the e bits form a cyclic word of length ℓ with odd sum, each allowed word representing exactly two raw skew words. The d count is its number of ones, and the 2d count is the number of equal adjacent bits on this cyclic word. Indeed two consecutive steps preserve the raw bit exactly when their equality bits agree; reflection and complementation sum the 11 and 00 events. Distinct coset-pair registers are independent.

Let M(x,y) have entry M_ij=x^j y^[i=j] for i,j∈{0,1}. Then the joint counting polynomial is the central factor times
```
[tr(M(x,y)^ℓ)−tr(M(−x,y)^ℓ)]^((t−1)/2).
```
The central factor for k≥2 is 2(1,x) M(x,y)^(k−2) (y,1)^T; for k=1 it is 2. Both formulas count actual skew words, not a heuristic independence of d and 2d.

The total number of tested adjacencies for R₂ is D=(n−3)/2. Each unequal adjacency touches a 1, and each 1 has at most two neighbors, giving the stated lower bound. Equality holds iff in every cyclic parity word the 1s are isolated and in the central word the first bit is 0 and the 1s are isolated (the empty central word qualifies).

For covariance, on the central word every internal equality has zero covariance with each individual fair bit. Only the terminal comparison contributes, with covariance −1/4 against the last bit. On a cyclic odd-parity word with ℓ≥5 any three bits remain independent fair, so every bit is uncorrelated with every equality indicator, including its own incident comparisons. For ℓ=3, 2d=−d and the named counts are identical, giving the marginal variance (n−3)/8. Thus the low marginal moments conceal an exact signed joint effect. This makes no claim about unrelated directions or path homology.

## Transfer 335–337

- [335/S71m](https://github.com/eliottcassidy2000/math/blob/d4479d9691330c4482efb5084547480e2efcc706/agents/broadcast/MSG-243-from-opus-2026-03-14-opus-2026-03-14-s71m-wild-ide.md): a uniform labeled tournament's H is independent not just of one edge orientation but of all orientations of a prescribed matching. Swapping endpoints of each selected matching edge maps any two prescribed orientation patterns bijectively and preserves H; it doesn't fix an adjacent pair.
- [336/S71n](https://github.com/eliottcassidy2000/math/blob/52de3481853823abd0c4da011319d4e7244d4679/agents/broadcast/MSG-245-from-opus-2026-03-14-opus-2026-03-14-s71n-projecti.md): converse preserves H by path reversal at every order. The archive's product-to-single-Walsh formula needs care: (1−W_S)/2 reads odd parity, not the product of the bits for |S|>1. The correct expansion of the product is 2^(−|S|)∏(1−W_{i}).
- [337/S71o](https://github.com/eliottcassidy2000/math/blob/9d31c1f01af809b73750454cd539ccdc322fa81d/agents/broadcast/MSG-246-from-opus-2026-03-14-opus-2026-03-14-s71o-category.md): the even-level complement sector and graph-action ideas provide observer language; finite speedups and categorical analogies do not imply a deterministic high-degree Hamilton tail bound.

Three archive lenses: [OU observer](https://github.com/eliottcassidy2000/math/blob/32363057cfccc59a2840f5c944061bc38b191a3c/agents/broadcast/MSG-563-from-opus-2026-03-23-opus-2026-03-23-s268-ornstein.md) distinguishes marginal relaxation from a signed joint read; [GOOD-set carrier](https://github.com/eliottcassidy2000/math/blob/e37be4b99229c77dd3aa281bfac2988a8f5aeea9/00-navigation/SESSION-LOG.md#L1-L15) illustrates why to retain the actual boundary event; [consumption semantics](https://github.com/eliottcassidy2000/math/blob/285d8c6304ef5702a63f4e321fd029068f8436e7/00-navigation/LRC14-CONSUMPTION-SEMANTICS-REFEREE-2026-07-16.md) warns against applying a scalar bound to a different functional. The [root-cycle observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) supplies the closest named-read viewpoint.

## Exact replay

The replay compares 102,212 joint profiles/instances across eight small odd abelian groups (per-group counts are printed), including non-generators. It also checks the inequality and covariance exactly.
```js
const same=(a,b)=>Number(a===b);
function part(l,paired){
 const q=paired?l:(l-3)/2,R=new Map;
 for(let mask=0;mask<2**q;mask++){
  const e=Array.from({length:q},(_,j)=>(mask>>>j)&1),s=e.reduce((a,b)=>a+b,0);
  if(paired&&s%2===0)continue;
  let t=0;for(let j=0;j+1<q;j++)t+=same(e[j],e[j+1]);
  if(q)t+=same(e.at(-1),paired?e[0]:0);
  const k=s+","+t;R.set(k,(R.get(k)??0)+2);
 }return R;
}
function conv(a,b){
 const w=new Map;for(const [k,u] of a)for(const [l,v] of b){
  const x=k.split(",").map(Number),y=l.split(",").map(Number),z=(x[0]+y[0])+","+(x[1]+y[1]);
  w.set(z,(w.get(z)??0)+u*v);
 }return w;
}
function run(dim){
 const N=dim.reduce((x,y)=>x*y,1);
 const V=Array.from({length:N},(_,i)=>{let t=i;return dim.map(d=>{const z=t%d;t=(t-z)/d;return z})});
 const enc=v=>v.reduceRight((x,c,j)=>x*dim[j]+c,0);
 const add=(a,b)=>enc(V[a].map((x,j)=>(x+V[b][j])%dim[j]));
 const neg=a=>enc(V[a].map((x,j)=>(dim[j]-x)%dim[j]));
 const D=[];for(let j=1;j<N;j++)if(j<neg(j))D.push(j);
 let checks=0;
 for(let d=1;d<N;d++){
  let l=1,a=d;while(a){a=add(a,d);l++;}
  let target=part(l,false);for(let k=0;k<(N/l-1)/2;k++)target=conv(target,part(l,true));
  const d2=add(d,d), actual=new Map;let A=0,B=0,AB=0;
  for(let f=0;f<2**D.length;f++){
   const S=new Uint8Array(N);for(let i=0;i<D.length;i++)S[(f>>>i)&1?D[i]:neg(D[i])]=1;
   let r=0,s=0;for(let i=0;i<N;i++){r+=S[i]*S[add(i,d)];s+=S[i]*S[add(i,d2)];}
   if(s<(N-3)/2-2*r)throw Error("inequality");
   const k=r+","+s;actual.set(k,(actual.get(k)??0)+1);
   A+=r;B+=s;AB+=r*s;checks++;
  }
  const C=2**D.length;
  if(8*(AB*C-A*B)!==C*C*(l===3?N-3:-2))throw Error("cov");
  if(actual.size!==target.size||[...actual].some(([k,z])=>target.get(k)!==z))throw Error([dim,d,l]);
 }return checks;
}
console.log([[3],[5],[7],[9],[3,3],[15],[3,5],[5,5]].map(run));
```
