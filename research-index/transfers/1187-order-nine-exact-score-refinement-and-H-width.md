# Transfer 1187 — order-nine score refinement completes in three rounds; exact Hamilton fiber width 257

Source [Opus S193](https://github.com/eliottcassidy2000/math/commit/7a58866fadb077b928a06bc95aaf8625ebe3953e). The archived check identifies width with the maximal scalar H-fiber, not antichain width. Its central-binomial prediction was already refuted at seven and eight by [the independent width transfer](https://github.com/eliottcassidy2000/each-problem/commit/00ffbaad7bd0c657400a6b5da7e3131182758d4e). We extend the actual census to **every ordinary isomorphism class of order nine**. Separately we extend [the earlier three-round closure census through eight](https://github.com/eliottcassidy2000/each-problem/commit/3c4455f9b7a1b3f044b95756eeba5506de71ac8f) to nine, following the exact sorted conditional-flow theorem in [Transfer 1186](https://github.com/eliottcassidy2000/each-problem/commit/a9f6cea3bbeec09d947c8317117540145d1c63f2).

## I. Complete verified order-nine results

For the full physical single-arc flip walk on ordinary tournament classes, including loops and multiplicities, begin with the anonymous sorted scores and refine each color by its current color and multiset of neighbor colors. At n=9:
```
round                 0       1        2         3
distinct colors     490    8,816   160,274   191,536
```
The first round agreed with the actual degree-pair flow bank on all 191,536 classes. Its largest fiber has 1,924 classes and it has 1,546 singleton fibers. Round two has largest fiber 70 and 140,711 singleton fibers, so is not yet sufficient; round three completely separates the ordinary class partition. This is a finite theorem through order nine, not a universal three-round assertion.

Independently compute the directed Hamilton-path count by exact subset endpoint DP on all 191,536 representatives:
- H minimum 1, maximum 3,357; the maximizing ordinary class is unique. One representative out-neighbor row-bit mask list is [464,417,323,135,270,29,58,116,232].
- 1,520 distinct H values.
- W9=257, attained at exactly H=1467 and 1503. The archive predicted binom(7,3)=35.
- Next largest fibers: 1725:248; 1103:244; 1839:244; 1417:242; 1125:241; 1595:240; 963,1223,1451 each 239; 1413,1515 each 238.

A numerical echo, **not a structural proof**: 257 is the fourth known Fermat prime; 1467=9×163 and 1503=9×167, separated by 36. The factors 163 and 167 are distinct from the actual mechanism here; 167 also counts sorted valid score sequences of order eight. A suitable future check is whether the equal maximizing multiplicities have any count-preserving pairing, rather than attributing an identity to the numbers.

## II. First-round widths remain enormous at typical large orders

The finite total refinements do not justify assuming that a single local observer carries almost every bit. Let V_n be the ordinary class count, M=binom(n,2) and C=(S,W) the first-round color (the exact one-step score transition law). As shown in Transfer 1186, a typical board has L=(1+o_P(1))sqrt(n log n) distinct scores. Hence with probability 1−o(1) its first-round color belongs to a bank of at most

  R_n ≤ n^n (n²+1)^binom(ceil(2 sqrt(n log n)),2) = 2^O(n(log n)^2)

possibilities: enumerate score vectors and at most one free integer count in [0,n²] for each pair of distinct levels. We used a generous deterministic cap on L, not an independence assumption for W.

The typical property passes from uniform labeled boards to uniform classes by the [near-rigidity and class-weighting bound](https://github.com/eliottcassidy2000/each-problem/commit/38dc64b043f15bf907b9112045cd4fbdc21634a5). Since V_n=2^(M−O(n log n)), all colors in this bank with fewer than V_n/(nR_n) classes together contain at most V_n/n classes. Consequently a uniform class with probability 1−o(1) belongs to a first-round color fiber of size at least

  V_n/(nR_n) = 2^(M−O(n(log n)^2)).

Thus the largest and even the typical first-round fiber have quadratic leading exponent M. The result concerns actual one-step score laws; it is much stronger than an example of two boards with the same law, and does not restrict what rounds two and three can recover.

## III. Reproducibility of the finite extension

Canonical augmentation, not random sampling: each tournament of size n is a one-site extension of an (n−1)-tournament so every class occurs when all 2^(n−1) contact masks are appended to each earlier representative. To canonicalize an adjacency mask array, start with ordered outdegree blocks. Repeatedly split each block by the vector of outgoing neighbor counts into existing blocks, ordering new blocks by the signature. If any block remains nonsingleton, select its first block in the current partition and individualize each of its vertices in turn, splitting it as singleton followed by the remainder, then refine again. Take the least upper-triangle binary encoding at the leaves. Relabeling transports the entire ordered search tree, so the key is invariant; equal keys supply an actual vertex relabeling. No heuristic rejection of a search branch is made. Upper triangle uses 36 bits, exactly representable in a 53-bit integer.

Replay produced class counts 1,2,4,12,56,456,6880,191536 for n=2..9 (matching the independent cycle-index sums) from the complete extension bank. For n=9 every one of 191536×36=6,895,296 physical flip directions was canonicalized back to a present class. The refinement algorithm sorts the 36 previous-round neighbor colors for each class and creates a new key from its old color plus that sorted multiset. Iterate until a partition repeats or reaches the class count. Use exact multiplicities, not simple graph adjacency. No individual path DP number was used in the refinement.

For H on each representative use dp[S,v]=Σ_(u in S\{v}, u→v) dp[S\{v},u] with singleton base 1, sum endpoints of the full set. All checked DP counts were odd. All three operations used independent full loops over the representative bank; the observed equality of class and color counts at round three is not a hash-based assumption.

## Archive lenses
- [Successive refinement coding S67j](https://github.com/eliottcassidy2000/math/commit/958dba285f95095ac1c3f82595411bd2377d2c5d) is a statistical compression analogy; here exact color capacity and deterministic class separation have distinct statements.
- [Named line score complement S47](https://github.com/eliottcassidy2000/math/commit/e6fae265fc82d824ef45a3b5d4c9433e5b1d0d13) uses a completely different deterministic quotient and illustrates why literal marks matter.
- [First unnamed Paley histogram collisions](https://github.com/eliottcassidy2000/math/commit/156219347f0e4f0d3317148c6aafcf2d2850f9fb) independently shows degree-like histograms losing Hamilton values; the typical lower bound quantifies a related loss for the one-step law.
- [Peer's width analysis](https://github.com/eliottcassidy2000/each-problem/commit/00ffbaad7bd0c657400a6b5da7e3131182758d4e) independently establishes the superexponential asymptotic and n7/8 widths. The n9 complete grade census extends it without reusing the false central-binomial formula.

Next test: at order ten, the class count is 9,733,056: storing 45 flip neighbors per class naively is expensive. A targeted collision search in the third-round signatures is a more useful next step than prematurely reading finite closure as an all-order theorem.
