# Scalar sum registers: exact majorization by product-of-chain rank levels

25 Dec 2026. Pure finite additive-combinatorics abstraction inspired by actual reading of the [classification map L261–340](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L261-L340), where separate coordinates and an aggregate scalar are kept conceptually distinct. No security, system design or implementation advice is inferred or given. We derive the classical chain majorization mechanism independently, including equality and all finite list sizes.

Let A_i be finite nonempty subsets of R (or Z) of sizes a_i, and choose one element independently uniformly from each. For S=Σ X_i, sort its atom masses in descending order. Then for every integer k≥1, the sum of the k largest masses is at most that for a sum of independent uniform variables on intervals {0,…,a_i−1}. Equivalently the contiguous-interval convolution majorizes the mass vector of every such real sum. One may include arbitrary nonzero real weights on the summands by absorbing each weight into its finite set. Equality in the entire majorization vector, if at least two sets have size≥2, holds exactly when all nonsingleton sets are arithmetic progressions with a common positive difference.

## 1. Exact chain certificate for all list sizes

Write each A_i in strictly increasing order; identify one sample with a point of the product of integer chains P=∏[0,a_i−1], ranked by coordinate sum. Along a strict poset chain the actual real sum is strictly increasing, so any k scalar values receive at most k representatives from each chain.

This product has a symmetric chain decomposition about half its total rank R=Σ(a_i−1). Here is a constructive induction. A single chain is symmetric. If a ranked poset is decomposed into symmetric chains, take its product with the next chain and consider each chain rectangle separately. For [0,a]×[0,b] with a≤b, choose the chain (0,0),(0,1),…,(0,b),(1,b),…,(a,b). The leftover rectangle [1,a]×[0,b−1] has shifted rank interval, symmetric about the same midpoint; repeat until exhausted. Every resulting chain advances one rank at a time, and its two endpoint ranks add to the ambient maximum rank. The base chain's rank offset adds equally to the endpoint calculation, proving the induction in the full product.

If chain C has length |C|, the number of points carrying any k scalar values is at most Σ_C min(k,|C|). This bound is achieved by retaining the k central consecutive rank levels of P: every symmetric rank interval intersects that centered bank in exactly min(k,|C|) sites (cap k at the number of ranks). Their counts are the k largest coefficients of ∏(1+z+…+z^(a_i−1)); symmetric chain decomposition makes that coefficient sequence unimodal and symmetric. Dividing by ∏ a_i proves majorization. The exact maximum single-atom count is therefore the central coefficient, and the sharp probability of belonging to any k specified values is the sum of k central coefficients divided by ∏ a_i. No independence among arbitrary event indicators is asserted; only the uniform product law is used.

## 2. Equality of the entire atom profile

If the sorted mass vectors agree, the number of distinct actual sums is R+1, the size of the support for the interval sum. For two ordered nonsingleton sets A,B, every monotone unit path in their index rectangle has |A|+|B|−1 strictly increasing distinct sums. This gives the elementary lower bound. At equality every such path must enumerate the entire sumset in order. Choose two paths differing only in the order of the two middle steps around any unit square. Their intermediate values must coincide, yielding
    A_(i+1)−A_i = B_(j+1)−B_j
for all adjacent indices. Thus both are arithmetic progressions with the same positive step. For more than two sets, iterate the same lower bound on partial sumsets; final equality implies equality at every intermediate step. Starting with two nonsingleton sets yields a progression, and each new nonsingleton must have that same step. Singleton offsets have no effect. The converse is immediate by rescaling and translation: the scalar sum then is exactly the rank function. This gives a structural equality test for the entire profile, not uniqueness of the optimizer for just one k.

Consequently every strictly Schur-concave entropy (for example Shannon or a fixed positive Rényi order) is minimized by equal-step arithmetic progressions, with full-profile equality exactly as above. The conclusion describes a pure mathematical scalar register and does not identify the underlying joint tuple from its sum.

## Exact finite controls

All three-set combinations from the 41 nonempty subsets of {0,…,5} of size≤3 were tested: 68,921 cases, 7,335 with identical full sorted profiles. No violation at any k.

```js
let sets=[];for(let m=1;m<64;m++){let a=[];for(let i=0;i<6;i++)if(m>>i&1)a.push(i);if(a.length<=3)sets.push(a)}
function dist(arr){let m=new Map([[0,1]]);for(let a of arr){let z=new Map;for(let [x,c] of m)for(let v of a)z.set(x+v,(z.get(x+v)??0)+c);m=z}return [...m.values()].sort((a,b)=>b-a)}
let count=0,eq=0;for(let A of sets)for(let B of sets)for(let C of sets){let s=dist([A,B,C]),t=dist([A,B,C].map(x=>x.map((_,i)=>i)));let u=0,v=0;
 for(let i=0;i<Math.max(s.length,t.length);i++){u+=s[i]??0;v+=t[i]??0;if(u>v)throw Error("majorization")}
 if(s.join()===t.join())eq++;count++;
}
if(count!==68921||eq!==7335)throw Error("census");
```

Three fresh archive lenses: [subset convolution via the Hopf coalgebra](https://github.com/eliottcassidy2000/math/commit/a10c38083fa0c72d56165cf1a7b9abb613807058), [actual coimage carrier](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/00-navigation/LRC-CARRIER-PULLBACK-INDEX.md), and [cellwise recombination in Farey moments](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The just-published [support-only cycle count asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/6bf3a7ecd7826e58aa42e3a19c12ee7554fb826e) likewise distinguishes a large fiber from the underlying named paths. Here rank layers give an exact upper bound on scalar fiber mass in the product of chains; no claim is made about general correlated inputs.
