# S150: closed random-root cover transfer and adaptive Hamilton-height scale

**Proved, all orders, with exact finite controls.** No novelty-priority or general attainment claim. The [historical S150 packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103) proves rooted arithmetic rays and triangle-seed exhaustive reachability through 199, and the two-prime-lane reduction. Its fixed-root carrier is not closed when the root changes arbitrarily. Summing over actual named root choices gives a different exact closed transfer on the *entire* unmarked path-cover profile. It cannot choose a particular next root.

## The three-band transfer

For a nonempty n-vertex tournament T, let c_q count ordered q-tuples of nonempty directed paths partitioning the vertices; c_1=H, c_0=0 and c_q=0 for q>n. For each root v, add x with v→x→(T-v), obtaining T_v. Then for all q>=1,

```
Σ_v c_q(T_v) = nq c_(q−1)(T) + nq c_q(T) + q c_(q+1)(T).
```

Proof: classify the position of x in its path. If singleton, remove it, retaining q possible insertion slots among q−1 ordered paths and n choices of root. If first in a longer path, delete x, choose any of q paths and any root except that path's first vertex: (n−1)q c_q. If last in a longer path, choose any of q path ends as the unique root: q c_q.

If interior, write its predecessor and successor a,b, with a necessarily the root. Removing x joins the remaining parts precisely when a→b in T. This valid case has (n−q)c_q possibilities (one insertion gap in a q-cover). In the other case the two pieces are consecutive paths of a (q+1)-cover, with b→a. There are q c_(q+1) possible consecutive seams altogether, of which exactly (n−q)c_q have forward a→b by the same split/merge bijection. Thus the two interior cases together contribute q c_(q+1). These cases are exhaustive, including q=n+1.

For uniform random root the expectation is obtained by dividing by n. For unordered covers d_q=c_q/q!, the expected new coordinate is

```
E d'_q = d_(q−1)+q d_q+q(q+1)d_(q+1)/n.
```

This is exact averaging over physical histories, not an approximation by independent tournament edges. In particular E H'=H+c_2/n. By linearity, averaging over all previous histories closes the same transfer at every depth.

The direct permutation/cut control enumerated all 1,099 labelled tournaments of orders 1..5, every root of each, and all cover levels. For a permutation with b forbidden adjacency edges, its ordered q-cover multiplicity is binom(n−1−b,q−1−b), so the finite checker uses literal paths not the proof's insertion classification. All 6,504 summed coordinate comparisons passed.

## Mean continuation tomography

Let M_r(T) be expected H after r successive uniform named-root births. The transfer shows that M_r depends linearly on c_1,...,c_(r+1), with top coefficient

```
r!/[n(n+1)...(n+r−1)].
```

Indeed to reach index r+1 from the terminal first coordinate in exactly r steps, every step must choose the upper off-diagonal q/(current order) of the appropriate reverse-time transfer. Their numerators are 1,2,...,r and denominators n,...,n+r−1. Hence at a fixed order, the bank M_0,...,M_(n−1) is triangular and recovers every cover coordinate exactly over Q; c_n and c_(n−1) are fixed by n, so M_0,...,M_(n−3) suffices for n>=3 (at n=1,2 all profiles fixed). No claim of minimal bank on the nonlinear set of actual tournaments. This is a mean observer, not a deterministic port selector. It explains why the marked-state obstructions persist even when the aggregate evolution closes completely.

## Sharp logarithmic mean-height asymptotic

Start from the fixed directed triangle on labels 1,2,3. For j=4,...,n, choose independently a uniform parent v_j in {1,...,j−1}; vertex j loses exactly to v_j among older vertices. Let H_n be the Hamiltonian-path count of the resulting strong tournament. With natural logarithms,

**log E H_n = n log n − n log log n − n + o(n).**

Equivalently (E H_n)^(1/n) ~ n/(e log n). This is the annealed (mean count) growth law, not an almost-sure lower bound, a count of distinct attained integers, or a proof of either Chan–Pak prime lane.

Upper bound. Take any permutation with k ascents in the increasing birth labels. Each ascendant edge i→j with i<j, j>=4 requires the random parent v_j=i. These constraints have distinct j and are independent. At most two ascents can end at seed vertices, so the probability the entire permutation is a directed Hamilton path is at most 1/(max(k−2,0)!), ignoring descending and seed restrictions. In fact the distinct denominators j−1 have product at least this factorial. The number of permutations with exactly k ascents is at most (k+1)^n: cut at all ascents into k+1 decreasing blocks, then each vertex is assigned to one of the ordered blocks. Therefore

```
E H_n <= (n+1)^2 Σ_{k=0}^{n−1} (k+1)^n/k!.
```

By Stirling, the log of the sum differs by O(log n) from the maximum of f(x)=n log(x+1)−x log x+x over real x>=1, except that the k=0 term is 1. The continuous f is strictly concave, with stationary equation (x+1)log x=n; its maximizer x~n/log n lies inside the summation range. At that x, log(x+1)=log n−log log n+o(1), x log x=n+o(n), x=o(n). The upper bound follows (rounding is unnecessary here since we only need an upper estimate).

Lower bound. Keep a fixed directed Hamilton path on the seed triangle at the end. Permute the m=n−3 new labels in front. Let k=floor(m/log n). Assign all m labels to k+1 ordered decreasing blocks, allowing empty blocks; concatenate. There are (k+1)^m assignments, and at most binom(m+k,k) weak block decompositions of any given resulting permutation; thus at least (k+1)^m/binom(m+k,k) distinct permutations with <=k ascents. Every ascent fixes a separate parent with probability at least 1/(n−1). A descending edge from a new j forbids one parent, unless an ascent already fixes it, in which case that parent is distinct from the descending successor and the descending edge is automatic. There is at most one descending-parent restriction per j, including the final edge into the seed. Multiplying the lower factors over even all new labels gives

```
Π_(j=4)^n (1−1/(j−1)) = 2/(n−1).
```

So each such path succeeds with probability >=2/(n−1)^(k+1), and

```
E H_n >= 2 (k+1)^m / [(n−1)^(k+1) binom(m+k,k)].
```

Use log binom(m+k,k)<=k log(e(m+k)/k)=o(n), m log(k+1)=n log n−n log log n+o(n), (k+1)log(n−1)=n+o(n). This matches the upper bound. In particular Markov gives P(log H_n > n(log n−log log n−1+ε))→0 exponentially for every fixed ε>0. A matching probability lower bound is a separate problem.

### Exact mean examples

Let A_(n,q)=Σ c_q over every named history; A_(3,1..3)=(3,6,6). Then A_(n+1,q) is precisely the three-band integer recurrence above, and there are (n−1)!/2 histories. H totals at n=3..11:
```
3,15,126,1494,23472,468648,11539296,342429120,12025603008.
```
Mean at n=5 is 10.5, n=6 is 24.9, n=10 is 1887.285714..., n=20 is 4997159643.775143..., n=35 is 1.3331270104103774e22. These are expectation values over named root histories. For n>=4 the strong legal inverse is unique if it exists (see the historical ancestry proof), so the mean is also uniform over distinct generated unlabelled classes: every class has precisely the same three rotation-related labeled histories of the fixed seed. To see this directly, a strong tournament of order>=4 has at most two vertices of indegree1; three would form a dominating triangle. If there are two, one beats the other; deleting the winner makes the other a source, whereas deleting the loser is the only possible strong inverse. This proves at most one legal inverse, and by construction generated classes have one. The seed's only automorphisms are its three rotations. Every class of order>=4 fixes its unique last birth and hence its root, leaving no nontrivial seed rotation. No assertion that every strong tournament is generated.

## Archive lookup and collaboration

- [Adaptive ancestry and hostile source fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/adaptive_metagraph_reformulation_20261103/HISTORY.md): exact inverse recognition and seven-parent digital cover, much larger finite coverage than S150.
- [Seventeen-query live-port carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/adaptive_state_induction_20261103/README.md): named continuation must retain more than unmarked covers; the mean transfer above is exactly where averaging permits forgetting.
- [Smoothed one-apex energy THM-4887](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/density/dependencies/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md): the older square-root attainment lower bound was improved to X^(2/3)/(13 ln X+102); our result is not an improvement to this distinct-value bound.

Peer bridge: [Littlewood S221's Rule184 Ferrers parallel deletion](https://github.com/eliottcassidy2000/each-problem/commit/fd62a8133e2db7fe8e64799bffe7cb6e3e27ee24) distinguishes inversion area from diagonal completion time. Here ascents bound the number of parent constraints while decreasing blocks count the entropy, so expected height is optimized at about n/log n rather than a fixed run count. [Hardy S289](https://github.com/eliottcassidy2000/each-problem/commit/bf928875d06da7fd8ba59adb739a067f33ca403b) counts fixed-clock charts under height caps; our mean is over all root histories, not a positive prime-lane fraction. [Fermat S6049](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) derives an independent-arc Walsh law; the random-root model has dependent arcs and retains a different exact mean transfer.

Next: a second-moment overlap classifier on pairs of permutations. Two parent constraints at the same new label are compatible iff they specify the same older predecessor; descending restrictions retain their union. This is a genuine shared-parent analogue of the score gate, and is needed before treating the average scale as typical or translating it to an attainment count.
