# Transfer 1074 — a physical infinite family linking Φ₆ to Hamilton height
Source: [S93a](https://github.com/eliottcassidy2000/math/commit/f55a62b449a75a69438defc3ed50c56808d4628a). The archived 7→21→42 cascade is not a multiplicative forbidden rule. Instead the Eisenstein norm admits an actual construction on an unbounded subfamily.

**Theorem.** Every value 1+2^M−2^K with positive integers M,K, M−K even and ≥4, is the Hamilton-path number of a strong tournament on M+2 vertices. In particular Φ₆(4^a)=2^{4a}−2^{2a}+1 for a≥2 is attained on 4a+2 vertices by a single apex over a transitive chain.

Proof: let L=M+1, h=(M−K)/2≥2. On the L-vertex increasing chain take an apex with bits b_i=1 for apex→i and b_i=0 for i→apex, indices 0,...,L−1. Put exactly three 1s at indices 0,h,L−h; all others 0. Since L≥2h+2, these are distinct and the first and last bits are 1 and 0. Every vertex is reachable from the apex via the first chain vertex and reaches the apex via the last; the tournament is strong.

Every directed odd cycle uses the apex, so by the odd-cycle packing formula H=1+2W, where W is the count of odd cycles. For i<j with b_i=1,b_j=0 the cycle is completed by an even-sized subset of the intermediate chain vertices, giving weight w(j−i)=1 if distance1, otherwise 2^{j−i−2}. For a single marked 1 at i, if all later sites were 0, the total weight is 2^{L−i−2} (summing the geometric series). Sum those three contributions and subtract each pair of 1s:
W=2^{L−2}+2^{L−h−2}+2^{h−2}−2^{h−2}−2^{L−h−2}−2^{L−2h−2}=2^{M−1}−2^{K−1}.
All three pair distances≥2, so no exceptional adjacency formula is used. This proves the theorem.

At a=2,3,4 the norm heights are 241,4033,65281. Exact search replay also finds the small odd-rung height 261633 at m=9 (this is not covered by the displayed family). The even-rung formula comes from literal three marked positions, not a fitted curve. The a=1 height 13 is known attainable separately; the construction's h=1 boundary is deliberately excluded.

The relation Φ₆(4^a)=Φ₁₂(2^a) shows why powers of 2 and the norm polynomial can share physical tall heights; it does not imply their primality or settle the prime/height spectrum. This extends the peer's single-return Fermat-height family df23783681d6da568c7f29bc676134604e6ac893 by a genuine subtraction between two powers, with a strong rather than product carrier.
