# Four outputs are necessary and sufficient for both Walsh information rates and the overlap exponent

Use the [two cut laws](https://github.com/eliottcassidy2000/each-problem/commit/bc0c119e516579dc32fb38f75e580cea744d95dc). On weak compositions of $k$ into $g$ parts let $P$ be uniform, $Q$ its tilt by $2^r$ for $r$ nonempty parts. Set $m=\min(g,k)$, $M=\max(g,k)$, $D=m-r$, $\mu=m^2/M$. Assume $m/M\to0$ and $\mu\to\infty$. Use natural logs.

**Claim.** To keep the limits of both directed KL divergences divided by $\mu$ and of $-\log(1-\mathrm{TV})/\mu$ simultaneously requires at least four output symbols, even allowing randomized channels on the entire composition. Four ordered bins of $D$ suffice, keeping TV exactly. By contrast three outputs suffice for just the two KL rates but then the overlap exponent is necessarily zero. Here a channel must be identical under both laws.

## The three rates

For $x>0$ let $I_b(x)=x\log(x/b)-x+b$. Under $P,Q$ respectively use $b=1,1/2$. The ratio of successive unnormalized masses at $d+1,d$ is
$$b\frac{(m-d)(m-1-d)}{(M-m+d+1)(d+1)}.$$
For $d\le A\mu$ and fixed $A$ it equals $(b+o(1))\mu/(d+1)$ uniformly. With weight at zero one, the normalizer has log $b\mu+o(\mu)$ by the upper Poisson comparison (the ratio at zero times $1/(d+1)$) and the term at $\lfloor b\mu\rfloor$. Thus the mass at $\lfloor x\mu\rfloor$ is $\exp(-\mu I_b(x)+o(\mu))$. The same exponent holds for the tail away from $b$ by the monotone ratio bound. Also $D/\mu\to b$ in mean, by concentration and the upper Poisson comparison (or differentiating the limiting log mgf by convexity).

The log likelihood $\log(P/Q)=D\log2-\mu/2+o(\mu)$ is exact up to a constant independent of $D$. Thus the two KL rates are
$$A=I_{1/2}(1)=\log2-1/2,\qquad B=I_1(1/2)=(1-\log2)/2.$$
The TV test splits at $D/\mu=c+o(1)$ with $c=1/(2\log2)$, giving overlap exponent $I_1(c)=I_{1/2}(c)>0$.

## Four bins

Isolate $D/\mu\le1/2+\epsilon$ and $D/\mu\ge1-\epsilon$ for a sufficiently slowly vanishing $\epsilon>0$; split the middle by the exact likelihood threshold. The extreme bins have respective typical masses tending to one under $Q,P$. Their opposite masses have exponents $B,A$ by sandwiching with fixed threshold tails. Binary projection onto each extreme therefore already gives the corresponding KL rate, and data processing supplies the upper bound. The middle split keeps every bin on one side of the likelihood crossing, so TV is unchanged. Dropping that split retains the two KL rates.

## Why three bins fail, even without a threshold restriction

Suppose a fixed alphabet channel retains both KL rates. Take a subsequence with convergent output probabilities under both laws. Every output $j$ of positive limiting $P$-mass must have $Q_j=\exp(-\mu A+o(\mu))$, and conversely every positive limiting $Q$-mass requires $P_j=\exp(-\mu B+o(\mu))$.

Indeed on a set of $P$-probability tending to one, the input log likelihood divided by $\mu$ is within any fixed tolerance of $A$, giving the upper bound $A$ on each such output exponent. Outputs of vanishing $P$-mass cannot compensate for a shortfall: by conditional Jensen their positive KL contributions divided by $\mu$ are bounded by the expectation of the positive normalized input log likelihood on those outputs, which vanishes by uniform integrability from the mean convergence above. Negative terms are bounded below by $-1/e$ before normalization. Hence equality of the average forces all positive-mass outputs to attain the upper bound. The reverse argument uses $Q$ and $B$.

The two types of typical outputs are disjoint. At any fixed $1/2<x<1$ the count atom $\lfloor x\mu\rfloor$ has both exponents strictly smaller than $A$ under $Q$ and $B$ under $P$, respectively. Its conditional output distribution is common to both laws. It must therefore send all but an exponentially small fraction to outputs atypical under **both** laws. With at most three symbols there is at most one such output. It receives essentially the whole atom for every fixed interior $x$. Taking $x$ arbitrarily close to 1 gives zero exponent for this output under $P$; taking it arbitrarily close to $1/2$ gives zero under $Q$. Its contribution to the overlap already has exponent zero. This applies along every convergent subsequence, proving necessity.

Contrast the [Collatz count-only encoder](https://github.com/eliottcassidy2000/math/commit/bfc1b73d9701a5c0eb946608ec34b6c1e32f85ae): there the future word is also observed but the encoder cannot use it. Here the count is itself sufficient. This is a cut-placement statement, not a claim on the full planted tournament law.
