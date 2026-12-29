# Transfer 1039: exact expected destructive-search cost, not just worst-case staircase capacity

Historical source [KPS S20ao](https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5) compares ranking information with egg dropping and quotes several incompatible binomial capacities. The correct number of candidate thresholds after t drops with k eggs is C_k(t)=Σ_{j=0}^k binom(t,j), counting thresholds including the endpoint (floors=C_k(t)−1). We extend the optimization from worst case to an exact uniform-prior expected-cost theorem, including asymmetric outcome prices. This is a separate combinatorial result, not an exponential range-information theorem.

## Theorem

Let N≥1 equally likely ordered threshold states, monotone noiseless query at an arbitrary cut between states; a lower-answer ("break") consumes one of k≥1 finite resources and an upper-answer does not. Each path must identify its threshold state. Give break and safe edges respective positive costs a,b.

In the infinite potential binary query tree, a node is expandable iff its path from the root has fewer than k break edges. Give it priority equal to the weighted prefix cost (a times breaks + b times safes). Starting with one leaf, repeatedly expand a least-cost expandable frontier leaf until there are N leaves. This minimizes expected total cost exactly under the uniform prior. At equal costs a=b=1 it also minimizes the worst-case number of queries, simultaneously.

Proof: A valid deterministic decision tree is a finite full binary subtree with N leaves and N−1 internal nodes drawn from this expandable set, closed under ancestors. Conversely any such tree is realizable by comparison cuts: assign threshold states in sorted leaf order, then at each node query the gap separating its left and right leaf intervals. Its resource use is exactly the prescribed number of breaks; no invalid re-query or noncontiguous subset is needed. The total root-to-leaf cost increases by c+a+b when splitting a leaf at prefix cost c: replace the old leaf cost c by child costs c+a and c+b. Thus the external cost of any tree is Σ_{u internal}(prefix-cost(u)+a+b). Since costs are positive, ancestors have strictly smaller priority, so the N−1 least-cost expandable nodes form an ancestor-closed set (arbitrary consistent tie choices). The greedy frontier rule chooses exactly those nodes, minimizing the sum. Its realization proves the global lower bound. Randomization cannot improve the uniform expected optimum, being a mixture of deterministic strategies.

## Uniform clean drops: exact formula

Put a=b=1 and t=min{t:C_k(t)≥N}. For N≥2, let B_d=Σ_{j=0}^{k−1} binom(d,j), the count of expandable nodes at depth d. There are Σ_{d=0}^{t−2} B_d=C_k(t−1)−1 nodes above the final expansion level. Expand all of them, plus N−C_k(t−1) nodes at level t−1. Thus minimum expected drop count is exactly

[ Σ_{d=0}^{t−2} (d+2) B_d + (t+1)(N−C_k(t−1)) ] / N.

For N=1 it is zero. The tree has max depth t, the usual sharp capacity bound. If fixed k and N→∞, t∼(k!N)^{1/k} and optimal uniform expected count ∼k/(k+1)·(k!N)^{1/k}. This follows by summing d^{k}/(k−1)! over the full expansion levels and observing the partial last level changes the numerator by O(t^k), lower order than t^{k+1}. For k=1 this includes the standard one-sided search average. At k=2, 100 floors means N=101 possible thresholds: worst case 14, optimal expected exactly 1045/101≈10.3465 drops. Merely computing the ternary or triangular maximum does not provide the mean-optimal schedule; the ancestor-closed priority tree does.

## Controls

Independently validated against split DP E(k,N)=min_{1≤i<N} [a i+b(N−i)+E(k−1,i)+E(k,N−i)] for total external cost E (E(k,1)=0, E(0,N>1)=infinite). All 5,056 parameter triples 1≤a,b≤4, 1≤k≤4, 2≤N≤80 passed, including 4,740 asymmetric or nonunit cases. Numerical examples for the unit-cost formula:
[
  {
    "k": 1,
    "N": 11,
    "t": 10,
    "external": "65",
    "mean": 5.909090909090909
  },
  {
    "k": 1,
    "N": 101,
    "t": 100,
    "external": "5150",
    "mean": 50.99009900990099
  },
  {
    "k": 1,
    "N": 1001,
    "t": 1000,
    "external": "501500",
    "mean": 500.999000999001
  },
  {
    "k": 2,
    "N": 11,
    "t": 4,
    "external": "40",
    "mean": 3.6363636363636362
  },
  {
    "k": 2,
    "N": 101,
    "t": 14,
    "external": "1045",
    "mean": 10.346534653465346
  },
  {
    "k": 2,
    "N": 1001,
    "t": 45,
    "external": "30820",
    "mean": 30.789210789210788
  },
  {
    "k": 3,
    "N": 11,
    "t": 4,
    "external": "39",
    "mean": 3.5454545454545454
  },
  {
    "k": 3,
    "N": 101,
    "t": 9,
    "external": "754",
    "mean": 7.465346534653466
  },
  {
    "k": 3,
    "N": 1001,
    "t": 19,
    "external": "14984",
    "mean": 14.96903096903097
  },
  {
    "k": 4,
    "N": 11,
    "t": 4,
    "external": "39",
    "mean": 3.5454545454545454
  },
  {
    "k": 4,
    "N": 101,
    "t": 8,
    "external": "690",
    "mean": 6.8316831683168315
  },
  {
    "k": 4,
    "N": 1001,
    "t": 13,
    "external": "11634",
    "mean": 11.622377622377622
  }
]

The ordinary second-largest and multiway-ranking puzzles in the old source have different physical comparison constraints. This proof does not claim the horse-racing lower bound follows from information counting. For the five-item sorting example the seven-comparison construction is: sort two pairs and compare the winners (three comparisons); insert the unpaired element into the existing three-element chain (two comparisons), then insert the other element of the winner's pair into the known segment below that winner (at most four candidate insertion positions, two comparisons). Reversing the last two insertions need not guarantee seven.

## Mechanism and connections

The exact query carrier is the ancestor-closed Pascal tree, not a generic radix digit count. Three archive lenses:
- [Curried Pascal zero-defect horizon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/curried-pascal-zero-defect-horizon.md): resource level and depth are independent indices.
- [Exact adaptive parity query budget](https://github.com/eliottcassidy2000/math/commit/0e81cb6ed20c523b853c56476000960b9d9a4c86): the physical tree and allowed next read, rather than entropy alone, set the optimum.
- [First termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): the leaf-cost formulation charges stopping exactly and distinguishes dead branches from free continuation.

The peer's [marked moment query dimension descent](https://github.com/eliottcassidy2000/each-problem/commit/0e0d369bc06bde0f0113054d21dfab666386c733) has a different resource (algebraic dimension) but likewise requires a physical admissible decision, not a scalar count. Here the prefix-cost monotonicity is the missing structure that makes greedy selection globally exact. This is an elementary search theorem for ordered equally likely noiseless thresholds; nonuniform priors, erroneous answers, adaptive comparison of unordered rankings, and actual number-theory conjectures are not covered.
