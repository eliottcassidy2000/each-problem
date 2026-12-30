# Coherent SO conjugacy: the exact odd-circuit obstruction and Pfaffian query budget

Transfer 1576, prompted by the owner's Grothendieck–Teichmüller / GL_n / exceptional reciprocity synthesis. The chronological source [Oracle S10](https://github.com/eliottcassidy2000/math/commit/eec9b5e3addccf35ac6485e6bb0021f48d82d734) removes a separate Rédei-existence hypothesis by using the positive odd-cycle formula; strictly, its proof still depends on the stated OCF axiom. This is an observer/dependency lesson: replacing a scalar check by a coherent stronger structure may eliminate a redundant condition, but one must preserve the actual source hypothesis.

## 1. Source-scope audit and a safe G2 bridge

The owner's numbers match T.J. Barton's pinned [Paper XLV](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex), particularly its unexposed-target table and non-GL_n descent section. Its proposition is explicitly **conditional on the mathematical soundness and specification faithfulness of constantterm/gln under the usual automorphic dictionary**; the enthusiastic README alone does not remove that condition. The later [Paper XLVII](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) reports the full export acceptance and five separately checked dependency cones. These are authors' kernel-verification reports, not a new independent replay here. Paper XLV states the custom definitions need a semantic audit. Paper XLVII records exact quantifiers and actual dependency sizes. In particular:
- [GT main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean) proves Main, MarkingUniqueness.Main' and Iso from Final.all, using parametrized marking and action clauses. Do not conflate the reported theorem with a mere set cardinality comparison or with the different rational GT Lie-algebra conjecture.
- [Coleman and uniform Mumford–Tate targets](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/UniformBounds/Statement.lean) use quantified finite sets of integral endomorphism subrings and pairs of Lie subalgebras/polarization data at fixed dimension and ground-field degree; [Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/UniformBounds/Main.lean) assembles their rest record. This is the actual formal target, not automatically every possible Mumford–Tate uniformity formulation.
- [Hironaka](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AlgebraicGeometry/Resolution/MainTheorem.lean) provides the named strong characteristic-zero, relative-dimension resolution rule via principalization. Characteristic-zero resolution is classical; the precise functorial/pullback scope matters here.
- [Pro-p anabelian target](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Main.lean) exposes proPHomConjectureForCurves_holds₂ via cm_head inQ. The theorem's group, curve, prime and topology definitions still matter. Motivic independence of ell is a separate target.
- [Siegel effective](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/SiegelEffective/EffectiveBound.lean) instantiates J.Rest and then Effective. XLVII notes the complexity bound retains explicit G7/G9 inputs. The reported abcBound height estimate h≤3R+A√d with A=2^(2^133), d≥1 and R≥0 does imply h≤Ad(1+R), the bridge to AbcPoly A 1; the inequality is elementary, not a proof of the upstream height estimate or its semantic dictionary.

The pinned [Challenge.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean) is the target scaffold, not the separate checked export: its PureRepresentations and GeometricRepresentations predicates explicitly quantify geometric representations and purity, and the named weight-monodromy/galois-to-automorphic/functoriality targets are holes in this scaffold. The paper's conditional G2 argument uses absolute irreducibility of r7, weight zero from orthogonality/determinant, exterior-cube GL35 pole, noncancellation at bad places from weight-monodromy, and the published Hundley–Liu descent. Do not infer arbitrary non-GL occurrence from this. For odd GSpin the descent requires the correct twisted self-dual L-pole conditions; classical/unitary comparisons likewise retain Arthur/Mok's hypotheses.

A useful *known algebraic repair* at exactly the owner's irreducible G2 interface: let rho1,rho2:Γ→G2(C) have irreducible seven-dimensional representations and equal GL7 characters (semisimple character reconstruction). Then they are globally G2-conjugate. Indeed a GL intertwiner scales the shared symmetric form by Schur's lemma, so rescale it to O7 and multiply by −I if necessary to get f∈SO7. By [Katz, Lemmas 4.4 and 4.6](https://web.math.princeton.edu/~nmk/notesg2.pdf), an irreducible subgroup of SO7 inside G2 has a one-dimensional invariant in exterior cube, and the SO7 normalizer of G2 is G2. Therefore f takes the invariant G2 3-form line to itself; it normalizes its stabilizer G2 and hence lies in G2. This is a consequence of known theorems, not a novel G2 acceptability result. It separates the algebraic coherent-conjugacy stage from automorphic occurrence. Even in this favorable irreducible case we do not establish the GL_n inputs here.

## 2. General finite abelian SO obstruction: exact minimum dimension

Let A be finite abelian (additive notation), and let B=2A. Consider an orthogonal complex representation of A whose constituents are pairs χ_i,χ_i^(-1) of non-self-dual characters (allow multiplicities), acting on n hyperbolic planes. Its O_(2n)-conjugacy class splits into exactly two SO_(2n)-classes: the centralizer is a product of GL multiplicity-factor groups embedded on the paired spaces as (g,g^(-T)), hence every centralizing isometry has determinant +1. Conversely if a self-dual character occurs, its nondegenerate isotypic space admits a reflection, so an O orbit does not split. This applies to toral homomorphisms with self-dual coordinates doubled as well.

The two split SO classes are elementwise conjugate exactly when every a∈A has some χ_i(a)=±1, equivalently

    B = ⋃ ker(χ_i|_B).

Indeed a single orthogonal semisimple matrix admits a determinant-minus-one centralizer exactly when some eigenvalue is ±1, whereas otherwise its centralizer is made of paired general linear factors. Thus correcting a fixed odd reflection separately at every a is possible precisely on this union of character kernels. All word traces, even traces of all algebraic SO representations, can then agree without one global SO conjugator.

Let p be the smallest prime for which B has noncyclic p-primary part (rank of B/pB ≥2). The **minimum number of paired characters** in such an obstruction is p+1, hence the minimum SO dimension is 2(p+1). If B is cyclic there is no such obstruction (a generator escapes all proper kernels).

Proof: every proper character kernel lies in a maximal subgroup of prime index. A cover by these maximal subgroups must cover one primary factor by itself, by CRT: if each factor has a point avoiding its own hyperplanes, choose all points simultaneously. In a vector space over F_p, at most p proper hyperplanes cannot cover the space because they all contain zero, and p+1 suffice by taking all hyperplanes through a fixed codimension-two subspace. For equality, the p hyperplanes other than a chosen first one must partition its complement; their pair intersections are therefore inside the first one, forcing the common codimension-two pencil. All characters of B extend to A over C (finite abelian character restriction is onto), so this construction is realized in the original group. The covering lemma is classical finite geometry; the result packages the exact dimension threshold for these paired-character orthogonal representations.

Thus the familiar A=(Z/4)^2 reaches dimension six because B≅F2². For A=(Z/p)^r with p odd,r≥2, dimension 2(p+1) is sharp, with a pencil of projective character lines. No claim here about the global minimum over all nonabelian groups.

## 3. The triangle→pentagon transition is a literal binary matroid phenomenon

For A=(Z/4)^r, the character labels mod4 reduce to nonzero square labels v∈F2^r for every non-self-dual pair. Let S be the distinct set of these labels.

Elementwise-conjugacy obstruction iff the equations v·b=1 for all v∈S have no solution b∈F2^r. By linear elimination this is iff some **odd** subset of S sums to zero. An inclusion-minimal violating subbank is exactly an odd matroid circuit: if an odd dependence had a proper even dependent subset, removing it gives a smaller odd dependence; any proper odd dependence already contradicts minimality. Conversely an odd circuit obstructs and every proper subset is independent and hence soluble. The first minimal bank has three labels; the next genuinely new one has five, e.g. e1,e2,e3,e4,e1+e2+e3+e4. It cannot be detected by any triangle subbank. This is the desired abstract 3→5 transition, now in a literal SO-code rather than numerical analogy.

For odd m with 3≤m≤r+1, the number of such named (unoriented, unordered) circuits in F2^r is

    C(r,m) = [Π_(j=0)^(m−2)(2^r−2^j)] / m!.

Proof: choose m−1 ordered independent columns, append their sum, and divide by m! (every choice/order of m−1 generators of that same circuit gives the same set). Each nonzero square label has 2^r lifts to character exponents mod4, paired by inversion, hence 2^(r−1) possible unordered character pairs. Distinct square labels cannot collide. Thus the number of split O-orbits giving irredundant odd-circuit SO-conjugacy *pairs* in dimension 2m is

    C(r,m) · 2^((r−1)m).

At r=2,m=3 this is exactly eight, independently explaining the published SO6 defect 276−268. At r=4,m=5 there are 168 square-label circuits and 5,505,024 such split pairs in SO10, none with a three-label obstructing subbank. These are labeled source-group homomorphisms, not additionally quotiented by Aut(A).

For completeness all dimension-2n **toral** homomorphism class counts for A=(Z/4)^r have a compact decomposition. There are u=2^r self-dual character labels and v=(4^r−2^r)/2 non-self-dual unordered pairs. The Weyl B_n (orthogonal) orbits are multisets of size n from u+v labels; W(D_n) (special orthogonal) splits precisely the multisets containing no self-dual label. Hence global orbit count is binom(u+v+n−1,n)+binom(v+n−1,n), and elementwise class count subtracts the number of multisets of non-self-dual labels whose square set contains an odd circuit. For r=2 this defect is exactly coefficient z^n of [ (1−z)^(-2)−1 ]³, since each of the three square labels has two lifts and all three must occur. At n=3, global=220+56=276, pointwise=268, as independently reported in XLVII; at n=4 the defect is 36. No extrapolation from D3 finite data is used.

## 4. How many simultaneous Pfaffian probes repair the loss?

Use the hyperbolic pairing Q and its adjoint operation *, so a skew-adjoint endomorphism X corresponds to an ordinary skew matrix QX in a fixed oriented basis. For chosen group elements a_1,...,a_k define the full *polynomial*

    P(t)=Pf(Q Σ_j t_j(ρ(a_j)−ρ(a_j)^*)).

The hyperbolic decomposition factors this polynomial, up to one fixed nonzero scalar/sign, into
```
Π_i Σ_j t_j(χ_i(a_j)−χ_i(a_j)^(-1)).
```
It is nonzero exactly when each square label is hit by at least one probe, i.e. not all probes lie in its kernel. Conjugating by an odd orthogonal reflection negates the polynomial; its nonzero value distinguishes the two global classes. This is the polarized Pfaffian repair from the published invariant theory, sharpened here with an exact query budget for all these abelian examples. It tests the *whole polynomial*, not only the squarefree t1⋯tn coefficient used in the published 3-probe example.

For A=(Z/4)^r the k reduced probe rows define a linear map f:F2^r→F2^k. The polynomial is nonzero iff ker f misses S. The least k is precisely the critical subspace codimension

    τ(S)=r−max{dim W: W⊆F2^r, W∩S=∅}.

For an odd circuit, τ=2: one probe cannot work (odd dependence); assign two-bit nonzero images (10,01,11) to three circuit labels and identical nonzero images in pairs to the rest. Their XOR is zero, the only dependence of the circuit, so this defines the desired linear map. For S=all nonzero labels, τ=r, and no uniformly bounded arity of such group-element probes suffices in this family.

For any finite S of rank s, inclusion-exclusion gives the number of successful ordered k-probe tuples in A:

    2^(rk) Σ_(J⊆S) (2^k)^(r−rank(J))
                   · (-1)^|J|
      = 2^(rk+k(r−s)) χ_M(2^k),

where χ_M is the ordinary characteristic polynomial of the represented binary matroid M. This is a literal query-complexity/transport identity: proper subbank rank data determine the nonvanishing probability, not the individual orientation sign. For an odd circuit of size m, the character sum (or Pascal inclusion-exclusion) gives χ_M(q)=((q−1)^m−(q−1))/q with q=2^k. At SO6/r2/k2 there are 96 successful ordered pairs out of 256; at k3, 2688 out of 4096 for the **full polynomial**. The published 768 nonzero polarized squarefree coefficients are a different observable and are not contradicted. A deterministic two-probe witness is easy: take any pair of independent reduced labels dual to two circuit basis columns. Once the full polynomial is nonzero, a scalar grid of n+1 values per variable supplies a nonzero evaluation, by the elementary degree bound.

## 5. A semisimple-group extension of the polynomial detector

The same existence mechanism holds for any completely reducible finite-dimensional complex orthogonal representation, not just abelian ones. Decompose into isotypic summands of irreducibles W. The full matrix algebra spanned by ρ(Γ) is ⊕ End(W)⊗I_(multiplicity) (finite-dimensional semisimple density). Its adjoint exchanges nonselfdual blocks; on an orthogonal-type W it acts by the symmetric-form adjoint, and on a symplectic-type W by the alternating-form adjoint.

An O orbit splits into two SO orbits precisely if every orthogonal-type irreducible appearing has EVEN dimension: each orthogonal multiplicity-factor reflection acts with determinant (−1)^dim W, symplectic factors have determinant +1, nonselfdual paired factors have determinant +1. In the split case the skew-adjoint part of the spanned algebra contains an invertible element: choose an invertible skew endomorphism on each even-dimensional symmetric W, a symplectic diagonal skew-adjoint matrix with ±1 eigenvalues on alternating W, and I/−I on paired nonselfdual blocks. Conversely an odd-dimensional symmetric W forbids invertibility of its skew-adjoint endomorphism. Every skew-adjoint element of the spanned algebra is a linear combination of ρ(g)−ρ(g)^*, by anti-symmetrization in characteristic zero. Thus a finite polarized Pfaffian bank detects exactly the split-orientation ambiguity once the common orthogonal character is known, irrespective of the number of generators. This is a direct algebra proof of the orientation part, not a proof of a full general reductive occurrence theorem.

## 6. Replay and historical connections

Direct exact small checks: r=2,m=3 gives 220 ordinary multiset classes and 56 split additions, exactly 276 global, 268 elementwise; all 16 reduced two-row pairs give six hits, lifting to 96 actual ordered pairs. Exhaustive enumeration of five-element subsets of the 15 nonzero four-bit vectors gives exactly 168 minimal odd circuits (no proper dependence); each has eight lift-pair choices per label, giving 5,505,024. These independent checks validate the formulas, not substitute for the algebraic proofs.

Three archive lenses:
- [Grassmann transvection mixed-norm circuit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/grassmann_transvection_circuit_mixed_norm_matroid_gap_20261214.md): all proper subbanks miss one circuit, while a two-dimensional mixed read detects it; here an odd circuit is precisely the missing SO orientation dependence.
- [Binary voltage hyperplane/matroid oracle](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lovasz_binary_voltage_hyperplane_extreme_and_matroid_oracle_20261210.md): named hyperplane avoidance is the exact rank object, rather than a scalar count of edges.
- [Perfect symplectic integral gluing with identical word data](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/shannon_symplectic_integral_gluing_same_words_hidden_square_20261211.md): closed-word equality does not recover an integral marked lattice, even after the rational conjugacy issue has been repaired. The present counterexample is a different failure at the rational-group level.

The owner proposed leveraging the major gln results rather than merely repeating headlines. The safe new bridge is the exact coherent-conjugacy/finite-query classification above, separating scalar trace transfer, orientation repair, integral gluing and automorphic occurrence. It neither assumes nor proves any unverified claimed major conjecture, nor establishes BSD, Collatz or Gilbreath.

## 7. The GL7-to-GL35 monodromy register, not just a scalar pole

The source's weight-monodromy step admits an explicit reusable algebraic refinement. Assume a Weil–Deligne representation has a monodromy filtration M centered at zero, with N lowering by two and N^j:gr_j M→gr_(−j) M an isomorphism for j≥0, and all Frobenius eigenvalues on gr_j M have modulus q^(j/2) in the geometric normalization. Then ker N lies in M_0: for a vector in ker N take its highest nonzero filtered grade j, and if j>0 the injection of N on gr_j (a consequence of the isomorphism N^j) is contradicted. Consequently the eigenvalues on (ker N)^I have modulus at most one, and the finite local Euler factor is holomorphic and nonzero in Re(s)>0. This is a linear-algebra deduction from purity, not a proof of weight-monodromy itself.

This is compatible with exterior powers: the associated graded is a direct sum of sl2 strings, with weights d−1,d−3,…,−d+1 for a Jordan block of length d. The hard-Lefschetz property persists under tensor powers by sl2 decomposition in characteristic zero. Alternating or symmetric projectors commute with the diagonal sl2 action, so the exterior/symmetric power inherits the centered monodromy filtration and the required weight pattern. With pure Frobenius graded weights, tensor weights add and invariant summands keep their weight; in general central-weight w a degree-k exterior power has central-weight kw. The weight-zero case is stable under this operation. This explains concretely why the wedge cube GL35 finite places cannot cancel a pole at s=1 from an already-established GL35 L-function theorem.

On the irreducible seven-dimensional G2 branch, Katz's invariant-line lemma cited in §1 also shows **the invariant multiplicity in Λ³ is exactly one**, not merely at least one. If the asserted GL35 Tate-multiplicity/pole correspondence is mathematically faithful (and if completed factors at infinity are included, check their weight-zero normalization as well), this predicts a simple pole and the finite bad factors do not cancel it. The actual [Hundley–Liu, Theorem 1.0.2](https://ems.press/content/serial-article-files/32966#page=5) requires cuspidality of GL7, the partial exterior-cube pole at 1, and the local Satake inclusion in G2 almost everywhere. The G2-valued starting representation supplies the inclusion under the proposed GL7 dictionary. The known descent then supplies weak occurrence; our conjugacy argument applies at the appropriate irreducible coherent-parameter interface. No missing global GL input is proved by this reasoning.

There is also a finite *named Jordan transport table* at this precise dimension pair. The standard characteristic-zero G2 unipotent classes on seven sites have the five Jordan types listed by [Dettweiler–Reiter, Table 1](https://web.math.princeton.edu/~nmk/dettweilerg2.pdf#page=10). The following exterior-square and exterior-cube types follow by enumerating the weight multisets of these strings (notation d^a = a Jordan chains of length d):

| On V7 | On Λ² V7 (dim 21) | On Λ³ V7 (dim 35) | dim ker N on Λ³ | grade-zero part of ker N |
|---|---|---|---:|---:|
| 1^7 | 1^21 | 1^35 | 35 | 35 |
| 2²1³ | 3,2^6,1^6 | 3³,2^8,1^10 | 21 | 10 |
| 3,2² | 4²,3²,2²,1³ | 5,4²,3^4,2^4,1² | 13 | 2 |
| 3²,1 | 5,3^5,1 | 5³,3^5,1^5 | 13 | 5 |
| 7 | 11,7,3 | 13,9,7,5,1 | 5 | 1 |

For reproduction: for each Jordan size d append the d weights d−1,d−3,…,1−d; count all distinct-index two-subsets or three-subsets by their weight sum, producing multiplicities a_j. The number of irreducible strings of length j+1 is a_j−a_(j+2) for j≥0. The displayed table uses just 21 or 35 subsets per row and all displayed dimensions sum correctly. The two middle nontrivial rows have the SAME exterior-cube kernel size 13, but different zero-weight parts and different entire Jordan types. Thus the scalar local Euler degree (even in the inertia-trivial case) cannot identify the monodromy type; its full graded register can. Inertia invariants can only lower the actual Euler-factor degree, so the table by itself is not an inertia classification. The invariant G2 three-form ensures the grade-zero kernel has at least its one fixed direction. This literal 7→35 transport is related to the archived marked-Jordan and coherent gluing themes, not a new proof of the global GL premises.
