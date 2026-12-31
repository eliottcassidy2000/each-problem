# Euler's conjecture: a simultaneous two-end exclusion with an elementary averaged wheel and one Linnik call

The positive-index assertion N=8n+3=a²+2p (n>=1, p prime) is open; N=3 itself is the unit exception. [Michel Hua, Euler's open problems, Problem 11](https://hexagonmath.org/pdf/2612.07130v2#page=5) lists it open. The supplied screenshots distinguish conditional exceptional-set estimates, almost-all assertions, and numerical evidence; none is a pointwise result. We do not regard those proof drafts as independently verified.

**Theorem.** There exist arbitrarily large actually representable N≡3 mod8 such that every prime-producing positive odd a lies at distance ≫ log N log log N both from the smallest odd root and from the largest odd root below sqrt N. In particular no uniform constant-width endpoint search can settle Euler. The proof below is an alternative to Hardy's triangular-index two-end construction (which has the extra restriction N=A²+2), and extends the low-end logarithmic proof and the subsequent one-end sieve developments. It uses no dimension-two sieve theorem and just one final application of Linnik, because the offset into the square bracket can vary. It is NOT a disproof of Euler or the screenshot's almost-all small-square assertion.

## Both physical ends of one square bracket

Write N=A²+8J+2, A odd, 0<=J<A/2. Hence A is the largest odd root below sqrt N. For the bottom roots a=2i+1 and the top roots A−2i (0<=i<K), the prime candidates are respectively
    (A²+8J+2−(2i+1)²)/2,
    4J+1+2i(A−i).
All are 1 mod4. The second formula is the exact backward-square chart, not the archived same-bracket doubling property. In fact the [original {2,3,11} prime-doubling theorem](https://github.com/eliottcassidy2000/math/blob/8085d6ee35dc634ae06d65e1ab9d6aff50cd254b/05-knowledge/results/decoder_prime_square_20260925.md#2-the-prime-statement-is-a-scale-theorem-with-an-exact-scope) never applies directly to an Euler prime: these three primes are all excluded by p≡1 mod4. The useful inheritance is the marked square-gap coordinate, not a privileged claim of primality.

## Averaged wheel simultaneously prices the two ends

Let y=floor(K/log K), for K large. For each odd prime l<=y choose independently uniform residues U_l,V_l modulo l, and set A≡U_l, N≡V_l² mod l, equivalently J≡(V_l²−U_l²−2)/8. A bottom candidate survives iff V_l² != (2i+1)². A top candidate survives iff V_l² != (U_l−2i)².

For any one top mark U_l−2i and V_l are independent uniform; exactly 2l−1 pairs have equal squares. Its expected survival is Π_{3<=l<=y}(1−1/l)² = O(1/log² y). For a bottom mark a, the survival probability is
    Π_{3<=l<=y}(1−2/l) · Π_{l|a, 3<=l<=y}(l−1)/(l−2).
The first product is O(1/log² y), using (1−2/l)<=(1−1/l)², and the elementary lower bound on the partial inverse Euler product by the harmonic sum up to y. The second product has bounded average over the K bottom marks: expand it as Σ_{d|a} g(d), where d is odd squarefree with primes<=y and g(d)=Π_{l|d}1/(l−2). The number of a=2i+1 divisible by d is at most K/d+1. Since d<=2K,
    (1/K)Σ_{i<K}Σ_{d|2i+1}g(d)
       <= 3 Σ_d g(d)/d
       = 3 Π_{l odd prime}(1+1/(l(l−2))) < infinity.
Therefore the expected TOTAL number of survivors of the two endpoint strips is O(K/log² K). A deterministic residue bank with at most that many survivors exists by averaging (and choosing the minimum number of survivors at each prime is also a deterministic conditional-expectation implementation).

Give each remaining mark its own unused prime l in (y,K] (PNT guarantees enough for large K). Choose A≡0 mod l, then choose N congruent to THAT marked square modulo l, and solve for J. CRT now assigns (A,J) modulo the same odd squarefree modulus W. Chebyshev's theta bound and the survivor count give
    log W <= O(y)+O(K/log² K)*log K = O(K/log K).
W grows to infinity. Every named bottom and top candidate has a named odd prime divisor. This is exactly the two-end joint bank, not two independently chosen A's. The multiplicity correction echoes the [session74 weighted bracket](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md): a zero-square has a single root, nonzero square two, and the rare zero-root cells cannot be priced as ordinary ones.

## Guarantee an actual interior prime, while preserving both blocked strips

Fix the CRT classes A0,J0 mod W. For each l|W, choose a residue of i avoiding the at most two roots of the top candidate polynomial modulo l; choose by CRT an index i0 in [W,2W). Since W>K for large K this is beyond the top strip. It makes the eventual prime candidate coprime to W.

Let R be the product of odd primes dividing i0 but not W. Choose J≡J0 mod W and J≡0 mod R, with WR<=J<2WR. If an odd prime divides both i0 and W, the survivor choice already guarantees 4J+1 nonzero modulo that prime. Consequently gcd(2i0,4J+1)=1. Also J>=W, so every candidate in the prescribed top strip exceeds its guard once A is large (including i=0).

Now choose Abar odd with Abar≡A0 mod W, i.e. a single class mod2W. Put C=4J+1−2i0², and seek the prime
    p=2i0 A+C ≡ 2i0 Abar+C mod 4Wi0.
This residue is a unit: primes dividing i0 are cleared by 4J+1, primes dividing W by the selected surviving residue, and p is odd. We may require A>8(W+i0+J) by replacing the prime modulus M=4Wi0 by a large enough power-of-two multiple M' and choosing a lift of the residue in its upper half. Choose M' >= 2(2i0·8(W+i0+J)+|C|+1) and at least 2M; the next power-of-two multiple is O(M+i0(W+i0+J)+|C|+1), polynomial in W. The least positive representative of the lifted class exceeds the required threshold. [Linnik's theorem](https://arxiv.org/abs/0906.2749) gives a prime p=O((M')^L) in this class for absolute constants; this is the ONE use of Linnik. Then A=(p−C)/(2i0) is a positive odd integer in the required CRT class above the threshold. N=A²+8J+2 is in the original bracket, has the exact representation
    N=(A−2i0)²+2p
with positive root (A−2i0)>0, and preserves every named composite candidate: for the low strip A≫K, and for the high strip J>=W, all candidates strictly exceed their assigned odd primes. All guards q<=K<W for large K. The chosen A and J are polynomial in W, so log N=O(log W)=O(K/log K). It follows K≫log N log log N on this unbounded family. Both endpoint strips of K roots have no representation while the interior has a certified one.

## Finite replay without the Linnik existence step

Deterministic greedy wheel (choose U_l,V_l minimizing surviving bottom+top marks), then separate residual primes, CRT, choose simple representatives A about 8W and J about W. For K=8,32,100,300,1000 the small-prime cutoffs were 3,9,21,52,144; remaining marks respectively 5,7,6,6,0; W decimal digits 6,12,16,29,55. Every named candidate in both strips verified to be larger than and divisible by its assigned guard, 2,880 comparisons. The K=8 exact example is A=2467465,J=329009,N=6088386158299. Full trial division independently finds positive odd root 99 with p=3044193074249, and from the top a=2467401 with p=159231749, verifying actual representability in this example. No numerical claim about all N through 10^12 is re-certified here.

Compare [level-11 prime-area ratio](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/level11_prime_area_2_3_11_20261204/README.md): the prime condition there is evaluated AFTER the exact sum/difference factors, just as the guard condition here is evaluated after naming the root. The screenshots' conditional exceptional-set and class-number measures may aid finding a prime in the surviving interior, but they cannot imply that the least square is uniformly tiny. The outstanding proof problem remains the existence of a prime for every positive n, not just constructing some represented N with long composite prefixes.
