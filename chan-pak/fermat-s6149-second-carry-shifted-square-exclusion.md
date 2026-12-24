# S6149 — second carry exclusion for two-port shifted squares

Pass214/base1447. [Archive same-parity exclusion and 7,3 exception](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_small_fibers_two_port_boundaries_and_rooted_moves_20261126/README.md). Only this shifted-square two-chain host; no universal Chan–Pak conclusion.

Let H+2=4·2^(u+v)+3·2^u+2^v+1. For u,v positive, distinct and of the same parity, with m=min(u,v)>=4, we prove the stronger exclusion
**v>u requires v>=7u+16; u>v requires u>=7v+8.**
Earlier bounds were v>=3u+14 and u>=3v+6. The known (7,3) is outside the stated m>=4 range.

Proof. X=2^m, k=|u−v|/2. The archive writes odd square root as 2^(k+1)X+e, e positive odd, and obtains
(C−2^(k+2)e)X=e²−1,
C=2^(2k)+3 for v>u, C=3·2^(2k)+1 for u>v.
The prior bounds give k>=m+7 or k>=m+3 respectively. Write C=2^(k+2)q+c where q=a·2^(k−2), (a,c)=(1,3) or (3,1). Put δ=q−e>0 (q even, e odd and e<=q−1). Then
(2^(k+2)δ+c)X=(q−δ)^2−1.
Since the left coefficient is odd, v2(e²−1)=m. Here q is divisible by X (k−2>=m). For odd δ, (q−δ)²−δ² is divisible by 2X, so v2(δ²−1)=m. Consequently δ>=X/2−1, by the exact roots of 1 modulo 2^m with valuation exactly m. Also δ<q²/(2^(k+2)X)=A=a²·2^(k−m−6).

In the first case A integral by original fence. In the second case δ>=X/2−1 and δ<9·2^(k−m−6) force k>=2m+2: otherwise A<=9X/32<X/2−1 for X>=16. So A is integral in this case too, since k−m−6>=m−4>=0.

Set the second carry η=A−δ, a positive integer. Exact expansion gives
2^(k+2)X η=2qδ−δ²+1+cX,
so 0<η<(aA)/(8X)+ε=a³·2^(k−2m−9)+ε,
ε=(1+cX)/(2^(k+2)X)<1/128 (using m>=4 and the prior k bounds).
- v>u: if k<=2m+8 then η<1/2+1/128, impossible. Hence k>=2m+9 and A divisible by X. Since A−δ=η is odd and their squares agree mod2X, v2(η²−1)=m, whence η>=X/2−1. If k<=3m+7 its upper bound is <=X/4+1/128<X/2−1. Thus k>=3m+8, giving v>=7u+16.
- u>v: if k<=2m+4 then η<27/32+1/128<1, impossible. At k=2m+5, η<27/16+1/128<2, so η=1, A=9X/2, q=24X². The exact second-carry equality would read 128X³=216X³−273X²/4+10X, impossible for X>=16. Hence k>=2m+6, and A divisible by X. Again v2(η²−1)=m and η>=X/2−1. If k<=3m+3, upper bound <=27X/64+1/128<X/2−1 (X>=16). So k>=3m+4, giving u>=7v+8.

QED. This is a second actual integer carry, not use of a floating approximation. The next unresolved region is the more distant same-parity widths or the opposite-parity allowed residues; no assertion of complete exceptional classification.

## Three archive roots and peer bridge
- The source's literal 19/67 factor exchange (7,3): parity carries can encode a genuine exception, not discard it via a formal zero width.
- S6147 perfect-midpoint cancellation-aware gap: retaining the exact size in a denominator clearance gives stronger uniform bounds.
- S6145 previous neutral repair: a scalar height does not determine which actual port moves are available.
- [Gauss S193 ancestor exposure](https://github.com/eliottcassidy2000/each-problem/commit/e0cdc7be088fc17727d2102d1ab7148ad891f754) tracks every recursion layer rather than leaf data; the extra carry likewise retains a hidden level of the same arithmetic equality. This is the two-port integer formula, not an invariant of all tournaments.
