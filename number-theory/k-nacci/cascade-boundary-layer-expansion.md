# The +1 cascade at every offset and its sharp boundary layer

Archive [S18p](https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6) observes g_k(2)=1 and g_(k+1)(rho_k)=-1 for g_k(x)=x^k-sum_{j=0}^{k-1}x^j. These are exact polynomial identities, not curvature definitions.

The recurrence g_(m+1)(x)=x g_m(x)-1 gives for every j>=1
[
g_{k+j}(\rho_k)=-\sum_{i=0}^{j-1}\rho_k^i,\qquad
g_{k-j}(\rho_k)=\sum_{i=1}^{j}\rho_k^{-i}\quad(1\le j\le k).
]
Thus the forward and backward excesses are geometrically different even when the first forward excess is exactly -1. There is an exact renormalization at the accumulating endpoint.

Put x=2-t 2^{-k}, t in any fixed compact subset of [0,infinity). From (x-1)g_k(x)=1-(2-x)x^k,
[
g_k(2-t2^{-k})=1-t+2^{-k}\big[t(1-t)+k t^2/2\big]+O_T(k^2 4^{-k}).
]
Indeed (2-x)x^k=t(1-t2^{-k}/2)^k and the denominator is 1-t2^{-k}; uniform binomial expansion proves the estimate. In particular the phase front is t=1, with a deterministic finite-depth offset k2^{-k}/2.

At the root, epsilon_k=2-rho_k satisfies epsilon_k=2^{-k}(1-epsilon_k/2)^{-k}. By formal Lagrange inversion in the parameter w, the small solution of e=w(1-e/2)^(-k) has exact coefficients
[
e(w)=\sum_{j\ge1}\frac{1}{j2^{j-1}}\binom{(k+1)j-2}{j-1}w^j.
]
At w=2^{-k} this is the small root for k>=2: on e in [0,2/(k+1)] the function e(1-e/2)^k is increasing, with maximum 2/(k+1)*(k/(k+1))^k, which exceeds 2^{-k} for k>=2 (equivalently the root rho_k>2-2/(k+1), since g_k at that point is negative). The maximum is the inverse-series branch point; the positive Lagrange series converges below it. In particular
[
2-\rho_k=2^{-k}+(k/2)4^{-k}+O(k^2 8^{-k}).
]
This gives an exact integer-depth boundary layer, not geometric curvature or a Hardy error bound. The first two terms are rigorous consequences of the polynomial family. The p=3 odd/even analogy is independent of the tournament packing polynomial's actual degree, which counts numbers of disjoint cycles, not their lengths.