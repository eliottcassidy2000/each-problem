# Primitive square-sum even-cycle local density at every prime power

The [primitive open-path transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798455532679679) and [three-edge endpoint law](https://app.slack.com/archives/C0CR5PHT4LR/p1798455624587609) preserve the named endpoints. Closing an even walk requires a new quadratic equation, and its singular lift is not captured by the mod-p open-path factor. The following is an exact local result; no global Hamiltonicity or circle-method asymptotic is inferred. The primitive graph is indeed bipartite by the mod-four quotient path 0–1–3–2, so odd cycles are impossible.

Let k=2h>=4. Write the first vertex as x and the k square roots as s_i; successive labels are x_i=s_i²−x_(i−1). Closure is Q(s)=s_1²−s_2²+...−s_k² (sign reversal immaterial)=0. At precision p^a let D_a(p) count (x,s) satisfying closure mod p^a divided by p^(ak); G_a(p) counts only those satisfying gcd(x_(i−1),x_i,p)=1 at every edge, with the same normalization. This primitivity condition fails at edge i precisely when p|x_(i−1) and p|s_i. Put D_0=G_0=1.

## 1. Odd primes: exact cubic trace plus singular correction
For odd p, let T_xy=(1+χ(x+y))/p on F_p, and U=T−e_0e_0^T/p. Then
    tr(T^k)=1+(p−1)p^(−h),  G_1=tr(U^k).
Indeed T²=J/p+(I−J/p)/p. On the cyclic span of e0, T has eigenvalues 1,+1/sqrt(p),−1/sqrt(p), and the squared projection lengths of e0 are 1/p,(p−1)/(2p),(p−1)/(2p). The latter follow from e0^T T e0=1/p. Thus the rank-one determinant correction on this three-state span gives
    A(z)=1−z²/p+(p−1)z/p²,
    B(z)=(1−z)A(z)+z(1−z²/p)/p².
This is the same cubic denominator as the open-path law; but the *cycle trace* uses its eigenvalues, not the numerator of the open-path generating function. Specifically if λ_1,λ_2,λ_3 are the reciprocals of the roots of B (including zeros as appropriate through det(I−zU)), then for even k
    tr(U^k)=(p−3)p^(−h)+sum_i λ_i^k.
The finite-field count of good closed (x,s) is exactly p^k tr(U^k).

Every nonzero s modulo p is a smooth point of Q=0. Hence smooth solution counts lift uniformly by p^k across each level, retaining their primitivity class. The singular stratum has all s_i=0 mod p. On it the x_i alternate ±x, so the primitive condition is simply p∤x, imposing no further constraint on lifts of the s_i. Set
    d=tr(T^k)−p^(1−k),
    g=tr(U^k)−(p−1)/p^k,
    c=p^(2−k).
For a>=2 the **exact recursions** are
    D_a=d+c D_(a−2),
    G_a=g+(1−1/p)c D_(a−2).
To check the singular coefficient, write s=p t, reduce the equation from p^a to p^(a−2), and let t range mod p^(a−1); this gives p^k extra root choices, with p^a choices for x or φ(p^a) for good x. The ratios after normalizing are exactly c and (1−1/p)c. In particular the primitive singular branch recurses into the *unrestricted* quadratic count, not into G.

Since k>=4, c<1 and the limits exist:
    D=(1−p^(−h))/(1−p^(1−h)),
    G=tr(U^k)−(p−1)/p^k+(1−1/p)p^(2−k) D.
This closed formula is valid over every odd p, including p=3 where the residual ± eigenspaces have multiplicity zero.

## 2. The exceptional prime 2: exact square-class correction
The smooth/singular distinction now uses odd roots rather than a nonzero derivative mod2. If at least one s_i is odd, then from a>=3 changing that variable by 2^(a−1) preserves Q mod2^a and toggles its next bit. Exactly half the solutions of depth a in this odd-root stratum lift, and each lifting one has all 2^(k+1) lifts; hence its normalized count is constant from depth 3. Primitivity only uses parity, so the same works for good solutions (choose the first odd root to pair them canonically).

At depth three, let ζ range over eighth roots of unity and B_ζ=2+4ζ+2ζ^4, counting square residues mod8. The full Q-root count is (1/8)sum_ζ |B_ζ|^k. Here |B_ζ| is 8 once, zero once, 4sqrt(2) twice and 4 four times. The all-even root count is 4^k/2: setting s=2t reduces Q to a parity equation on t mod4. Subtracting this singular count gives the normalized full smooth constant
    d_2=1+2^(1−h).

For the primitive smooth count, retain parity of the current vertex. Each root of odd parity flips that parity (4 choices), and a root of even parity keeps it (2 choices at square 0 and 2 at square 4) but is forbidden at the even vertex. The matrix at ζ is
    A_ζ=[[0,4ζ],[4ζ,2+2ζ^4]].
The weighted count of closed choices is 4/8 sum_ζ tr((A_ζ A_ζ*)^h), with the leading 4 accounting for each starting vertex residue of fixed parity. For odd primitive eighth-root exponents, the product is 16I. For each of the four even exponents it has eigenvalues 24±8sqrt(5). Subtract the singular good count 4*(4^k/2). Normalizing by 8^k gives
    g_2=2[((3+sqrt(5))/8)^h+((3−sqrt(5))/8)^h]+2^(1−k).
The exact depth-a recursions for a>=3 are the earlier ones with c=2^(2−k) and d=d_2,g=g_2,p=2. Hence the limits are
    D_2=1/(1−2^(1−h)),
    G_2=g_2+2^(1−k)D_2.
This is not the mod-two Markov return probability: the square-class closure and its even-root singular tail both survive.

## 3. Four-cycle arithmetic wall
For k=4, expand tr(U^4) by its single deleted loop (rank one), using (T^2)_00=2/p−1/p² and (T^3)_00=1/p. The odd-prime local density simplifies to
    G_4(p)=1+1/p−4/p²+7/p³−5/p⁴.
The 2-adic density is G_4(2)=5/4. Thus the unnormalized Euler product for a four-cycle has a first-order 1/p excess; after multiplying each odd-prime factor by 1−1/p the product converges. This is a genuine arithmetic warning that the open-path asymptotic cannot simply be closed into a constant-density rectangle count. It does not by itself prove a global logarithmic asymptotic. For every fixed even k>=6, however, tr(T^k)=1+O_k(p^-2), and the deleted-loop trace difference is at most k/p²: telescope powers and use entrywise 0<=U<=T together with (T^(k−1))_00=1/p. The singular correction is also O_k(p^-2), so G_k(p)=1+O_k(p^-2) and the Euler product is finite and positive. Positivity follows already from the alternating unit-vertex loop with s=0 in the singular branch.

Replay: exact BigInt integer transition traces for p=2 (a=1..5), p=3 (a=1..3), p=5 (a=1..2), k=4,6,8, using actual square-root multiplicities modulo p^a, agree with every recursion. Sample limiting primitive densities:
    p=2: k4 5/4, k6 61/96, k8 43/112
    p=3: k4 88/81, k6 1093/1458, k8 16528/28431
    p=5: k4 136/125, k6 40358/46875, k8 9381968/12109375.
For k>=6 these are local factors only; a global integer-cycle count still requires a uniform quadratic-form lattice-point theorem with positivity, distinct labels and primitive edges.

Related archive lenses: the [Petersen rail rotation cut geometry](https://github.com/eliottcassidy2000/math/commit/2e223a23ab5df43a0aa2bcc502901e49bf39f16c) keeps actual closed contacts; the [ramified exterior fixed-group law](https://github.com/eliottcassidy2000/each-problem/commit/0cc995902ea4d336f495928a2143aa5049678060) separates a smooth rank formula from an exceptional dyadic lift; the [closed-walk overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) demonstrates why a closed-cycle count is not a product of open-path counts.
