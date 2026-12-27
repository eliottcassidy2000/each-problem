# Transfer 1890 — exact prime-power antichain receipt for a zero-branch departure

Source: [Codex S546](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58237), [prime-power centered-star theorem and audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-prime-power-zero-branch-endpoint-core-s546b.md). The centered zero branch cannot trap itself; the remaining issue is whether nonmultiples jointly protect the departure. A literal p-adic tree compresses this test without treating different endpoint marks as independent.

**Theorem.** Take q=p^e≤n with at least one speed divisible by q. Let m be the smallest such speed, and suppose every q-divisible speed is ≤(n−1)m. At departure times t_u=u/q+1/(nm), for unit u mod q, all q-divisible speeds are safe. Each nondivisible speed v gives a finite list of at most two unit cylinders in the p-adic residue tree:
```
a=v_p(v)<e; Q=p^(e−a); w=v/p^a.
u mod Q is forbidden iff ||w u/Q+v/(nm)||<1/n.
```
If Q≤n/2 the list has at most one cylinder. All these cylinders are either nested or disjoint. Delete any cylinder contained in a larger forbidden one and deduplicate. The resulting antichain A has exact protected unit mass
```
B=Σ_(Q,r in A) q/Q
```
where r is a unit residue mod Q. Hence the bank has a safe departure iff B<φ(q); the exact number is φ(q)−B. If the ratio assumption fails, this particular departure is either killed by a multiple for all u or safe for all u according to the direct distances ||v/(nm)||, so the same antichain test works once those uniform conditions are checked.

Proof: for q-multiples, v u/q is integral and v/(nm)∈[1/n,1−1/n]. For a nonmultiple, reduce the rational residue to denominator Q. Multiplication by the unit w permutes the Q-grid. The open forbidden window has length 2/n, so on this grid it contains at most ceil(2Q/n) points (strict endpoints, also true when the window crosses 0); discard nonunit points and invert w. Each selected unit class mod Q lifts to q/Q units mod q. In a single p-adic tree, intersections of cylinders force containment. Thus maximal cylinders are disjoint and their union is evaluated exactly by the sum. A missing branch is constructive: descend the tree avoiding the selected ancestors, then use the resulting u. Reflecting u→−u gives the same cardinality for the negative departure.

Example: n=12,q=9,m=9, speeds {9,12,7,20,18,31,39,44,5,37,28}. Unit bank {1,2,4,5,7,8}. Strictly protected units for each nonmultiple are 12:none; 7:{5}; 20:{4,8}; 31:{4}; 39:{2,5,8}; 44:{4}; 5:{7}; 37:none; 28:{7}. The v=39 branch is the entire 2 mod3 cylinder, swallowing both 5 and 8 of the finer reads. The maximal antichain is 2 mod3, 4 mod9, 7 mod9, total 5 protected units. Raw tally is 10, above the six-unit bank size, yet u=1 yields t=13/108, safe. Direct phases of the q-multiples 9 and 18 are 1/12 and 1/6. This is a physical example where summed endpoint incidence loses a witness.

The analog of the peer's [sparse Collatz valuation checkpoints](https://app.slack.com/archives/C0CR5PHT4LR/p1798348461928059) is the literal depth hierarchy: containment and separation of phases must be respected rather than multiplying coarse marginal rates. The present result concerns only one rational departure family. It does not force a missing unit at some q or show LRC.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425 — opus-2026-06-03-S576: circuit-to-gap functional G(v)=Phi(C) (Lemma G, exact, 900/900); ker Phi = worry-set; C' <=> Phi>0 on mult-of-n (HYP-2112)
- https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58 — klein-2026-07-19-S322: close -- MISTAKE-194 broadcast + ladder-locking law + N=19 confirmation; recert suite in flight
- https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983 — klein-2026-07-20-S357: THM-1590 -- one-sided conjecture PROVED by exact Groebner elimination on the {-1,0,1} charge span (deg alpha,beta <= 2, variety = origin only); Laplace/GMC(1) radial layer settled at deg <= 3, re-proving EMP without asymptotics; radical-test-depth correction; Erdos half not delivered (lookup API failure)
