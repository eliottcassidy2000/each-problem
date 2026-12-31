# Integer plateaux force the signed-mean scale

This improves the [single-integer rounding obstruction](https://github.com/eliottcassidy2000/each-problem/blob/c47dae7bb1955e97def663cf3d746f776ad672a3/erdos-142/integer-floor-on-signed-power-mean-rates.md). The [dossier question](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remains open.

Let r(n)=r₃(n), f(n)=log(n/r(n))+d log log n−B, E_p(n)=f(n^(p²))−f(n^p)²/f(n), and M_p(n)=n⁻¹Σ E_p(j) from a fixed positive-tail start. Assume the proposed equivalent r(n)∼G(n)=n(log n)^d exp(−C(log n)^t−B) with C,t>0. In particular we may assume both calibrated means vanish and use the dossier's implication. For every fixed integer p≥2, put a=p^t.

**Theorem.** Under that premise, limsup r(n)^2 |M_p(n)| ≥ a²/16. In particular M_p(n)=o(1/r(n)^2) is impossible. This strengthens the former scale 1/(n r(n)) by the diverging factor n/r(n). It does not rule out convergence to zero.

## Compare defects with rounding, with a negligible higher-scale error

Write e(n)=f(n)−C(log n)^t=log(G(n)/r(n)), q(n)=f(n^p)/f(n)→a, and D(n)=f(n^p)−a f(n). Set K=limsup r(n)^2|M_p(n)|; it suffices to consider K finite. Because r(n)~G(n)=n^(1+o(1)) (the Behrend lower bound forces t≤1/2), adjacent prefix subtraction gives E_p(n)=O(n/r(n)^2)=n^(−1+o(1)) in the upper-bound sense. In particular use the uniform bound O(n^(−1+ε)) for arbitrarily small fixed ε>0.

The exact identity q(n^p)−q(n)=E_p(n)/f(n^p) gives
[
D(n)=-f(n)\sum_{j\ge0}\frac{E_p(n^{p^j})}{f(n^{p^{j+1}})}.
]
The j≥1 tail is O_ε(n^(−p+pε)): all ratios of f's are O(a^(−j−1)), uniformly. Now use e(n^p)−a e(n)=D(n) to telescope a second time:
[
e(n)=-\sum_{j\ge0}a^{-j-1}D(n^{p^j})
   =\frac{f(n)}{a f(n^p)}E_p(n)+O_\epsilon(n^{-p+p\epsilon}).
]
The tails converge absolutely by the displayed power bound. In particular
[
E_p(n)=a q(n)e(n)+o(1/r(n)).
]
Keeping q(n) as an explicit positive multiplier avoids multiplying an unknown pointwise rounding discrepancy by a relative o(1).

## A full crossing has two sign-coherent pieces

Let N_k be the real solution G(N_k)=k, for k large. By t≤1/2,
[
G'(x)=(G(x)/x)[1+d/\log x-Ct(\log x)^{t-1}],
]
so G is eventually strictly increasing and G'(x)∼k/N_k uniformly on G(x)∈[k,k+1]. The crossing has length ∼N_k/k→∞, each phase increment tends to zero, and r(n)∼k on it. For any subinterval of phases, the corresponding lattice sum with phase weights is a Riemann sum with density (1+o(1))N_k/k, uniformly in the subinterval endpoints.

Because r(n) is a nondecreasing integer, the points with phase θ=G(n)−k in that crossing split at a phase η∈[0,1] into an initial part r(n)≤k and a final part r(n)≥k+1. An empty part corresponds to η=0 or 1. On the initial part,
[
e(n)\ge \log(1+\theta/k)=\theta/k+O(k^{-2}).
]
On the final part,
[
-e(n)\ge \log[(k+1)/(k+\theta)]=(1-\theta)/k+O(k^{-2}).
]
The positive multiplier a q(n) tends to a² uniformly across the crossing. The two signed prefix differences for E_p, with the second given a minus sign, are therefore bounded below by
[
\frac{a^2 N_k}{2k^2}(\eta^2-o(1))
\quad\text{and}\quad
\frac{a^2 N_k}{2k^2}((1-\eta)^2-o(1)).
]
At least one is (a²/8−o(1))N_k/k². Both endpoints of its prefix difference satisfy |n M_p(n)|≤(K+o(1))N_k/k². Hence 2K≥a²/8. No rounding rule for r, or bound on r−G independent of the premise K<∞, was used.

The factor 1/16 is a lower bound, not a claimed sharp constant for the actual maxima. A proof that the geometric residual cannot be as small as this rounding scale would be a separate progression-specific step.
