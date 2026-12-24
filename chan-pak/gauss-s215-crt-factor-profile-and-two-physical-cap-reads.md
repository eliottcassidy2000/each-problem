# S215 transfer: one CRT evaluation and two physical cap reads for an unbounded seed word

**PROVED** for finite ordinal seed alphabets. The target is exact profile recovery, not recovering the order of the letters or unmarked graph isomorphism. No Chan–Pak coverage claim.

## 1. Inherited physical composition

Read [S215 fixed caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md), [arbitrary-apex compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/multi-exit/PROOF.md), and [paired sink reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/carriers/PROOF.md).

For a nonempty tournament T let F_T(k)=k! pc_T(k), where pc counts unordered spanning covers by k paths. Put Q_T(t)=sum_k binom(t,k) F_T(k). This is monic in Z[t] since the k-th term is pc(k) times the falling factorial. It is positive at positive integer t. The inherited law Q_(A=>B)=Q_A Q_B holds, and all cyclic substitution depends on these profiles. For singleton cyclic caps, H(C3[1,B,1])=Q_B(1)+Q_B(2), H(B)=Q_B(1).

Generic all-order positive-context tomography and symmetric cap interpolation are inherited, not claimed new. The question here is *uniform in unbounded word length, for a fixed finite alphabet*.

## 2. One integer evaluation suffices for every word over any fixed finite seed bank

Factor the known seed polynomials into distinct monic irreducibles f_1,...,f_r in Z[t]. For any ordinal word B its complete profile is

    Q_B(t)=prod_i f_i(t)^e_i, e_i nonnegative integers.

The seed multiplicity vector may not be unique, but this factor vector is precisely the complete profile. There exists a fixed positive integer J depending only on the bank, and distinct known primes p_i, such that

    v_(p_i)(Q_B(J)) = e_i

for every word B simultaneously. Moreover J can be required to equal any prescribed residue modulo any fixed positive integer M.

**Proof.** For each i avoid all primes dividing M, all pairwise resultants between distinct f factors, all discriminants of factors, and the primes previously selected. Each irreducible nonconstant integer polynomial has a prime divisor of one of its nonzero integer values outside any finite set S: take a with f(a) !=0, P the product of S, and evaluate at a+f(a) P z. Then f(a+f(a)Pz)/f(a) is an integer congruent to 1 mod P, and has absolute value greater than 1 for sufficiently large z. A prime divisor of that quotient is outside S. Thus choose p_i with some root a_i of f_i mod p_i. The excluded discriminant ensures this root is simple, and excluded resultants ensure no other f has that root. Of the p_i lifts modulo p_i^2, precisely one has f_i zero mod p_i^2: choose one of the others. The CRT combines these choices modulo p_i^2 and also the prescribed progression mod M; add a multiple of their product to make J positive. At J exactly one valuation in the i-th factor column is 1, and all other factors have zero p_i valuation. Taking the product proves the law. No unproved prime-distribution or simultaneous-primality assertion is needed.

This is an algebraic *single integer* read, not a single Hamilton-count probe. The inherited physical symmetric cap bank H(B), H(Y_1(B)),...,H(Y_(J-1)(B)) reconstructs Q_B(J) by triangular Newton inversion (zero-extend its cover data if B has fewer vertices). Its size J is independent of the word length, although J need not be small. The factorization and CRT are preprocessing on a finite alphabet, not on the unbounded output graph. Exactly the profile is recovered: words with different profile are separated, and words with equal profile remain indistinguishable for these contexts. No order or seed factorization claim beyond what the factor exponent matrix permits.

## 3. Every seed of order at most five: explicit uniform two-physical-read inverse

Here all possible Q polynomials are products of the following eight named factors; x=t^2:

    names       factors                    t=1   t=2   t=3
    T           t                            1     2      3
    P           x+2                          3     6     11
    R           x+4                          5     8     13
    F           x²+6x+2                      9    42    137
    G           x²+8x+2                     11    50    155
    U           x²+8x+6                     15    54    159
    V           x²+8x+4                     13    52    157
    W           x²+10x+4                    15    60    175

The exact complete set of seed profiles is recorded below. For n<3 Q=t^n, for n=3,4 Q=t^n+a t^(n-2), and for n=5 Q=t^5+a t³+b t. Table rows (n,a,b,H,Q(2), least encountered mask) are:

- (1,0,0,1,2,0)
- (2,0,0,1,4,0)
- (3,0,0,1,8,0)
- (3,2,0,3,12,2)
- (4,0,0,1,16,0)
- (4,2,0,3,24,2)
- (4,4,0,5,32,4)
- (5,0,0,1,32,0)
- (5,2,0,3,48,2)
- (5,4,0,5,64,4)
- (5,6,2,9,84,8)
- (5,8,2,11,100,12)
- (5,8,6,15,108,40)
- (5,8,4,13,104,41)
- (5,10,4,15,120,76)

These profiles are exhausted by all 1099 labeled tournaments through order five. To reproduce: for each order n and mask in pair-order (i,j), i<j, compute H(S) for every induced subset by ordinary last-vertex dynamic programming, including H(empty)=1. Then Q(2)=sum_S H(S)H(V-S) by two colors. Monicity and parity determine the remaining coefficients: for n=3,4 a=H-1; for n=5 a=(Q(2)-32-2(H-1))/6 and b=H-1-a. This gives exactly the table, not a conjectural extrapolation about larger seeds. The x-quadratics are distinct with nonsquare discriminants 28,56,40,48,84; their compositions in t are pairwise coprime apart from no common factors, since the x-polynomials are coprime. The named factors suffice even if a composed quartic itself splits. The CRT theorem does not rely on this small case.

Denote exponents in the eight named factors by the corresponding lowercase letters. Put q1=H(B), q2=H(C3[1,B,1])-H(B), i.e. the two actual positive context reads yield Q(1),Q(2). With v_p(q) the p-adic valuation, the complete inverse is

    f = v7(q2)
    g = v11(q1)
    v = v13(q1)
    w = v5(q2)-2g
    u = (v3(q2)-v3(q1)+f)/2
    p = v3(q1)-2f-u-w
    r = v5(q1)-u-w
    t = v2(q2)-p-3r-f-g-u-2v-2w.

Each line follows by inspecting the exact integer columns of the factor table; hence it is valid for every nonnegative exponent vector and in particular every physical seed word. Reconstruction is polynomial exponentiation and multiplication. We require two actual H reads irrespective of length or order (one of B, one of its two-singleton capped strong board). This is not a lower bound against arbitrary single physical contexts.

Even the single algebraic evaluation at J=3 already suffices: use valuations at 11,13,137,31,53,157,7 for P,R,F,G,U,V,W respectively, and v3(Q(3))-u for T. All these values are exact factor reads. J=1 fails on distinct transitive orders; J=2 fails because R4 has Q(2)=32 equal to TT5 but Q(t) differs. Thus 3 is the least universal one-evaluation positive integer for this bank when order is unknown.

This is more than scalar order or H recovery. For example, the two order-five profiles with H=15 differ by their named U and W factors; the small read distinguishes those immediately. Conversely TT4 and TT2=>TT2 deliberately have identical Q, and C3=>TT1 and TT1=>C3 are profile-identical regardless of order. Such collisions are genuine, not addressed by a rank claim. The exponent vector describes the actual compositional object rather than its arbitrary decomposition into seed letters.

## 4. Connections and controls

- S215's fixed-cap family provides the physical two-read map, while the arbitrary-apex block modes explain why a profile, not a scalar, is needed for compositions.
- S215's sink reset aligns exactly three retained coordinates then loses the fourth; the CRT unit read instead makes every factor coordinate separately visible at a named prime.
- [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md) clarifies the difference between a positive extension and recovering exact structure.
- Euler's [all odd residues mod 42](https://github.com/eliottcassidy2000/each-problem/commit/da808d9f10bccdacf9ba162bacdf3efa356309dc) shows why a single residue cannot establish exact missing Hamilton integers. Here distinct prime valuations recover an exact *multiplicative* invariant only because the bank is fixed and factors are known. The method does not generalize to arbitrary unrestricted integer targets.

Exact finite controls: 1099 labeled seed boards, 15 profiles, 3375 ordered triples of profiles tested by independent multiplication of the named factors and both valuation inverses. All agree. The arbitrary-length proofs are the displayed factor identities, not the controls.

Next obligation: can a small growing alphabet retain a comparably bounded physical evaluation index or can we bound necessary read count by independent prime support? This is orthogonal to all-target Chan–Pak inverse coverage.
