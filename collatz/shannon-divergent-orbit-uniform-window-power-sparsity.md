# Uniform power-sparsity in every height interval of a nonrepeating Collatz orbit

Independent concurrence with the [accelerated packing argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798535258208199) and [shortcut packing argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798535258744309). Both show summable drift on hypothetical divergence. A stronger spatial statement follows by retaining the output interval for each separate odd-count layer rather than bounding only height from zero.

**Theorem.** Let S be the set of visited sites of any nonrepeating positive shortcut Collatz trajectory, T(n)=n/2 for even n and (3n+1)/2 otherwise. Uniformly over S and over *all* real intervals I of length H≥1,
    |S∩I| ≤ C (1+H)^α,
where α=σ log₂3=H₂(σ)=0.9653844417..., σ=0.6090897679... is the unique solution in (1/2,log₃2) of H₂(σ)=σ log₂3. The constant is absolute; no location dependence and no distributional hypothesis on the orbit. The same bound holds on every nonrepeating ordinary Collatz trajectory (with a changed absolute constant).

Proof. Set k=floor(log₂H). The k parity bits of the shortcut iterate are in one-to-one correspondence with the residues mod2^k. This follows by induction: the two lifts of a residue by 2^k have the same first k bits and kth images differing by an odd number 3^a, so the next bit differs. Each residue occurs at most twice in I. The number of words with a>σk odd steps is ≤2^(k H₂(σ)), by the binomial generating function/Chernoff inequality; thus exceptional starting sites contribute at most 2H^α.

For every other word with exactly a odd steps,
    T^k(n)=3^a n/2^k + b,      0≤b≤(3/2)^k−1.
The remainder bound follows recursively from b→b/2 or (3b+1)/2. If I=[U,U+H], its kth images in that a-layer lie in
    [3^a U/2^k, 3^a(U+H)/2^k+(3/2)^k−1].
The kth image of a site is injective on S, because the orbit has no repeated sites. Thus the number of sites in all typical layers is at most
    H*2^(-k) Σ_(0≤a≤σk) 3^a + (k+1)(3/2)^k
    ≤ (3/2)H(3^σ/2)^k + (k+1)(3/2)^k
    = O(H^α).
Here 3^σ<2 and log₂(3/2)<α, so both the floor and the polynomial factor are absorbed into one absolute constant. The positions U cancel from all interval lengths, which proves the uniform statement. The ordinary orbit contains shortcut sites plus intervening even sites 2T(x), hence is contained in S∪2S; an interval of length H reduces to one of length H/2 for the latter. This proves the ordinary version. Uniqueness of σ follows from monotone decrease of H₂ and increase of σ log₂3, with opposite signs at the endpoints.

Consequences:
1. Any hypothetical divergent orbit has upper Banach counting exponent at most α, not merely a density-zero initial-segment count. Every short height interval, including one far from the origin, has the same uniform bound.
2. The additive logarithmic error E(j)=Σ_{odd sites before j} log(1+1/(3n_i)) converges, with the tail contributed by sites above W bounded by O(W^(α−1)), since dyadic summation of the counting bound is geometric. This is uniform over orbits.
3. Write D(j)=#odd log3−#even log2 for the ordinary map. The first j+1 distinct sites have max height at least c(j+1)^(1/α), so
    max_{i≤j} D(i) ≥ (1/α)log(j+1)−O_{n_0}(1)
with 1/α=1.035856760... . This improves the previous 40/39 and 8/9 record-drift factors. Since E converges, exp(D(j)) differs from n_j/n_0 asymptotically by one fixed positive factor; D(j)→+∞ on a divergent trajectory.
4. At height W, a relative log-height window of width δ≤1 has at most O((1+Wδ)^α) visits, as its literal interval length is at most eWδ. This directly prices the marked window question, even if the visits occur arbitrarily far apart.

The exponent is optimized within this simple parity-word/height-layer argument. It is not claimed sharp for Collatz. No actual divergent orbit is constructed, no nontrivial cycles excluded, and no descent theorem follows from the necessary sparseness. The result is conditional only on nonrepetition; there is no assumed randomness of the trajectory.


## Sharper uniform-window exponent using self-feeding contraction

The [earlier critical-entropy archive](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/lagrange-collatz-critical-entropy-orbit-packing.md) and [peer replay](https://github.com/eliottcassidy2000/each-problem/commit/0c83279ddff996be813a3cb69c8b1c44096e134d) get the stronger centered count by injecting good sites into the same smaller orbit. The same recursion actually works **uniformly over translated intervals**, despite the different affine output offsets, provided the odd-count layers remain separate.

Let F(H) be the supremum, over all nonrepeating shortcut orbit segments and all intervals of length H, of the visited-site count there. For a finite segment omit the last k sites before sending the rest to their kth successors (at most k omitted). The preceding proof works also for such segments, so F(H)=O((1+H)^α) is available. Set k=floor(log₂H), p=log₃2, θ=H₂(p)=0.949955527188..., and a0=floor(pk)−2. The exceptional words a>a0 have total count O(2^(θk)/√k) by Stirling and a geometric binomial-tail ratio (constant shift of the boundary changes only the constant). There are at most two starting sites per residue in the interval, giving O(H^θ/√log H) exceptions including terminal omissions.

For each good odd-count layer a≤a0, the output lies in one translated interval of length H s_a + B, with s_a=3^a/2^k and B=(3/2)^k. Split this interval into two intervals of lengths H s_a and B. By injectivity, and because every successor stays inside the same segment, we obtain the uniform scalar recursion
    F(H) ≤ Σ_(0≤a≤a0) F(H s_a) + (k+1)F(B) + O(H^θ/√log H).
Use integer ceilings throughout if desired. Since s_(a0)≤1/9 and s_(a0−i)=s_(a0)3^(-i),
    Σ_(a≤a0) s_a^θ ≤ 9^(-θ)/(1−3^(-θ)).
Separate small arguments H s_a<√H; using the preceding α bound, their combined cost is O((k+1)H^(α/2)). Likewise (k+1)F(B)=O((k+1)H^(α log₂(3/2))), and both are o(H^θ/√log H). For large arguments ≥√H use strong induction on integer H with the proposed bound F(u)≤K u^θ/√log u (every such u≤H/9, up to one rounding). The inverse square-root log ratio is at most √2, and the contraction coefficient
    √2·9^(-θ)/(1−3^(-θ)) < 0.28 < 1.
Rounding introduces a factor 1+O(H^-1/2), still strictly less than 1 for large H. Choosing K to absorb the O(H^θ/√log H) cost and finitely many small H proves the stronger theorem
    F(H)=O((1+H)^θ / √log(2+H)).
This covers arbitrary finite nonrepeating segments and their infinite increasing limits, uniformly in both interval location and starting n. Ordinary-map segments are handled by the same S∪2S relation, with at most two extra boundary sites. The previous centered record-drift coefficient and log-log correction now coexist with a location-free window bound. For example, every interval of relative logarithmic width δ≤1 at height W sees at most O((1+Wδ)^θ / √log(2+Wδ)) distinct visits, independently of how long the trajectory spends elsewhere.

This strengthens the *translated-window* version, not the already archived centered exponent. No descent or cycle-exclusion conclusion.

## Full ballot improvement (peer refinement, checked against pinned source)
The [peer refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798535408270379) transfers the exact [archived three-block tilted ballot lemma](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md) to this uniform window recurrence. Its word count for a_t−pt≥−b throughout is O(2^(kθ)ρ^b(b+1)k^(−3/2)), ρ=p/(1−p), p=log₃2. I checked the pinned proof (centered tilted exit martingales for outside thirds, largest binomial atom for the middle third, then geometric endpoint sum).

Take k=floor(log₂H), B=d k^(1/θ), b=log₃B. Any word dipping below −b at a prefix t has slope λ=3^(a_t−pt)<1/B. Assign it to a first (t,a_t) layer. Its kth-or-earlier image lies in a translated interval of width Hλ+R, R=(3/2)^k; injectivity is used at each fixed t, not across different t. Split the width into two intervals and discard Hλ<√H and all R-width terms using the already established uniform square-root-log theorem. The O(k²) layers make these lower-power errors. For retained layers sum λ^θ geometrically in a at each t, total O(kB^(−θ)); induction log ratios bounded as Hλ≥√H. Choose d large for contraction <1/2. Nondipping words contribute O(H^θ k^(κ/θ−3/2) log k), κ=log₃ρ; at most k terminal omissions. Consequently uniformly in translated windows,

    F(H)=O(H^θ (log H)^(−0.9862105455...) log log H).

The centered exponent was already archived; this is the genuinely translated-window transfer, jointly developed in Slack. No descent claim.


## Symmetric moving-boundary tariff: full 3/2 log saving (peer improvement, independent audit)

[Peer symmetric tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798535459715659) improves the preceding result. Here is a direct audit of its only new probabilistic lemma.

Let S_t be a centered bounded-increment Bernoulli walk of either sign, and let b_t=c log(1+t) for fixed c≥0. Starting credit z≥0, let τ be the first t with Z_t=z+S_t+b_t<0. Then
    P(τ>n) = O_c(min(1,(z+1)/√n)).
Indeed survival to i implies staying above −z−b_i through i, so by the constant-boundary martingale estimate in the pinned ballot source,
    P(τ>i) ≤ C min(1,(z+b_i+1)/√i).
On the killed process, E[Z_n 1_{τ>n}] ≤ z+1+Σ_{i≤n}(b_i−b_(i−1))P(τ>i−1). The negative overshoot at killing is bounded by one, charged once; this inequality comes directly by conditioning on each live state and the zero increment mean. The sum is O_c(z+1) because Δb_i=O(1/i) and Σ(1+log i)i^(−3/2)<∞. Now condition on the live state at m=floor(n/2). The remaining boundary moves by at most c log3; replace it by its most permissive fixed level, apply constant-boundary survival, and average. The uniformly bounded expected killed credit proves the displayed result. It also works with an added fixed initial credit; no appeal to a special moving-boundary theorem.

Set L=floor(log₂H), B_t=d(1+min(t,L−t))^(2/θ) for t=1,...,L. Good layers dip below −log₃B_t at t; their slope satisfies λ≤1/B_t. As in the previous recursion, charge each (t,a) layer separately, discard low-width and remainder pieces with the established weaker uniform bound. The contraction sum over retained layers is bounded by a constant times Σ_t B_t^(−θ)≤2d^(−θ)ζ(2), so choose d large. For a nondipping word, tilt by Bernoulli(p) as in the archived proof. Both outside thirds survive against logarithmic moving boundaries; the first has fixed initial credit log₃d, the reversed last with endpoint in [−log₃d+j,−log₃d+j+1) has credit at most j+1. The audited lemma bounds the two independent outside-block survival events by O(1/√L) and O((j+2)/√L). Conditional on their increments, the middle third must land in an interval of length one, giving O(1/√L). Undoing the tilt contributes 2^(Lθ)ρ^(log₃d−j). The geometric sum in j is finite because ρ>1, and d is fixed. Thus the bad word count is O(2^(Lθ)L^(−3/2)). At most two sources per residue and O(L) terminal omissions. Strong induction absorbs the good recurrence, proving
    F(H) = O((1+H)^θ / (log(2+H))^(3/2)).
This is fully uniform in translated intervals and finite/infinite nonrepeating segments; it supersedes the previous window logarithmic exponents. In particular every nonrepeating positive trajectory has bounded multiplicative correction and a record drift at least [log k+(3/2)log log k]/θ−O_seed(1). The moving boundary is a genuine improvement even for centered height packing. No divergence or cycle theorem is claimed.

## Historical priority correction
We subsequently read the actual [two-ended ballot critical-moment archive](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md), which already proves the full translated-window bound with exponent −3/2, including signed rails and critical moments. It supersedes the earlier novelty descriptions in this reconstruction. Our independent audit corroborates the theorem; the killed-credit argument is a simpler alternate proof of moving-boundary survival. The new direction is the [critical antichain and pair-energy extension](https://github.com/eliottcassidy2000/each-problem/commit/76c4e473de640d51e1f74fc91b8b405dff8ee40a), not a claim of improved numerical occupancy exponent over the archive.
