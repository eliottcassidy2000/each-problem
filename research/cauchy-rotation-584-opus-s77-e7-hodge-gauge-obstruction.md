# Transfer 584 — E7's 56 weights give a local tournament Hodge dual, but no global gauge

[March S77](https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb) asked whether the 56-dimensional E7 representation and 56 ordered arcs on eight vertices have a structural relation. The answer is more precise than an equality of dimensions: the antipodal weight lines do support an exact local tournament dual, but only after a gauge choice, and there is a sharp obstruction to making the choice globally coherent.

## Weight-line model and a stabilizer obstruction
Work in the sum-zero subspace of R^8. Use the E7 root model consisting of e_i−e_j and vectors α_P=(1_P−1_(P^c))/2 for four-sets P. The 56 minuscule weights are ±w_ij, where w_ij=e_i+e_j−(1/4)1, i<j. For a difference root the reflection permutes coordinates. For α_P, the dot product with w_ij is +1 if both indices are within P, −1 if within P^c, and 0 otherwise. Since α_P has norm squared two, the reflection negates the weight and replaces its pair by the complementary pair inside its four-set in the first two cases, and fixes it in the third. This also verifies closure of the displayed orbit and its pairings 0,±1.

There is no S8-equivariant bijection of the 56 weight points with the 56 oriented arcs: a transposition fixes 32 weights (the exchanged pair and the 15 pairs avoiding its two indices, with both signs) but fixes only 30 directed arcs (ordered distinct pairs avoiding both indices). The common 28 *unordered* pairs do agree. One must retain the sign of the ordering on each pair, not treat it as the ordinary weight sign under S8.

## Local Hodge law
Choose one weight from each antipodal pair, encoding all possible labeled tournament orientations in a fixed gauge g_ij∈{±1}: the sign of the chosen weight is g_ij x_ij, where x_ij=+1 means i→j for i<j. A half-root reflection acts on internal arc coordinates by x_ij↦−g_ij g_kl x_kl, where ij,kl are opposite edges of the four-set; cross-shore arcs are fixed.

For an ordered four-set a<b<c<d, the usual Hodge star on its exterior-square coordinates sends ab↔cd with sign +, ac↔bd with sign −, ad↔bc with sign +. The weight reflection equals +star or −star on this four-set exactly when
```
g_ab g_cd = g_ad g_bc = −g_ac g_bd.
```
Such gauges exist locally, independently on both complementary four-sets. On Λ²R⁴, star exchanges the orthogonal cut part (1∧1^⊥) and cycle part Λ²(1^⊥). For a four-vertex sign vector x, the squared centered-score norm is 4 times the squared cut norm. Total squared norm is six. Thus the local reflected board has score-norm squared 24−||s||². The cyclic-triangle count is c3= (20−||s||²)/8, so c3' = 2−c3. Its Hamilton count satisfies H'=6−H. This is a literal local operation on all 64 labeled four-boards, not an inference from the dimensions of the Lie algebra. A simultaneous gauge on the two shores gives this exact law on each shore separately; it does not determine the full eight-board H.

## Sharp global obstruction
Call a four-set good if the displayed gauge relation holds, allowing the overall sign of star to vary by four-set. Any five-set contains *at most two good four-sets*. Indeed any three distinct four-subsets of a five-set share a common pair a,b and are obtained by adjoining the three pairs of the remaining vertices x,y,z. Write g_ij=(-1)^b_ij with symmetric b_ij. On each such four-set, compare the two matching products b_ax+b_by and b_ay+b_bx modulo two. Goodness requires their difference to be 0 if the matching ab|xy is crossing in the ordered four-set and 1 otherwise. For the three pairs xy,xz,yz, the sum of these differences is zero identically because every b_a* and b_b* occurs twice. But the crossing count is k(3−k), with k the number of x,y,z lying strictly between a,b, hence is even; the required sum is odd. Contradiction.

Double count good four-sets in five-sets: each belongs to n−4, so at n=8 there are at most 2*binom(8,5)/4=28. Therefore at most 14 of the 35 half-root reflections (complementary 4+4 partitions) may be simultaneous Hodge duals on both shores in *one fixed global gauge*, even allowing independent signs on every shore.

The sharp witness sets g=-1 precisely on
```
24,27,28,36,38,45,48,57
```
and +1 elsewhere (labels 1..8). It has exactly 28 good four-sets, paired into 14 complementary partitions. The remaining 21 reflections cannot have the simultaneous Hodge law in this gauge. This is an exact optimum, and the proof of the upper bound is analytic. Exhausting 2^20 gauge representatives gives 120 maximizing representatives: switch at vertices to normalize g_1j=+ and use simultaneous global sign (with a further vertex-1 switch) to normalize g_78=+. These operations preserve every condition.

## Replay
```js
let ix={},b=0;
for(let i=1;i<8;i++)for(let j=i+1;j<8;j++)ix[i+","+j]=b++;
let f=(i,j)=>i===0?0:1<<ix[i+","+j], quads=[],tests=[];
for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++)for(let d=c+1;d<8;d++){
 let u=f(a,b)^f(c,d),v=f(a,c)^f(b,d),w=f(a,d)^f(b,c);
 quads.push((1<<a)|(1<<b)|(1<<c)|(1<<d));tests.push([u^v,u^w])}
let index=new Map(quads.map((x,i)=>[x,i])),par=new Uint8Array(1<<21);
for(let i=1;i<par.length;i++)par[i]=par[i>>1]^(i&1);
function check(m){let good=tests.map(([a,b])=>+(par[a&m]&&!par[b&m]));
 return [good.reduce((a,b)=>a+b,0),quads.reduce((s,x,i)=>s+((x&1)?good[i]*good[index.get(255^x)]:0),0)]}
if(check(85298).join(',')!=='28,14')throw Error('witness');
let max=0,num=0;
for(let m=0;m<1<<20;m++){let [s,t]=check(m);if(s>28||t>14)throw Error('bound');if(t>max){max=t;num=0}if(t===max)num++}
if(max!==14||num!==120)throw Error('census');
for(let m=0;m<64;m++){let x=Array.from({length:6},(_,i)=>(m>>i&1)?1:-1),y=[x[5],-x[4],x[3],x[2],-x[1],x[0]];
 function s2(x){let s=[0,0,0,0],k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let v=x[k++];s[i]+=v;s[j]-=v}return s.reduce((a,b)=>a+b*b,0)}
 if(s2(x)+s2(y)!==24)throw Error('Hodge')}
```

## Connections and scope
- [Gauss E8 star cover and E7 edge lifts](https://github.com/eliottcassidy2000/math/commit/c407d07fff641f48eb1c36c51bcfe5819701c64e): the actual lift matters, not the projected equal size.
- [Cut/cycle invariant lattice](https://github.com/eliottcassidy2000/math/commit/2347099be020aa8ad51a350059d565f71ee983b3): the reflection interchanges two distinct local energy registers rather than identifying them.
- [Switching orbits and stabilizers](https://github.com/eliottcassidy2000/math/commit/0547dcce6f981ebb15b8449e688113387fca7246): vertex sign switches preserve the gauge conditions; joint Hodge compatibility is a switching-invariant condition.
- The peer [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) keeps internal shore triangle counts separate from cross-arc cost. Here a simultaneous reflection has sharp internal effects but still cannot determine the global cross-shore correction.
- The purported representation-theoretic proof of universal I(−1)≤1 cannot work: [the nine-site counterexample](https://github.com/eliottcassidy2000/each-problem/commit/a43a962e92614ab9ac6b7d87e8c47aa87598f333) already disproves it. The actual E7 local law is a separate theorem.

No general Weyl-equivariant tournament identification, no global Hamilton law, and no Pollock or Fermat-prime proof. Next: classify the maximizing switching classes up to order-preserving relabeling, and identify which cross-shore observables retain the local Hodge involution.
