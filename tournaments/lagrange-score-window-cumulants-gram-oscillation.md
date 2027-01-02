# Symmetric score windows: every macroscopic width has negative connected cumulants

In a uniform labelled tournament of order n put $\ell=n-1$ and $I_v=1_{\{a\le d^+(v)\le\ell-a\}}$, where $1\le a=a_n\le\lfloor\ell/2\rfloor$. Write $J_v=1-I_v$, $q_n=\Pr(J_v=1)$ and $\kappa_k$ for the joint cumulant at k **distinct** vertices. The [minimal-score calculation](https://github.com/eliottcassidy2000/each-problem/commit/3dc0509cc0c2cab74a27c76ac0e4d84aafbfb9ed) gives strictly positive cumulants for $k\ge3$ at the narrowest nonempty window. A failure of local Walsh sign alignment for wider windows would not by itself prove a negative global sum.

**Theorem.** Suppose $a_n/\ell\to c\in[0,1/2)$. Put $u=(1-2c)^2$. For fixed $k\ge2$,
$$
\kappa_k(I)/q_n^k\longrightarrow K_k(u)= k![x^k]\log G_u(-x),
$$
where
$$G_u(x)=\sum_{i,j\ge0}\frac{(x/2)^{i+j}}{i!j!}(1-u)^{\binom i2+\binom j2}(1+u)^{ij}.$$
For each $0<u\le1$, **both strict signs of $K_k(u)$ occur on sets of k of positive lower density**. In particular for any prescribed number of negative and positive orders they all occur together for every sufficiently large n along the given sequence. This is an iterated limit, not a density claim for orders growing with n.

If the centered half-width $(\ell-2a_n)/\ell$ stays above any fixed $\delta>0$, some negative cumulant occurs at order bounded solely in terms of $\delta$, for all sufficiently large n. On the other hand if that fraction tends to zero, each fixed order $k\ge3$ is eventually strictly positive. This dichotomy leaves the moving first-negative order for sublinear windows open.

## 1. Two tails, shared edges

Condition a single vertex to lie in the low tail $d^+<a$. Its fraction of outward arcs converges in probability to c. For $c=0$ this is immediate; otherwise successive ratios of binomial coefficients going down from $a-1$ are bounded above by a fixed number less than one, so the downward overshoot is tight. Conditional on the score, finitely many specified outward signs are sampled without replacement. Thus in the limit these signs have independent biases of mean $-(1-2c)$, and the high tail reverses that mean.

Here is how to use that calculation without treating the physical shared arcs as independent samples. Prescribe one of the two tails at each of k sites by signs $\sigma_v=\pm1$. Condition first on the internal tournament. All remaining incident stars use disjoint edges. By Bayes, the ratio of a tail probability given its internal star to the unconditional one-tail probability tends to
$$\prod_{w\ne v}(1+\sigma_v\sqrt u\,X_{vw}),$$
where $X_{vw}=1$ for $v\to w$ and $-1$ otherwise. This ratio uses only finitely many internal signs. Multiply the ratios and average over each actual internal edge, using $X_{wv}=-X_{vw}$. Each edge supplies precisely $1-u\sigma_v\sigma_w$. Thus
$$
M_k:=\lim \Pr(J_1=\cdots=J_k=1)/q_n^k
=2^{-k}\sum_{\sigma\in\{\pm1\}^k}\prod_{v<w}(1-u\sigma_v\sigma_w).
$$
Group by the two sign counts to obtain the displayed exponential series. Partition inversion and complementation give the cumulant formula. Equivalently $K_k(u)=(-1)^k\sum_F(-u)^{|E(F)|}$ over connected, simple, even-degree graphs F on k marked vertices.

## 2. The real-zero obstruction and sign oscillation

For $u=1$ one gets $G_1(x)=1+x+x^2/2$. For $0<u<1$, with $i+j=m$, the edge factor is bounded above by
$$(1-u^2)^{m^2/4}(1-u)^{-m/2},$$
since $ij\le m^2/4$. Hence G is entire with $\log\max_{|x|=R}|G(x)|=O_u(1+\log^2(2+R))$ by completing a square in the sum over m.

The crucial point is **strict positivity on the whole real line**. Set $b_i=(x/2)^i(1-u)^{\binom i2}/i!$ and $t=\log(1+u)$. For real x,
$$G_u(x)=\sum_{i,j} b_i b_j e^{tij}
=\sum_{r\ge0}\frac{t^r}{r!}\left(\sum_i i^r b_i\right)^2.$$
All interchanges are absolute by the preceding estimate at $|x|$. If this vanished, the entire function $\sum_{m\ge0} b_m e^{ms}$ would have every derivative zero at zero, but tends to one as real $s\to-\infty$.

G must have a complex zero. Otherwise take an entire logarithm g with $g(0)=0$. Its real part has mean zero and the above upper bound on each circle, hence its mean absolute value is at most twice that bound. Each nonconstant Taylor coefficient of g is then zero by taking the corresponding Fourier coefficient of its real part and sending the radius to infinity. This contradicts $G'(0)=1$.

Let the closest zeros of $G_u(-x)$ be $R e^{i\theta_j}$ with multiplicities $m_j$. They are all nonreal. Removing their linear factors leaves a nonvanishing function in a strictly larger disk. Expand its analytic logarithm there to get
$$\frac{R^k K_k(u)}{(k-1)!}=-\sum_j m_j e^{-ik\theta_j}+o(1).$$
The sum is real, bounded, has Cesàro mean zero, and its mean square tends to $\sum_j m_j^2>0$ by geometric sums over distinct arguments. Its absolute value therefore has positive lower mean. Each of the positive and negative parts has positive lower mean, so each sign occurs bounded away from zero on a set of positive lower density. This proves the assertion. Compactness of $u\in[\delta^2,1]$ and continuity of each polynomial give the bounded-order statement, or argue by a convergent subsequence of counterexamples.

## 3. Why sublinear windows behave differently at fixed order

Write $s=2d^+-\ell$ and $b=\ell-2a$. The one-star Fourier coefficient $w_d$ for a specified set of d even, positive, distinct incident edges equals
$$w_d=-\Pr(\mathrm{Bin}(\ell-1,1/2)=a-1)\,
 \frac{[x^{d-1}](1-x^2)^{a-1}(1+x)^{b+1}}{\binom{\ell-1}{d-1}}.$$
Indeed difference one selected outward sign; only the two boundary slices remain. They are reversals with opposite odd products. In particular $w_2<0$. If $b=o(\ell)$ then for every fixed $r\ge2$,
$$ |w_{2r}/w_2|=O_r\big((\ell^{-1}+((b+1)/\ell)^2)^{r-1}\big)=o(1).$$
This follows by expanding the numerator: the term taking i quadratic powers is $O_r(\ell^i(b+1)^{2r-1-2i})$, $0\le i\le r-1$. In the connected Walsh expansion each vertex contributes one coefficient and each edge a minus sign. The only connected even graphs with all degrees two are the labelled cycles. All other terms lose at least one vanishing ratio. Thus
$$\kappa_k(I)=\left((k-1)!/2+o(1)\right)|w_2|^k\quad(k\ge3\ \text{fixed}).$$

## 4. The first seven orders

$K_2=0,\ K_3=u^3,\ K_4=3u^4,\ K_5=u^5(12-15u+10u^2-u^5)$ and $K_6=15u^6(2-u)(1-u)^3(u^2+u+2)$. For $0<u<1$, seven is the first negative order whenever $u>u_7$, with
$$0.348503<u_7<0.348504.$$
Indeed for $P=K_7/u^7$ the coefficients of $(1+t)^{14}P(t/(1+t))$ in increasing order are

```
360,3150,11865,22890,14301,-41580,-137865,-218355,-227150,-166635,-87570,-32550,-8190,-1260,-90
```
There is one positive root by Descartes and endpoint signs. At $u=1$ this gives $K_7=-90$ but $K_6=0$, so a vanishing limit at six needs separate finite analysis.

Exact polynomial replay:

```python
import sympy as s
from math import comb
u=s.symbols("u")
def choose(j):return j*(j-1)//2
C=[0];M=[1]
for j in range(1,8):
 M.append(s.expand(sum(comb(j,i)*(1-u)**(choose(i)+choose(j-i))*(1+u)**(i*(j-i)) for i in range(j+1))/s.Integer(2)**j))
 C.append(s.expand(M[j]-sum(comb(j-1,i-1)*C[i]*M[j-i] for i in range(1,j))))
t=s.Symbol('t')
P=s.cancel(-C[7]/u**7)
print(s.Poly(s.cancel((1+t)**14*P.subs(u,t/(1+t))),t).all_coeffs()[::-1])
assert P.subs(u,s.Rational(348503,10**6))>0>P.subs(u,s.Rational(348504,10**6))
```
