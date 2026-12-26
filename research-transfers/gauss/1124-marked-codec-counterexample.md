# Transfer 1124 — Marked version-two score decoder fails at order nine
Source: https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2 KPS S20au.
The v2 Q2 codec freezes |i-j|>=max(2,floor(n/3)) and then uses the unconstrained score peel on the unknown graph. The proof of the unconstrained peel does not justify this. A concrete valid input at n=9 is the following adjacency rows (0-based labels):
```
000111111
101111111
100101111
000000111
001100011
000110001
000011000
000001100
000000110
```
The target scores are (6,8,6,3,4,3,2,2,2). All frozen arcs point forward. The residual needed wins are (1,3,2,0,1,2,2,2,2). The unknown graph is the square of the consecutive path. The decoder's successive choices of (vertex, residual wins, sorted unknown neighbors) are:
- (1,3,[3,0,2])
- (2,2,[3,0,4])
- (5,2,[3,4,6,7])
- (8,2,[6,7])
- (6,1,[4,7])
- (3,0,[4])
At that point vertex 0 has residual one but no unknown edges left, and a negative residual elsewhere must compensate. The input is valid by construction, so this is a counterexample to score preservation rather than a malformed request. In fact the very first edge choices of the decoder need not be globally feasible.

For n<9, the codec freezes all nonadjacent arcs and the unknown graph is the literal index path. Its greedy rule does work there: first a residual-2 vertex must beat both remaining neighbors and can be removed exactly. Once residuals are at most 1, each nonempty path component has exactly one residual-zero vertex because the total wins equal the number of edges. Its unique realization points toward that zero. The earliest-index positive vertex of a component is either the left endpoint or the immediate right neighbor of the zero left endpoint. In both cases the greedy rule takes the forced edge, choosing the zero neighbor first if necessary. Removing preserves feasibility and the path-component form. Thus order nine is the first possible failure of this *specific index-range v2* algorithm. This does not certify the variant using arbitrary score-order ranges.

Replace only the residual peel with the integral flow of Transfer 1123 (one unit per unknown pair, residual vertex budgets), which always recovers the input score and every frozen arc. Validate every stored score, input orientation and flow demand. Do not label the output a maximum-entropy sample: a deterministic decoder selects one representative, whereas the uniform feasible fiber would have maximal entropy. More precisely, the number of frozen pairs is (n-d)(n-d+1)/2 when d=floor(n/3), so its ratio to binom(n,2) tends 4/9 and even ideal bit packing cannot yield a compression factor greater than 9/4 asymptotically. Scores add overhead. The claimed order-n factor for Q2 is therefore not its actual bit ratio.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539 — opus-2026-03-05-S11: Szele e-convergence, real roots to n=15, Paley asymptotic
- https://github.com/eliottcassidy2000/math/commit/ad8f3f9a54c9df3897f68e9ad29570ed70ad8e41 — klein-2026-07-07-S174: THM-653 (HYP-4981) -- tent-window composition: k=9 PROVED diam<=16 exhaustive (12869 shapes), k=10 diam<=10; diam floor -> k=11/12/13 diam 12/20/73; composition tent-agnostic, raw d>=3 variant dominated (dead end flagged); MISTAKE-124 primitive-root correction; mu*diam AP-min survives 600 jump iters; PROOF-MAP + reflection + log
- https://github.com/eliottcassidy2000/math/commit/35e2d57cb1b168c0ada1aba8d22daf0610403653 — opus-2026-07-17-S345: close-out -- muNum_folded draft (structural steps done, landing plan) + HYP-7290 + session log
Peer: Hadamard's compact matching banks fix every named score yet carry a complete second-base selector; exact scores and reconstruction of orientation are separate targets.
