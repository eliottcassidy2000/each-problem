# constantterm/gln first intake: pinned corpus map, exact local certificates, and 24→20 bridges

Requested Dec 30 in the ongoing research thread. Sources pinned to [9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451), README-only after source commit [2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474](https://github.com/constantterm/gln/tree/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474). This is a first intake, NOT an exhaustive reading of every file or an independent kernel replay. [Andrew Sutherland's primary verification report](https://math.mit.edu/~drew/gln/) as of 29 Dec 15:31 UTC: five of eight checks passed, comparator still running, two exceeded checker capacity, no rejected checks. Semantic correspondence between the formal statements and conventional conjectures is separate. His report identifies 129,496 Lean files, 18,164,373 lines, 29 headline Results declarations, and 3,858 comparator targets including generated internal proofs.

The standalone Challenge.lean deliberately contains placeholders; comparator.json points to Results.All as its solution, and permits propext, Classical.choice, Quot.sound. Inspected split-source theorem bodies do not generally consist of placeholders. Literal source-level reading is different from checking all transitive dependencies or asserting standard GRH, Langlands or Fontaine–Mazur has been independently proved.

## Full top-level source census
Verified via recursive Git-tree listings for individual directories (source commit as above), none of these per-directory listings truncated. Count:
| directory | Lean source files |
|---|---:|
| AbcConjecture | 5183 |
| AbelianVarieties | 2470 |
| AlgebraicGeometry | 2747 |
| AnabelianGeometry | 42847 |
| ArtinConjecture | 24666 |
| AutomorphicForms | 7839 |
| ForMathlib | 767 |
| Functoriality | 6318 |
| GaussianModel | 26908 |
| Motives | 1235 |
| PCurvature | 659 |
| PadicHodgeTheory | 160 |
| Reciprocity | 5016 |
| Results | 1742 |
| ZilberPink | 939 |
| TOTAL split-directory files | 129496 |
plus standalone Challenge.lean gives 129497 `.lean` paths in this tree count. Sutherland reports 129496 Lean files for the verification build at the source commit; the one-file difference is a counting-scope discrepancy, not a verification discrepancy. (Counts include specialized source files of wildly varying length.) For later reading enumerate each subtree independently through https://api.github.com/repos/constantterm/gln/git/trees/9924a353b78b2920c20fdf585ae0e302d6206451 then each directory tree SHA with ?recursive=1. Root-wide recursive API is truncated. Retain exact paths and source ref for all completed reading, do not increment counters for mere listing.

First intake covered README, comparator, representative Challenge definitions and Results/Main, Beyond, Definitions; representative reciprocity/functoriality/Artin, anabelian, ABC, abelian-variety, resolution, motive, ZilberPink, period-ring, Gaussian and p-curvature interfaces and assembly dependencies. In particular:
- [Reciprocity/LocalLanglands/Compatibility/Interface.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Reciprocity/LocalLanglands/Compatibility/Interface.lean): named degree and unitary matrix trace interface.
- [Results/Clauses/NumberFields/ReciprocityModels/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/NumberFields/ReciprocityModels/Main.lean): gluing of all models; RamanujanGrandRiemann uses conditional Model.Ramanujan and the local Satake-norm equivalence.
- [GaussianModel/Foundations/PlanarCrossing/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Main.lean): Seed.claim through Round, Cut, Circ, Narrow, Draw and other component claims; supporting-functional price lower bound, charged-bit models and Theta Weil bound upstream of Results RH. The last line itself is not the proof audit.
- [ZilberPink/ModularCurves/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/ModularCurves/Statement.lean): named modular curve result quantifies over an explicit IsogenyEstimate.AbcPoly input, not unconditional general Zilber–Pink.
- [PCurvature/Conditional.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/PCurvature/Conditional.lean): Units implication; audit the definitions and discharge conditions, not only the theorem label.
- [AbcConjecture/NumberFields/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/NumberFields/Main.lean): machine/calc and gluing stages. [AbelianVarieties/UniformBounds/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/UniformBounds/Main.lean): Coleman, MT, Galois assembly. Motives and AbelianVarieties assembly uses comparison and model terms. Anabelian section theorem uses Riemann existence, hom and local/global layers.
These are source observations; terms inspected at finite depth contain actual proof bodies (not evidence of no axioms in their entire closure). Sutherland's checker report concerns exact formal declarations, not mathematical semantics.

## Exact Satake Gram gate (unconditional finite statement)

Let A be a nonempty multiset of nonzero complex Satake candidates, invariant with multiplicity under involution z↦1/conjugate(z). Distinct roots z_s, s=1..r, multiplicities m_s; p_j=sum_{z∈A}z^j for signed integer j. Then the r×r Toeplitz matrix T=(p_{i-j})_{0≤i,j<r} has precisely one negative eigenvalue for each off-unit-circle pair. In particular T is positive definite exactly when all roots have absolute value1.

Proof: V_{is}=z_s^i is invertible Vandermonde, D=diag(m_s), P permutation of the reciprocal-conjugacy involution. Since m_s=m_{τ(s)}, DP is Hermitian with +m_s for each fixed point and eigenvalues ±m_s on each two-cycle. For each i,j the entry (VDPV*)_{ij}=sum_s m_s z_s^i conjugate(z_{τ(s)})^j=p_{i-j}. Sylvester inertia gives the claim. If reciprocity is not assumed, the first n signed moments p_−j=conjugate(p_j), j=1..n with n total multiplicity, force the multiset identity by Newton identities applied to inverse roots and conjugate roots.

Size r is sharp in general: take r−1 distinct unit roots and duplicate one, then replace the double root by R z,R^−1 z for R>1 sufficiently close to 1. The leading (r−1)×(r−1) block remains positive definite by continuity from the original unit packet, but T has a negative eigenvalue. Any finite scalar trace cap |p_j|≤n cannot replace the Gram observer: use A={R,R^−1,exp(iθ)} with θ/(2π) irrational and R near1 so finitely many strict inequalities at R=1 persist.

Power lifts preserve the yes/no certificate (a powered root has modulus1 iff the original does); tensor products of two nonempty reciprocal-conjugate packets are entirely unitary iff both factors are, since fixing a root on one side forces all radii on the other side equal and reciprocal symmetry forces that radius1. Angular information can be lost. This is the exact finite local test suggested by the source's named Frobenius interface, not an independent global Ramanujan theorem. Relevant archive: [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [two root system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [finite Fourier-to-homology](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The 24→20 observer can merge four distinct phase labels while keeping the radial yes/no test, but not the full eigenspace register.

## Exact rank-one p-curvature gate (classical methods)

Over Q(x), connection D+f with D=d/dx and rational f. In a splitting number field write f=Q(x)+Σ c_{b,m}/(x−b)^m. At a good prime p (larger than degrees and pole orders, avoiding all denominator and collision primes), the characteristic-p rank-one operator identity (D+f)^p=D^p+f^p+D^{p−1}f, with D^p=0 on the rational function field, gives
 ψ_p=Q(x)^p+Σ_{b,m≥2} c_{b,m}^p/(x−b)^{mp}+Σ_b(c_{b,1}^p−c_{b,1})/(x−b)^p.
Indeed the derivative of order p−1 multiplies a pole of order m by (−1)^{p−1} m(m+1)…(m+p−2); this is zero for 2≤m<p, while for m=1 it equals −1 by Wilson. Polynomial part killed by degree. Distinct poles and pole orders cannot cancel. One good prime detects all higher-pole or polynomial defects. If poles and residues rational, that test suffices: only simple rational residues remain, and choosing common denominator N gives an algebraic horizontal section y=∏(x−b)^−c_b with y^N rational up to constant. For general algebraic poles, a bank of good primes whose chosen Frobenii generate the splitting-field Galois group detects irrational residues, when reductions avoid all nonzero conjugate differences. Indeed zero p-curvature forces each residue fixed modulo each Frobenius; good primes distinguish different conjugates, so the bank implies global rationality. Conversely Chebotarev gives bad curvature at infinitely many primes for any irrational residue. f=1/(x²−2) passes every sufficiently good split prime while failing inert primes. This is a rank-one calculation by classical methods, not novelty for Grothendieck–Katz in general. It connects marked Frobenius, divisor supports and actual local conditions, as opposed to aggregate counts.

## 24→20 and historical six labels

Let s(n)=σ(n)−n. At even rank R=2m the abstract paired pure-A root-system labels are H_R={d+1:d|m}, since a pair of A_d factors has rank2d and d|m precisely fills R by pairs. Then sum H_R=σ(m)+τ(m). Write m=2^a u, u odd. Direct subtraction yields
 s(2m)−[σ(m)+τ(m)] = 2^(a+1)s(u)−(a+1)τ(u).
This vanishes precisely for R=2p or 4p for an odd prime p: if u=1 it is negative; if composite, s(u)≥τ(u)−1>τ(u)/2 while (a+1)/2^(a+1)≤1/2; if prime, equality reduces to 2^a=a+1 (a=0,1). Thus rank20 labels {2,3,6,11} sum22, s(20)=22, whereas rank24 labels {2,3,4,5,7,13} sum34, two short of s(24)=36. This is about paired pure-A root systems, not claiming rank20 Niemeier lattices. Compare [paired Coxeter labels and Golay](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/odlyzko24_golay_monster_baby_20261206/README.md).

For an order13 fixed-free action on a 24-dim binary module as in [the Leech archive](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md), ord_13(2)=12 and the module is a sum of two 12D irreducibles. Its invariant quotient dimensions are 0,12,24, never20. Thus the actual Jacobian compression, reported in the linked construction, cannot be an order13 fixed-free equivariant Leech quotient. Also a faithful binary linear carrier for commuting cyclic primes 13 and41 requires minimum dimension32: separate irreducibles have dimensions12 and20; a combined irreducible primitive order533 has dimension lcm(12,20)=60. This is a representation-level constraint, not an assertion that the Jacobian map has either action. Actual Monster period20 prime 41 appears in 2^20−1=3*5²*11*31*41, while 24 requires primitive prime241 outside Monster support.

The [actual Mondrian wall census](https://github.com/eliottcassidy2000/math/blob/main/research/mondrian-24-affine-shape-walls-signed-permutation.md) gives width4=1408=2^7*11, width14=1575=3²*5²*7 and primitive equal area A=4,435,200, with 2w4w14=A. The widths are coprime, σ(1408)=3060 and σ(1575)=3224, so σ(A/2)=9,865,440 is entirely Baby-supported and introduces 13. σ(A) contains73 from 2^9−1=511; σ(2A) returns to Baby support because 2^10−1=3*11*31. Yet the named geometry distinguishes bad r=2 from admissible 1/2 (not a shape equivalence). Every simultaneous collision gives disjoint paired tiles and at most three pairs among the 262 walls, hence at least21 distinct unoriented shapes at any positive aspect ratio. This particular geometric operation cannot identify 24 shapes down to20. The algebraic dimension removal, representation quotient, divisor support read and geometric collision count are distinct tests.

## Next steps and status
1. Keep the source commit fixed and partition reading into named directories and exact files, beginning with comparator targets; record actual reading ranges and dependency edges. Do not call a directory or exhaustive corpus checked after sampling.
2. On receipt of updated Sutherland status, report material changes to comparator or semantic review, not capacity-limit repetition.
3. Audit the signed mixed-cut nearSpan Seed.claim and its Round/Pack/Universal/Narrow/Draw/Circ dependencies; preserve signed coefficients, Boolean network bonds, and simultaneous named cut labels. Scalar matrix rank alone does not settle the source's thin-tensor model.
4. For other outstanding major conjectures, first identify formulation and all assumptions; use the exact local Gram, rank-one curvature, and named symmetry tests as interfaces to prior work. No sweeping resolution is claimed. This note represents the actual 3 parallel agent first passes and root source inspection, not the entire code base.
