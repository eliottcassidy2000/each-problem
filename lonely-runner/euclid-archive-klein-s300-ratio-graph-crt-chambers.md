# Exact ratio-graph and congruence criterion for a fixed shadow failure chamber

Archive Klein S300 [capstone](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2230-from-klein-2026-07-14-klein-s300-capstone-the-res.md) juxtaposes empirically equivalent formulations and says the residue grid is the same irreducible equidistribution. Previous pass [S299](https://github.com/eliottcassidy2000/each-problem/commit/3abf94ee004c5f112c770e78deef867cbc29d8ad) corrected the bounded-denominator wording and reduced strict-shadow failure to a finite integer-polyhedral problem. Here the *individual chamber feasibility* admits a much sharper structural test than general integer programming.

Fix the complete speed residue vector modulo L=360360, the ordered ratio band, and one failed endpoint inequality for every candidate rational/tooth tuple. All constraints are comparisons of two positive speed coordinates with rational coefficients; include an anchored coordinate c_0=1 to represent constants. After removing tautologies and rejecting sign-inconsistent constraints, each comparison is of the form
```
c_j <= r_ij c_i, or c_j < r_ij c_i,   r_ij>0 rational.
```
Place a directed edge i→j marked by r_ij and strictness. There may be parallel edges. Each c_i≥2, ordered speed inequalities, B∈[6c_1,13c_1], and the residue requirements are included. This reduction applies to the actual ±1/B shadow scan (not just first teeth).

## The ratio/CRT chamber theorem

Let D bound the positive numerators and denominators of all ratio edge labels in reduced form, and d be the number of non-anchor coordinates.

1. For every directed cycle, its multiplier product must be ≥1, and must be >1 if any edge of that cycle is strict. These are exact rational cycle tests. Reject an offending cycle.
2. Vertices reachable from the anchored vertex 0 are *bounded*: along a simple path of ≤d edges, c_i≤D^d. Enumerate their integer values in [1,D^d] satisfying their residues, all constraints within this bounded set and c_0=1. Reject if no such assignment exists.
3. On the remaining unbounded vertices, merge all pairs i,j for which there exist directed paths i→j and j→i with product 1 around the concatenation. Their coordinates are forced proportional. Each equivalence class K therefore has a unique primitive positive integer scale vector w^K (gcd of its entries 1), so all positive integral configurations in that class are c_i=w_i^K t_K, t_K positive integer. Test the simultaneous congruences
```
w_i^K t_K = r_i (mod L), i∈K.
```
For each i, divide by gcd(w_i,L); if this gcd does not divide r_i, reject. Otherwise the result is one residue for t_K modulo L/gcd(w_i,L); intersect them by the generalized CRT. Reject if empty.

**Claim:** the tests are necessary and sufficient. In particular if the ratio chamber has no anchored upper bounds and no forced proportionalities between distinct unbounded coordinates, every residue assignment is realizable (except the fixed anchor itself). Local congruence obstructions live precisely in the forced-ratio classes; their role is not captured by the unweighted residue-pattern census.

Proof. Multiply inequalities around a directed cycle to obtain test 1, and along an anchored path for test 2. A unit-product cycle under test 1 has no strict edge, and all its inequalities must be equalities; hence mutually inverse-product paths force proportionality. Concatenation proves an equivalence relation, and consistent ratios determine rational weights up to a common scalar. Scaling them to primitive positive integer weights gives precisely integral t_K (Bezout applied to the weights). The congruence calculation is ordinary linear congruence and CRT.

For sufficiency, fix a feasible bounded assignment. There is no edge from a bounded vertex to an unbounded vertex, by definition of reachability. After contracting proportionality classes among the unbounded vertices, delete tautological self-comparisons. Every remaining directed cycle has product >1, since an equality cycle would have forced a further merge (and a violated cycle was rejected). Therefore the ratio system on class scales admits a strictly feasible positive real point: take logarithms, subtract a sufficiently small common positive margin from the finitely many interclass edge lengths, and apply the elementary difference-constraints shortest-path construction since all cycle sums are nonnegative. Positive slack persists on a nearby positive rational vector t*. For each class there is an infinite arithmetic progression of congruence-legal integral scales by test 3. For large T choose its member within a bounded distance of T t*_K. All strict ratio inequalities persist because their slack grows linearly in T; exact proportionalities are preserved by the primitive weights. Edges from unbounded to bounded vertices impose only lower bounds on the growing unbounded coordinates, so they too hold eventually. This constructs positive integers in the required residues satisfying all edges. The argument also handles a graph with no directed cycles or with isolated vertices.

Remark: cycle checking and forced equality are algorithmic by exact rational path products; bounded assignment enumeration is only needed for anchored-reachable coordinates. A chamber with many unbounded coordinates is not an infinite search once its actual ratio edges are exposed. The remaining global obstacle is the number of residue vectors and blocker choices, not the integer magnitudes.

## Explicit separation of real and integral feasibility

The two inequalities c_2≤2c_1 and c_1≤c_2/2 admit a positive real ray. If c_1,c_2 must both be odd, the primitive vector (1,2) makes the second congruence impossible. Conversely remove one inequality or relax it to a strict-feasible band of positive width: there is no forced equality and scaling/rounding reaches both odd residues. This minimal example is the same type of actual carry vs aggregate chamber issue as the prior Bohr and complement-line studies, but is not an identification of their objects.

## Links
- THM-748 [parity split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-748-shadow-gap-middle-witness-tight-covering-clusters.md), [S298 residue menu](https://github.com/eliottcassidy2000/each-problem/commit/b51387580a4646fec5a30aa5ea85ae9314b14dbd) and [S10 Bohr merger](https://github.com/eliottcassidy2000/each-problem/commit/7226b17c54ec22f1a5b71d783c7e3e42e1c322d0) expose named multiplier or ratio constraints rather than unmarked density.
- Peer [prime lane certainty in A000568](https://github.com/eliottcassidy2000/each-problem/commit/f62b4eac25516ef4fd3cad481caad5764a9502e2) separates arithmetic valuation from counting classes; [Erdős defect-five exact cutoff](https://github.com/eliottcassidy2000/each-problem/commit/c7587d5a5bc9f05104b60001cdfb4327dadb9f86) offers a complementary bounded-branch reduction.
- S300's 120/120 numeric equivalence does not prove the universal strict-shadow equivalence. The actual new output here is an exact feasibility theorem for each failure chamber, separate from solving the union over chambers or LRC(14). No blanket finite equidistribution result is asserted.

Next: use cycle obstructions to prune failed endpoint choices before the complete chamber is selected. A genuinely new route is to find a small family of residue-pattern certifying cycles that always contradicts a full cover.