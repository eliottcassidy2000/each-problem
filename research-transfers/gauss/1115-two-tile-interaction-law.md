# Transfer 1115 — Exact two-tile interaction law
Source: https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42 (KPS S20al).
The archive's finite two-tile table admits a closed all-order completion. Work on the ascending transitive path; flip two distinct nonadjacent arcs (a,b),(c,d), with a<=c. Put J=H-1-2^(b-a-1)-2^(d-c-1).
* b<=c (separate or touching): J=2^(b-a+d-c-2).
* a=c, b<d: J=-2^(d-b-1)-1[d=b+1]. Same end by reflection.
* a<c<d<b: L=c-a-1, M=d-c-1, R=b-d-1. J=2^(L+R+1)(3^M-1).
* a<c<b<d: L=c-a-1, M=b-c-1, R=d-b-1. J=2^(L+R+1)3^M-1[R=0]2^L-1[L=0]2^R.

Proof. Every path decomposes into increasing runs separated by the used backward arcs. The zero-backward path survives. With just one backward arc the original binary allocation of its interior remains, except allocations using the other reversed arc forward. For separated or touching arcs those exclusions are absent; using both is possible only in the ordered traversal, with two independent binary allocations (touching forces consecutive backward arcs). For same start, using both is impossible. On the longer arc, the shorter forward arc would require its head in the final run and all intervening sites in the first run, giving 2^(d-b-1) exclusions; on the shorter arc there is exactly one excluded path if d=b+1 and none otherwise. Reverse the whole order for same end.

For four interleaved endpoints, both orders of the two backward arcs are legal. In either order every unidentified vertex in the left and right gaps has exactly two allowed increasing runs, and each in the middle gap has three; vertices outside the union are forced. Within a run entries are sorted, so these choices are independent. No extra reversed forward edge can occur since its endpoints lie in distinct runs. Thus the both-arc count is 2^(L+R+1)3^M. Nested: only the outer-only paths can lose the other forward edge, requiring c,d on the same run and all between them on the other, a loss of 2^(L+R+1). Crossing: the first-only paths lose c->d only if d=b+1; the allocation of (c,b) is forced before the backward arc and the L earlier sites remain free. The second-only loss is its reflected counterpart. This proves all cases.

In particular nonzero destructive interaction occurs exactly for shared tails or shared heads; zero interaction occurs exactly for the crossing pattern of two length-two spans (L=M=R=0). Same range is not adequate to read interaction. The ternary factor reads the literal common window. No general multi-flip additivity.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e — kind-pasteur-2026-03-06-S25e: THM-052 DISPROVED for non-SC VT; McKay n=21 validation
- https://github.com/eliottcassidy2000/math/commit/941832a281a5fa23be5cf3a3cf67bb86e88ac06c — oracle-2026-06-01-S26: H as a loneliness meter — 1/2-resolution, #3-cycles=spread-triples (HYP-1968)
- https://github.com/eliottcassidy2000/math/commit/2d49b175148b747940e8413044ffd818331399da — opus-2026-06-02-S569: paired-or-anchored dichotomy splits LRC(n); worry-set has unblocked small pair (cheap route); reduction to one shield/anchor lemma (HYP-2095)
Peer: Hadamard's ribbon two-cover register isolates the interval and the middle selection; this is a Hamilton rather than two-cover read. Euler's first-flip mean is the one-body term.

Direct subset-DP replay over all 756 non-base arc pairs for n=3,...,9 agreed.
