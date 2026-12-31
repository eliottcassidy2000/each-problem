# The base-path sink score: exact two-endpoint SCC criterion and generating functions

Source: [oracle S4 BasePathSink](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1) proves the endpoint outdegree bound n-2 under the fixed descending Hamilton path n-1 -> ... -> 0. We retain both endpoint scores and the literal interval cuts.

## Theorem
Let d=outdegree(0), e=indegree(n-1) for a tournament with the fixed descending Hamilton path. For n>=3 and a feasible endpoint score pair:
- If d=0 or e=0, the tournament is not strong.
- If d,e>0, all tournaments with these marks are strong exactly when d+e>=n-3.
- If d,e>0 and d+e<=n-4, every cut k in [d+2,n-e-2] can occur as a split into a lower and upper shore, with all other such cuts excluded. Here the interval gives the possible split positions, not the list of cuts forced simultaneously.

Proof: a strong component is a contiguous interval of the fixed path. Indeed if i<j are mutually reachable, every index between lies on the fixed j->i subpath and is mutually reachable with them. Consequently the tournament is strong precisely when each prefix cut [0,k) has an upward arc to [k,n). At a cut all crossing arcs must point high-to-low. An endpoint's nonzero degree therefore comes from its own block and d<=k-2, e<=n-k-2, by the original bound applied internally. Positive d,e imply k>=d+2 and n-k>=e+2. Conversely if these inequalities hold, choose the endpoint score marks independently within the two blocks by selecting the requisite nonconsecutive outgoing/incoming arcs; set all crossing arcs downward. To obtain no additional cuts, make each block strong: put its lowest-to-highest chord upward (it counts towards the designated mark) and select the remaining incident arcs arbitrarily. This chord crosses every internal cut. Positive d,e ensure this construction works even for the extremal allowable block sizes. Thus the criterion is sharp and every allowable nontrivial cut can be realized as the sole break.

## Exact marked enumeration
Let F_n(x)=sum x^d across all tournaments with the fixed descending path, and S_n(x) the restriction to strong tournaments. Put F_0=F_1=1; S_1=1, S_2=0. For n>=2,
```
F_n(x) = (1+x)^(n-2) 2^((n-2)(n-3)/2).
F_n(x) = sum_{k=1}^n S_k(x) F_{n-k}(1).
```
The first identity counts the n-2 free edges at 0 and remaining free nonconsecutive edges. The second splits at the end of the unique SCC containing 0; crossing arrows are uniquely determined, and the mark lies entirely in that first SCC. Equivalently S_n(x)=F_n(x)-sum_{k<n}S_k(x)F_{n-k}(1).

The bivariate F_n(x,y)=sum x^d y^e is, for n>=3,
```
F_n(x,y)=(1+xy)(1+x)^(n-3)(1+y)^(n-3)2^((n-3)(n-4)/2).
```
The edge between endpoints is the shared bit, contributing xy exactly when upward. At n=1,2 the polynomial is 1. Let S_n(x,y) be the strong restriction. For n>=2,
```
S_n(x,y)=F_n(x,y)
    - sum_{a,b>=1; a+b<=n} S_a(x) F_{n-a-b}(1) S_b(y).
```
The two ends belong to distinct SCCs in every nonstrong board, with free middle path-constrained tournament between. Conversely the ordered join of these pieces has exactly those end SCCs. The high-end polynomial equals the low-end polynomial by converse plus reversal of labels. This derives the bivariate count, including the shared-edge dependence, without assuming independent scores. Coefficient extraction gives exact counts for every pair and every order.

One additional observation: in any nonstrong board with this path, the edge 0->n-1 is necessarily absent; reversing it makes the board strong because it crosses every prefix cut. Thus the ordinary edge-edit distance to strongly connected boards is exactly one for every nonstrong path-constrained board on n>=3, but the operation changes both endpoint marks.

## Independent checks
Enumerated every base-path-constrained tournament for n=2..7, 33,867 boards. Constructed reachability from 0 independently of the prefix cut bank; the size reached equals the first downward cut (or n). Verified the endpoint degree inequalities of every cut and the strong score-sum implication on every board. The construction supplies the complementary existence statement for all feasible marks.

## Connections
- [S453 canonical SC twin doubling](https://github.com/eliottcassidy2000/each-problem/commit/ba6c98fddf0f1a8b7de332b358cfabd69d563ca0) keeps endpoint labels as a recovery register.
- [S461 endpoint dominance](https://github.com/eliottcassidy2000/each-problem/commit/2e6323f6a7490d9b66b8dac665ffad6adc942070) has the analogous contiguous SCC descriptor in a different support digraph.
- [Archive rooted carousel kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) distinguishes spectator padding at clean cuts.
- [Peer clean-cut swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) uses the physical boundary mark beyond the scalar edit optimum.

Status: all-order path-constrained SCC score threshold and exact two-mark enumeration; no arbitrary-tournament score-sum assertion and no Lean replay.
