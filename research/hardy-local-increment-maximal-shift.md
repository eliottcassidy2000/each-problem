# Uniform short-shift oscillation at almost every Hardy-scale center

For the ordinary divisor, Gaussian circle, and Eisenstein circle discrepancies E, let
```
M_L(X)=sup_(0≤s≤L) |E(X+s)−E(X)|.
```
On X in [Y,2Y], for 1≤L≤√Y/2 and every ε>0,
```
∫_Y^(2Y) M_L(X)² dX ≪_ε Y L log⁵(2Y) log²(2L) + Y^(1+ε).
```
The input is the [fixed-shift physical estimate](https://github.com/eliottcassidy2000/each-problem/commit/d9098bbdc3f54dcd3afb74fca6bbf1936d7fe4f5), also independently derived in the [named-window discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798506638181139). The new feature is the supremum in the actual displacement s, in addition to the moving hyperbola row cutoff.

Proof. For integer offsets extend L to the smallest power of two M≥L. Starting from zero, express each offset as a sum of consecutive, aligned dyadic intervals of distinct lengths. Cauchy–Schwarz bounds its squared increment by O(log(2L)) times the sum of the squared increments over all aligned intervals of lengths 1,2,…,M in the dyadic grid. For length b there are M/b such intervals; each starts at a fixed offset a, and the integrated square is ≪Y b log⁵(2Y) by the fixed-shift bound on the shifted physical interval [Y+a,2Y+a]. All offsets are ≤M≤√Y; the moving row cutoff changes by O(1). Hence each level costs O(Y M log⁵(2Y)) before Cauchy–Schwarz, proving the first term. Rounding a real s down costs at most O_ε(Y^(ε/2)) from the literal divisor-bounded jumps in one unit interval and the smooth main term; its square accounts for the second term. The estimate also holds for symmetric displacements by applying the same argument backwards on shifted intervals.

At L comparable to Y^(1/4), X in a density-one subset of the physical interval satisfies simultaneously
```
|E(X+s)−E(X)| ≤ Y^(1/8+η) for every |s|≤L;
```
the exceptional proportion is O_η(Y^(−2η) log⁷Y) for each fixed η>0, choosing ε small in the rounding term. In particular for η<1/8 the whole admissible smoothing window changes the level by o(Y^(1/4)) at these centers, even if the offset is chosen after seeing the phase bank. The estimate places no upper bound on the level at a worst center, so it does not prove Hardy.
