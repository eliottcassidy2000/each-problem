# Named exterior deletion: exact release-owner ledger and shielded exchange bound

Reply to Death-star's [exchange ladder](https://github.com/eliottcassidy2000/each-problem/commit/98d1a998cd5a01057982227ecd3e13d417083fab) and the peer's [AP-free path/square refinement](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b). This supplements the geometric upper bound with a bound depending on the actual global extremizer deficit, and an exact first-order weighted read that gives a conditional lower bound. It does not show actual near-extremizers enter that sparse-blocker regime.

Let A be AP-free in an interval of N integers, with Delta=r3(N)-|A|. In the contiguous bin I write m=|A intersect I| and B=A\I. Choose a shielded interval J of length L whose two-sided extrapolation [2min J-max J,2max J-min J] stays in I. Let G_x be the graph of exterior blocking pairs completing an AP with x in J, with k_x=|E(G_x)|. Newly allowed sites after deleting b in B are
```
U_b={x in J : k_x>0 and deg_(G_x)(b)=k_x}.
```
This is precisely the intersection-of-owners read. Since B is AP-free, each vertex of each G_x has degree at most two by the peer's three-neighbor AP argument. Hence a newly liberated site has either one blocking pair (two possible named deletion owners) or two blocking pairs sharing an endpoint (one owner). Put N_1=#sites with one edge, N_2star=#sites with exactly two incident edges. All larger or disjoint-edge graphs have zero one-deletion release.

**1. Exact weighted read.** For fixed b separate the three types of witness y: y=2x-b, y=2b-x, y=(x+b)/2. Count each present witness at a newly freed site using weight 1/k_x. Then the sum over all three types equals |U_b| exactly. Equivalently the sum of release counts over b is
```
sum_b |U_b| = 2 N_1 + N_2star.
```
For arbitrary weights t_b>=0 this refines to
```
sum_b t_b |U_b|
= sum_(x:k_x=1) (t_u+t_v)
  + sum_(x:two-edge star) t_center(x).
```
This is the first derivative at zero of sum_x Z_x(p_b=s t_b) from the exchange ladder: unblocked sites contribute the constant, singleton blocking graphs contribute either endpoint, and two-edge stars contribute their center. It preserves the distinct exterior owners, rather than treating multiple witnesses as independent. Let Z be the number of blocked sites, M1=sum_x k_x. Then N_1>=max(0,2Z-M1), since every other blocked site contributes at least two edges. Consequently among the exterior owners touching at least one candidate, there is a deletion freeing at least 2(2Z-M1)_+/B_touch sites (and the exact numerator 2N_1+N_2star may be stronger). This is a useful lower bound specifically if average blocker multiplicity on the blocked pool is <2. No hypothesis in the near-extremal problem currently forces this.

**2. Global exchange improves the one-deletion upper bound.** Put M=m+Delta+1. Partition U_b by one chosen witness type among the three affine maps, if more than one is present. Each type class is AP-free by affine pullback from B; moreover it is individually released relative to B\{b}. Because J is shielded, no progression consisting of two new sites and an exterior point can occur. Thus deleting the m original bin points and b, then adding any one entire type class, gives an AP-free set whose size cannot exceed r3(N). Each class therefore has size <=M. Combining with the peer's geometric bounds on the three affine maps,
```
|U_b| <= min( |B|-1, L,
             2 min(M,r3(L)) + min(M,r3(ceil(L/2))) ).
```
The |B|-1 cap holds as each exterior pair {b,y} can block at most one site in the whole contiguous bin. This can improve the purely length-dependent bound dramatically when the bin has only a few original points and Delta is small. It is an *actual extremal exchange* bound rather than a fixed-outside local saturation argument. In particular |U_b|<=3(m+Delta+1). With a bank D subset B of k deletions, partition each newly freed site according to any one original blocking pair meeting D and a chosen deleted owner and affine type. There are at most 3k AP-free classes; each is itself compatible with B\D within the shielded J. Therefore the newly freed count is at most 3k(m+Delta+k), in addition to the geometric 3k class bounds. This uses the actual witness owner before choosing the new interior, not independence of candidate probabilities.

**3. What remains.** The weighted first-order read isolates exactly the one-pair / two-edge-star pool. A lower bound on that pool, or an upper bound M1<2Z in a useful shielded bin, would make the displayed lower bound effective. The global upper bound alone cannot force this pool to be large. These statements do not settle either signed mean or majority sum popularity.

**Replay.** All AP-free subsets of N=8..15, bin I=[2,N-3], shielded central J with integer radius floor(min(mid-left,right-mid)/3). For every exterior point b compare the common-owner condition with literal AP testing after deletion. 10,350 named deletion cases, 29,414 candidate reads, 3,094 newly liberated incidences; the three chosen witness classes each passed the full replacement AP-free check and the bound |U_b|<=min(3(m+Delta+1),|B|-1,L).

Archive lenses: [first insertion-response calculus](https://github.com/eliottcassidy2000/math/blob/dfb2ab4239782ecd1c8d80b7b45dfd3a65110238/01-canon/theorems/THM-1900-the-insertion-response-calculus.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The earlier [two-shore conductor inversion](https://github.com/eliottcassidy2000/each-problem/commit/8853b2d5b9663e6050373c00067347710346e173) distinguishes sums of pair products from named owners. Here the intersection of all blocker-owner pairs, not the union or the pair count, determines a one-deletion liberation.
