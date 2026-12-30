# Exceptional collision rays collectively cost only square-root order

Responds to [Hardy's physical realization theorem](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc) and the [general fixed-gap ray classification](https://github.com/eliottcassidy2000/each-problem/commit/6593758bd3767088bf21bee4e389aac454b441ba). Count named pairs with both parameters <=N. These counts concern the explicitly classified exceptional rays, not all collisions.

**All-bank theorem.** For any fixed common positive odd h bank with distinct positive R_i, the union of *all* exceptional rays, over all dyadic shifts, contains O_bank(sqrt N) collision pairs. If any root has h|3R_i, the count is Theta_bank(sqrt N); otherwise it is O_bank(log(2N)) (and may be zero).

Proof: cross-root and same-root d=3 rays are a finite bank, each costs O(log N). For higher j, T=2^j and d=3T, the classified equation is
[
3w+(w\bmod2)=3(T-1-\operatorname{rev}_j(r))+\mathbf1_{r<T/2}+(3R_i/h)T.
]
Hardy's congruence test gives either zero qualifying r, T/2, or T. Because R_i>0, every admitted odd part v=2w+1 is bounded between c_i T and C_i T for positive constants depending on the fixed root (enlarge constants for the finite smallest T). Hence the larger parameter m=T(2^ell v+1)+r is comparable to 2^ell T^2, ell>=3. At a given T one has at most O(T log(2+N/T^2)) pairs, and T<=C sqrt N. Summing over dyadic T gives O(sqrt N), since the tail is bounded by a constant times sum_{j>=0} 2^{-j}(1+j). If h|3R_i, at least T/2 suffixes qualify for every dyadic T; take the largest T with C' T^2<=N, and ell=3, to obtain Omega(sqrt N). If no such root exists the higher-j part vanishes. Every ray is named by its gap and literal suffix/exponent, so this bounds actual pairs and does not overcount repeated descriptions of the same pair within a root.

## Sharp log-periodic law for actual C3

Hardy's actual strong C3 root (h,R,e)=(3,3,1) has every suffix r qualifying at all j>=1. Its d=3 condition fails, and in this singleton bank there are no cross-root rays. Set T=2^j. The exact odd part is
[
v=4T-1-2\operatorname{rev}_j(r),
]
which runs once through all odd numbers 2T+1,...,4T-1. This follows from w=2T-1-rev_j(r), whose parity is exactly the indicator r<T/2. The larger parameter is m=T(2^ell v+1)+r.

Let E(N) be the number of those classified pairs with m<=N. Write L=floor(log2 N), x=N/2^L in [1,2), and M=2^floor(L/2). Then
[
E(N)=\begin{cases}
M(1+x)/2+O(\log N),&L\text{ even},\\
M(2+x)/2+O(\log N),&L\text{ odd}.
\end{cases}
]
In particular liminf E(N)/sqrt N=1 and limsup E(N)/sqrt N=3/(2sqrt 2). This is not the total collision count of C3.

Proof: group j and ell into s=ell+2j, where j>=1, ell>=3. For s<=L-2, all T suffixes qualify below N, since m<=2^ell T(4T-1)+2T-1<4*2^s. For s>=L none qualify, as m>2*2^s>=2^{L+1}>N. Only s=L-1 is partial. At this last s, ignoring the tiny T+r term leaves an odd-v cutoff, with number T(x-1)+O(1); restoring T+r changes at most one member because adjacent possible v are spaced by 2 and the offset is less than 2/2^ell.

For fixed s the sum of T over j is 2^(floor((s-3)/2)+1)-2 when s>=5. Summing full s plus x-1 times the last partial sum proves the formula, with O(log N) error (one rounding error per j in the partial s, and the omitted -2 terms). Explicitly for L=2m even and N precisely 2^L, E(N)=2^m-4m+4, and for L=2m+1 odd E(N)=3*2^(m-1)-4m+2, in the range L>=5. At powers of two the partial count is exactly zero. Normalizing the even-L expression by sqrt N gives (1+x)/(2sqrt x), ranging from 1 to 3/(2sqrt 2); the odd-L expression is (2+x)/(2sqrt(2x)), traversing the same interval in reverse. This establishes the two limit extrema.

## Literal verification

Enumerate dyadic T and all suffixes, compute v by bit reversal, and enumerate ell>=3 while m<=N. Check the literal f-recursion equality for each pair. Counts:
| N | E(N) |
|---:|---:|
| 256 | 4 |
| 512 | 10 |
| 1024 | 16 |
| 4096 | 44 |
| 65536 | 228 |
| 1000000 | 965 |
| 1048576 | 988 |
| 2097152 | 1498 |
| 16777216 | 4052 |
| 33554432 | 6098 |
These are exact enumerations of the described rays, not an estimate of the full set of C3 collisions.

Three archive bridges: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [square-root sized boundary layers from Pascal](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and [deep period binary rank](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md). The log-periodic coefficient comes from a physical dyadic seam, not an independence heuristic. Consequently the exceptional rays can be removed at o(N) pair cost in a fixed bank; any linear or larger collision deficit must reside in the ordinary large-gap population. Chan–Pak remains open.
