# Erdős #142: Hall certificate for gap compression of actual AP-free sets

Let ℓ(k) be the least interval length supporting k distinct integers with no nonconstant 3-AP. For an AP-free set a₁<⋯<a_k, let L=a_k−a₁+1, s=L−ℓ(k), and let g_i=a_(i+1)−a_i−1 be the number of physical holes in gap i. The following is a necessary certificate even if the set is not span-minimal.

Compress gap i by an integer δ_i∈[0,g_i], shifting each later point left by δ_i. This preserves strict order and reduces the span by Σδ_i. Each original triple i<j<k' gives one affine hazard, where d=a_i+a_k'−2a_j≠0:
```
Σ_{t=j}^{k'−1} δ_t − Σ_{t=i}^{j−1} δ_t = d.
```
Discard hazards that miss the full box. Identify proportional affine equations (including opposite signs) after removing all coordinates with g_t=0. Keep one original triple for each remaining distinct equation.

**Matching statement.** At least L−k−s=ℓ(k)−k physical holes can be matched to distinct hazards, each touching the gap of its hole. In particular every hole of every actual minimum-span extremizer can be assigned its own distinct near-AP equation. An equation may touch a whole interval of positive gaps; the certificate cannot reuse it on two holes. For any selected gap bank I, at least (Σ_{i∈I}g_i−s)_+ distinct hazards meet its restricted box and touch the bank. Every such witness has 0<|d|≤Σ_{i∈I} g_i.

## Proof

In the box restricted to I, choose an AP-free compression δ* maximizing Σδ_i. The origin is feasible, and Σδ*_i≤s by definition of ℓ(k). In the upper subbox δ*_i≤δ_i≤g_i, every point other than δ* has strictly greater total compression and hence creates an AP. Keep just the distinct affine hazards that meet this upper subbox. None contains δ*, and their union covers every other integer grid point.

The [Alon–Füredi finite-grid argument](https://web.math.princeton.edu/~nalon/PDFS/Publications/Covering%20the%20cube%20by%20affine%20hyperplanes.pdf) gives at least Σ(g_i−δ*_i) hazards. Indeed the product of their defining linear forms has nonzero evaluation only at δ* on this grid. Its coordinatewise Lagrange remainder is a nonzero multiple of the indicator of δ*, whose degree is exactly Σ(g_i−δ*_i), and reduction modulo the monic grid polynomials never raises total degree. The hazards remain distinct as members of the global bank even if some restrictions coincide (such coincidence can only increase the required global bank relative to its restricted distinct count). Each hitting hazard has a nonzero coefficient at a gap in I because its right side is nonzero and all other coordinates are zero. A hit also implies |d|≤Σ_{i∈I}g_i because the coefficients have magnitude at most one.

Make one left vertex per hole and one right vertex per global hazard, with adjacency by nonzero gap coefficient. A set of holes uses some gap bank I. Its neighborhood is the same as for the full holes of that bank and therefore has size at least Σ_{i∈I}g_i−s, hence at least the original subset size minus s. Hall's theorem with s dummy right vertices gives the matching. Gap-neighborhoods on the hazard side are intervals after zero gaps are omitted, so its optimal replay can also match left-to-right against the neighboring hazard with smallest right endpoint. The exchange argument swaps the assigned hazard with that earliest-ending one if the latter is used at a later hole.

Checked exact duplicate-normalized hazards and full Hall matchings for all 25 extremal carriers at jump lengths through 22 by exhaustive AP-free subset generation. As a sharp base case, (0,1,3) has one hole and one distinct compression hazard.

## Scope

The ordinary single-gap test can count the same linear equation repeatedly when it meets multiple gap axes. The grid certificate uses *simultaneous physical gap compression* and removes that duplication. It applies to actual extremal carriers, not just candidates from a carry relaxation, but the count alone (without a useful opposing estimate for the distinct restricted hazard bank) does not control either signed mean or the fixed-length asymptotic.

Related: [mod-four branch certificates](https://github.com/eliottcassidy2000/math/commit/c7dcb8275ebd0ec9e9df238652a2daae57da70ca), [palindrome low-gap pruning](https://github.com/eliottcassidy2000/math/commit/c58205bcb79c055af06f18a131b1badca888d28b), and [joint triangular edge pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc).
