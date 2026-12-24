# Transfer 506 — exact round-robin break minimum and a separate carry-over cost

Source [S102 broadcast](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d), [actual applications script](https://github.com/eliottcassidy2000/math/commit/3e690a3f5106bb5e24a9c79f8103940ed751c06f). The historical proposed Fano triangle parallel-class schedule does not define matchings: Fano lines intersect, and a directed triangle has three games sharing teams. Also a maximal Hamilton count does not imply a fair home/away schedule. Here are exact independent metrics on the actual midpoint round-robin carrier.

## Maximal fairness need not follow from H

Let p be an odd prime, use teams v∈Z/p and a round r containing games {v,2r−v} for all v≠r (each unordered pair once); team r has a bye. This is a valid near-perfect matching per round, and each pair appears once by invertibility of 2. Let f(x)=+1 when a vertex beats a vertex differing by 2x in a fixed circulant tournament, f(−x)=−f(x), f(0)=0. A team's home/away sign in round r is f(r−v). This defines an orientation assignment; it is not a schedule of predicted outcomes.

Choose any cyclic order O of the p rounds. Define a break as equal home/away signs in two successive *played* games for a team, omitting its single bye and treating the schedule cyclically. For d≠0 let

    b(d)=#{x∈Z/p : f(x),f(x+d) nonzero and equal}
        =(p−2+Σ_x f(x)f(x+d))/2.

For successive rounds r,s, d=s−r, exactly b(d) teams experience a break across that round boundary, ignoring the two teams which have a bye in one round. The only further break for each team can occur across its omitted bye: compare the predecessor and successor rounds of its bye. Hence total breaks are

    B(O)=Σ_(successive rounds r,s) b(s−r)+ Σ_v 1[f(prev(v)−v)=f(next(v)−v)].

Every round difference is nonzero, so B≥p min_d b(d). For arithmetic order O=(0,d,2d,...,(p−1)d) the extra bye comparison is always between f(−d) and f(d), opposite signs. Since p is prime every d≠0 is a legal step, giving the exact optimum, with no search over permutations:

    min_O B(O)=p min_(d≠0) b(d).

For a composite odd number of teams the same lower bound holds, but the arithmetic witness requires a unit step.

### Zero breaks and Paley

b(d)=0 iff the signs along d,2d,...,(p−1)d alternate. The odd residue set is −2 times the positive interval {1,...,(p−1)/2}, so the zero-break circulant orientations are exactly the cyclic interval tournament up to a multiplicative relabeling and converse. Under one *fixed* arithmetic round order the first (p−1)/2 signs are arbitrarily chosen and the remaining signs are forced by antisymmetry. A break among consecutive signs of the first half creates its paired reflected break in the second; the middle seam and the seam across the bye always alternate. Thus the number of labeled circulant sign assignments with exactly 2j breaks per team is 2 binom((p−3)/2,j), an exact binomial law.

For Paley p=3 mod 4, f(x)=χ(2x) with χ the quadratic character. For all d≠0 the character sum Σ_x χ(x(x+d))=−1: count the p−1 solutions of (2x+d−2y)(2x+d+2y)=d² to y²=x(x+d). The count is p+the character sum. Consequently b(d)=(p−3)/2 independent of d, so

    min_O B_Paley(O)=p(p−3)/2.

No round reordering within the midpoint schedule can improve this, though every arithmetic round order attains it. At p=7 the Paley board has H=189 and minimum 14 breaks, while the interval board has H=175 and zero breaks. Thus the historical claim of fairness by H maximization fails for this precise normal scheduling metric. Both have balanced home/away totals.

## Carry-over is a distinct objective, with an opposite obstruction

To match the source's proposed carry-over application, score an ordered pair (v,u) each time team v plays an opponent w whose previous-round opponent was u (ignore missing games, use cyclic round boundaries). Let C(v,u) be the total of these events, and E=Σ_(v,u) C(v,u)² the carry-over concentration. This is a specified version with byes; other sports conventions may handle them differently.

At r→s, w=2s−v, u=2r−w=v−2(s−r); exactly p−2 teams have both needed games (exclude v=s and v=2s−r). The entire boundary therefore populates one named displacement δ=−2(s−r). Let N_d be the count of ordered round transitions of difference d≠0, with Σ_d N_d=p. Then

    Σ_v C(v,v−2d)=(p−2)N_d,
    E≥(p−2)²/p · Σ_d N_d²,
    E≤p(p−2) max_d N_d.

The lower bound is Cauchy–Schwarz on each displacement, and the upper bound uses C(v,v−2d)≤N_d and sums all p(p−2) events. Arithmetic round order concentrates all p transitions in a single displacement; each team occurs p−2 times, so E=p(p−2)² exactly. This does not depend on the tournament orientation. Thus arithmetic order that attains the minimal-break theorem is particularly concentrated in carry-over.

A constructive alternative for all odd p is the zigzag order (0,−1,1,−2,2,...,−m,m) with m=(p−1)/2. Each adjacent difference within the list is (mod p) one of the even residues 2,4,...,2m twice; the closing difference −m adds at most one to any bin. Thus max_d N_d≤3 and E≤3p(p−2), quadratic rather than cubic in p. Some zero-break optimality may be lost. This is an explicit tradeoff, not a proof of optimal bicriteria scheduling.

## Exact replays and seven-team Pareto front

For p=3,5,7 enumerate every skew sign assignment and all cyclic orders starting at 0. All 5,860 schedule checks agree with the exact break minimum. At p=7 six of eight circulant assignments have zero minimum breaks, the two Paley assignments have minimum 14. Direct subset Hamilton DP gives 175 for the interval and 189 for Paley.

Separately enumerate all 720 cyclic orders for each of the declared Paley and interval boards at p=7 with both metrics computed literally. Nondominated (breaks, carry-over concentration) pairs:
- Paley: (14,83), (16,51), (18,47).
- Interval: (0,175), (6,71), (10,55), (12,51), (14,47).

Arithmetic p=7 has E=175 independently of orientation. Thus the interval board's best points dominate the Paley front for these two specific fairness metrics, despite lower H. This is a finite two-objective result over midpoint round orders, not a claim about all possible sporting schedules.

## Archive lenses

- [Paley perfect difference-set autocorrelation lead](https://github.com/eliottcassidy2000/math/commit/a6268330dfd1bacdd8c5ad51777aab44f1dce1d4): the exact quadratic character sum has a literal break-count interpretation.
- [Round-robin chart corruption distance](https://github.com/eliottcassidy2000/math/commit/2469cb74e672638680cd80e443cd01339ef19f38): the actual shift carrier matters, although chart corruption is a separate metric.
- [Two-sided round-robin pairing kernels](https://github.com/eliottcassidy2000/math/commit/0c7d91d9f82c3a212b056eefc2e92760a6cd9091): midpoint charts preserve displacement information; here it gives the whole carry-over correction rather than just a scalar mean.
- The [peer's fixed-score triangle-reversal covariance](https://github.com/eliottcassidy2000/each-problem/commit/99e08154abff76b01ff858f3bc189c98821727cf) likewise distinguishes a real physical edit metric from a Hamilton count. [The atlas clock-vs-cokernel card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) reminds us that the same phase carrier can support different reads.

No scheduling survey or application claim is needed for the proof. The next task is to characterize cyclic round orders achieving both minimum breaks and O(p²) carry-over concentration; Paley may offer many such orders even though its minimum breaks are positive. No unrestricted conjecture is solved.
