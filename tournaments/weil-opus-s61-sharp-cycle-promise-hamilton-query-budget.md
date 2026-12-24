# Transfer 254/5415 — Opus S61: sharp Hamilton-permutation query budget on a named cycle

**PROVED.** For an unknown labelled n-vertex tournament promised to contain a specified directed Hamilton cycle, n≥4, the exact worst-case adaptive number of binary queries "is this permutation a directed Hamilton path?" needed to reconstruct every arc is
m+1, where m=n(n−3)/2 is the number of unknown chords.
For a specified directed Hamilton path (no closing-edge promise), the lower bound is (n−1)(n−2)/2+1 for n≥4; finite exact equality through n=6. Without any given path, the worst case is at least n!−1 by the transitive tournaments alone. These results concern the *membership oracle*, not access to the already enumerated complete language, and not computing the number of paths.

Historical [S61](https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4) and [THM-4807](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4807-untraced-arcs-are-cycle-closing-chords-elementary-legal-path-reconstruction-endpoint-decoder-one-guard-separation.md) establish full named path-language reconstruction; the budget above is additional information structure.

## 1. Sharp lower bound

A permutation using only cycle arcs is one of the n cyclic rotations, so its response is known. A permutation using exactly one chord would require cutting two cycle arcs, leaving two directed intervals. The two possible orders of the intervals connect their endpoints by one of those very cycle arcs, not a chord. Thus every nonconstant first query requires at least two unknown bits with specified signs. (A word with a reversed fixed edge has constant answer no.)

The initial cube has 2^m possible boards. A nonconstant first query has yes-set of size at most 2^(m−2), leaving at least 3·2^(m−2) on the no branch. With only m−1 further binary answers that branch cannot be distinguished. Hence m+1 is necessary.

For a fixed Hamilton *path*, the only genuinely one-chord read is its closing edge: omitting one of the n−1 fixed arcs leaves two intervals, whose reversed order uses last→first. With m'=(n−1)(n−2)/2 unknown chords, either the first nonconstant query requires at least two, and yields the same lower bound, or it determines precisely the closing edge. The cycle-forming response leaves the cycle cube of m'−1 unknowns, whose worst-case budget is m'. Total ≥m'+1. This argument remains valid for n=4.

## 2. Initial two-chord bank

Label the given directed cycle 0→1→...→n−1→0. Put a=n−4, b=n−3, c=n−2, d=n−1. The three following permutations use exactly the two unknown pairs {a,c}, {b,d}, with all other arcs fixed by the cycle. For n=4 an empty range is simply omitted.
- (b,d,0,1,...,a,c) tests a→c and b→d.
- (0,1,...,a,c,d,b) tests a→c and d→b.
- (c,a,b,d,0,1,...,a−1) tests c→a and b→d.
Ask these until a yes, or after three no answers infer c→a and d→b. In all cases two chord orientations are now known at cost at most three. There is no need to ask the fourth pattern.

## 3. One known chord unlocks every other chord

All site identifiers are cyclic mod n. Let a known chord be u→v, and let x be any site on the clockwise interval [v,u−1]. The three cuts after u, after v−1, after x partition the cycle into nonempty directed interval paths
I=(u+1,...,v−1), J=(v,...,x), K=(x+1,...,u).
Because u→v is known, KJ is a directed path. The two permutations KJI and IKJ test exactly one additional edge, respectively x→u+1 and v−1→x+1; their orientations are read from one yes/no answer. If the tested pair is already known, no query is used.

Write d for the clockwise length from u to v, 2≤d≤n−2. In particular:
- x=v+1 is allowed and yields the translated pair {u+1,v+1}. Repeating fills the entire cyclic translate orbit of any known unordered chord; the orientation at the new site need not agree.
- x=v gives {u+1,v} of clockwise length d−1, whenever this is an unknown chord.
- x=v+2, when d≤n−3, gives {u+1,v+2} of length d+1.
These statements depend on the known *directed* orientation. For unordered circular distance k=min(d,n−d)<floor(n/2), either d=k or d=n−k. The choices d+1 and d−1 respectively yield distance k+1 (the required x is allowed since k≥2 and k<floor(n/2)). For distance k>2, choose the opposite change to reach k−1. In either direction every new unordered pair is then readable in one query by the same three-cut rule. Thus starting with either of the two initial named chords, fill all chord distances and all cyclic translates. No predicates with two unknown arcs are needed after the initial bank.

Each of the remaining m−2 chord orientations costs at most one question. Total ≤3+m−2=m+1, matching the lower bound.

## 4. Integer exact query census

Each query is a literal conjunction of its unseen oriented arcs, unless a reversed fixed edge makes it identically false. Enumerate every permutation and collapse identical Boolean response masks. On the candidate subset S and remaining budget k the exact recursion is success when |S|≤1; failure when |S|>2^k; otherwise try every nonconstant mask whose two restricted answer sets each have size ≤2^(k−1), and recurse both. Exact BigInt bitset calculation:

| n | promise | unknown chords | nonconstant response masks | minimum worst-case budget |
|---|---|---:|---:|---:|
|3|path|1|1|1|
|4|path|3|8|4|
|4|cycle|2|4|3|
|5|path|6|45|7|
|5|cycle|5|35|6|
|6|cycle|9|227|10|
|6|path|10|278|11|

The cycle theorem covers every n, without relying on this census. The path case has exact lower bound at every n≥4 but only the displayed finite upper checks here. An all-order path upper bound needs a separate constructive analysis when the closing edge points forward.

## 5. Independent small-board closure controls

For each n=4,...,7, enumerate all 2^m chord orientations and every seeded known chord. Enumerate all permutations using exactly two chords and otherwise only the directed cycle; connect each signed chord literal to the other unknown chord pair. The closure from each seeded true literal reaches all chord pairs in every board; the counts of boards are 4, 32, 512, 16384. This is a computational check of the three-cut proof, not its basis.

## Cross-archive directions

- S61's [strong-component/endpoint decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/legality_language_goldbach_free_perfect_companions_20261026.md) uses the full traced graph, whereas we buy each orientation with a minimal binary oracle budget.
- [Two-sheet nonbacktracking cycle chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_nonbacktracking_branch_character_sieve_levels_20261026.md): the cuts change order while keeping internal arcs, like a typed passage across sheets; the propagation here is on actual named pairs, not a spectral surrogate.
- [Module shattering](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/module_shattering_lines_carousel_finite_field_20261026.md): the terminal-pair witness of a line partner also depends on its named order, not just H. 
- Peer [three-bin conference erasure bank](https://github.com/eliottcassidy2000/each-problem/commit/98aaa54c33a76a48150c33cc09373c393e8614aa) demonstrates a different exact resource threshold: three scalar moments recover three known missing labels. Here the first nonlinear two-bit bank costs one unit over the information lower bound, then all later reads are one-bit.

No prime-gap, Gilbreath or other conjecture claimed.
