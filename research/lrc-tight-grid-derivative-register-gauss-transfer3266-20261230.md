# Transfer 3266 (mac-mini 2026-07-03 S34): tight-locus derivative register and covering dichotomy

Source [S34 structural clarification](https://github.com/eliottcassidy2000/math/commit/c3496918c1855b1695bea27b502a13d31838f480), which separates grid confinement from the genuinely independent covering-minimum problem. The archive's earlier S33 two-tightener switch condition was corrected in [c42f7f35](https://github.com/eliottcassidy2000/each-problem/commit/c42f7f3517824a374c0b59b613a6a86c1382d9b9). Here is an exact measure refinement of the grid/non-grid split, for any n>=3.

Let S be a finite set of distinct positive integer speeds with maximum V, f(t)=min_{v in S} ||vt|| on R/Z, M=max f. Suppose M=1/n. Let R_b=max{v in S: v≡b (mod n)} when the residue occurs. Say S covers q if some v is divisible by q.

1. S covers q=2,...,n−1, since a missing q gives f(1/q)>=1/q>1/n. S is noncovering at n iff it has a maximizer on the unit n-grid. If n is missed then EVERY unit a gives f(a/n)>=1/n, hence equality. If n is covered then all a/n give zero. This separates exactly the two cases in S34; nothing here claims a lower bound for covering families.

2. In the noncovering case every unit residue b modulo n occurs. At t=a/n all active speeds have residue ±a^−1. Since h=1/n<1/2, each such speed has derivative +v or −v respectively. A local maximum requires BOTH signs: if only positive slopes were active f would increase to the right, and similarly for negative. Thus all R_b for unit b exist. On a sufficiently small left and right neighborhood, f(t−s)=1/n−R_(a^−1)s and f(t+s)=1/n−R_(−a^−1)s. The maximum speed inside the literal signed residue, not its size or mean, is the slope that matters.

3. Exact global measure formula near ANY tight set. The breakpoints of f occur in the union of points k/(2v) and intersections of affine distance functions of slopes ±v_i and ±v_j. Their reduced denominators are at most 2V, and their f-values also have denominator at most 2V. Include the endpoints of a period. Thus if 0<epsilon<1/(2nV), every nonmaximal vertex has value less than 1/n−epsilon. Every maximal vertex is isolated (no affine piece of f has zero slope). Its adjacent pieces have positive and negative slopes, so the epsilon-superlevel neighborhood has width
 epsilon (1/A_t+1/B_t),
where A_t is the largest positive derivative among the active speeds, B_t is the largest absolute negative derivative. Neighborhoods of different maxima are disjoint because any intervening vertex is strictly below the level. Hence the exact Lebesgue measure of {f>=1/n−epsilon} is
 epsilon sum_{maximizers t}(1/A_t+1/B_t).
No probabilistic approximation or limit is required.

Consequently the noncovering subclass has a mandatory grid contribution
  2 epsilon sum_{b in (Z/n)^*} 1/R_b,
with equality iff there are no other maxima. The AP formula 2 epsilon sum_{gcd(b,n)=1}1/b is its special case. For covering tight sets the grid term is absent, not zero because residues could be freely discarded. For noncovering tight S, any non-grid maxima add strictly positive extra mass. This is an exact test of whether grid confinement is literal, not just a minimum-denominator convention.

4. Finite check for the known n=14 pair. AP={1,...,13} has unit R_b=b. GW={1,...,11,13,24} replaces residue12 (not a unit); all six unit R_b remain the same. Direct evaluation on the exhaustive breakpoint sets shows each has only the six unit-grid maxima, hence their entire first-order superlevel length is identical. Thus even the new first-variation observable cannot distinguish AP/GW; the first distinction needs a larger epsilon or a marked residue witness beyond unit n-grid. This explains why the same n-grid geometry cannot establish uniqueness.

Exact local coefficient rationale: if f_i(t*)=h, then locally f_i(t*+s)=h+sigma_i v_i s (since h<1/2, there is no cusp at the active point). Nonactive functions stay strictly higher for small s. For negative s, the minimum uses max sigma_i v_i; for positive s it uses min sigma_i v_i. The bound on epsilon follows from rational denominator separation of vertex values even if adjacent pieces are extremely short. All proof steps are elementary.

Scope: this is a derivative/superlevel law for an already tight family. It does not settle the LRC14 bound, the covering-minimum conjecture, or classify all noncovering tight sets. It parallels the fixed-disk curvature budget in the cubic BSD work: a scalar value at the boundary does not retain the named slope/atom data governing nearby mass.
