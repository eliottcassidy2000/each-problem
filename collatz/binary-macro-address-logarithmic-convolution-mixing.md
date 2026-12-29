# Logarithmic convolution mixing for binary macro endpoint addresses

Let P>Q>=1 be coprime integers with P odd. On Z/P^k take the uniform law mu_k on binary sums of the weights P^i Q^(k-1-i), 0<=i<k. This is the normalized [macro address bank](https://github.com/eliottcassidy2000/each-problem/commit/f4eda02be4202207b9d865cfffac48782d79202e) for the Collatz charts under discussion, up to translation and multiplication by a unit. Let D_h(k)=P^k sum_x (mu_k^{*h}(x)-P^(-k))^2, the squared L2 discrepancy relative to uniform probability. Set
```
rho = product_{s>=1} |cos(pi (Q/P)^s)|,
c   = cos(pi/P).
```
Then 0<rho,c<1 and
```
k rho^(2h) <= D_h(k) <= [1+(P-1)c^(2h)]^k-1.
```
In particular the mixing scale in this L2 metric is logarithmic: below (1-epsilon)log k / (-2 log rho) the discrepancy diverges; above (1+epsilon)log k / (-2 log c) it tends to zero. The upper bound implies convergence in total variation there by Cauchy-Schwarz, but the lower bound is only in L2 and does not exclude faster total variation mixing.

Proof. Fourier transform factors over the independent binary digits; unit scaling by Q^(k-1) lets us use the formal modular weights (P/Q)^i. At conductor P^j a Fourier character frequency with numerator a has modulus product_{s=1}^j |cos(pi a Q^(-(j-s))/P^s)|. Choosing a=Q^j (mod P^j) yields the first j factors of rho. None vanish since (Q/P)^s has odd reduced denominator; the squares of the small angles are summable, so the infinite product is positive. These k characters at different conductors are distinct and supply the lower bound by Parseval.

For the upper bound use the full denominator P^k and reindex all frequencies a=Q^k u. The absolute Fourier coefficient is then product_{s=1}^k |cos(pi u Q^s/P^s)|. Extend a residue u modulo P^(s-1) by one digit: the new phase modulo 1 takes P equally spaced values because Q is a unit. For integer h>=1 the sum of cos(pi t)^(2h) over a translated equally spaced P-grid is maximized at the unshifted grid. Indeed the Fourier coefficients of cos(pi t)^(2h) are all nonnegative binomial coefficients, and summing the grid retains only multiples of P. The unshifted sum is at most 1+(P-1)c^(2h). Iterate over the k digit lifts and subtract the zero character by Parseval. This estimate keeps the full carry interaction; independent-digit energy is not assumed after the first carry.

A numerical sanity check of the Fourier sums for (P,Q)=(3,2),(9,8),(27,16), depths up to 5,4,3 respectively and h<=12 produced 144 agreeing cases. The proof is analytic, not reliant on those evaluations. This concerns convolution of independent address samples only; it does not make any mixing assertion about one physical trajectory.