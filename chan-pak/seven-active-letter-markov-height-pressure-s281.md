# S281 — One-letter marked height pressure strengthens the seven-block scarcity bound

Transfer 493 of the frozen math chronology; source [S281 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/SYNTHESIS.md) and [selection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/selection/PROOF.md).

**Theorem (restricted physical alphabet).** The number of seven-active-letter programs with Hamilton count at most X is at most 451 X^(5/7). Thus the same congruence-complete language omits runs of Ω(X^(2/7)) consecutive odd integers in every sufficiently large [X,2X]. The worst least modular witness height is Ω(R(m)^(7/5)), where R(m)=m for m odd and m/2 otherwise. These strengthen the archive's exponent 4/5 and gap 1/5, without claiming a bound for all tournaments or the new two-flank corridor architectures.

## Proof
Use the archive's physical cone 0≤d≤A≤W<2A and the singleton packet (1,1,1). A letter transforms (A,W,d) into (h A+b W−d, a A+t W,A), with h,a,b,t as below. Counts are A. After a nonempty word ending in i, the growth under j is the ratio
`(h_j x + b_j y−1)/x`, where x=h_i+b_i r−s, y=a_i+t_i r, r=W/A∈[1,2], s=d/A∈[0,1] before i. Since x>0, this linear-fractional function attains its minimum on the four rectangle corners. This gives G_ij exactly; no assumption of independence between the two letters or of realizability of all corners is needed.

Set q_ij = ceil(10^6 G_ij^(−5/7)) (actual certified upper integer values below) and v a positive vector. The certificate checks each q_ij^7 * numerator(G_ij)^5 ≥ 10^42 * denominator(G_ij)^5, and each ∑_j q_ij v_j ≤ 997000 v_i. In particular the weighted sum of inverse-height powers of all one-letter extensions of a program is at most 0.997 of its current weight (A^(−5/7) v_i). Induction and geometric summation prove the claim for arbitrarily long physical programs.

First-letter counts are h_i+b_i−1. Their exact reciprocal powers are bounded by q0_i/10^6 using the same integer test; ∑q0_i v_i=10849051391. Since min v=8044, the sum of A^(−5/7) over every word (including empty) is at most 1+10849051391/(3000*8044)<451. Counting words with A≤X gives the promised bound, hence also bounds distinct values. In [X,2X] the odd targets not attained split into at most 451(2X)^(5/7)+1 runs, and Ω(X) targets remain; pigeonhole yields the gap. The R(m) admissible classes must have R(m) distinct witness counts below the largest least witness, so B(m)≥(R(m)/451)^(7/5). Congruence coverage itself is the inherited S281 theorem.

## Exact standalone replay (Python 3)
```python
from fractions import Fraction
L=[[3,3,3,4],[5,5,7,8],[5,7,5,8],[9,9,15,16],[9,11,11,16],[11,13,13,16],[9,15,9,16]]
Q=[[267551,160076,184372,96684,111139,97568,120562],[272696,164624,188601,99865,114296,100340,123622],[239398,141831,165572,85264,99209,87258,108527],[275359,167017,190804,101552,115957,101798,125224],[249092,148799,172588,89805,103928,91375,113262],[260254,156510,180364,94764,109049,95819,118383],[224211,132163,155362,79263,92801,81702,101964]]
v=[9630,9873,8598,10000,8987,9418,8044]
q0=[316764,180364,208161,106497,122069,106497,132163]
for i,(h,a,b,t) in enumerate(L):
    for j,(H,A,B,T) in enumerate(L):
        G=min(Fraction(H*(h+b*r-s)+B*(a+t*r)-1,h+b*r-s)
              for r in (1,2) for s in (0,1))
        assert Q[i][j]**7*G.numerator**5 >= 10**42*G.denominator**5
    assert sum(Q[i][j]*v[j] for j in range(7)) <= 997000*v[i]
    assert q0[i]**7*(h+b-1)**5>=10**42
assert 1+Fraction(sum(q0[i]*v[i] for i in range(7)),3000*min(v))<451
```
Independently replayed the 49 edge inequalities and 7 row sums using integer arithmetic; the initial weights and final constant also checked.

## Cross-archive roles
- [Markov joint-tail Perron phase](https://github.com/eliottcassidy2000/math/commit/b98c21bc2a5689a4d916aed34b5eea9a2645acb6): a retained final state can improve a scalar moment bound without introducing independence.
- [Euler projective Jacobian budget](https://github.com/eliottcassidy2000/math/commit/ec76bf90a1191cd7ee9e57072cff304b1ebea183): projective rather than absolute coordinates retain the relevant ratios; here the rectangle test is linear fractional, not an imported Jacobian theorem.
- [Weighted nonagon five 3-adic branches](https://github.com/eliottcassidy2000/math/commit/681871c671c20833b3ec416c65b0f09a2297f805): a named branch selects a sharper bound than controlling only a global valuation. Here the last letter selects a sharper height floor.
- Peer [two-flank parity/content image](https://github.com/eliottcassidy2000/each-problem/commit/9ef25a332d97633431d1bfeefd3cc0f035bb218f) gives exact congruences for a different carrier. Its CRT content does not pay our real-height debt; an analogous pressure bound would require an actual two-flank growth comparison.

Chan–Pak remains open. No general bound on all scalar corridors, Collatz or universal machines follows.
