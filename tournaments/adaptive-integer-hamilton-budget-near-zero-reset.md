# A nearly zero pilot supplies a spare hub at every integer budget

In the [adaptive Hamilton observation problem](https://github.com/eliottcassidy2000/each-problem/commit/94ce1eb9c6ebc364652e6cf8d42dfd6cc989ca14), **the first-order advantage of adaptive over fixed queries is strictly positive exactly for $c>1$**, where the edge budget is $\lfloor cn\rfloor$, $c$ fixed positive, and the payoff is $n$ times total variation. More precisely the adaptive liminf exceeds the optimal fixed limit for each such $c$. The nonintegral comparison is the two-pilot argument. A reset on a small-score interval transfers it to *every integer* $c\ge2$, where splitting the fixed optimum unconditionally would lose.

## Fixed benchmark

Write $c=k+\delta$, $k=\lfloor c\rfloor$, $0\le\delta<1$. The optimal fixed limit is
$$\frac12 E\left|\sum_{i=1}^k (Z_i^2-1)+\delta(Z_{k+1}^2-1)\right|$$
for independent standard normals. Indeed the linked tail theorem leaves only the centered square scores divided by $2n$ in absolute expectation, up to $o(1)$. Along a subsequence let ranked exposed degrees divided by $n$ converge coordinatewise to $\alpha_i$. Each is at most one and their sum at most $c$ by counting edges incident to the top $J$ with at most $\binom J2$ duplicates. Fixed top scores are asymptotically independent normals at their respective scales after removing edges between them. The remaining normalized centered squares have combined variance at most $2\sum_{i>J}(d_i/n)^2=O_c(1/J)$ by orthogonality of distinct wedges. For finite lists the expected absolute centered sum is convex symmetric in the weights and cannot decrease on enlarging a coefficient (condition on the others and use centering and convexity). Fill to mass $c$ with spare entries and apply majorization by the saturated list. Let $J$ increase. Fixed stars to a shared exterior realize that benchmark. For $0<c\le1$ optimality even among adaptive procedures is the linked result.

In the constructions below use a fixed number of named hubs with edges only to the exterior. One time unit is $n$ queries and scores are divided by $\sqrt n$. Losing $O(1)$ edges to rounding and exclusion of other hubs is harmless. The centered exterior scores contribute $o(1)$ in $L^2$ after division by $n$: the reveal increment of their sum is a fresh sign times at most twice the fixed hub count. The limiting hubs can be represented by independent Brownian increments at the finitely many prescribed times by the ordinary CLT on preassigned disjoint edge batches. All branching boundaries have probability zero; bounded fourth moments ensure convergence of absolute expectations. Thus it suffices to compare expected absolute differences between total squared hub scores and $c$, with the common factor $1/2$ suppressed.

## Two pilots with a noninteger remaining budget

Given squared score already banked $S$, use $1+\delta$ units on two fresh hubs, $0<\delta<1$. Observe both for $\delta$ units to obtain $a,b$, then give $t=1-\delta$ to the hub of larger absolute score. Compare with always extending the first. Condition also on the absolute fresh normal $z$. Averaging its two signs, the payoff from extending $a$ is
$$\max\big(|S+a^2+b^2+t z^2-c|,\ 2|a|\sqrt t\,z\big).$$
Thus the rule never loses in this comparison and strictly wins on a set of positive probability whenever $S<c$: take $0<|a|<|b|$ small and $z$ near $\sqrt{(c-S-a^2-b^2)/t}$. This proves strict gain for noninteger $c>1$ by first filling $k-1$ hubs. Crucially the comparison permits a threshold $c$ **different from** the remaining budget.

## Integer budgets: reset only after a nearly zero score

Take $c=k\ge2$. Fill $k-2$ hubs and call their sum of squares $S$. Spend half a unit on another hub, with score $x$. The fixed baseline finishes that hub and fills one more; the conditional payoff is
$$B(x)=E|S+(x+Z/\sqrt2)^2+W^2-k|,$$
averaging over $S$ and the fresh independent normals, **not** over $x$.

Instead freeze the half-used hub, retaining $x^2$, and run the two-pilot rule with $\delta=1/2$ on two fresh hubs. Call this conditional payoff $A(x)$. At $x=0$ the nonadaptive comparator in that rule has **exactly** the law in $B(0)$, since the old hub's remaining half-unit from zero is a fresh half-unit. Therefore $\Delta=A(0)-B(0)>0$ since $S<k$ with positive probability. An event of exactly zero Gaussian score is not being used: 
$$|A(x)-A(0)|\le x^2,\qquad |B(x)-B(0)|\le x^2+2|x|/\sqrt\pi.$$
Choose any fixed $\eta>0$ with $2\eta^2+2\eta/\sqrt\pi<\Delta/2$. Reset precisely for $|x|<\eta$, otherwise keep the fixed baseline. The improvement in limiting $n\,{\rm TV}$ is at least $\Delta\Pr(|Z|<\sqrt2\eta)/4>0$. Only $k+1$ candidate hubs are required.

The argument proves a strict separation, not the optimal adaptive value for $c>1$.
