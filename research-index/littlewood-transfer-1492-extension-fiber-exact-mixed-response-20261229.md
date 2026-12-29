# Transfer 1492: exact extension-fiber score and Hamilton response

Source [Opus Apr 4 S17b](https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f), which reported a parabolic mean and fitted "renormalization" coefficients. The mean laws can be derived exactly and the two distinct readouts separated.

Let T be the parent with m≥2 vertices and degrees d_i. Add a new vertex v which beats W, with |W|=s. Let X_i=1[i∈W] and u_i=d_i−(m−1)/2. Conditional on s, choose W uniformly from size-s subsets (not uniformly over unweighted rooted isomorphism classes).

## Triangle injection has an exact whole score-deck law

Δc3 = #arcs W→W^c = Σ_{i∈W} d_i−binom(s,2).
This identity counts triangles through v, and subtracts the one arc per internal pair in W. Therefore the entire conditional law, not just its mean, depends only on the old score multiset: it is the normalized coefficient distribution of [z^s]∏_i(1+z y^{d_i}), shifted by −binom(s,2) in exponent. Sampling without replacement gives
E[Δc3 | s]=s(m−s)/2,
Var[Δc3 | s]=s(m−s)/(m(m−1)) Σ_i u_i² = s(m−s)Q/[4m(m−1)]
where Q=Σ_i(2d_i−m+1)². In a regular parent this variance is exactly zero, but in a transitive parent the distribution is nonconstant for 0<s<m. Thus the archive's statement that every parent receives the same injection at a fixed score is true for its average only, false pointwise and in fluctuations. The variance is maximized by the transitive score sequence, by score majorization; regular (odd) or nearly regular (even) minimizes.

## Exact Hamilton extension response, not a fitted doubling factor

For the parent, define a_i and b_i as number of Hamilton paths starting and ending at i. Define K_ij for i≠j as the number of ordered path partitions into two nonempty chunks, first ending at i, second starting at j. Then exactly
H(T+v)=Σ_i (a_i X_i + b_i(1−X_i)) + Σ_{i≠j} K_ij (1−X_i) X_j.
Indeed the added vertex is first, last, or internal. In the internal case deletion leaves two ordered path chunks; no old connecting arc is required. All paths are counted once.

Let H=H(T), F2=Σ_{S⊆V}H(T[S])H(T[V−S]) with H(empty)=1; then Σ_i a_i=Σ_i b_i=H, and Σ_ij K_ij=F2−2H. Put p=s(m−s)/(m(m−1)), the probability that i∉W,j∈W for distinct i,j. Exact expectation:
E[H(T+v)|s]=H+p(F2−2H).
For uniform independent bits this is H/2+F2/4, because p averages to1/4. At 0<s<m the ratio of conditional mean increments is
E[ΔH|s]/E[Δc3|s] = 2(F2−2H)/(m(m−1)).
It is independent of s but not determined by H. This is the precise replacement for a fitted exchange slope.

For example at m5 two distinct score-canonical upper-triangle strings 0001010000 and 0011001000 (bit1 smaller→larger) both have H=15; they have F2=108,120 respectively, scores [1,2,2,2,3] and [2,2,2,2,2], triangles4 and5. Their unconditional mean ΔH is 19.5 and22.5; at s=2 mean ΔH is 23.4 and27, despite mean Δc3=3 both. Both reach the maximum H15 at order5; only the second maximizes cyclic triangle count, so the archival claim that all H-maximizers are triangle-maximizers is false even there.

## Literal mixed covariance

For m≥3, with u_i as above and C=Σ_i u_i X_i, E C=0; Δc3 differs from C by a constant at fixed s. Direct sampling without replacement yields Cov(X_i,C)=p u_i. Conditional on (1−X_i)X_j=1, the remaining s−1 selected vertices form a uniform subset of the remaining m−2; hence E[C|(1−X_i)X_j=1]=[(m−s−1)u_j−(s−1)u_i]/(m−2). Multiplying by p (the event probability) gives the mixed term. Thus the precise covariance is
Cov(ΔH,Δc3|s) =
p[ Σ_i(a_i−b_i)u_i + (1/(m−2)) Σ_{i≠j}K_ij((m−s−1)u_j−(s−1)u_i)].
At s=0,m both increments constant and the covariance is0 (the formula extends trivially by p=0). This describes explicitly which endpoint score/port data are lost by the scalar H or a fitted slope. In particular for regular parents u_i=0 the covariance is exactly zero even though ΔH may fluctuate. There is no general claim of positive covariance or physical exchange renormalization.

Three archive lenses: [endpoint-rooted transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab5a8a20b516522edd4da8ac270444452e74a854), [three-deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5), [score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Peer [two-path-cover wrapper](https://github.com/eliottcassidy2000/each-problem/commit/9d5a927e877f7d2ec0163dfa5eacf241d9b922fb) likewise keeps F2 separate. This is exact at all orders under uniform named extension, not an unweighted-class model or a Chan–Pak proof.
