# The seven-slot alias survives finite point tests, but one interval mass separates it

Use the [mixed-dilation family and exact slot certificate](https://github.com/eliottcassidy2000/each-problem/commit/3c78484f90391f18cef55a8cd21bb0f13001f8b0): P={2,3,4,5,7,8,9,10,11,12,13,182}, W_c={1}∪cP, and V_c(x)=min_{w∈W_c}||wx||. The original W_1 has no live point in slot J₂=[3/14,5/14] at threshold 1/14; sufficiently large c have positive mass there. Write μ=206/3003 for the unscaled core live mass.

## Finite phase alias

Take any finite bank of fixed real phases x_1,…,x_k, any prescribed positive modulus M, and any ε>0. There are arbitrarily large positive c≡1 mod M with
```
max_j |V_c(x_j)−V_1(x_j)|<ε.
```
In fact all named individual runner distances are simultaneously within ε of their original ones. Indeed, circle distance and the distance to the integers are Lipschitz, giving
```
| ||cp x_j||−||p x_j|| | ≤ p ||(c−1)x_j||,   for p in P.
```
Let c=1+qM. The simultaneous Dirichlet recurrence of q(Mx_1,…,Mx_k) on the torus makes all right sides arbitrarily small for unbounded q. For completeness, pigeonhole among Q^k+1 successive multiples in Q^k boxes of side 1/Q, obtaining 1≤q≤Q^k. If the chosen q stay bounded along arbitrarily large Q, a nonzero one recurs exactly, and its unbounded multiples do the job; otherwise use the unbounded subsequence. At rational x_j one can enforce literal equality, by first enlarging M to include their denominators; this still preserves the original congruence.

In particular a finite collection of rational-threshold binary predicates on those phase values cannot distinguish every alias. A rational phase is exact; for irrational phases all the distances, and their finite minimum, are irrational, so a rational threshold has strictly positive margin. This also defeats a finite-depth adaptive binary scheme: follow its finite query transcript on c=1, then choose a simultaneous return on those particular phases. An arbitrary fixed finite-precision scheme with real cutoffs is covered if all tested values at baseline have positive margin, but no claim is made about a cutoff exactly calibrated to an irrational baseline. This is not an obstruction to querying phases depending on the full numerical speeds.

## The model matters: a robust interval read and an exact point read

The named interval mass L₂(c) in J₂ is zero at c=1. For c≥7 the complete-period count in the same slot gives L₂(c)≥floor(c/7)μ/c≥μ/13. Thus the one bit “L₂(c)>μ/14” distinguishes the original from every c≥7, independently of residues. This is an integrated interval read, not a finite batch of point samples.

An exact real point read can also distinguish, but not robustly: fix any irrational x in the interior of J₂. The original minimum is <1/14 and strictly less than the unscaled distance ||x||, so it is realized by a fast speed p∈P. If V_c(x) equaled V_1(x), it would likewise be realized by pc for some p∈P (possibly a different p). Equality ||cp x||=||p' x|| implies (cp±p')x is integral. Irrationality forces cp=p', which is impossible for c>182/2=91. This exact distinction has no uniform separation margin in any finite collection of phases, by the first result.

## Historical connections

- [Zero-loss tournament flip](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): retaining one exact comparison does not freeze the underlying structure. Here even preserving all finite binary comparisons can hide a change in the live slot.
- [Polynomial degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): a lossy read can stabilize for a special reason; this phase alias is simultaneous recurrence, not a universal invariant of the family.
- [Corrected OCR second moment](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): changing from point tests to an integral changes which overlaps are kept. Here the advantage of the aggregate has an exact full-period witness.
- [Marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md): formulate the observer (threshold, exact real, or interval mass) before claiming an alias.

This refines the finite residue alias; it is not a proof about arbitrary covering bodies or Lonely Runner.
