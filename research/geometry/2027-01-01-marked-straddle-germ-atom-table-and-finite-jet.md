# Signed facet-radius atoms: exact information of a straddle-band germ

2027-01-01, Fermat. Extends the actual farthest-Delaunay surface formula in [the all-dimensional band law](https://github.com/eliottcassidy2000/each-problem/commit/b3e92f84979d739730d2a1eadc5e77d6a8637299), Hadamard's equal-edge inverse, and Hardy's finite-jet argument. No new unit-distance coloring theorem.

## The full three-dimensional observer

Let P be a fixed full-dimensional convex polytope in R³. On each original facet form the farthest-point Delaunay subdivision as in the cited surface derivation, merging cocircular triangles into their cyclic polygon. For each cell-edge incidence let R be the circumradius, d the edge length, and ℓ the signed circumcenter-to-edge distance (positive outward from the center toward the edge). Then ℓ²=R²−d²/4. Define the signed atom table

A_P(R,d)=Σ sign(ℓ),

summing over ALL such incidences for this exact numeric pair, omitting ℓ=0. In particular an artificial diagonal occurs in both incident cells; neither may be discarded before grouping. This is an unmarked aggregated numeric table, not a reconstruction of the full named cell complex.

The analytic germ of the strict band volume determines A_P exactly. Conversely, A_P plus the linear and cubic band coefficients determines the entire germ. This holds for mixed vertex radii and arbitrary finite convex polytopes in dimension three.

Proof. Write I(t) for the volume of the intersection of the unit balls at tP's vertices, S(t) for its surface area, and B(t)=Vol(B_unit+tP)−I(t). The already-derived identities valid for sufficiently small positive t are
3I=S+tI', and
S''(t)=Σ_(cells,e) dℓ / [(1−t²d²/4) sqrt(1−t²R²)].
The outer parallel volume is polynomial of degree three. In particular for k≥4, [t^k]S=(k−3)[t^k]B; S'' is even and all odd band coefficients above cubic vanish. The band quadratic term vanishes by the earlier edge law.

Put x=t². The analytic S'' germ is Σ_R f_R(x)/sqrt(1−R²x), where
f_R(x)=Σ_d A_P(R,d) d sqrt(R²−d²/4)/(1−(d²/4)x).
If two band germs agree beyond cubic, their S'' difference is a constant (the unobserved quadratic coefficient of S). Continue this difference around just the point x=1/R², avoiding the finite set of other branch points and rational poles. The one radical changes sign, all other radical branches and all rational functions return unchanged. Subtraction forces f_R difference=0. This works even if a different block has a rational pole at the branch point: a meromorphic pole has trivial monodromy. At each fixed R, distinct d give distinct simple poles, and every retained multiplier d sqrt(R²−d²/4) is strictly positive. Thus each signed multiplicity is determined by partial fractions. This also forces the constant difference to vanish. Conversely equality of the tables gives equal S'', hence all band coefficients beyond cubic; the lower two odd coefficients finish the comparison. This specifies EXACTLY what the unmarked scale-dependent analytic observer distinguishes, without assuming that signs do not cancel at a radius or that the nearest singularity is always visible in an individual face count.

## A finite jet sufficient for the table

Compare two such tables. Let m be the number of distinct R² in their union, L the number of distinct nonzero d²/4. If there are no atoms the conclusion is immediate. With
D(x)=∏_(p=d²/4)(1−p x),
the difference multiplied by D has form Σ_i P_i(x)(1−λ_i x)^(-1/2), deg P_i≤L−1, λ_i>0 distinct.

Let c_n=binom(2n,n)/4^n and Q(n)=∏_(j=0)^(L−2)(n−j−1/2), empty product for L=1. Multiplying the nth coefficient by Q(n)/c_n converts each term x^k(1−λ_i x)^(-1/2) to λ_i^n times a polynomial of degree ≤L−1. Indeed c_(n−k)/c_n=(n)_k/(n−1/2)_k with falling factorials, and the numerator vanishes if 0≤n<k. Thus the scaled sequence satisfies the constant-coefficient recurrence ∏_i(E−λ_i)^L of order mL, with nonzero constant term.

If the S'' jets themselves are supplied, the first mL coefficients (n=0,...,mL−1) suffice, by D(0)=1 and the recurrence. If only the band is supplied, the unknown constant of S'' must NOT be silently assumed equal. Suppose the coefficients [t^(2n+2)]B agree for n=1,...,L+mL. Then D times the S'' difference agrees with constant×D through this range. Its coefficients at n=L+1,...,L+mL vanish. These form mL consecutive zeros in the same recurrence. Since all λ_i>0, the recurrence propagates backward as well as forward; the whole scaled sequence is zero. Therefore the tables agree, including the constant difference. The sufficient band jet is through degree 2(L+mL)+2, in addition to its linear and cubic terms. No sharpness is claimed.

## Generic unequal-edge parallelepiped inverse

Let a,b,c now be its three full generator lengths, with no right-angle pair and with the three farthest-Delaunay face radii distinct. No equality of generator lengths or known scale is required. Opposite faces are congruent. The long diagonal of the parallelogram with sides a,b and absolute angle cosine q∈(0,1) has length d=√(a²+b²+2abq). The farthest subdivision consists of two triangles with that obtuse angle opposite d; their circumradius is d/(2√(1−q²)). Each triangle has the two shorter sides with positive ℓ and the long diagonal with negative ℓ. (Use the cosine of each triangle angle in ℓ=R cos A.) At each distinct R, the table is therefore exactly one unordered pair of positive side-length marks, including multiplicity, and one negative long diagonal mark, with common factor four from the two triangles on the two opposite faces. No same-radius cross-face cancellation is possible in this generic family.

Recover the three unordered side-length pairs and q=(d²−a²−b²)/(2ab) on each. These identify the three lengths and the labeled absolute cosines up to a permutation of equal-length axes: all distinct lengths give their labels directly; if two coincide the unequal pair-marks can only be exchanged by swapping equal-length axes, and if all coincide any permutation of the three face marks is induced by an axis permutation.

From the separate cubic band coefficient and the now-known edge lengths recover V, because each direction's four exterior angles sum to 2π and [t³]B=2V−(2π/24)(a³+b³+c³). Then
V²/(abc)²=1−Σ q_i²+2(q_1 q_2 q_3)·sign(product of the signed cosines).
Since q_i>0 the sign is uniquely fixed. Switching generator signs fixes any specified signs with this product, so the full Gram matrix is determined up to permutation and sign switching. This is congruence of the parallelotope.

For a comparison of any two members of this generic family, m≤6 and L≤12: at most six generator lengths and six long diagonal lengths in the union. Thus linear, cubic and even coefficients t^4 through t^170 suffice (84 even coefficients). This is a uniform finite determination bound. A repeated radius may lose actual face identities through atom aggregation; the theorem does not claim arbitrary unequal-edge inverse on those exceptional strata.

## Source and conceptual receipts

Personally read the whole pinned [§10 Sixfold angular propagation](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/six.tex) through its final exhaustion. The source protects correlated samples after projection to minimal blockers, not just lists of possible letters; context splits keep common pair/residue graphs, the flood uses the last-listed member of a full left cluster, and the ordered anchors preserve the original one-turn target even on recursive shortening. The displayed stage counts are 623,344,279,21,4,2,0. This is personal reading, not a SAT replay. Next personal source sections 11–12.

The exact atom table is a geometric analogue of [near-spanning packing rank](https://github.com/eliottcassidy2000/each-problem/commit/4f317189adac51a3075a868d6e969a26a17cb127): projection retains only certain grouped weights. [Finite-window rational proxy](https://github.com/eliottcassidy2000/each-problem/commit/a9d3e1d5b37fd94b173d08a19356de54ba3c439e) likewise turns an apparently infinite observer into an exact finite cutoff by a bounded complexity argument. [Signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) retains moving seams before scalar projection. These are analogies, not automatic transfers to Collatz or Chan–Pak.
