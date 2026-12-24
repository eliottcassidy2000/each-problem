# An exact nonregular correction to the fourth/fifth tournament trace identity

[March 12 S60](https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0) asks for a nonspectral proof of its regular trace invariant and for a nonregular correction. Both follow from a rank-one expansion. The correction needs the score deviations **and one transported score vector**, not a spectrum.

Let A be a tournament adjacency on n vertices, m=(n−1)/2, S=(A−Aᵀ)/2, and d=S1=A1−m1. Then

    2 tr(A⁵)+5 tr(A⁴)
       = 2m⁵+5m⁴−m(5m+2) + 5‖Sd‖² − (5/4)(n²−6)‖d‖².

This applies also to even n. In the regular case d=0; in a nonregular tournament of order n≥3, the correction is strictly negative: ∥S∥²≤∥S∥_F²=n(n−1)/4, and for n>6 this gives a strictly negative coefficient. For n=3,…,6, skew-symmetry improves the norm bound to ∥S∥²≤∥S∥_F²/2=n(n−1)/8 (nonzero singular values occur in equal pairs). In fact this improved bound makes the correction strictly negative for every n≥4; at n=3 a direct check of the transitive and cyclic classes suffices.

## Rank-one proof

Put B=A+I/2=S+J/2. The polynomial 2A⁵+5A⁴ equals 2B⁵−5B³+5B²−15B/8+I/4. For any trace word in S and R=J/2, transpose and cyclic reversal show the total contribution with an odd number of S is zero; terms in pure odd powers of S vanish. In B³ only the pure R³ and the three cyclic placements of RS² survive:
tr(B³)=n³/8−3‖d‖²/2. In B⁵, the four-S term is 5 tr(RS⁴)=5‖Sd‖²/2. With two S and three R, adjacent S give five copies of tr(R³S²)=−n²‖d‖²/8. Nonadjacent ones vanish because 1ᵀS1=0. Thus tr(B⁵)=n⁵/32+5‖Sd‖²/2−5n²‖d‖²/8. The first, second and constant traces are unchanged by d, since tr SR=0 and tr S²=−n(n−1)/4. Substitution yields the displayed law.

## The separate fourth-trace check

For each edge i→j let a=(A²)_(i,j), b=(A²)_(j,i), and let s_i be the outdegree. Then a−b=s_i−s_j−1 by expanding A²−(Aᵀ)²=A(J−I)−(J−I)Aᵀ. Therefore

    tr(A⁴)=2 Σ_(i→j) ab
           = 2 Σ_(i→j) b(b−1+s_i−s_j).

If the archive calls the forward 2-step count μ=a, then b=μ+1 in the regular case and this is exactly 2Σ(μ²+μ), the missing step in S60. This also locates the irregular correction in an explicitly edge-marked register.

Three archive roots: S60's 3-cycle packing identity, S57's exact fifth-trace margin, and the prior relational second-moment/marked matrix transports. The correction is for the trace combination; it is not in itself a nonregular disjoint-triangle identity.