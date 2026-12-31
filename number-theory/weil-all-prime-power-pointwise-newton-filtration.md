# All prime-power pointwise Newton filtration (extension of Dec 22 prime-square result)
2026-12-31, transfer753. Source [all-period prime-square pointwise filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). No general irrationality, digit-frequency, or pi-approximation result.

**Theorem.** Let p be prime, s≥1, A any section of F_p in Z/p^s with zero lifted to zero. Count f:Z→A with f(0)=0 and Δ^(d+1) f=0. Every such word is periodic. For T=p^k≥p let N=T/p, D=T−N, K_s(T)=(s−1)D+N. Choose T the largest p-power ≥p with K_s(T)≤d, or T=1 if none. For T=1 the count is1; otherwise the exact total is
```
p^[min(T, d+1−(s−1)(T−T/p))−1].
```
The permitted periods divide T, exact period T first appears at degree K_s(T), and the full T-period alphabet bank saturates at degree sT−(s−1)T/p−1. This holds for every section, not just consecutive representatives. The prime-square formula is the s=2 case.

## Proof by weighted reduction
Use the variable x=Δ in the group ring (Z/p^s)[C_T], represented by x with (1+x)^T−1=0. The ring has unique monic normal forms of degree <T. For j=1,...,T−1 the binomial coefficient has valuation k−v_p(j). This follows from binom(T,j)=(T/j)binom(T−1,j−1), and the last p-adic factor is a unit by the base-p digits of T−1. In the relation x^T=−Σ binom(T,j)x^j give a term p^v x^j weight vD+j. The unique least weight on the right is T at j=N, coefficient p times a unit: valuation1 terms have j≥N with equality only there, while valuation≥2 terms have 2D+j>T since p≥2 and j>0. Thus every rewrite of x^T strictly raises weight except this one leading branch. Rewriting decreases x-degree and terminates. Terms of coefficient valuation≥s vanish.

Starting from x^K, K=K_s(T), the unique leading branch uses s−1 replacements and ends at a unit times p^(s−1)x^N. (For s=1 simply start at x^N.) Any other surviving normal-form term has weight>K. A term of valuation at most s−2 has weight at most (s−2)D+T−1=K−1. Therefore all other terms have valuation s−1 and degree >N. Even at coefficient cancellations the leading term survives uniquely. Consequently
```
x^K = p^(s−1) x^N U(x)  in (Z/p^s)[C_T], U(0) a unit mod p.
```
Modulo p the shift difference on the full period-T word space is one nilpotent Jordan block of size T: its cyclic regular-module representation is F_p[x]/x^T. Thus U is invertible there. For any R≥K, the equation Δ^R f=0 on the T-cycle is exactly Δ^(R−K+N) bar(f)=0 in F_p. This statement is about a fixed-period word and works regardless of how its residues were lifted.

For any f annihilated by Δ^(d+1), the Newton expansion over Z/p^s uses only binom(n,j), j≤d. Choose a p-power P so large that binom(P,j)=0 mod p^s for all 1≤j≤d; Vandermonde makes P a period, including negative n. If d<K_s(P), Δ^K f=0 implies its reduction has period dividing P/p (Δ^(P/p)=shift^(P/p)−I in char p), so uniqueness of the section forces the same smaller period for f. Descend until the selected T, or1. Conversely with period T and R=d+1, the formula above imposes precisely a Jordan-kernel of dimension min(T,R−(s−1)D) on its reduced word. The anchor removes one dimension; every residue word lifts uniquely and qualifies. At d=K_s(T) the dimension is N+1, strictly larger than the subspace of N-period words; by monotonicity exact period T persists. Saturation occurs precisely at R=sT−(s−1)N. If T=1 only the anchored constant remains. This proves all statements.

## 2000 and 80 as genuine CRT pointwise registers
For N=2^4·5^3=2000 take a CRT product of any 2-section mod16 and any 5-section mod125, a ten-value pointwise alphabet. The two projected words are independent by CRT and their anchored counts multiply; maximum possible period is the product of their maximal prime-power periods. (An arbitrary ten-element alphabet with correlated coordinate sections is not asserted to have the same count.)
- d=80: T_2=32,T_5=25, both saturated, count 2^31·5^24, maximum period 800.
- d=2000: T_2=512,T_5=625, both saturated, count 2^511·5^624, maximum period 320000.
For the analogous modulo80 (2^4·5) CRT-product alphabet at d=80: T_2=32,T_5=125, the latter kernel dimension81; count 2^31·5^80, maximum period4000. At a fixed d=80, reducing the modulus 2000→80 permits much larger 5-adic periods, whereas increasing d=80→2000 permits the 25-fold new 5-period and 16-fold new 2-period on the 2000 carrier. These are polynomial-difference registers, not the prior 80/2000 tribonacci periods or a Collatz density law.

## Exact replay
Exhaustive integer finite-difference replay for p=2,T=8; p=3,T=9; p=5,T=5; each s=1..6; two sections (canonical j and j+p(j²+1) mod p^s for j>0, zero anchored) checks every least-degree stratum. All 87,768 anchored word evaluations agree. For s=1 the sections coincide, counted as two test cases rather than different alphabets.

Prior ideas: [Lucas/Catalan valuation and Kummer](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8) supplies the exact binomial valuation; [997's second fresh ternary digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271) separates a new physical hole from a re-used radix; [hidden period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2) similarly retains an actual orbit rather than a denominator label. Peer [additive Smith precision of terrace products](https://github.com/eliottcassidy2000/each-problem/commit/c3740a76c8d4d68e90573de2f0a7ba720d993c96) counts accumulated valuations in a named transfer; the weight p^v x^j here is a different exact valuation filtration. It supplies an all-prime-power generalization of the Dec22 source and no assertion about its unrelated full T_d census.

Historical priority: the immediately following [Dec22 all-prime-power section count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md) already states this all-depth formula via Euler's degree shift. The weighted group-ring normal-form proof above is an independent derivation; the specific CRT calibration is an extension. No new priority claim for the count formula itself.
