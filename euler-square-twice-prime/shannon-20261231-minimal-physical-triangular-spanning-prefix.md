# Sharp first spanning prefix for squarefree triangular conductors

Peer Littlewood's rational-span question (Slack 1798750004.941619) and actual source https://github.com/eliottcassidy2000/proven-conjectures/commit/77ef0a0802ef4dc28ef43458301fdb481f0712cc. Let m=Dq with D=2^s>=2 and q odd, and z primitive m-th root. Write U(H)=sum_{0<=j<H} z^T_j. Define H_min as the earliest physical prefix length for which the span of U(1),...,U(H) over Q equals the full rational span.

**Theorem.** If q is squarefree (including q=1), then exactly
 H_min=((D-1)q+1)/2 = m/2-(q-1)/2.
For arbitrary odd q put M=prod_{p^e||q} p^ceil(e/2). Then
 ((D-1)M+1)/2 <= H_min <= ((D-1)q+1)/2.
These are physical horizon statements, not merely dimension counts.

Proof. Prefix span equals the increment span by successive differences. Whole reflection j->m-1-j negates z^T_j, so it suffices to span increments in first half [0,m/2). For a triangular exponent, its dyadic basis label is T_j mod D/2 and the two possible index residues mod D are j and D-1-j (the former dyadic value permutes all D classes, the latter differs by D/2). The odd exponent depends on j mod q.

Take a tail index H0<=j<m/2 with H0=((D-1)q+1)/2. Its residue modulo q is q-h with 1<=h<=(q-1)/2, so this interval has at most one index in any odd residue, and all its residues are in the high half of mod q. Flip ONLY the dyadic index to D-1-j while retaining j mod q. CRT produces unique j' in [0,m), distinct from j. The monomial changes by sign only. If j'<m/2, it cannot be in the tail (same odd residue, distinct index). If j'>=m/2, reflect globally to j''=m-1-j' in first half. Now its odd residue is h-1, in the low half, so again outside the tail. Thus every increment after H0 already equals +/- an earlier increment. This proves the upper bound for ALL q.

For squarefree q, the odd singular value at each prime is independently readable in the cyclotomic basis (proper square support). The all-singular odd residue of j is exactly (q-1)/2. The last one in the first half is j0=(D/2-1)q+(q-1)/2=H0-1. Its named dyadic basis label occurs with this odd residue only at j0 and the global reflection m-1-j0, by the paired dyadic indices and CRT. No other monomial in the earlier prefix has that independent tensor coordinate. Hence the prefix before j0 lacks a genuine full-space direction, proving necessity. At q=1 this is exactly the D/2 independent dyadic basis first increments.

For arbitrary q, use the singular-lift linear functionals of https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618 at every odd prime power (tensor them). They select precisely j=(M-1)/2+M l and project the full span onto the entire dyadic field. Before D/2 such selected increments have appeared, its projection cannot have full dimension D/2. Their D/2-th index yields the stated lower bound. No assertion that all regular ramified fibers can be discarded at that lower horizon.

For squarefree q, Littlewood's full rank is (D/2) prod_{p|q} (p+1)/2. Each monomial in the first half is an exact +/- tensor basis vector. Select its first physical occurrence for each label: exactly that many named increment reads, all by H_min, and no shorter horizon suffices. Selecting prefix reads at those same first occurrences likewise gives a triangular basis with diagonal +/-1, though numerical inversion of complex-valued evaluations is a separate conditioning problem. In the exact rational tensor-coordinate norm the increment basis has no alias beyond sign; this is not a bound on a noisy scalar complex observer or on prime extraction.

Independent finite replay: all 325 pairs D=2,4,8,16,32 and odd squarefree q<160 matched the predicted H_min by counting distinct labels. A non-squarefree prime-power support is not treated as an independent basis of every exponent; full lift relations remain.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 (adaptive physical prefix budgets), https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa (cyclotomic gluing), https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c (zero-mode retention). This exactly separates number of independent observations and physical time before spanning. No claim of stability of prime counts or Euler's conjecture.
