# First and second 4-Pfaffian excess shells at every order

This closes the explicit missing k=2 question of [Opus S408 / THM-1455](https://github.com/eliottcassidy2000/math/commit/d8bf0b53ef36782a8edc19935699597924741cf2) by a higher-order parity principle, and gives the entire next spectral shell.

Let ε(A) be 1 if the four-set A has |Pf S_A|=3, otherwise 0. Equivalently it is the parity of the directed-triangle count in A (THM-1455's four-card dichotomy). Let k=Σ_A ε(A). Every five-set contains an EVEN number of marked four-sets, because every constituent triple appears twice. Thus this marking is a binary 4-cocycle on the full simplex.

## 1. Sharp first shell, all orders

If A is marked, for each x outside A the five-set A+x needs another marked card. These n−4 cards are distinct. Hence k=0 or k≥n−3. Equality occurs precisely when, for n≥5, the marked family consists of ALL four-sets containing a fixed triple T.

Proof of equality: label the unique other marked card in A+x as A−a_x+x. If a_x≠a_y, the five-set (A−a_x)+x+y contains just one marked card (A−a_x+x), contradicting the five-set parity. Thus all a_x coincide. For n=5 there is just one outside vertex, so the statement is immediate. For n=4 the one four-card is marked without a unique triple. The first shell is realized by a directed triangle block among transitive singleton SCCs; then precisely the four-sets containing that triple are odd. In particular for n=7 the gap 0→4 is forced, not an empirical parity accident. At even n the first nonzero k=n−3 is odd, settling the even-order question too.

To recover the actual tournament up to switching, switch a vertex r outside T into a source. Marked four-sets containing r are then exactly the cyclic triples of the remaining board. That board has precisely one directed triangle. Every outside vertex dominates or is dominated uniformly by it, since any mixed contact yields a directed triangle using an edge of the strongly connected triangle. The outside board must be transitive, and its order together with the block must be acyclic, or there is an extra directed triangle. So the board is a transitive ordering of singletons and one C3. Switching an initial block of the order moves it to the end, giving one unlabeled switching class.

## 2. Sharp second shell, all n≥6

For any marked family satisfying the five-set condition choose a vertex of minimum marked degree d. If d=0 the whole marking vanishes by the five-set identity. Otherwise its entire marking is the XOR of the d triple-stars through the chosen pivot: for each marked four-card through the pivot take its other three vertices as a triple; every four-card not through the pivot has parity equal to the sum of these triple indicators. Each star weighs n−3. Two different stars intersect on at most one four-card. Thus
k≥d(n−3)−2 binom(d,2)=d(n−2−d).
The pointwise inequality used here is 1_(m odd)≥m−2 binom(m,2), strict for m≥3. The average degree is 4k/n.

If k≤2(n−4), then d≤floor(8−32/n)≤n−4 for n≥6 (direct for 6,7, and (n−4)(n−8)≥0 for n≥8). For d≥2,
d(n−2−d)−2(n−4)=(d−2)(n−d−4)≥0.
For d=1 the first shell holds. Consequently between n−3 and 2(n−4) there is no other weight. Equality at the second shell must have d=2. Indeed if d>2, equality in the last display requires n=d+4, and equality in the incidence bound requires every pair of triples to meet in two vertices and no three triples in a single four-card. Such a family of triples has a common pair: after two triples sharing a pair, any triple missing that pair and intersecting both in two vertices lies in their union and creates a triple overlap, forbidden. Its d petals therefore share a pair. A petal vertex has marked degree n−d−2=2, contradicting minimality d>2. Thus the second shell is EXACTLY the XOR of two distinct triple-stars sharing two vertices, with common pair and two petals; the marked four-sets contain the common pair and one petal and one non-petal outside that pair.

This is realized by the strong four-vertex tournament (two cyclic triples sharing an edge) inserted into a transitive list of singletons. To classify, take a pivot outside the union of the two triples, normalize it as a source, and the remaining board has exactly the two cyclic triples on that four-core. The same strong-core argument as above forces uniform outside contacts, a transitive outside order, and one strong block. Again a single unlabeled switching class.

## 3. Exact counts and all coefficients

The number of labelled switching classes in the first shell is 2 binom(n,3)(n−3)! = n!/3 for n≥5. Proof: for a prescribed marked triple choose a pivot outside it; the cyclic triangle has two orientations, with (n−3)! block orders. The label symmetry makes this count independent of pivot. For n=4 count 2.

Second shell: for n≥7, select the four-core and its common pair (6 choices). The two petals are the two remaining vertices. Distinct choices give distinct marked sets, since the common pair is their intersection and the two-petal side is the smaller part of the complete bipartite graph induced by removing that pair. For a particular support choose a pivot outside the four-core and there are 4 strong core orientations with the marked common pair (of the 24 strong tournaments, distributed evenly by symmetry over 6 pairs), followed by (n−4)! block orders. Thus exactly n! labelled switching classes. At n=6 the two-petal side and its complement both have size 2, so each support counted twice, and the answer is n!/2.

The entire skew characteristic polynomial in either shell is explicit. After rotating the ordered components by a switch, put the unique strong block first. On an even principal card, repeatedly remove exterior singleton pairs at the end. Their columns against earlier vertices agree, so subtract one column from the other and simultaneously the corresponding row; Pfaffian expansion along the difference leaves the earlier subcard with multiplier ±1. An even card therefore reduces to the marked part of the core plus at most one exterior vertex. Its squared Pfaffian is 9 precisely when it retains a cyclic triple of the core and no fourth core vertex; otherwise it is 1. So the coefficients of x^(n−2r) in the three lowest shells are respectively
- transitive switching shell: binom(n,2r);
- first shell: binom(n,2r)+8 binom(n−3,2r−3);
- second shell: binom(n,2r)+16 binom(n−4,2r−3),
with out-of-range binomials zero. At n=7 the first shell has (c3,c1)=(67,39), the second (83,23), exactly the formerly unexplained first two nonzero rows of THM-1455. Their label counts 1680 and 5040 now follow without a census. The source called its Hamilton-path-pinned charts switching classes; those are in bijection via sequential signs along the path. An alternative fixed-source gauge gives the same counts. Its k=14 statement should not read 'every 4-subset odd': there are 35 cards at n=7, and the k=14 maximizing class has 14 marked cards (as in the source table).

## 4. Literal finite verification

Fixed-source switching gauge enumerated all 8+64+1024+32768=33864 charts at orders 4..7. Direct 4-Pfaffian counts:
```
{"4":{"freq":{"0":6,"1":2},"eq":0,"sec":0},"5":{"freq":{"0":24,"2":40},"eq":40,"sec":0},"6":{"freq":{"0":120,"3":240,"4":360,"5":144,"6":160},"eq":240,"sec":360},"7":{"freq":{"0":720,"4":1680,"6":5040,"8":7280,"10":12768,"12":5040,"14":240},"eq":1680,"sec":5040}}
```
For every minimum and second-minimum marked set the intersection has size 3 and 2 respectively. At n=6 the second-shell count is 360 and n=7 is 5040 as predicted. (An independent exact characteristic-coefficient verification can use the pair-removal congruence directly; no floating spectrum was used.)

This resolves the first and second shell questions for all orders. The higher 7-site splits at k=8 and 10 still require additional cocycle incidences or 6-Pfaffian marks; no general classification at every weight is claimed.
