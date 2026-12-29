# S7048: blue metagraph loops are quadratically rare; exact centralizer replay through order 16

Read all of the pinned source package ([README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_score_rotor_mirror_20261207/README.md), [folded controller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_score_rotor_mirror_20261207/FOLDED.md), [census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_score_rotor_mirror_20261207/census.cjs)). Executed the original full and blue-only replay through the stated orders. The exact odd-order loop exclusion and even score-displacement test are in the source. Here is an all-order upper bound on the exceptional loop bank and a distinct exact algorithm.

## Fixed frame and signed equations
Let n=2k, alpha(i)=n-1-i. A blue port is a tournament T with the forward spine S={(i,i+1)} and reversal-converse symmetry alpha. Let phi reverse all chords (non-spine arcs). A blue loop is T isomorphic to phi T. Both boards have alpha as anti-involution. An isomorphism g can be chosen commuting with alpha: the anti-involutions of phi T are conjugate by Aut(phi T), since ordinary tournament automorphism groups are odd (no involution can swap an arc's endpoints) and their extension by converse has twice that order; apply Sylow conjugacy. Correct g by such an automorphism. Thus h=alpha g lies in the centralizer C2 wreath S_k and satisfies hT=T^S, the board obtained by reversing exactly the spine. The converse implication is immediate.

Assign one fair bit to each alpha-orbit of unordered arcs before conditioning the k independent spine comparisons. With the ascending endpoint convention, reflection followed by converse makes the two bits equal on each alpha-orbit. For a candidate h, the bit equation for e={u<v}, x=h(u), y=h(v), is
    X_[{x,y}] XOR X_[e] = [x>y] XOR [|x-y|=1].
Fix every spine orbit to 1. This is an exact affine signed graph: each component contributes one independent bit unless pinned, or none if pinned; inconsistent parity cycles or incompatible pins reject the candidate. Hence if there are d free components, precisely 2^d boards fit that h. Union the actual board masks across candidates (not their counts, unless disjointness verified). This is much smaller than enumerating 2^{k(k-1)} blue ports at moderate k. It is not a formula for distinct unmarked loop classes.

## All-order quadratic rarity
For n>=64, a loop candidate h has few fixed sites: its fixed set is independent in the path S, since a pair of fixed vertices cannot be reversed by hT. Thus at most n/2 fixed vertices. On the set B where h(v)=alpha(v), every pair is reversed, by anti-equivariance. Its image must lie in S, so binom(|B|,2)<=n-1 (in fact the path is triangle-free, giving |B|<=2, but the weaker bound suffices). Therefore at least n/4 vertices v satisfy h(v) not in {v,alpha(v)}, using n even and n>=64.

For each such v, except the at most three choices w=v,h(v),alpha(h(v)), the unordered arc e={v,w} has h(e) outside {e,alpha(e)}. There are at least n(n-3)/8 distinct unordered tests, each connecting two different alpha-orbit bits. A bit appears in at most four tests: at most two source arcs and at most two image arcs. Greedy disjoint selection retains at least one eighth of the tests (select an edge between bits and delete every test incident to either endpoint). Each retained equation has probability 1/2 on independent fair orbit bits, regardless of its prescribed sign. Thus each candidate has unconditional probability at most 2^{-n(n-3)/64}. Conditioning the k independent spine comparisons costs at most a factor 2^k. Union over the 2^k k! centralizer candidates gives
    P(blue port is a loop) <= 2^{2k} k! 2^{-n(n-3)/64} = 2^{-Omega(n^2)}.
This strengthens the score prerequisite: a proportion exponentially small on the quadratic scale, not just the n^{-1/2} zero-displacement slice. A loop has two ports, so the same fraction holds among blue physical lines. No unweighted class-rarity assertion follows without another counting argument. Compare Cauchy's fixed anti-orbit independent-bit rank and Lagrange's first alias radius: the new point is that the exact spine mismatch forces any relabeling to move a positive fraction of sites, unlike an arbitrary small edit.

## Exact replay
[Standalone C++ parity union-find](https://github.com/eliottcassidy2000/each-problem/commit/0c77e337831ec65a00f58a6f48b64690b5f4c36a). Independent replay through n=16; columns: n, candidate centralizer size, consistent maps, max free dimension among consistent maps, union size (ports), lines.

    4       8          2    0    2       1
    6       48         4    0    4       2
    8       384        8    0    8       4
    10      3840       48   0    48      24
    12      46080      176  0    176     88
    14      645120     576  0    576     288
    16      10321920   3712 0    3712    1856

All original counts through 10 agree. At these orders every consistent map determines one port and distinct consistent maps give distinct ports. This is finite evidence, not an all-order zero-free-dimension theorem. Next test: prove or disprove that every signed orbit component of a consistent h meets a pinned spine orbit. The exact rank bank can detect that claim directly. These are marked blue line loops, not the ordinary metagraph single-arc edit loops, nor a Chan–Pak attainment result.
