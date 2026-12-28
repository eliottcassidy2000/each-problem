# A constant-size arithmetic decision bank for fixed-cardinality weak runner clearance

Follow-up to the [positive-measure and finite zero-locus theorem](https://github.com/eliottcassidy2000/each-problem/commit/a7d88eb4f754144173e2948de5f966fbeac9cb91). Its open-box relation tree does not by itself decide a boundary-only witness. The following torsion-coset extension handles a given integer speed tuple, including endpoints, with a bounded number of gcd and congruence tests independent of its heights. It does **not** establish that the resulting tests always accept, nor is the enormous preprocessing complexity claimed practical.

Fix k and δ=a/b∈(0,1/2), gcd(a,b)=1. A speed vector v has nonzero integer coordinates. On the circle t mod 1, mark a nonempty subset J with prescribed endpoints s_j δ modulo 1, where s_j=±1. Put g=gcd(|v_j|:j∈J), w_j=v_j/g.

## Endpoint solvability

The equations tv_j=s_j a/b in R/Z are soluble iff there exists y∈Z/b satisfying
y w_j ≡ s_j a (mod b) for every j∈J.
Because gcd(w_j)=1, Bezout gives btg integral and y=btg mod b. Conversely the congruences imply all solutions are the g times t=(y/b+u)/g, u=0,...,g−1. All w_j must be units mod b and their signed residues s_j w_j agree with the same unit. Then y is uniquely determined by either one. This is exact even when the signed speeds include negatives.

On the remaining d coordinates I=[k]\J these times give uniform measure μ on a finite cyclic coset C:
x(u)=v_I(y/b+u)/g mod 1.
Its Fourier coefficients are
μ̂(ℓ)=1[g divides ℓ·v_I] exp(2πi y(ℓ·v_I/g)/b),
using the positive-character convention. In particular the nonzero coefficients are bth roots of unity. Each is read by a gcd/remainder and a dot product of bounded length, no enumeration of the g candidate times.

## Finite torsion-coset relation tree for an open box

For dimension d and denominator b, precompute a finite decision tree for the open box U=(δ,1−δ)^d, for all uniform finite subgroup cosets whose character means lie in {0}∪μ_b (μ_b denotes the bth roots of unity). Begin at the ambient torus, which contains the unknown coset. At each node retain an affine compact abelian subgroup coset H described by finitely many integer-character equations with phase in μ_b (possibly disconnected). Take Haar probability on H, compute I_H=∫_H f for the nonnegative interior bump f=prod max(0,||x_i||−δ) as in the earlier theorem.

If I_H=0 the coset cannot meet U; return H as a certified miss. Otherwise choose a finite trigonometric polynomial with uniform error <I_H/4. For each frequency ℓ of its support, query μ̂(ℓ). If it matches the Haar coefficient at H, no added relation is required. If all coefficients agree, the integral of f over C is positive; return success. Otherwise choose the first discrepant coefficient. Since C⊆H, any character constant on H must have the same value on C; if the character is nonconstant on H then the Haar coefficient at H is zero. Thus a discrepancy exhibits a nonzero coefficient ζ_b^r and C is entirely in the proper subcoset
H' = H∩{x: exp(2πiℓ·x)=ζ_b^r}.
Recurse. This is one of finitely many choices, because ℓ belongs to the fixed finite support and r∈Z/b.

Termination: a proper subcoset either has strictly smaller connected dimension, or the same dimension and strictly fewer components. Descendant components cannot increase without a dimension drop. The lexicographic pair (dimension, number of components) is well-founded, so no infinite branch; every node has finitely many children, hence the entire tree is finite by König's lemma. Empty nodes are discarded. Its construction is effective: integer linear algebra determines the rational cosets and connected components, piecewise rational polynomial integration computes I_H, and an explicit Lipschitz Fejér bound chooses finite support. The subgroup H may be disconnected; discarding all but one connected component would be unjustified.

An identical tree at J=empty applies to ordinary slope circles, whose character values are just 0/1, and uses tests ℓ·v=0 instead of divisibility by g.

## Closing the weak-boundary recursion

On failure of the strict box test, the tree supplies a containing H with H∩U=empty. Its intersection with the CLOSED safe box is a finite union of rational polytopes, obtained by lifting the finitely many character equations defining H to bounded integer translates in [δ,1−δ]^d. Each nonempty polytope must have at least one coordinate identically equal to an endpoint δ or 1−δ. Otherwise for every coordinate there would be a point with that coordinate strictly interior, and averaging these finitely many points (convexity) would produce a point with all coordinates strictly interior, contradiction. Choose one forced coordinate and its sign from each nonempty polytope. The finite resulting list covers every possible safe point of H.

For each of those marks enlarge J by the named new coordinate and its sign. Check simultaneous endpoint solvability on the original speed vector using the gcd/mod-b test above, and if soluble run the open-box tree on remaining coordinates of the resulting finite coset. The additional mark need not force the new coset to remain inside the previous H: accepting it still witnesses all marked coordinates and all unmarked safe coordinates, while the coverage argument ensures that no actual witness is lost by branching. If J=[k], success is exactly endpoint solvability. If H∩closed box is empty, return failure for that branch.

Induction on the number of still-unmarked coordinates proves exactness. Each branch increases |J|, so depth≤k; all possible strict trees and endpoint lists belong to a fixed finite catalog depending only on (k,a,b). Thus the weak clearance decision for a given v can be made with O_(k,a,b)(1) exact arithmetic predicates of the stated types, even at isolated equality times. The coefficients in those predicates are precomputed constants, and ordinary binary integer arithmetic makes per-input bit cost polynomial in log max|v_i|. The precomputation may be extremely large; this is not a practical complexity improvement over other fixed-dimension methods.

Example: v=(1,2), δ=1/3. Mark J={1,2}; g=1,w=(1,2); choose signs (+,−), and y=1, satisfying both congruences. The time 1/3 is an isolated weak witness; the open test correctly fails. For v=(1,3), the same endpoint pair has no solution because w_2 is a nonunit mod3, but this does not exclude another witness (indeed t=1/2 is strict). That is why the endpoint pattern is a named branch, not a global criterion.

## Scope and sources

The [Giri–Kravitz containment method](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/structure-of-lonely-runner-spectra/6C8CF8635B7AD8470B1A0104914BA041) is a related clearance-spectrum approach. Here the separate new state is the b-torsion Fourier phase after forcing named endpoints. We have not reduced the universal existence claim to a proven true arithmetic statement.

- [Prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) suggests retaining actual congruence depth. Here the endpoint gcd determines the remaining coset rather than only a marginal residue.
- [Hidden pair clock](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-class-toggle-cubes-and-hidden-pair-clock_20261215.md) is a distinct instance where a quotient needs a named additional state.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) separates a finite Fourier bank from an unjustified infinite tail; the interior bump's certified approximation supplies the omitted part.
- [Peer Fejér minimum-degree certificate](https://github.com/eliottcassidy2000/each-problem/commit/5360657a66f4138dd855272093e0e4aa0d6f5e88) is an explicitly physical one-bank obstruction; our tree uses additional affine relations rather than a single universal minorant.

The next question is whether the resulting finite algebraic predicate catalog can be simplified enough to certify all admissible tuples at a fixed target, not only to test one input.
