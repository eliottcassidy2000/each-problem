# Exact positive inverse cone of the S290 marked pullback
Archive pass 227: [S290 moonshine lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md). The archive's unitriangular transform fails to preserve arbitrary positivity in reverse. Here is its exact reciprocal two-shore positive cone.

For q>0, T_q maps a_n to b_n=sum_{j<=n} binom(n+j,n−j) q^(n−j) a_j. Suppose a_n are moments of a finite positive measure μ compactly supported in [0,∞). For v>=0 define r>=q by r+q²/r=v+2q; s=q²/r. The kernel K_v is δ_q for v=0 and otherwise r/(r+q) δ_r + q/(r+q) δ_s. The archived transform of a_n=v^n has generating function (1−qy)/(1−(v+2q)y+q²y²); partial fractions give exactly K_v moments, including the double root v=0. Hence ν=integral K_v dμ(v) is the transformed measure.

## Necessary AND sufficient two-shore symmetry
A finite positive ν supported in a compact subinterval of (0,∞) belongs to this image iff dλ(t)=t^(-1/2)dν(t) is invariant under i(t)=q²/t. Necessity: the reweighted upper and lower masses of K_v are identical, (r/(r+q))/sqrt r=(q/(r+q))/sqrt s. Conversely restrict λ to t>q; its matching mass on t<q is uniquely the reciprocal pushforward. Multiplying back by sqrt t restores exactly the K_v ratio; collapse each pair by v=t+q²/t−2q>=0 to recover μ=f_*ν, with the fixed atom q read once. This reasoning applies to continuous as well as atomic measures. Moments uniquely determine compactly supported measures by polynomial density. A positive single mode δ_r with r≠q fails the reciprocal partner condition.

If μ has R distinct atoms, ν has 2R−1 if μ charges zero and 2R otherwise, with no cross-pair collisions. Finite Hankel rank is exactly its number of atoms (Vandermonde). Thus rank3→5 iff zero is present; rank3→6 otherwise. Fixed self-dual atom versus two split pairs is literal, although not a Platonic classification.

## Signed Catalan inverse
Reciprocal invariance of λ gives integral t^(-k) dν = q^(1−2k) b_(k−1) for k≥1. Since v=(t−q)^2/t, Laurent expansion gives
a_n = sum_{j=0}^n (−q)^(n−j) [binom(2n,n−j)−binom(2n,n−j−1)] b_j.
The positive power t^j contributes first term; t^(−j−1) contributes the opposite signed second term under the reciprocal identity. The unsigned coefficient is the ballot number (2j+1)/(n+j+1) binom(2n,n−j), Catalan C_n at j=0. This is also the FORMAL inverse for all sequences: finite triangular operator identity follows from testing geometric sequences a_j=v^j for every v>=0, since each coefficient polynomial then vanishes identically. Integer q,b imply integral inverse without divisions. But only the reciprocal symmetric measure cone guarantees positive inverse at measure level.

Controls: 135 reciprocal integer pairs q=1..30, r>=q dividing q², 16 moment orders each. Cross-multiplied K_v formula against triangular transform and recovered a_n via Laurent expansion/negative moment formula: 4320 exact checks. No restriction to integer modes in theorem.

## Historical roots
- [kind-pasteur:2026-03-14:S110d](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e): Fourier level four distinguishes one run versus two disjoint paths. Here too a pair register rather than a scalar equality is the actual structure.
- [kind-pasteur:2026-06-18:s8](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1147-from-kind-pasteur-2026-06-19-kps-2026-06-18-s8-lrc14-rou.md): failed local LRC monotone descent motivates a global admissibility test; reciprocal balance gives one here, not an LRC bound.
- [kind-pasteur:2026-07-16:S128](https://github.com/eliottcassidy2000/math/commit/035e094a7474ee51a65411c4e0319c68bce95f13): H and pentagon moment refine merged drift fiber. Here inverse negative moments are supplied by the partner and the self-dual atom saves exactly one mode.
- Euclid S6019 joint finite tensor inverse retrieves exact bucket multiplicities; our compact moment inverse retrieves exact reciprocal measure and Hankel rank counts support. Different inverses with analogous physical-coordinate discipline.

No physical tournament entrance theorem follows from positive moment transport; 473 family repairs remain separate. Chan–Pak open.
