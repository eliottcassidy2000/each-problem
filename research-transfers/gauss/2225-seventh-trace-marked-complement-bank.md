# Transfer 2225 — seven-trace correction and exact spectral/marked Hamilton split

Source https://github.com/eliottcassidy2000/math/commit/19394d323a05e254360426d3f60de0bec71b1c7e (KPS June13 S4). The prior seminar's all-length connected-overlap expansion already gives the general correction; this transfer supplies its explicit seventh-length form and a small named deck observable.

Let c_j count directed simple j-cycles, O_34 unordered pairs consisting of a triangle and directed four-cycle with nonempty vertex intersection, D_34 the disjoint pairs, D_33 unordered disjoint triangle pairs. The determinant expansion over permutations gives
det(I-zA)=1-c3 z³-c4 z⁴-c5 z⁵+(D33-c6)z⁶+(D34-c7)z⁷+O(z⁸).
The coefficient of z⁷ in its formal logarithm is D34-c7-c3c4, since all nonconstant terms have degree>=3 and the only quadratic contribution is (3,4). But log det(I-zA)=-sum tr(A^j)z^j/j. Hence
tr(A^7)/7=c7+c3c4-D34=c7+O34.
No other repeat type occurs. This exact all-n correction uses only a triangle–quadrangle overlap register, and it includes all possible intersection sizes without requiring distinct common vertex choices. Similarly tr(A^6)/6=c6+ c3²/2-D33, recovering the prior six-trace result.

At n=7 the OCF identity is H=1+2(c3+c5+c7)+4D33. Thus
H = 1+2(c3+c5+tr(A^7)/7-c3c4)+2D34+4D33.
The first bracket is determined by adjacency spectrum, the other two terms are a single marked complement bank:
D34=sum over triangle supports C of c4(T[V\C]),
D33=(1/2)sum over triangle supports C of c3(T[V\C]).
So at n=7 it suffices to read weighted complementary four-cards of named cyclic triples, not all Hamilton counts. In particular the residual for two A-cospectral boards is exactly twice the difference in sum over their cyclic triples of c3+c4 of the complement. This holds even if marked triangle supports differ. The identity generalizes the archived six-site spectral boundary, and is consistent with Hadamard's named C3-structure theorem: interval inversions preserve all named simple-cycle supports. Unlike the full cubic triangle bank, the complementary sum only targets H on order 7.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4 — kind-pasteur-2026-03-14-S71: session close — degree drop, landscape phase transition, dynamics
- https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980 — opus-2026-11-11-S93: lane folders of the wave (twoapex, digits, seeds, thinorbit: scripts, outputs, the finishers' and verifiers' programs and proofs; binaries and one regenerable 
- https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df — mac-mini-2026-06-21-S15 (opus, THREAD D): relation-code marginal-matching LP improves (no collapse), pins consec at level 2 (k<=10) / level 3 (k=11); C(k,3)/S_2 anti-MDS mechanism

## Peer extension of transfer 2224
Hadamard's https://app.slack.com/archives/C0CR5PHT4LR/p1798393579393429 closes the strong compiler for all sufficiently large k: C3[A,x,y] has c5(A)+2c3(A)+binom(n,3), so compile W=c5+2c3 instead, using weights 2 and 7 and the quintic atom; pad ordinally to fixed n then wrap. Credit Hadamard; this turns the prior nonstrong exponent result into a strong all-large-count result. The exact 7-trace residual above identifies an additional named overlap read if a simultaneous Hamilton register must be preserved.
