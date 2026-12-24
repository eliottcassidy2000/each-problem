# Rotation 341 — full joint position-parity Walsh law, including rescued odd components

Source: [Opus March 7 S35](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061), [THM-068](https://github.com/eliottcassidy2000/math/blob/4ab2cd0b42630f795e28bd40868ae2090d644061/01-canon/theorems/THM-068-position-character-decomposition.md). The archive left degree>=4 algebraic PCD open. The single-mark law follows immediately from the block approach, and an exact all-mark character formula gives more information, including Walsh monomials that vanish in the unmarked H count.

Write F_A(T)=sum over directed Hamilton paths P of (-1)^(sum_{v in A} pos_P(v)), where positions start at zero and A is any named vertex subset. Fix an unordered edge monomial S, with a reference orientation for each edge and Boolean sign ±1 relative to it. Fourier expansion of each Hamilton-path indicator gives common coefficient factor 2^{-(n−1)} times the reference traversal sign. If S is not a disjoint union of paths (isolates allowed), its coefficient is zero. Otherwise contract its path components to blocks, with one chosen reference ordering per block.

Let a block have L edges (L+1 vertices) and m_B marked vertices. Reversing its traversal changes the edge character by (-1)^L and the internal parity character by (-1)^(L m_B). Therefore the two orientations cancel unless L(1+m_B) is even. For the nonzero case define internal sign eta=(-1)^(sum of zero-index offsets of all marks inside the chosen reference block orders) and traversal edge sign epsilon as above. Let c be the number of nontrivial path blocks, p the number of odd-size (even L) blocks, e the number of even-size (odd L) blocks, and q the number of odd-size blocks having odd marked count. In the surviving case every even-size block has odd marked count.

The exact coefficient is
F_A_hat[S] = 2^{-(n−1)} epsilon eta 2^c (p+e)! X(p,q) Y(p,e),
where
X(p,q) = [z^q](1+z)^ceil(p/2)(1−z)^floor(p/2) / binom(p,q),
Y(p,e) = [z^e](1−z)^−(floor(p/2)+1)(1+z)^−ceil(p/2) / binom(p+e,e).
In particular X is zero if p even and q odd; otherwise X=(-1)^floor(q/2) binom(floor(p/2),floor(q/2))/binom(p,q).
Y is zero if p odd and e odd; otherwise Y=binom(floor(p/2)+floor(e/2),floor(e/2))/binom(p+e,e).
These are exact rational factors; the product with the permutation count is an integer raw signed sum.

Proof: orientation cancellation gives uniform block permutations and 2^c surviving choices. A block's starting parity equals the number of preceding odd-size blocks modulo two. First choose the relative order of the p odd-size blocks uniformly, producing X by reading q uniformly selected signed positions (alternating +−). Then distribute the e distinguishable even-size blocks among the p+1 gaps of this relative order; each weak gap composition occurs in exactly e! orders, giving Y by the generating function of signed gap powers. These two choices are independent, and internal signs are already fixed. This proves the formula including p=0 (only one gap).

## Recover the archived PCD and its actual hypotheses
For H=F_empty, every odd-length component fails orientation cancellation. Thus e=0, p=n−|S| and X=Y=1. For one mark v and S of even-edge components, q=1, X=1/p for odd n, and eta is -1 exactly on internally odd-position vertices of a component. There are |S|/2 such vertices. Hence
M[v,v]_hat[S]=(-1)^[v internally odd] H_hat[S]/(n−|S|),
all odd n and all Walsh degrees in the **nonzero H** sector. This repairs the original degree>=4 proof gap by exact count. At odd n, if S has odd components, the single mark permits at most one such block, but total vertex parity implies p odd, and Y=0 when e=1, so no extra single-mark Fourier support. If S has more odd blocks, orientation cancellation kills it. Thus the complete odd-n diagonal law is valid, not merely its nonzero-H subset.

Higher joint marks differ: odd-length components can be rescued if each contains odd marked count, subject to X,Y parity. An example S consisting of two disjoint one-edge blocks in an odd-order tournament, with one mark in each, has H_hat=0 while F_A_hat can be nonzero (p odd, e=2, q=0). The full register therefore lies beyond the individual PCD and Walsh-H energy.

Exact replay: 1400 random path-block partitions and mark subsets (200 each n=2..8), comparing direct block permutation and both traversal directions with the closed formula, all exact. The algebraic argument supplies all n; random checks are only controls.

Crosswalk: earlier S299 signed-path mixture, S337 free-position run law, S338 ordered partitions. Euler's forest Delannoy correction requires named runs to survive contraction; this gives the complete marked parity extension instead of just the unmarked energy. No physical claim about Hamiltonian interval completeness.
