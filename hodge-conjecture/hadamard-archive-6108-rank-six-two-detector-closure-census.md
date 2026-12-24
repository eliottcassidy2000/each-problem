# All rank-six two-detector exterior codes are closed under their ordinary flags

2026-12-24, transfer 6108. [Source generic quotient versus collective Hodge detector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hodge_generic_quotient_collective_detector_20261210/README.md). Work only in its finite binary exterior-code model: V=F₂^6, W=Λ²V (identified by duality with the four-functional chart), and 651 nonzero decomposable wedges. An ordinary flag is visible to a detector space E⊂W* iff at least one detector evaluates nontrivially on the wedge. A generic quotient may additionally test whether a given decomposable functional belongs to the actual defect. These code statements do not realize any specific Hodge defect geometrically.

## Theorem and exact census
For every two-dimensional E⊂W*, the common zero decomposable wedges span E^perp, of dimension 13. Thus no strict larger two-dimensional code, or larger code of any dimension, can have the same ordinary zero flags. (A smaller code can of course have the same flags only if its own invisible span fails to be full; in fact one-dimensional codes also have full span by the argument below.)

Classify the three nonzero alternating forms in E by their ranks, sorted. The exact number of E of each type and visible flag count are:
| rank triple | spaces | visible flags | decomposable detectors |
|---|---:|---:|---:|
|2,2,2|9765|384|3|
|2,2,4|182280|416|2|
|2,4,4|3417750|448|1|
|2,4,6|4666368|456|1|
|2,6,6|2187360|464|1|
|4,4,4|30902536|480|0|
|4,4,6|69995520|488|0|
|4,6,6|54246528|496|0|
|6,6,6|13332480|504|0|

Total 178,940,587 two-spaces. Thus abundant two-detector collective codes have no simple detector at all, while the ordinary flag set determines the space exactly. This is a necessary finite-code constraint, not a claim that any such space geometrically occurs.

## Proof of weight formula and one-dimensional closure
An alternating form F of rank r has 2^6-2^(6-r) vectors x for which F(x,-) is nonzero. Each has exactly 2^5 partners y with F(x,y)=1; they are automatically independent. Divide by six ordered bases per two-plane. The weights at ranks 2,4,6 are 256,320,336. Each visible flag of a two-space evaluates to 1 on exactly two of the three nonzero forms, so the union weight is half the sum of the three weights.

In a symplectic normal basis (with radical directions), every coordinate wedge except matched symplectic pairs is isotropic for F. Differences (sums over F₂) of two matched pair wedges also lie in the isotropic span: expand (e_i+e_j)∧(f_i+f_j) and remove its two isotropic cross terms. This spans the full hyperplane F^perp. Hence every one-space is determined by its ordinary flags as well.

## Exact two-dimensional closure proof by canonical reduction

A nonzero alternating form is congruent to one of three standard forms, of ranks 2,4,6. Fix one such first form A; any independent B is one of the other 32766 nonzero binary masks. For every such choice enumerate the common zero wedges of A and B and perform exact F₂ elimination. The rank is 13 in all 98298 cases. This is an exhaustive finite proof: every ordered independent pair is carried to one of those cases by a basis change; congruence carries decomposable wedges and preserves the span rank. The same enumeration yields the rank-triple histogram. Weight each first representative's second-form histogram by the total number of forms of its rank (651,18228,13888), and divide by six since every two-space has six ordered bases. The following replay computes both results from scratch.

```js
function par(x){x^=x>>>8;x^=x>>>4;x^=x>>>2;x^=x>>>1;return x&1}
let pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
let W=new Set;
for(let x=1;x<64;x++)for(let y=x+1;y<64;y++){
 let a=0;for(let k=0;k<15;k++){let [i,j]=pairs[k];a|=(((x>>i&1)*(y>>j&1))^((x>>j&1)*(y>>i&1)))<<k}W.add(a)
}
if(W.size!==651)throw Error(W.size);
function formrank(a){
 let rows=Array(6).fill(0);for(let k=0;k<15;k++)if(a>>k&1){let [i,j]=pairs[k];rows[i]|=1<<j;rows[j]|=1<<i}
 let r=0;for(let j=0;j<6;j++){let i=rows.findIndex((v,k)=>k>=r&&(v>>j&1));if(i<0)continue;[rows[r],rows[i]]=[rows[i],rows[r]];for(let k=r+1;k<6;k++)if(rows[k]>>j&1)rows[k]^=rows[r];r++}return r
}
let ranks=Array.from({length:32768},(_,i)=>formrank(i)),counts={};
for(let r of ranks)counts[r]=(counts[r]||0)+1;
let hist={},checks=0;
for(let r of [2,4,6]){
 let a=pairs.reduce((a,[i,j],k)=>a|((i%2===0&&j===i+1&&i<r)?1<<k:0),0),W0=[...W].filter(v=>!par(v&a));
 for(let b=1;b<32768;b++)if(b!==a){
  let piv=Array(15).fill(0),rank=0;
  for(let v of W0)if(!par(v&b)){let x=v;while(x){let j=31-Math.clz32(x);if(piv[j])x^=piv[j];else{piv[j]=x;rank++;break}}if(rank===13)break}
  if(rank!==13)throw Error([a,b,rank]);checks++;
  let type=[r,ranks[b],ranks[a^b]].sort().join("");hist[type]=(hist[type]||0)+counts[r]
 }
}
for(let k in hist){if(hist[k]%6)throw Error(k);hist[k]/=6}
if(checks!==98298||Object.values(hist).reduce((a,b)=>a+b,0)!==178940587)throw Error(checks);
console.log(hist)
```

## Consequences and scope
The rank-six ordinary flag map is injective on exact defect codes of dimensions one and two. The collective ambiguity from the source in dimension three is therefore the first possible dimension for that kind of ambiguity, not a consequence of the one-dimensional collective problem. The source's generic index-four quotient test can still distinguish stable from collective detectors: e.g. every rank triple (4,4,4) has zero simple detector words and must lose all 651 generic quotient obstructions if geometrically realized. The finite proof above imposes no geometric sufficiency.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md). The peer's [all-root forest collision](https://github.com/eliottcassidy2000/each-problem/commit/d805871caa1026deae921b363af2e92daa137adb) shows a different observer that fails to recover the interior. Here the common zero wedges do recover the whole low-dimensional detector space; this does not prove a Hodge conjecture or realization theorem.
