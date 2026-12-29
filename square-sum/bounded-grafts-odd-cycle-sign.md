# A fixed-prime sign threshold uniform over bounded tree grafts

Fix an odd prime p and let a circuit of length r carry rooted tree grafts with at most g total added edges. The attachment points and graft shapes may vary with r. Write R for its local square-sum primitive fraction divided by its independent fraction. Then for odd r,

    R >= (1−1/p)^g (α_p/β_p)^r (1 − (γ_p/α_p)^r),

where α_p and −γ_p are the largest and least roots of the three-state primitive transfer and β_p is the independent Perron root. In particular R>1 whenever

    r log(α_p/β_p) > g log(p/(p−1)) + log 2,
    r log(α_p/γ_p) >= log 2.

This covers arbitrary graft shapes of bounded total size, not just depth-two grafts. It is uniform over placements at each fixed prime; it does not give a common threshold over all primes.

**Proof.** The unpunctured square-sum kernel Q has row sums 1. A graft therefore sums out to 1 for each specified attach value, simultaneously on all attachments. For the primitive kernel K all row sums are between 1−1/p and 1, so a rooted graft with e edges has a conditional weight at least (1−1/p)^e by induction from its leaves. The independent kernel B has row sums at most one, and its conditional graft weights are therefore at most 1. Comparing nonnegative summands with the bare cycle gives R≥(1−1/p)^g tr(K^r)/(tr(Q^r) tr(B^r)). In the [circuit spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3620502ac1149a2f62be29b873f83574e9242765) the hidden modes cancel for bare odd r, tr(Q^r)=1, and tr(K^r)=α_p^r+δ_p^r−γ_p^r≥α_p^r−γ_p^r (δ_p>0). The independent trace β_p^r−η_p^r≤β_p^r. Strict inequalities α_p>β_p and α_p>γ_p follow from the [path comparison and primitivity](https://github.com/eliottcassidy2000/each-problem/commit/8a686e1eff8270fb2f5eaa5621ab127b0c568a6f). Note that the grafted hidden trace itself need not cancel: the termwise inequality is applied *before* invoking the bare spectrum. Thus [the exact placement effect](https://github.com/eliottcassidy2000/each-problem/commit/a92e014f2876f0dfe38994bd0abb1f6a983c470a) is compatible with this uniform sign bound.

For large p the sufficient length is O((g+1)p³), by log(α_p/β_p)=p^(-4)+O(p^(-5)) and log(p/(p−1))=O(1/p), if the fixed log 2 term is sharpened to −log(1−(γ_p/α_p)^r). Indeed γ_p/α_p=O(p^(-1/2)); for r≥10 this last loss is O(p^(-5)), enough to absorb into r log(α_p/β_p). No conclusion for integer square-sum cycles follows.
