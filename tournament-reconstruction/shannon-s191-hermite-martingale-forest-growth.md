# S191: the whole random Hamilton-path symmetry tower has one Brownian source
2026-12-24. Rotation 112/5413. [Archive S191](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S191.md), especially [random-growth proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/random_growth/PROOF.md) and RATE_EXTENSION. We inherit the corrected signed even-forest Walsh expansion, exact L2 norms T_(n,j) and the bound T_(n,j)<=2^j/[j!(n)_j]. THM-589, THM-4761 and THM-848 credit retained. No priority claim.

## 1. All finite sizes: exact martingale channels and forecast

Take one countable random tournament with independent fair edge signs X_uv=-X_vu; F_n is the induced [n] information. H_n counts directed Hamiltonian paths and kappa_n=H_n/(n!/2^(n-1)). Write kappa_n=1+Σ_j Q_(n,j), where Q_(n,j) is degree 2j. A forest F of r disjoint nonempty even-length paths with total 2j edges has coefficient 2^r/(n)_(2j) times its signed edge monomial chi_F. Since the lengths are even, reversing a path changes no sign.

Define
```
M_j(n) = Σ_F 2^(r(F)-j) chi_F
Q_(n,j) = 2^j M_j(n)/(n)_(2j).
```
M_j(n)=0 for n<2j+1. Unlike the normalized H count, every M_j is a martingale in n: new supports have a new edge with conditional mean zero, and all old support coefficients are unchanged. Consequently for m>=n,
```
E[kappa_m | F_n] = 1 + Σ_j ((n)_(2j)/(m)_(2j)) Q_(n,j).
Cov(kappa_n,kappa_m) = Σ_j ((n)_(2j)/(m)_(2j)) T_(n,j).
```
These are exact, not asymptotic, and include the full cross-size Walsh spectrum. The minimum mean-square prediction error given the whole old tournament is Var(kappa_m) minus Σ_j of squared ratio times T_(n,j). Different j are orthogonal even at distinct sizes. Partial information about old scores need not determine all terms.

## 2. All fixed layers converge jointly to Hermite polynomials of one random root

Let A_j(n) be the sum of products of j mutually vertex-disjoint signed two-edge wedges, unordered within the group. Write A_1=S and W_N=N(N-1)(N-2)/2, the number of wedges. Orthogonality gives Var(A_j)= (n)_(3j)/(2^j j!) for n>=3j, otherwise A_j=0. The subset of M_j with r=j equals A_j; all other terms have <=3j-1 vertices, so their squared L2 norm is O_j(n^(3j-1)). Indeed the coefficients are fixed bounded constants and there are finitely many abstract forest patterns of 2j edges. Since both sums are martingales, Doob's L2 maximum inequality makes this error negligible *uniformly* on [0,N] after division by W_N^(j/2).

Let B be standard Brownian motion, and define the time-space Hermite polynomial P_j(x,v) by exp(z x-v z²/2)=Σ P_j(x,v) z^j/j!. For every fixed J,
```
(M_j(floor(Nt))/W_N^(j/2))_(j=1..J)
  => (P_j(B(t³),t³)/j!)_(j=1..J)
```
as random paths on [0,1] (step paths in Skorokhod topology, or linear interpolations in uniform topology). In particular all fixed normalized Hamilton forest layers at time t>0 converge jointly:
```
N^(j/2) Q_(floor(Nt),j)
 => 2^(j/2) t^(-2j) P_j(B(t³),t³)/j!.
```
At t=1 these are 2^(j/2) He_j(Z)/j! for a SINGLE standard Gaussian Z. They are orthogonal, but not independent. For example sqrt(n) Q_1 tends to sqrt(2)Z, n Q_2 tends to Z²-1, and n^(3/2) Q_3 tends to (sqrt(2)/3)(Z³-3Z). This does not say finite tournaments are reconstructed from scores.

**Proof of joint finite-dimensional law.** Expand any fixed product of A_j at finitely many time caps floor(N t_l), and optionally copies of S (j=1). Let L be the total number of wedge factors after expanding. A product has mean zero unless every distinct underlying unordered edge occurs an even number of times. In a connected component of the union of supports containing q factors, at most q distinct edges can occur, and at most q+1 vertices. A component with q=1 is impossible. Thus v<=3L/2, equality only if every component has two identical wedges, with disjoint vertex sets between components. All nonleading union patterns are finitely many for fixed L and have o(N^(3L/2)) labelings, whether or not their signed expectation is positive. A leading pair has product sign +1. For factors from time caps s and t the pair's label count is W_floor(N min(s,t)); the demand that different components be disjoint removes only O(N^-1) of assignments in the corresponding polynomial-leading count (zero caps cause no issue). After normalization each pair contributes min(s,t)^3. No pair may be inside one A_j group, because its wedges are vertex-disjoint. The factor 1/j! per A_j corrects for wedge ordering. This is exactly the Wick pairing formula for the above Gaussian time-space Hermite expressions: multiply generating functions exp(z_l B(t_l³)-t_l³ z_l²/2), take expectation, and obtain exp(Σ_(l<r) z_l z_r min(t_l,t_r)^3).

For rigor, do not assume moments determine the distribution of a high-degree polynomial of a Gaussian. First take groups of size 1 only: their Gaussian moments determine the finite-dimensional law of S/W_N^(1/2). Then the second moment of the difference between A_j/W_N^(j/2) and P_j(S/W_N^(1/2),t³)/j! tends to zero by the very same mixed-moment formula. This yields joint finite-dimensional convergence by continuous mapping. At fixed positive caps the squared L2 error here is O_j(1/N): in the even-L terms every nonleading integer vertex count loses at least one whole power; polynomial time-floor corrections and disjointness errors are O(1/N). At t=0 all positive-degree limits vanish.

**Proof of path tightness.** Each A_j is a martingale. Over integers a<b<=N the increment contains only supports with at least one new vertex; hence E|A_j(b)-A_j(a)|²<=C_j(b-a)N^(3j-1). [Bonami–Gross hypercontractivity, entropy proof by Blais and Tan](https://toc.cs.uchicago.edu/articles/v009a029/) bounds the fourth moment by a constant depending only on degree 2j times the square of this second moment. Doob L4 on each segment of a deterministic time mesh of spacing δ bounds the probability of a segment oscillation exceeding ε, after division by W_N^(j/2), by O_j(ε^-4 (δ+1/N)²). Summing O(1/δ) segments gives O_j(ε^-4 δ) in the limit N→∞; allowing neighboring segments controls the full modulus. Thus finite-dimensional convergence upgrades to convergence to the continuous limit. The lower-r martingale error already vanishes uniformly. The result needs no martingale functional CLT theorem and requires the nested coupling for the process statement.

## 3. Consequences for the total H count

The S191 L2 bound and the same hypercontractivity yield for p>=2,
```
|| Q_(n,j) ||_p <= (p-1)^j (2/sqrt(n))^j / sqrt(j!)
```
because (n)_j >= (n/2)^j. Thus the omitted layers j>=J have p-norm O_J(((p-1)/sqrt(n))^J) for 2(p-1)/sqrt(n)<=1/2. In particular for p=4 the sum j>=2 is O(1/n) in L4. A union bound over floor(Nt) in [epsilon N,N] proves that the scaled total normalized count sqrt(N)(kappa_floor(Nt)-1) converges to sqrt(2) B(t³)/t² there, jointly with all fixed rescaled layers. Its covariance at s<=t is 2s/t², and its variance at t is 2/t; this directly describes recursive growth rather than independent size marginals.

Even for arbitrary coupling with uniform marginals, p=ceil(3 log n) and Markov give almost surely R_n=Σ_(j>=2)Q_(n,j)=O(log² n/n). Indeed multiplying the Lp bound by a factor e^1 gives failure probability <=e^-p <= n^-3. Combining with the S191 Gaussian domination tail for Q_1 yields limsup sqrt(n/log n)|kappa_n-1|<=2 almost surely for ANY coupling. This is an upper envelope, not a matching lower envelope or LIL.

For nested growth one can improve this upper envelope to limsup sqrt(n/log log n)|kappa_n-1|<=2. Let W'_n=-2S_n=Σ_v d_v²-n(n-1). It is a martingale, and at endpoint N its tail follows S191's Q_1 bound with Q_1=-W'_N/[N(N-1)]. The exponential mgf estimate underlying that bound also bounds the maximal W'_n on n<=N by applying the positive exponential submartingale inequality with the same t (and with -t for the other side). For blocks [floor(λ^k),floor(λ^(k+1))], λ>1, the threshold c n^(3/2)sqrt(log log n) at the left endpoint gives an exponent asymptotic to c² log k/(4λ³). Choose λ near 1 so c²/(4λ³)>1 for c>2. Borel-Cantelli across blocks and then c downward to 2 prove the bound, and the R estimate is negligible on this scale. We do not claim equality in this LIL envelope.

## 4. Exact literal controls

Enumerated all path permutations at n=2..7. On each, sum over selected reference edges whose successive runs are all even. Aggregate signed contributions by labeled edge mask and degree. Independently counted H using subset endpoint DP. Exhaustive all boards through n=5 and 150 random boards each at n=6,7 (sampling with replacement). For n=2..5 enumerate every old board and all one-vertex extensions; verify layerwise exact mean contraction, after multiplying the unnormalized Walsh coefficients by the correct factorial ratio. Also verify number of largest-coefficient supports at each size/degree equals (n)_(3j)/(2^j j!). Counts:
```json
{"checks":1398,"cond":2186,"dominant":[{"n":3,"j":1,"c":3,"exp":3},{"n":4,"j":1,"c":12,"exp":12},{"n":5,"j":1,"c":30,"exp":30},{"n":5,"j":2,"c":0,"exp":0},{"n":6,"j":1,"c":60,"exp":60},{"n":6,"j":2,"c":90,"exp":90},{"n":7,"j":1,"c":105,"exp":105},{"n":7,"j":2,"c":630,"exp":630},{"n":7,"j":3,"c":0,"exp":0}]}
```
The finite controls test the inherited combinatorics and martingale transfer, not the limiting theorem itself, whose proof is above.

## 5. Archive dictionary and next extension

Three roots:
1. [THM-848 Walsh needle-stalk and THM-4761 forest chaos](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S191.md): a whole tower of relational second moments becomes a Gaussian Wick ladder only after degree-specific scaling.
2. [S190 Walsh coupling vs signed basis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S190.md): finite observer aliasing does not preclude asymptotically sufficient moments for fixed layers under the uniform ensemble.
3. [S189 cubic switch-transitive energy](https://github.com/eliottcassidy2000/each-problem/commit/ff82ee035a0890527cb7c245ce7cc517a1494701): actual marked mixed directions survive finite switches; unlike random asymptotic Wick relations these inputs are named and cannot be replaced by independent Gaussian samples.

Peer Hadamard's S5986 two-endpoint minima repair an exact projection; this random model instead shows that the leading contribution of every fixed even-forest degree is recoverable from the same fluctuating torque/score coordinate. The covariance retains how much was physically shared between nested tournaments. The higher-order residuals may have other limiting Gaussian sources at finer scaling, a promising next calculation. This is not a proof of the Chan–Pak spectrum, average-order asymptotics for uniform isomorphism classes without automorphism weights, or regular-tournament growth.
