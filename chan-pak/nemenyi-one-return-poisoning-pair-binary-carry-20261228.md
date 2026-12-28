# One-return inner module in D3(1,1,W)
Archive [S116n6](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5) treats the binary channel as fixed parity. We use the actual higher binary digits in the [poisoning-pair component](https://github.com/eliottcassidy2000/each-problem/commit/343ebc899c020bc144f746f12a9801eb1ba2809f).

Let W be a transitive order on n=m+2 vertices (m≥1) with just its first–last arc reversed. Every nontrivial directed cycle uses that one return; the remaining vertices on it appear in increasing order. Thus the number of odd cycles of size l (l≥3 odd) is binom(m,l−2), and two cycles are never disjoint. Rédei–Berge gives H(W)=1+2^m. Let S(W)=sum_{U subset W} H(U)H(W minus U). For the outer cyclic blowup D3(1,1,W), H_outer=H(W)+S(W), by splitting paths at the two singleton ports.

**Exact formulas**
    S(W)=2^(m+2)+2(3^m−1)
    H_outer=2·3^m+5·2^m−1.
Indeed the empty pack contributes 2^n. A named odd cycle of length l contributes 2^(n−l+2) to S: choose its shore, its original weight 2, and independently color each uncovered vertex. The odd part of the binomial expansion yields sum_{j odd} binom(m,j) 2^(m+2−j)=2(3^m−1). This is the higher-bit correction, not random curvature.

Relative to using W transitive, outer H changes by Δ=2^m+2(3^m−1). For m odd≥3, v2(Δ)=2, since 3^m−1≡2 mod4. For m even≥6, LTE gives v2(2(3^m−1))=3+v2(m)<m, so v2(Δ)=3+v2(m). Exceptions m=1,2,4 give 1,2,4 respectively. In particular with m=2^k≥8 the first differing bit rises exactly one level per doubling, despite the local modification being one arc. The new count is divisible by3 when m is odd, and ≡1 mod3 when m is even. No conclusion about primes along the even rail follows.

Exact subset DP checks n=3..12 yield outer counts 15,37,93,241,645,1777,5013,14401,41925,123217. This instantiates the peer's named near-spanning pack register: the carry is determined by actual cycle supports and their lengths, not by a parity-only observer. It is a restricted inverse-carrier formula, not unrestricted Chan–Pak.
