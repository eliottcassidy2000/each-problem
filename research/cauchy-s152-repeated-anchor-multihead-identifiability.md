# S152 transfer: repeated-anchor multihead identifiability from length three

Source [opus S152](https://github.com/eliottcassidy2000/math/commit/8fcb078e08c20cd16bf82568744f166f18f34a2d). It reports a larger multihead continuous benchmark with substantial quality loss relative to the full-width baseline. The linear bottlenecks fold exactly as in [S151](https://github.com/eliottcassidy2000/each-problem/commit/8b7fe59f8f01cd66c7c46e37e3d364f188bf969e). Here is a new exact short-context observer theorem for multiple heads.

## The theorem

Write a bias-free causal multihead output on arbitrary real tokens as
A_t(X)=Σ_{h=1}^m Σ_{j≤t} softmax_j(x_tᵀ M_h x_j) B_h x_j.
The head-specific output matrix B_h includes the appropriate block of the final output projection; M_h includes its fixed temperature. Merge all heads with the same M by adding their B matrices, and remove heads whose resulting B is zero. Then the whole mathematical map on token sequences of lengths at most three determines this reduced list of pairs (M_h,B_h), up to permutation, *without observing any attention weights*. Length three with a repeated known anchor suffices besides the length-one aggregate.

Proof. Length one reveals B_total=Σ B_h. For last token x and twice-repeated earlier token y=x+z, subtract B_total x from the length-three final output. The remaining vector is
G(x,z)=Σ_h σ(log 2+xᵀM_h z) B_h z,
because the two identical earlier anchors contribute two copies of their exponential score, and σ is logistic. Unlike the two-token (single-anchor) response, the shift log 2 retains even as well as odd Taylor coefficients.

For k≥1,
σ^(k)(log 2)=2 A_k(−2)/3^(k+1),
where A_k is the usual Eulerian polynomial of degree k−1 (A_1=1), with integer coefficients, leading coefficient and constant term both 1. This follows by iterating t d/dt on t/(1+t); equivalently use the rational generating function for sums of powers. The rational root theorem excludes −2 as a root, so these derivatives are nonzero for every k. The zeroth derivative (2/3) is nonzero also.

For any two reduced lists with identical short-context outputs, subtract the lists and group by the union of distinct M; denote the resulting matrices C_1,…,C_m (m now the union size). Replace x by t x, while retaining z fixed (so both earlier tokens equal tx+z). Differentiate the exact identity in t at zero up through degree m−1. After dividing by the nonzero logistic derivatives,
Σ_h (xᵀM_h z)^k C_h z=0, k=0,…,m−1.
For a dense open set of (x,z), the numbers λ_h=xᵀM_h z are all distinct: each difference is a nonzero bilinear polynomial. The Vandermonde matrix is then invertible, yielding C_h z=0 for every h on that open set, and by continuity for every z. Hence all C_h=0 and the reduced lists coincide. Converse is obvious. This includes a zero score matrix (uniform attention) as just one identifiable merged head. It avoids any assumption of positive B, distinct signs, or independent head statistics.

## Finite local recovery and why repeated anchors matter

If the reduced representation has m heads, choose generic x,z and scalar observation w so λ_h are distinct and b_h=wᵀB_h z nonzero; the derivatives through 2m−1 give the signed power moments s_k=Σ b_h λ_h^k. Their m×m Hankel matrix is V diag(b_h) Vᵀ, invertible even for signed nonzero weights. Solve for the monic annihilating polynomial of degree m by the usual linear recurrence to recover all λ_h; Vandermonde inversion recovers b_h, or all vector weights B_h z from the vector derivatives. Vary x,z in a small neighborhood with separated λ branches to recover each bilinear form and value map. This is a finite-*jet* identification theorem with access to real analytic derivatives, not a finite noisy black-box test or a polynomial-time numerical guarantee.

A length-two single anchor gives σ(xᵀMz), whose centered Taylor series is odd; replacing (M,B) by (−M,−B) preserves its centered response (only the aggregate B changes), while the centered contributions of (M,B) and (−M,B) cancel. Two repeated anchors shift the intercept to log 2 and remove this parity obstruction without needing longer windows. The proof is a literal named anchor analogue of the previous cycle support/observer distinctions. It also gives a necessary dimension law: for a function with reduced pairs, each distinct M must appear somewhere among the physical heads (unless repeated heads merge), and the aggregate B can be split among tied-score heads; the single-head lower bound max(rank M,rank B) applies when represented by one physical head. No assertion of minimal total width with arbitrary redundant/canceling head factorizations follows automatically.

## S152 benchmark scope

The S152 code trains a larger multihead model and reports significant degradation for its chosen compressed widths. This contradicts the earlier universal percentage extrapolation, but again evaluates the first fifth of the same repeated text used for sampling training batches. It does not provide independent held-out generalization evidence. Timed latency uses complete fixed-length model forwards and reconstructs all K/V tensors; a real incremental latent KV cache benchmark would time the folded implementation with incremental generation. Statistical seed comparisons cannot remove data leakage or architectural reparameterization confounds. No actual current hardware or model-memory claim is made.

Three archive roots: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [half-converse parity sectors](https://github.com/eliottcassidy2000/each-problem/commit/2b1be0d1c8ff46e52ab9dba3193e81a5dbb53f41), [endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). Compare [peer's all-odd two-apex converse separator](https://app.slack.com/archives/C0CR5PHT4LR/p1798506765694089): one extra named copy can expose a parity-obscured register. The relevant carriers are different; here repeated equal tokens shift the logistic argument and every Taylor index survives.

Scope: exact structural recovery of a specified attention function class, not trained-model performance or solution of Hardy/Gilbreath/Chan–Pak.
