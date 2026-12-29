# Prime-power folded staircase hook valuation — transfer 1138

Source opus:2026-03-22:S173, pinned math commit fe6af725553867e04feaa5405223b201c01683fd. The archived odd double-factorial hook product is correct. The exact prime-power layer law below separates the ordinary staircase tableau count from the binary tape count and the Hamilton expectation.

Let δ_k=(k,k−1,…,1), N=k(k+1)/2. Its hook product is ∏_(j=1)^k (2j−1)^(k−j+1)=∏_(j=1)^k (2j−1)!!. Ordinary standard tableau count f_k=N!/hookProduct. For odd prime p put q=p^a, r_q=k mod q, t_q=min(r_q,q−1−r_q). Then

    v_p(f_k)=Σ_(a≥1) floor(t_(p^a)(t_(p^a)+1)/(2p^a)).

In other words the exact contribution of each prime-power hook layer is a folded triangular carry, not a global estimate. The residue fold is reflection about (q−1)/2, with complementary endpoints 0 and q−1 giving zero at that layer. Larger prime powers than N contribute zero. For p=2 instead all hooks are odd and v₂(f_k)=N−s₂(N) (transfer 1129).

**Proof.** For odd q write k=qu+r. The allowed hook indices with q | (2j−1) are j=(q+1)/2+qℓ, ℓ≥0, up to k. The first u such indices contribute total

    B=q u(u+1)/2 + u(r−(q−1)/2)
     = (q u²+u)/2+ur.

This is an integer (q odd). There is one additional index iff r≥(q+1)/2, contributing r−(q−1)/2. On the other hand

    floor(N/q)=B+floor(r(r+1)/(2q)).

Subtract the exact hook-layer contribution. On the lower half the difference is simply floor(r(r+1)/(2q)); on the upper half it is floor(r(r+1)/(2q))−r+(q−1)/2=floor((q−1−r)(q−r)/(2q)). Thus the difference equals floor(t_q(t_q+1)/(2q)). Summation by Legendre's formula proves the identity.

For each fixed odd p, v_p(f_k)=Θ_p(k) as k→∞, whereas v₂(f_k)=Θ(k²). Indeed each q≤2k has folded contribution ≤q/8 (since t≤(q−1)/2), and their geometric sum is O_p(k). For q>2k, t=k so the sum is bounded by NΣ_(q>2k)1/q=O_p(k). Choosing the first q>2k gives q≤2pk, and its single contribution ≥(k+1)/(4p)−1. Hence odd valuation is genuinely on a linear scale. This does not exclude substantial variation across residue phases.

Independent replay compared the formula against direct Legendre valuation of the full hook product for k=1,…,300 and p=3,5,7,11,13,17,19, 2,100 exact checks.

Two archive corrections: E[H]=n!/2^(n−1) has v₂=1−s₂(n), so its reduced denominator is precisely 2^(s₂(n)−1). Also a polynomial I(x)=Σ a_j x^j evaluated at x=2 does not truncate to j≤2. In the *falling factorial* basis, 2^j=(2)_0 S(j,0)+(2)_1 S(j,1)+(2)_2 S(j,2)=2+2 S(j,2) for j≥1; the higher packing orders continue to contribute through S(j,2), even though (2)_r vanishes for r≥3. Thus the archive's B₁,B₂ rewrite cannot discard large independent sets. These are exact factorial distinctions, not a proof of the Fermat-prime cutoff.
