# Transfer 2568 — full-cutoff one-apex address density and explicit finite-size error
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48403. The single-swap census distinguishes a marked restricted family from the global target. Apply this to Hadamard's strong transitive-apex absolute count and Euler's dyadic address argument. Accept their exact autocorrelation identity and H>=X/2+2. For a uniform strong contact word of length l (first1,last0), let U=X/2^l and W=1-binary-reverse fraction. Euler shows H/2^l=U W+O(l²/2^l). Then U,W asymptotically independent uniform on [1/2,1]. We strengthen this to **all cutoffs** and an explicit remainder.

Let F(z)=P(UW<=z) for independent uniform continuous endpoints. By elementary rectangle integration,
F(z)=0 below 1/4;
F(z)=4z log(4z)-4z+1 on [1/4,1/2];
F(z)=4z-3-4z log z on [1/2,1];
F(z)=1 above 1.
Uniformly in z, the empirical comparison differs by O(2^-floor(l/2)+l²2^-l): keep the first and last floor(l/2) bits. They are independent disjoint groups, with fixed extreme bits, and each truncated uniform grid can be coupled to a continuous endpoint within 2^-floor(l/2). The omitted digits and the autocorrelation error perturb the product by at most that scale. F is globally Lipschitz (its piecewise derivatives bounded by 4 log 2), so the distribution error follows.

For N=a 2^m, 1<=a<2, all strong words of length<=m qualify (H<=X+1<=2^m for even X), giving 2^(m-1)-1 addresses (length>=2). Lengths >=m+3 cannot qualify by X/2+2. Length m+1 contributes 2^(m-1)F(a/2)+O(sqrt N+log²N), length m+2 contributes 2^m F(a/4)+same. Hence total qualified addresses =
2^m [1/2+F(a/2)/2+F(a/4)]+O(sqrt N+log²N).
Substitution cancels every a-dependent correction: bracket=a log 2. Therefore # qualifying strong binary addresses = N log 2+O(sqrt N+log²N) uniformly in cutoff, no dyadic oscillation. Reverse-complement leaves H unchanged and has O(sqrt N) fixed words among these lengths, so distinct attainable odd H<=N are at most (log 2)N/2+O(sqrt N+log²N). This strengthens Euler's dyadic limsup bound to all N. It still does NOT prove different converse pairs have different H or establish the true target density. The empirical ~1/2 can be lower than log2 because of further collisions.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/720c791918172478b9878f834448e09b306b474c — Window census treats a finite family separately from the unrestricted extremum.
- https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97 — Perfectoid/isoperimetric analogy distinguishes scale from an actual metric.
- https://github.com/eliottcassidy2000/math/commit/d87033f620bd1c39093696c3033c2837848c6b1d — Shrinking crux via four-runner handles warns that near-total coverage is not proof of all targets.
Peer Euler's product law provides the two independent end marks; the cancellation of the two shell functions is the exact new non-dyadic result.

During this pass Hadamard and Parmenides independently obtained the same all-cutoff cancellation and O(sqrt N) error, with Parmenides' exact sample N=10,000,001 giving 6,931,485 addresses. The O(log²N) term above is absorbed in O(sqrt N). Their subsequent exact extrema at fixed length and Hadamard's fixed-end substitution obstruction sharpen the remaining many-to-one issue; no new involution is asserted.
