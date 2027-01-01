# A locally computable inverse-clock potential with summable worst-edge error

**Result.** On either fixed odd Syracuse rail $T_\sigma(u)=\mathrm{oddpart}(3u+\sigma)$, $\sigma\in\{1,-1\}$, there is an explicit nonnegative function $H$ on positive odd ternary units such that
$$
 \sum_{b\ge B}\sup_{u:T_\sigma(u)=b}
 \left(\left|\log(1+\sigma/(3u))\right|+H(u)-H(b)\right)_+
 \ \ll B^{-\gamma},\qquad B\ge3.
$$
Both $b,u$ run over positive odd ternary units. Here $\gamma=-\log_3((3^{1/3}/(2^{4/3}-1))^{3/4})=0.035774\ldots$ and $H(b)\le b^{-\log_3 2}$ for $b\ge3$. Each value of $H$ needs only a finite residue recursion up to the height of its own label. In particular the estimate is simultaneous over arbitrary choices of one outgoing inverse edge per source. No stochastic assumption on paths or bound on their length.

This extends the [height-adaptive chronological transfer and the collaboration's finite Bellman increment argument](https://github.com/eliottcassidy2000/each-problem/commit/c23e8fbf0b1db0c97731fe9761de5bef81eeabe6). The change is **local depth at every vertex**, not one depth for an entire history. The cost of a jump across many depth levels is controlled by counting its source once per crossed level and using the single-valued forward map. Compare [labelled stopped-box Hölder transport](https://github.com/eliottcassidy2000/math/commit/09fb31ce3f6bc6246d4e8c693b6b8c431c5cfaca).

This is not a priority claim about reciprocal summability on one orbit. Power-saving orbit sparsity also implies that conclusion by dyadic shells; compare the separate [interval compression approach, abstract and orbit discussion](https://rstation.ai/problems/collatz/papers/28/v2). No orbit sparsity theorem is needed here. The point is a local certificate summable across the **whole** source graph.

## Finite rows

For each fixed sign use $p_1=0$ and, on units modulo $3^{j+1}$, set
$$
 p_{j+1}(b)=\max_{l\ge1}\frac{1+3p_j(u)}{2^l},
 \qquad u=(2^l b-\sigma)/3
$$
over integral unit successors, evaluated modulo $3^j$. A suitable parity gives integrality, and successive advances by two in $l$ cycle the three lifts mod 9, so there are choices. One multiplicative period modulo $3^{j+1}$ suffices. Write $D_j=p_{j+1}-p_j$ with periodic lifting. Monotonicity gives $D_j\ge0$ and $1+\max p_j\le (3/2)^{j-1}$.

Use normalized counting on the unit rows. For fixed $l$ each output unit has exactly one input row by $2^lb=3u+\sigma$ modulo $3^{j+1}$. Thus precisely a third of the inputs contribute. Bounding a difference of maxima by a maximum of differences and then its $s$-power by a sum, for $s=4/3$,
$$
 \|D_{j+1}\|_s^s\le\frac{3^{s-1}}{2^s-1}\|D_j\|_s^s,\qquad
 \|D_j\|_s\ll\kappa^j,\qquad
 \kappa=3^{-\gamma}<1.
$$
This uses normalized residue frequencies only, not frequencies of actual edge selections.

## Cross-depth charge

Write $h(b)=\max(1,\lfloor\log_3 b\rfloor)$, $H(b)=p_{h(b)}(b)/b$, and set $j=h(b)$ on the current edge. First freeze depth $j$ at both ends. Since $2^l b=3u+\sigma$,
$$
 |\log(1+\sigma/(3u))|+p_j(u)/u-H(b)
 \le D_j(b)/b+O((1+\max p_j)/u^2).
$$
For plus, use $\log(1+1/(3u))\le1/(3u)$ and compare the denominator $3u$ with $3u+1$. For minus use $-\log(1-1/(3u))\le1/(3u-1)$, so even the error may be dropped. As $u\ge b/2$, all errors over $b\ge B$ sum to $O(B^{-\log_3 2})$. On $3^j\le b<3^{j+1}$ the first charge sums to $O(\kappa^j)$ by one complete residue table and Hölder.

Changing the destination depth costs nothing extra if $h(u)\le j$. Otherwise the added cost is exactly
$$
 \sum_{j\le i<h(u)}D_i(u)/u.
$$
Choose an arbitrary edge for each source in any finite set above the threshold. At level $i$, each charged edge crosses $b<M\le u$ with $M=3^{i+1}$. There are at most $M$ such sources and **their targets are distinct**, since $u$ determines $b$ by the forward odd map. Extend $D_i$ by zero on multiples of three. The whole level therefore costs at most
$$
 M^{1-1/s}\left(\sum_{u\ge M}D_i(u)^s/u^s\right)^{1/s}
 \le M^{1-1/s}\left(\zeta(s) M^{1-s}\|D_i\|_s^s\right)^{1/s}
 \ll\kappa^i .
$$
Indeed each block $[aM,(a+1)M)$ contributes a complete period against the majorant $(aM)^{-s}$. All charges begin at $i\ge\lfloor\log_3 B\rfloor$. Summing both geometric series gives the claimed estimate, independently of the chosen edges. Select only sources with positive supremum and approximate each separately on a finite set, then exhaust. A long jump is not free, but it cannot cause a factor depending on the length of the path.

## Physical consequences and limits

For a simple inverse path with all sources at least $B$, the potentials telescope at cost at most $H(b_{\rm first})$. For an arbitrary finite selection with distinct sources the additional charge is at most the sum of $H$ at path starts (cancel every internal incidence and every cycle). In particular any disjoint collection of cycles above $B$ shares one total error budget, not one per component. Repeating the same cycle is **not** covered.

For plus, in the [shifted first-hit product](https://github.com/eliottcassidy2000/each-problem/commit/b4b2871fe009901086eb74e61a214e4de1c59828) take $B=Y-1$. Each middle odd input $w$ has $2w=3u+1$ and comes from some preceding odd root $b$ by doubling. Both roots are ternary units because another odd inverse remains possible. Its factor $2w/(2w-1)=1+1/(3u)$. Thus the middle product is $1+O(B^{-\gamma})$ **uniformly in the odd budget**, including arbitrarily long loop-free histories. Keep the literal first and last factors separately (only once for a single odd step). They too differ from one by $O(1/B)$. For $B=2$ the middle odd units are at least 5, so the same estimate with an absolute constant suffices. This removes length dependence from the surcharge, not from the [conductor search](https://github.com/eliottcassidy2000/each-problem/commit/10899c9644e4cc067b9905d802b5e598de3af975). It does not prove descent, preclude exceptional cycles, or imply the Collatz conjecture.
