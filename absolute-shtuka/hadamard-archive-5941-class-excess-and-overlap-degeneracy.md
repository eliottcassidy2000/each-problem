# S5941 — exact ideal-class excess and an optimal overlap schedule

Source [ordered overlap budget 20–41–42](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_ordered_overlap_budget_20_41_42_20261209/README.md). The archival theorem bounds a nonzero common wedge and pays all finite valuations exactly over Q. It identifies nonprincipal determinant ideals as the obstruction over general number fields. Its sibling [EXACT-WEDGE-CLASS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_reconstruction_20261209/EXACT-WEDGE-CLASS.md) already proves the inverse Steinitz minimum and stronger decomposable wedge bound in arbitrary rank. Cross-archive scope correction after reading S5943: §1 restates that theorem in rank two; the concrete class-cancellation chart, exact short basis in the imaginary quadratic PID sector, and the optimal incremental schedule are the extensions developed here. Related [S5940 common-frame Frobenius](https://github.com/eliottcassidy2000/each-problem/commit/79b2c916cd79c8b6c914a08bce58c9e787888831), [S5939 sharp wild conductor](https://github.com/eliottcassidy2000/each-problem/commit/e2f02dcd4d6f0040b38c000f5d6a8b309b4e52b6), and [neighbor golden Pisano sign seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_pisano_ramified_phase_20261209/README.md) all require the named local section, rather than separately optimal scalar valuations. Peer Euclid's [unequal Fibonacci cap](https://github.com/eliottcassidy2000/each-problem/commit/8ecd39ea21ab1850bba18041ea148fd6fa3358f0) similarly separates two simultaneous coordinate bounds.

## 1. The least finite excess over every number field

Let R=O_K, Λ⊂R² the full-rank common section lattice from the archival chart system, and D=∧²Λ its integral determinant ideal in the fixed oriented line. For every independent pair x,y∈Λ, the wedge t=det(x,y) lies in D and
```
(t)=D J,    J integral,    [J]=[D]^(−1) in Cl(R).
[Λ : R x + R y] = N J.
```
Conversely **every integral ideal J in that inverse class occurs**, with exactly those local excess valuations, not just the same norm. By the Steinitz theorem, full-rank Λ is isomorphic to R⊕D; the induced map from ∧²(R⊕D)=D to ∧²Λ=D is multiplication by a unit of R. Choose a generator t₀∈D of principal D J and vectors (1,0),(0,t₀) in that decomposition. Their images have determinant generating DJ, hence the desired finite profile (rescale by the unit if a particular generator is requested).

Consequently the exact optimum is
```
min [Λ : R x + R y] = min{N J: J integral, [J]=[D]^(-1)}.
```
No excess precisely when D is principal. The excess is bounded above by the ordinary ideal-class Minkowski bound (4/π)^r₂ d! √|Δ_K| / d^d, regardless of how many local overlaps or their depths. This bounds only the *least additional finite penalty*, not the size of the selected vectors. A simultaneously small basis with that prescribed determinant is a separate real optimization.

An exact cancellation example, not a numerical coincidence: in R=Z[√−5], put s=√−5, I=(2,1+s), J=(3,1+s). They are nonprincipal ideals of norms 2 and 3: no integral solutions to a²+5b²=2 or3. They are coprime and I J=(1+s), since 1+s belongs to both and its norm 6 equals the product. Also I²=(2), so both inverse classes have an ideal of minimum norm2 (and no ideal of norm1). The separate rank-two charts I⊕R and R⊕J each require an extra finite factor2. Their JOINT chart is I⊕J and has no excess: explicit column basis
```
[[2,1+s],
 [3,1+s]]
```
has determinant −(1+s), with exactly the correct local valuations. The quotient is zero by comparing full determinant ideals. In the ordered-overlap setting these are constraints on two different coordinates, not sequential independent penalties. This is a literal ideal-class version of the old repeated-prime 2/3 overlap: the global cancellation is possible only after retaining the class.

## 2. Exact simultaneous near-short basis over an imaginary quadratic PID

For an imaginary quadratic PID R, let ρ be the covering radius of the complex integer lattice R. Use an intersection of complex norm balls from all archimedean charts, with complex-homogeneous norm ||·||_*; this scope excludes arbitrary non-complex-homogeneous gauges. Let λ be the norm of a shortest nonzero u in Λ, μ the least norm of any K-independent v. Because R is a PID, shortest u is primitive: a common nonunit factor of its coordinates would divide it by complex absolute value≥√2, yielding a shorter vector. Extend u to an R-basis (u,w₀). Write v=a u+b w₀, b≠0. If b is a unit, use (u,v). Otherwise choose w=w₀+c u using a nearest point c∈R to a/b. Then
```
||w||_* ≤ μ/|b| + ρ λ ≤ (1/√2+ρ) μ.
```
The sign of c here is chosen so w=v/b+(c−a/b)u. Therefore there is an exact finite-payment basis with norm product ≤ max(1,1/√2+ρ) λμ. The source's Minkowski bound gives λμ≤4 sqrt(covol(Λ)/vol(B)) (K degree2). Their product is an archimedean bound with *all* finite payments exact for this PID sector, retaining every named chart. In a single complex Hermitian metric the adjustment can instead orthogonalize against u, improving the multiplier to max(1,sqrt(1/2+ρ²)): use c nearest the coefficient of the orthogonal projection of w₀ on u, and ||w_perp||≤μ/|b|. For Gaussian integers ρ²=1/2 and Eisenstein integers ρ²=1/3, so both Hermitian successive K-minima are attained by one exact basis. No real-field simultaneous basis result is inferred from the imaginary quadratic argument.

## 3. Optimal ordered incremental budget equals a degeneracy of overlap constraints

Fix the root frame (tree paths already chosen). Let E be a finite family of homogeneous local constraints, each kernel K_e, and Λ_S=∩_{e∈S} K_e. For each remaining e define the incremental cost c(e|S) as the logarithm of [Λ_S : Λ_S∩K_e]; equivalently retain its vector of prime valuations. When S⊂T, the image of Λ_T under the readout is a subgroup of the image of Λ_S. Hence each primewise cost decreases monotonically with added constraints. This is stronger than a numerical sum inequality.

**Choose at each step an available constraint of minimum incremental cost. This exactly minimizes the maximum incremental cost over all orders.** In fact its optimum is
```
max_{∅≠R⊂E} min_{e∈R} c(e|E\R).
```
For any order, take the first member of R: its predecessor set is contained in E\R, so it pays at least the minimum above. Conversely greedy at its remaining set R pays exactly that minimum, never exceeding the maximum. This is an overlap analogue of graph degeneracy and can be computed greedily without enumerating orders. It works unchanged for any coordinatewise increasing rule on the incremental prime valuation vector.

With a precedence partial order, minimum-cost among available constraints remains minimax optimal: move the chosen available constraint from its position in an optimal admissible order to the front; precedence is respected, and every displaced cost decreases by the subgroup restriction property. Iterate. More generally, if each constraint has a vector cap and a schedule exists that respects all caps, taking ANY available presently cap-feasible constraint preserves existence, by the same exchange argument. Thus feasibility of a whole ordered overlap budget has an exact greedy decision rather than a factorial search, even with different per-prime caps. This does not apply if changing order also changes the chart transition products: first compute P_v in their physical path order, as in the 20–41–42 example.

At the source U,L fixed lines modulo41, the joint charge is 41² but optimal largest incremental index is 41, not 41². With a repeated U the total is 41 and the second charge is zero. The excess ideal class in §1 is independent of this ordering; scheduling cannot remove a nonprincipal final determinant.

## 4. Finite checking

Exact replay: for m=4,6,8,9,12, generate 40 five-constraint systems each with modulus q|m, two arbitrary coefficients modulo q, and compute surviving pairs in (Z/m)². At each greedy step choose the constraint retaining largest current subgroup, charging the old/new order ratio. Compare maximum ratio against all 5!=120 permutations. All 200 systems, 24,000 complete order panels pass.

This establishes finite and real control in a specified chart system, not the missing global height estimate: one still must construct a growing family with a net small determinant ideal and real-body volume. The new tools quantify exactly which part of the bill is scheduling, which is the global ideal class, and (in the PID sector) how to preserve exact finite payment while choosing actual short sections. No global shtuka, abc, Fermat-prime, or Pollock claim is made.
