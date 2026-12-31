# Alternating zero-mask: correlated-lift uniform lower pressure

Source: [actual Grundy section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492). Related [upper certificate](https://github.com/eliottcassidy2000/each-problem/blob/main/research/collatz/shannon-alternating-zero-mask-mod59049-pressure.md) and [Lagrange's ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd). This concerns only the alternating zero/nonzero mask, not full Grundy words.

## Theorem
From every positive even active zero-labelled root y≡1 mod3 (including y=4 reached from 1), the active two-step descendant count after n blocks is Ω((3143/1000)^(n/4)), with an absolute uniform constant. In ordinary steps this is base 1.1538996659, improving the fixed-root lower bound 2^(1/6). Together with the earlier upper certificate this confines the alternating-mask exponential bases to [1.1538996659,1.155854663]. There is no claim of exact asymptotic growth or general Collatz convergence.

A block EE is y→4y, and the only activity-preserving OE is y→2(y−1)/3 for y≡7 mod9. Both produce a zero-labelled even vertex: the intermediate even or odd inverse has nonzero Grundy label, then its even predecessor has zero. All paths from 4 avoid 1. At a common depth distinct words have distinct endpoints by deterministic forward iteration. The same valid active transitions exist from all positive even roots y≡1 mod3: OE eligibility requires y≥16.

Set M=3^9, N=M/3. For each source residue y=1+3i, all four-block descendant residues are determined by the single shared lift y+Mj, j=0,...,80. This is because EE loses no ternary precision and each OE loses only one, at most four. Unlike replacing each private child lift independently, this includes the joint dependence. Let F(v)_i be the MINIMUM over these 81 joint lifts of the sum of active descendant weights, counted with multiplicity. If F(v)≥(3143/1000)v, positive v, induction over batches of four blocks yields the stated lower bound. Remaining blocks retain every active branch by EE. The exact certificate below gives min v=313789, max v=1000000 and minimum integer slack 78884 across all 531441 physical lifts.

```js
const k=9,M=3**k,N=M/3,h=4,L=3**h,Q=1000000;
const sets=Array.from({length:N},()=>[]);
for(let i=0;i<N;i++){
 const seen=new Set();
 for(let j=0;j<L;j++){
  let a=[1+3*i+M*j];
  for(let t=0;t<h;t++){
   const b=[];
   for(const x of a){b.push(4*x);if(x%9===7)b.push(2*(x-1)/3)}
   a=b;
  }
  const ix=a.map(x=>((x%M)-1)/3).sort((a,b)=>a-b), key=ix.join(",");
  if(!seen.has(key)){seen.add(key);sets[i].push(ix)}
 }
}
let v=Array(N).fill(Q);
function F(v){return sets.map(s=>Math.min(...s.map(a=>a.reduce((x,i)=>x+v[i],0))))}
for(let it=0;it<200;it++){
 const w=F(v), mx=Math.max(...w);
 v=w.map(x=>Math.max(1,Math.floor((2*Q*x+mx)/(2*mx))));
}
let gap=Infinity;
for(let i=0;i<N;i++){
 for(const a of sets[i]){
  const z=a.reduce((s,j)=>s+v[j],0);
  gap=Math.min(gap,1000*z-3143*v[i]);
 }
}
if(Math.min(...v)<=0||gap<0)throw Error("invalid certificate");
console.log({N,gap,min:Math.min(...v),max:Math.max(...v)});
```

The arithmetic is exact integer arithmetic within JS's safe range; the division rounding can equivalently use BigInt. The inequality check, not convergence of iteration, is the proof. For independent inspection the 531441 original lifts reduce to 67797 distinct lists. 

## Exact Haar mean, no independence assumption
Let y be Haar-uniform on 1+3Z_3. EE is a measure-preserving bijection of this ball. OE is a bijection from 7+9Z_3 onto 1+3Z_3 and that subball has relative measure 1/3. Therefore the expected active count at depth n is exactly (4/3)^n, by linearity and induction; it is not a pointwise bound. Equivalently every fixed block word containing q OE letters is legal on one cylinder modulo 3^(q+1), of conditional mass 3^(-q). This anchors the uniform pressure interval near sqrt(4/3)=1.154700538. In particular no uniform upper exponent below that mean is possible. It does not establish the fixed-root limiting rate.

Exact finite second moments over y=1+3i mod 3^(n+1): the sums of squared active counts for n=1,...,13 are 6,32,160,896,4734,24480,133316,709002,3724358,20038400,106835276,566920798,3034834926. The mean sums are 4^n. These moments can be obtained by the direct recurrence on the full cylinder bank, but apparent bounded normalized variance is not an all-depth theorem. A useful next step is a joint residue-pair operator that controls that variance without treating branches as independent.
