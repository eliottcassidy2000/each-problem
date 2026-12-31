# The guard stack has sharp ternary depth

Take the [complete geometric model](https://github.com/eliottcassidy2000/each-problem/commit/e2e6dd811f144094c826b689896d210cb20762c0) on distinct integer sites with nonnegative integral capacities. A guard can cover one site, or two within its radius. For a fixed feasible pair count and fixed multiset of guards used on pairs, minimize total paired length. The same proof works with a quota rather than a fixed multiset. As in the source, crossing pairs can be shortened to disjoint ones without changing the two assigned radii. Work in a resulting noncrossing minimum.

**Strengthening.** Suppose $(a,d)$ of radius $D$ encloses $(b,c)$ of radius $E$, with $a<b<c<d$. Then both $b-a$ and $d-c$ must exceed $E$. Otherwise put the inner guard on a short enough flank and the outer guard on the other flank. The sum of lengths drops by $2(c-b)$. Hence with $L=d-a$ and $l=c-b$,

$$D\ge L\ge 2(E+1)+l\ge3l+2.$$

Two different conclusions follow: $D\ge2E+3$ for **assigned radii**, and $L+1\ge3(l+1)$ for **realized lengths**. One cannot replace the latter by a factor-three assertion about the assigned radii.

Consequently the least possible maximum capacity forcing depth $h\ge1$ is
$$D_h=2\cdot3^{h-1}-1.$$
Indeed any depth-$h$ chain in a minimum has outermost length at least that much. Conversely start at two adjacent sites with a single guard of radius 1. At step $h$ adjoin one new site at distance $D_{h-1}+1$ beyond each end and a guard of radius $D_h$. The total span is $3D_{h-1}+2=D_h$. All $2h$ sites must be paired; neither extreme can use any previous guard, so the new guard must pair the two extremes. Induct. Nesting is forced in **every** cover, not just in a chosen minimum. The thresholds are $1,5,17,53,161,\ldots$.

## Consequences

* For maximum capacity $D\ge1$ the depth cap is $h=1+\lfloor\log_3((D+1)/2)\rfloor$. At $D=0$ no pair is possible. For a periodic survivor bank with $b$ distinct usable radii and phase period $W$, the [age automaton](https://github.com/eliottcassidy2000/each-problem/commit/60ef14b3bd11df5b9020520b0d6798ebc6ed4bd9) may discard every stack longer than $h$, and every adjacent stack pair violating $D_{\rm outer}\ge 2D_{\rm inner}+3$. A valid state bound is $W\sum_{j\le\min(b,h)}\binom bj(D+1)^j$, before discarding the bad radius pairs. This bounds phase/age states, not the number of consumed-quota vectors. It can replace the original size in the [resource-minor period bound](https://github.com/eliottcassidy2000/each-problem/commit/eecebd508504ae27f020c3c8d3ce3ee5a770ee7f).
* For $h$ stacked pairs the innermost sites of any chain force at least $2(h-1)$ flanks each longer than the innermost span. If the integer wheel has known minimum spacing $g$ one can use $\min L\ge g$ and round each flank upward to a feasible distance. No claim that every periodic wheel attains the unrestricted extremum.
* There is a literal boundary recurrence common to this extremal construction and the abstract affine move on odd labels $x\mapsto3x+2$: each extremal span increases by exactly the two new flanks of length $x+1$. This is **not** a Collatz orbit implication. For a square-sum shortcut an edge at the shorter flank need not exist at all; the same proof does not control the physical ternary parse depth on sparse graphs.