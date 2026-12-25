# Transfer 414 — Exact signed-residue universality cutoff and adjacent-position modulus

Source [Opus S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3). The archive conjectures universality of S modulo 2^(n-1) at n=3,5,7,11,19,... using the binary weight of n-3; it also asks about pointwise adjacent-position universality. Both have exact corrections.

## Universality holds only through odd order seven

Put n=2m-1, W0=S/2^(n-1). Our [sharp tangent valuation](https://github.com/eliottcassidy2000/each-problem/commit/6e1afae6a4a7ac04f0a700f8368d5b4b3a148671) and [strong cyclic-suspension steering](https://github.com/eliottcassidy2000/each-problem/commit/f81554c7a847c0248886e9887b56465d0d598010) give for m=2^a+s (0<s<2^a):
  2^(a-1)W0 = c_(2s+1) + 1[s=2^(a-1)] mod2.
For a>=2, choose strong suspensions with opposite parity of this cycle count; their W0 values differ by a number of valuation 1-a<0, so their residues S mod 2^(n-1) differ.

For Mersenne m=2^a, the next tangent valuation shell yields the sharper law
  2^a W0 = U_m + 4 c_(2^a+1) mod8, U_j=2^v2(j) tanh^(2j-1)(0)/2^(2j-2) odd integer.
Indeed each nonempty pack with k cycles and residual j<m contributes 2^(a+k-v2(j)) U_j; only k=1, j=2^(a-1) can survive mod8, with factor4. For a>=3 the same suspension construction steers c_(2^a+1) parity: the requested cycle length is at most n-2, so the founder can be transitive or contain a single-return core of this length. Opposite parities give W0 difference of valuation 2-a<0. For a<=2 the previously proved mod4 law 2^aW0=U_m mod4 fixes the entire fractional part. For m=3 (n=5) W0 is always integral. Thus:
  S mod 2^(n-1) is universal among odd-order tournaments iff n in {1,3,5,7}.
It is universal zero at every even order, by reversal. The nonuniversal orders already have strong witness pairs.

Concrete strong suspensions (founder transitive vs one extreme-return core on l old vertices):
- n=9,l=3: S=5760 vs 4608, residues 128 vs 0 mod256.
- n=11,l=5: S=-290304 vs -156672, residues 512 vs 0 mod1024.
- n=15,l=9: S=-1724811264 vs -940419072, residues 14336 vs 6144 mod16384.
The n=11 pair decisively contradicts the archived power-of-two criterion; n=15 shows even Mersenne orders stop having universal *fractional residues*, despite universal nonvanishing/valuation.

## Exact pointwise adjacent-gap difference

Let D_J=sum over permutations prod_{j in J} A_(pi_j,pi_(j+1)), the archive's forward contact count for a fixed subset J of positions. Then 2^|J| D_J=sum_{I subset J} X_I with the signed-position characters from [Transfer 407](https://github.com/eliottcassidy2000/each-problem/commit/2d4ddd37bc040b3f4303a91bd46512f0bff06065). Every singleton character cancels; any selected subset of size three also cancels, because some run is odd. At selected size two, only two consecutive edges survive, and their signed sum is (n-3)! [8c3-2binom(n,3)] (six orders of the marked triple, sign sum +6 cyclic or -2 transitive).

For any |J|<=3, write a(J)=# pairs of consecutive selected positions. Then
 D_J=n!/2^|J| + a(J) (n-3)! [8c3-2binom(n,3)]/2^|J|.
In particular D_J differences at |J|=2 adjacent are exactly 2(n-3)! times triangle-count differences; at |J|=3 they are a(J)(n-3)! times such differences. A transitive order with one distance-two arc reversed has exactly one directed triangle, so the universal difference gcd is exactly the displayed factorial multiplier, including its odd prime factors. If a(J)=0 the value is universal identically.

The claimed pointwise modulus 2^(n-1-|J|) consequently fails for an adjacent pair as soon as binary digit sum s2(n-3)>1. At n=9 adjacent positions the exact difference for that one-triangle board against transitive is 2*6!=1440, not divisible by 2^6=64. This explains why checks at 5 and 7 passed. For |J|=3 with a(J)=1 the same criterion applies; if a(J)=2 it tolerates one extra binary digit. Summing over all J of each degree proves the observed D2,D3 linearity for every n: there are n-2 adjacent pairs, and every adjacent pair extends to n-3 triples.

Archive lenses: [Angle G handoff](https://github.com/eliottcassidy2000/math/commit/aacc2f94332b6ab4f081aa257057f9d221ec2c78), [tiling-vs-tournament complement correction](https://github.com/eliottcassidy2000/math/commit/51d1321d4f8682cbd3a3ce0583b4717750237e91), [exact-load off-line dichotomy](https://github.com/eliottcassidy2000/math/commit/479fe0abb5c2fd4b2e29bdac9547b7150b304f39). These distinguish an established bound from its sharp attainment, two different operations on arc signs, and a gap-specific count from a global congruence. Peer [the square-digit stabilizer divisibility bound](https://github.com/eliottcassidy2000/each-problem/commit/1d463de8ea6b6f7d9621a028b51781ef570916ce) controls a different source of divisibility: here a literal adjacent-position witness proves the greatest universally valid modulus.

No complete higher-order D_J congruence hierarchy is claimed.
