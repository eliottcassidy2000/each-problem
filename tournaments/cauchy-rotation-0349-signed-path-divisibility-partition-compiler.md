# Rotation 349 — signed HP permanent: direct partition compiler and 2-adic filtration

Source: [Opus March 7 S35c10](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1). Its signed-path divisibility question is answered by the earlier sharp denominator theorem in rotation 320, but here is an independent combinatorial coefficient path plus a useful congruence hierarchy.

Let F_T(x)=sum_permutations x^(forward adjacent count). For odd n, the signed HP permanent S(T)=F_T(−1), since n−1 is even; at even n reversal gives zero. Let A_{n-m}(T) count directed path forests with m components including isolates. The exact Taylor expansion is F_T(1+t)=sum_(m=1)^n m! A_{n-m}(T)t^(n−m).

## Set-partition compiler, retaining the odd-cycle collection
Each path forest determines a set partition of its vertices into m nonempty blocks, and a directed Hamilton path within each block. Consequently A_{n-m}=sum_pi product_(B in pi) H(T[B]). Apply the exact OCF identity proved in rotation 342 to every block. Any collection R of vertex-disjoint directed odd cycles contributes 2^|R| if each of its cycles lies entirely within one partition block. Contract each such cycle to a single named atom. The number of admissible partitions is precisely the Stirling number S(n−s_R,m), with s_R=sum_C(|C|−1). Therefore
A_{n-m}(T)=sum_R 2^|R| S(n−s_R,m).
This is an exact physical combinatorial identity, not just a congruence or heuristic moment fit. In particular Rédei parity immediately gives A_{n-m}≡S(n,m) mod2. Mod4, only empty and single-cycle collections survive, yielding
A_{n-m}≡S(n,m)+2 sum_(l odd>=3) c_l S(n−l+1,m) mod4.
At every higher power of two, retain just collections with fewer cycles than the modulus exponent. This precisely separates the number of cycles from their total excess in the Taylor register.

## Signed permanent divisibility
At t=-2 each term m!(-2)^(n−m) has valuation n−s_2(m). Put b=max_{1<=m<=n}s_2(m), equivalently floor(log2(n+1)), and B=n−b. For EVERY odd n,
S(T) ≡ S(transitive_n) mod 2^(B+1),
since every A differs from its transitive value by an even number. For Mersenne n=2^b−1 the only term with minimum B is m=n; it has odd forest coefficient 1. Hence S has exact valuation B for every tournament at those orders, with no tangent identity required.

For non-Mersenne n=2N−1, b=1+floor(log2 N). The known tangent valuation of signed transitive S is n−1−v2(N), at least n−floor(log2 N)=B+1. Thus the congruence gives uniform v2(S)>=B+1. The [reversed-first-last construction in rotation 320](https://github.com/eliottcassidy2000/each-problem/commit/0e376c0b3273aee192646d9f8aaa7f79830da9ac) proves sharpness, so the exact least possible v2 is n−floor(log2 N) in this case. This reproduces archival values 4 at n5 and n7, then 7 at n9; floor(n/2)+1 is not the sharp general formula.

More generally if two tournaments have equal aggregate counts of odd-cycle packings of up to r cycles for each excess, the partition formula gives A differences divisible by 2^(r+1) at every m. Hence their signed permanents differ by a multiple of 2^(B+r+1), even if their exact individual higher-cycle geometry differs. In particular matching all individual odd-cycle counts forces a signed permanent congruence modulo 2^(B+2). At r=1, the explicit mod4 Taylor correction above gives the actual next signed difference, rather than only its bound. This is a nested 2-adic information tariff: low-order collection counts constrain successive binary layers but may never recover fine geometry.

Archive bridges: S35c10 signed skew path residual, S32 Stirling derivatives, S35c4 odd-cycle Fourier factorization. The exact set-partition elimination is analogous to the project's Gilbreath coarser raw-data certification: successive parity layers retain a provable projection, not necessarily the full prime or tournament object. No GS-flip spectrum or Chan–Pak completeness claimed.
