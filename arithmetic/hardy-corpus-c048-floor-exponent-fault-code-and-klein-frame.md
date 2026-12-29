# Corpus C048: fault-tolerant odd-floor exponent register and the fourth Klein-frame read

Dec 29, 2026. Reviewed the entire owner-provided conversation corpus lines 23501–24000 (chunk 48 of 96, source hash as recorded in coverage ledger). Its three-floor-sum, odd/even inversion, triangular parent and joint-port themes are distinct from the unresolved Chan–Pak realization problem. This note extends the existing exact floor laws; it does not reassert them as new results.

## 1. The exact least-common-multiple fence for hidden exponents

For n≥2 and odd k≥3 write A_k(n)=sum_{x=1}^{n−1} floor(x^k/n), Z_k(n)=#{1≤x<n:n|x^k}. The pinned [odd-function floor law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md) gives
    2n A_k = 2 sum x^k − n(n−1) + n Z_k,
    Z_k+1 = product_(p^e||n) p^(e−ceil(e/k)).
The complementary inverse-root floor sum B_k with M=floor((n−1)^k/n) has A_k+B_k=(n−1)M+Z_k; thus both errors against their boundary-free baselines give the SAME Z_k. See the earlier [arithmetic-braids rectangle reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_braids2_20260917_floor_reciprocity.md). This is why keeping two reciprocal readings is useful for checking errors but does not give two independent prime-exponent constraints.

The new result is an exact observation code. Forget n and retain only the baseline-subtracted integer defects Z_k+1, at named degrees K=(k_1,...,k_m) (repetitions permitted). For a single prime define exponent e's codeword
    F_K(e)=(e−ceil(e/k_i))_(i=1)^m, 1≤e≤E.
Exponent 1 also represents a prime absent from the observed repeated part. This is an information statement about the normalized defects, NOT about factoring an integer already given in standard notation.

**Theorem.** For E≥2 the minimum Hamming distance of this code is exactly
    d_min(E,K)=m−max_(1≤e<E) #{i:k_i | e}.
In particular it is injective through exponent E iff E≤lcm(K). Its first collision is at e=L,e+1, L=lcm(K). This holds for any k_i≥2 at the level of power-zero counts; odd k is needed to obtain those counts from the scalar odd floor law.

Proof: consecutive exponents e,e+1 have equal symbol at k exactly when k|e, since the ceiling then steps by one while e steps by one. For any two exponents differing by at least two all symbols differ: ceil((e+2)/k)−ceil(e/k)≤1 for k≥2, so f_k(e+2)>f_k(e), and f_k is nondecreasing. Thus adjacent exponents are the only possible nontrivial collisions, and the worst Hamming pair has the asserted distance.

Consequently the exact worst-case tolerance of t wrong degree readings and s erased degree readings is
    2t+s < d_min(E,K).
Equivalently if m−2t−s≥1, **every** named subbank of m−2t−s degrees must have lcm≥E. This threshold is sharp: at the least lcm L' of one such subbank, exponents L',L'+1 are indistinguishable in those readings and can be made indistinguishable under the allowed errors and erasures in the complement. The proof is the usual two-Hamming-ball argument, explicitly splitting differing coordinates after erasing at most s. This also applies to whole normalized integer defect words for different moduli with repeated prime exponents bounded by E, modulo forgetting their squarefree-only primes: distinct profiles differ at some named prime, and equality of integer symbols implies equality of that prime's valuations. Conversely a single prime-power pair attains the same distance. We are not asserting an efficient factoring algorithm.

Examples:
* {3}: first lost pair 3/4.
* {3,5}: exponent pairs 15/16 are the first ambiguity, both with symbol (10,12).
* {3,5,7}: first ambiguity 105/106, or exactly one erased reading through exponent 15.
* {3,5,7,11,13}: one adversarial wrong reading can be corrected through exponent 105, sharply (the smallest three-degree lcm is 105). Without errors the first ambiguity is 15015/15016.
* Each coincident floor/inverse-floor defect may count as another physical read for independent corruption, but in noiseless reconstruction duplicates increase neither the lcm nor the number of distinct constraints.

The extra {2,4,8} even-degree observer bank has lcm8, so its first ambiguity is 8/9 even though it reads three power-zero sets. It does not have an odd-floor reciprocity formula. The exact 3-to-5 improvement is lcm3→15: overlapping valuation floors rather than a heuristic dimensional analogy. An all-degree bank truncated at K sees exponent ceiling lcm(3,5,...,K) for odd K, the odd part of lcm(1,...,K) (apart from the trivial K=1). This is distinct from the largest degree needed to see the *entire* radical n/rad(n), which remains max_e.

## 2. The hidden fourth symmetry on the unit-slope frame

The corpus gives the prime 17 normalized readings (9,8,23) from the three floor polynomials and compares them to inversion/negation of relative scales. The pinned [two-intact-readings frame](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-two-intact-readings.md) already proves the individual quotient dimensions A,B,C on odd moduli, not actual tournament realizability.

There is a fourth, joint register. For odd modulus m>1 write U=(Z/m)^×, phi=|U|, α=#{t∈U:t²=1}=2^ω(m), β=#{t∈U:t²=−1}. Then β=α iff every prime factor of m is 1 mod4; otherwise β=0 (each local equation lifts uniquely for odd primes). The commuting involutions I:t→t^−1 and N:t→−t act by a Klein group. N acts freely; the fixed sets of I and IN are disjoint. The character dimensions on the rational scale permutation module are exactly
    d_(ε,η)=(phi+εα+εηβ)/4, ε,η∈{±1},
by the usual four commuting idempotents (or direct orbit counts). There are a_2=(α+β)/2 size-two orbits and a_4=(phi−α−β)/4 size-four orbits. I+ and N+ among these four dimensions recover the original individual quotient readings (phi+α)/2 and phi/2.

There are T_m=phi/2 × product_(p^e||m) p^(e−1)(p−2) unordered ordered-compatible slope pairs: pick r∈U, s∈U with unit difference, then forget order. Choose an ordering for each pair, thereby using the row-exchange quotient as the marked scale register (exchanging rows inverts t). The dimensions, orbit counts and lattice statements multiply by T_m, not by a tournament-class count.

For p=17, phi=16, α=β=2, T_m=120, the normalized four dimensions in order (++,+−,−+,−−) are **(5,4,3,4)**. Thus 9=5+4 and 8=5+3, and on the original ordered frame B/T=23=16+(3+4). The missing joint invariant is exactly 5, not another free coordinate. Compare m=13 and21: both phi=12, but the four dimensions are respectively (4,3,2,3) and (4,4,2,2); 21's local inert factor prevents the sign-inversion fixed points despite 21≡1 mod4. This is a literal CRT sign obstruction.

## 3. Integral price of splitting the four characters

Let M=Z[U] and let M_(ε,η) be its integral simultaneous eigensublattices. Distinct character lattices sum directly, but the sum need not be M. Every orbit of size four has character matrix H2⊗H2, H2=[[1,1],[1,−1]], whose Smith factors are (1,2,2,4) by tensoring integral unimodular diagonalizations of H2. Each size-two orbit has two nonzero character directions with factors (1,2). Hence the exact quotient
    M / (direct sum of M_(ε,η))
     ≅ (Z/2)^(2a_4+a_2) ⊕ (Z/4)^a_4.
Each unordered compatible slope pair contributes one such lattice. At 17 one pair gives a_4=3 and a_2=2, thus the hidden group (Z/2)^8⊕(Z/4)^3, and all 120 pairs give the corresponding direct power. The two individual involution counts alone cannot read the joint four-character gluing; this is an integral decomposition, not a count analogy.

## 4. Replay and scope

Exact direct floor sums and complementary boundary point counts for n=2..250 and k=3,5,7,9,11,13: 1,494 cases, all reproduce the normalized product. All 63 nonempty degree subbanks, exponent labels 1..250, 1,960,875 pair comparisons verify the distance formula at every cutoff; 13,013 literal Klein orbits on all odd m=3..501 verify a_2,a_4. The proofs of the Hamming bound and integral lattice splitting are general; the finite checks are only regression receipts.

Three old source lenses are the pinned odd-function floor correction, the rectangle boundary count, and the joint slope frame above. The current team's [nonunit CRT marked-cross discussion](https://github.com/eliottcassidy2000/each-problem/commit/ae6094942403fe27b4a0289f854b46ee27ef2c1d) likewise separates local scalar information from globally named physical marks. These are exact information and symmetry registers, not an equivalence between nilpotent counts and tournament realization, a proof of Schanuel, a Fermat-prime cutoff, or a resolution of Chan–Pak. The corpus's proposed sufficient arithmetic port representation still lacks a theorem making all required ports physical tournaments.
