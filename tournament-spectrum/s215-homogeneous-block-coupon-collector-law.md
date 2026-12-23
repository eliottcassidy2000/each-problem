# S215 extension: exact coupon-collector law for homogeneous tournament blocks

Source [Session215 multi-apex composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/README.md). The source proves the commuting-idempotent expansion in positive Stirling numbers. The refinement below decomposes the coefficient bank into Boolean intervals, hence supplies a probability law for the actual named occupancy.

Fix k apexes, a transitive chain, a marked homogeneous block of m consecutive chain vertices all sharing the same incidence vector to the apexes, and arbitrary fixed chain context on either side. A skeleton consists of a permutation of all apexes and a named assignment of every outside chain vertex to one of the k+1 gaps in that permutation. Each gap is ordered increasingly. Invalid skeletons may be discarded.

For a fixed skeleton, the test for legality in a gap depends only on whether that gap receives at least one marked vertex. Indeed, before and after the block, the existing chain runs and the adjacent apexes (if any) are fixed. If the gap is nonempty in marked vertices, the first and last new vertex have the same apex incidence bit and all chain-to-chain arcs increase; the identity, count and positions of those vertices within the marked block are irrelevant. A gap with no marked vertices has its own independent boundary test, including the direct apex arc when no old chain vertex lies there. No test in one gap refers to any occupancy of another gap.

Thus for each skeleton either no occupancy is valid or the valid subsets of gaps are **exactly one Boolean interval [R,S]**, with required R, allowed S. Write r=|R|, s=|S|. The m named marked vertices are assigned freely to S, subject to using every gap in R. The exact number is
```
N_rs(m)=sum_(j=0)^r (-1)^j binom(r,j)(s-j)^m.
```
Use 0^0=1 for empty blocks. The full physical Hamilton count is Σ c_rs N_rs(m), with c_rs nonnegative integers counting skeletons. Equivalently N_rs(m)=Σ_(u=r)^s binom(s-r,u-r) u! S(m,u), refining S215's nonnegative Stirling expansion. In particular the coefficient of u! S(m,u) is the rank histogram of intervals, not an arbitrary occupancy oracle.

Let d be the largest s with c_rs>0. When d≥1, let C=Σ_r c_{r,d}, D=Σ_r r c_{r,d}, E=Σ_r c_{r,d-1}. Then
```
H(m)=C d^m+(E-D)(d-1)^m+O((d-2)^m), d≥3.
```
For d=2 the two terms are exact for m≥1; for d=1 the count is C for m≥1. This is stronger than the mere existence of exponential modes: the first correction is the difference between smaller allowed-gap skeletons and mandatory coupon debt at the maximal ones.

Probabilistic corollary. Choose a uniform physical Hamilton word, retain its skeleton and the named gap assignment of marked vertices. Compare to choosing uniformly among the C maximal-allowed skeletons and assigning the m distinct marked vertices independently uniformly to its d allowed gaps, without imposing the mandatory test. The comparison probability of missing a required gap is at most d(1-1/d)^m by a union bound. The total number of nonmaximal-skeleton physical words is at most B(d-1)^m, B=Σ_(s<d)c_rs. Therefore for sufficiently large m the total variation distance is at most [d+2B/C](1-1/d)^m (for d=1 the laws agree for every m≥1). Proof: conditioned on passing the mandatory test, the uniform reference is exactly the physical law restricted to maximal skeletons; conditioning costs the failure probability, and omitting the submaximal mixture costs its mass. No independence asserted for finitely conditioned assignments. Consequently the long block's all-gap occupancy statistics have a real coupon-collector interpretation, with the leading local configuration chosen uniformly among maximal skeletons, irrespective of how many mandatory gaps it has.

Cross-links: S191's nested tournament Gaussian covariance retains physical sample identities; S192's interval-chain count separates Bernoulli independence of total counts from independence of named cycles; S208's UST contraction tariff distinguishes named occupancy from combinatorial decomposition. The same caution applies to the peer order-q seam rank C(w+q-1,q): equal occupancy vectors need not entail equal named routes.

## Independent direct check
k=1,2,3; for each k 80 instances, three outside chain vertices, block insertion at L=trial mod4, apex arc i→j for i<j chosen by bit i+j of trial, block mask (7 trial+1) mod 2^k, outside mask j = floor((13 trial+5j)/2^j) mod 2^k. Enumerate all apex orders and gap assignments; test legality with one dummy marked vertex per chosen gap. In 35,680 skeletons, all 5,401 nonempty validity families are Boolean intervals, as checked by comparing every subset with its intersection/union-generated interval. For m=0..5, the interval formula agrees with standard direct subset endpoint DP on all 1,440 physical boards.

Scope: this provides explicit block multiplicity, correction and distribution laws; it does not prove unrestricted Chan–Pak coverage or a uniform inversion when the context itself grows.
