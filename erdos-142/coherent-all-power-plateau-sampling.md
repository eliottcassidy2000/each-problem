# Erdős #142: all integer powers can use one common plateau base

The earlier [local replacement](./uniform-local-plateau-replacement-at-power-scales.md) chooses a nearby plateau independently at each sampled size. In fact, for every large integer n and fixed δ∈(0,1), a subset of relative Lebesgue measure 1−o(1) of the real interval [n,n+n^(1−δ)] consists of bases x for which **all** m_p=floor(x^p), p=1,2,..., are centered plateaux:
```
r₃(m_p−h_p) = r₃(m_p+h_p),
h_p=floor(exp(c₀(p log n)^β)).
```
Here β>0 may be taken from [Kelley–Meka, v6](https://arxiv.org/abs/2302.05537v6), decreased below 1 if needed; c₀>0 depends on δ and their constants. This is a result on actual maxima r₃. It does not assert that such x can be an integer (not even that any rational works at all depths).

## Uniform pullback, including unbounded p

Choose δ' with δ<δ'<1. For fixed p set y=x^p, Y=n^p and W=floor(n^(p(1−δ'))). Work on y≥Y, using disjoint tiles of length W with integral endpoints starting at Y. In each full tile the number of unit intervals [m,m+1) whose floor m is bad is at most
```
2 h_p [r₃(b+W+h_p)−r₃(b−h_p)]
  ≤ 2 h_p r₃(W+2h_p)
```
for tile [b,b+W). Each bad floor crosses a unit jump of the monotone integer maximum and each jump can occur in at most 2h_p tests. Subadditivity gives the inequality uniformly in b. For c₀ sufficiently small, h_p=o(W) uniformly and the Kelley–Meka bound makes the bad fraction O(exp(−c₁(p log n)^β)) in each tile, for a fixed c₁>0.

Pull back under x=y^(1/p). The derivative changes by a multiplicative factor at most 1+W/Y on each tile: its exponent 1/p−1 lies in [−1,0]. Thus the same bad proportion bound holds for the union of full tiles on the x axis, without comparing derivatives at the two ends of the entire power image. The final incomplete tile has preimage measure at most W/(p n^(p−1)), at relative cost at most n^(δ−pδ')/p. Summing these bad proportions over every p≥1 gives
```
O(exp(−c₂(log n)^β) + n^(δ−δ')).
```
For the stretched-exponential sum split the exponential into two equal factors, bounding one by its p=1 value and summing the other even with log n replaced by 1. This proves the full common-base claim.

## What this transfers to the signed-mean test

For every fixed p the address m_p differs from n^p by O_p(n^(p−δ)). The unit-jump inequality plus the [Elkin lower bound](https://arxiv.org/abs/0801.4310) give
`log(m_p/r₃(m_p))−log(n^p/r₃(n^p))=O_p(n^(−δ+o(1)))`.
The same applies to any fixed d loglog correction. Bounded power ratios (the no-carry product estimate in the earlier note) therefore transfer each fixed signed-power defect by o(1), with every sample now a centered plateau on the **same** real-base power system. At every sampled size, every actual maximum must block both exterior signs out to h_p, by immediate insertion into a plateau. This preserves algebraic compatibility of the bases before floor; it is not an estimate comparing the different extremal alphabets, and gives neither signed mean. The natural next test is whether a two-scale geometric comparison respects this coordinated power system rather than choosing independently convenient offsets.

## Archive cues
- [Postmortem of the uniform Bonferroni ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3500-L3511): a union estimate is useful only after assigning a summable failure budget to each level. Here the physical pullback makes this summation legitimate.
- [Exact uncovered-arc Fourier coefficient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22220-L22233): keep track of the sampling map before transferring an average. Here the inverse derivative is controlled per tile, not over the entire image.
- [Named apex-tile strong connectivity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61239-L61246): a named boundary condition has different force from an aggregate graph score. Our centered plateaux preserve both boundary signs at every named scale.
