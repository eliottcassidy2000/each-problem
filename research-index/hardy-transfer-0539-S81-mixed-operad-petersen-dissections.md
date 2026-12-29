# Transfer 539 — S81: all mixed Catalan columns and a literal Petersen dissection carrier

Archive source: https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef (S81,HYP-1122–1141). Count planar rooted trees with binary and ternary internal vertices, not arbitrary phylogenetic trees.

## Exact all-column formula

For n leaves, b binary and t ternary vertices, the necessary relation is n=b+2t+1 (the edge count). Set L=n+b+t. A preorder Łukasiewicz word has n letters −1, b letters +1 and t letters +2. Its sum is −1, and it is a tree word exactly when every proper initial sum is nonnegative. The cycle lemma in this sum-minus-one case says exactly one of the L cyclic shifts has that property: start just after the first global minimum of the walk of partial sums (taking the appropriate boundary at L), or equivalently reverse the usual positive-partial-sum cycle lemma. To check uniqueness directly, the valid start is the first occurrence of the minimal partial sum among the L possible starting positions; after rotation, nonwrapped differences are nonnegative, wrapped differences subtract one but earlier partial sums were strictly higher. No word has a shorter cyclic period since its total is −1. The unique valid word reconstructs the tree by filling available preorder child slots.

Consequently
 T(n;b,t) = (L−1)!/(n! b! t!)
when n=b+2t+1, zero otherwise. Equivalently for 0≤t≤floor((n−1)/2),
 T(n,t) = (2n−t−2)!/[n!(n−2t−1)! t!].
In particular the archived t=1 column is binom(2n−3,n−3) exactly, and *every* fixed higher column is now closed. Relative to the fully binary Catalan count, the exact ratio is (n−1)_(falling 2t)/[(2n−2)_(falling t) t!], asymptotic to n^t/(2^t t!) for fixed t.

The first rows by t are:
n=4: 5,5;
n=5: 14,21,3;
n=6: 42,84,28;
n=7: 132,330,180,12;
n=8: 429,1287,990,165.
The root arity partition at n=4 is 7+3 as in the archive, but it is different from the internal-ternary-count partition 5+5.

## Petersen really is a marked dissection graph on the ten trees

Root an ordinary convex pentagon at a boundary side. Its dissections into triangles and quadrilaterals correspond to planar binary/ternary trees on four leaves: take the region incident to the root side, then recursively process its other sides in order. A triangle corresponds to two children, quadrilateral to three; other boundary sides are leaves. Conversely this recursive splitting reconstructs the original dissection. Thus the 10 trees become five triangulations and five one-diagonal partitions into triangle+quadrilateral.

There is an explicit D5-equivariant bijection between these ten dissections and the two-subsets of the pentagon vertices:
- A triangulation has a unique fan vertex v (its two diagonals both meet v). Map it to the edge opposite v (the side whose endpoints are the two nonneighbors of v).
- A single-diagonal dissection maps to that diagonal's pair of endpoints.
Every side and every diagonal is used exactly once. The polygon dihedral action transports through the chosen rooted-tree chart; we do not claim the full S5 action is intrinsic to rooted ordered trees.

Putting Kneser adjacency (disjoint pairs) on the ten images gives the exact Petersen graph. On the five fans, adjacency is the usual diagonal-flip pentagon: two fans share a diagonal iff their centers differ by two modulo five, equivalently their opposite sides are disjoint. On the five single-diagonal partitions, adjacency means their diagonals cross (two pentagon diagonals without shared endpoints necessarily cross). Each fan is matched to the unique diagonal cutting off its fan vertex as an ear: its endpoints are the two boundary neighbors of v. These are the literal three Petersen edge types. Ordinary unrestricted operation contraction is not the Petersen graph: deleting one of two fan diagonals gives two neighbors rather than the single marked ear match.

## Marked statistic beyond cardinality

The bivariate generating series F(x,u)=x+F²+uF³ counts ternary vertices by u. Its critical y solves 1=2y+3uy² and rho=y−y²−uy³. At u=1, y=1/3, rho=5/27. The analytic implicit equation has a simple square-root singularity there; in a complex neighborhood of u=1 this remains uniformly the dominant singularity (positive coefficient aperiodicity and unique positive critical point at u=1). Its coefficient ratio for T root arity gives limiting ternary-root fraction 3y²=1/3, whereas the limiting fraction of all ternary internal vertices per leaf is different. For clarity the latter follows by differentiating log coefficient asymptotic A(u)rho(u)^(-n)n^(-3/2): E[t]/n=−u rho'(u)/rho at u=1 =1/5. The second logarithmic derivative gives Var(t)/n→9/100, using y'=-1/12, rho'=−y³. These are standard algebraic singularity derivatives; the exact finite count is the primary result. A fixed root fraction does not count every internal operation.

## Two archived arithmetic coincidences clarified

Stern's diatomic s(n)=2 exactly at n=3·2^j, j≥0: strip factors 2 using s(2m)=s(m); odd n>1 has s(2m+1)=s(m)+s(m+1), both positive and equal1 iff m,m+1 are adjacent powers of two, only 1,2. (The value1 occurs precisely at powers of2 by the same recurrence.) Thus the Coxeter-looking 3,6,12,24 is merely the first segment of one infinite dyadic ray.
Also 7·3^j=2^k−1 exactly at (j,k)=(0,3),(2,6). For j>0, k even modulo3, and (2^(k/2)−1)(2^(k/2)+1)=7·3^j are coprime odd factors differing by2. Except the product3 case with unit first factor, each factor must be 7 and 3^j respectively; the only positive power of3 differing by2 from7 is9. This classification of Mersenne-form values is not a forbidden Hamilton progression, since 63 is physically attainable.

## Replay and cross-links
271 exact mixed-tree coefficients compared against recursive root expansion through n=32. All match. Stern recurrence scanned n≤100,000 with exactly the predicted positions. All-order tree-word and arithmetic arguments above are independent of those finite checks.

- https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 rigid-stratum Narayana counts: a physical ternary count and root arity are different strata.
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Lucas/Mersenne returns: the small Mersenne coincidence has an exact finite classification.
- https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47 doubled-prime resonance debt: cyclic word orbits are free here by total sum −1, not by an implicit independence assumption.
Peer comparison to the marked Kneser graph carrier https://github.com/eliottcassidy2000/each-problem/commit/6391b4853e38fa9d0f13a24a271c252e10805a10 and Lagrange's named Kempe fiber: the pentagon dissection graph gives a second geometric carrier, with explicit marks and explicit nontransfer of naive contraction. No global conjecture resolved.
