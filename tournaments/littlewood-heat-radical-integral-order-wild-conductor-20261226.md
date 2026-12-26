# Heat radical integral orders: exact tame and wild conductor (archive pass 885)

Source [Opus March 17 S91e](https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394). This continues [the preceding exact field result](https://github.com/eliottcassidy2000/each-problem/commit/1aacb9ca7cec747f19077ce84c6eb3f6ef3f79ef) and the [peer's complete local diagonal conductor classification](https://github.com/eliottcassidy2000/each-problem/commit/4f0590d5a11d984d004f7a76a57ffacf0ba5e798). Their "conductor" is the radical denominator; the new one below is the **ideal conductor of an integral order**, a different invariant.

## Theorem

Let n>=3, m=n(n-1)/2, D=m/gcd(m,2), a=2/gcd(m,2). On the unlabeled tournament flip chain let K(t)=Tr exp(-tT). For any rational prime p, set u=p^(1/D), L=Q_p(u), O=Z_p[u], and y=pK(log p)-1, interpreted using the positive real radical before embedding locally. Then Z_p[y] is a full order R in O. Write I=v_p([O:R]) (equivalently length of the finite Z_p-module O/R), e=v_p(D). Exactly

* D odd: 2I=(2a-1)(D-1);
* D even, p odd: 2I=D-1+p^e;
* D even, p=2: 2I=D+2^e-2.

The conductor ideal {x in O:xO subset R} is u^(2I) O. In particular tame p not dividing D has 2I=D if D even, and (2a-1)(D-1) if odd. Wild ramification adds an explicit prime-power charge, not an unbounded unspecified error.

For example the order-5 observer has D=5,a=1, index exponent 2 even at p=5; order 8 has D=14,a=1, index 7 at p=2 and 10 at p=7; order 9 has D=18, index 13 at p=3. The result concerns integral orders even though the rational field is unchanged.

## Proof

The flip eigenvalue on Walsh support of k edges is 1-2k/m. Write c_k for the dimension of the invariant Walsh subspace of that degree. The trace gives y=sum_{k>=1} c_k u^(ak). Here c_0=1, c_1=0, c_2=1, and c_3=1 for n>=4. Indeed an edge reversal in the stabilizer kills a single edge and disjoint edge components, the connected two-edge wedge has one surviving orbit, and among connected three-edge graphs the triangle and length-three path have an odd signed stabilizer while the three-star has none. At n=3 the three-star is unavailable, but D=3 is odd so the third coefficient is not needed.

The polynomial x^D-p is Eisenstein. In normalized v(p)=1, its root u has v(u)=1/D. The power basis has pairwise distinct fractional valuations, so O is its full valuation ring. Work in a splitting field, and compare y(zeta u)-y(u) for every nonidentity D-th root of unity zeta. Put w=v(zeta-1). For D odd, the first nonzero term, k=2, has valuation 2a/D+w, since gcd(2a,D)=1. All subsequent terms have strictly larger valuation: v(zeta^j-1)>=w for all positive integers j. Thus each difference is nonzero and its excess over v(zeta u-u) is (2a-1)/D.

For D even, a=1. Split zeta into its prime-to-p part eta and p-power part xi. If p odd and eta=1, k=2 has v=2/D+w since 2 is a p-unit, and later terms lose. If eta is neither 1 nor -1, k=2 again wins with v=2/D and w=0. When eta=-1, k=3 wins with v=3/D and w=0: the even k term pays either infinity or at least 1/[p^(e-1)(p-1)]>1/D, whereas all later odd terms have larger u-valuation. Exactly p^e roots have eta=-1. Hence the excess over v(zeta u-u) is 2/D on these p^e roots and 1/D on the rest.

For p=2, eta has odd order. If eta is nontrivial then k=2 wins as above. If eta=1, xi=zeta is a nonidentity 2-power root; k=3 wins with v=3/D+w because v(zeta^2-1)-w>=w>1/D (infinite at zeta=-1); further even powers cannot improve and further odd powers have larger u-valuation. There are 2^e-1 such roots. Excess is 2/D there and 1/D elsewhere. The valuation facts follow from the Eisenstein cyclotomic polynomial Phi_(p^r)(1+X) and the fact that taking a prime-to-p power preserves the distance from 1.

Thus all D conjugates of y are distinct (replace u by any conjugate in the same computation), so L=Q_p(y). In particular the global radical field is also generated. The discriminant difference is D times the sum of those excesses: every ordered conjugate pair occurs once, and all root ratios occur D times. Since discriminants of two bases differ by the square of the index determinant, this is 2I and gives the three formulas. This also proves the formula when p divides D, without assuming roots of unity are distinct mod p.

For the conductor, write f for the monic minimal polynomial of y and g=x^D-p. The trace duals are R^vee=f'(y)^(-1)R and O^vee=g'(u)^(-1)O. One direct proof is Lagrange interpolation: sum over roots of h(root)/f'(root) equals the degree D-1 coefficient of the remainder of h mod f, giving a unimodular anti-triangular pairing on the power basis. Then xO subset R iff xR^vee subset O^vee. Because 1 is in R subset O this is equivalent to x in (f'(y)/g'(u))O. The derivative valuation difference in uniformizer units is precisely D times the sum of pair excesses, i.e. 2I. This gives the claimed ideal exactly, not just an upper bound.

## Exact replay (48 determinants, all matched)

For n=3..10 and p in {2,3,5,7,11,13} I independently computed c_k by signed cycle Burnside over integer partitions of n. For a representative permutation, each orbit of unordered edges has length l and sign s from reversing the reference orientations; multiply (1+s z^l) over those orbits, weight by n!/z_partition, sum and divide by n!. Then reduce y in Z[u]/(u^D-p), make columns 1,y,...,y^(D-1), and calculate the determinant by exact BigInt fraction-free Bareiss elimination. Its p-valuation is I with no numerical eigenvalue estimates. Rows below are p in the given order:

- n=3, D=3: 3, 3, 3, 3, 3, 3
- n=4, D=3: 1, 1, 1, 1, 1, 1
- n=5, D=5: 2, 2, 2, 2, 2, 2
- n=6, D=15: 21, 21, 21, 21, 21, 21
- n=7, D=21: 30, 30, 30, 30, 30, 30
- n=8, D=14: 7, 7, 7, 10, 7, 7
- n=9, D=18: 9, 13, 9, 9, 9, 9
- n=10, D=45: 66, 66, 66, 66, 66, 66

Replay pseudocode:
```
for partition lambda of n:
    perm = disjoint consecutive cycles with those lengths
    F = 1
    for orbit of edges under perm:
        F *= (1 + sign(orbit) * z**length(orbit))
    c += (n! / centralizer(lambda)) * F
c /= n!
Y = sum(c[k] * u**(a*k) for k>=1) mod (u**D-p)
B = columns of powers Y**j mod (u**D-p), j=0..D-1
assert valuation_p(Bareiss_det(B)) == I
```

## Source audit and broader lenses

The source correctly observes countable dense log-algebraic times for the finite rational Laurent heat trace, but rational matrix entries alone do not imply rational eigenvalues; the cube Walsh restriction supplies them. A pure radical real field of degree 5 is not Galois over Q, and squarefreeness alone is not a proof that its literal power order is maximal. The exact local order computed here concerns pK, not K itself (K has p-adic valuation -1 by its unique extremal exponent). The archived blanket irrational exponent assertion is false at an individual q (e.g. 2^(log_2 3)=3); Gelfond-Schneider justifies the single algebraic-irrational perturbation with all remaining terms algebraic. We do not claim a general criterion for arbitrary mixtures of irrational exponents. The sum of squared conjugate magnitudes is a Fourier residue-bin sum and generally depends on the radius, not a constant. Neither a finite Laurent trace nor an analogy with an infinite theta series supplies a modular form theorem.

Three archived lenses, read as comparisons rather than logical transfers:
- [Fermat-line local valuation and discriminant layers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/fermat-line-exact-local-valuation-and-discriminant-layers.md): distinct valuation layers identify Eisenstein factors; here we price the actual power order rather than only its field.
- [Local Eisenstein index rectification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/absolute-shtuka-eisenstein-kernel-minimal-index-rectification.md): a marked module's index is distinct from its rational line; the conductor above is for the actual generated order.
- [Numerical semigroup conductor exclusion](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/conductor_ten_source_exclusion_20261020/CONDUCTOR_TEN_SOURCE_EXCLUSION.md): the conductor is a threshold for all higher values, not merely the first gap. No Keller or shtuka implication.

Next question: local diagonal reads have rational coefficient weights rather than global integer multiplicities. After a primitive integral normalization, can their first surviving degree and coefficient divisibility determine their order conductors? This differs from the just-closed radical field classification. No Chan-Pak, Pollock, or RH proof.