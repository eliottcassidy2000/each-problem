# The full mod-42 cycle register persists at every strong order 8 modulo 6

The [eight-site positive control](https://github.com/eliottcassidy2000/each-problem/commit/e5d5f91b96ac8b53a0f63e4c2f78e067afd22f7c) realizes all 189 values of (H mod 42, c₃ mod 3, α₁ mod 3), where α₁ counts all directed odd simple cycles. All those cells occur in strong tournaments at **every** order n≥8 with n≡8 mod6. This amplifies modular coverage, not exact Hamilton-value coverage or attainment of 7 and 21.

Take any strong founder T and replace one named vertex by an ascending transitive t-fiber with t≡1 mod6. The result stays strong: all directed paths between distinct fibers can be followed through arbitrary internal representatives, and a directed cycle through the inflated label connects any two of its representatives. The joint triple of residues does not change.

## Hamilton paths

For a fixed outer run skeleton using j visits to the marked fiber, cover all t named sites by j ordered nonempty paths there. In a transitive tournament this stock is the number of onto maps S_j(t)=Σ_(i=0)^j (−1)^(j−i) binom(j,i)i^t. Ordering within a run is forced ascending. By CRT, for every integer i, i^t≡i mod42 when t≡1 mod6, including nonunits (42 is squarefree, with unit exponents dividing six). Thus S_j(t)≡S_j(1)=1[j=1] mod42. Summing over outer skeletons, which are fixed before any run lengths are chosen, gives the required Hamilton congruence. This is the finite arithmetic version of the [marked-gap run formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798198050170069).

## Odd cycles and triangles

All inner cycles are absent. For each cycle using both outside vertices and the fiber, root at its least outside vertex and retain the names and order of outside vertices plus the j separated fiber-run slots. If k fiber vertices are used, the number of fillings is binom(t,k)S_j(k). The necessary parity ε of k is fixed by the number of outside vertices. Sum over that parity, then expand the surjection by inclusion–exclusion. The basic parity-filtered inner polynomial is
```
Σ_(k≡ε mod2) binom(t,k)i^k = ((1+i)^t+(-1)^ε(1−i)^t)/2.
```
For t odd, modulo three this is the very same expression at t=1; exponentiation preserves every class in F₃ and 2 is a unit. Therefore the aggregate filling count per skeleton equals its t=1 count modulo three. Cycles wholly outside stay identical. This proves the α₁ congruence without dividing any cycle count by a possibly noninvertible number of runs.

For c₃, any directed triangle meeting the transitive fiber uses exactly one of its vertices: a triple with two representatives and one outside vertex is transitive. Hence c₃ increases by (t−1) times the number of triangles through the founder vertex, a multiple of three. These three arguments apply to every founder, so taking t=1+(n−8) gives the asserted full modular bank for the whole progression.

## Fixed-support registers can be preserved along a thinner progression

More generally, fix K and any positive modulus m, and require t≡1 mod m·K!. Then every typed mixed purely directed path/cycle configuration count of total support ≤K is congruent to its founder count mod m. One fixes the parts and the outer runs, including components lying entirely in the fiber. For exactly k marked-fiber sites in prescribed ordered run lengths (l_i), the stock is (t)_k/∏ l_i!, with each run internally ascending. The denominator divides k!, hence the values at t and 1 agree mod m by the stated integer polynomial congruence. For unlabeled cycles of repeated lengths, avoid division by labeling those cycles temporarily: unique outside roots work as above and the factorial divisor is at most K! in total together with the occupied-run factorials (the cycle-orbit factorials use at most one outside vertex each, disjoint from all fiber positions). Alternatively the stronger period m·(K!)² removes any concern about the two separate denominators. Strongness is preserved throughout. This fixed-support statement is separate from the Hamilton congruence, which counts an increasing number of sites.

Three archive comparisons: [spectral sampling identity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19457-L19465) motivates an exact per-mode arithmetic equality; [quotient-release guardrail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37285-L37293) keeps the conditions for releasing the observer; [exact triple-relation residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53511-L53518) distinguishes preservation of a residue from preservation of a full coincidence profile. This complements, rather than bypasses, the [arbitrary-fiber run law](https://github.com/eliottcassidy2000/each-problem/commit/e9df30282a00871d4df06baaf4706b3ae50e3fae).
