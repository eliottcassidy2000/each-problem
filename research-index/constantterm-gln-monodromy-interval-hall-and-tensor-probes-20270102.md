# GLn source pass: marked monodromy intervals and exact subquotient Hall matching

## Actual source receipt

Read pinned constantterm/gln Challenge.lean [34161–34350](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34161-L34350), [34351–34500](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34351-L34500), [34501–34650](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34501-L34650), [34651–34760](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34651-L34760). Previous audit [through 34160](https://github.com/eliottcassidy2000/each-problem/commit/5ab3c309e33211ee08b406f75d61502f3d92b3d8). These lines include Rest.Hom conjugacy/composition/entries/weights; WeilDeligneOperations₂ pairs, direct sum, tensor, dual, twist, restriction, induction, composite, local commutation away from ell and above ell; SubquotientAt and InducedAt; LawsOfLifts Satake criteria, blocks, powers, branching, multidegrees and twisted/Asai transfer; Gq's physical local and infinity charts, twisted and sum laws, and paired duality signs.

Specifically the source's [IsWeilDeligneSubquotient and SubquotientAt](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34365-L34400) demand an actual invariant W, surjective restricted linear map to the target, and intertwining BOTH rho and N. A scalar trace, a global rank inequality or even a full ordinary Jordan form need not supply this. The following is an independent exact algebraic characterization of that local linear-algebra condition for Weil representations with semisimple underlying action. It does not establish SubquotientAt for actual geometric Galois representations or any automorphic transfer, and no Lean kernel replay is claimed.

## 1. The literal interval model

Let a finite graded vector space over a field have N of degree +1 (replace the grade sign if using the opposite norm-character convention), and finite support in integer grades. Every such model is a direct sum of intervals [a,b], one copy of the field at each grade a,...,b with N the identity between successive grades. Here and below copies are distinct even when intervals coincide.

An elementary graded Jordan proof: choose a homogeneous basis of ker N compatible with the nested homogeneous subspaces ker N intersect im N^j. For every basis socle first appearing in the difference at depth j, lift it homogeneously through N^j and use its chain of length j+1. The chains are independent: in a purported relation apply the maximum surviving number of N steps to select only chain terms reaching their socles at that number, whose basis coefficients must vanish; repeat. The chain lengths sum to the total dimension because dim(ker N intersect im N^j)=rank(N^j)−rank(N^(j+1)). Thus the chains are a basis. Uniqueness of the interval multiplicities follows from the graded ranks R_(a,b)=rank(N^(b-a):V_a→V_b), since
    multiplicity([a,b]) = R_(a,b)−R_(a-1,b)−R_(a,b+1)+R_(a-1,b+1),
taking absent grades as zero.

This applies to the unramified Frobenius-semisimple Weil–Deligne model over C: decompose Frobenius eigenvalues into orbits under multiplication by the non-root-of-unity residue-field norm, then N is a degree-one map in each orbit. It also applies to semisimple underlying Weil representations with finite inertia: decompose into irreducible isotypic spaces and group irreducibles into norm-twist orbits, which have no nonzero period (take determinants and use the infinite order of the norm). On each orbit choose the fixed twisted representation of one origin tensor a multiplicity space in every grade. By Schur's lemma, monodromy is identity on the corresponding irreducible factor times a degree-one map on multiplicity spaces. A Weil-invariant subspace decomposes in precisely the same fashion. For the usual Frobenius-semisimple finite-inertia case underlying semisimplicity follows directly: a power of Frobenius centralizes the finite inertia image; split on its eigenvalues, rescale Frobenius on each block so that this power is identity, and apply Maschke to the resulting finite group. Thus the interval statements act separately in each marked twist orbit.

## 2. Exact Hall subquotient criterion

**Theorem.** An interval bank A is a subquotient of an interval bank B in the graded category iff there exists an injection from the interval occurrences of A to those of B taking [a,b] to a distinct interval [c,d] with c≤a≤b≤d. In the Weil–Deligne formulation above, the matching must also preserve the underlying irreducible twist orbit.

Proof in two steps.

An injection of interval banks A→B exists iff each target interval can be matched to a different source with the SAME right endpoint and with source start no later than target start. Necessity: for every grade b and cutoff s≤b, the vectors at the right ends of A intervals ending at b with start≤s are independent in ker N at grade b and lie in im N^(b-s). Their images remain independent in the corresponding subspace of B. Its dimension counts exactly B intervals ending b and starting≤s. Hence all cumulative inequalities hold for each endpoint. Sort the intervals with that endpoint by increasing start: the inequalities supply an injective greedy match. Sufficiency is literal suffix inclusion into each matched interval.

Dually, an epimorphism B→A exists iff each A interval matches a distinct B interval with the SAME left endpoint and no smaller right endpoint: dualizing graded spaces and negating grades transforms epimorphisms to the preceding injections. Sufficiency is quotienting each matched source by its terminal suffix, killing all unmatched intervals.

If A is a quotient of invariant W⊆B, compose the two occurrence matchings to obtain the containment injection into B. Conversely given such containment, select the suffix [a,d] of each matched [c,d], take their direct sum W, and quotient each to [a,b]. Extend the linear quotient map arbitrarily from W to B, as permitted by the source condition (intertwining required only on W). This proves exactly the local subquotient condition in this model.

Thus a finite bipartite Hall matching, not just monotone ranks, decides the marked question. Every failed search has a Hall-deficient subset of target intervals. It suffices to check upward-closed subbanks of target occurrences under interval containment: enlarge a deficient subset by all target intervals containing some interval already selected; their source neighborhoods are contained in existing neighborhoods. Conversely this is a subset of the usual Hall tests. A maximum matching gives the exact number of additional long source bars required if unrestricted long bars on that orbit may be added, since each new bar can meet at most one new target demand.

## 3. Strong scalar aliases

Smallest simple obstruction: source [0,2] plus [1,1], target [0,0] plus [2,2]. Every grade dimension and every graded path rank of the target is at most the source's, and both have two Jordan blocks. But both target intervals need the SAME source interval [0,2]. Hall fails.

A stronger six-dimensional pair:
    A = [0,1], [1,3], [2,2]
    B = [0,2], [1,1], [2,3].
Both grade profiles are (1,2,2,1); both ungraded Jordan length multisets are (1,2,3); both start-grade multisets are {0,1,2}; both end-grade multisets are {1,2,3}. In particular they have the same underlying Frobenius characteristic polynomial, same ranks of all ungraded N powers, same ker N Euler factor, same dual ker N factor, and same unramified monodromy conductor rank. Nevertheless [0,2] is a subquotient of B (an actual summand), but not A. The required information is the pairing of the two grades of each physical chain, not more copies of either marginal.

This is a local linear algebra example, not an assertion that these WD parameters occur in a prescribed geometric compatible system.

## 4. Tensor-probe observer, exact stopping depth and an overly long blind probe

The source also requires tensor and local-factor compatibility. It gives a precise way to recover the paired interval data in characteristic zero from a controlled family of formal local probes.

Let J_r be a single interval [0,r−1]. The tensor monodromy is N⊗1+1⊗N. On an interval [a,b] of length ell=b−a+1 tensor J_r, its Jordan endpoints are b+r−1−i for i=0,...,min(ell,r)−1. This is the elementary sl2 tensor rule: equip each chain with the standard irreducible sl2 action of dimension ell or r with N raising; the character product telescopes into one irreducible of each dimension ell+r−1−2i, whose highest weight gives the stated total grade. Equivalently the ordinary weight generating functions multiply and subtraction from the highest end yields those strings.

Let K_r(X) be the Euler-factor endpoint polynomial for the tensor, shifted down by r−1, so a single source bar contributes
    X^b (1+X^(-1)+...+X^(-(min(ell,r)−1))).
Put K_0=0. Then
    X^(r−1)(K_r−K_(r−1)) = sum_(ell≥r) X^b.
Hence successive tensor probes recover the exact count of source bars of length at least r at each marked endpoint b. Taking another difference in r gives the full interval multiplicities. Through probe depth R, they recover precisely the endpoint-conditioned truncated length histogram (one final bin ell≥R). A genuine local L-factor encodes each of these endpoint multiplicities, since the norm-orbit eigenvalues are distinct; one orbit at a time suffices in the model.

The depth distinction is real. For any r≥2, take banks [0,r−1],[1,r] and [0,r],[1,r−1]. Same underlying graded dimensions, same first and last marginals, same K_j for every j<r; different K_r. At j≥r+1 they tie AGAIN, since every sufficiently long tensor probe simply gives the full grade polynomial, no longer the chain pairing. So a single huge tensor probe is not a substitute for the intervening marked lengths. If full underlying grade data are supplied already, they can replace the final long probe. This is an exact continuation bound for formal local tensor tests, not a claim about existence of arbitrary global automorphic probes.

## 5. Replays, archive comparisons and scope

Independent finite quiver replay over F2: all 302 interval multisets on four grades with total dimension≤5, 11,322 literal invariant graded submodules W, 103,392 nested invariant K⊆W, rank-inverted quotient interval assignments; all 91,204 source/target pairs agree exactly with the Hall criterion. This is a finite structural check of the characteristic-independent subquotient theorem, not a WD Frobenius check over F2. An independent graded tensor arrow-rank replay over F1009 confirms all 144 pairs of interval lengths 1..12 with the characteristic-zero endpoint formula. Characteristic-zero proof is supplied above; no assertion for arbitrary small characteristic tensor products.

Replay algorithm:
1. enumerate barcode count vectors over intervals [a,b] with 0≤a≤b<4 and weights b−a+1, total≤5.
2. For each grade j list the source occurrences containing j. Its vector space F2^d is indexed by binary coefficient masks; enumerate all subspaces starting at {0} and adjoining v by W union (W xor v).
3. Grade arrow sends each basis occurrence to the same occurrence's next grade when present, else zero. Retain tuples W satisfying every arrow inclusion. For every ordered pair W,K with K_j⊆W_j, compute rank from a to b as dim(N^(b−a)W_a+K_b)−dim K_b. Apply four-term rank inversion above and record barcode. Compare with ordinary augmenting-path matching for each of the 302 possible target banks.
4. Tensor replay: for lengths a,b, degree d basis consists of (i,j) with 0≤i<a, 0≤j<b, i+j=d. Arrow entries are 1 when (i,j) goes to (i+1,j) or (i,j+1), else zero. Eliminate each arrow modulo 1009 and record its nullity at d; predicted endpoints are a+b−2−i (0≤i<min(a,b)).

Three actual archive lenses: [literal B1 subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) emphasizes the actual inclusion rather than an accidental low-dimensional span; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) likewise requires joint pairs; [Frobenius rank versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) distinguishes real or field rank from marked realization. Hadamard's [finite place refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798869205766259) preserves equal-mass splitting only on the actual named fibers, a complementary example: here losing the twist orbit or the paired endpoint changes the local question. The previous [S33 module context budget](https://github.com/eliottcassidy2000/each-problem/commit/54f85263946b251f3bafb84ae2aa8e750a153c4b) is an exact finite combinatorial analogue of the tensor length register.

Next source range begins at 34761. A separate integral problem remains: if a Weil–Deligne lattice is fixed, interval occurrence matching over C does not guarantee that its embeddings and quotients preserve a particular integral lattice. Neither this local matching proof nor a finite quiver replay verifies the source's arithmetic reciprocity hypotheses or Langlands conjectures.
