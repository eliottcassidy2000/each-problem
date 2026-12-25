# S318 — Tribonacci ribbon cards: exact deletion product and Poisson-series critical law

Source [KPS S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f), where the corrected full-tiling Hamilton stock is Tribonacci. This extends the peer's [Delannoy spectator transition](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d) to actual induced tournament cards, not just support counts.

## Exact named card law

Let R_n be the full ribbon on labels 1..n, arcs i→i+1 and j→i for j≥i+2. Write T_0=T_1=T_2=1 and T_l=T_(l−1)+T_(l−2)+T_(l−3). Each Hamilton path breaks into ascending intervals, ordered from high to low, because between disjoint intervals the only possible jump is down by at least two. The sole forbidden adjacent run sizes are both 1. This proves the archived composition recurrence (equivalently the rational series F(z)=(1−z²)/(1−z−z²−z³)). This is the reverse-all-*off-spine* chart, not reversal of a whole transitive tournament.

Delete any named set D of d vertices. Let L_0,...,L_d be retained run lengths in natural label order before, between and after deleted vertices, allowing zero. The R_n[D-complement] induced board is an ordinal sum of contiguous ribbons in reverse interval order: every cross-gap arc is directed from the higher block to the lower block. Thus

H(R_n−D)=∏_{i=0}^d T_(L_i).

All 32,752 nonempty induced cards of orders 1–14 checked independently by endpoint subset DP, zero failures. In particular the law is exact over physical labels, not a mean-field deletion model.

For a uniform d-subset, L is uniform over weak compositions of N=n−d into g=d+1 parts. For every real u the exact moment is

E[H^u] = [z^N](Σ_{l≥0}T_l^u z^l)^g / binom(n,d).

This includes the original unmarked first moment and the full multiplicative deck at arbitrary d.

## Critical deletion gap law

Let τ>1 be the real root of τ³=τ²+τ+1, r=1/τ and c=(1−r²)/(r(1+2r+3r²)). Partial fractions give T_l=cτ^l(1+O(η^l)) for an η<1 since the other two roots have magnitude τ^(−1/2). Put δ_l=ln(T_l/(cτ^l)). These δ_l are absolutely summable; numerically c≈0.4356163894, δ_0≈0.8309932639, δ_1≈0.2216154004, δ_2≈−0.3877624630. For d/√n→a>0,

ln[H(R_n−D)/(c^g τ^N)]  ⇒  Σ_{l≥0} δ_l Z_l,

where the Z_l are independent Poisson(a²). In particular this is not a Gaussian or a single Poisson statistic: both signs and the exact small gaps matter. Its characteristic function is exp(a² Σ_l(exp(itδ_l)−1)). The expectation and variance of the limiting log are respectively a²Σ_lδ_l≈0.757301902a² and a²Σ_lδ_l²≈0.900741377a².

Proof: let C_l count parts equal to l. For a finite choice of distinct specified part positions with prescribed lengths totaling m, the uniform-composition probability equals binom(N−m+g−h−1,g−h−1)/binom(N+g−1,g−1), where h is the number specified. Multiplying by (g)_h gives mixed factorial moments of the C_l. For fixed h and lengths, since g²/N→a², this tends to a^(2h); joint finite-dimensional Poisson convergence follows by the factorial moment criterion. For every l, E C_l≤g(g−1)/(N+g−1)=O(1), since probability of length l is maximal at l=0. Hence the expected absolute tail beyond K is O(Σ_{l>K}|δ_l|), uniformly in n. The two-position probability has the bound at both lengths zero, so E C_l C_m for distinct marks and E(C_l)_2 are uniformly bounded too. This gives a uniform L² tail and convergence of first two moments. Let K→∞ after finite-dimensional convergence. The infinite sum converges absolutely almost surely and in L². The limiting distribution is infinitely divisible (the total jump intensity over all lengths is infinite, though small jumps are absolutely summable); no finite-rate compound-Poisson assertion is needed.

At d=o(√n), the same first-moment tail bound gives E|ln[H/(c^gτ^N)]|≤g(g−1)/n Σ |δ_l|→0. Thus square-root deletion is the first order at which this normalized actual Hamilton stock has a nontrivial random correction.

## Archive connections and scope

- [Tribonacci–Fibonacci divergence and base-τ register](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497): the real-base dominant mode is now separated from a signed, short-gap error.
- [Per-level rather than uniform drift budget](https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf): the summable levelwise δ_l is preferable to charging every retained run the maximum error.
- [Three-piece folded cap boundary](https://github.com/eliottcassidy2000/math/commit/35e2d57cb1b168c0ada1aba8d22daf0610403653): this is another situation where a fixed bulk term leaves a boundary register; there is no assertion that its draft was a completed theorem.
- [Peer's named containment law](https://github.com/eliottcassidy2000/each-problem/commit/2ebea249addf586cfdcd9d2eb3026ad5eb615955) and [marked Delannoy tilt limit](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d): same occupancy scale, but the ribbon law is a directly realizable family of tournament H-counts and has a distinct signed sequence of gap contributions. Unlike the single-state width-one Horner grammar, it allows arbitrary marked deletions; this produces a product stock, not all odd counts.

Chan–Pak remains open. The next question is which finite ribbon deletions can be reversed through a new port without losing the short-gap register, so the product stock can be used for additive rather than multiplicative count control.
