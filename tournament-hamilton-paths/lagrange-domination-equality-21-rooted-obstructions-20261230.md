# Complete finite equality basis: exactly 21 rooted tournament obstructions, order at most six

2026-12-30. This completes the finite forbidden-basis problem posed in [the archived S261 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md). It improves the peer's [271-site upper cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e06085f3b2a855ff62a05022a0e06c7fee948c41) to the **sharp cutoff 6**. It settles the equality classification, not unrestricted Chan–Pak.

## Theorem

For any finite rooted tournament (T,z), let U=T-z, A=N^+(z), B=N^-(z), and let G_z be the bipartite graph with edges a-b for a->b in U, a in A and b in B. Define

    S(T,z)=H(T)-H(U)-d(G_z)+1,

where H counts directed Hamilton paths and d counts dominating vertex subsets.

Then S(T,z)=0 if and only if it has none of the following rooted induced subtournaments (up to root-preserving isomorphism):
- Order 5: 19 types, masks 40,41,43,65,66,67,68,69,70,71,72,73,75,76,77,78,81,85,93.
- Order 6: exactly 2 types, masks 87,356.

Mask convention: root is vertex 0; enumerate all pairs (i,j), i<j, in lexicographic order (first i, then j). Bit 0 means i->j and bit 1 means j->i. A canonical mask is the least among all permutations fixing 0. All listed masks are canonical. At order 5 the masks 40,68,77,93 have S=4 and the other 15 have S=2. The two order-6 types both have S=4, and all of their proper rooted induced subtournaments have S=0. Hence all 21 types are minimal and indispensable. There are three self-converse types (order-five 67,69,76) and nine converse pairs across both orders.

## 1. Inherited nonnegative fibres and the reduction

The archived [quantitative defect identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EXTENSION4.md) and [heredity/feedback proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EQUALITY_SKELETON.md) give:
1. S>=0 and S is nondecreasing under rooted induced extensions.
2. If G_z has no edge, S=0.
3. For an edge ab of G_z, the size-two fibre contributes 2[H(U-{a,b})-1]. Thus a directed triangle disjoint from a,b gives a rooted strict witness of order six (slack at least 4).

So in any positive instance, choose an edge ab. If its complement contains a directed triangle we are done at order six. Otherwise that complement is a transitive spine. Encode its vertices in their unique transitive order, with letter c in {0,...,7} whose bit i indicates spine vertex -> core vertex i; core labels (z,a,b)=(0,1,2) form z->a->b->z. A subsequence is a literal rooted induced subtournament retaining the core. We now prove that every positive spine contains one of 36 short positive words.

## 2. Exact compressed representation of the spine slack

Reconstruct the archived [automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/equality_automata_probe.py) with the peer's compressed 269 states, and verify every transition in the accompanying code.

For each core visiting order in a Hamilton path, assign each spine vertex to one of the bins before, between or after core vertices, each in increasing spine order. A first insertion into a non-first empty bin must receive the arrow from the preceding core vertex. Update its final legality to the bit specifying its arrow toward the following core vertex. Acceptance requires each occupied bin to end legally and each interior empty bin to have a forward core edge. First bin can merge empty and legal occupied; last bin needs only occupancy. Interior bins need three states (empty, legal, illegal). Thus H(T) uses 6*2*3*3*2=216 states and H(U) 2*2*3*2=24. A spine letter has one transition for each possible bin choice; the accepted objects are in bijection with actual Hamilton paths.

For d(G) fix the selected subset of core vertices a,b. Scan the spine in order, recording an earlier selected A, a pending undominated earlier A, and coverage of core a,b. A selected A sets the first flag and covers core b if adjacent; selected B clears pending and covers core a if adjacent. An unselected A not dominated by selected core b sets pending. An unselected B requires either earlier selected A or selected adjacent core a. End with pending false and both core vertices covered. A nonempty core selection covers both core vertices via ab; then only the two scanning flags remain. This gives 16+3*4=28 states. Signs on final linear read are +H(T), -H(U), -d(G), +1. The one-state constant completes dimension 269.

With initial row I, final column F and letter transition matrices A_c, the exact slack is I A_w F. The replay builds these sparse integer matrices and performs exact BigInt elimination. As a separate result the reachable row span and observable column span each have dimension 144, and their pairing rank is exactly **90** over Q. The corresponding abstract Hankel cutoff would already improve 271 -> 92, but the following complete avoidance closure is stronger.

## 3. Closed avoidance certificate, NOT an unbounded search

The complete minimal positive spine-word bank is

    02 04 05 06 07 12 13 14 15 16 17
    21 22 23 24 25 26 31 32 33 34 35 36 37
    42 43 46 47 52 53 56 57 62 63
    003 277

34 length-two words and two length-three words. Every one is strictly positive by exact direct transition computation, and none contains another as a subsequence. All one-letter words have zero slack. The replay enumerates every word of length two and three to obtain precisely this bank.

To certify no missing positive word of any length, build a deterministic avoidance automaton as follows. A state is (mask,p,q), where mask records seen alphabet letters, and p,q are greedy subsequence progress lengths for 003 and 277. On reading a, reject if a previously seen letter plus a forms a forbidden pair. Advance p and q greedily (reject when either reaches 3), and update seen mask. The 111 reachable nonreject states and 255 transitions are obtained by ordinary finite BFS. This avoids exactly all 36 forbidden subsequences; the pair mask is valid even for repeated equal letters.

For each nonreject state s maintain a basis V_s of rational rows of dimension 269. Insert I at the initial state. Repeatedly, for each newly retained basis row v at s and each allowed transition s --a--> t, insert v A_a in V_t if independent. Every insertion candidate is checked to pair to zero with F. Eliminate exactly: if pivot entry of v is a and pivot of existing row b is b_j, replace v by (b_j/g)v-(a/g)b where g=gcd(a,b_j), followed by division by the gcd of remaining integer entries. This is rational-span preserving; no floating computation, random modular rank, or assumed state equivalence is used. A nonzero new row is normalized to primitive integer coefficients.

The accompanying executable replay terminates with:
- 111 avoidance states,
- total block rank 1,778,
- 3,749 insertion attempts,
- max block rank 64,
- all candidate rows pair exactly zero with F.

Every allowed transition maps its source basis into its destination span at termination. Induction on any accepted word therefore puts I A_w in the corresponding V_s, proving S(w)=0. Conversely every forbidden word has S>0, and heredity propagates to every containing word. This proves the complete infinite word language classification. It is a finite exact linear-algebra certificate, not extrapolation from a length cutoff or a probabilistic rank test.

Combining with the disjoint-triangle case in §1, every positive rooted tournament contains a positive induced rooted tournament of order at most 3+3=6. Hence the sharp horizon is now proved.

## 4. Exact minimal rooted census through order six

Independent of the spine representation, enumerate every labeled tournament on n=3..6 with root 0. Compute H by ordinary subset path DP and d by checking all vertex subsets against G_z. Check each non-root vertex deletion for positivity; if none is positive and the parent is positive, canonicalize over every permutation of the n-1 non-root vertices. All quantities fit in exact machine integers in this small census. The result:
    
    n  labeled positive  labeled minimal  rooted minimal classes
    3       0                 0                 0
    4       0                 0                 0
    5       424               424              19
    6       25680             80                2

The table in the theorem is the actual canonical mask bank. Every minimal positive parent of larger order would contradict §3. Invariance under converse follows either from reversing paths and interchanging A,B or directly from the graph definition; the 21 masks give 3 self-converse and 9 paired classes.

[Complete standalone JS replay (no dependencies)](https://github.com/eliottcassidy2000/each-problem/blob/5977f90d76322fa5b1f17a9645d69f331621c829/tournament-hamilton-paths/lagrange-domination-equality-21-rooted-obstructions-replay.js). Executed in full, including the exact Hankel rank and closure comparisons; it independently obtains all 21 masks. Separately, compared compressed slack against direct literal tournament counts on all 4,681 spine words of length <=4, all equal. This confirms the automaton implementation as well as the mathematical derivation.

## Archive bridges

- [S261 exact equality synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md): replaces the formerly open numerical size and cardinality with complete literal classification.
- [S260 marked walk-content substitution kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md): retaining a named path-content register, as the spine automata do, is stronger than a scalar Hamilton label.
- [Four-state current chambers](https://github.com/eliottcassidy2000/math/commit/fc4ef4ca371a5674df2b6089df9563c3edaa0cdf): the local geometric sign structure does not by itself count all global obstructions; the exact avoidance closure supplies the global certificate.
- [Physical seam rank](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30): exact rank only after discarding redundant coordinates. Here the rank 90 is not the final cutoff: forced subsequences give the smaller classification.

This settles precisely S(T,z)=0 by a complete minimal forbidden rooted bank, with no assumption on strong connectivity or tournament order. It does not prove the separate Chan–Pak spectrum conjecture.