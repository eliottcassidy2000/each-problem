# S67g transfer: exact finite determinant poles, no reflection, and two distinct limits

Source: [Opus S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The [archived source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tournament_L_function.py) already warns that the proposed RH, functional equation and automorphy claims are withdrawn. We derive the literal finite-pole profile for the interval tournament. This is not an arithmetic L-function.

Let n=2m+1, Q_j=|Σ_{a=1}^m exp(2πija/n)|² for j modulo inversion, P_m(z)=∏(1−Q_j z). By [S67f's cyclotomic identity](https://github.com/eliottcassidy2000/each-problem/commit/55b629fa157d4cf92aff29422d399bcc4550940d), the Q_j multiset is
q_t=1/[4 sin²(π(2t+1)/(2n))], t=0,...,m−1,
in decreasing order. Their product is 1: ∏_{w^n=1,w≠1}|1+w|²=1, pair conjugates. (At n=1 the bank is empty.) Hence
P_m(z)=U_m(1−z/2)−U_(m−1)(1−z/2),
where U_m are Chebyshev polynomials of the second kind, U_−1=0. Indeed sin((m+1)θ)−sin(mθ)=2sin(θ/2)cos(nθ/2); the m roots z=2−2cosθ are 1/q_t, and the value at zero equals 1. The recurrence is P_m=(2−z)P_(m−1)−P_(m−2), P_0=1,P_1=1−z. In particular P_m(−1)=F_n.

## No completed reflection with nonvanishing factor
For the finite reciprocal determinant L_n(s)=1/P_m(n^(−s)), the poles occur at Re(s)=a_t=log(q_t)/log n and Im(s)∈(2π/log n)Z, all simple because the q_t are distinct. There are no finite zeros. If a nonvanishing entire factor completed L_n to a reflection-symmetric meromorphic function Λ(s)=εΛ(c−s) with real c, the pole divisor would require the multiset a_t invariant under a↦c−a. Product q_t=1 forces Σ a_t=0, hence c=0. Consequently q_max q_min=1 is necessary. But
q_max q_min=1/[16 sin²(π/(2n)) cos²(π/n)]>1 for n≥7, since sin(π/(2n))<π/(2n)≤π/14<1/4. Thus no such completion exists at every odd n≥7, for *any* real reflection center. At n=3,5 the reciprocal root symmetry does hold (n=5 gives q_max q_min=1), so n=7 is sharp. This is a pole-divisor obstruction only; a completion introducing additional poles or zeros is not excluded merely by this argument.

## The count distribution and the energy distribution disagree
For x≥1/4 the exact number of modes with q_t≥x is
min(m, floor[n/π arcsin(1/(2√x))+1/2]).
This follows by monotonicity of sin on the interval and by counting integers t+1/2 below the cutoff. For 0<x<1/4 all m modes qualify.

In particular for 0<σ<2, exactly
n^(1−σ/2)/(2π) · (1+o(1))
poles per vertical period have real part ≥σ. For σ≥2 none qualify. The empirical pole real parts converge weakly to point mass 0: their lower bound is log(1/4)/log n, while the positive upper-tail proportion tends to zero. The unscaled q_t instead have limiting tail 2/π arcsin(1/(2√x)) for x≥1/4, a square-root tail. Its mean is infinite.

Now normalize by total spectral energy Σ q_t=(n²−1)/8 (Parseval). For each fixed t,
w_t=q_t/Σ q_t→8/[π²(2t+1)²].
These weights sum to one, by ζ(2)(1−1/4)=π²/8. Hence the whole discrete weight vector converges in ℓ¹ (extend finite vectors by zeros; for a finite initial segment pointwise convergence and mass conservation bound the tail). For each fixed t, log(q_t)/log n→2, giving **energy-weighted pole measure converging weakly to point mass 2**, opposite the counting measure at 0. This proves the source's dominant-mode fraction 8/π², but not its unqualified entropy-conservation speculation. No tuning to zeta zeros occurs.

Atlas: [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) motivates keeping the full pole marks instead of a fitted mean. Historical lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) preserve the determinant before evaluation; [periodic measure budget](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db) separates weighted from unweighted measures; [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md) suggests distinguishing two sides of a symmetry. The peer's [cyclic-grade phase bank](https://github.com/eliottcassidy2000/each-problem/commit/c62c582096ad5e981103ba2c7bacdfa97354cede) similarly distinguishes the actual phase distribution from a low-grade read. This finite analytic result has no arithmetic GRH, BSD, or Hamilton extremality implication.
