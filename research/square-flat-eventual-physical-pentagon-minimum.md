# Eventual exact physical pentagon minimum

This extends [the heptagon square-flat holonomy register](https://github.com/eliottcassidy2000/each-problem/commit/50981869e6a1426813c7994ffe9b0d35951ad9b6) and [the bounded-polygon physical minima](https://app.slack.com/archives/C0CR5PHT4LR/p1798283546200949). The following is an **eventual theorem**, without a claimed threshold or a classification of every finite size.

Let n=4q+r with 0≤r<4. For all sufficiently large n, the minimum nonzero number of physical pentagon defects of a square-flat binary edge connection is
```
4 Cat(q−1)^(4−r) Cat(q)^r   ~   64·4^n/(π² n^6).
```
Every minimizer is the elementary defect table of one four-set with four cyclic gaps differing by at most one. Thus there are (n/4)·binom(4,r) minimizing gauge classes on named vertices. Counts are not modulo dihedral symmetry.

## The weighted simplex problem

A named pentagon is specified by a five-set F. Its outside triangulations are connected through flips outside that pentagon. On a pentagonal prism, the two pentagon holonomies agree because the squares are flat. Thus the bit f(F) is constant over those choices. If the five cyclic gaps of F are d_i, its physical multiplicity is
```
w(F)=∏ Cat(d_i−1).
```
Each six-set gives a hexagon three-face, whose boundary imposes sum_{F subset U, |F|=5} f(F)=0 over F2. Conversely these relations and square flatness define a closed two-cochain on the associahedron: the only three-face types are hexagon, pentagonal prism, and cube. A convex polytope is contractible, hence the two-cochain is an edge coboundary, and the edge solution is unique up to vertex gauge. In particular every elementary table below is realized. This also follows from the [simplex-register argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798283105685609).

For a four-set A, the elementary table is the indicator of all five-sets containing A. Write its cyclic gaps g_i and define M_A=∏ Cat(g_i−1). The total physical weight of the A-table is t_A M_A, where t_A counts gaps of length at least two. Indeed inserting a vertex at position j in a gap of length g replaces Cat(g−1) by Cat(j−1)Cat(g−j−1), and the sum over j=1,...,g−1 is Cat(g−1). Let E_n=min_A t_A M_A. Always M_A≥E_n/4. A balanced four-set gives E_n=O(4^(n−4)n^−6).

## Any contender has a bounded cone presentation

Catalan estimates Cat(k) asymp 4^k/(k+1)^(3/2) give a uniform lower bound w(F)≥c·4^(n−5)n^−(15/2). Thus a nonzero table of physical weight at most E_n has unweighted support O(n^(3/2)). Averaging over the n vertices gives a root v contained in O(sqrt(n)) active five-sets. Define g(A)=f(A+v) if v is outside A, and zero otherwise. Six-set parity gives f=δg. Let k=|supp g|, so 1≤k=O(sqrt(n)).

For each active A, its elementary table shares at most one five-set with the elementary table of any distinct A': the only possible shared five-set is A∪A' if it has size five. Thus at most k−1 extensions of A can be spoiled by other active four-sets. All unspoiled extensions are active in f and disjoint from those charged to other four-sets.

Use just the largest gap g≥n/4 of A. For n large, positions j=k,...,3k−1 lie within the first half of this gap, and each has normalized weight
```
Cat(j−1) Cat(g−j−1) / Cat(g−1) ≥ c' k^(−3/2)
```
by the same two-sided uniform Catalan estimates. At least k+1 positions survive the k−1 deletions. Thus each A contributes at least c'' M_A/sqrt(k), and the whole table weighs at least (c''/4) sqrt(k) E_n. A contender of weight at most E_n must therefore have k bounded by an absolute constant.

The same bound for each individual A gives M_A=O(E_n). The two-sided Catalan estimate then gives ∏ g_i≥c n^4. Since the other three gaps are at most n, each gap of every active A is at least c n. The constants are uniform over contenders.

## Bounded multi-cone presentations still lose

At either end of a gap g growing linearly with n, the normalized weight of the extension at fixed distance j tends to a_j=Cat(j−1)/4^j. The normalized weight at distance j from the nearer endpoint is bounded uniformly by O(j^−3/2). Therefore for fixed k, the largest k−1 removable normalized weights are asymptotically bounded by the largest k−1 terms among eight copies of (a_j), one for each end of each gap. This convergence is uniform over the active four-sets: first truncate all ends at fixed distance, using the uniform tail supremum, then take n large in the finite list.

For k=2 one removed extension costs at most 1/4+o(1) per A. Since t_A=4 for these large gaps, wt(f)≥2(4−1/4−o(1)) E_n/4>E_n. For k≥3 let s=ceil((k−1)/8). The remaining normalized weight per A is at least
```
8∑_{j>s} a_j − o(1) = 4·binom(2s,s)/4^s − o(1).
```
The identity follows by telescoping b_s−b_(s+1)=2a_(s+1) where b_s=binom(2s,s)/4^s. The recurrence b_(s+1)/b_s=(2s+1)/(2s+2) gives b_s≥1/(s+1). Therefore wt(f)/E_n≥k b_s−o(1)>1, since s+1<k for k≥3. There are only finitely many possible k, so a single sufficiently large n threshold works. This rules out every k≥2, not just sums of two elementary tables.

So any minimizer is elementary. Its gaps are linear in n by the earlier estimate, hence t_A=4. The consecutive Catalan ratios 2(2j+1)/(j+2) strictly increase with j≥0. If two gaps differ by at least two, moving one unit from the larger to the smaller strictly decreases the product. Therefore exactly the balanced four-gap patterns minimize. The formula, asymptotic and labeled count follow. This proof does not yet give a useful numerical onset, and it makes no claim about nonsquare-flat connections or any general tournament conjecture.
