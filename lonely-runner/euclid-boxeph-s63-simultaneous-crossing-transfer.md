# July 17 Boxeph S63: exact simultaneous-crossing transfer
Archive transfer 213, index3924, Euclid, 2026-12-24. Source [LEM-034](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-034-adjacent-sign-law-class0-lattice.md). The original proves the adjacent-class endpoint sign law, separating genuine survivor from minimum-owner attribution. Here is an intrinsic all-q local transition count that treats the whole simultaneous gate instead of just one owner.

Take q≥3 named runners in q cyclic sections, with precisely one missing section 0 and one doubled section d∈{1,…,q−1}. At a simultaneous crossing allow each named runner either to stay or advance one section clockwise. This is the full local combinatorial bank; an actual arithmetic coincidence restricts which subset moves. For every target missing section t∈{1,…,q}, with q representing 0, the exact number of subsets ending with exactly one missing section t is

    M(d,t)=1+2 dist(t,[d,d+1]).
    
Consequently the total number of valid subsets is d²+(q−d)², out of 2^q. Exactly 2(q−d)−1 retain the original missing section. The conditional distribution of target holes has a V-shaped profile and has two adjacent equal minimum entries. In q=7 the total by d is 37,29,25,25,29,37.

## Proof via the cut and two sources

Let n_i be old occupancy (0 at 0, 2 at d, 1 elsewhere), and h_i the number crossing *into* section i. Then n'_i=n_i+h_i−h_(i+1), 0≤h_(i+1)≤n_i. Since n_0=0, h_1=0. For a candidate new missing section t and new doubled section e≠t, the recurrence uniquely determines h from the cut. The number of subsets with this flow is the product of binom(n_i,h_(i+1)); it equals 2 if exactly one runner leaves the doubled section, and 1 otherwise (or zero for infeasibility).

If 1≤t≤d, the flow enters the target hole with zero incoming and all its original occupants leave. From i=1 onwards the prefix receives +1 at d and +1 at t, and loses 1 at e unless e=0. Nonnegativity forces e>t; the capacity away from d forces e≤d+1 in the linear order 1,…,q (q=0). For t<d, the choices e=t+1,…,d each make exactly one runner leave the doubled section (two named choices); e=d+1 makes two leave (one choice). For t=d the latter is the only option. Thus M=2(d−t)+1.

For d<t≤q, the extra unit from d must stop before t: its doubled target e lies in d,…,t−1. The choice e=d leaves neither runner from the doubled section; all others leave one. When t<q, all occupants of t then advance to fill the old hole through the remaining chain; when t=q the old hole simply remains empty. Thus M=1+2(t−d−1). Sum over t: q+d(d−1)+(q−d−1)(q−d)=d²+(q−d)².

The proof is independent of minimum-owner attribution and covers both directions: reflect sections for leftward crossing. It requires exactly q runners and q sections; for more runners the occupancy vector can have several excess units and the tariff changes. It is not a claim that parity or physical clock arithmetic makes all allowed subsets equally likely. In particular no LRC(14) conclusion follows from the counting alone.

Replay: exhaustive enumeration of every subset, each d, q=3,…,16, total 1,835,008 subsets. Form occupancies, count only outcomes with exactly one empty section, compare every target count to the formula. All exact.

Cross-topic lenses: [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) distinguishes named switches from a quotient; [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) motivates separate cells with shared boundaries; [coarse projection loses pairing](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) motivates retaining the two distinguishable runners in the doubled section. The [single-lift carry entropy theorem](https://github.com/eliottcassidy2000/each-problem/commit/df1036ae89630280f4aa412ff6e0fbf62c71cb5b) gives a related local counting penalty without implying a global extremal-density obstruction.
