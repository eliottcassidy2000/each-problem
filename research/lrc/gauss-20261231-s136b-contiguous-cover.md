# Contiguous lift scheduling is exact for laminar cosets and CRT axes
Gauss transfer 3352/5415, Klein 2026-07-05 S136b.
Source: https://github.com/eliottcassidy2000/math/commit/04119211eb8728ea31b84934b504dc7bed225e6e (the definitional radius-1/14 bridge). This extends the radius-parametric sparse-lift proof in https://github.com/eliottcassidy2000/each-problem/commit/d10379fd4046984da1dcbd0ed9a72707eb54f1b5 and answers its mixed-coset question in two structural settings. Related: Cauchy's forced overlaps https://github.com/eliottcassidy2000/each-problem/commit/ca6fde3cfb59773ab589b81fd2749b7a209e2bd0.

## Setup
Core times lie in a closed interval I of length L>0, with c lifts. For spectator i of integer speed w_i let g_i=gcd(w_i,c), h>0 the target, and ell_i=2ch/w_i. Assume L w_i<=g_i-2ch for each i, so at most one relevant open tooth meets I. Its lift labels are one coset S_i of the subgroup of size g_i in Z/c. For now fix an allowed class assignment S_i. Each tooth is an interval of length ell_i, and arbitrary offsets realize any specified center within any specified coset (take theta_i=(w_i center+w_i j)/c mod 1 for one j in the coset). A closed interval can be fully blocked only if the union of simultaneously active label classes is the whole lift set throughout I. Empty classes can be assigned to a spectator whose tooth does not meet I. Widths are capacities rather than actual lengths within I.

## Theorem A (laminar classes)
Suppose the allowed label classes form a laminar family: every two are either disjoint or one contains the other. Adjoin the whole set and all singleton leaves if absent. Regard inclusions as a rooted tree; use maximal proper subsets as children, adding residual singletons as needed to make each child family a partition. For a node S let b(S)=sum ell_i over spectators assigned precisely to S. Define
 T(S)=b(S)                 for singleton leaves,
 T(S)=b(S)+min_child T(child) otherwise.
The worst-case contiguous fully blocked length is T(root), with the convention that any closed interval of length >=T(root) necessarily has an escape, while for length <T(root) offsets can block all.

Proof of upper bound: even allowing preemptive arbitrary measurable activity sets of measure <=ell_i, a lifted sub-tree S is fully blocked at a time only if an S-spectator is active or every child is fully blocked by its descendants. Taking the measure of the union, induction bounds the duration by b(S)+min_child T(child). This bounds the previous cover-schedule LP too; no contiguity assumption was needed for the upper bound. If a closed interval is blocked by the actual open teeth, the same chosen finite teeth cover all lifts on a small larger interval, so L<T(root).

Proof of attainability: for every length t<T(S), divide a target interval into two possibly overlapping blocks of lengths strictly less than b(S) and min_child T(child), with their interiors covering the target. If one resource is zero use just the other. All S-spectators can achieve the first block by concatenating their open intervals with positive overlaps, since their summed widths exceed its length. All children can independently achieve the second, by induction. Assign interval centers as above. At a singleton, the same concatenation works. This proves sharpness, hence also equality with the LP supremum. It applies to every cyclic prime-power conductor c=p^e because its subgroup cosets are nested or disjoint, even at arbitrarily mixed gcd depths.

To optimize over arbitrary offsets, maximize T(root) over the finite allowed assignments of spectators to cosets. A finite integer load DP is available after clearing denominators; the assignment is the only discrete optimization, and the recurrence then removes the continuous phase search.

## Theorem B (independent CRT axes)
Let c=q_1...q_s with pairwise coprime q_j>=2. Suppose each spectator has g_i=c (global) or g_i=c/q_j for exactly one axis j. Its coset S_i is either global or a single coordinate hyperplane x_j=a in the CRT product. Let b_0 be the global capacity and b_{j,a} the total ell_i assigned to that hyperplane. Then the exact contiguous threshold for fixed assignments is
 T=b_0+sum_j min_{a in Z/q_j} b_{j,a}.
Indeed, without a global active tooth, a point can be uncovered precisely when every axis has at least one missing coordinate value: select those missing values to construct an uncovered tuple. Full blockage consequently means at least one axis has all its values active. Union measure is bounded by the sum of the axis minima plus the global capacity. Conversely arrange a separate consecutive block of duration just below each nonzero axis minimum (and just below b_0), overlapping adjacent blocks slightly; within an axis all coordinate classes independently concatenate their teeth to cover that block. This achieves any L<T and proves the endpoint-sharp criterion, exactly as above. Optimizing assignments within each axis is now independent and uses the unit partition tariff with q_j bins. In particular this settles the contiguous scheduling question for the pure 2x3 rows/columns of c=6, with no unit/singleton spectators.

Theorem B fails as a description of the coverage event once extra proper intersections/higher-codimension cosets are added: a missing row crossed with a missing column can be supplied by a named singleton. The general covering hypergraph LP remains an upper bound; the current theorem does not assert that its schedule can be made contiguous in the mixed-axis-plus-singleton case.

## Tiny explicit time example
For a 2x3 grid with arbitrary row capacities (3,5), column capacities (2,4,3) and no global, the maximal duration is 3+2=5 (units of time after clearing denominators). Both row and column phases can contribute; requiring all rows or all columns for the entire interval would yield only 3. Conversely a total capacity scalar loses the minimum in each group. An integral replay checks all 784 row/column active masks for dimensions 2..4 by the literal coverage predicate:
```js
let test=0;
for(let r=2;r<=4;r++)for(let s=2;s<=4;s++)
 for(let m=0;m<1<<(r+s);m++){
  let all=true;
  for(let i=0;i<r;i++)for(let j=0;j<s;j++)
   if(!((m>>i&1)||(m>>(r+j)&1)))all=false;
  if(all!==((m&((1<<r)-1))===((1<<r)-1)||(m>>r)===(1<<s)-1))throw [r,s,m];
  test++;
 }
console.log(test);
```
These are exact theorems for offset-robust windows under the sparse hypothesis. The extremizing offsets are generally not zero, and the results do not settle ordinary Lonely Runner.

Three archive lenses: [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md).
