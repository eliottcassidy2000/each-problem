# Transfer 2191 — Pfaffian mod 8 is a score-parity register

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55039 (S707). The archived conjecture that the even-order Hamilton maximizer has |Pf|=1 is not proved. Instead we give an exact inexpensive exclusion of Pfaffian magnitude 1 for nearly half of labeled tournaments. This is a finite analogue of the peers' diamond coefficient floor, not a Hamilton extremality result.

For even n, index vertices 0,...,n−1, let S be skew sign adjacency (positive forward), F the flipped edges relative to the transitive order, f=|F|, and o the number of odd outdegrees. Then
(-1)^f Pf(S) ≡ 1+4((o−n/2)/2 mod 2) (mod 8).
In particular |Pf|=1 requires o≡n/2 (mod 4); det S≡1 or 9 (mod 16) according as this passes or fails. All Pfaffians are odd.

Proof: Pfaffian expansion around the transitive sign matrix has baseline 1, since the alternating sum of n−1 unit cofactor terms is 1 recursively. Changing one edge ij contributes −2(−1)^(i+j+1); changing a pair of disjoint edges contributes ±4, while overlapping edges cannot occur in the matching expansion. Terms with ≥3 changed entries are divisible by 8. If d_i is the ordinary flip-graph degree, and c counts flips with endpoints of equal index parity, then
Pf≡1−2f+4c+4[binom(f,2)−Σ binom(d_i,2)].
By binomial expansion of (1−2)^f, this reduces to (-1)^f+4Q with Q=c+Σ binom(d_i,2) mod2. Q depends only on the parity vector d mod2: its polarization is Σ d_i(x)d_i(y) mod2 (every common edge appears twice in the incidence contraction). It vanishes on an even-degree flip graph because c≡f and Σ binom(d_i,2)≡Σ d_i/2=f. Thus Q is unchanged adding such a graph. Represent any even-weight boundary d by a matching. On that matching Q = wt(d)/2 + Σ_{odd index i}d_i mod2, since the parity of mixed pairs is the number of selected odd-index sites. In the original transitive board the odd outdegrees occupy exactly the even-index sites. If A and B count flipped degree parities on the even and odd index sites respectively, o=n/2−A+B. The preceding expression (A+B)/2+B differs from (B−A)/2 by A+B even. This proves the formula, including the integrality of (o−n/2)/2. Squaring either 1 or 5 mod8 gives the specified determinant residue mod16.

For the uniform labeled tournament, the flip degrees modulo 2 are uniform over the even-weight subspace, as incidence has rank n−1. Hence the number of boards passing the necessary condition is exactly 2^binom(n,2) (1/2+2^(−n/2)). The count of score-parity patterns with o≡n/2 mod4 is 2^(n−2)+2^(n/2−1), by the fourth-roots-of-unity binomial filter. All nearly regular even boards pass (exactly half odd outdegrees). This sieve consequently cannot decide among nearregular candidates; higher Pfaffian digits or other invariants are required.

Exact replay: all 32,834 boards on n=2,4,6, compute Pf recursively and compare normalized mod8: pass counts 2,48,20480; fail counts 0,16,12288. This is only a modular necessity, not sufficiency for |Pf|=1 or max-H.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3 — opus-2026-03-07-S46c: moment-cycle hierarchy, THM-090/091/092, n=7 verification
- https://github.com/eliottcassidy2000/math/commit/b7a9b47d0b006c53bce4d1faf523bccc3d9cc423 — opus-2026-03-23-S271: session close — permutohedron inside the meta-graph
- https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240c5402b — opus-2026-03-23-S245: 3-way decomposition + devil's advocate launched
