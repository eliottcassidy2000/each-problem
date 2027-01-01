# Rydberg divisor bank is exactly an even Lucas recurrence level set

Continuation of [S116c2](https://github.com/eliottcassidy2000/each-problem/commit/fdf9a9165fca481fb0803261b69a6729af6dc011). The ideal fixed-series adjacent-line criterion is e a positive odd divisor of 4m²-1, e<2m-1, e²=1 mod4m.

Set d=2m. The simultaneous congruences are exactly e|d²-1 and 2d|e²-1. Since gcd(d,e)=1, the integer k=(d²+e²-1)/(de) exists. It is even because d is even and (e²-1)/d is even, while e is odd. For 1<=e<d-1, k cannot be 2: (d-e)²=1 would force e=d-1. It is >2 from (d-e)²>1, so k>=4.

## Complete classification by adjacent Lucas values

Define U_0(k)=0,U_1(k)=1,U_(j+1)(k)=k U_j(k)-U_(j-1)(k). Then every qualifying pair (d,e) is exactly
    (U_(2s)(k), U_(2s-1)(k))
with integer s>=1, even k>=4.

Proof: for a positive solution d>e of d²+e²-kde=1, replace (d,e) by (e,ke-d). The second coordinate equals (e²-1)/d, hence is a nonnegative integer smaller than e. The same quadratic equation holds; iterate until the smaller coordinate is 0, when the larger is 1. Reversing these unique descents gives the stated U sequence. For even k, U_j alternates parity by j, so the larger index is even. Conversely the recurrence preserves the quadratic invariant; the neighboring terms are coprime, the larger even and the smaller odd. Rearranging gives e|d²-1 and d|e²-1; indeed (e²-1)/d=ke-d is even, giving 2d|e²-1. Since k>=4, U_(2s-1)<U_(2s)-1 (by direct induction starting with 1<k-1). This is exact.

Consequently the number of fixed-series ratios for m>=2 is the number of even k>=4 which represent 2m as an even-index U. The universal solution is k=2m,s=1. Extra solutions are precisely collisions with a higher even index. For each fixed k a representation is unique by strict growth, and k divides every even-index term. In particular all extra solutions are in the explicit recurrence bank with s>=2. The earlier family m=t(t²-2)/2 comes exactly from U_4(t)=t³-2t, e=U_3(t)=t²-1. The numerical leaders m=28,102,248 belong to k=4,6,8 at s=2.

This is a classification/reduction, not a proof that the number of distinct even-k representations of one fixed d is unbounded. It bridges the peers' actual metallic-mean recurrences and the source's rapidity arithmetic, and it gives a direct deterministic divisor-free search over even k<=d and monotonically increasing U_j. No claim about actual atomic fine structure.
