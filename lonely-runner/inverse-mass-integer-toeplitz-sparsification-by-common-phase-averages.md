# Toeplitz negativity with an inverse-mass integer coefficient budget

Take $m\ge1$ positive integer clocks $v_i$, thresholds $0<\theta_i<1/2$, and write
$$S=\{t:\|v_i t\|>\theta_i\ \forall i\},\quad\mu=|S|>0,\quad
F=\sum_i{\bf1}_{\|v_i t\|<\theta_i}-1.$$
Use the [Toeplitz scout convention](https://github.com/eliottcassidy2000/each-problem/commit/7d50a159bdfc0d4c76d888c67da464a02975ed25). Put $q=2m+1$ and $\kappa=q^{-(m+1)}(2/q)^{2m}$.

**Theorem.** Some integer polynomial $P$ has
$$\int F|P|^2<0,\qquad \sum_j|P_j|\le2+\lfloor 2m/(\kappa\mu)\rfloor.$$
Thus support costs $O_m(1/\mu)$ with no logarithmic loss or short relation hypothesis. One can also stay in a translate of the image of the integer box $[-C_m/\mu,C_m/\mu]^m$ under the frequency map $n\mapsto n\cdot v$, replacing $2m$ by $8m$ in the budget. This does not bound physical degree independently of height.

## A simultaneous interior box by averaging lifted coordinates

Partition the good times in $[0,1)$ by the vector of integer parts $\lfloor v_i t\rfloor$ modulo $q$. A class $E$ has measure at least $\mu/q^m$. Let $l_i,h_i$ be the infimum and supremum of the corresponding fractional parts on that class. The range $R_i=h_i-l_i$ is at least $|E|$ by uniformity of the single clock. All $[l_i,h_i]$ lie inside the respective closed safe intervals.

Select two anchors in the closure of $E$ per coordinate, one at each extremum. This is legitimate by compactness since the phases stay away from integers. For variable $t\in E$ let $u$ be the arithmetic mean of $t$ and all $2m$ anchors. In every coordinate the sum of the integer parts is divisible by $q$, so the fractional part at $u$ is **exactly the mean** of the fractional parts. Thus
$$l_i+R_i/q\le\{v_i u\}\le h_i-R_i/q.$$
The image of $E$ has measure $|E|/q$. This argument does not require one connected time window of that size.

Let $\tau_i$ be the triangle of height one on $[l_i,h_i]$, centered at its midpoint, zero outside. The product $B(t)=\prod_i\tau_i(v_i t)$ vanishes off $S$, and $\int B^2\ge\kappa\mu$. Its Fourier absolute sum is at most one. Indeed a tent of half-width $a=R_i/2$ centered at zero is an interval autocorrelation with Fourier coefficients $a\,\mathrm{sinc}^2(an)$, where $\mathrm{sinc}(x)=\sin(\pi x)/(\pi x)$ and $\mathrm{sinc}(0)=1$. They are nonnegative and sum to one. Translation preserves absolute sum, product costs multiply and frequency collisions cannot increase the budget.

## Sparse integer polynomial

Symmetrize to $D=(B(t)+B(-t))/2$. Its Fourier coefficients are real with absolute sum at most one, and by nonnegativity and symmetry of $S$,
$$\int F D^2=-\int D^2\le-\kappa\mu/2.$$
Draw an atom $Y$ equal to $\operatorname{sgn}(\widehat D(j))e^{2\pi i jt}$ with probability $|\widehat D(j)|$ for each integer $j$, and zero with leftover probability. Then $EY=D$ and $|Y|^2$ is constant at most one. For $s$ independent draws,
$$E\int F\left|\sum_{j=1}^sY_j\right|^2\le sm-s(s-1)\kappa\mu/2.$$
Take $s=2+\lfloor2m/(\kappa\mu)\rfloor$. A negative realization exists. Merge repeated frequencies and shift the Laurent polynomial to nonnegative exponents; the coefficients are integers with the claimed budget.

## Optional finite frequency box

Truncate each tent at frequencies $|j|\le L$ before multiplication and symmetrization to obtain $D_L$. Truncated factors have supremum norm at most one. By Parseval and $a\ge\mu/(2q^m)$ individual $L^2$ errors are at most
$$\left(\frac{2}{3\pi^4a^2L^3}\right)^{1/2}\le 2q^m/(\mu L^{3/2}).$$
Integer clocks preserve this norm. Telescoping and symmetrizing give $\|D-D_L\|_2\le2m q^m/(\mu L^{3/2})$. Choose $L=\lceil(32m^2q^m/\kappa)^{2/3}/\mu\rceil$, making the error at most $\kappa\sqrt\mu/(16m)$. As $\|D\|_2\le\sqrt\mu$ and $\|F\|_\infty\le m$, Cauchy–Schwarz gives $\int F|D_L|^2<-\kappa\mu/8$. Apply the atom argument to $D_L$ with the enlarged budget. Its support before translation is in the indicated box image. With computable thresholds and a positive rational mass lower bound one may dovetail interval evaluation of this finite list of integer candidates until strict negativity is certified.

No claim of sharp constants, universal strict mass, or progress from measure-zero isolated points alone is implied.
