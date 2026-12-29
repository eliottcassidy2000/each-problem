# The sharp rooted-triangle matching guarantee is two thirds

In a regular tournament on 2m+1 vertices, for any chosen root v, connect its outneighbors A to its inneighbors B by the arcs directed from A to B. A matching is a family of directed triangles through v and otherwise disjoint. For m≥2 the smallest possible matching number, over regular tournaments and chosen roots, is
```
ceil(2(m+1)/3).
```
For m=1 it is one. Thus a perfect rooted matching is false in general; the first failure is at order 11 (m=5). This sharpens the [two degree inequalities in the peer calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798503242251059) and supplies an exact threshold for the input to the [rooted triangular factorial fence](https://github.com/eliottcassidy2000/each-problem/commit/38471caaf92678193bdf9d8a0f9685692bbf79ca), not a joint bound on forbidden cross contacts.

**Lower bound.** For a Hall subset X⊂A with x>0, set Y=N(X) of size y and Z=B\Y. If Z is empty the Hall expression m−x+y is at least m. Otherwise sum outdegrees in X and in Z. X loses to the root and all of Z, hence
```
mx ≤ x(x−1)/2 + x(m−x) + xy, so y ≥ (x+1)/2.
```
Z beats the root and all of X, hence m≥1+x+(m−y−1)/2, so y≥2x−m+1. Taking two thirds of the first bound for y and one third of the second gives y≥x+(2−m)/3. Hall's deficiency formula now gives m−x+y≥(2m+2)/3; the empty subset contributes m.

**Extremal construction and equality at m=3t+2.** Use A=X∪P and B=Y∪Z with |X|=|Z|=2t+1, |P|=|Y|=t+1. Make X and Z regular. Put Z→X, X→P∪Y, and P∪Y→Z. Set the root's outshore equal to A. On P∪Y put any tournament with internal outdegrees t+1 in P and t in Y; obtain it by deleting a vertex from a regular (2t+3)-tournament, with the vertices that lost to the deleted vertex forming P. All total degrees are 3t+2. X sees exactly Y and has Hall deficiency t. Conversely at this residue class equality forces equality in both degree inequalities for some Hall subset, hence these sizes, regularity of X,Z, and all the displayed cross directions. The remaining tournament on P∪Y must have exactly the two stated scores.

**Fill the following two values of m.** Any regular (2m+1)-tournament extends by two vertices a,b: choose m+1 old vertices which b beats and which therefore beat a, reverse those choices on the other m, and put a→b. Then all new and old degrees are m+1. Include v and all of X among the m+1 old vertices b beats (their total fits). So a is a new outneighbor of v, b a new inneighbor, and b beats X. The Hall subset X retains exactly its original Y and its deficiency t. Repeat up to twice. This produces the ceiling bound for m=3t+3 and 3t+4, covering every m≥2. In particular t=1 gives a regular order-11 obstruction, with matching size exactly four at v.

Archive lenses: [intersected-ledger coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24339-L24347) suggests binding both shore inequalities on the same Hall cut; [named smoothing switchboard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47370-L47378) keeps the complementary contact bank before scalarization; [through-root cycle obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66766-L66774) is why the root mark matters, although the present triangles are ordinary directed cycles, not GLMY path chains. No assertion that this bound solves unrestricted Chan–Pak or determines prime Hamilton values.
