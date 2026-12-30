# Two Gaussian transitions for the 7/4 subset count

At width $2^k$ the count sees the density of visits to one. At width
$2^{8k}$ a second, purely finite-parity effect erases it. The latter
estimate below is independent of any assertion on infinite trajectories.

## Statement and inputs

Take positive integers $k,m$. For each
$0=a_1<\cdots<a_{4k+1}=h\le24k$ form the least nonnegative residue
$$
 b=\left[-\sum_{j=1}^{4k+1}2^{a_j}3^{-j}\right]_{2^{h+1}}.
$$
Let $Q_{k,m}$ be the number of these subsets with
$\lfloor 2^{h-7k}\rfloor<b\le\lfloor 2^{h-7k}\rfloor+2m$.
Write $X=2m$, $v=\log_2 X$, $\theta=\log_2 3$,
$R=4/3$, $\beta=\log_2 R$, $\gamma=\beta/2$, and $\Phi$ for the
standard normal CDF.

**Finite theorem.** Uniformly for $v\ge 5k$, with no upper cutoff on $m$,
$$
 \frac{Q_{k,m}}m=\Phi\left(\frac{8k-v}{\sqrt v}\right)+O(k^{-1/2}).
 \tag{1}
$$
The same holds replacing 5 by any fixed constant greater than $2/\beta$,
with an implied constant depending on the choice.

**Full profile, conditional on the stated Plasma inputs.**
Let $\rho$ be the natural density of starts reaching one. For
$k\to\infty$, $m\to\infty$, put
$$
 F(k,m)=\Phi\left(\frac{8k-v}{\sqrt v}\right)
 -\rho\,\Phi\left((k-v)\sqrt{\gamma/v}\right).
 \tag{2}
$$
Then $Q_{k,m}/m\ge F(k,m)-o(1)$ always. For every integer
$M(k)\to\infty$ and every $\varepsilon>0$ the set of $k$ with
$$
 \sup_{m\ge M(k)} |Q_{k,m}/m-F(k,m)|>\varepsilon
$$
has upper Banach density zero (its fraction in intervals of length $H$
goes to zero uniformly in their initial position). This is not a claim
of ordinary convergence for every width sequence.

The sources are pinned at Plasma 356812b5:
[L13866 §§1,2,6](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13866_two_minima_and_two_means_of_a_subset_count/_proof.md)
for the integer test, density, positivity, the uniform product lower
bound and compact null product closure, and
[L14131](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14131_joint_landing_time_and_label/_index.md)
for the uniform first-hit CLT. We use those claims as hypotheses in
(2), not as independently verified theorems. In particular the
fixed or linear widths of the source's integer test are not the
exponential transitions here. Equation (1) is proved from scratch below.

## What happens when the interval outgrows the modulus?

Use the shortcut $T(x)=x/2$ for even $x$, $(3x+1)/2$ for odd $x$.
For a positive odd $x$, let $h(x)$ be the date of the $(4k+1)$st
odd site, starting at date zero. Put $U_x=2^{7k-h(x)}x$.
Parity strings of length $h+1$ correspond bijectively to input residues
modulo $2^{h+1}$: adding $2^i$ leaves the earlier bits unchanged and
shifts the date-$i$ site by an odd number $3^j$ where $j$ counts
earlier odd departures. Iterating the affine map gives exactly the
residue $b$ above. Thus we count **least representatives**:
$$
 h=h(x)\le24k,\quad x<2^{h+1},\qquad
 (1-X/x)U_x\le1<U_x. \tag{3}
$$
Indeed the interval with floor signs is equivalent to
$2^{h-7k}<x\le 2^{h-7k}+X$ for integral $x$.

Put $L=\lfloor v\rfloor$. All words with $h<L$ together contribute at most
$\sum_{h=4k}^{L-1}\binom{h-1}{4k-1}=\binom{L-1}{4k}$,
zero if $L\le4k$. This is $O(m/\sqrt k)$ by the maximum binomial mass.
For $h\ge L$ and $x\le X$, the least-representative condition is automatic.
So, up to this error, the count from $x\le X$ is just the number of odd
inputs with $L\le h(x)\le24k$ and $U_x>1$. For all odd starts,
$h(x)\le8k+\log_2 x$, since each odd return has growth numerator
$3y+1\le4y$ and the end site is at least one.

Here is the raw parity estimate, uniformly as $v\to\infty$:
$$
 \frac1m\#\{x\le X:x\ \mathrm{odd},\ h(x)\ge L\}
 =\Phi((8k-v)/\sqrt v)+O(v^{-1/2}). \tag{4}
$$
The event is at most $4k$ odd sites among the first $L$ dates.
Split $[1,X]$ by the binary expansion of $X$ into blocks of distinct
sizes $2^{L-i}$. Each has odd-start weight at most $2^{-i}$ since
$X$ is even. For $i\le L/2$, the first $L-i$ bits have odd count
$1+\operatorname{Bin}(L-i-1,1/2)$, leaving between zero and $i$
additional ones. The two binomial CDF bounds differ from the displayed
normal by $O((i+1)/\sqrt L)$ via Berry–Esseen and the boundedness
of the normal density and its product with the argument (to change
scale uniformly). Sum these bounds; the remaining weight is exponentially
small. This argument does not require independence of the last $i$ bits.

## A uniform bound for false inclusions and omissions at high width

Write $S$ for the odd part of $3x+1$ on odd inputs. If $S^{4k}x\ne1$,
all departures before that date are at least three. Multiplying the
growth quotients gives
$$
 U_x^{-1}\le ((10/3)^4/128)^k=(625/648)^k.
$$
Thus no such $x\le X$ fails the $U_x$ test; among $x>X$ only the strip
$x\le X/(1-(625/648)^k)$ can contribute, at cost $O(X(625/648)^k+1)$.

Otherwise let $j\le4k$ be the number of odd departures before the first
hit of one, at time $t_1$. Since one repeats every two shortcut steps,
$$
 h=t_1+2(4k-j),\qquad
 U_x=2^{-k}R^j D(x),\qquad
 D(x)=3^jx\,2^{-t_1}=\prod_{y}\frac{3y}{3y+1}, \tag{5}
$$
where $y$ runs through the odd departures strictly before that hit.
These $y$ are distinct, so $-\log_2 D=O(\log(k+2))$ just by the
harmonic sum. If $U_x\le1$ or if $x>(1+1/k)X$ passes (3), then
$U_x\le k+1$, hence $j\le k/\beta+O(\log(k+2))$.

Suppose $v\ge c k$, $c>2/\beta$, and first take $L\le24k$.
Choose $0<\delta<c-2/\beta$ and $B=L-\lfloor\delta k\rfloor$.
Discard $x<2^B$ at exponentially small relative cost. For $x\ge2^B$,
$t_1\ge\log_2 x\ge B$ since no step shrinks by more than a factor two.
Thus the first $B$ bits of each exceptional start contain at most
$k/\beta+O(\log(k+2))$ ones, below their fair mean by a linear amount.
In **any** interval of $X$ consecutive integers these words cost
$O_c(X e^{-\eta_c k})$ for some $\eta_c>0$, by the parity bijection on
complete blocks of $2^B$ and domination of the last partial block by
one full block. Use this once on $[1,X]$, and once per possible $h$
on the translated interval in (3). There are only $24k+1$ dates, and
the discarded near strip $X<x\le(1+1/k)X$ costs $O(X/k)$ in total
since $h(x)$ is unique.

For $v\le16k$ the upper date limit on $x\le X$ is automatic. For
$v>16k$ the entire $h\ge L$ probability in (4) is already $O(k^{-1/2})$.
If $L>24k$ only the short-word bound is needed. This proves (1),
including the asserted choice of $c$. No global Collatz input was used.

## Lower transition from the first-hit law

Now $v<5k$, $m\to\infty$. The upper date cutoff on $x\le X$ is automatic
and the fraction with $h<L$ tends to zero by (4).
On visitors to one, allow $j$ in (5) to denote the full first-hit
odd count even if $j>4k$; then only the formulas for $D$ apply in that
latter case. The Plasma lower bound $D\ge b_0>0$ and (5) show that for
$x\le X$ the rejected visitors are exactly those with $\beta j\le k$
up to a bounded-width strip in $\beta j$ about $k$. Indeed those with
$j>4k$ pass, and $4\beta>1$. Nonvisitors pass as well, subject to
the already estimated date and representative conditions.

For all starts (even as well), on the visitor event $V$,
$t_1=\theta j+\log_2 x-\log_2 D$. Under uniform sampling through $X$,
$\log_2 x-v$ is tight. Since $\gamma=1-\theta/2$ and $\beta=2\gamma$,
$$
 \frac{\beta j-v}{\sqrt{v/\gamma}}
 =\frac{t_1-v/\gamma}{(\theta/(2\gamma))\sqrt{v/\gamma}}+o_P(1)
 \quad\text{on }V .
$$
The first-hit CLT therefore gives a visitor subdistribution
$\rho\Phi(s)+o(1)$ for the left side uniformly in threshold $s$.
Subtract the even starts $x=2y$, for which $j$ and visitation are
unchanged. Replacing $v$ by $v-1$ there changes the normal CDF by
$o(1)$ uniformly. This gives the same subdistribution normalized by
$m$ on odd starts. In particular any bounded-width strip in $\beta j$
costs $o(m)$ uniformly in its location. This proves (2) for the count
from $x\le X$, with ordinary $o(1)$, and proves the stated lower bound.

For the excess, the non-one strip was bounded above. On the one branch
fix $A>2$ and $0<\epsilon<1$. The range $X<x\le(1+\epsilon)X$
costs at most $\epsilon X+1$. Up to $AX$ beyond that strip we need
$1<U_x\le 1+1/\epsilon$, hence a bounded-width strip in $\beta j-k$
by (5). The same CLT through $AX$ makes this $o_{A,\epsilon}(m)$.
Let $\epsilon$ tend to zero.

Finally for $x>AX$ a contribution requires
$1<U_x\le(1-1/A)^{-1}$. By (5) the distance on the circle of
$k/\beta\bmod 1$ from
$$
 K=\{ \log_R D\bmod1 : D\in\overline{D(V)} \}
$$
is at most $-\log_R(1-1/A)$. The supplied product closure and
$b_0>0$ make $K$ compact null. Cover $K$ by finitely many open arcs
of arbitrarily small total length and then fix $A$ large enough that
this neighborhood lies in the cover. The phase $k/\beta$ is an irrational
rotation, uniformly distributed over consecutive blocks independently
of the starting index (bound each nonconstant Fourier sum by a geometric
sum). Thus the upper Banach density of exceptions is arbitrarily small.
The cover is independent of $m$, and for fixed $A,\epsilon$ all preceding
errors are uniform for $m\ge M(k)$: otherwise take a violating sequence.
This proves the simultaneous assertion.

## Consequences and a sampling caveat

* If $v=k+\lambda\sqrt{k}+o(\sqrt{k})$, the lower limit and the
  typical value are $1-\rho+\rho\Phi(\lambda\sqrt\gamma)$.
  At the center this is $1-\rho/2$. With the source's positive density
  for any nonempty invariant set, a lower limit of $1/2$ here is
  equivalent to Collatz, not a proof of it.
* If $v=8k+\lambda\sqrt{8k}+o(\sqrt{k})$, the ordinary limit is
  $\Phi(-\lambda)$, hence $1/2$ at the center **regardless** of
  the fate of any orbit. The two half tests are not interchangeable.
* At the first center one can restrict the lower limit to any index set
  of positive upper Banach density. In contrast, a ratio-one ladder alone
  need not avoid the exceptional phase neighborhoods. Indeed $0\in K$
  from $x=1$. For each $j$ the visits to the arc of radius $1/j$ about
  zero have bounded gaps $G_j$ by minimality. In successive ranges
  $[N_j,N_{j+1})$ retain just these visits, with $N_j>j(G_j+G_{j+1})$
  and $N_{j+1}>2N_j$. The successive ratios tend to one yet the phases
  tend to zero. This shows the limit of the phase exclusion argument;
  it does not assert actual spikes on that ladder.
