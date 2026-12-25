# Transfer 878 — Exact reset clocks for the entire root-increment telescope family

Source: https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b (S90cp), creative telescope vision; this commit retains only session metadata. The following independent construction is motivated by that title and the explicit root-increment map in the next source session S90cq (https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06).

For an integer d>=2 take F_d(n)=n+floor(n^(1/d)), n>=1. Despite different growth rates every such map has the SAME marked power-shell reset graph.

Let n=k^d+r with 0<=r<(k+1)^d-k^d=Delta_k. Walk in steps of k to first enter the next shell, which takes ceil((Delta_k-r)/k) iterations. No shell can be skipped, since each shell width exceeds its step. The new residue is the least nonnegative residue of r-Delta_k modulo k, i.e. (r-1) mod k, since Delta_k=1 mod k. Thus after one crossing, subsequent entrance residues are small: r<k. From there positive residues lose exactly one per shell; residue zero becomes k-1 on entering shell k+1.

**Theorem:** every starting integer eventually visits a perfect dth power. Starting at k^d it next hits the perfect power (2k)^d, and these are the only reset powers until that point. Indeed the next entrance residue is k-1, and each of the following k-1 shell crossings lowers it by one. Hence all subsequent perfect powers are (2^j k)^d. The claim includes k=1, when the first crossing already hits 2^d.

**Exact time:** the number of steps from k^d to (2k)^d is
```
T_d(k)=1+sum_{j=k}^{2k-1} [((j+1)^d-j^d-1)/j].
```
At the reset shell r=0 the ceiling contributes +1; at each later shell r>=1 with r<j it contributes no rounding surcharge. The summand is an integer polynomial of degree d-2, so T_d(k) is a polynomial of degree d-1 with leading coefficient d(2^(d-1)-1)/(d-1). For d=2 it is 2k+1; for d=3 it is (9k²+3k)/2+1. Thus the normalized shape is identical even when the physical time is not. From arbitrary seed, after the first crossing the same mechanism finds a reset within at most the entrance residue plus one shells. The exact formula sums across doubling reset clocks.

Replay: d=2,...,5, k=2,...,20 (76 cases), direct steps until (2k)^d agree with the clock polynomial. The proof uses exact integer shell boundaries. This is unlike the native Collatz parity clock, where a comparable mandatory reset remains unproved; and unlike fixed-width Chan–Pak approximate height, where the internal dial is variable.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eda11cca2f79a6cc710a9c7cd07813b6fcae973e — codex-2026-06-05-S670: add metagraph ultrafilter audit
- https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd — opus-2026-03-09-S51i: quotient R=B₁/<generators> REFUTED, dim≠3
- https://github.com/eliottcassidy2000/math/commit/092cd6c88d4b9f1ad387349a969ab155caca87c4 — kind-pasteur-2026-07-18-S128c73: THM-1145 whole-safe-set conditioning (bad zone one run of 0.046k1 at t~0.24; exhaustive over all 495 cores, min 7k4best=1.978) + HYP-7575 + session log
