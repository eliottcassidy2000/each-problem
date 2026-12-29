# Complete Erdős–Straus Vieta chart and exact maximum height for p≡3 mod4

Archive: https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8 (S90cw). Its Vieta factorization is correct for a chosen p-multiple pk, but the bound k≤p is not sufficient for a complete census. In particular, for p=7 the solution (2,15,210) contains exactly one p-multiple, 210=30p. No k≤7 discovers it.

For any n≥2, sorted positive solution a≤b≤c satisfies n/4<a≤3n/4. Put r=4a−n,N=na. Every solution corresponds bijectively to a divisor d of N² with 1≤d≤N, r|(d+N), r|(N²/d+N), and (d+N)/r≥a. Indeed (rb−N)(rc−N)=N² and both factors positive by the original positive remainder. Recover b,c by dividing after adding N. Conversely these tests imply exactly the original equation. No primality or arbitrary divisor-search cutoff is needed. The parameter a is marked smallest, so there is no duplication from permuting the three denominators.

For prime p≡3 mod4 (p≥3), the largest possible denominator in any sorted solution is exactly
Cmax=p(p+1)/4 · (p(p+1)/4+1).
Proof: r ranges from 1 to 2p, a=(p+r)/4. Since d≥1, c≤N(N+1)/r. As a function of r this is C/r+Br+constant, where C=p⁴/16+p²/4 and B=p²/16. It is convex on [1,2p] and achieves its maximum at an endpoint. The value at r=1 is at least the value at 2p because C/B=p²+4≥2p. At r=1 and d=1 both congruences hold, b=N+1≥a, and c=N(N+1). Thus the bound is sharp and the maximum is attained on the nearest-denominator chart; the same argument works for all n≡3 mod4.

Moreover for prime p≥7 in that class this extremal solution is missed by the archive's k≤p search: a<p, b≡1 modp, and c/p=a(pa+1)>p. This is an all-order omission result, not an empirical comparison of average counts. It also explains why enumerating only p-multiples below p² biases the comparison of split/inert cases. The exact maximum grows quartically, echoing the historical fourth-power resolution work, but is a height theorem rather than a proof of the unresolved ES conjecture.

Replay: p=7 gives N=14 and Cmax=210; p=11 gives N=33 and Cmax=1122; p=19 gives N=95 and Cmax=9120. These are independently recoverable from the original equation and are beyond the archived p² cutoff.
