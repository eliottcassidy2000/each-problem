# Odd and even rank give different Haar height laws for ATC XX

This extends the polynomial volume bound of the [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026), specifically Paper XX's [measure and Smith coordinates](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2729-L2836) and [finite integration proposition](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2859-L2953). We use only their definitions; no global trace formula or other result in the series is needed. This is a volume calculation, not an assertion about membership of the constants in the paper's lattice calculus.

## Result

On GL_r over Q use Haar volume one for the finite maximal compact, and dg = |det g|^(-r) times real entry measure at infinity. Write

    D(z) = least positive integer clearing both z and z^(-1) at finite places,
    λ(z) = |det z|_f,   H(g) = 2+||g||_F²+||g^(-1)||_F².

Let V_f(Y), V(Y), V_1(Y) denote the volumes for D≤Y on the finite group, HD≤Y on the full adelic group, and HD≤Y on the norm-one subgroup |det g| λ(z)=1, respectively. The last measure is disintegrated against du/u for u=|det g| λ(z), **not** restriction of ambient volume. Put

    B = floor(r²/2),   A = B+1,   k = 1 for even r, 3 for odd r≥3, 2 for r=1.

Then, with positive finite constants C and J defined below,

    V_f(Y) ~ C Y^A (log Y)^(k-1) / [A (k-1)!],
    V(Y)   ~ J V_f(Y).

For **odd rank**,

    V_1(Y) ~ C J Y^A (log Y)^(k-2) / (2A),
    V_1(Y)/V(Y) ~ (k-1)! / (2 log Y).

For **even rank** V_1(Y) ~ C_1 Y^A with 0<C_1<∞ given below. In particular the norm constraint costs one logarithm in every odd rank and none in even rank. At r=3 the three scales are Y^5 log²Y, Y^5 log²Y and Y^5 log Y; at r=2 all three are Y³.

For an arbitrary right K(L)-invariant test on the finite box the exact number of available cosets is I(L)V_f(Y), since D is right K_f-invariant and each coset has mass 1/I(L). This counts integration cells, not the cost of constructing canonical representatives.

## 1. Keep the determinant mark during the finite Euler product

The local Smith exponents a_1≤...≤a_r give d=max|a_i|, λ_p=p^(-Σa_i). For multiplicities m_j of the distinct exponents and P_m=∏_{i=1}^m(1-p^(-i)), the double coset has volume

    p^w P_r/∏_j P_(m_j),   w=Σ_(i<j)(a_j-a_i)=Σ_i(2i-r-1)a_i.

Indeed its number of right compact cosets is the index in GL_r(Z_p) of the subgroup where entry (i,j) is divisible by p^max(a_i-a_j,0). These divisibilities cost p^(-w) in additive mass; invertibility then just tests each equal-exponent diagonal block. For example the r=2,d=1 shell has mass p²+3p+4.

At d≥1, w≤Bd. Equality requires all negative-coefficient positions to be -d and all positive ones +d. Even rank has just one such profile, of determinant norm one. Odd rank ≥3 leaves the middle position free in [-d,d]; rank one requires the sole position to equal ±d. Thus at d=1 the leading determinant marks are p^e for

    E={0} (even), {-1,0,1} (odd ≥3), {-1,1} (rank one).

We describe a convolution on pairs (integer denominator, positive rational determinant norm), multiplying both coordinates. Use δ for a single atom. Normalize local masses by p^(-Bd), and denote the resulting sum of atoms at (p^d,p^(-Σa_i)) by F_p, including d=0. Set

    R_p = F_p * ∏_(e in E) (δ_(1,1) - δ_(p,p^e)),    R = ∏_p R_p.

Products here are by convolution. At d=1 the residual total variation is O_r(1/p): every top atom has weight 1+O_r(1/p), every other weight is O_r(1/p). At d≥2 it is O_r((d+1)^r) by the crude profile count. In particular for every σ>1/2,

    Σ_(m,μ) |R(m,μ)| m^(-σ) < ∞.

This follows by the Euler majorant with local excess O_r,σ(p^(-1-σ)+p^(-2σ)). Define C=Σ R(m,μ)/m. It is positive: each local factor at σ=1, forgetting the determinant, is the positive normalized shell sum weighted by p^(-d) times (1-1/p)^k, and the deviations from one are absolutely summable.

Undoing the k local factors gives the following exact rule for any bounded finite-cutoff integrand depending on D and λ. For every residual pair (m,μ) sum over one free positive integer n_e for each e in E. The actual variables and mass are

    N=∏n_e,     D=mN,     λ=μ∏n_e^e,     mass=R(m,μ)(mN)^B.

Forgetting λ, the inner sum of N^B for N≤X is asymptotic to X^A (log X)^(k-1)/[A(k-1)!] and bounded by a constant times X^A (1+log X)^(k-1) for X≥1. Start with the power sum and add one variable at a time: summing n^(-1)(log(X/n))^j gives (log X)^(j+1)/(j+1)+O((1+log X)^j) by integral comparison; the first power-sum error O(X^B) gives O(X^A) after one summation. Dominated convergence with Σ|R|/m proves the finite formula.

## 2. The real factor

Write g=e^(v/r)h, |det h|=1, and dg=dv dh. Set

    J = ∫ H(g)^(-A) dg,     H_t(h)=H(e^(-t/r)h).

This integral is finite. In increasing log singular values x_i, apart from a fixed angular factor Haar measure has density ∏_{i<j}|sinh(x_i-x_j)|. Indeed differentiating left and right orthogonal rotations for a pair of singular values s_i,s_j gives the two-by-two Jacobian |s_i²-s_j²|; ds_i=s_i dx_i and the determinant density cancel the remaining powers. Repeated singular values are null and the angular cover has constant finite multiplicity off them. On H≤T each |x_i|≤(log T)/2, hence real volume is O_r(T^(B/2)(1+log T)^r) by the same linear-functional maximum as above. This proves integrability. Integrate V_f(Y/H) and use its bound to get the full formula. We will use also

    Σ_(j in Z) ∫ [min_(j≤t≤j+1) H_t(h)]^(-A) dh ≤ e^(2A/r) J,

since each of the two squared norms changes by a factor at most e^(2/r) on such a strip. On G^1 the real integral uses exactly H_(log λ)(h) and dh.

## 3. Logarithmic determinant windows

In odd rank write b=n_1, c=n_(-1), and include a=n_0 only for k=3. Thus N=bc or abc. For each fixed real shift s, the measures

    Σ N^B δ_(N/X, s+log(b/c)) / [X^A (log X)^(k-2)]

converge on compact windows 0≤x≤1, t bounded, to (1/2)x^B dx dt, in the sense of integrals against continuous tests or sets with null boundary. Furthermore on x≤1 in any unit t-strip the unnormalized mass is O_r(X^A (1+log X)^(k-2)) uniformly in s, X≥1.

For bc alone rescale (b,c) by √X. The positive quadrant coordinates x=bc/X, t=s+log(b/c) have rescaled area element dx dt/2. A bounded t-window gives a bounded sector with the origin negligible. This proves convergence by Riemann sums. For uniformity, the strip and bc≤X imply b≤√(Xe^(j+1-s)) and c≤√(Xe^(s-j)); multiplying the two bounds proves the estimate even if one side is below one. For abc, sum the two-variable assertion at X/a with weight 1/a after normalization. The harmonic average divided by log X has the same limit: terms X/a bounded contribute O(1/log X) for any fixed bound. This proves both assertions.

Now take X=Y/m and s=log μ. For fixed h and strip, integrate on xH_t(h)≤1. The boundary is null. The limit on that strip is ∫ H_t(h)^(-A) dt/(2A). To pass to all h and strips, apply the uniform bound with X replaced by X/min H_t there, counting zero when this is <1. The strip majorant in section 2 and Σ|R|/m justify all limit exchanges after division by Y^A(log Y)^(k-2). The shift disappears in the limit, leaving precisely CJ/(2A). This also proves a marked version: restricting log λ to any fixed interval replaces J by the integral of H_t^(-A) over that interval and h.

In even rank only n_0 occurs. The ordinary power sum and the same majorant give

    C_1 = (1/A) Σ_(m,μ) R(m,μ)/m · ∫ H_(log μ)(h)^(-A) dh.

There is no hidden cancellation to zero. For each D use just the symmetric maximizing profile at every prime: λ=1 and local mass at least p^(Bd), since P_(2l)/P_l² ≥1 for r=2l. Integrate over a fixed compact positive-measure real region in |det h|=1 and sum D^B up to a constant times Y. This gives the required positive lower bound.

The parity distinction therefore comes from a free middle Smith coordinate and the cost of balancing its determinant, not from a numerical match of two ranks or a conjectural independence assumption.
