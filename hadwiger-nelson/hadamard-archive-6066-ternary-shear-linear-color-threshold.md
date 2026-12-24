# Ternary affine direction closure: a planar rigidity extension and the exact linear-color threshold

Source [27-site metric and Frobenius parallel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_27_metric_frobenius_parallel_20261209/README.md). Related archive roots [cubic Pythagorean projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pythagorean_27_recurrence_crossover_brouwer_moore_transport_20261209.md), [Paley27 Hoffman–Singleton hexagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley27_moore_pollock_transport_20261209/README.md), and [fourth-column auxiliary gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_fourth_column_three_vertex_gadget_20261209/README.md). No general planar chromatic-number, Collatz or Moore claim.

## Complete affine directions remain independent in every dimension

Let V=F3^d, with a complete direction meaning all translates of its affine lines are unit equilateral triangles in an injective planar realization. The source's Cartesian rhombus proof works in every dimension: after selecting independent complete directions, restriction to their span is a Cartesian product of triangles, all four-cycle opposite increments agree, and the map is a sum of separate coordinate triangle maps. Let v be a direction with h nonzero coordinates in that basis. For uniform x in the span, the h complex coordinate increments in P(x+v)-P(x) are independent, each uniform over three unit vectors 120° apart, mean zero and isotropic. Hence
```
E |P(x+v)-P(x)|² = h.
Var(|P(x+v)-P(x)|²) = h(h-1).
```
For the variance, expand h+2Σ_(i<j) Re(u_i conjugate(u_j)); cross-pair covariances vanish by conditioning on an unshared increment, and the real part of a uniformly rotated unit vector has second moment 1/2. Thus a dependent extra full direction would have h>=2 but all its squared lengths would equal one, a contradiction already at the mean. Indeed the one-sided Chebyshev bound gives fraction of edges of length at most one <=h/(2h-1) for h>=2 (at h=2,3 the stronger zero-unit-distance result from the source still holds for injective maps). At most d complete affine directions can occur, in *any* dimension. Select a maximal independent subset and apply the preceding argument inside its span to any additional candidate.

This upper bound is attainable for finite d: choose d generic independent triangle rotations and take their additive sum. A forbidden point collision or additional nonaxis unit distance is a nontrivial finite trigonometric polynomial condition on the rotation angles. Nontriviality for collisions follows by varying one nonzero contribution; for unit distances with h>=2 it follows also from the angular mean h>1. Each zero set has measure zero, so generic choices avoid all finitely many forbidden conditions. This is a statement about full directions, not arbitrary partial line systems.

## Unipotent closure: nine linear colors fail first in dimension 14

Let L(e_i)=e_(i+1) (last maps to zero), S=I+L, and make the Cayley graph whose directions are ±S^t e_i for all i and t. This is the archived 27-site three-view closure at d=3; in larger d we take the entire orbit, of period dividing 3^ceil(log_3 d). It is a formal unipotent model; it is actual field Frobenius in suitable normal/Jordan coordinates when d is a power of three, not asserted for arbitrary d.

A linear color read H: F3^d→F3^r is proper iff H(S^t e_i)≠0 for every named direction. The last two-coordinate plane contains all four projective directions: e_(d-1)+j e_d, j∈F3, and e_d, hence a K9 at d>=2. For d=2,...,13 exactly nine colors suffice, realized by one linear F3² chart restricted to the final d columns. **At d=14 there is no linear map to F3²**, and the same obstruction holds on the final 14 columns of every larger chart. At d=14,...,27 exactly 27 colors are necessary and sufficient *among linear color reads*. A displayed rank-three chart at dimension 27 gives all the upper bounds by suffix restriction. This establishes actual chromatic number 9 through d13, but does not exclude nonlinear 9-coloring at d14 or prove that ordinary chromatic number is 27 there.

The dimension-13 columns (encoded as a+3b for (a,b)) are 5, 6, 1, 6, 7, 6, 7, 3, 4, 3, 1, 3, 1.
The dimension-27 columns (a+3b+9c) are 6, 13, 7, 6, 13, 12, 9, 15, 7, 16, 22, 2, 22, 6, 11, 25, 13, 16, 11, 10, 17, 14, 24, 9, 26, 10, 1.
These witnesses were independently verified by iterating the literal S matrix (169 and 547 distinct named orbit vectors, respectively).

### Complete exhaustive proof of first linear failure

Normalize the last column to (1,0) by GL2(F3), permissible since it is nonzero. Append columns from right to left. A proposed leading x is valid iff it avoids the finite forbidden set -Σ_(j>=1) binom(t,j) h_j for every t=0..26, with lower columns already valid. Lucas coefficients are explicit; for every suffix length<=14 all periods divide 27, so this is exact. The numbers of normalized valid suffixes at lengths 1..14 are
```
1, 6, 36, 108, 270, 594, 1458, 3780, 10206, 7128, 3078, 1134, 324, 0
```
At length 14 the bank is empty; no symmetry assumption beyond the justified last-column normalization was used. At length 13 it has 324. The pruning is necessary and sufficient, because adding a leading column never affects any direction supported in the existing suffix.

Replay:
```js
function lucas(t,j){let v=1;while(t||j){let a=t%3,b=j%3;if(b>a)return 0;if(a===2&&b===1)v=2*v%3;t=Math.floor(t/3);j=Math.floor(j/3)}return v}
function add(a,b,c){return ((a%3+c*(b%3))%3)+3*((Math.floor(a/3)+c*Math.floor(b/3))%3)}
let R=Array.from({length:27},(_,t)=>Array.from({length:14},(_,j)=>lucas(t,j)));
let bank=[[1]],counts=[1];
for(let l=2;l<=14;l++){let nb=[];
 for(let h of bank){let bad=new Set;
  for(let row of R){let s=0;for(let j=1;j<l;j++)s=add(s,h[j-1],row[j]);bad.add(add(0,s,2));}
  for(let x=1;x<9;x++)if(!bad.has(x))nb.push([x,...h]);}
 bank=nb;counts.push(bank.length);
}console.log(counts);
```

The source's 27-point Moore/Pollock bridge therefore has two separate thresholds: full metric directions are confined to an independent basis at every dimension, while the two-coordinate linear Frobenius observer has a finite exact capacity of 13 dimensions. This is another sharp distinction between a physical carrier and its arithmetic color register, akin to [the preceding tame-minor obstruction](https://github.com/eliottcassidy2000/each-problem/commit/be60f8a2eaf2c35f8fa9782cd4ccb596c6b03be2). A nonlinear or auxiliary-vertex construction remains genuinely new work.
