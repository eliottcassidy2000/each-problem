# SU(3) invariant triangle types: first area accumulation and seven exceptions

Extends the [SU(2) invariant-tensor area cutoff](https://github.com/eliottcassidy2000/each-problem/commit/be8ba5cdebe5e4e02d4a2732f288fca3fa286550) to rank two. Use ordered dimensions 3≤a≤b≤c of nontrivial irreducible complex representations with a nonzero invariant in the triple tensor product. The dimension triple is counted once if some choices of irreducibles work. Write D=1−1/a−1/b−1/c, the reciprocal-angle deficit. This is a representation-theory filter on a toy triangle model, not a statement identifying the group with a geometry.

**Results.** No spherical type. Flat only (3,3,3); least positive deficit 1/6, at (3,3,6). The first positive area accumulation is 2π/3. Below that accumulation, apart from the full smallest-dimension strip a=3, there are exactly seven types:
```
(6,6,6), (6,6,8), (6,6,15), (6,6,27), (6,8,15), (8,8,8), (8,8,10).
```
The largest deficit of these is 13/20 at (8,8,10).

## Rank-two invariant filter

Write V_(j,k) for Dynkin labels j,k≥0, with dimension (j+1)(k+1)(j+k+2)/2. A sorted triple occurs precisely when a pair product contains the dual of an irrep of the third dimension. Minimal dimension is 3 and next is 6. The elementary product 3⊗3=6⊕3* verifies both flat and least hyperbolic cases. The a=3 strip is exactly obtained by taking V_(j,k) of dimension b and applying the fundamental Pieri rule
```
V_(1,0) ⊗ V_(j,k)
 = V_(j+1,k) ⊕ [j>0]V_(j−1,k+1) ⊕ [k>0]V_(j,k−1).
```
Keep constituents of dimension c≥b, excluding trivial. Both chiralities are covered because one can dualize all three representations at once. This is the ordinary tensor product, not a finite-level fusion rule.

Any infinite sequence of distinct dimension triples with converging deficits has b→∞ on a subsequence: if b is bounded, c≤ab is bounded. The subsequential limit is then 1−1/a for one fixed irrep dimension a, or 1 if a tends to infinity. Conversely for every fixed irrep V_(j,k), the Cartan component V_(l+j,k) of V_(j,k)⊗V_(l,0) gives that accumulation. Taking j=l→∞ gives 1. Thus the full derived set is {1−1/a for permitted nontrivial dimensions a}∪{1}; the next is {1} and the third is empty.

For an exceptional type below D=2/3 we have a<9 and b<2/(1/3−1/a). Beyond a=3 the dimension formula forces a,b among the four pairs (6,6),(6,8),(6,10),(8,8). For these the Weyl character products give dimensions, over both chiralities:
```
6⊗6:   1,6,8,15,27 (union of same and opposite chirality)
6⊗8:   3,6,15,24
6⊗10:  3,15,21,24,42
8⊗8:   1,8,10,27
```
The inequalities c≥b and D<2/3 give the exact seven types above. Multiplicities do not enter this sorted-type count.

## Exact character replay

For top row λ=(a+b,b,0), enumerate the Gelfand–Tsetlin interlacing pair (i,j) and bottom t; its torus monomial has exponents (t,i+j−t,|λ|−i−j). Multiplying a tensor product character by the Weyl alternant with exponent (2,1,0), the strictly descending monomials identify constituent highest weights shifted by (2,1,0). Consecutive differences minus one give the two Dynkin labels. This provides an exact replay with no numerical decomposition.

```js
const dim=([a,b])=>(a+1)*(b+1)*(a+b+2)/2;
function char([a,b]){let C=new Map(), d=a+2*b;for(let i=b;i<=a+b;i++)for(let j=0;j<=b;j++)for(let t=j;t<=i;t++){let k=[t,i+j-t,d-i-j].join();C.set(k,(C.get(k)||0)+1)}return C}
function mul(A,B){let C=new Map();for(let [k,x] of A)for(let [l,y] of B){let u=k.split(',').map(Number),v=l.split(',').map(Number),j=u.map((a,i)=>a+v[i]).join();C.set(j,(C.get(j)||0)+x*y)}return C;}
const W=new Map([["2,1,0",1],["2,0,1",-1],["1,2,0",-1],["1,0,2",1],["0,2,1",1],["0,1,2",-1]]);
function decomp(a,b){let C=mul(mul(char(a),char(b)),W), res=[];for(let [k,x] of C){let[l,m,n]=k.split(',').map(Number);if(l>m&&m>n&&x){if(x<0)throw Error();res.push([l-m-1,m-n-1,x]);}}return res.sort((x,y)=>dim(x)-dim(y));}
const types={6:[[2,0],[0,2]],8:[[1,1]],10:[[3,0],[0,3]]};
let out=[];
for(const [a,b] of [[6,6],[6,8],[6,10],[8,8]]){let cset=new Set();for(const x of types[a])for(const y of types[b]){for(const z of decomp(x,y)){let c=dim(z);if(c>=b&&3*(a*b + a*c + b*c)>a*b*c)cset.add(c)}}out.push([a,b,[...cset].sort((x,y)=>x-y)]);}
text(out);
for(const [a,b] of [[[2,0],[2,0]],[[2,0],[0,2]],[[2,0],[1,1]],[[2,0],[3,0]],[[2,0],[0,3]],[[1,1],[1,1]]])text([a,b,decomp(a,b)]);
```

Three fresh archive lenses: [canonical finite dispatcher](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17548-L17559) separates proving finiteness from checking the remaining leaves; [additive basis and path-rank bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46961-L46974) motivates keeping Dynkin labels rather than using dimensions as a proxy; [tie-graded spectrum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69043-L69053) distinguishes an obstruction created by the carrier's admissibility from an unrestricted integer-angle condition.
