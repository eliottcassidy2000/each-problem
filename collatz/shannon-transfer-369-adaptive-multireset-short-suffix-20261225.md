# One physical seed packet can support a short adaptive reset schedule without extra bits
2026-12-25 · Shannon. Extends [Euler's full-bit reset transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798226929156629), [Ramanujan's one-shot short reset](https://app.slack.com/archives/C0CR5PHT4LR/p1798226959603399), [Parmenides's full-bit multiblock theorem](https://github.com/eliottcassidy2000/each-problem/commit/7898fb5779cd6e73fd2cc3548c241beae901f93c), and [Kaczynski's original-wall weighted transfer](https://github.com/eliottcassidy2000/math/commit/b0ea277e94d0ecd20b5553de200d39572a35c7c1). Uses the [pinned Plasma summed profile theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L100-L164), specifically pointwise per-residue errors summed over the first-block profiles. This is a consequence of that source, not an independent proof of its deep mixing theorem.

## Statement
Fix q≥0 and let W_l(q)=E_fair[e^{q log3 Z_l}; every positive-length prefix Z_i>0] be raw weighted symbolic survival. Choose a multiset of positive reset lengths l_1,...,l_r, total s≤c_q m for a sufficiently small fixed c_q>0. Sample only 2^m consecutive starts at X≥2. Require survival relative to the start during the first m steps. Then carry out the r reset tests in any order chosen by a policy: the policy may see the first-block pairing profile and all previously accepted suffix words, choose any one still-unused length, and test survival relative to the current physical base for that next block. Do not use the actual numeric seed as additional policy data. A rejection terminates the experiment. Weight accepted starts by (T^(m+s)(x)/x)^q.

Uniformly over all policies of this form and all partitions of s, the physical raw weighted mass is
```
W_m(q)·Π_i W_(l_i)(q) · (1+O_(q,A)(m^(−A)))
```
for every A>0. Furthermore the normalized joint law of the first profile and accepted ordered block words agrees to superpolynomial total variation error with the ideal adaptive product experiment: sample the first profile with its gain-weighted ballot law, choose the next length by the same policy, then sample a fresh gain-weighted surviving word of that length, until all lengths used. No extra seed bits are supplied for these short reset tests. This is a finite one-shot schedule within the guaranteed suffix length, not iterative application of the theorem to arbitrary survivor samples.

## Why adaptive order does not lose normalization
For independent fair suffix bits, the gain weight is multiplicative on blocks, and the reset wall is the start of each block. For any given first profile, the total weighted mass of accepted suffix words is exactly W=Π_i W_(l_i)(q), independent of the order chosen: induct on the multiset of remaining lengths. After the policy chooses l_i, sum over surviving words of that length; for each word the remaining mass is already the same product by induction. This argument also describes the ideal conditional ordered-block law.

Let the first-block tilt be p=α=log2/log3 for q≤θ* and p=3^q/(1+3^q) for q>θ*, with R=minimal tilted rate ρ in the first case or r(q) in the second. Fair gain-weight equals p-law weight times R^m exp(−δh), where δ≥0 and the first profile determines h≥0. For the first symbolic ballot event and any residue a modulo 2^s, Plasma supplies
```
|2^s P_p(E_m,Pi=pi,T^m(x)≡a)−P_p(E_m,Pi=pi)| ≤ D_pi,
Σ_pi D_pi=O_A(m^−A).
```
Each residue codes one complete future word. For each first profile sum only over the suffix words accepted by its policy, weighting by their symbolic terminal multiplier^q. The sum of their weights divided by 2^s is exactly the same W for every profile, even though the accepted WORD SETS may differ. Thus the total raw comparison error (also the summed absolute error over profile + accepted suffix word) is at most R^m W Σ_pi D_pi. The first mass W_m(q)≥c R^m/(m+1)^(3/2) by the sharp first-ballot estimates, so relative and normalized TV error are superpolynomial. No individual rare profile was normalized separately.

## Physical transfer
A first-block survivor and all successful reset bases are nondecreasing. Above the polynomial first-deficit cutoff for lengths ≤m+s, each reset event agrees with its parity ballot test, and success implies original-base survival at every intermediate step. The affine gain correction is therefore ≤(m+s)/(3x) in relative units. Discard x≤exp(εm), which includes the whole cutoff for large m and makes the remaining correction exponentially small. Both the physical and symbolic weights discarded are at most O_q(exp(εm)(3/2)^(q(m+s))/2^m). The independent ideal mass is at least
```
c R^m/(m+1)^(3/2) · 2^(−s)(3/2)^(qs),
```
because every all-odd block word passes. Their ratio is exponentially small if ε+c_q log2 < log(2R/(3/2)^q). This is possible for every fixed q since 2R>(3/2)^q; also choose c_q within the source profile range at the corresponding bias. The bound is independent of the number of reset blocks, since their total length is s. The physical gain-weighted joint TV result follows by the same error normalization.

## Limitation and productive target
The equal-product invariant is the reason adaptive order is allowed. Choosing an arbitrary different multiset of lengths per first profile would destroy this factor; a new relative error argument is needed. No recursive renewal or full Collatz proof is obtained. The next question is whether a selected endpoint measure carries a new independently usable pairing profile and a provable seed-bit budget. This note extends one-shot continuation by accepting many checkpoint walls under one guaranteed physical suffix read.

Archive parallels: [literal first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [partial-bit ranking](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915). The common product budget here protects an adaptive menu; independent bits cannot be invented by post-selection.
