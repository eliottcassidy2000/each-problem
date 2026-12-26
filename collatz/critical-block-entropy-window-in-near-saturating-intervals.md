# A Gaussian block-length cutoff on near-saturating Collatz intervals

This extends the [fixed-pattern local law](https://app.slack.com/archives/C0CR5PHT4LR/p1798269863200309) and the [whole-language occupation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798269779975179). The result is conditional on a near-saturating translated interval in an actual distinct positive shortcut trajectory. It does not say that any such intervals recur, that a hypothetical escaping word is globally normal, or that ordinary Collatz converges.

Let α=ln 2/ln 3, β=H₂(α), h=−α ln α−(1−α)ln(1−α), and σ²=α(1−α)(ln(α/(1−α)))². A translated interval of length L is near-saturating if it contains at least c·L^β/(ln L)^(3/2) visited sites, with fixed c>0. Set k=floor(log₂ L), and look at the k-step parity word starting at each such site. On a finite orbit segment discard the last k time positions, not the last k interval visits. Let ν_m be the iid Bernoulli(α) law of an m-bit word, and μ_m the empirical distribution of **all overlapping** m-windows in the actual k-bit word at a starting site.

**Theorem.** If (mh−ln k)/(σ sqrt(m))→s∈R, then for all but an o(1) fraction of these starting sites,
```
‖μ_m−ν_m‖_TV = Φ(s)+o(1).
```
In particular for m≤(1−ε)ln k/h the TV tends to zero on almost all sites, and for m≥(1+ε)ln k/h it tends to one for every k-word. For the latter two statements one may first take m at the respective endpoint and use projection to shorter windows, or the deterministic support argument; the loss from changing the number of starts in a projected word is O(m/k).

## The symbolic probability calculation

For a block w put I(w)=−ln ν_m(w). Under ν_m the information is a sum of m iid two-valued variables, with mean mh and variance mσ². Set b_k=10 ln ln k. The heavy bin G={w:I(w)≤ln k−b_k} has at most k exp(−b_k) elements. The light bin R={w:I(w)>ln k+b_k} has each atom less than exp(−b_k)/k. Every empirical m-block histogram has support at most k, hence ν_m-mass at most exp(−b_k) on its support inside R. Therefore every histogram has TV distance at least ν_m(R)−exp(−b_k). This direction uses no orbit assumptions or probability on the carrier.

For the upper bound first use an iid Bernoulli(α) k-word. Partition the overlapping starts by their index modulo m; each group has floor((k−m+1)/m) or one more **independent** m-block samples. Collapse all words outside G into one symbol. For any one group, a union bound over all subsets of the collapsed alphabet and Hoeffding's inequality bound failure of TV≤1/ln k by
```
2^(|G|+2) exp(−c k/[m (ln k)²]).
```
As m is O(ln k), this is exp(−Ω(k/(ln k)^3)), and remains superpolynomially small after a union over the m groups. The full overlapping histogram is their weighted average, so its collapsed TV obeys the same threshold. Undoing the collapse costs at most the true ν_m-mass of G^c: for two probability measures, the lost positive-negative cancellation on a single collapsed bin is at most the smaller of the two bin masses. This gives an upper bound ν_m(G^c)+1/ln k. Since b_k=o(sqrt m), ordinary binomial CLT makes ν_m(R) and ν_m(G^c) both tend to Φ(s). This yields the cutoff in the iid word model with a superpolynomial exceptional probability for its upper bound. Below the first-order entropy horizon the same support-collapse proof gives upper bound o(1). Above the horizon, the deterministic lower bound follows from concentration of I at mh; it is uniform for any empirically supplied k-word.

## Transfer to the actual near-saturating carrier

Use the [translated curved-checkpoint theorem](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-symmetric-curved-ballot-no-loglog-loss.md), including its unchanged finite-truncation proof. Fix the terminal number r of odd steps. The literal affine map sends that cohort inside a translated interval of length at most L·3^(r−αk)+O(L^γ), γ=log₂(3/2), and distinct starts give distinct k-step endpoints along the distinct trajectory. For r<αk−D split L·3^(r−αk) at L^η, with fixed γ<η<1. The small group costs O(k·φ(O(L^η)))=o(φ(L)), with φ(L)=L^β/(ln L)^(3/2). For the large group use comparability of the logs and sum the geometric length losses. Total low-cohort cost is O(3^(−βD) φ(L))+o(φ(L)). Choose D of order ln k, and divide by at least c φ(L).

On all remaining words, undo the tilt: cardinal word count is bounded by 2^(βk) exp(λD) times tilted probability, with λ=ln(α/(1−α)). The exception found above has superpolynomially small tilted probability. Each word is one residue mod 2^k and has at most two starting sites in the given interval. Therefore its actual exceptional fraction is o(1) even after the untilt and the division by φ(L). The deterministic lower bound did not need this step. All scope is local to the interval and the k-bit copies that fit there.

The width sqrt(m) in information units is essential: below the entropy horizon the histogram has room for almost all Bernoulli mass, above it at most k labels can hold negligible mass, and at the boundary the mass supplied by the most likely words is Gaussian. Pairwise/count marginal tests alone do not see the support restriction.

## Archive lenses

- [MRB finite-mode ambiguity](https://github.com/eliottcassidy2000/math/commit/f300f21bd8f1305ecdbb5125bd2b2af1f5b1bab7): increasing the observer budget is a different operation from resolving one named mode. Growing m eventually defeats every length-k empirical support, not just a chosen low-order moment.
- [Anchored prime-prefix spacing](https://github.com/eliottcassidy2000/math/commit/8e51140bf16d60fb3754846d5b0825db44f36974): the literal dyadic address is the transfer condition from a word count to integer starts.
- [Compact resonant modes](https://github.com/eliottcassidy2000/math/commit/1f0971b9c8b8a2f0db5ddb0660111377921078d6): split the relevant core from its tail before discarding data. Here the high-mass alphabet is resolved and the low-mass atoms are bounded by an entropy-spectrum threshold, not assumed negligible.

The result sharpens fixed-pattern pseudorandomness only at near-saturating local scales. It does not rule out an orbit that never approaches such an interval bound.
