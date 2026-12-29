# Erdős #142: affine apertures force an absolute cyclic deficit on prime plateaus

Let p be an odd prime, r=r₃ be the interval maximum, and c=c(p) the maximum for nonconstant modular 3-APs. For 1≤h≤p define
```
B_p(h,c) = ceil(1 + (h−1)(c−1)/(p−1)).
```
For every integer q≥1,
```
r(qp+h) ≥ c r(q) + (r(q+1)−r(q)) B_p(h,c).
```
This strengthens the uniform translate lower bound at a partial layer, and uses the *actual cyclic maximum*, with no assumed regularity. It is separate from the signed power-defect means.

**Exact fixed-carrier lift.** For a fixed cyclic AP-free C⊂Z/p, an interval progression in a set supported on its residue fibers must lie within a single fiber. A partial layer in [0,qp+h) gives q+1 positions to each residue x<h and q positions to each other residue. Therefore the maximum AP-free subset supported on C is exactly |C|r(q)+(r(q+1)−r(q))|C∩[0,h)|: choose each quotient fiber extremal independently. This is the partial-layer and arbitrary-q counterpart of the [odd-half doubled carrier](https://github.com/eliottcassidy2000/each-problem/commit/f7988d60ac38a5657bff4287a49d60dc92009dab).

**Size-biased aperture.** Take a cyclic maximum C and apply a uniform invertible affine map. For X=|aff(C)∩[0,h)|, the affine group is sharply two-transitive, giving E X=ch/p and E X(X−1)=c(c−1)h(h−1)/(p(p−1)). Thus max X≥ceil(E X²/E X)=B_p(h,c), since X²≤(max X)X. This counts a second actual point, not independent copies of the one-point average.

In particular write R=r(p) and f=r(p+h)−R. At q=1, R+f≥c+B_p(h,c), so
```
R−c ≥ ceil( ((p−1)(1−f)+(h−1)(R−1))/(p+h−2) ).
```
At a forward h-plateau this is ≥2 as soon as h≥2 and R≥3. More generally, the lower bound is of order 1+(h−1)R/p on such a plateau when h=o(p). The h=2 witness can be seen directly: an affine map puts any two named residues of a cyclic maximum at 0 and 1, and both can be duplicated. Hence at r(p+2)=r(p), no maximum interval set can be made cyclic by just one deletion. Prime p is essential to the two-point averaging argument as written. The q-lift identity itself applies for any odd modulus.

For example p=5 has r(5)=r(7)=4 and c(5)=2, so the two-deletion lower bound is sharp. An independent small exhaustive check used incremental 3-AP-free subset generation for odd primes through 23. No lower bound on relative cyclic deficit at a typical growing prime follows from the additive two-point gain. In particular this does not say how the true maxima compare across power scales.

Archive lenses: [named minor witnesses rather than coloring bounds](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21813-L21822) suggests forcing actual occupants; [gap-gas and consecutive Farey payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46856-L46864) suggests retaining the partial layer; [cycle matching versus true Hamilton height](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68232-L68240) cautions against reading a global optimum from a named packing.
