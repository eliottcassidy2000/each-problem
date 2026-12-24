# Exact barrier for a pair-only spanning-tree tariff

Follow-up to the [exact circle pair weights](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88) and the [physical local pair bank](https://github.com/eliottcassidy2000/each-problem/commit/7279f7a81e5e5363cc39a3c1ed021fc249e9b140). For n≥4 put q=2(n−1), p=2/q=1/(n−1) and consider the bad teeth D_v={||vt||<1/q} on the unit circle. At n=13 this is the 1/24 threshold.

**No universal strict spanning-tree tariff at this threshold.** Take the speeds 1,q,...,q^(n−1). Apart from null endpoints, D_(q^i) says that base-q digit i+1 of uniform t is either 0 or q−1. Thus these n events are iid with probability p. In particular every pair weight is p². Every spanning tree, maximum-weight or not, yields exactly
    n p − (n−1)p² = 1.
So even exact ratio-derived edge weights cannot make the spanning-tree upper bound uniformly strict. The actual good mass of the example is (1−p)^n>0.

**All numerical first and second marginals alone cannot establish strict survival either.** On an abstract probability space put mass p² on the atom on which all n events hold, and mass p−p² on each of the n singleton atoms. These masses add to one. This model has the identical first and second marginals as the physical radix example but covers the whole space. This obstruction is for an observer given just the numerical marginals or numerical tree weights; it does not identify an abstract covering model with a realized set of speeds, and says nothing about using additional information present in the ratios themselves.

**One triple can expose a deficit on the tied radix bank.** For arbitrary n events of probability p at this threshold, let N count how many occur, let w_ij be their pair masses, and let w_ijk be a named triple intersection. Expansion gives the exact identity
    n Pr(N=0) = E[(N−1)(n−N); N≥1] + 2 sum_(i<j) (w_ij−p²).
On event D_i intersect D_j minus D_k the count N lies between 2 and n−1, and the integrand is at least n−2. Elsewhere with N≥1 it is nonnegative. In particular
    Pr(N=0) ≥ [(n−2)(w_ij−w_ijk)+2 sum_(a<b)(w_ab−p²)]/n.
When all pairs are tied at p², any one triple with mass below p² gives strict survival. On the physical radix example the mass is p³, so already this one triple certifies positive survival. Conversely equality in the pure pair model forces N in {1,n} if there is no survival, as in the explicit abstract construction. This inequality does not give a universal strict 1/24 theorem for arbitrary speeds.

Three archive connections:
- [Joint climb versus individual progress](https://github.com/eliottcassidy2000/math/commit/12fa4e20af24ccee702808bbc741ca0e66df9863) motivates testing simultaneous physical teeth instead of pricing them separately.
- [Named simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) distinguish the named triple from its pair marginals.
- [Component sum versus product](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c) is an analogy for the difference between the physical independent product and a same-marginal correlated cover.
The [hidden-mixed-direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) likewise calls for a genuinely higher-order read once marginal registers collide.
