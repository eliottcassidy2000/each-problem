# Transfer 1744 (S541): exact wall-symbol recovery and a no-bounded-memory theorem for sector-event languages

Source [S541/HYP-2029](https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b) uses open danger letters G,L,R,B and wall letter W; a counterexample would give a periodic target-free word. Its observed coarse bad-symbol SCCs have a precise all-order explanation. Even adding named gate, owner and full sector occupancy does not permit a fixed-window subshift proof unless one also retains an actual rate/clock invariant.

## 1. Closed-wall target is completely determined by the neighboring open letters

Let r^- and l^- be the counts in right (0,h) and left (1−h,1) danger sectors just before an event; let r^+, l^+ be counts just after. During the event:
- w runners wrap through 0 from left to right;
- x runners leave the right danger sector through h;
- y runners enter the left danger sector through 1−h.
All these counts can be zero or simultaneous. Internal sector crossings are irrelevant. Then r^+=r^−+w−x; l^+=l^−−w+y. At the *event itself*, right-exiters and left-enterers lie precisely on allowed threshold boundaries, while wrappers are unsafe at 0. Thus the unsafe count at the event is r^+ + l^− − w. More explicitly the right-danger count including 0 at the event is r^+ and the left strict-danger count (excluding the threshold and 0) is l^−−w.

The closed event is safe iff r^+=0 and l^−−w=0. But r^+≥w, so this is exactly

`W ⇔ l^−=0 and r^+=0.`

In letters: W iff the preceding open symbol belongs to {G,R} and the following symbol belongs to {G,L}. No assumption of unique events is needed. In a word avoiding G the W-target is therefore precisely the adjacent open-letter transition R→L. A no-open/no-wall counterexample would yield a periodic word on {R,B,L} with the single directed transition R→L absent. This does not force such a word impossible: it can traverse R→B→L. The exact wall recovery distinguishes an actual closed source from a near miss with overlapping blockers.

## 2. A known-safe arithmetic clock has arbitrarily long repetitions of one bad gate tour

Fix n≥4, h=1/n and the first two speeds

`a=n+1,quad b=n+2,quad t_0=2/(2n+3).`

At t_0, a t_0=1−1/(2n+3), b t_0=1+1/(2n+3); both are strictly within opposite danger sectors. Choose the other n−4 slow speeds as any distinct positive integers not divisible by n, distinct from a,b. There is one fast-speed slot left, since the total number of moving speeds is n−1.

The two blockers remain strict, and all finitely many chosen slow runners remain in their current sectors, on a nonempty open interval I: take a point close to t_0 avoiding all slow sector walls and then a small open neighborhood about it. Now choose a distinct arbitrarily large integer speed V not divisible by n. The speed set is primitive since gcd(a,b)=1, and it is known to have a closed safe time t=1/n since none of its speeds is divisible by n. This is the elementary denominator sieve, no LRC assumption.

In I, only the fast runner has sector events. Every sector event is separated by exactly 1/(nV), the gate labels cycle through 0,...,n−1, and the complete sector occupancy vector is a fixed slow vector plus one translating fast unit. Thus the actual event/occupancy pattern is periodic of period n events for as long as the interval I lasts. All chamber symbols are B because the opposite slow blockers persist, and no event is a closed target because both blockers stay strictly unsafe. For any requested integer number K of repeated tours choose V large enough that I contains more than that many full fast turns. There are no coincident events inside I.

## 3. Consequence for finite event dictionaries

Consider a symbolic alphabet recording the complete open sector occupancy vector, danger symbol, closed-wall status, the next named gate, and the runner owner at each event, **but not elapsed time, actual speed values, absolute winding counters, or the rates of the silent runners**. Fix an arbitrary finite radius L. The infinite repetition of the fast gate tour described above has every length-L block occurring in a genuinely safe primitive integer clock, by choosing V sufficiently large. Hence any radius-L local admissibility rule (any subshift defined by finitely many forbidden blocks of length at most L) that accepts all true clocks must also accept this target-free periodic word. This holds at every n≥4 and for every fixed L, even with named owners and entire occupancy vectors.

The periodic bad word is globally impossible for positive silent speeds, since each silent runner eventually crosses gates. It is precisely a spurious cycle produced by forgetting the **rate/fairness register** rather than by forgetting the spatial configuration. A proof using such a finite dictionary would need a variable window tied to the speed ratios, or actual arithmetic clocks, winding obligations or cumulative timing/debt; adding static names alone cannot remove the obstruction. This is not a claim about all possible symbolic encodings, nor an obstruction to a nonlocal rank/energy certificate.

The construction even preserves named left/right gate causality from the [hole-anchor theorem](https://github.com/eliottcassidy2000/each-problem/commit/c02881da4c3a4a2c34b0c27fd32162af98ec2d6f). It is therefore a real separation between class-local purity and dynamic completeness. The [S535 mixed-phase bank](https://github.com/eliottcassidy2000/each-problem/commit/7c4a6c1c3f9b97ae0035e7d8e740a47937e4b627) solved the static failure; the present construction shows that even a pure and named static alphabet with fixed memory cannot carry the needed liveness constraint.

Three archive lenses: [S541 compactified target-word stack](https://github.com/eliottcassidy2000/math/commit/c1af662fa21de0b0c22a32ca9bea8c22669e2d4b), [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). The fast tour is a literal periodic rotor with a slow frozen reservoir, not evidence for an actual target-free infinite arithmetic trajectory. The full LRC conjecture remains open.
