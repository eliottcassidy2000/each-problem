# The two fixed-order Rényi corrections for the dyadic numerator clock

Use the [exact binomial fibres](https://github.com/eliottcassidy2000/each-problem/commit/71574e2875bbb1d110fceef2859d5ed687318d59) and [critical Rényi comparison](https://github.com/eliottcassidy2000/each-problem/commit/ad604b751a50fc28072812f5dc384bf65ff70c96). The packet is uniform modulo $2^m$ before applying the lifted numerator map. Take $j=m/2+s\sqrt m+o(\sqrt m)$ an integer, $s$ fixed, and write $q_m$ for the actual probability of output zero. Let $S_\alpha=\sum_z\Pr(z)^\alpha$.

**Below order one.** Fix $0<\alpha<1$ and set $x=1-2^{-1/\alpha}$ and $K=2^{1/\alpha}-1$. Then
$$
S_\alpha\sim 2^{(1-\alpha)m-1}K^{-\alpha j}
 \frac{(2\pi j(1-x))^{(1-\alpha)/2}}{x\sqrt\alpha}.
$$
In entropy units this gives the leading expression with the actual $j$, then an additive $\tfrac12\log_2 j$, an explicit constant, and $o(1)$. Thus the prefactor is not supplied by just knowing the large-deviation rate.

Proof: the nonzero power sum is $2^{(1-\alpha)m-1}\sum_{j\le r<m}2^{-r}\binom rj^\alpha$. In natural logs its exponential factor at $r$ is $F(r)=-r\log 2+\alpha r h(j/r)$, where $h$ is binary entropy in nats. The unique saddle is $r_*=j/x$ a linear distance from either endpoint, with $F(r_*)=-\alpha j\log K$ and $F''(r_*)=-\alpha x^2/[j(1-x)]$. On $|r-r_*|\le j^{3/5}$, Stirling's binomial prefactor is uniformly $(2\pi j(1-x))^{-\alpha/2}(1+o(1))$. Taylor's cubic remainder is $O(j^{-2}|r-r_*|^3)=o(1)$ there. Concavity and the negative second derivative of order $1/j$ on a fixed relative neighborhood give an exponentially small relative tail outside that window (extend the barrier monotonically away from the saddle). Summing the Gaussian over integer $r$ contributes $(2\pi j(1-x))^{1/2}/(x\sqrt\alpha)$. The zero atom contributes only $q_m^\alpha=O(1)$, exponentially negligible for the stated parameters.

**Above order one.** Fix $\alpha>1$. With $A_s=\sqrt{2/\pi}\,e^{-2s^2}$,
$$
S_\alpha-q_m^\alpha\sim
m^{-\alpha/2}\frac{A_s^\alpha}{2(2^{\alpha-1}-1)} .
$$
Equivalently the correction to the entropy of the *actual* zero atom, $\alpha\log_2 q_m/(1-\alpha)$, is
$$-\frac{m^{-\alpha/2}A_s^\alpha}{2(\alpha-1)\log 2\,(2^{\alpha-1}-1)\Phi(2s)^\alpha}(1+o(1)).$$
For a fixed distance $\ell=m-r\ge1$ from the valuation cutoff, Stirling gives $m^{1/2}\Pr(z)\to A_s2^{-\ell}$ at any of the $2^{\ell-1}$ outputs in the layer. The central binomial bound dominates these scaled probabilities by $C2^{-\ell}$ uniformly on $r\ge j$, and the rest have probability zero. Dominated convergence applies to the geometric tail since $\alpha>1$. This is an expansion relative to $q_m$, not to its limit; replacing $q_m$ by $\Phi(2s)$ first could mask this correction.

Related archives: [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) suggest keeping named fibre size distinct from the valuation; [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) distinguish an interior saddle from a finite boundary; [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) remind us that a bounded-distance layer can dominate a filtered read despite its limited mass. No selected-survivor or convergence inference.
