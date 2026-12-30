# Exact orientation-sensitive arity: SO6, Fano SO14, and the GL7 exterior-cube gate

Read-only source audit: [constantterm/gln pinned 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451), especially [Challenge.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L37658-L37682). The pinned file contains 37,780 lines and 516 lines containing the token sorry. Its named functoriality_all_representations and weight_monodromy_theorem declarations end in sorry. They are formalized assertions, not verified proofs of general GL functoriality or weight-monodromy. No outside repository is modified.

Primary sources: [Hundley–Liu, JEMS 25 (2023), 4395–4458](https://doi.org/10.4171/JEMS/1282), [Chenevier, Documenta Math. 24 (2019), 95–161](https://ems.press/journals/dm/articles/8965606), [Weidner, Pseudocharacters of Homomorphisms into Classical Groups, Lemma 23](https://mattweidner.com/assets/pdf/pseudocharacters_revised_2_public.pdf#page=20), [Yu, Acceptable Compact Lie Groups](https://arxiv.org/abs/1806.06316). Weidner's explicit SO6 example on (Z/4)^2 is the starting point for the arity generalization below. This is an exact finite-group theorem, not a claim of a new automorphic descent.

## 1. Exact simultaneous-conjugacy arity for a family of orthogonal representations

Let Γ=(Z/4)^d, d≥1. For every nonzero binary vector u∈F₂^d (read its coordinates as 0 or1), form the real oriented two-plane on which x∈Γ acts by the rotation with complex eigencharacter

    χ_u(x)=i^(Σ_j u_j x_j).

Let ρ be the direct sum of these 2^d−1 oriented planes, so ρ:Γ→SO(2(2^d−1)). Fix an orientation-reversing orthogonal matrix R, e.g. a reflection in one coordinate, and put ρ'=RρR^(-1).

**Theorem.** For any k<d and any k elements x₁,...,x_k of Γ, the image tuples under ρ and ρ' are simultaneously SO-conjugate. But for the d coordinate generators they are not. This remains true after adding arbitrary duplicate planes of the listed types.

Proof. The reductions of k group elements modulo2 span a proper subspace of F₂^d. Choose a nonzero annihilator u. Then every χ_u(x_j) is ±1, so every matrix of the tuple is scalar on that plane. Reflection S in that plane commutes with the whole tuple and has determinant−1. Thus RS has determinant+1 and simultaneously conjugates all k matrices to their reflected counterpart. In particular every invariant of such an input tuple agrees, not just traces of individual elements.

For the full coordinate basis tuple, no character restricts to a selfdual character, since each u has a coordinate1 whose image is i. Distinct binary vectors give distinct characters up to inversion; duplicates merely increase their multiplicities. The orthogonal centralizer has determinant+1: in the real picture each nonreal isotypic class has unitary centralizer, whose real determinant is positive. Equivalently over C the bilinear form pairs the χ and χ^(-1) spaces, and a commuting orthogonal matrix has paired blocks A and A^(-t), of product determinant1. Thus a simultaneous special-orthogonal conjugator Q would make R^(-1)Q an orientation-reversing element of this centralizer, impossible. This proves exact separating arity d over R or C.

## 2. Optimal dimension tradeoff for all finite abelian split orthogonal orbits

Suppose any finite abelian pair of representations into SO(2m) belongs to one O(2m)-conjugacy orbit but two distinct SO(2m)-conjugacy orbits, over R or algebraically closed characteristic zero. There are m nonselfdual character planes counted with multiplicity: if a selfdual character occurred, a reflection on its nondegenerate isotypic space would commute with the entire representation, merging the two SO orbits.

A tuple distinguishes the two SO orbits iff its restrictions leave no globally nonselfdual plane selfdual on that tuple. In fact whenever a plane restricts to real scalar characters on the tuple, its reflection corrects orientation, whereas if none do, the character-pair centralizer argument above applies.

For each unhit plane χ, the set of h for which χ(h)=±1 is ker χ², a proper subgroup of Γ of relative size at most1/2. With k unhit planes, the average number still unhit after one uniformly chosen element is at most k/2, and the identity leaves all k unhit. For k>0 some element therefore leaves STRICTLY fewer than k/2, at most floor((k−1)/2). Repeating, after r choices the unhit count is at most max(0,floor((m+1)/2^r)−1). Thus at most

    floor(log₂(m+1))

tuple entries always suffice. This is sharp for every m≥1: set d=floor(log₂(m+1)), take the preceding binary family and duplicate any plane until there are m planes. The lower-arity invisibility is unchanged, and the basis tuple still separates. Therefore this is the exact optimal universal arity within finite abelian split O-orbits in dimension2m; no assertion is made for arbitrary nonabelian groups or inequivalent O-orbits.

## 3. Literal mixed Pfaffian register

Write J for the quarter-turn block [[0,1],[-1,0]], and choose a common orientation on all planes. At the coordinate generator e_j, the skew difference ρ(e_j)−ρ(e_j)^t has block 2u_j J. Thus

    Pf(Σ_j t_j(ρ(e_j)−ρ(e_j)^t))
      = 2^m ∏_(u planes, counting repeats) (Σ_j u_j t_j).

This polynomial is not zero, and the corresponding polynomial for ρ' is its negative because Pf(RAR^t)=det(R) Pf(A). Every lower-arity tuple polynomial agrees by simultaneous conjugacy. All ordinary trace-word data however agree even at full arity, since ρ and ρ' are globally O-conjugate, hence GL-conjugate. The additional information is specifically the oriented common conjugator, not a further ordinary trace of a longer word.

For d=2 the three planes have labels10,01,11 and the polynomial is 8 t₁t₂(t₁+t₂); this is the SO6 obstruction of Weidner's Lemma23 in a reordered block basis. For d=3 the seven planes are the seven nonzero binary vectors — the Fano point labels — and

    Pf = 128 t₁t₂t₃(t₁+t₂)(t₁+t₃)(t₂+t₃)(t₁+t₂+t₃).

Every one- and two-input invariant agrees, but this three-input polynomial separates. This example is in **SO14**, not the seven-dimensional standard representation of G2. The Fano incidence is an exact parity-space register; it does not identify these groups.

This generalizes a distinction in the user's tournament marked invariants: e.g. [the archived cospectral regular theta correction](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) requires named joint data rather than an unmarked spectrum. Here there is an even stronger and rigorously calibrated phenomenon: *all* lower-arity simultaneous conjugacy data can agree, even all trace words can agree, and only a sufficiently joint oriented Pfaffian separates. This is not itself a counterexample about tournament isomorphisms, where the permitted relabeling group is different.

## 4. Seven-dimensional G2 stability: a distinct concrete counterexample

Chenevier's Theorems C/D explicitly distinguish local characteristic-polynomial compatibility from a common G2 subgroup. Here is a direct marked-form calculation for his α-exception.

Take Γ=Z/4×Z/2 and the seven-dimensional real representation E whose complexification is the direct sum of every nontrivial complex character, denoted by its weight (a,b). Pair conjugate weights to form a real orthogonal representation; its determinant character is trivial because the sum of all seven weights is zero. Every element has one of the following spectra: identity all1, order2 eigenvalues (1³,−1⁴), or order4 eigenvalues (1,−1²,i²,−i²). These nonidentity spectra arise in the G2 standard torus {1,x,x^(-1),y,y^(-1),xy,(xy)^(-1)} at x=y=−1 or x=y=i. Thus every element has a characteristic polynomial compatible with G2.

The Γ-invariant alternating cubes on the dual weight basis are exactly the weight-zero triples, and there are five:

    {01,10,31}, {01,11,30}, {01,20,21},
    {10,11,21}, {21,30,31}.

In particular the weight (2,0) occurs in only one possible invariant triple. For any invariant alternating 3form φ, contraction by its one-dimensional weight vector e_20 is decomposable (or zero), hence its wedge square is zero. The canonical cubic metric-density of a 3form is

    b_φ(u,v)=(ι_u φ)∧(ι_v φ)∧φ   in Λ⁷E*.

It is Γ-invariant because the top exterior determinant is trivial. The weight(2,0) is selfdual and occurs only once, so invariance pairs it only with itself. But the decomposable-square calculation gives b_φ(e_20,e_20)=0. Thus e_20 is in the radical for EVERY invariant φ. No invariant form is stable/nondegenerate; consequently no common G2 reduction exists, even though the full five-dimensional invariant cube space is nonzero and every element is G2-compatible. This directly reconstructs one exception in Chenevier's classification with named cubic support, rather than treating a trace identity or an invariant line as a sufficient criterion.

## 5. Exact scope of the automorphic implication

Hundley–Liu Theorem1.0.2 has two hypotheses: the partial exterior-cube pole at s=1 for an irreducible cuspidal GL7 representation, and G2-compatible Satake parameters at almost all unramified places. Their result gives globally generic cuspidal G2 descent with the corresponding weak lift. Their paper explicitly states weakening the second hypothesis to self-contragredience as Conjecture1.0.3. Its companion descent module need not be cuspidal. It is therefore incorrect to use the pole alone as an already proved G2 descent theorem. Chenevier's theorem provides stronger group-theoretic implications only under its own monodromy/irreducibility hypotheses, with exceptions as above.

A valid noncancellation inference is **conditional**: if a GL35 exterior-cube transfer exists with an isobaric decomposition into unitary cuspidal standard GL factors, and contains an actual trivial GL1 summand, the partial L-function has a pole at1. Each trivial summand contributes a simple zeta pole and other unitary cuspidal factors are holomorphic nonzero there (the established standard nonvanishing theorem; see [Shahidi, On nonvanishing of L-functions](https://www.math.purdue.edu/~fshahidi/articles/Shahidi%20%5B1980%2C%203pp%5D---On%20nonvanishing%20of%20L-functions.pdf)). Thus there is no cancellation under those hypotheses. Neither a conjectural transfer declaration nor a bare invariant line in a local tensor proves these global isobaric hypotheses, and weight-monodromy by itself is not such a proof. Conversely even the existence of a fixed 3form must be supplemented by nondegeneracy to infer a G2 reduction, as the preceding finite example shows.

The finite arity theorem and degeneracy example are unconditional. No general exterior-cube automorphy, global analytic nonvanishing beyond the cited established setting, or weight-monodromy theorem is claimed from this note.
