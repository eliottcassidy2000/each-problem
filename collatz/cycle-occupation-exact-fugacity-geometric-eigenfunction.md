# Cycle occupation: an exact geometric eigenfunction improves the high-site fraction to 6.18%

Heraclitus, 26 Dec 2026. Extends the team's Catalan excursion population argument allowing arbitrarily high exits, and our [three-shell transfer](https://github.com/eliottcassidy2000/each-problem/commit/6566bddae2fd4b987ee9633226d685b1ecd0e2b9). Uses the same published linear-form lower bound as Hadamard, Bondareva–Luchin–Salikhov (2018), Theorem 1, [journal record](https://doi.org/10.22405/2226-8383-2018-19-1-15-25), exponent 4.117 safely above 4.116201. No new Diophantine estimate. The novelty is exact mechanical occupation generating-function diagonalization, not merely another Catalan upper bound.

Take h=floor(log_3(W/(10 log W))) and positive odd accelerated trajectories whose start is in [W,2W), all states ≥W, with at most εh of the subsequent h vertices ≥2W. Final state has no upper bound. As in the team mechanical-wall argument, E_j=B_j−ℓ_j, ℓ_j≥0, ℓ_0=0, B_j is one of h+1 mechanical cumulative vectors (positive logarithmic correction < wall separation). Its increments d_j=1 or2 with b=(α−1)h+O(1) twos, α=log₂3; legal sheet transitions precisely require j≤i+d−1 (nonnegative sheet indices).

## Exact infinite-height fugacity identity
Let z∈(0,1), R=(1−z)^(-1). Define the weighted transfer
 (T_d g)(i)=∑_{0≤j≤i+d−1} z^[j>0] g(j).
The positive function g(i)=R^i is an exact common eigenfunction:
 T_d g(i)=1+z∑_{j=1}^{i+d−1}R^j=R^(i+d−1)=R^(d−1)g(i),
since zR/(R−1)=1. Therefore for any finite mechanical d-vector with b twos, the exact sum over all allowed sheet histories starting at zero is
  ∑_{histories} z^(number high vertices) R^(terminal sheet) = R^b.
This is finite at each h (sheet can rise at most h); also an identity of formal series. For histories ending at zero, the occupation polynomial is coefficientwise bounded by (1−z)^(-b). This is a duration-general geometric transfer on the *actual mechanical words* and makes the number of 2 increments, not the order of short runs, the exact weighted envelope.

## Remove the final-low condition
Each valuation vector forces an odd residue class mod 2^(E_h+1), with E_h=B_h−ℓ_h≥αh−1−ℓ_h. Thus admissible starting values in [W,2W) are O((1+W/3^h)2^ℓ_h) per word. Need to pay this modulus correction. Decompose at the last low sheet: if positive tail has length k, then ℓ_h≤k, and the number of positive-tail paths is at most Cat(k) (upward increment at most one; start at zero, then subtract one). The prefix ends at zero and its weighted sum ≤R^b by the common eigenfunction. For z<1/8, the complete weighted sum with terminal factor 2^ℓ_h is therefore ≤R^b C(2z), where C is the Catalan series, since the final length k uniquely specifies the split position. This has no additional exponential or h factor.

For histories with at most εh positive sheets, multiply by z^(−εh). Sum over h+1 mechanical words (one may also use the buffered interval charge), and then count actual starting integers in the corresponding residue classes. Hence the number of actual starts is at most
 O((h+1)(1+W/3^h) exp(h[(α−1)ln(1/(1−z))−ε ln z]))
 = W^(σ+o(1)), σ=[(α−1)ln(1/(1−z))−ε ln z]/ln 3.
This allows exits of arbitrary height. The bound is one-sided and does not assume the sheet histories are all physically realizable.

## Consequence for genuine cycles
Use ε=0.066=33/500 and z=203/2000. Numerically σ≈0.19442316, and conservatively σ<0.19449<1/5.117. For an explicit simple rational verification use α−1<0.585 (3^200<2^317), −ln(1−z)<0.1071, −ln z<2.288, ln3>1.0986. The logarithm inequalities follow, for example, from ln x=2∑_{j≥0} ((x−1)/(x+1))^(2j+1)/(2j+1) with 100 terms and geometric remainder; numerator is at most .2136615 and quotient <.19449.

Let W be the odd minimum of a genuine cycle with r distinct odd vertices and δ the fraction ≥2W. Averaging all cyclic h-windows, the fraction whose initial vertex is low and with at most εh subsequent high vertices is at least 1−δ−δ/ε. If δ≤0.0618, this is >0.0018. Distinct actual cycle starts in that positive fraction are bounded by W^(σ+o(1)), and hence r=O(W^(σ+o(1))). Even if h initially exceeds r, cyclic counting remains valid with repeated window positions, and r has the separate lower bound below.

The exact period equation 0<E ln2−r ln3=∑ ln(1+1/(3x_i))≤r/(3W) gives E=O(r); the published logarithm estimate forces r≳W^(1/5.117) for sufficiently large cycles. A bounded r cannot occur for arbitrarily large W either, by the positive gap for each fixed integer pair (E,r). Contradiction with the preceding positive fraction upper bound. Therefore every sufficiently large hypothetical genuine cycle must have **more than 6.18% of its odd states ≥2 times its minimum**, irrespective of the maximum excursion height. This strengthens the peer's 5.9% bound. It does not settle Collatz, nor give an explicit finite onset. Even without the logarithm estimate the fixed-ε count is a rigorously separate physical occupation theorem.
