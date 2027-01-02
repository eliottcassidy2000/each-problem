# The critical-density interval cutoff is linear in inverse width

Let $s\ge2$ and $v_1,\ldots,v_s$ be **distinct positive reals**, running from a shared zero phase. Every open time interval of length at least
$$ B=\sum_{i=1}^s 1/v_i $$
contains a nonempty open interval on which $\|v_it\|>1/(2s)$ for every $i$. In particular for seven speeds and clearance $1/14$, interval length $b$ and least speed $w$, **$wb\ge7$ suffices**. Compare the [subcritical recursion](https://github.com/eliottcassidy2000/each-problem/commit/e88127427fd37449483117efc54e2d12571f5d8f) and the [first-harmonic bound](https://github.com/eliottcassidy2000/each-problem/commit/ce7e6a77d238930a4e4a080f74e4203bcf485f84). The improvement uses no frequency separation, integrality or compactness.

## Equalize all clocks exactly

Take a subinterval $(a,a+B)$ of the given interval. Set $T=a+\sum_i U_i$ with independent $U_i$ uniform on $[0,1/v_i]$. The law gives positive mass to every interior open subinterval and no mass to endpoints. Each $v_i T$ modulo one is exactly uniform by conditioning on the other summands. This is marginal uniformity, not independence of the phases.

Let $C$ count closed dangers $\|v_it\|\le1/(2s)$. Then $\mathbb E C(T)=1$. If there is no strict witness, $C\ge1$ throughout the interval, hence no two danger interiors can overlap there, since that would give strictly positive excess. So the dangers would have to tile the interval.

## The fastest clock cannot hand off twice to the same slower one at short spacing

Let $v=\max v_i$. Since $vB>s$, there are $s$ consecutive fastest right endpoints $t_j=(j+1/(2s))/v$ in the open interval. At each such endpoint another clock $u<v$ must start a danger interval exactly there: finitely many teeth meet a bounded interval, and any tooth extending to the right but beginning earlier gives interior overlap. The next tooth of the fastest clock cannot start there.

Two of these $s$ endpoints therefore hand off to the same slower clock. Let their index difference be $d\in\{1,\ldots,s-1\}$. Their distance is both $d/v$ and $e/u$ for some positive integer $e<d$. Thus $u/v=e/d$. At the first handoff, for integers $j,k$,
$$e(2sj+1)=d(2sk-1).$$
This forces $2s\mid e+d$, impossible since $0<e+d<2s$. It proves existence, and continuity gives a strict interval.

The shared origin is essential: independently shifted clocks of equal speed can tile by equally spaced phases. The inverse-width exponent is necessary even for distinct integer speeds, since the slowest danger alone covers an interval of length $1/(sw)$ near zero. No optimal constant is claimed.

For seven replacements of the thirteen-speed progression this gives a finite first cutoff $\lfloor7/b\rfloor$ on each six-clock core, followed by the previous six-to-one recursion. A finite reduction by itself is not the residual computation. At eight remaining speeds the expectation at threshold $1/14$ exceeds one, so this proof no longer applies.
