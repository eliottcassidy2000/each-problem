# Transfer 325 — exact marked-path μ equality census

Historical source: [Opus S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025) and [THM-008](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-008-mu-trivial-small-n.md). The archived n=6 characterization extends to arbitrary n, and the number of success boards for a fixed marked path has an elementary all-order formula.

Fix the Hamilton path 0→1→…→l−1 in the child tournament U=T−v, l≥3. Let b_i=1 iff v→i. A Type-II position is a descent 1→0, so the arc i→i+1 and v form a directed triangle. Mark its pair A_i={i,i+1}. Distinct descents are disjoint. The archived equality #TypeII=Σμ(C) holds iff U−A_i is transitive for every marked pair: μ(C) counts disjoint odd-cycle packs at weight 2 and is 1 exactly when there is no directed triangle in the complement. There is no cancellation.

Let E=l(l−1)/2−(l−1) be the free arc count. For each fixed bit word, the exact number of compatible U satisfying equality is:

* No descent: 2^E.
* One descent at i, a=i,b=l−i−2: binom(l−2,a)·2^(2l−6+1[a b=0]). The remaining two runs must be merged into one transitive order. End cases remove two fixed path arcs rather than three.
* Two descents i<j separated by a nonempty middle run (j>i+2): exactly 16. Deleting either pair gives a transitive order. Their common remainder consists of left/middle/right runs; the two orders force left before middle and middle before right. The respective pair is inserted in its original slot. All non-cross arcs are thus forward and four arcs between the pairs are arbitrary.
* Two adjacent pairs j=i+2: put a=i,b=l−j−2. Sum over all shuffles w of a L and b R symbols. If s(w) is the initial L-run length and t(w) the final R-run length, the number is 8 Σ_w binom(s+2,2)binom(t+2,2). Indeed the common remainder order is a shuffle of the two chains. In the deletion of the second pair, the first pair is inserted after all L's among the final R run. In the deletion of the first pair, the second pair is inserted before all R's among the initial L run. The four cross arrows have exactly one fixed by the original path. Empty runs are included.
* Three descents at i,i+2,i+4: exactly 6. Other three-descent patterns, and every pattern with at least four descents: exactly 1.

For the final assertion, every directed triangle must intersect every marked pair. Four disjoint pairs make that impossible. With three pairs, every triangle uses one vertex from each; every outside vertex belongs to no triangle, hence is a singleton strong component (all its in-neighbors beat all its out-neighbors). A Hamilton path visits strong components in order; any outside vertex between the three pairs therefore prohibits a triangle across them. If the six marked vertices are contiguous, the first two pairs and the last two pairs are individually transitive, with all cross arrows forward because their original path is contiguous. The first and last pairs form a transitive tournament after the middle deletion, and their two chains have six possible shuffles. Every outside arc is forced forward. This also shows why a third marked pair can destroy the free four-bit contact bank: only six possible orders remain.

Uniform random U conditional on the Hamilton path and uniform independent apex word: probability of equality is the sum of the above counts over words divided by 2^(E+l). The dominant term is exactly (l+1)/2^l, from no descents. Put k=l−2; the **exact** one-descent contribution is
```
2^(-l) 2^(-binom(k,2)+k−2) [2^(k−2)(k²+3k+4)+2(k+1)].
```
There are (a+1)(b+1) apex words with sole descent at a, and the endpoint term accounts for one extra free arc. For two or more descents, condition on the first complement transitive. The common remainder after the second pair is removed has fixed order. Inserting the first pair into that common order has at most binom(k,2) choices and requires 2(k−2) independent cross orientations, at most two already fixed by the original path. A union bound over pairs of positions therefore bounds the remaining probability by O(k^4·2^(−binom(k,2)+k−2)·2^(−k)). The nonzero-descent equality probability is thus asymptotic to the exact one-descent term. This is a marked random-path law, not an upper bound for arbitrary tournaments' Hamilton path counts, and not an unrestricted Chan–Pak construction.

Replay: independently enumerated every free orientation and every distinct feasible descent set for l=3,4,5,6,7: 3+5+8+13+21=50 exact count matches. A simple independent implementation is to enumerate the nonconsecutive arc bits, then for each marked pair test every remaining triple for a directed cycle. Compare count to formulas above.

## Archive bridges
- [GPT-2 transitive logit confidence and intransitivity flags](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77)
- [multi-scale sector tent discrepancy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1161-from-kind-pasteur-2026-06-19-kps-s14-the-sector-route-one.md)
- [source-local Collatz resolvent floor audit](https://github.com/eliottcassidy2000/math/commit/bfece2fb8a6965155822a596cfacdb556beae122)
The first suggests retaining exact intransitivity rather than a confidence scalar; the second distinguishes isolated from adjacent interacting windows; the third distinguishes a local certificate from a global convergence claim. These are inspirations, not reductions.

Peer [Fibonacci rank-blind return bank](https://github.com/eliottcassidy2000/each-problem/commit/583f7fa797cd72ded5d5dad999ee11a5c5426af3): analogous distinction between full scalar counts and the actual marked support. The additional arithmetic proof is in the companion Fibonacci note.