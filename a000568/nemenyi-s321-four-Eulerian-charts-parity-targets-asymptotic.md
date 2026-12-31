# S321 transfer: four Eulerian chart interpretations, exact parity targets and doubled odd-order coverage

Historical source: [S321 actual code and census](https://github.com/eliottcassidy2000/math/commit/9015f553386dbbf3402952f012ffad0d5087acd4). For an ordered directed Hamilton path P=(v_0,...,v_(n-1)), A contains natural tiles and path edges, B=complement A; C=B union path edges, D=complement C. The source's line "C+D=K_n minus base path" is incorrect: C and D are full complements.

Let r_i=outdeg(v_i)+i (mod 2), e_i=1 exactly for i=0,n-1, u_i=1, and epsilon=(n-1) mod2. Its four graph degree boundaries are exactly

A:r; B:r+epsilon*u; C:r+epsilon*u+e; D:r+e.

This follows by counting forward arc neighbors before and after each position; complement toggles n-1 parity, changing the path edges toggles only the endpoints. Thus for odd n A/B and C/D coincide in boundary, whereas at even n the four targets are different. For n>=4 the nonpath-edge incidence graph is connected, so every target gives precisely 2^(binom(n-1,2)-n+1) masks per fixed path, with the two/four targets disjoint. None asserts an unmarked bijection.

## Exact finite ordinary-class replay
For each labelled orientation at n=3,...,7, skip already visited permutation orbits; on its representative enumerate all ordered Hamilton paths and test the four boundary formulas, marking all labelings in the orbit. Counts (total classes, A, B, C, D, union, intersection of A/B and C/D pairs):
3: 2, 1, 1, 1, 1, 2, 0
4: 4, 1, 1, 1, 1, 2, 1
5: 12, 3, 3, 2, 2, 5, 0
6: 56, 13, 14, 20, 22, 27, 20
7: 456, 130, 130, 118, 118, 248, 0
This recovers the archived order-five 5/12 union; at seven the union is 248/456. The four readings do not simply add four independent chances; at six the union 27 includes a 20-class overlap of the two pairs.

## Sharp asymptotic coverage
Let U_n be probability (uniform labelled or uniform isomorphism class) that some ordered path yields at least one Eulerian chart.

For n=2m+1 the A/B condition is a path with alternating score parity E,O,E,...,O,E, so exactly m vertices have odd score. The C/D condition toggles the two end positions of that target, requiring exactly m+2 odd scores and the path O,O,E,O,...,E,O,O. The two events are disjoint by actual score count (for m>=1). For n=2m every target has exactly m odd scores, because complement flips a balanced sequence and toggling both distinct-parity endpoints preserves its count.

A uniformly random labelled tournament's score parity vector is uniform on the single affine parity hyperplane (incidence rank of K_n over F2 is n-1). Hence odd-order probability is at most [binom(n,m)+binom(n,m+2)]/2^(n-1), and even-order at most binom(n,m)/2^(n-1). Both are asymptotically attained. The ordinary alternating A construction was proved in [S319 transfer](https://github.com/eliottcassidy2000/each-problem/commit/f81b2854aa9c9faeba818d31e66b99c019caa3c3). We prove the remaining odd-order C construction below.

Fixed parity pattern O of size m+2, E of size m-1. Pick three distinct named O-vertices a,c,d. Temporarily remove a,d, with c the extra O vertex in the core. Conditional on the named score parity vector, the cross O-E orientation bank has the independent fair law conditioned on ONE total parity, by internal incidence rank (two shore sum constraints imply each other). Thus any exponentially small or o(1) failure bound for independent cross orientations costs at most factor two. Use only cross edges to obtain, with probability 1-o(1), alternating core Hamilton paths ending c with a start set of size Omega(m).

Here are the details of that strengthened marked construction. Put b=m-1. Split the b O-sites other than a,c,d and b E-sites into equal-size paired banks O1,E1 and O2,E2 of sizes ceil(b/2), floor(b/2). Perfect match O1->E1 and O2->E2 independently by their cross banks; dense fair matchings succeed whp by Hall's union bound. If b odd, reserve an E1 site beating c, and its matched O1 site as a spare two-chain; the independent E1-c column supplies one whp. Match the remaining E1 sites to O2 by arcs E1->O2, yielding k=floor(b/2) four-site chains O-E-O-E. The untouched E2-to-O1 cross bank over full-chain endpoints gives an independent G(k,1/4) mutual-link graph. By the constant-density random-graph Hamiltonicity theorem (source in S319), whp it has a Hamilton cycle. Break it at any place, traversing the links in a fixed cyclic direction: the full-chain final slot determines a different start for every break. If there is a spare chain, require the terminal full-chain end to beat the spare start (untouched column), then append the spare and c. Without spare, require the terminal full-chain end to beat c (untouched column). In either case at least k/3 terminal slots are legal whp by a binomial tail. Thus there is a pool of >=k/3 distinct starts of core alternating paths ending c. All choices depend only on the cross orientations.

Conditional on the cross bank AND the parity pattern, the internal O-edges are uniform in an affine degree-parity fiber of K_O. The bank of edges from a to that start pool is jointly uniform: deleting these edges leaves a connected graph (a is still joined to c,d and the complement without a is complete), so every assignment to them admits the same number of residual internal completions by incidence rank. Hence a beats some legal start with conditional probability >=1-2^(-k/3). This can be demanded for all six assignments of the named triple (a,c,d) by a finite union bound. Pick one assignment for which c->d in the actual tournament; then prepend a, append d to the selected core path. Its parity word is exactly the C/D target. No independence assumption on the final c->d edge is necessary. Conditional success tends to one for every named parity pattern of the required size.

Therefore
odd n: U_n ~ 2 sqrt(8/(pi*n));
even n: U_n ~ sqrt(8/(pi*n)).
Each exact finite upper bound and its asymptotic attainment are as above; all four interpretations still miss a fraction tending to one of ordinary tournament classes. Uniform isomorphism class transfer follows the exponentially rare automorphism bound in S319. This establishes an all-order distinction between complement symmetry (global parity) and the two marked endpoints (local boundary).

Connections: [S320 least Eulerian edit](https://github.com/eliottcassidy2000/each-problem/commit/d016ac2ae8c0aaef7d9e874dc67d15c596844e9b); [endpoint-sensitive two-cover product](https://github.com/eliottcassidy2000/each-problem/commit/d315d7094c329c18c848de23f988daf51c7cbe0e). Historical lenses: [normalized signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [forced root perspective](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). The parity test and limit pertain to all-even-degree graphs, not Royle's automorphism-character even graphs.
