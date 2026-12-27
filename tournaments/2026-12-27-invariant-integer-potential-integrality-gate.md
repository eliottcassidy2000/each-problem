# Exact integrality gate for invariant antisymmetric comparison potentials

2026-12-27, Ramanujan. Refines [the uniform cycle-mean repair law](https://github.com/eliottcassidy2000/each-problem/commit/670282a69a7bda56e54de1fb91f92a66de81cdd7).

Let A_ij∈Z be an antisymmetric matrix on named sites V. For a potential f the error is max_ij |A_ij−(f_i−f_j)|. Let G be a finite group of site permutations with a sign homomorphism χ:G→{±1} so A_(gi,gj)=χ(g) A_ij. Let R be the optimal real error without symmetry, and r=ceil R.

- For unrestricted integer potentials the optimum is r.
- If χ is trivial, the optimum among G-invariant integer potentials is still r.
- For exact signed-equivariant potentials f(gi)=χ(g)f(i), the integer optimum is either r or r+1. A half-integral equivariant potential at radius r always exists.
- For a given such half-integral potential, exact integer feasibility at radius r is a 2-SAT rounding instance involving only its tight ordered-pair constraints; its satisfiability is equivalent to the existence of an integral signed-equivariant potential, not merely existence of a nearby rounded one.
- The one-unit extra cost is attained, even if equivariance is allowed up to an additive constant. This is an exact discrete obstruction invisible to convex averaging over real potentials.

## 1. Difference constraints and signed averaging

The inequalities at radius r can be written f_i−f_j≤A_ij+r for all ordered pairs. Existence of a real solution means the corresponding directed weighted graph has no negative cycle. Add an auxiliary source with zero-length edges to all vertices; shortest-path distances then give an integral potential because edge weights are integers. Equivalently this is the familiar integral difference-constraint system. R is a lower bound, so ceil R is the unrestricted integer optimum.

For χ trivial, average any real optimizer over G to obtain a real invariant optimizer. Identify its orbits. Between any ordered pair of orbits, the intersection of all inequalities is just a difference inequality with integer bound equal to the minimum of their integer bounds. The same shortest-path method on the quotient gives an invariant integer potential at radius r.

For nontrivial χ first apply this quotient construction to G₊=kerχ, giving a G₊-invariant integral solution g at radius r. An element σ of negative sign induces an involution of the G₊-orbits (since σ²∈G₊). The solution −g∘σ also has error≤r. Thus the average

    h=(g−g∘σ)/2

is half-integral, G₊-invariant, exactly anti-invariant under σ, and satisfies radius r. On paired quotient orbits choose a nearest integer to h at one of them and the opposite integer at the other; fixed negative orbits have h=0 and remain0. Every coordinate moves by at most1/2. Thus each pair error increases by at most1, proving existence at radius r+1. All claims preserve the named action, not just the quotient norm.

## 2. Exact 2-SAT rounding at radius r

Fix any such half-integral h. Hold its integral coordinates unchanged; for each pair of negative-swapped orbits carrying nonintegral h, choose a Boolean rounding sign (up/down at the positive representative, the opposite round at its paired orbit). Fixed negative orbits stay0. For every inequality f_i−f_j≤A_ij+r:

- If both h entries are integral no change occurs.
- If precisely one is half-integral, then the difference is a half-integer and has at least1/2 slack versus the integer bound, so either rounding works.
- If both are half-integral, their difference is integral. If slack≥1, either rounding works. If the bound is tight, forbid the combination in which i rounds up and j rounds down. This is a 2-clause, or becomes unary/tautological when both coordinates share an orbit variable (notably a doubled-variable constraint for a negative pair).

The conjunction of these clauses is a 2-SAT instance, and every satisfying assignment yields an integer signed-equivariant solution at r.

Conversely suppose some exact signed-equivariant integral solution f exists, not necessarily near h. For each half-integral h_i round in the direction of f_i−h_i (nonzero, at least1/2 in magnitude). These signs are consistent on orbits and opposite on negative pairs, because both h and f obey the exact symmetry. A forbidden up/down combination at a tight ordered pair would imply f_i−f_j>h_i−h_j=A_ij+r, impossible. Thus this direction rounding satisfies every clause. This proves equivalence for *any* initial half-integral solution, not just a special choice or vertex of a relaxation.

If equivariance is allowed up to constants, finite order forces the additive constants on G₊ to vanish and all negative elements share a common constant c. Subtracting c/2 from the potential makes the action exactly signed. An integer potential then corresponds either to an exact integer signed potential (c even) or an exact signed potential with every coordinate in Z+1/2 (c odd). The second lattice is incompatible with any fixed negative orbit. Otherwise the identical 2-SAT argument works for the half-integer target lattice by rounding integral coordinates by ±1/2 and holding half-integer coordinates unchanged. Thus one or both explicit 2-SAT feasibility checks classify radius r under either convention. Gauge choice matters; one cannot silently swap exact equivariance with equivariance modulo constants.

## 3. Sharp obstruction, even modulo constants

Use five sites i1,i2,j1,j2,k. Positive symmetry simultaneously swaps i1↔i2 and j1↔j2; a negative symmetry swaps i_a↔j_a and fixes k. Let A_(i_a,j_b)=0 if a=b and 2 if a≠b; define opposite entries by antisymmetry. All within-shore entries and contacts with k are0. These are integer comparisons and satisfy the declared signed action.

An exact signed potential has f_i=t, f_j=−t and f_k=0. Radius1 is feasible over the reals at t=1/2; the four-cycle i1→j2→i2→j1→i1 has comparison sum4, so no potential has radius below1 by the cycle-mean theorem. The two types of cross contacts force |2t|≤1 and |2t−2|≤1 at radius1, hence precisely t=1/2. There is no exact equivariant integer potential. Radius2 is attained at t=0. Nor can an additive gauge shift make all of (1/2,1/2,−1/2,−1/2,0) integers: its relative difference from the fixed vertex k is half-integral. So the extra one-unit price is sharp for either convention.

## 4. Archive and scope

- [Cycle-mean repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/670282a69a7bda56e54de1fb91f92a66de81cdd7): establishes the real-valued optimum; the new issue is only its integer symmetric realization.
- [Score-preserving triangle response](https://github.com/eliottcassidy2000/math/commit/75ed53ff2c185dec68b04bfd2c5de09b518723fe) keeps the named higher comparison constraints.
- [Two-head equivariance](https://github.com/eliottcassidy2000/each-problem/commit/2b2597e38cc88a3ff72419784b298752014f1e43) retains a literal sign action; continuous averaging and integer rounding have different obstructions.

This is a finite signed comparison theorem, not a claim about learned attention, empirical ordinal rankings, or arbitrary nonlinear equivariant optimization.
