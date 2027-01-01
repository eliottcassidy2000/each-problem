# Sharp logarithmic card size for four-wise fair tournaments

A finite-size complement to the [switching obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ea4f933edbf03e560d1481f659c7c30f91649863) and [odd/even Walsh thresholds](https://github.com/eliottcassidy2000/each-problem/commit/87f3307cecb919e2caa84dbeca60888cb55003a5). The latter ask about **exact** support or fairness on arbitrary sets of arcs. Here we ask how large a random induced card is indistinguishable in total variation from the fair law. The two thresholds differ considerably.

**Theorem.** Let S be the skew sign matrix of any random n-tournament whose signs on any four or fewer distinct unordered edges are independent fair bits. Sample a uniform ordered k-card without replacement. Its distance in total variation from independent fair orientations is at most

    binom(k,2)/n + sqrt((2^k−1−k)/n).

This holds even on average over the original board for the conditional card distributions. Under vertex exchangeability this bounds the unconditional law on any fixed ordered k labels. For every n≥16 there are exchangeable, switching- and converse-invariant **five**-wise fair examples for which that distance tends to one at k≥(1+ε)log₂ n for every fixed ε>0. This locates the first-order threshold on both parities. The examples are not a projective family.

## Upper bound: expose whole rows at once

First use iid vertex labels. When equal labels occur on an edge, fill it with a fresh independent fair bit; the cost of changing the sampling convention is at most the collision probability. Condition on the board. When exposing vertex j+1 after j labels, also condition on the earlier labels. The distribution P of the j incoming comparisons is a mixture over the new uniform label. Its collision probability is the chance two independent new labels u,v give the same row, using independently filled ties. Averaging over the j earlier labels,

    E χ²(P,uniform) = E_{u,v} (1+c_uv)^j − 1,
    c_uv=(SSᵀ)_uv/n.

Indeed each earlier coordinate agrees with probability (1+c_uv)/2 after averaging the corresponding earlier label; those labels are independent. This formula also holds for u=v. Now average over S. Pairwise fairness gives E c_uv (with u,v uniform) = (n−1)/n². Four-wise fairness gives

    E c_uv² = E tr S⁴/n⁴ = n(n−1)(2n−3)/n⁴ ≤ 2/n.

Only opposite-position identifications survive in the closed four-walk sum, giving 2n(n−1)²−n(n−1). Since |c|≤1, the expected row chi-square is ≤2(2^j−1)/n. Relative entropy in nats is bounded by chi-square. Forgetting earlier labels but retaining earlier comparisons only decreases the *average* conditional relative entropy by convexity (past tie coins do not affect the new row). The chain rule gives expected total relative entropy ≤2(2^k−1−k)/n. Apply Pinsker and Jensen and then change sampling convention. The same proof replaces 2^k−1−k by Σ_j(2^{d_j}−1) for any prescribed edge pattern with d_j earlier neighbors at vertex j.

## Matching obstruction: symplectic signs under a hidden order

Let N=2^d be the smallest power of four at least n. On the d-dimensional binary space fix a nonsingular alternating form B. The symmetric signs H_xy=(−1)^B(x,y) have diagonal one and orthogonal rows by character cancellation. Multiply these signs off diagonal by the skew signs of an independent uniform transitive order. Relabel uniformly and switch by independent vertex signs. Finally mix with a switched random transitive order as follows.

For a uniformly ordered distinct quadruple the transitive cycle-product mean is 1/3 (fix its least element first by rotation; two monotone orders of the other three give −1, four give +1). For H, fix distinct opposite entries x,z. The N−2 values H_xy H_yz over y outside {x,z} have sum −2H_xz. Summing over **distinct** y,w outside the pair therefore gives 4−(N−2)=6−N. Thus the product board has four-cycle mean −a/3 with a=(N−6)/((N−2)(N−3)). Give the purely transitive branch weight a/(1+a). Switching kills all noneven graph supports. Up to five edges the only possible nonempty survivors are simple cycles, and converse symmetry kills the odd cycles. The four-cycle now has mean zero. This proves five-wise fairness by Walsh inversion. Restricting to n labels retains all stated symmetries.

On every k-card, remove the hidden transitive order signs and switching signs and convert ±1 to bits. What remains is an alternating binary matrix of rank ≤d, a Gram matrix for B (or zero). There are at most

    4 · 2^{d(k−d)+binom(d,2)}

such matrices for k≥d: choose a (k−d)-subspace in the radical, then an alternating form on the quotient. The Gaussian coefficient bound follows by counting ordered bases and using ∏_{i≥1}(1−2^{−i})>1/4 (keep the first two factors and bound the tail below by 1−Σ_{i≥3}2^{−i}). Restoring the hidden order and switches costs at most k!·2^{k−1}. The fair law thus assigns the support mass at most

    4 k! · 2^{k−1−binom(k−d,2)}.

This goes to zero already for k=d+ceil((sqrt(2)+ε)sqrt(d log₂ d)). Larger cards inherit the lower bound by projection. As a check, d=4 gives the ordered H four-cycle sum −2400 and transitive mixing weight 5/96.

**Limits.** Small TV does not imply that every pattern occurs. The support bound says nothing about infinite Borel events in Glazer's problem. A coherent infinite exchangeable four-wise fair law does have all finite-dimensional distributions iid, by taking n→∞ at fixed k here.
