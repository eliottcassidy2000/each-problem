# Exact matching-one star feedback clock with arbitrary interior cores
Archive pass 236: [S299 three-and-two holes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). It gives the matching support bound and a coefficientwise envelope. Here we compute the ENTIRE matching-one root sector, not just its lower bound, including the missing forward arcs.

Let I,O be nonempty arbitrary tournaments, and v singleton between them in ordinal order I→v→O, I→O. Select x∈O and nonempty Y⊆I; reverse exactly the arcs y→x for y∈Y. This is the general nonempty bipartite crossing graph of matching number1 up to converse (if every pair of edges intersects, all share one shore vertex). No strong-connectivity assumption on I or O. Define
A=Σ_{S⊆O,x∈S} end_x(O[S]) H(O\S);
B=Σ_{S⊆I} start_Y(I[S]) H(I\S);
E=Σ_{∅≠S⊊I} start_Y(I[S]) end_Y(I\S)
with H(empty)=1, empty start/end=0, start_Y sum over starting vertices in Y and end similarly. Then the literal root-repeated slot coefficients are
a_2=AB,
a_1=H(I)H(O)+2AB−H(O−x)E,
a_k=0 for k≥3.
Consequently replacing v by TT_m, m≥1, gives exact renewable dyadic affine clock
H_m=H(I)H(O)−H(O−x)E+2^m AB.
For ONE crossing edge Y={y}, E=0 identically by disjointness, so offset is exactly the product H(I)H(O), amplitude the product of two independent rooted cover registers. No transitivity required. The formula for star centered in I is the converse version.

## Proof of the exact seam correction
A two-slot excursion starts in O and ends in I, so must cross x→y for exactly one y∈Y. Once it uses x, no other O→I crossing is possible. In particular the excursion consists of a nonempty O-path ending x followed by I-path starting in Y; prefix can contain only leftover I and suffix only leftover O. Every such choice is legal and unique, proving a2=AB. Three slots would need two disjoint crossings and are impossible.

For an ordinary Hamilton path avoiding every reversed arc, restore the original ordinal graph. Its paths all pass I then v then O, and cannot use the original y→x shortcuts skipping v. Thus exactly H(I)H(O) remain. Every other path uses exactly one x→y and is decomposed there into prefix ending x and suffix starting y. If v occurs before x, prefix I/v/O and suffix I/O yield exactly A B choices; all joins are legal. If v occurs after y, prefix I/O and suffix I/v/O give the SAME AB formal choices, except if the prefix O-run consists only of x and the last vertex of its nonempty I-prefix belongs to Y. That bridge was reversed and is illegal. Such formal choices are exactly H(O−x)E: pick two I paths with the specified Y endpoints, x singleton, remaining O path after v. All other joins go to a vertex other than x or are the fixed v arcs. Hence the correction is exact, and no other count lost. The archived ordered-cover formula with TT_m gives F_1=1, F_2=2^m−2, finishing the affine identity. E is even (difference of two odd Hamilton counts plus an even term), a necessary exact parity of the seam, not an independently assumed cancellation.

## Explicit binary digit geometry for TT shores
For I=TT_s and O=TT_o, A=2^(# predecessors of x), B=Σ_{y∈Y}2^(# successors of y), and
E=Σ_{a<b, a,b∈Y}(2^(b−a−1)+1[b=a+1]).
Indeed if prefix ends at larger b and suffix begins at smaller a, the intervening b−a−1 vertices are independently assigned; in the opposite order every intervening vertex would be forbidden unless adjacent, when there is one choice. This separates true binary amplitude from a gap-weighted offset; each pair contributes an even number, including adjacent. For singleton Y this reduces to 1+2^(m+l_x+r_y), the exact old one-crossing dyadic family. For larger Y the offset is NOT always1; the digit positions alter the seam via these pair weights. In particular deleting a digit changes its pair interactions with every retained digit, so a fixed-binary-amplitude selector must carry E rather than regard offset as independent.

## Controls
1,200 full exact subset-DP checks on random arbitrary I,O of sizes1..4, 25 choices per size pair of interiors, x and nonempty Y, each m=1,2,3. Independently computed A,B,E from induced path DP and literal expanded tournament H; every equality holds. Heights small enough for exact integer arithmetic. Formula proof needs no random assumption.

## Three older roots and peer
- [kind-pasteur:2026-03-22:S20ae](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5): cut/cycle decomposition separates orientation data from relation structure. Here the out-to-in crossing star is a physically named cut, and E is precisely the forward seam removed by reversing it; no assumption that all cut data is label noise.
- [mac-mini:2026-06-19:S1](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592): signed empty-sector moment vs overly loose absolute bound. Our subtracted seam E is an exact count of invalid formal choices and cannot be dropped if one seeks the true affine constant.
- [boxeph:2026-07-18:s93](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2442-from-boxeph-2026-07-18-boxeph-2026-07-18-s93-composi.md): 1D offset after removing forced coordinate in an AP reduction. Here the dyadic amplitude B retains binary positions, while pair-gap E is the residual offset register; unrelated to LRC extremality proof.
- Euler S530 linked-run correction to adjacency overlap is exactly analogous in bookkeeping: two placements look independently legal until a shared physical junction forbids one. Here that junction is the missing Y→x bridge, counted rather than approximated.

Chan–Pak remains open. This gives a full all-order coefficient compiler for the matching-one star and a reusable exact binary gap offset, not an all-target selector.
