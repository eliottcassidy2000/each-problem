# Consecutive microscopic traps: a central-binomial escape law

Consider the fair walk with integer steps $h+1,-h$ reduced modulo $q$, with $h\to\infty$ and $h^2=o(q)$. Fix $m$ forbidden residues $0,1,\ldots,m-1$. The start has forward distance $dq+o(q)$ to zero for $0<d<1$. Let $\tau$ be the first visit to the bank and $J$ its label starting at zero. Put $a_j=\binom{2j}j/4^j$.

For each fixed $s>0$, the joint transform satisfies

$$
\lim E[e^{-s\tau/q};J=j]=
\frac{2e^{-2sd}a_j}{1+4ma_m-e^{-2s}}.
$$

Thus the limiting number of missed turns before capture is geometric on $0,1,\ldots$ with miss parameter $(1+4ma_m)^{-1}$. The hit label is independent of the number of misses, with probabilities $a_j/(2ma_m)$. The two-site miss probability is **1/4**, not the 1/5 obtained by first taking a positive separation on the $h^2$ scale and only then collapsing the scaled gap. As $m$ grows **after** this limit the miss parameter is asymptotic to $\sqrt{\pi}/(4\sqrt m)$. These are word-model results, not frequency assertions for prime gaps.

### The microscopic term

Set $z=e^{-s/q}$, $y=e^{-2s}$ and $M=2h+1$. On the integer line let $G(u)$ be the sum over times $t\ge0$ of $z^t\Pr(S_t=u)$, starting from zero. For a fixed signed integer $u$ the admissible times and number of positive steps are

$$t=Mj+2u,\qquad k=hj+u.$$

For large $h$, $j=0$ is allowed exactly for $u\ge0$, contributing $z^{2u}a_u$. The sum over $j\ge1$ tends to **2 for every fixed u**. Indeed the terms for $u=0$ without discount are

$$2^{-Mj}\binom{Mj}{hj}
=(1+O(1/h))\sqrt{\frac{2}{\pi Mj}}\exp(-\alpha j),\qquad
\alpha=M\,D(h/M\Vert1/2)\sim1/(2M),$$

by uniform Stirling, with $D$ binary relative entropy in natural logs. Discount adds $sM/q=o(1/M)$ to $\alpha$; integral comparison gives the limit 2. For fixed $u$, the ratio to the $u=0$ summand tends uniformly to 1 over $j\ge1$: increasing $u$ by one multiplies it by $z^2(t+2)(t+1)/(4(k+1)(t-k+1))$. This proves the claim also for negative offsets. Compare the [fixed-step Green sum](https://github.com/eliottcassidy2000/each-problem/commit/093570017341cf47f8b7f554a441a2fe764f0166).

### Images and first entrance

For clarity about uniformity in $h$, the contour argument is spelled out. The [annulus estimate](https://github.com/eliottcassidy2000/each-problem/blob/657a8c2e1f91bbae82f2df78106eba664d664b1d/gilbreath/uniform-drift-one-next-scale.md) applies to $\lambda=2/z=2+O_s(1/q)$: the boundary estimates use $|\lambda-2|=o(h^{-2})$ and the two near-zero roots persist by the same scaled quadratic. Write $f(w)=e^{(h+1)w}+e^{-hw}$. On $|\Re w|\le\epsilon h^{-3/2}$ in one period there are two roots $\alpha_+\sim 2s/q,\alpha_-\sim-1/h^2$, with $f'(\alpha_\pm)\to\pm1$. The boundary integral of $|\lambda-f|^{-2}$ is $O(\sqrt h)$. In fact a polynomial bound suffices.

Extract the Laurent coefficient of $\lambda/(\lambda-f(w))$ by integration on $\Re w=0$. For $v>0$ shift right across $\alpha_+$, for $v<0$ left across $\alpha_-$. The result is

$$G(v)=\frac{\pm\lambda}{f'(\alpha_\pm)}e^{-\alpha_\pm v}+O_s(h^{1/4}\exp(-\epsilon |v|h^{-3/2})),$$

using the upper sign for positive $v$, lower for negative; the error follows by Cauchy–Schwarz. Summing over the nonzero images $v=u+jq$ of bounded $u$, the negative images vanish and positive ones contribute $2y/(1-y)+o(1)$. For forward distance $dq+o(q)$, summing all images gives $2e^{-2sd}/(1-y)+o(1)$.

Consequently the cyclic Green matrix between bank sites tends to

$$G_* = A+\frac{2}{1-y}\mathbf1\mathbf1^\top,\quad
A_{ij}=\begin{cases} a_{j-i}&j\ge i,\\0& j<i.\end{cases}$$

The strong Markov property says the start-to-bank Green row equals the first-entrance row times this matrix, exactly before passage to the limit. The row $w=\mathbf1^\top A^{-1}$ has $w_j=a_j$: the renewal convolution is $\sum_{i=0}^j a_i a_{j-i}=1$ by squaring $(1-x)^{-1/2}$. Its sum $T=2ma_m$ follows by telescoping $a_j=2(j+1)a_{j+1}-2ja_j$. The rank-one update is invertible since $1+2T/(1-y)>0$. Multiplying by its inverse gives the announced transform. Expanding in powers of $y$ identifies the joint law; the limiting total mass at $s=0$ is one.

### Comparison to equally spaced macroscopic boundary layers

For comparison take the fixed-size triangular cluster model with spacing $ah^2+o(h^2)$, $a>0$, and put $r=e^{-a}$. The same contour formula at nonzero multiples of $ah^2$ gives a lower triangular correction to the common $2/(1-y)$: diagonal 1, distance $j\ge1$ below the diagonal $-2(1-r^j)$, zero above. Thus the reversed target weights have generating function $(1-rx)/(1-(3-r)x+rx^2)$ by summing the lower triangular convolution. The miss parameter is $1/(1+2T)$ as before, with $T$ their sum through index $m-1$. Its exponential decay rate in the iterated limit is

$$\lim_{m\to\infty}-m^{-1}\log(\text{miss})=\log\left(\frac{3-r+\sqrt{(3-r)^2-4r}}2\right),$$

since the dominant root exceeds 1 and is not canceled. This contrasts with the polynomial rate for consecutive physical sites. No uniformity in jointly growing $m,h,q$ is asserted.