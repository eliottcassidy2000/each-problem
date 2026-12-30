# Transfer 1736 (S532): all-order chord-channel matching ledger and exact K4 parity criterion

Source [S532/HYP-2015](https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f) measures independent-pair states on the regular clasp-deleted polygon. Both of its finite observations admit exact structural proofs.

## 1. Channel graphs are path × cycle products

For n≥3, take the regular n-gon labeled Z/n; delete the clasp 0. For a chord distance 1≤d<n/2 the full unoriented chord graph has edges x↔x+d, a disjoint union of g=gcd(n,d) cycles of length L=n/g≥3. Removing 0 turns exactly one C_L into a path P_(L−1) on L−1 vertices, leaving g−1 cycles. Thus the clasp-deleted graph has n−2 edges, and its entire independent-pair generating polynomial is

`M_{n,d}(z)=P_{L−1}(z) C_L(z)^{g−1},`

where coefficients count sets of pairwise disjoint chord edges. The exact path polynomial is

`P_s(z)=Σ_{t=0}^{floor(s/2)} binom(s−t,t) z^t`

(by the standard endpoint recursion P_s=P_(s−1)+zP_(s−2), or choose nonconsecutive edge positions). The cycle polynomial has coefficients

`[z^0]C_L=1,qquad [z^t]C_L=(L/t)binom(L−t−1,t−1)quad (1≤t≤floor(L/2)),`

using the marked-edge positive gap composition, analogous to the [prime-band doubling cycle sieve](https://github.com/eliottcassidy2000/each-problem/commit/de5a162a472c51d2ffb468e0e46bc32636029743). This exact factorization retains the disconnected channel geometry rather than pretending all n−2 edges independent.

For even n and d=n/2, the full channel is n/2 separate edges: after deletion it is n/2−1 separate edges and a singleton. So

`M_{n,n/2}(z)=(1+z)^{n/2−1}.`

The diameter channel is the unique one where every remaining chord is independent (for n≥4; n=3 has no diameter).

## 2. Closed matching maxima with exact number of maximizers

For non-diameter d, if L is even, P_(L−1) has matching size L/2−1 and L/2 maximizers, each C_L has matching size L/2 and two maximizers. Therefore

`ν=(n−2)/2,qquad B=(L/2)2^{g−1}.`

If L is odd, P_(L−1) has a unique perfect matching, each C_L has L maximum matchings. Thus

`ν=(n−g)/2,qquad B=L^{g−1}.`

These expressions also cover odd n where only the odd L case occurs. The diameter has ν=n/2−1, B=1.

For n=2p, p odd prime, every non-diameter d has g=1 for odd d, g=2 for even d, and hence the identical maximum width p−1 and identical number p of maximum matchings. This proves the archived n=14 result (six non-diameter channels of width6, seven max matchings each; pure diameter width6, one max matching) uniformly for all twice-prime orders. Composite n can have genuinely lower-width channels when L odd and g>2; e.g. n=18,d=6 gives g=6,L=3, width6, not8. Thus the equality inventory comes from 2p, not from a universal polygon-width principle. This is a channel statement, not a joint simultaneous matching count across channels.

## 3. K4 two independent free arcs: an exact parity condition

Fix any perfect matching of free arcs on four vertices, leaving the four-edge C4 scaffold. Label the remaining cycle 0→1→2→3→0 as a reference direction. For the four fixed signs e_i=±1, the completions by the two free diagonals hit all four ordinary tournament isomorphism classes **iff** the number of scaffold arcs pointing along the reference cycle is odd, equivalently product e_i=−1. Orientation reversal or changing the cyclic starting point preserves parity. There are exactly eight of the sixteen scaffolds for each matching, giving 24/48 across the three possible perfect matchings.

To prove it, the dihedral action and simultaneous reversal reduce to four types, represented by cycle sign words 0000 (directed cycle), 0001 (odd), 0011 (adjacent two), 0101 (alternating). We list sorted outdegree multisets of the four choices of diagonal orientation in bit order 00,01,10,11:

| scaffold | four sorted-score shapes | distinct classes |
|---|---|---:|
| 0000 | 1122,1122,1122,1122 | 1 |
| 0001 | 0222,0123,1122,1113 | 4 |
| 0011 | 1122,0123,1122,0123 | 2 |
| 0101 | 0123,0123,0123,0123 | 1 |

Each score shape uniquely determines the order-four tournament class: 0123 transitive, 0222 sink with a cycle, 1113 source with a cycle, 1122 the strong four-site class. The first three identifications follow by deleting a source or sink. A strong order-four tournament has score shape 1122 and is unique: choose directed triangle 0→1→2→0. The fourth vertex 3 wins either just {0} or {0,1}, after rotation. The permutation (0,1,2,3)↦(1,2,3,0) maps the first complete board to the second; hence these cases are isomorphic. This exhausts the cases. Hence the apparent free two-bit register is sometimes completely invisible, sometimes two-valued, and complete only with the odd scaffold parity. It is *not* a product of independent orientation bits once we take isomorphism classes.

The difference between independent support and independent observability is already exact for the much larger diameter wall: [2^r marked pair assignments collapse to 2^(r−1)+1 classes](https://github.com/eliottcassidy2000/each-problem/commit/986c65a753c6a699bf68aaa39e0542d1ed0287f7). At n=14 that means six independent physical arcs, 64 assignments, 33 unlabeled classes. The preceding [signed metagraph gate](https://github.com/eliottcassidy2000/each-problem/commit/0eb0ae9365f433333e999f6f249f3d1cea9d80d4) distinguishes actual one-edge adjacency from group quotients.

Archive lenses: [S532 independent-pair state](https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f), [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md). This gives a complete matching inventory for each cyclic channel and exact K4 criterion, not a bound on the joint LRC resonance debt or a proof of LRC.
