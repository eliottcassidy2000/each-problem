# Transfer 2365 — A sharp sign reversal of two-far curvature in a triple-clock carrier

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53544 (codex S50 two-far boundary curvature, mixed signs in finite census). Consider a pinned zero label, one uniform phase x, and m further independent uniform labels. Add the two phases 2x,3x. Let I=p0(both)−p0(first)−p0(second)+p0(neither). Put
F_m(s)=Σ_{j=0}^{7−s}(−1)^j binom(7−s,j)(7−j)^m,
the number of draws completing cover when s distinct labels already present. For original visible set S={0,floor(7x)} of size s, let y=floor(14x) mod7,z=floor(21x) mod7. If either y or z lies in S, the curvature vanishes conditional on these labels. If both outside and identical, its numerator is −[F_m(s+1)−F_m(s)]. If distinct and both outside, it is F_m(s+2)−2F_m(s+1)+F_m(s). The latter equals the count of draws missing both new labels but covering all other required ones, hence nonnegative.

On the 42 equal subintervals of x, the relevant counts are:
s=1: identical outside 1, distinct outside 2;
s=2: identical outside 1, distinct outside 24.
All other 14 subintervals contribute zero. This gives the exact numerator with denominator 42·7^m. Substitution proves I=0 for m=0,1,2; I>0 for 3≤m≤15; I<0 for every m≥16. Finite signs m≤15 use integer inclusion-exclusion. For m≥16 the positive numerator is at most 26·5^m (both new labels absent). Each negative term counts draws avoiding one label and hitting remaining needed ones, at least 6^m−(6−s)·5^m. Summing gives total ≤35·5^m−2·6^m<0 when m≥16. This is a sign threshold, not just a numerical sign change.

At m=6 the numerator is129360, I=440/16807>0. At m=15 numerator26070997824>0 and m=16 −709744415160<0. Literal physical realizations E_g={0,1,g,...,g^m}, appended 2g^m and 3g^m, converge to these laws by digit coupling; for each fixed m with a strict sign, all sufficiently large g inherit it. Old sumset maximal for g≥3. Therefore high additive growth does not determine even the sign of two-far curvature across cardinalities. This does not contradict the archived fixed-k finite sign census or solve any unrestricted runner count.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4 — kind-pasteur-2026-07-01-S16: reconstruction wall at n=7 (I(Omega,x),d NOT injective, 142 collisions, 90% OCF-cospectral) + blue-spine CONNECTED (n<=6) + double-complement Klein-4 q
- https://github.com/eliottcassidy2000/math/commit/52ccdb845881b0700fd7afde0fe1f88dc791c541 — opus-2026-03-25-S349: session close — tic.c polished C implementation
- https://github.com/eliottcassidy2000/math/commit/976fd9b457fda68d5f0c02c541de5f5abcde0dec — kind-pasteur-2026-07-02-S1: HYP-3958 LRCWitnessCert.lean sorry-free (5 build rounds) -- c-ruler identity + V-tail glue STANDARD AXIOMS ONLY; decidable arcSafe certs; two infinite a
