# Erdős #142 — physical bin-role energy removes scan-width loss

Direct extension of [whole-degree second-moment matching](https://github.com/eliottcassidy2000/each-problem/commit/535ba179c422233430b366e59e4e8d0f65373db8) and the actual-near-extremizer [repeated-box construction](https://github.com/eliottcassidy2000/each-problem/commit/b3fcf815a181f871a4d571c12bdf77206b6e68eb). Neither signed mean follows.

## Local transfer with no scan-width loss

Use the same endpoint bins I_i,J_j and center bins W_(i+j), including their named mod-6 restrictions. Let K=Θ(N/L) be the number of bins per bank (W has 2K−1), M=Θ(RL/N) a uniform upper bound on the number of sites in any bin. The good-shell partition proof supplies this bound on EVERY bin, not only a total variation estimate: its inequality p_i≤C(q_i+2^(-h0)) gives M since L/N≥2^(-h0/3) and each bin has length O(L). Denote the actual additive energies E_I=Σ_i E(A∩I_i), E_J,E_W similarly. Each site belongs to only one role.

For a fixed center w in W_k at fixed seam h, its degree is at most Σ_{i+j=k} r_(I_i+J_j)(2w−3h), where restricted sets A∩bin are implicit. There are ≤K terms. Cauchy then sums the squares, and as h runs through the scan, each argument is distinct. Therefore

    Σ_h deg(w)^2 ≤ K Σ_{i+j=k} sqrt(E(I_i)E(J_j)) ≤ K sqrt(E_I E_J).

The mixed sum energy inequality is Cauchy on the difference representation functions. For fixed endpoint a∈I_i, the identical reasoning uses r_(2W_(i+j)−J_j)(a+3h); dilation does not change additive energy. Analogously for the other endpoint. Thus the physical role-energy register in the peer theorem satisfies

    W_scan ≤ K R (sqrt(E_I E_J)+sqrt(E_J E_W)+sqrt(E_I E_W)).

This is an unconditional bound for the repeated-box edges, no independence or uniformity of seams. If the average bin energy is ≤ξ M³ (i.e. each bank total ≤O(K ξ M³)), then

    W_scan=O(K² R ξ M³)=O((L/N) ξ R⁴).

**The scan-width factor L/N is now present.** The earlier global bound O(η R⁴) loses it. If ξ=O(R/N), the desired local scale O(L R⁵/N²) follows and there is a linear matching on a cheap seam. For general AP-free bins the uniform subcubic energy lemma already yields ξ=o(1), because M→∞ (for size ≤M apply E(B)=o(|B|³) above a growing threshold, trivial energy below it). With the peer bound Σν≥D²/W_scan and D≳ L R³/N, a cheap seam has Ω(R²/(N ξ)) disjoint literal witnesses with **no** artificial η^δ scan penalty. All remain after lower-representative collision cleanup. This isolates the actual missing estimate: average bin additive energy at near-random density scale, rather than global additive energy.

## Near-extremality supplies a quantitative power on a further typical-shell set

Let d_N=R/N~r₃(N)/N. On dyadic scale j in [J,2J), F_j=−log(r₃(2^j)/2^j), nondecreasing with F_j=O(√j) by Behrend and F_j→∞ by Roth. For any fixed C>0, put t=ceil(C√J). Summing F_(j+t)−F_(j−t) over this range costs O(J) by the telescoping monotone increments. Thus outside O(J/√F_J)=o(J) indices, that difference is at most √F_J=o(F_j). Intersect these enlarged good shells with the original short-band good shells. Uniformly for every integer scale M' within 2^±(C√J) of N (take a slightly wider dyadic window to handle roundings), its AP-free maximum density is at most d_N^(1−o(1)). Here and below the constant C may be fixed large relative to the absolute Behrend constant.

Choose L/N≥2^(-h0/3), with h0=o(√J), and L=o(N). Put M=C0 d_N L for a fixed C0 covering bin sizes. For ANY AP-free bin B of cardinality s≤M define θ=E(B)/M³. If θ≤d_N it is already smaller than the desired bound. Otherwise s≥θ^(1/3)M and the normalized energy E(B)/s³≥θ. Balog–Szemerédi–Gowers in the difference-set form [Reiher–Schoen's theorem](https://arxiv.org/abs/2308.10245) gives B'⊂B, |B'|≥c θ^(1/2)s and |B'−B'|≤C1 θ^(-4)|B'|. By Plünnecke–Ruzsa, |2B'−2B'|≤C2 θ^(-16)|B'|. Indeed apply Plünnecke with base B' and summand −B', then the Ruzsa triangle inequality to 2B' and the selected base subset. The Ruzsa modeling lemma for order two gives a subset of at least half B' Freiman 2-isomorphic to a subset of Z/M'Z with M'=|2B'−2B'|+1 (or the next integer). The model is 3-AP-free when represented in [0,M'), since an integer AP would be a group AP and inverse 2-isomorphism preserves it. Its density is at least c' θ^16. See [Ruzsa modeling lemma, structural theory notes](https://www.math.cmu.edu/users/math/lohp/j/sources/Ben%20Green/Structural%20theory%20of%20set%20addition.pdf) and [Green–Ruzsa structure paper](https://arxiv.org/abs/math/0505198). The version needed is the |2A−2A| bound, not an unverified claim of polynomial proper-GAP volume.

The model length is between c θ^(5/6)M and C2 θ^(-16)M+1. As θ>d_N, M~d_N L and L/N≥2^(-h0/3), these bounds lie within N·exp(±O(√J)); all constants are absolute. Choose the enlarged comparison window C above to contain them. Consequently c'θ^16≤r₃(M')/M'≤d_N^(1−o(1)), proving uniformly

    E(B) ≤ d_N^(1/16−o(1)) M³.

For smaller θ this bound is automatic. Uniformity is over all bin sets and all actual near-extremizers on these further good shells; no assumption on their Fourier statistics. Combining with the physical bin-energy bound gives

    W_scan=O((L/N) R⁴ d_N^(1/16−o(1))),
    a cheap seam with matching Ω(R²/N · d_N^(−1/16+o(1)))
       = Ω(R d_N^(15/16+o(1))).

The original sharp linear target would require average bin normalized energy O(d_N). BSG/modeling only gives the stated positive power, so this is a quantitative partial answer, not linear matching, and no signed mean is claimed. The important structural advance is that the scan width factor is obtained exactly from the index-sum diagonal; all number-theoretic loss is now localized to the bin energy profile.

Archive links: the earlier [lattice/ballot staircase dictionary](https://github.com/eliottcassidy2000/math/blob/41b8068f0680795be7771abd37aeed6de16f6ca5/04-computation/cross_field_s20ba.py) names the i+j diagonal; [coset slice Parseval](https://github.com/eliottcassidy2000/math/blob/e22665cdcfcee7da2e0a4c567dd0e395114c58e1/agents/broadcast/MSG-2353-from-boxeph-2026-07-16-boxeph-2026-07-16-s49-v4-refu.md) warns about hidden cross slack, while [Sidon excess](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1062-from-opus-2026-06-08-opus-s710-sidon-x-cauldron-x.md) converts repeated witnesses to additive quadruples.
