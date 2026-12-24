# Strong tournaments in which almost every vertex deletion fails root interlacing

Pass 300/5413, actual index36 raw37, [KPS S18b](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f). This archive explicitly corrected the earlier interlacing conjecture at n7. Rather than merely reproduce [pass298's exact minimum](https://github.com/eliottcassidy2000/each-problem/commit/5a301515d8911cd0e7a07929cb0fcb380c46123f), we construct arbitrarily large strong examples in both the triangle-only and full odd-cycle versions, with all but six deletions failing weak interlacing even though both parent and deleted polynomials are real-rooted.

## A single monopolized return fiber

Take the seven-site witness with outneighbor bitmask rows
  [4,1,18,7,75,31,47],
replace vertex 3 by a transitive fiber of t≥1 vertices and preserve its common outside adjacencies. Write T_t (order n=t+6). The six outside sites split U={0,1,2} and W={4,5,6}. Every fiber site points to U and every W site points to the fiber. The **only** edge from U to W is 2→4. Consequently every simple cycle using the fiber contains 2→4 and its fiber sites occur in one uninterrupted increasing run: two separated visits would require crossing 2→4 twice. This is a directed cut statement, not an approximation.

The base Hamilton cycle is 0→2→4→6→5→3→1→0; replace 3 by the entire increasing fiber to prove every T_t strong.

The unmarked outside board has six odd cycles (021,024,02461,02465,246,465), and precisely one pair of disjoint cycles, triangles 021 and 465. In the seven-site base there are five odd cycles through mark3 (02431,02463,0246531,243,24653), and four even cycles through it (0243,024631,024653,2463). The run chosen from t transitive sites has 2^{t−1} odd-cardinality subsets and 2^{t−1}−1 even nonempty subsets. Such a run preserves cycle parity in the first case and reverses it in the second. Every base cycle through3 lifts uniquely for each run choice. It cannot participate in a disjoint pair because it uses 2 and 4, and no odd outside cycle avoids both 2 and 4. Any two marked cycles also intersect at that edge.

Therefore the full packing polynomial is exactly
  P_t(x)=1+(2+9·2^{t−1})x+x².
For triangle-only, precisely one triangle uses each fiber site (243 with the mark replaced); none uses two fiber sites because their external adjacency is identical. Hence the triangle-only polynomial is
  Q_t(x)=1+(4+t)x+x².
The both-versions coefficient of x² is literally the same unique disjoint pair.

## Exact interlacing failure count

For t≥2 deleting any one fiber site gives T_{t−1}, whose polynomial has strictly smaller linear coefficient and the same constant/quadratic coefficients. For t=1 deletion gives P_0=1+6x+x² or Q_0=1+4x+x². At either negative root r of the child, the parent polynomial is strictly negative: it differs by a positive multiple of x. Therefore both child roots are strictly between the two parent roots, with no weak alternation.

Deleting an outside site destroys the sole disjoint pair; the child has degree ≤1. All quadratic parents here have at least one disjoint pair, so a child cannot have degree zero. Write parent 1+cx+dx², child 1+ux. All parent pairs contain the deleted vertex in one component, and one cycle avoids it; therefore d≤u(c−u). This gives interlacing by P(−1/u)≤0. Thus the **exact number of bad deletions is t=n−6** for both versions, the bad fraction tending to one. All parent quadratics and child linear/quadratic polynomials have real roots.

## Small-order census of bad-vertex multiplicity

Using the exact resultant criterion of pass298 on all ordinary classes, count the number of failing *vertices per representative* (not vertex orbits). Histograms, in order of 0,1,... failures:
* n=8, triangle-only: 6723, 150, 7, 0, 0, 0, 0, 0, 0
* n=8, full: 6022, 590, 221, 44, 3, 0, 0, 0, 0
* n=7, triangle-only: 442, 14, 0, 0, 0, 0, 0, 0
* n=7, full: 286, 125, 42, 3, 0, 0, 0, 0
At order7, full Omega can already fail at three vertices, so the family above is not asserted extremal for number of bad deletions. At order8, the exact full maximum is four and triangle-only maximum two. The examples here show that a strategy tolerating a fixed small fraction of failures cannot salvage the universal interlacing claim even in strong rank-two tournaments.

Independent cycle enumeration and disjoint support checks for t=1,...,8 give:
* t=1: triangle 1,5,1; full 1,11,1
* t=2: triangle 1,6,1; full 1,20,1
* t=3: triangle 1,7,1; full 1,38,1
* t=4: triangle 1,8,1; full 1,74,1
* t=5: triangle 1,9,1; full 1,146,1
* t=6: triangle 1,10,1; full 1,290,1
* t=7: triangle 1,11,1; full 1,578,1
* t=8: triangle 1,12,1; full 1,1154,1

Three archive lenses: [S18b corrected interlacing](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f), [two-monopoly parity transfer](https://github.com/eliottcassidy2000/each-problem/commit/85f96046431d4efd6499c11ed5e629a6e17dde8d), [tournament deletion-profile blowup](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798). The [clone-size Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/d938e4a1d5e59dd476334a7fdd49dd2ce9015732) gives a random core model; here one marked growing fiber deterministically drives almost every deletion to the bad category. This is not a claim that all-deletion failure is possible, or that rank-two packing polynomials can be nonreal.
