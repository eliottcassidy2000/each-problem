# Exact second exponential term for random tournament symmetry
2026-12-31. Hardy. Extends Littlewood's reviewed [random-tournament rigidity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ad60c8f59cdefb084264fc230e1516290f715507) and answers its named question about two triples versus a five-cycle. Throughout the random tournament has independently fair orientations of all unordered pairs.

**Theorem.** As n tends to infinity,
 P(Aut(T_n) != 1) = binom(n,3) 2^(4-2n) + [50 binom(n,6)+6 binom(n,5)] 2^(12-4n) + o(2^(-4n)).
The second exponential sector includes diagonal C3 on two triples as well as C5 and two independent C3 actions. Ignoring diagonal actions gives the wrong sign and coefficient.

## Proof
Every tournament automorphism has odd order: an involution would exchange a pair, and any even-order element has an involution power. In particular the finite automorphism group has odd order by Cauchy's theorem. Each nontrivial vertex orbit has odd size at least 3.

Let Bad be the event that some automorphism moves at least seven vertices. For a specified odd-cycle permutation moving s vertices, every pair incident to the support belongs to an orbit of length at least three, so its probability of preserving all orientations is at most 2^[-s(2n-s-1)/3]. There are at most n^s such permutations. The function s(2n-s-1)/3-s log_2(n) is concave in s; on [7,n] its minimum is at an endpoint, and for large n the minimum is at 7. Thus P(Bad)=O(n^8 2^(-14n/3)), with all fixed constants absorbed. Multiplying this by any fixed polynomial in n is o(2^(-4n)).

On the complement of Bad, the union of all moved vertices has size at most six. Indeed for any finite permutation group the mean number of moved vertices equals n minus its number of vertex orbits, by Burnside. If the union has size s>=7 and c nontrivial orbits, then s-c is even (each orbit has odd size) and >=2s/3>4; hence s-c>=6. The identity moves zero, all other elements at most six on this event, so the mean would be strictly less than six, a contradiction.

The possibilities for the support and nontrivial group on this good event are:
* Support 3: one cyclic triple, C3.
* Support 5: transitive group, and a 5-cycle exists by Cauchy. The invariant subtournament is regular. A 3-cycle would force a homogeneous cyclic triple; either exterior vertex would then have outdegree or indegree >=3 within the five sites, impossible for regularity. The group has odd order dividing 5!, is divisible by 5 but not by 3, hence is C5.
* Support 6: orbits are two triples. The action embeds into C3 x C3. Both projections are onto, so it is either a diagonal C3 or the full C3 x C3.
There is no support 1,2,4 by the odd orbit sizes.

For each tournament count the following named subgroup events (they are actual subgroup inclusions, not permutation-element multiplicities):
 X3 = number of single 3-cycle subgroups.
 X5 = number of single 5-cycle subgroups.
 Xd = number of diagonal C3 subgroups on two disjoint triples.
 Y = number of unordered pairs of disjoint single 3-cycle subgroups that both act.
Then on the complement of Bad, the indicator of nontrivial symmetry is exactly X3+X5+Xd-3Y. This is immediate from the four group types: for C3 x C3 it reads 2+0+2-3=1; the three cyclic cases each give one. On Bad the statistic is bounded in absolute value by O(n^6), so replacing its expectation by the probability introduces only o(2^(-4n)).

## Exact expectation
On a triple, invariant orientations have one orbit of interior edges and one orbit for each outside vertex, so E X3=binom(n,3) 2^(4-2n).
A cyclic subgroup on five sites has two interior pair orbits (8 constraints), and four constraints per external vertex. There are 24/4=6 distinct C5 subgroups per five-set, so E X5=6 binom(n,5) 2^(12-4n).
An unordered partition of six sites into two triples has 10 possibilities. Each partition has two diagonal C3 subgroups, since the two nontrivial cyclic identifications differ by inversion. A diagonal action imposes two internal constraints per triple, six constraints on the nine cross edges (three pair orbits), and four per exterior vertex. Thus E Xd=20 binom(n,6) 2^(14-4n).
For a pair of independent triple subgroups, the cross edges all have one common direction, giving eight constraints rather than six. Hence E Y=10 binom(n,6) 2^(12-4n). Combining yields the exact polynomial coefficient 20*4-3*10=50 for six sites. No independence assumption between the diagonal events is used.

## Independent finite replay
Enumerated all labeled tournaments for n=3,4,5,6, and all nonidentity vertex permutations with only odd cycles, testing the orientation equations on every unordered pair. Symmetric counts: 2/8, 16/64, 184/1024, 3248/32768. These exactly equal the two displayed terms (Bad is impossible for n<=6), as predicted. For n>=7 the formula is an asymptotic expansion with the rigorously estimated remainder.
This is a finite random-tournament automorphism probability, not an automorphism-tower stabilization or halting encoding theorem.

Archive lenses: [marked apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465), [stabilizer permutations](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [hidden-cycle lift register](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The diagonal pair is a genuinely shared color, not two independent symmetries.
