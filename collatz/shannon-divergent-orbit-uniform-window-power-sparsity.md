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
