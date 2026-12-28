# Transfer 1132 — explicit Gray lag with negative Hamilton autocorrelation
Source [Kind-Pasteur S20l](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4). The archived fixed Gray traversal has positive lag-one H autocorrelation at n=4,5 but negative at n=3; no inference of mixing is justified. The [dyadic-lag theorem](https://github.com/eliottcassidy2000/each-problem/commit/6ca26c25b93a5fcd5ec2dc4d7815c3530d2c0c87) and [all-lag distance transfer](https://github.com/eliottcassidy2000/each-problem/commit/020a76ebe9cb24715b1ee21acc8cebedfd31ddfa) already give exact Krawtchouk noise after random translation and coordinate permutation. Here is a different consequence: a fully specified lag with an asymptotically *negative* normalized autocorrelation for actual Hamilton path counts, not merely a distant vertex pair.

Write m=binom(n,2), g(t)=t xor (t>>1) on the cycle of length 2^m. Independently choose a uniform XOR translation U, coordinate permutation P and uniform cyclic time t. For a lag L, define X=H(U xor Pg(t)), Y=H(U xor Pg(t+L)). Use little-endian lag bits as follows: the first floor(54m/71) bits consist of alternating constant runs of length 3 starting with zero; in the remaining bits restart alternating runs of length 4 starting with zero. Truncate the final run of each piece. Then
`
m Corr(X,Y) → 4v−1 = −0.3669799565...,
v=(54/71)(392/2187)+(17/71)(450/4913).
`
The same result holds for the triangle count, an exact degree-two polynomial. This is an annealed two-time law: the same random translated/permuted Gray traversal is used for both times, not an independent rerandomization at the second time, and not a fixed-traversal claim.

## Carry law and variance engineering
Let b_i be lag digits, c_i the carry in binary addition of L to uniform t, d_i=b_i xor c_i. Define D=Hamming(g(t),g(t+L)). The Gray contribution between successive digits is d_i xor d_(i+1), with terminal d_(m−1). If the next lag digit is unchanged or switched, the tilted transition matrices in state d (old row, new column), weight z^(Gray contribution), are respectively
`
M0(z) = [[1,0],[z/2,1/2]],
M1(z) = [[0,z],[z/2,1/2]].
`
Indeed if d=0 the carry is deterministic; if d=1 the outgoing carry is fair. A run of length ell transitions, ending in a switch, has matrix M0^(ell−1) M1. Put u=2^(-ell). Its trace is (1−2u)z²+u and determinant is −u z², so its leading eigenvalue lambda near z=1 satisfies
`
lambda²−[(1−2u)z²+u]lambda−u z²=0.
`
At z=1 the eigenvalues are 1 and −u. For z=e^h differentiation gives lambda'(0)=2(1−u)/(1+u), and
`
(log lambda)''(0) = [4(1−u)+4(1−2u)lambda'−2(lambda')²]/(1+u)−(lambda')².
`
Per bit the mean and variance rates are (14/27,392/2187) at ell=3 and (15/34,450/4913) at ell=4. The length proportion 54/71 makes the weighted mean exactly 1/2. Since these two fixed primitive matrices have distinct eigenvalues near h=0, each long run-block product has its Perron projection times a power of lambda, plus exponentially decaying error. The initial and terminal vectors, bounded partial runs and single junction contribute a nonzero analytic prefactor near h=0 (value 1 at zero for the corresponding stochastic products). Its first two log derivatives are bounded uniformly, even across the finitely many junction phases. Thus E D=m/2+O(1), Var D=vm+O(1). The same log MGF representation gives Pr(|m−2D|>m^(2/3))≤exp(−c m^(1/3)) for large m by Chernoff with h of order m^(−1/3). This uses the actual carry law, not independent Gray increments.

## Transport to Hamilton paths
Random permutation makes the changed set uniform conditional on D, and random translation makes the initial cube point uniform independently. On Walsh grade j the multiplier is the normalized Krawtchouk k_j(D). In particular k_2(D)=((m−2D)^2−m)/(m(m−1)), so m E k_2→4v−1. For all higher available grades the error is o(1/m) uniformly. Set x=m−2D. Use k0=1, k1=x/m and (m−j)k_(j+1)=x k_j−j k_(j−1). On the central event |x|≤m^(2/3) this gives k2=O(m^(−2/3)), k3=O(m^−1), k4=O(m^(−4/3)), k5=O(m^(−4/3)). For 5≤j≤n the sum of the two absolute recursion factors is less than one for large m, since n=O(sqrt(m)). Inductively all j≥4 through n are bounded by O(m^(−4/3)). Outside the central event every multiplier has magnitude≤1. The [Hamilton Walsh tail and wedge projection](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give no grades ≥n, no odd grades, and degree-two variance fraction tending to one. Applying the exact two-time spectral sum proves the limit. No assumption on the distribution of the entire Gray path in time is used.

Finite two-state moment replay (floating approximations to the exact recurrence, not used for the proof): for m=71,142,710,1420,7100, m times the degree-two noise is approximately −.4004765,−.3798400,−.3695374,−.3642167,−.3664276. The recurrence stores probability, first and second unnormalized moments in each d-state; a transition of weight w and contribution z∈{0,1} updates (p,a,b) by w(p,a+zp,b+2za+zp). Include terminal d.

Three archive lenses: [Gray Reed–Muller clock plateaus](https://github.com/eliottcassidy2000/math/commit/6a031c65844966feeeb954b5407395b273e0eb10) preserves an explicit retained digit; [partial antipodal Gray stencil budgets](https://github.com/eliottcassidy2000/math/commit/a7a6443b0bf9f93a6265c60fbdc1148972bfea7e) separates antipodal constraints from step count; [Gray cycle compiler](https://github.com/eliottcassidy2000/math/commit/5071d83258826b805d863910f1c7980c61aab04e) distinguishes physical cycle length from binary padding. The [uniform Wick atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7651dd27a54f1c3dd2d0885aae4a5629515f9b82) similarly controls higher shells rather than merely estimating the first term. The negative constant is an explicit attainable limit, not an optimum over all deterministic lags.
