# Actual GLn local-to-global comparison: sharp finite power-trace horizon

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Direct source reads for this pass:
- Results/Clauses/NumberFields/ReciprocityModels/{Hypotheses,Steps,RamanujanGrandRiemann,Main}.lean.
- Results/Clauses/AutomorphicForms/Transfer/Main.lean; Results/Clauses/AutomorphicForms/IsobaricReciprocity/Main.lean; Results/Clauses/GaloisRepresentations/Artin/Main.lean.
- GaussianModel/RankTwo/CombinedTheorems.lean, the actual **Collection.Top.langlandsGroup** definition.
- AutomorphicForms/GeneralLinear/NumberFields/GaloisRepresentations/LanglandsGroupLocalParameters/{Main,FromTransfers}.lean; AutomorphicForms/GeneralLinear/BridgeLanglandsGroup/{Implications,Equivalence}.lean; Basic imports and selected lines.
- Reciprocity/LocalLanglands/Compatibility/Interface.lean, complete actual Datum, Laws, IsRep, Unr, Factor, Signs, IsLanglands.
- Functoriality/Statements/AutomorphicForms/Parameters/BoundedTempered.lean and Assembly/AutomorphicRepresentations/{Functoriality,Hypotheses}.lean.

## Source audit: where the difficult claim really enters

Results.Main.ramanujan_selberg invokes MainClauses.ArithmeticGeometry.models. The latter is glue inputs s_forms s_local s_global s_transfer s_galois s_artin s_grand. In ReciprocityModels/Hypotheses, the last field of inputs is **Collection.Top.langlandsGroup.2.2**, supplying LocalLanglandsTheory.Consequences. Its actual source is GaussianModel/RankTwo/CombinedTheorems.lean: langlandsGroup is constructed from the localGlobal.1 result and LocalLanglandsTheory.ofClaim (GeneralLinearForms.Langlands.completedLFunctionComparison_of_transfers transfers). FromTransfers.lean sends the transfer theorem through Langlands.langlandsGroup, and the latter extracts the datum from tied. The tied proof itself invokes potentiality, completed L-function comparison, frame, liftingCondition, functorial decomposition, and arithmetic embeddings, not simply finite matrix positivity. BridgeLanglandsGroup/Equivalence.lean gives the exact dictionary preserving the Laws, including completed functional equations and zeros on the critical line. Independently the first input to ReciprocityModels/Hypotheses is assembled from galoisRepWeightZeroUnitary_of_cohomology LocalLanglandsCorrespondence.Top.coh; that cohomology theorem still needs actual source trace.

In RamanujanGrandRiemann.s_grand, the line H.consequences.ramanujan k ... produces the genuine tempered family before ramL transfers it into the local adelic model. Therefore a finite numerical Satake test is not an independent proof of that global input. The source Interface makes the intended mechanism explicit: IsRep.unitary is on the H subgroup, Unr compares all nonnegative power traces (via Weil degree), and Laws.good requests actual matching even outside the cofinite attached family. Factor separately has unit-circle y.1 for SU2-graded local eigenvalues. Below we sharpen only the finite power-trace part of Unr.

## Exact finite trace horizons

Let U be unitary of size n, a multiset A of n nonzero complex numbers, and p_k(A)=sum x^k. Suppose p_k(A)=tr(U^k) for 1<=k<=L. These are literal, exact traces of the same U. If cardinality was not known, first compare p_0=n.

The least universally sufficient L for all members of A to have modulus 1 is:

| Hypotheses | L |
|---|---|
| no extra data | n |
| determinant of A equals det U | n-1 |
| A invariant under x -> 1/conj(x) | n-1 |
| both reciprocal-conjugate symmetry and common determinant | floor(n/2) |

In the third row n=1 needs no samples (reciprocal-conjugate invariance means its single root is unit). In the other rows interpret the displayed values literally; n=1 determinant fixes the sole parameter.

Proof of sufficiency: Newton identities recover the elementary coefficients through index L. Write monic polynomial f(x)=sum_{j=0}^n c_j x^j with c_n=1. Reciprocal-conjugate invariance gives |c_0|=1 and c_j=c_0 conjugate(c_(n-j)). The polynomial of U has the same symmetry. Given common determinant, knowing every coefficient down to index n-floor(n/2) supplies the other half by reflection. With symmetry alone and n-1 known coefficients, if any interior coefficient is nonzero then c_0 is uniquely read from its reflected partner. If all interior coefficients vanish, f=x^n+c_0, already unit-circle. Common determinant without symmetry supplies the missing constant after n-1 powers; with no extra data all n powers recover it.

Proof of sharpness:
- No extra data: A roots of x^n-R^n, R>1, and U roots of x^n-1 agree on all n-1 initial powers.
- Common determinant alone: roots of x^n+c x+delta, with |delta|=1 and |c|>n, compared to x^n+delta. Coefficient of x is not read before n-1; at large c at least one root is off-circle because unit roots would bound its coefficient by n. For n=1 no strict smaller nonnegative horizon is possible.
- Symmetry alone, n>=3: compare f_delta=x^n-a x^(n-1)-delta*a*x+delta, delta=+1 and -1, where a>1 sufficiently close to 1. All coefficients are reciprocal-conjugate symmetric, constants of modulus one; first n-2 coefficients agree. At a=1, f_-= (x-1)(x^(n-1)+1) has distinct unit roots. For every sufficiently small perturbation of a, each simple root retains its own disjoint reflection-invariant neighborhood and is uniquely paired with its reciprocal conjugate there; hence all its roots stay on the circle. But f_+(1)=2(1-a)<0 and f_+(x)>0 for sufficiently large positive x, so it has a real root >1. At n=2 the empty sample fails by roots {R,R^-1}, R>1.
- Both symmetry and common determinant: for n=2m compare x^(2m)-a x^m+1 at a=0 and a>2. For n=2m+1 compare x^(2m+1)-a(x^(m+1)+x^m)+1 at a=0 and a>1. Both share the same determinant and known first m-1 coefficients, but only the a=0 case is unit-circle; the other has f(1)<0 and a root>1.

These are actual complex multisets, not only abstract formal coefficient vectors. They form sharp finite local comparison criteria; no assertion that arbitrary counterexample parameters are genuine automorphic Satake data.

## Source translation and caveat

Given a literal unitary element U=rho(D.loc p x sigma 1) of Weil degree -1, its powers give traces of U^k; to specialize Unr one needs the corresponding named degree -k power and multiplicativity in H (both are structural obligations of the source datum). Once those are supplied the first n matches suffice, or n-1/floor(n/2) with the additional symmetry/determinant hypotheses. The source states Unr for every m, not this truncated version. This finite theorem cannot be substituted for the existence of the actual compatible U. It is distinct from the [signed local Gram criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md), which tests positivity of a common Toeplitz matrix rather than equality to a given named unitary element.

Three historical connections: [CRT normalization versus real Gram sign](https://github.com/eliottcassidy2000/math/commit/d2b3e3c8), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The peer [projective sample tariff for induced characters](https://github.com/eliottcassidy2000/each-problem/commit/e7d55d9e7d2d45fb658f139db29af567a7993bb1) addresses a separate marked-coefficient observer. Here a known determinant and the reciprocal conjugate involution genuinely halve the number of polynomial coefficients. The outstanding global proof route is still the arithmetic construction supplying H.consequences.ramanujan and actual cohomology/transfer hypotheses, not the finite trace horizon.
