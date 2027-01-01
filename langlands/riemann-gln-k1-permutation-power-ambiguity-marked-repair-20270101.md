# GLn source pass: permutation Euler values have an exact power ambiguity

**Status.** Independent elementary theorems below; no Lean compilation, no counterexample to the full anabelian reciprocity or L-object theorem. Source personally read: pinned [Challenge.lean 29551–30150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L29551-L30150), six hundred lines of the statement/comparator. The earlier ledger is [here](https://github.com/eliottcassidy2000/each-problem/blob/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b/research-index/constantterm-gln-audit-20261230.md). This does not imply that the corresponding proof modules have been located or replayed.

## Literal interfaces

- L29551–29674 defines the Frobenius polynomial, finite constituents, Hodge–Tate parts, profinite surface presentations with named generators/cusps, open levels, and the H1 layer via continuous additive maps annihilating cuspidal elements. The compatible polynomials at almost all places are a separate property.
- L29675–29805 defines fibre/cusp inertia and geometric curve recognition. Reciprocity separately requires equivalence of five properties, existence of layers over every open subgroup, density recognition, compatibility and forms.
- L29806–29939 defines good reduction, partial L-functions, entireness/regularity at 2, and Serre-factor data (note the inverse element in the characteristic-polynomial comparison). Entireness equivalence is an explicit predicate, not obtained from polynomial syntax.
- L29957–30065 gives the K1 presentation, finite free transfer resolution and the determinant-based HasValue interface. The completed group ring is the compatible system of finite quotient group rings; permutation at an open subgroup R acts on its coset set G/R.
- L30092–30150 defines IsLObject by K1 transfer along the extension projection, cusp factors and layer zeta values, plus HasLObject with *separate* existence/uniqueness, value and cyclotomic clauses. In particular determinant values alone are not stated as the defining uniqueness condition.

## 1. All finite coset permutation Euler polynomials see cyclic subgroups

For a finite group G, take g in G and the left permutation matrix P_R(g) on G/R for each subgroup R. Define E_R(g,T)=det(I-T P_R(g)) over a characteristic zero field. Then

    (E_R(g,T))_R = (E_R(h,T))_R
    iff <g> and <h> are conjugate subgroups of G.

Proof: on the regular coset set R=1, the polynomial is (1-T^o)^(|G|/o), where o=ord(g), so o is read exactly by its first nonconstant coefficient. For R=<g>, the trace of P_R(g) is positive, as R itself is fixed. Equality of the coefficient of T implies h fixes some coset, hence belongs to a conjugate of R. Equal orders force equality of their generated subgroups. Conversely if h is conjugate to g^u with gcd(u,o)=1, conjugation is a permutation similarity on each coset action, and taking a coprime power preserves every cycle length. Thus every E_R is equal.

In particular not even the complete finite coset bank distinguishes inverse generators of an odd cyclic subgroup. Without T, just taking the permutation determinant of g itself gives only a sign; for odd-order G *every* group element is invisible to this sign in every coset action. This is a literal odd/even difference, not an analogy about numerical coincidence.

## 2. A normalized K1-value collision

Let G=C_m, m>=3, A=Z_l[G] (the completed ring for finite G), and let g,h be distinct generators, e.g. h=g^(-1). In A[[T]] both 1-gT and 1-hT are units. Their K1 classes in the source's stable abelianized presentation differ: since the ring is commutative, ordinary determinant of matrices respects the defining multiplication and stabilization relations and sends their one-by-one classes to the two distinct units. Yet every coset determinant sends them to the same E_R. Their quotient therefore gives a nonidentity K1 element of constant term 1, with every permutation determinant equal to 1. No scalar normalization at T=0 removes the ambiguity.

This is a counterexample to reconstructing arbitrary K1 elements from those values, not to uniqueness restricted to IsTransfer/IsLObject. The latter includes a specific finite free resolution and compatibility, which the examples have not been shown to satisfy.

## 3. Exact repair for a named abelian tuple, still with one unavoidable scalar

Let G be finite abelian, written additively, and x=(x_1,...,x_k), y=(y_1,...,y_k) named tuples. Consider the stronger joint bank

    D_R(x;T_1,...,T_k)=det(I - sum_i T_i P_R(x_i)).

All subgroups R are physically named. Then equality of this entire bank is equivalent to

    y_i=u x_i for every i,

where u is a unit modulo the exponent of G (equivalently modulo the exponent of the generated subgroup).

**Proof.** In formal characteristic-zero series, expanding minus log det gives sum_{j>=1} tr((sum T_i P_R(x_i))^j)/j. As G is abelian, the coefficient at a nonzero multi-index a of total degree j is

    ((j-1)!/prod_i a_i!) [G:R] * 1{sum_i a_i x_i in R}.

The coefficient prefactor is nonzero. Negative exponents are unnecessary: reduce each coordinate mod exp(G). Thus the bank tells the actual cyclic subgroup generated by every integer linear combination, because membership in every subgroup determines that cyclic subgroup. In particular the regular test R=0 reads every relation and defines an isomorphism F:<x_i> -> <y_i> sending corresponding generators. Their subgroups coincide H, since individual cyclic subgroups coincide. Every z in H is a marked word, so <F(z)>=<z>.

A subgroup-preserving automorphism of a finite abelian group is scalar: decompose H into invariant cyclic summands generated by e_j with orders d_j dividing d_{j+1}. Preserving <e_j> means F(e_j)=u_j e_j with u_j a unit mod d_j. Preserving <e_j+e_r>, where d_r=exp(H), forces u_j=u_r mod d_j by comparing the two direct coordinates. Hence F is one scalar u_r. Reduction of units mod exp(G) onto units mod exp(H) is surjective by CRT and prime powers.

Conversely a unit scalar permutes every quotient G/R (it preserves R setwise), and conjugates all marked translations simultaneously. The determinant read is identical. In particular the exact residual ambiguity for a generating tuple is phi(exp(G)), even after all multivariate mixtures.

**Finite bank bound, supplied rank r.** For generating tuples, one need not query all subgroups: R=0 first supplies the word-relation isomorphism of G. Add r named cyclic-coordinate summands and r-1 cyclic subgroups generated by e_j+e_r. Membership of every word in each selected R means F preserves R; the above proof then forces scalar. At most 2r coset polynomials suffice (only the regular test for r=1). For all these membership tests, coefficients of total degree <=k(exp(G)-1) suffice by exponent reduction. This is a finite observer bound, not a bound on the Galois representation or a claim that the source supplies these marked mixtures.

A **single faithful character** on cyclic G would remove the scalar ambiguity: the coefficient of T_i in the character-valued determinant is -chi(x_i), identifying each actual x_i. For an arbitrary finite abelian G, r generating dual characters suffice; fewer one-dimensional characters cannot have trivial common kernel when a prime-primary rank is r. These read actual phase rather than only quotient orbit occupancy.

## Exact replay

For every C_a x C_b with 1<=a<=8, a<=b<=12 and a|b (31 groups), enumerate all 24,222 ordered marked pairs. For each pair enumerate all b^2 coefficients (i,j) modulo b, form the cyclic subgroup of ix+jy as a sorted set of residue pairs, and use the entire ordered list as signature. Compare the partition to the independently computed minimum lexicographic simultaneous unit-scalar orbit representative. Both implications checked. Result: 2,304,354 word comparisons, 7,208 classes, 17,014 repeated signatures. Includes nongenerating tuples and trivial factors. This verifies the finite group lemma, not the Lean statements.

## Three archive connections and a peer bridge

1. [Stationary Aut power shadows](https://github.com/eliottcassidy2000/math/commit/0412a1137e7813d7327db13783ca34e9cd9156b8): the characteristic p-power size filtration recovers Smith type and a mark orbit but not literal generator labels. Here the missing label is exactly the common unit scalar, even after every named cyclic subgroup is tested.
2. [Dark tournaments/sign representation](https://github.com/eliottcassidy2000/math/commit/0fddd2f2ac689d426a784b8238c4ab828cdc0432): its oriented-edge parity character is a distinct sign representation; both sign characters lose all odd-order action. The stronger Euler polynomial retains physical cycle lengths, yet still aliases generators. This does not assert the archived speculative metagraph claims.
3. [Heisenberg silent-selector stabilizers](https://github.com/eliottcassidy2000/math/commit/a866749151b03631f30cfc2fc4db0b01dffa83e2): central character labels distinguish matrix factors with identical coarse dimensions. This suggests replacing permutation-only determinants by character-marked values where arithmetic hypotheses permit.

Heraclitus's [Artin trace-word compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798776517238949) uses traces against a named basis of actual group matrices, not solely single-element traces. The present theorem explains the precise limitation if his transport pool is restricted to abelian coset permutation characters, even with mixed-word access. Can one formulate a minimal character-marked transfer bank for a nonabelian nilpotent group, retaining genuine conjugacy and not just conjugacy of cyclic subgroups?

Next comparator cursor: **30151**. No archive rotation advance from this separate hourly audit.