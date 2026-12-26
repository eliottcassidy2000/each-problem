# Two parity registers for a marked two-rise chain

2026-12-26. This adds length-two bounds to the one-step marked-cap optimization. It is exact for the scalar chain relaxation, not for the orbit or fixed-width cycle enumeration.

Let a cyclic chain of length m have named caps C_i and uniform bounds x_(i+1)<=f(x_i), x_(i+2)<=g(x_i), with f,g nondecreasing and inflationary on the working lattice. An upper-bound table may be enlarged to meet these requirements; the identity floor and a running maximum suffice. Let b be the largest feasible capped chain with no new marks, computed by bound propagation or paths. Place j marks with x_i<=u at each.

For d>=0 let H_0=u, H_1=f(u), and H_d=min(f(H_(d-1)),g(H_(d-2))). This is the smallest upper bound conveyed by any forward walk of total length d, since monotone maps commute with finite minima. A walk of length d+2 gives a walk of length d by dropping a length-two move if present, otherwise dropping two length-one moves. The retained maps can only produce a smaller value, so H_(d+2)>=H_d. This uses uniformity, not commutation of f and g.

On the unrolled integer line define e_i and o_i to be the nearest even and odd nonnegative forward distances from a repeated mark to i, respectively. A missing parity has infinite distance and H_infinity=infinity. The exact pointwise greatest chain is
```
x_i = min(b_i, H_(e_i), H_(o_i)).
```
Indeed the greatest feasible chain is the minimum of the path-propagated values from every cap and every mark. Each path acts by an order-preserving composition. Cycles of length 2m may be removed by the same deletion-of-moves argument, so testing forward lengths below 2m suffices for each source, also for named caps (their source values may differ). Appending an edge to a minimizing path proves that the minimum is feasible. Restriction to one parity then keeps only its latest mark. Even and odd here refer to forward distance on the unrolled line, not to permanent vertex color on an odd cycle.

## Optimization and obstruction

Sweep around the cycle with the two ages e,o as state, with a third counter for how many marks have been placed. Crossing one site increments and swaps the ages, and placing a mark resets the even age. Keep finite ages up to 2m-1, treating overflow as infinity. Enumerate the initial age pair and enforce equality of terminal and initial states in the relative-distance convention; an odd circuit exchanges the underlying absolute parity. This is a polynomial exact dynamic program for a sum of nondecreasing scalar rewards of x_i. A mark at the next site can charge a different reward on the entering block before resetting that site's age, so an independent terminal-run cap may also be recorded. The global cooldown resource is not encoded by these ages.

For m=3, caps (3,4,7), u=2, f(x)=x+1+floor(x/2), g(x)=x+1+floor(x/4), and marks at positions 0,1, the nearest mark alone gives (2,2,4), versus the exact (2,2,3). The length-two channel bypasses the last mark.

Exact integer replay: for m=3..10 and t=0..59 use f(x)=x+1+floor(x/(2+t mod 4)), g(x)=x+1+floor(x/(4+t mod 8)), C_i=3+(i*i+7*i*t+13*t) mod 37 and u=2+t mod 11. For every nonempty mark mask compare the displayed formula with simultaneous relaxation of both bounds from the clipped caps until stable. All 121,920 masks agree; keeping only the last mark is strictly weaker on 41,446. These are formula checks, not Collatz orbit checks.

Archive connections: [growing Zeckendorf carry sieve](https://github.com/eliottcassidy2000/math/commit/a57533ec03b0ff44f66caf2847a85131428ba9fb), [two named residue-star registers](https://github.com/eliottcassidy2000/math/commit/7565dd5ed1fbcb82eb61cf074b861de9f3e5c201), and [single skipped prime replay](https://github.com/eliottcassidy2000/math/commit/13cf73594e6d9605b6301e307efe51bee239e375). The proof borrows the distinction between a bounded state and the physical history realizing it, not any prime adjacency assertion.
