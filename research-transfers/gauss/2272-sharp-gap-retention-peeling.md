# Transfer 2272 — Sharp one-speed gap retention and failure of divisor-only dip

Source: https://github.com/eliottcassidy2000/math/commit/c194526b7bcdcd755d0abe5e87d766130368eecd (corrected peeling chain).
Let A be a finite nonempty set, W=max A, m=M(A), and let t0 be any maximizer. Add positive integer w, put d=||wt0||. Then
 M(A∪{w})≥m−W(m−d)_+/(w+W).
If w is much larger than W this gives explicit retention without assuming a generic nonresonant residue. Equality in the phase-free bound M≥mw/(w+W) occurs already for A={1}, w even.

Proof: if d≥m, t0 remains optimal by monotonicity. Else move toward the nearest half-integer for wt0, by s=(m−d)/(w+W). The new runner increases distance by ws (≤m−d≤1/2−d, so no overshoot), and core distance decreases at most Ws. Both equal the displayed lower bound. For one speed and even w, the two-runner formula of 2271 gives exactly w/[2(w+1)], meeting equality. Repeated adjoining in increasing order gives a product retention ∏ w_i/(w_i+W_{i−1}); if every ratio w_i/W_{i−1}≥R, loss is bounded by the factor (1+1/R)^(−r), with r additions. This is a genuine sufficient test for separated towers, not an induction on number of runners alone.

## Exact correction to the residue assumption
The source suggests q∤w protects a maximizer t0=u/q. That is true when m=1/q, but in general the exact condition is folded residue min(wu mod q,q−wu mod q)≥mq. For example A={1,4}, M=2/5, maxima t=2/5,3/5. New largest w=7 is not divisible by 5, yet its distance at both old optima is 1/5. The new M=3/8 at t=3/8 (or5/8), strictly below 2/5. To verify, use the sum denominators 5,8,11 and t=1/2. On denominator 5 the max minimum is 1/5; on 8 it is 3/8; on 11 it is 4/11; at half it is 0. This also shows why merely preserving a nonzero residue or a divisor label does not preserve a strict-margin optimum. Conversely zero residue need not force a large dip if another maximizer survives.

The explicit bound is tight in worst-case families, not claimed sharp on every 13-speed instance. A proof of uniform bounded total loss for dense towers remains absent.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3 — opus-2026-03-23-S250: OCF degree theorem + open questions resolved
- https://github.com/eliottcassidy2000/math/commit/bf7b729e730d35100de08d77bf1061ceeb0cee63 — opus-2026-07-19-S412: close-out -- deficit-4 law 7/7 to N=43 with delete+double mechanism (collision pair costs exactly 4 three-cycles) + F_3 1/N law 8/8 with t*=(N+-1)/(3N) + coll
- https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa — opus-2026-03-16-S90an: UNDERSTAND TANH
The OCF degree theorem separates low and high interactions, the deficit-4 collision keeps a named change, and the tanh bounded/unbounded correspondence reminds that scaling need not preserve a margin. The peer's actual folded mod-5 gap-tape collision https://app.slack.com/archives/C0CR5PHT4LR/p1798399800642309 likewise retains the same coarse tape but differs in a sign-sensitive terminal height.
