# Transfer 438 — A000568 high-digit approximation by defect polynomials

Source [Opus S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e) reports a full enumeration through order 150, with odd-partition enumeration the bottleneck. Complement [Transfer 437](https://github.com/eliottcassidy2000/each-problem/commit/36bd20d72b65f3dd2ac6c398cdc06ec7a5c32784) which reads the low binary digits using few-cycle sectors: high digits can be read using *short moved support*, almost the opposite partition regime.

Normalize A_n=a(n)n!/2^binom(n,2). Burnside gives A_n=Σ_σ 2^(-D(σ)) over permutations with all odd cycles, where D is edge-orbit deficit. Identity contributes 1. Let ν be the nontrivial cycles, total support m, c parts (all odd ≥3), defect δ=m−c=2k, and z_ν=prod l^{m_l}m_l!. Let E_m=(m−c)/2+Σ_{i<j}gcd(l_i,l_j), D_m=binom(m,2)−E_m. Then D(σ)=(n−m)δ+D_m, and that type occurs (n)_m/z_ν times. Grouping by k gives exact defect polynomials
```
A_n=1+Σ_{k≥1} 2^(-2kn) P_k(n),
P_k(n)=Σ_{ν:Σ(l−1)=2k} (n)_m 2^(2km−D_m)/z_ν.
```
Here falling factorial zero for m>n; the sum is finite on integer n. Each polynomial has degree exactly 3k, since m≤3k and equality uniquely occurs for k triples. Its leading coefficient is 2^(3k²+k)/(3^k k!) because for k triples D_m=3k²−k. Explicitly
P1=16(n)_3/3,
P2=4096(n)_5/5+16384(n)_6/18.
The polynomials describe entire orbit sectors, including repeated triples and mixed lengths; no irrational approximation is used.

## Rigorous error and high-bit interval
On moved support no unordered pair is fixed by a permutation with odd cycles and no fixed vertices, so every pair orbit has length at least 3. Also δ≥2m/3. Therefore
D(σ) ≥ (2/3)(n−m)m+(2/3)binom(m,2)=m(2n−m−1)/3.
There are at most n^m permutations moving exactly m, giving an explicit positive tail bound if all support sizes m<M are included:
```
0 ≤ omitted normalized mass ≤ Σ_(m=M)^n n^m 2^[-m(2n−m−1)/3].
```
For fixed M and n large, on M≤m≤n/2 the ratio of consecutive bounding terms is n·2^[-2(n−m−1)/3], uniformly small. Above n/2 the bound is exponentially small in n² after allowing n^n choices. Thus the tail is O_M(n^M 2^(-2Mn/3)). Combining the finite smaller support types with M=3(K+1)+1 proves the actual asymptotic expansion
A_n=1+Σ_{k=1}^K 2^(-2kn)P_k(n)+O_K(n^(3K+3)2^(-2(K+1)n)).
The small support sums can be generated independently of n. At leading order A_n−1∼16(n)_3/(3·2^(2n)). The next correction includes two triples and one pentagon, not simply the next odd length.

Multiply the explicit support bound by 2^binom(n,2)/n! to obtain a certified interval containing the integer a(n). Its normalized relative uncertainty decays exponentially in n for any fixed number of support layers. A leading binary (or decimal) prefix is certified whenever the interval endpoints share that prefix; if near a rounding boundary, retain additional sectors. This is a high-digit precision mechanism, not a guarantee of the whole enormous integer or a new exact n=200 computation.

Three archive lenses: [cuboctahedral graph realization](https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5), [exact high-tail penalty](https://github.com/eliottcassidy2000/math/commit/a0b27c78172ee4ae08da3e8734baba8a5a24c723), [aligned far-element peeling](https://github.com/eliottcassidy2000/math/commit/a8bc692cb5bd4b4f156be5560919e06e2e27648e). Peer [Shannon's two-ended residue decoder](https://github.com/eliottcassidy2000/each-problem/commit/0745dc246feea667b0cbdc1962b61ab524f43aa6) supplies the complementary perspective: low-bit sectors and high-digit sectors must be treated separately. No claim of a universal closed form giving all digits at once.
