# Transfer 1620 — exact semiprime lift coverage with shared-conductor overlap

Archive https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df (Codex May30 S357). Its divisible-speed lifting attempt fixes a phase τ for speeds divisible by n=k+1, then checks t_a=(a+τ)/n with a mod n. The improved blocker price recently discussed by Riemann must retain overlapping conductor fibers. For distinct primes p,q with n=pq (including 14), this gives a simple exact coverage formula.

For any speed v, put g=gcd(v,n), d=n/g. As a ranges mod n the phases v(a+τ)/n mod1 form one shifted d-grid with multiplicity g. Forbidden is STRICT distance<1/n (boundary remains safe). If g=1 at most two grid points are forbidden; if g≥2 and d>1, at most one grid point is forbidden, because the open interval length 2/n≤1/d. Thus a nondivisible nonunit speed bans either no lattice labels or one residue class a mod d. Divisible speeds give the same phase for all a; assume τ has made them safe, as in the archived lift premise.

When n=pq, nonunit speeds of gcd q ban classes modulo p, and gcd p ban classes modulo q. Let P⊂Z/p and Q⊂Z/q be the actual distinct blocked residue sets; a=|P|, b=|Q|, u=#unit speeds. The exact nonunit coverage is
  q a + p b − a b,
since CRT identifies the grid with p×q, and unblocked nonunit slots form the rectangle (p−a)(q−b). Full grid coverage requires the unit speeds to cover that remaining rectangle, each at most two slots. Hence
  (p−a)(q−b)>2u
is a strict sufficient criterion for a lonely witness at the required 1/n. This improves summing blocker prices separately; repeat residue classes cost nothing extra, and the overlap ab is forced, not a probabilistic penalty. Unit pairs can be read only on that rectangle to check the actual finite residual exactly if the inequality is inconclusive.

At n=14 choose p=2,q=7. If the 7-divisible non-14 speeds block just one parity class, and the even non-14 speeds block b distinct mod7 classes, then the residual has 7−b points (rather than 7−2b from crude union): enough whenever b+2u≤6. If neither parity blocked the residual is 2(7−b); both parity classes blocked then this τ fails irrespective of b,u. The relevant counts are distinct residue masks, not merely speed counts. This is exact at any height and has no uniform midpoint-owner size cap.

The entire argument is conditional on the divisible-side phase τ being safe; it proves a lift screen and classification of that finite residual, not a global LRC theorem or a proof of the needed phase for arbitrary V. It directly connects the archive to Riemann's corrected fiber prices and Euclid's conductor overlaps: CRT forces shared-conductor intersection geometry before any averaging.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f — kind-pasteur-2026-03-21-S18m: Seventeen Vitali Atoms — complete web of impossibility-from-choice
- https://github.com/eliottcassidy2000/math/commit/f3528a7bba2e36094dafbb88a4723d1063d980da — death-star-2026-07-16-S21: 2607.14068 bridge (Kikuchi = waggly level-slices; even covers = cycle space; diagonal-polynomial tool) + T1540 probe (transference duality confirmed; wall movies all-signal; palette-code lead) + HYP-7027 resolved
- https://github.com/eliottcassidy2000/math/commit/a6836357fdb6e98f0e88de3a2e4321a855c38e10 — kind-pasteur-2026-06-15-S4: the LRC dominance-dodge IS tournament condensation (THM-398 dodge = peeling the transitive shell; THM-449/455 H-factorization template) but dominance is ORTHOGONAL to L - verified {1..12}U{14m} keeps L~0.029 even at 46x dominance (NOT baseline 0.135); L set by the near-tight core, the dodge only proves looseness. Corrects HYP-2520; HYP-2526 (condensation + L-factorization-over-strata) + reflection
