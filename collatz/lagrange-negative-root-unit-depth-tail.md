# The odd 3-unit tariff in the negative-root Syracuse tree

This improves just the **depth** part of the [omitted tree estimate](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex#L317-L356), not its separate excess truncation, and uses no computational height floor.

Let $y>1$ be a vertex at first-hit depth $k$ of the tree of odd magnitudes with parent the odd part of $3v-1$. Let $t$ be its total dyadic duration. The starting sites of the $k$ steps are distinct odd integers at least three. **All except possibly the first are prime to three** because $3v-1$ is, and division by two preserves that property. The product formula gives

$$y=2^t 3^{-k}\prod_{j=1}^k\left(1-\frac1{3y_j}\right)^{-1}
\le 2^t 3^{-k} \frac98 e^{1/9}k^{1/9}.$$

Indeed the first factor is at most $9/8$. Sort the remaining $k-1$ sites. They are drawn from $5,7,11,13,\dots$, so the $i$th is at least $3i+1$. Its log cost is at most $1/(3y_j-1)\le1/(9i+2)$. Sum with the elementary harmonic estimate (or use the empty product if $k=1$).

Put $A=(9/8)e^{1/9}$. At fixed $k,t$ there are at most half the displayed upper bound many odd starts at least three. Each contributes weight $2^{k-t}$. Thus the $5k$ durations $k<t\le6k$ cost at most $(5/2)A k^{10/9}(2/3)^k$. At larger durations the original tilt by $(5/3)^{t-6k}$ over all positive gap lists gives $[10(3/5)^6]^k<2^{-k}$. For $K\ge64$ the first bound decreases by a factor below $7/10$ at each step, so the total beyond depth $K$ is bounded by

$$\frac{25}3 A (K+1)^{10/9}(2/3)^{K+1}+2^{-K}.$$

At $K=64$ this is below $3.88\cdot10^{-9}$. For a rational check use $e^{1/9}<1.11752$ by summing the exponential through degree five and bounding the tail geometrically, and $65^{1/9}<1.5902$ by ninth powers (or retain the exact ninth root). The rate is still $2/3$; the improvement is in the polynomial factor. These are first-hit paths to the negative fixed point only, not arbitrary cycles or positive-orbit convergence.