# Shared-gate branch seams force a large monochromatic affine flat

Archive S118, [shared-gate deletion and sequence restrictions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/README.md), preserves shared DAG incidence and isolates the missing minimum/low-dimension-sensitive invariant. Here is a static lemma for any live binary Boolean circuit, no assumptions about an elimination sequence. It is weaker than the candidate four-coefficient asymptotic bound but requires no special legal-state coverage.

**Theorem.** Let a binary circuit have n essential named inputs, s gates, and actual maximum dimension d of a monochromatic affine flat of the computed function. Remove dead gates; normalize repeated pins and unary internal gates. Write g=s−n+1. Then

    d >= floor((n−g)/2), hence s >= 2n−2d−2.

More precisely let b_i be the number of input vertices with outdegree>1 and b_g the number of gate vertices with outdegree>1. Cut after each branching gate and mark each branching input. The remaining formula components have unshared original-input counts n_j, summing to n−b_i. If o of the components have odd n_j, then

    d >= sum_j floor(n_j/2) = (n−b_i−o)/2
    o <= b_g+1, b_i+b_g <= g.

This parity improvement is useful when the components are measured rather than just counted. The bound is on an affine flat, not a coordinate subcube, and input changes are not treated as free gates.

## Proof 1: exact branch census and recursive formula decomposition

In a live one-output DAG every vertex other than the output has outdegree at least one. Counting the 2s input pins as edges (after normalization) gives sum_(v≠out)(outdegree(v)−1)=2s−(n+s−1)=g. Thus each branch vertex consumes at least one of the g surplus units.

Topologically process the branch gates, fixing their outputs one at a time, and finally the output gate. Each intermediate component is a read-once tree on the original unshared input vertices reaching this first branch gate, with previous branch signals and branch inputs treated as constants. Every unshared vertex follows one unique forward path until the first marked gate or output. Each original nonbranch input belongs to exactly one such component; distinct components therefore have disjoint free coordinates. Initially fix all b_i branch inputs to arbitrary constants. The components now act on disjoint groups of n_j original coordinates, with earlier signals fixed. The next lemma supplies an affine flat for each component on which its output is constant. Their cartesian product, together with the initially fixed inputs, is an affine flat in the original n-coordinate space. The final output is constant there.

## Proof 2: the read-once half-dimension lemma

A read-once Boolean formula on t distinct original coordinates (arbitrary binary truth tables, constants allowed) has an affine flat of dimension at least ceil(t/2) on which its output is affine, and a monochromatic affine flat of dimension at least floor(t/2).

Induct on the formula tree. For zero or one free variables the assertions hold. At a binary root, let child sizes be u,v. If both are even, use their constant flats; the product is constant of dimension at least (u+v)/2. If exactly one is even, use its constant flat and the odd child's affine flat. A Boolean function with one input constant is affine in the other input, so the product gives an affine restriction of dimension at least ceil((u+v)/2). Imposing at most one additional affine equation on that restriction gives a constant flat of dimension floor((u+v)/2).

If u,v are both odd, the product of their affine flats has dimension at least (u+v)/2+1. The binary truth table at the root has a monochromatic line in F2² (among its four values at least two agree). If both affine child functions are nonconstant, their joint map is surjective, because the children use disjoint coordinate groups. The inverse image of that monochromatic line is a codimension-one affine flat. If one child is constant, the root is affine and one affine equation suffices for constancy. If both are constant no equation is needed. In all cases a constant flat of dimension at least (u+v)/2 remains. Both inductive assertions follow. Constants and ignored leaves are covered by the same argument.

Combining the components yields the stated inequality and integer rearrangement. If an output is a direct input (no gates), handle the single essential coordinate directly. Removing dead branches only improves the live-circuit bound; a nonnormalized circuit can be reduced first, obtaining a weakly smaller s.

## Sharp tree case and bridge

For n=2m, IP_m(x,y)=sum x_i y_i attains d=m with n−1 gates (m product gates and m−1 XOR gates). Every constant affine direction is isotropic for its nondegenerate alternating polar form, hence ≤m. For n=2m+1, IP_m+z has d=m: its radical direction z has nonzero linear derivative, so projection to the 2m coordinates is injective on every constant affine direction; the projection is isotropic. A constant flat of dimension m is given by y=0,z=0. Thus the half-dimension at g=0 is sharp for both parities. For the nonzero-g lower bound no sharpness is asserted.

The archive S117 point-defect classification has dramatic coordinate-sensitive cost despite fixed GL geometry; this bound instead names actual fanout seams, so it does not confuse freely mixed coordinates with gate cost. S103/S104 trace-girth obstructions and S77 factorial-filtered observers distinguish a full retained incidence object from a scalar summary; here b_i and o are extra seam marks beyond g. The S118 antichain deletion factor two counts how much of a live DAG can disappear under a legal constant restriction; this theorem prices the opposite question, the size of an affine domain on which the output can be constant. Neither result alone proves a coefficient-four circuit theorem. The cheap cost 2n−2d−2 is a scoped necessary condition, not a new literature record.

## Verification route

For computational replay, normalize a small DAG, calculate g and the components by following each outdegree-one path to a branch gate or the output, enumerate all affine flats of the input cube, and compare the actual maximum monochromatic dimension with the displayed component tariff. The proof does not rely on finite testing.
