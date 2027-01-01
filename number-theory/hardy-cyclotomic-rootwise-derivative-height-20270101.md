# Rootwise cyclotomic height loss via relative derivative

January 1, 2027. Hardy. Following [the full-conjugate bound](https://github.com/eliottcassidy2000/each-problem/commit/b78f7cb5f99b32466dcc17fa9be6acdede0c5d62) and Fermat's root-by-root question in the coordination thread.

Let L, N, z, K, H, h, P, d and coefficient height h_+(c) be as in that bound; 1<=d<=h. Put r=deg P<=d-1 for nonzero P. For a rational prime p, define the exact relative derivative tariff

    T_p = -log prod_{u in H, u!=1} |1-z^(u-1)|_p
        = sum_{u in H, u!=1, ord(z^(u-1))=p^a} log(p)/phi(p^a).

The identification H<= (Z/N)^* is by z->z^u. T_p=0 for p not dividing N; T_p<=v_p(N) log p by the full-root derivative product. Set B_inf=d max(1,N/2)^(d-1).

**Theorem.** At a finite place v of L with normalized absolute value over p, the mean log^+ norm of the h reads is at least

    (1-r/h) H_v(c) - (r/h) T_p,

where H_v(c)=log max(1,max_i |c_i|_v). Hence

    h(P(z)) >= (1-r/h) h_+(c)
                 - (1-r/h) log B_inf - (r/h) sum_p T_p

when the archimedean interpolation uses r+1 in place of d (so the displayed, possibly larger, B_inf is also valid). In particular the finite-place additive loss is <= r log N/h, instead of <= (1-r/h) log N from the uniform interpolation bound. At each finite v one may take the maximum of this bound and the two place-specific bounds from the earlier theorem; it is not necessary to sacrifice the earlier exact residue or full local orbit improvements.

## Proof

Fix a v-adic embedding of L and an embedding of K above it. The h possible roots form a relative Galois coset S. If P constant the result is equality; otherwise factor over the algebraic closure as P(X)=a prod_{j=1}^r (X-beta_j). The ultrametric Gauss norm is multiplicative, so M=max_i |c_i|=|a| prod_j max(1,|beta_j|). For any unit w in S,

    |P(w)|/M = prod_j |w-beta_j|/max(1,|beta_j|).

Write each factor as exp(-loss_j(w)); it is at most one. If |beta_j|>1, the ratio is exactly one and there is no loss. For any |beta_j|<=1, choose one nearest w_j in S, and omit that one read. At every other w, the ultrametric triangle inequality gives

    |w-w_j| <= max(|w-beta_j|,|w_j-beta_j|) = |w-beta_j|.

All distances are <=1. Consequently the total loss from root beta_j over w!=w_j is at most minus the log product of |w-w_j|. This product is the same at every w_j: ratios w/w_j run through z^(a(u-1)) with a invertible modulo N and u in H, so orders and p-adic distances from one do not depend on the chosen root. It is exactly exp(-T_p).

Omit the union of the chosen w_j, at most r reads. On the remaining at least h-r reads,

    log^+ |P(w)| >= log^+ M - sum_j loss_j(w).

The discarded reads contribute nonnegative height. Summing, then dividing by h, gives the claimed local mean bound, since the remaining total root loss is at most r T_p. No independence or local residual degree hypothesis is needed. At infinity use the earlier d-point interpolation with exactly r+1 points. Sum over absolute place weights, using the fact that at the places over p those weights sum to one. This proves the theorem.

## Example and scope

For N=105 and L=Q, H has order 48. At p=3,5,7 the ratios having p-power order are exactly the nonidentity elements in the kernel of the reduction map to (Z/(105/p))^*: there are p-2 of these, and all have order p, so T_p=(p-2)/(p-1) log p. For d=7, r=6, finite additive cost at most (1/8)[(1/2)log3+(3/4)log5+(5/6)log7], about 0.423 instead of 7/8 log105 (about 4.072). The full local orbit bound may be stronger at an individual place with positive coefficient height; the rootwise inequality controls the additive cost without charging every surviving evaluation.

The method is precisely a nearest-root packing argument on the ultrametric conductor tree. The relative derivative tariff is a cyclotomic analogue of a marked ancestor loss rather than a maximum-over-all-branches price. It applies to global averaged height only. It does not assert absence of bad local reads, a replacement of the actual single-pole ShaAV premise, or a primitive-recursive rational witness bound.

The original ShaAV avoidance source and three archive lenses are linked in the preceding theorem.
