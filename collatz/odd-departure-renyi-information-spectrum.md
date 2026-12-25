# The lifted Collatz numerator clock has three Rényi scales

This extends the [exact dyadic fibres and Shannon transition](https://github.com/eliottcassidy2000/each-problem/commit/71574e2875bbb1d110fceef2859d5ed687318d59). The model is a uniform full packet modulo $2^m$ under the lifted numerator map $R(x)=3x+2^{\nu_2(x)}$ and $R(0)=0$. It is not a claim of renewed bits on selected surviving integer orbits.

Let $j=\lfloor m/2+s\sqrt m\rfloor$ with fixed real $s$, and let $H_\alpha$ denote base-two Rényi entropy of the output after $j$ iterations. Write $\Phi$ for the standard normal CDF and let $W=(Z-2s)_+$ with $Z$ standard normal. The information of a sampled output, divided by $\sqrt m$, converges in distribution and in every fixed real exponential moment to $W$. Thus, for real $u\ne0$ fixed,
$$
\frac{H_{1+u/\sqrt m}}{\sqrt m}
\ \longrightarrow\ -\frac1u\log_2\!\left[\Phi(2s)+e^{2sa+a^2/2}\Phi(-2s-a)\right],\qquad a=u\log2 .
$$
At $u=0$ the continuous value is the source's Shannon limit.

For each fixed $\alpha>1$ there is instead a finite limit,
$$
H_\alpha\longrightarrow \frac{\alpha}{1-\alpha}\log_2\Phi(2s).
$$
For each fixed $0<\alpha<1$ the entropy is linear rather than square-root:
$$
\frac{H_\alpha}{m}\ \longrightarrow\
1-\frac{\alpha}{2(1-\alpha)}\log_2(2^{1/\alpha}-1).
$$
In this last case the tilted moment is carried by valuations near $m/[2(1-2^{-1/\alpha})]$, a linear distance below the ordinary cutoff.

## Information at the transition

Let $Q$ be capped valuation, $J=-\log_2\Pr(Q)$, and $L=(m-Q-1)_+$. Exact conditional uniformity within valuation fibres says that the sampled output information equals $I=J+L$. The negative-binomial CLT from the source yields $L/\sqrt m\Rightarrow W$. Moreover $\Pr(L/\sqrt m>v)\ll_s e^{-c v^2}$ uniformly in $m$ for $v$ above a fixed threshold: this event says that a prefix of at most $m-v\sqrt m+O(1)$ fair bits already has $j+1$ successes, so Hoeffding gives the bound. Thus all fixed positive exponential moments of $L/\sqrt m$ are bounded, and convergence holds for every fixed real exponential tilt by uniform integrability.

The surprisal of the valuation itself does not affect that conclusion. For any fixed $b>0$ and large $m$, concavity gives
$$
1\le\mathbb E e^{bJ/\sqrt m}
=\sum_q\Pr(Q=q)^{1-b/(\sqrt m\log2)}
\le(m+1)^{b/(\sqrt m\log2)}\to1.
$$
Using this at $2b$ and Cauchy–Schwarz shows that adding $J/\sqrt m$ changes the exponential moments by $o(1)$, without assuming independence. Completing the square computes $\mathbb E2^{-uW}$ as in the formula. The Rényi identity $H_\alpha=(1-\alpha)^{-1}\log_2\mathbb E2^{-(\alpha-1)I}$ finishes the transition-scale proof.

## Fixed Rényi orders

Zero carries mass $\Pr(Q=m)\to\Phi(2s)>0$. Every nonzero atom is $O(m^{-1/2})$, since $2^{-m}\binom rj\le O(2^{r-m}/\sqrt r)$ and $r\ge j$. Thus the nonzero contribution to the power sum vanishes for $\alpha>1$.

For $0<\alpha<1$ the exact contribution at valuation $r<m$ is $2^{m-r-1}[2^{-m}\binom rj]^\alpha$. Uniform binomial entropy bounds and only $m$ possible valuations yield the rate as the maximum of
$$
1-\alpha-t+\alpha t\,h_2((1/2)/t),\qquad 1/2\le t\le1,
$$
also comparing to the zero atom's rate zero; here $h_2$ is binary entropy. Its derivative is $-1-\alpha\log_2(1-1/(2t))$, so the unique maximizer is $t=[2(1-2^{-1/\alpha})]^{-1}<1$. The objective there is positive, since it strictly exceeds its zero endpoint value at $t=1$. Evaluating it gives the displayed rate and strict concentration of the power-sum weights at this maximizing valuation.

Archive lenses: [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) distinguish a coarse class from a marked sidecar, as here between valuation and the exact quotient bits; [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) motivate keeping the transition parameter rather than extrapolating one regime; [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) separate a rare named window from the aggregate count. Here the order-$\alpha$ observer can be dominated by atypical linear-depth outputs, even while the sampled information is only of square-root order.
