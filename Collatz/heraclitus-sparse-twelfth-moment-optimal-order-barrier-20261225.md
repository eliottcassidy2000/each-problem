# Plasma sparse_values: optimal integer moment order in the two-obstruction model

Actually read [sparse_values.tex L851–1100](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L851-L1100). The source states two unavoidable moment lower bounds, proves the common-neighbor bipartite counting lemma and the twelve-part Hölder projection bound, gives the below-entropy distinct-image threshold s₀ and starts the common-height-profile proof. This note prices what any improvement using *the same equal-list moment architecture* can possibly attain. It is not an independent validation of the subsequent dynamical separation proof.

For any integer j≥1 and z>0, the same source pair-correlation proof with j lists (rather than twelve) gives the bound M·A_(j,B)(z)^(n/(2j)) z^(−Σq_i), provided every list projection of the difference bank has multiplicity at most M. More generally, if the individual list multiplicity caps are M_t (separately on each side), the two graph bounds use the product of M_t^(1/j), and the record bound uses the geometric mean over the 2j lists. The proof is exactly Hölder and the common-neighbor Cauchy–Schwarz inequality. This changes no physical separation obligation. On equal-sized lists the source observed proportion is μ_j=(j+1)/(2j).

Two exact lower bounds from the source:
  Λ_j(z)≥max(1+z², 2^(1/j−1)(1+z)²).
The diagonal term Γ_{B,0}(0) gives the first; power mean of Σ_hΓ gives the second. Let λ=log₃2. Even a perfect certificate saturating these lower bounds could not give a flat-profile exponent below
    s_j(z)=[max(log₂(1+z²),1/j−1+2log₂(1+z))−2λ log₂ z]/(1+1/j).
This is the formal lower barrier for the source's flat-profile calculation with j equal lists; we do not assert that any other j can satisfy the actual separation constants.

## Exact minimization over integer j

For z≤1 both numerator branches decrease as z increases (their log-z derivatives are 2(z²/(1+z²)−λ) and 2(z/(1+z)−λ)). For z≥1 write
 a=√(λ/(1−λ)), b=λ/(1−λ), and z_j the unique positive crossing >1 solving (1+z²)^j 2^(j−1)=(1+z)^(2j) for j>1; z_1=∞. The optimized z is z_j clipped into [a,b]. Indeed the two branch minima are a and b, respectively, and their difference increases strictly for z>1: the first branch dominates above the crossing. Outside the clipping interval the relevant branch monotonically increases its optimized s away from the first possible crossing as j moves farther away. More explicitly, for z_j≥b optimize at b, where s_j increases as α=1/j increases because log₂(1+b)−λlog₂ b<1; for z_j≤a optimize at a, where s_j decreases as α increases.

At an interior crossing (α=1/j) the function is F(t)/D(t) with t=ln z,
 F=ln(1+e^(2t))−2λt,
 D=2ln2+ln(1+e^(2t))−2ln(1+e^t).
For t∈[ln a,ln b], F<D because ln(1+e^t)−λt<ln2 (strictly decreasing from t=0 to ln b). Its derivative numerator N=F'D−FD' has N'=F''D−FD''>0: if D''≤0 this follows directly; if D''>0 it follows from F<D and F''−D''=2e^t/(1+e^t)^2>0. At a, N<0 since F'=0 and D'>0; at b, F'=D'>0 and N>0. Thus exactly one interior minimum. Since z_j strictly decreases with j, the discrete optimum lies at one of two neighboring j values bracketing that minimum.

The following *rationally certified* bracketing separates j=12 and 13:
 z_12 ∈ (1.64497979,1.64497980), N_12∈(.00142045,.00142052), s_12∈(.90807085,.90807091);
 z_13 ∈ (1.61103944,1.61103945), N_13∈(−.00640332,−.00640325), s_13∈(.90816378,.90816384).
Indeed polynomial crossing signs at rational endpoints were checked exactly. For logarithms, for x>1 use u=(x−1)/(x+1), 2Σ_{i=0}^{79}u^(2i+1)/(2i+1) as lower bound and add 2u^161/(161(1−u²)) as upper bound, evaluating interval arithmetic over rational endpoints for F,D,N and λ. These bounds prove the sign, and s_12<s_13. The clipping regimes and strict unimodality exclude all other integers j. Thus **j=12 is genuinely the unique optimum** under the two moment-obstruction bounds, and the best possible exponent of this flat-profile architecture is about 0.9080708790. For the source's actual certified value 0.9082961851 the improvement room inside this barrier is less than 0.000226, before any dynamical constraints or exact feasibility. The continuous relaxation (noninteger j) numerically minimizes near z=1.63876226, j=12.17227 with value .90806611, not a certificate.

This is an exact optimization of lower obstructions, not an improved moment upper certificate. A substantially stronger exponent must improve the projection architecture, use richer weighted inputs, or remove the diagonal/power-mean obstruction itself through a new conditional argument. The previous inverse-affine quotient halves the actual search bank but cannot escape this barrier simply by increasing depth. Collatz remains unresolved.
