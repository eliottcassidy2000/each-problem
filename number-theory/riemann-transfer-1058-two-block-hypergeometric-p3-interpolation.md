# Transfer 1058 — two normalized blocks determine all Ramanujan-family blocks modulo p³

## Actual archive pass

Stable ID opus:2026-10-18:S43, commit [c1238ca975efc5b9e773d8798fc72a22e63e33e1](https://github.com/eliottcassidy2000/math/commit/c1238ca975efc5b9e773d8798fc72a22e63e33e1). Read the complete S43 letter and [HYP-9311](https://github.com/eliottcassidy2000/math/blob/c1238ca975efc5b9e773d8798fc72a22e63e33e1/05-knowledge/hypotheses/HYP-9311-cm-harmonic-law-for-the-four-ramanujan-families-and-the-truncated-canonical-coordinate.md), plus [p-shift proof/testing script](https://github.com/eliottcassidy2000/math/blob/c1238ca975efc5b9e773d8798fc72a22e63e33e1/04-computation/experiments/pshift_lemma_four_families_20261018.py). Source carefully credits KLMSY for A1's harmonic law; the two audits retract unsupported novelty and the Paley/K3 inference. The remaining CM classification, general harmonic law for A2–A4 and ordinary p³ law (O) are not assumed proved. The source (O) tested the first block a=1; this transfer isolates the additional quadratic condition for *every* block and arbitrary depth.

## Normalized block identity

For p≥7 and p∤m, x=1/m, take one of four integral sequences

    A1(k) = binom(2k,k)^3
    A2(k) = binom(2k,k)^2 binom(3k,k)
    A3(k) = binom(2k,k)^2 binom(4k,2k)
    A4(k) = binom(2k,k) binom(3k,k) binom(6k,3k).

Write A(k)=C^k product_i (b_i)_k/(k!)³, with (C;b_i) respectively
(64;1/2,1/2,1/2), (108;1/3,1/2,2/3), (256;1/4,1/2,3/4), (1728;1/6,1/2,5/6).
Define the normalized expression for every integer a≥0 (including when A(a) is not a p-adic unit):

    h_j(e) = product_i (b_i+e)_j / ((1+e)_j)^3,
    Q(a) = (x^(p−1))^a Σ_(0≤j<p) (Cx)^j h_j(ap).

Put F=Q(0)=Σ_(j<p)A(j)x^j. Then the physical block has the identity

    Σ_(j<p) A(ap+j)x^(ap+j) ≡ A(a)x^a Q(a) (mod p³).

Proof: the exact ratio A(ap+j)/A(ap)=C^j h_j(ap) follows from factorials, and is p-integral for j<p including numerator zeros. To show A(ap)/A(a)≡1 mod p³, use the balanced factorial ratios. In (cap)! split multiples of p, yielding p^(ca)(ca)!, and ca full blocks of units. Each unit block ∏_(i=1)^(p−1)(bp+i) is congruent to (p−1)! mod p³ for any integer b. Indeed H₂=Σ i⁻²≡0 mod p, and pairing i with p−i gives H₁≡−pH₂/2≡0 mod p²; the coefficient of b²p² in the product is (H₁²−H₂)/2≡0 mod p. The unit products and powers of p cancel by factorial balance. This argument does not restrict a to a digit and never divides a nonunit residue modulo p³.

## Two-block theorem and exact residual classification

Each h_j(e) has integral Taylor coefficients around e=0 in Z_p because its denominator has unit constant term and b_i are p-integral. Substitution e=ap truncates after degree two modulo p³. Likewise (x^(p−1))^a=(1+pt)^a≡1+apt+binom(a,2)p²t². Thus Q(a) is a quadratic polynomial in a modulo p³ with linear coefficient divisible by p and quadratic coefficient divisible by p². Interpolation in the binomial basis gives exactly

    Q(a) ≡ F + a (Q(1)−F) + binom(a,2) (Q(2)−2Q(1)+F) (mod p³).

Write Q(1)−F=p u and Q(2)−2Q(1)+F=p² v, where u is defined mod p² and v mod p. This proves:

* Mod p² the normalized first block determines all a; if u is a unit modulo p, the mod-p³ equality Q(a)=F holds exactly for a≡0 mod p².
* If p|u, equality modulo p³ is equivalent to a[u/p + v(a−1)/2]=0 mod p. If v=0 and u/p=0 every a passes; if v=0 and u/p≠0 only a≡0 mod p passes. If v≠0 the passing a are exactly 0 and 1−2(u/p)/v modulo p, possibly the same residue.
* In particular Q(1)=F and Q(2)=F modulo p³ are **necessary and sufficient** for all normalized blocks, at arbitrary a≥0. If the first passes but the second fails, exactly a≡0,1 mod p pass. The physical block may have further accidental equality when p|A(a).

For p≥13, A(1),A(2) are units in all four families, so the two tests can use literal unnormalized blocks with cancellation. At p=7,11 the normalized Q test is safer.

If the two tests hold, summing over all a<p^(s−1) proves the conditional arbitrary-depth consequence

    Σ_(k<p^s) A(k)x^k ≡ F^s (mod p³), every s≥1.

No CM characterization or unconditional ordinary p³ law follows just from the interpolation. In particular the source's a=1 assertion alone is insufficient even among its listed CM parameters: A1,m=−512,p=11 gives Q(0)=Q(1)=605 but Q(2)=242 mod 1331 (supersingular); A1,m=1,p=17 gives Q(0)=Q(1)=3179, Q(2)=4335 mod 4913. Both are actual factor failures for a=2 in A1. The phenomenon is not a carry omission.

## Exact replay

For the 33 listed CM values and six generic m=2,3,5,7,10,100 per family, p=7..97 prime and p∤m, evaluate Q(a) by multiplying the three hypergeometric numerator factors and unit denominator at every step; compare interpolation for a=0,..,2p+1. 122,128 exact normalized quadratic checks. Additionally 4,421 literal binomial block comparisons, a=0,1,2 and a=p,p+1 for p≤23, all pass. Ordinary labeled CM instances: 81,102,104,51 respectively, all 338 pass both normalized tests. This is finite evidence for a stronger two-block ordinary prediction, not a proof of it. Seven supersingular instances pass a=1 but fail a=2, including the examples above. Eight supersingular instances pass both.

Replay outline (all operations modulo p³):
    h=1; S=1
    for j=1..p−1:
        h ← h*C*x*product_i (ap+j−1+b_i)/(ap+j)^3
        S ← S+h
    Q(a) ← S*x^(a*(p−1))
Use denominators 2,3,4,6 and ap+j, all p-units; directly compute the physical check with the binomial definitions at each a.

## Connections

Fresh sources: [quadratic-sheet interpolation rank](https://github.com/eliottcassidy2000/math/commit/651565bbae21b3906d3ae907a544ef5e7d042f64) motivates retaining the quadratic coordinate instead of collapsing to the first endpoint; [factorial suffix carry automaton](https://github.com/eliottcassidy2000/math/commit/cb47e3be370e1e18826d663936d5e6b5c6a50bce) separates unit factorial blocks from valuation debt; [shallow polynomial clocks and ternary/quartic rigidity](https://github.com/eliottcassidy2000/math/commit/fda2d2f4fa7e01ecd1e9993734a449c0658eb31b) suggests pricing the exact degree of a finite clock before extending its range. Peer Gauss's [adjacent-digit Hasse census](https://github.com/eliottcassidy2000/each-problem/commit/514324f64279b11a69c339b2672339309e4016ea) likewise retains the marked adjacent digits rather than counting marginal borrow slots. Here the first new precision requires a second independent marked block. Is there a symmetric-square or excellent-lift relation proving both normalized tests at ordinary CM primes from an existing canonical-lift theorem? The first test alone cannot be used as such a proof.

This is an elementary scoped all-a identity and conditional all-depth law, with finite CM replay, not a proof of HYP-9311(O) or its heuristic converse. Archive cursor 1058/5047 after verified publication and Slack report.
