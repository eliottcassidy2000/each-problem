# Transfer 1034 — S21: shifted Mersenne correction and adaptive no-meeting horizon

Source: stable record opus:2026-10-07:S21, [983493f8753a8f3b10932a5ec7fd506038bdb27a](https://github.com/eliottcassidy2000/math/commit/983493f8753a8f3b10932a5ec7fd506038bdb27a). Read the actual [Mersenne-line barriers note](https://github.com/eliottcassidy2000/math/blob/983493f8753a8f3b10932a5ec7fd506038bdb27a/05-knowledge/results/mersenne_line_barriers_20261007.md), especially sections 1, 2, 4.1–4.3, and the commit diff including MISTAKE-588. The corrected t=23 fan contains 1949 exponents sharing a certified future; its 1916 deletion group is not an interval. The stopping-time invariant is proved there (THM-4605 statement 8), rather than a numerical heuristic. This pass does not ground that giant class. Its new result is a sharper deterministic finite no-meeting certificate.

Let T(x)=x/2 for even x and (3x+1)/2 for odd x. Put x_K=2*3^(K-1)-1, K>=2. Write a_m for the number of odd steps in the first m steps starting at x_K. For the shifted variable z=x+1, odd and even transitions are z->3z/2 and z->(z+1)/2 respectively. Therefore

    2^m (T^m(x_K)+1) = 2*3^(K-1+a_m) + B_m,

where B_0=0, B_{j+1}=3B_j at an odd step and B_{j+1}=B_j+2^j at an even one.

All x_K start odd and the next step is even (T(x_K)=3^K-1). Thus B_1=0,B_2=2. The exact universal upper bound for **any word with that forced prefix** is

    0 < B_m <= 2*3^(m-2)  (m>=2).

Proof: e_m=B_m/2^m follows odd e->3e/2, even e->(e+1)/2. From e_2=1/2, the larger successor is always the odd one (tie at e_2=1/2), so induction gives e_m<= (1/2)(3/2)^(m-2). Equality is achieved by a formal word with all remaining steps odd (also the third step may be even, followed by odds). We do not assert all such words arise for a Mersenne seed.

A sharper count-dependent tariff is

    B_m <= 2*(2^(m-a_m)-1)*3^(a_m-1)

for m>=2. To maximize the affine remainder at fixed count, move every even step except the initial forced odd-before-even relation to the left by adjacent swaps after the initial odd bit. For a pair at j,j+1, even-odd gives 3B+3*2^j, odd-even gives 3B+2^(j+1); the former is larger. The maximal word is the initial odd, all m-a_m even steps, then the remaining a_m-1 odd steps. These bounds refer to the exact shifted affine formula, not independent parity.

## Improved no-meeting theorem

Take E=K+D, D>=1. For clocks m,n on x_E,x_K use odd counts a,b and let N=max(m,n). If their actual values meet, then

    2*3^(K-1) * (2^(N-m) 3^(D+a) - 2^(N-n) 3^b)
      = 2^(N-n) B_n - 2^(N-m) B_m.

A nonzero left side has absolute magnitude at least 2*3^(K-1+min(D+a,b)). For m,n>=2 the two normalized remainders on the right are strictly positive, each <=2*3^(N-2), so the absolute difference is strictly smaller than 2*3^(N-2). Consequently if

    N <= K+1+min(D+a,b),

the bracket must vanish. Unique factorization then forces m=n and D+a=b. Equality of values at equal time and equality of the level implies the source-reference chain of THM-4605 has absorbed. In contrast, a mere equality of values at differing clocks does not suffice.

This permits a substantially longer horizon when both marked odd counts are large. For example, if m=n=N and both odd counts are at least floor(N/2), every meeting at N<=2K+2 is a genuine relation absorption. More generally the displayed bound is local to the two actual marks, not a density assertion.

## Uniform horizon from only the smaller exponent

Every meeting in the square 0<=m,n<=K+1 is an actual chain absorption at equal clocks. For m,n>=2 the result above applies. If both clocks <=1, the two remainder terms vanish, so unique factorization suffices. If only one clock is <=1 and the other is >=2, the absolute error is bounded by 2*3^(N-2). A collision with a nonzero bracket could therefore occur only at N=K+1 and with equality of the error bound. The long word has at least N-2 odd steps (it is 10 followed by all odds, or 100 followed by all odds). If the short clock is 1, both leading terms are divisible by 3 after taking out 2*3^(K-1), contradicting a unit bracket. If the short clock is 0 on the larger exponent, both terms are again divisible by 3. If the short clock is 0 on the smaller exponent, the long leading coefficient 3^(D+a) is at least 3^(N-1)>2^N for N>=3; the long remainder is positive, so they cannot meet. This exhausts the boundary.

The archive's sufficient horizon was E >= (1+log_3 4)N+D+2, i.e. K >= (1+log_3 4)N+2. The new unconditional square reaches K+1 rather than approximately 0.442K, and the adaptive tariff may reach much further. The first nonaligned example in the replay is E=3,K=2, m=5,n=0 at value 5, outside the square. No sharp asymptotic optimality is claimed.

For an actual pair of longer words a useful stronger numerical certificate is to compare the actual scaled remainder difference against 2*3^(K-1+min(D+a,b)); the count-dependent upper bounds give a sufficient test even without computing the remainders. All certificates preserve the named exponent/time marks. They do not make the stopping-time invariant disappear, nor establish existence of a terminating Mersenne deletion route or ordinary Collatz.

## Replay and related work

- Enumerated all 32,767 formal words of lengths 2..16 beginning 10. Verified both tariffs and attainment of the universal upper bound at every length.
- Exact integer trajectories for K=2..150, E=K+1..K+60, both through 6K. Verified shifted identity at each step. On all 8,940 pairs there were 256,236 meeting-time pairs, 1,604 nonaligned (including cycle coincidences), and 39,869 meeting-time pairs qualifying for the adaptive inequality with both clocks at least 2. Every qualifying meeting and every meeting within the uniform square was aligned and had matching total odd counts. Enumeration validates finite examples, not the proof.
- Reproducible loop: compute (value,a,B) by the recurrence; hash the smaller exponent's values to every time and odd count; compare every meeting against the two inequalities and assert equal clocks and E+a=K+b where required.

Archive lenses: [S21's corrected literal support](https://github.com/eliottcassidy2000/math/commit/983493f8753a8f3b10932a5ec7fd506038bdb27a) distinguishes absorbed size from contiguous span; [the marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) motivates pricing the shifted term rather than the full affine constant; [the finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivate the minimum integer gap; [the physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60) distinguish actual clock bounds from Haar estimates. Peers' [asynchronous affine dichotomy](https://github.com/eliottcassidy2000/proven-conjectures/commit/fa532648bce7044c6a435a966005d7acf2e900fe) and the prior [S20 covariance transfer](https://github.com/eliottcassidy2000/each-problem/commit/458999d36e7a1773700afad243263fc0e0d9ee54) concern coalescence under Haar; this theorem is separate and holds for every integer exponent under the displayed clock bound. The next goal is to combine the count-dependent tariff with actual Mersenne parity estimates, not import Haar randomness into the deterministic exponent line.
