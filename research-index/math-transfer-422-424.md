# Math transfer 422–424: primitive carry-parity Fourier decay

Archive inputs: [S90n, conserved information versus redistribution](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf), [S90o, separating a weighted recurrence from its eigenvalue analogy](https://github.com/eliottcassidy2000/math/commit/11fb0a68acd502aa8038eaeedf61e06007204e81), and [S90p, exact multiplicative norms versus a near numerical agreement](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6). Here Parseval mass is exactly conserved, fourth energy dissipates by an explicit local identity, and the literal permutation cycles give the scale. No spectral identification from the archive is assumed.

Let f_l(x)=(-1)^J_l(x), where J_l counts odd shortcuts in the first l iterations of T(x)=x/2 for even x and (3x+1)/2 for odd x. This is well-defined on Z/(2^l). For independent uniform X,Y on that group, the [carry-parity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5a748d420d727511c9ce428fb6913e6bf44f6566) has polynomial decay:

    ||Fourier(f_l)||_infinity = O(l^(-1/4)),
    E_l = sum_k |Fourier(f_l)(k)|^4 = O(l^(-1/2)),
    |E f_l(X) f_l(Y) f_l(X+Y)| = O(l^(-1/4)).

This closes the single total-count parity bias in the fair finite-word experiment. It does not prove total-variation convergence of the three counts, let alone positive integer-orbit convergence.

## Exact sibling dissipation

Use e_q(t)=exp(2 pi i t/q) and normalized Fourier coefficients with negative exponent. For q=2^l, r=3^(-1) mod q, the relations f_l(2x)=f_(l−1)(x), f_l(2x+1)=−f_(l−1)(3x+2) give

    F_l(k) = (F_(l−1)(k) − e_q(rk) F_(l−1)(rk))/2,

where the lower-stage index is read modulo q/2. The phase follows because 4r−1=r mod q. Adding q/2 to k switches the minus to plus, leaving the lower indices unchanged. Only odd frequencies carry mass: adding 2^(l−1) to the input changes only the last parity bit, since each fixed shortcut branch has odd numerator slope and halves the remaining power of two. The Fourier sup norm is nonincreasing by the recurrence.

For k mod q/2 write a=F_(l−1)(k), b=e_q(rk)F_(l−1)(rk), mu_k=|a|². Parseval gives sum mu=1. The pair of next values is (a−b)/2,(a+b)/2. Expanding fourth powers and using the permutation k→rk gives the identity

    E_(l−1)−E_l = sum_k [ 3/8 (mu_k−mu_(rk))² + 1/2 Im(a conjugate(b))² ].

In particular the actual arithmetic recurrence supplies a spatial dissipation that does not follow from conditional two-step parity odds.

## Long cycles force spreading

For the lower-stage modulus 2^m with m≥3, all odd indices lie on cycles of k→3^(-1)k of length 2^(m−2). Indeed v₂(3^(2^j)−1)=j+2 for j≥1 by elementary doubling of powers, with the small cases direct. Let L be that cycle length and U=max_k mu_k. If U>3/L, start at a maximizer. Within the first ceil(2/U) following sites there is one with mass at most U/2, since otherwise the total mass exceeds one. These sites are distinct: ceil(2/U)≤3/U<L. Telescoping and Cauchy–Schwarz then give

    sum_k (mu_k−mu_(rk))² >= U³/12.

If U≤3/L the sup is already exponentially small. Since E_m=sum mu²≤U, the dissipation bounds E_m−E_(m+1) below by E_m³/32 whenever E_m>3/L. To conclude O(m^(-1/2)), consider the last half of the steps: if the final E is below the largest exponential threshold there the conclusion is immediate; otherwise every one of those steps satisfies the cubic loss, and E^(-2) grows by at least a fixed positive constant per step. This also proves the stronger sup bound: by monotonicity of U, either the final U is below the largest threshold, or on every step of the last half the dissipation is ≥U_final³/32. Sum over those steps using E at the midpoint O(l^(-1/2)); then U_final=O(l^(-1/2)), so the Fourier sup is O(l^(-1/4)).

Finally the three-term parity expectation is the real sum of |F_l(k)|² F_l(k) (or its conjugate, depending on the Fourier sign convention); its absolute value is at most the Fourier sup by Parseval. This argument needs only the fixed Collatz shortcut and the additive comparison X+Y. It makes no assertion about a bit generator, arbitrary adaptive carries, independently marked rows at all frequencies, or a forward stopping-time frontier.
