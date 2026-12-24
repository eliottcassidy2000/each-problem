# The wheel ratio has an exact Cesàro mean

[Archive source](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6).

Let C(g)=∏_{p|g,p>2}(1+1/(p−2)). Expand C(g)=Σ_{d|g}a(d), where a(d)=∏_{p|d}1/(p−2) for odd squarefree d and is zero otherwise. Then the mean up to X is Σ_d a(d) floor(X/d)/X, which converges to ∏_{p>2}(1+1/[p(p−2)]) by domination by the summable series Σ a(d)/d. Its inverse is the conventional twin Euler product (half the prefactor if the prefactor includes the parity two). In fact C has every fixed positive moment finite in the Cesàro limit: represent C(g)^q by the same squarefree expansion with local increments (1+1/(p−2))^q−1=O_q(1/p). This bounds the density of large chord values by O_q(Y^−q), for every fixed q>0, but says nothing on its own about infinitely many actual twin primes. It averages over all integer shifts, not over a distribution conditioned on primes.
