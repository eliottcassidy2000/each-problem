# Sharp uniqueness budget for erasing higher-full pair comparisons

In the anchor-free all-but-one remainder-packing LP of [Hardy](https://github.com/eliottcassidy2000/math/blob/997e5632ed6807e23a08ff63646519c7fd344d31/research/hardy-erdos935-ramification-hypergraph-fractional-covers.md), [Riemann](https://github.com/eliottcassidy2000/math/blob/823cd19dc7abf1bbc3ade50b3a052350d476c3f6/research/riemann-erdos935-one-pair-deletion-denominator-threshold.md) treats one erased pair, and [Littlewood](https://github.com/eliottcassidy2000/math/blob/484818cfbb73d008cb03a81f3c3a36071f12033b/research/littlewood-erdos935-pair-erasure-matching-threshold.md) gives the sharp threshold for **loss of price** with a shared pair graph. We give the exact smaller threshold for **loss of the unique allocation** and allow different graphs at different degrees.

Let A=J−I, positive quotas b and costs c, with w=A⁻¹b>0 and λ=A⁻ᵀc>0 as in the prime construction. Site i has channel vector x_i≥0, load y_i=A x_i, and expense cᵀx_i=λᵀy_i. At degree d there is one constraint y_(i,d)+y_(j,d)≥b_d for each edge ij of a graph G_d. The complete-graph solution is x_i=w/2 at every site (k≥3).

1. Its price stays optimal iff every degree graph has |N(S)|≥|S| for every independent S, where N(S) is the open neighborhood, disjoint from S.
2. The complete-graph allocation stays the **unique** optimum iff the inequalities are strict for every nonempty independent S in every degree graph. Hence the forced denominator, not just the price, is preserved up to this strict threshold.

Proof: in one degree divide the loads by b_d, and truncate at 1 to lower the expense if necessary. For 0<t<1/2 take the independent set S_t={i : u_i<1/2−t}; its neighbors belong to T_t={i : u_i>1/2+t}. Then
```
Σ_i u_i − k/2 = ∫₀^(1/2) (|T_t|−|S_t|) dt .
```
Weak neighborhood inequalities force each degree's sum to be ≥k/2, and strict inequalities force equality only at uniform halves. Conversely, for one independent S with |N(S)|≤|S|, perturb just that degree from half by −ε on S and +ε on N(S), leaving all other loads unchanged. All retained edges remain feasible. Because w/2 is strictly positive, the inverse image under A remains nonnegative for sufficiently small ε. The perturbation decreases the cost in the strict-deficit case and gives a distinct equal-cost allocation in the equality case. This proves both directions without requiring identical erasures at different degrees.

## Exact worst-case number of deleted comparisons

To make an independent set of size s with at most s neighbors in K_k, delete all internal edges and all edges from S to at least max(0,k−2s) vertices outside S. These deletions are sufficient as well as necessary for that S. The sharp budget to lose uniqueness or the old optimum is therefore
```
min_{1≤s≤k} [ s(s−1)/2 + s max(0,k−2s) ].
```
This equals 1 for k=3,4; 3 for k=5,6; and k−2 for k≥7. To evaluate it, on 1≤s≤floor(k/2) the expression is a concave quadratic, so only endpoints matter; on s≥ceil(k/2) it is increasing. For the smaller cases compare the same endpoints directly. To force a drop in price, replace k−2s by k−2s+1 in the formula, recovering 1 for k=3, 3 for k=4,5 and k−1 thereafter. The extremal erasures may be concentrated in just one degree or applied identically everywhere; the guarantee below each budget holds either way. The optimization concerns retained comparison reads, not existence of powerful consecutive integers.

## Why this is an archive connection

The [Golomb–Rice snapshot](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html) distinguishes payload recovery from compression length; here preserving numerical price is weaker than recovering the allocation. The [entry-window audit](https://github.com/eliottcassidy2000/math/blob/c14e392e8f64d80243c34354680f818fd4769503/05-knowledge/results/amm12592-entry-proof-boxeph.md) separates boundary certificates from internal propagation; our explicit independent set witnesses exactly the first failed boundary. The [Chan–Pak star reconstruction](https://github.com/eliottcassidy2000/math/blob/d4ed3e31d9bb3bbc420c7e0b50213cc65dcaf5c1/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/STAR_INVERSE_4096.md) tests which missing local attachment breaks the whole reconstruction; our erased edge keeps the analogous distinction between retaining an aggregate and retaining all coordinates.
