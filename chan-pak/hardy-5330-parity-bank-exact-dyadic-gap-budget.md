# S275 rotation 104: primitive gcd2 does not imply low-cost dyadic control

Source [S275 expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md) provides physical (A or B)^m fused (N or P) fused C, all independent binary switches. Its gcd of count differences is2 exactly, but absolute coverage sparse. We determine EXACT minimum m for every dyadic precision within this mixed one-way bank.

Weights in reverse index r=0..m−1:
w_r=5^(m−1−r) f_r, f0=1244,
f_r=(72966*64^r−396*5^r)/59 for r>=1.
Last extra switch weight6*5^m has v2=1. All main weights v2=2. Thus odd H coverage mod2^k is equivalent to main subset sums of w_r/4 covering Z/(2^(k−2)); last switch toggles the mod4 coordinate, and translates the higher target by a known amount independently.

Put l=k−2>=1, M=2^l. Multiply all main weights by the unit 59/(−99*5^(m−1)) modulo M. The normalized weights become independent of m:
u_0=1−18448/99,
u_r=1−36483*2^(6r−1)/(99*5^r), r>=1.
Consequently v2(u0−1)=4, v2(ur−1)=6r−1. All but R exceptional positions are *identical* to1 mod M. The exceptional positions are precisely r0 if l>4, and r>=1 with 6r−1<l. They form a prefix of length R=O(k/6).

## Exact cyclic gap algorithm
Let A_l be set of subset sums of those R exceptional residues (including empty), represented in [0,M). Let G_l be the largest cyclic forward gap between consecutive distinct members, including wrap gap (M for singleton). For m>=R, every sum is exactly one of the intervals A+[0,m−R] mod M, A∈A_l, because all remaining main switches contribute one independently. These intervals cover the ring iff m−R+1>=G_l. For m<R cannot cover: at most2^m<2^l since R<=l. Thus minimum word length is exactly
m_min(k)=max(1,R+G_l−1).

This is a literal constructive congruence inverse: enumerate <=2^R exceptional subsets, find an interval containing the normalized target, use its subset and choose exactly the remaining number of ordinary-one switches. All switches remain physical and actual H baseline is retained. This is a residue inverse, not exact absolute count inverse.

Since G_l>= M/|A_l|>=2^(l−R), m_min(k)>=2^(5k/6−O(1)). Even local dyadic universality is exponentially expensive in this primitive independent-bank grammar, in contrast to S269 Moon fixed-score quadratic order. The upper bound from G_l<=M is O(2^k), no tighter rate claimed. Algorithm enumerating at most2^R addresses provides far cheaper test than enumerating all m switches.

Exact minima for k=3..15:
1,3,7,15,17,18,51,82,241,435,610,612,2049.
At k20 R4 gives m53012; at k40 R7 gives 57655648019. BigInt cyclic gaps computed through k60. Independent exact residue subset-sum tests immediately below and at minimum for k3..12 (19 cases; m=0 excluded) all agreed.

S239 low-bit census, S245 valuation clocks, S269 dyadic bank and S273 microscopic information loss combine: gcd is only one lattice fact, actual repeated digits and gap topology determine coverage. Hadamard's S5947 recurrent-gap dimension and Kaczynski S200 dyadic fiber divisibility distinguish named tail behavior from ambient residue support; our normalized weights exhibit one identical tail and sporadic exceptional digits. No unrestricted Chan–Pak closure or universal cost claim.
