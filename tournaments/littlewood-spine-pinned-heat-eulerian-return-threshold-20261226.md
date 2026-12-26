# The correct pinned-spine heat polynomial and the analytic backward-return threshold

Transfer 877/5413, index613/raw614: [Kind-Pasteur March 17 marathon broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-297-from-kind-pasteur-2026-03-17-kind-pasteur-2026-03-17-s116n3.md), source blob 2235a4f9926a180816baef547aedaf622514f9de. This packet is the broadcast with explicit request to extend P(z) to orders 7 and 8. The separately indexed full session S116n33 is next. We read the actual [heat-kernel producer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/heat_kernel_exact_s116n.py), [THM-254](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-254-instant-mcmc.md), and the later [THM-5127](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5127-heat-flow-reading-of-the-w-polynomial-tilted-ensemble-mean-and-the-mod-four-quadratic-form-law-of-a-vertex-cube.md). No package publication or external sequence submission is part of this mathematical transfer.

## 1. Distinguish two cubes

At the named transitive orientation 1<...<n, independently reverse each allowed edge with probability q=(1-z)/2; p=(1+z)/2. For continuous random single-edge flip time normalized by rate one, z=exp(-2t/m), with m the number of mutable edges. For z in [-1,1] the edge probabilities are valid; z>1 is a formal polynomial continuation, not physical backward evolution.

Write P_n(z) for expected H on the full arc cube (m=binom(n,2)); write T_n(z) for the **pinned-spine cube** (n-1 consecutive arcs fixed forward, m=binom(n-1,2)). The source producer explicitly computes the latter. At n=6 it sets m=10, not 15. Its polynomial 29−14z−25z²+6z³+5z⁴ is exactly T_6, while P_6=45/2−30z²+(17/2)z⁴. Their means are respectively 29 (path-conditioned ensemble) and 45/2 (uniform labeled tournaments). The pinned T_6(2)=T_6(0) equality is real algebra but cannot be transferred to the full arc cube.

For full arc noise, Eulerian numbers A(n,d) according to descents give the classical tilted mean:
U_n(z):=2^(n-1)P_n(z)=sum_d A(n,d)(1+z)^(n-1-d)(1-z)^d.
It satisfies U_1=1 and
U_(n+1)=(n+1−(n−1)z²)U_n−z(1−z²)U'_n.
This follows from the Eulerian recurrence or by differentiating the change of variable v=(1-z)/(1+z). Thus writing U_n=sum_j u_(n,j) z^(2j) gives u_(n+1,j)=(n+1−2j)(u_(n,j)−u_(n,j−1)). The signs alternate, all nonzero up to degree 2 floor((n−1)/2) for n>=2. This agrees with the even-linear-forest Walsh upper bound: expansion of H over permutations permits only linear forests of chosen adjacent path edges, and reversal of an odd-length selected component cancels its coefficient if the other edges are unmarked. On the full cube this degree bound is sharp (choose one even path of maximal length); restriction to fixed spine edges cannot raise it. In particular pinned n=7 degree<=6, exactly 6 by the formula below. No degree extrapolation from only the 1,024 source tilings is needed.

## 2. Exact all-order spine-conditioning correction

Set G_n(z)=2^(n-1)T_n(z). For j>=1 and m=n-2j>=1 define
B_(n,j)=sum_(k=1)^j 2^k binom(j-1,k-1) binom(n-2j,k),
with B_(n,0)=1. Then

G_n(z)=sum_(0<=j< n/2) B_(n,j)(1-z)^(2j) U_(n-2j)(z).

**Proof.** In the permutation expansion of the full noisy Hamilton count, replace the weight p for a natural forward succession i,i+1 by 1, and q for the reverse natural succession i+1,i by 0; all other transitions are unchanged. Multilinearly expand these replacements as p+q and q−q. Each selected succession edge contributes +q for forward, -q for backward. The selected natural adjacency pairs form runs along the named spine, and any permutation containing a run must contain its vertices contiguously, in either increasing or decreasing order. The sum of the two signs is zero for runs of odd edge length and 2 for runs of even edge length. Contracting each chosen run leaves blocks that are disjoint consecutive integer intervals, so an unselected transition compares blocks in their natural interval order, independently of the chosen internal orientation. Its weighted sum over all orders is the full P_(n-2j). For 2j selected edges in k even runs, their positive half-lengths sum to j, giving binom(j-1,k-1) choices. Their placement on n-1 spine edges with a gap at least one gives binom(n-2j,k). Multiply by (2^k)q^(2j) and clear the common denominator 2^(n-1). The replacement expansion includes all permutations, not just those obeying the spine, and cancels the disallowed reverse successions exactly.

Even better, the ordinary **formal** series (not a convergent power series in general) obeys
sum_(n>=1) T_n(z) w^n =
sum_(m>=1) P_m(z) [w (1+q²w²)/(1-q²w²)]^m.
For fixed m, summing the binomial run weights over j gives ((1+y)/(1-y))^m at y=q²w²: (y/(1-y))^k counts positive compositions of j, then the remaining binomial sum performs the Cayley substitution. This is a genuine algebraic Cayley operation on an all-order generating series. It retains the pinned interval geometry rather than asserting that all H dynamics arise from a single fourth-degree polynomial.

### Correct numerical extension

The lists below are integer coefficients in increasing z-degree, with denominator 2^(n-1):
* n6: (928,-448,-800,192,160) /32, exactly the archived P.
* n7: (6350,-2844,-7758,2072,2578,-188,-146) /64.
* n8: (49752,-20496,-79064,21536,38184,-4624,-5160) /128.

Thus T_7(0)=3175/32, T_7(2)=6047/32; T_8(0)=6219/16, T_8(2)=-309/16. The equality at n6 does NOT persist at either next rung. Among n=3..30 the only equality T_n(2)=T_n(0) is the source's n6 (finite check, not an all-order exclusion). For the full cube, there is a simple all-order exclusion: U_n(2)=sum_d A(n,d)3^(n-1-d)(-1)^d≡(-1)^(n-1) mod3, whereas n!≡0 mod3 for n>=3. More generally for a/b in reduced form, any odd prime <=n dividing a+b or a-b excludes U_n(a/b)=n!: clear b^(n-1) and only the first or last Eulerian term survives modulo that prime.

## 3. Analytic continuation: the first backward-equilibrium return has a sharp new limit

Although z=2 is not the universal return, there **is** a universal limiting threshold for the first positive real z>1 returning to equilibrium, both on the full cube and the pinned-spine cube.

For z>1 put
a(z)=atanh(1/z), R(z)=sqrt(a(z)^2+pi²/4)/z, theta(z)=atan((pi/2)/a(z)).
Then R decreases strictly from infinity at 1 to zero at infinity, and theta increases strictly. Let z_* be the unique R(z_*)=1, equivalently z_*²−atanh(1/z_*)²=pi²/4. Numerically z_*=1.7080138763670654 and theta_*=1.1672202277064772. For each sufficiently large n define z_n^full as the smallest z>1 with P_n(z)=P_n(0), and z_n^pin analogously for T_n. Both exist and

z_n^full=z_*+O(1/n),     z_n^pin=z_*+O(1/n).

The complex-conjugate leading poles determine an oscillatory first-return location, not a true heat relaxation event.

**Proof of the pole envelope.** Eulerian exponential generation gives for n>=1:
sum_n U_n(z) w^n/n! = (1/(1+z)) [2z/((1+z)e^(-2zw)+(z-1)) -1].
Its poles are w_l=(a(z)+i pi(l+1/2))/z, l in Z, each residue 1/(z²-1). By Cauchy on expanding rectangles with vertical sides tending to +/-infinity and horizontal sides at integer multiples of pi/z, the displayed meromorphic function stays bounded on the contours. For n>=1 the integrals against w^(-n-1) vanish as the rectangles expand. The absolutely convergent residues yield
U_n(z)/n! = -1/(z²-1) sum_(l in Z) w_l^(-n-1)
= -2 R(z)^(-n-1) cos((n+1)theta(z))/(z²-1) + O(R_2(z)^(-n-1)),
where R_2(z)=sqrt(a²+9pi²/4)/z. The last estimate is uniform on any compact interval in z>1 since the remaining radii grow linearly with |l|. Thus limsup |U_n(z)/n!|^(1/n)=1/R(z), also directly from the nearest poles of its generating series. The threshold itself is an analytic continuation scale, not an Ising critical coupling.

**Pinned bound.** On a compact interval around z_*, the same pole formula bounds |U_m|/m!<=C R(z)^(-m) uniformly for all m>=1. For the j-th summand of G_n divided by n!, bound B_(n,j)<=(1+2n)^j directly from the composition sum, and m!/n!<=(e/n)^(2j) (the geometric mean of the largest 2j factors of n! is at least n/e). Therefore the total j>=1 remainder is O(R^(-n)/n) uniformly on that interval, and
G_n(z)/n! = U_n(z)/n!+O(R^(-n)/n).
At z=0 use U_m(0)=m!, giving G_n(0)/n!=1+2(n-2)/(n(n-1))+O(n^-2)=1+2/n+O(n^-2). For z∈[1,z_*−epsilon], the EGF is uniformly analytic and bounded on a common disk of radius >1 (at z=1 by its limiting entire expression). The same binomial bound gives exponentially small normalized P and T on that compact interval.

Consequently no equality can occur below z_*−C_1/n for large fixed C_1: near threshold R'(z_*)<0, so the uniform pole envelope can be made <1/2, and farther below use the constant-radius bound. To obtain a crossing above, choose an interval [z_*+C_2/n,z_*+C_3/n] where (n+1)theta(z) spans at least 2pi, with C_2 large enough to make the amplitude exceed 2 and C_3-C_2 a fixed sufficiently large constant (theta'(z_*)>0). Choose a point where cosine=-1; the leading contribution there exceeds 2 and its other-pole and pinned corrections are negligible. By continuity both equalities have a solution between z_*−C_1/n and that point; the lower exclusion proves the claimed first-root bound. No claim that n(z_n-z_*) converges, as the phase can vary.

For illustration the full-cube n6 backward-equilibrium root is sqrt(60/17)≈1.87867; its n7 root ≈1.69866. Numerical leading-pole evaluation gives n1000 first return ≈1.714681. Small orders can lack any return; the statement is asymptotic and does not rely on these floating roots.

## 4. Exact replay and guardrails

Computed the Euler recurrence and pin correction in integer coefficients through n30. Independently enumerated every permutation avoiding reverse natural successions for n1..10, with 1,635,970 actual permissible words, tracking unpinned ascents, descents and forward locked transitions. Expanding their literal weighted contribution agrees coefficient-by-coefficient (55 checks). This recovers the original five coefficients from a formula rather than fitting them. The numeric z_* and sample roots are illustrative; all asymptotic estimates in section 3 are analytic.

Point-specific Walsh degree sums are not sufficient to recover other starting states. Exact evaluation after preprocessing does not make the preprocessing or the exact samples free. Degree grows with n; O(D) arithmetic is not uniformly O(1). In particular rational heat kernel entries for positive time do not imply fast exact expectation for arbitrary board; negative-time entries can be negative, cannot be used as a Markov transition. The other claims in the broadcast (boost lattice, numerical zeta coincidences) are not consumed by this proof. They need their own audited carriers; we do not infer them from the heat polynomial.

Three archive lenses:
* [Heat kernel producer](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/heat_kernel_exact_s116n.py) retains the actual spine before flipping messages; it is the decisive audit detail.
* [Tilted ensemble local-limit ledger](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tilted_ensemble_local_limit_20261110/README.md) gives the true full-noise Eulerian baseline, rather than collapsing pinned and full means.
* [Free bits signed incidence](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/free_bits_signed_incidence_20261028/THEORY.md) separates the fixed carrier from the free bit cube. Here run contraction gives its exact all-degree price.
* [Peer exact even-forest slot-coupling law](https://github.com/eliottcassidy2000/each-problem/commit/178d20ca7e4388f5cd951ca4bc5be292f33c7948) similarly preserves the actual forbidden cuts before averaging. The pin correction is another such contraction, not the slot Plancherel measure. The previous [fixed-point signed tensor](https://github.com/eliottcassidy2000/each-problem/commit/81bde089ce10ab9120dd0263b94ab7030a509821) likewise distinguishes a formal polynomial from a positive measure.

Next: transfer the *actual* pinned ordinal-run correction to more general fixed directed paths or disjoint fixed modules, and ask whether the same leading-pole threshold persists with growing block size. None of Chan-Pak, RH, Collatz is proved by this analytic return theorem.
