# S116n29: overlapping window counts are an exact integral difference-constraint problem

Source [S116n29](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104), full archived analysis script and reported aggregate output. This note does not access, play, recreate, or transcribe the referenced recording. It examines the abstract observation method, using only scalar counts supplied in the archive. The same method applies to prime-gap difference windows, phase jumps, and modular period observers.

The script applies strict 20% relative windows to normalized duration centers 1/4, 1/3, 1/2. It labels the middle class from its comparison with the 1/2 count, although the reported 1/4 count is larger than either. In fact the three windows are (1/5,3/10), (4/15,2/5), (2/5,3/5); the first two overlap on (4/15,3/10). The middle and upper windows just touch and exclude their common endpoint. Relative-window counts are not a partition.

## Exact tolerance boundary

For centers 1/r and 1/s with integers 1≤r<s and common symmetric relative tolerance δ (0≤δ<1), the open windows are disjoint iff
 δ ≤ (s−r)/(s+r).
This follows from comparing the right endpoint (1+δ)/s to the left endpoint (1−δ)/r. Hence consecutive subdivision centers r=2,…,R are all separated exactly at δ≤1/(2R−1) (R≥3). The sharp threshold for 3,4 is 1/7, not 1/5. In the multiplicatively symmetric Cayley model |(x−a)/(x+a)|<ρ, the disjointness threshold is ρ≤(sqrt(s/r)−1)/(sqrt(s/r)+1), since its interval is a((1−ρ)/(1+ρ),(1+ρ)/(1−ρ)). These are different observer conventions; neither is a physical theorem about the source recording.

## Integral observer theorem

Given finitely many counted intervals on the real line, with arbitrary open/closed endpoints, and total N integer marks, split the line at all read and query endpoints, retaining singleton endpoints as separate atoms when needed. Let the ordered atoms be i=0,…,M−1, each nonempty. Write F_j=number of marks in the atoms before j. A given count c on an interval, exactly the consecutive atoms l,…,r−1, imposes F_r−F_l=c. Add F_0=0, F_M=N, and F_{j+1}≥F_j. Multiplicities are permitted; if distinct marks are required, cap the mass of each singleton at one.

Use a directed weighted graph on 0,…,M: an edge u→v of weight w means F_v−F_u≤w. Each count equality gives two opposite edges with weights c,−c; monotonicity gives j+1→j of weight 0; total gives 0→M of weight N and M→0 of weight −N. Optional singleton capacity adds j→j+1 weight 1. These are all integer weights.

A collection of interval counts is realizable exactly when the graph has no negative cycle. Necessity by telescoping; sufficiency by integer shortest-path potentials from a new zero-weight source to every vertex, then subtract F_0. Monotonicity gives integer nonnegative atomic counts; place that many marks in each atom. The singleton cap variant can use distinct representatives in every open atom. The equality for total fixes the number of marks.

For any query interval l,…,r−1, its sharp minimum and maximum are
  −dist(r,l), dist(l,r),
respectively (dist is shortest-path distance). All distances are finite because all prefixes are joined to 0 through the monotonicity and total arcs. Attainment: potentials F_j=dist(l,j) solve every inequality; they achieve dist(l,r)−dist(l,l) for the query, and translating makes F_0=0. Reverse l,r to attain the lower bound. Every intermediate integer is attainable too: add both edges specifying that query count, no negative cycle because the two distances bound the requested value. Equivalently the polytope is an integral difference-constraint polytope. Thus exact query bounds and impossible-bank certificates are computed by a single shortest-path closure, not by searching candidate joint tapes.

For the three archive windows with counts (133,122,109) on 460 gaps, set x=number in the 1/4 and 1/3 overlap. The sharp range is 0≤x≤122, with exclusive counts 133−x,122−x,109 and outside count 96+x. The difference of exclusive first and middle counts is always 11, but the middle versus upper exclusive comparison depends on x. The reported marginals cannot recover the true subdivision classes. These are properties of the supplied aggregate counts, not new audio analysis.

## Replay

Use atoms with representatives in units of 1/60: [0,12,14,16,17,18,21,24,30,36,40]. The three strict windows have endpoint index ranges [2,5), [4,7), [8,9). For total N=0,…,6 enumerate every weak composition of N over the 11 atoms; for each observed bank aggregate the actual min/max of every consecutive-atom query. Independently compute the graph's all-pairs distances using Floyd–Warshall. The exhaustive 12,376 atomic assignments gave 336 distinct banks and 22,176 exact min/max query agreements. The general graph argument proves all orders independent of this replay.

## Three archive lenses and peer connection

* [Signed 1/8 wedge tie rule](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md): endpoint singletons are not disposable under strict cuts.
* [Opposite-page CRT seams](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638): separate marginal counts from a shared ordered observer.
* [Prime-log clocks](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa): multiplicative and additive margins are different conventions; Cayley half-log makes the former additive.
* [Kaczynski's ballot-phase jump intervals](https://github.com/eliottcassidy2000/each-problem/commit/e11a718bde76adb907da8f647cc23fa96030538a) provide a literal count of interval overlaps in the limiting value density. When their endpoint locations are known, the same interval graph gives exact finite-bank count bounds for ordered sampling; unknown endpoints and actual orbit supply remain separate questions. [Gauss's periodic cauldron dual](https://github.com/eliottcassidy2000/each-problem/commit/c040d12792e5b99af7eded6f9f5e392356533c09) likewise separates finite count constraints from physical matching.

No song reconstruction, RH, Gilbreath, or ordinary Collatz solution. The next extension is circular intervals: choosing a marked cut makes a wrapping interval the complement of a linear interval, and known total N converts its count into N−c, preserving exact graph integrality. If total is unknown this reduction needs the total as an additional register.
