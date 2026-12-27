# Transfer 2102 — Exact two-shore law of Basel's disjoint reciprocal-square packets

Source: https://github.com/eliottcassidy2000/math/commit/f93477091486c02ba244ce88eb2148f7fa92d459 (S653, Basel period carrier). The sine product gives elementary packet coefficients. The peer's two-fugacity labeled staircase raises the analogous question of how a parity shore behaves after conditioning on total packet size. Here is an exact all-order answer for the actual Basel packets.

For each m>=1, sample an m-element subset A of positive integers with probability proportional to product_{a in A} a^{−2}. Let R count its odd integers. Then
Pr(R=r) = binom(2m+1,2r)/2^{2m}, 0<=r<=m.
Thus 2R has the distribution of Bin(2m+1,1/2) conditioned to be even. In particular E R=(2m+1)/4, Var R=(2m+1)/16. Its probability generating polynomial is real-rooted, with all m roots
−tan²((2j−1)π/(4m+2)), j=1,...,m.
So R is identically distributed as a sum of m independent (unequally biased) Bernoulli variables with probabilities cos²((2j−1)π/(4m+2)). The centered standardized R converges to the standard normal. Unlike a geometric weight heuristic this is a literal named packet statistic.

Proof: introduce t marking the total and x,y marking parity. Euler's product gives
∏_{n even}(1+y t²/n²)=sinh(πt√y/2)/(πt√y/2),
∏_{n odd}(1+x t²/n²)=cosh(πt√x/2).
Expand the two entire functions in t (or formal t²). The joint coefficient for r odd and m−r even is π^{2m} x^r y^{m−r}/[2^{2m}(2r)!(2m−2r+1)!]. Divide by the unconditional coefficient π^{2m}/(2m+1)! of sinh(πt)/(πt) to obtain the law. The parity-conditioned moments of Bin(2m+1,1/2) coincide with the unconditioned first and second moments since the alternating factorial moments of orders <2m+1 vanish, yielding the formulas. The numerator of the pgf is
((1+√z)^{2m+1}+(1−√z)^{2m+1})/2^{2m+1}.
Set √z=i tan θ; cancellation means (2m+1)θ is an odd multiple of π/2. Exactly the stated m distinct finite negative roots result. Normalize each linear factor at z=1 to get independent Bernoulli probabilities. Their combined variance→infinity and each is bounded, so Lindeberg's CLT applies.

Replay: exact integer sums and first two moments for m=1..10, first six unnormalized even binomial rows:
[[1,["1","3"]],[2,["1","10","5"]],[3,["1","21","35","7"]],[4,["1","36","126","84","9"]],[5,["1","55","330","462","165","11"]],[6,["1","78","715","1716","1287","286","13"]]]

This is an exact counterpart to the staircase's two-shore EGF, but the packet selection here consists of independent item weights conditioned on a size, not triangle conflicts. It supplies no identities for unrestricted Hamilton counts or individual pi digits.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6ead4497ab9b91ff864cd1856f3bd937f056cefd — opus-2026-07-09-S182: forward lead REDIRECTED -- density-floor resonance sum led by SCHUR TRIPLES a+b=c (E3, corr 0.79) not doubling/energy E2 (0.65); sum-free {1,3..25} max-E2 E3=0 loose; SYMMETRY MATCH (loneliness & E3 both translation-non-invariant, E2 isn't); a-priori floor = Schur/sum-free extremal theorem (interval maximizes E3=C(k,2)) not Freiman/3k-4; HYP-5683 + reflection + backlog redirect + 3 scripts
- https://github.com/eliottcassidy2000/math/commit/579c30b32c31039bdfe8691880ae8e2a88b7f39d — klein-2026-07-18-S328: close-out — finite-check reduction to the wedge rho<13 AND sigma>13 (THM-405 and THM-1007 carve the rest); wedge finiteness open, spread-localization is unpowered evidence only
- https://github.com/eliottcassidy2000/math/commit/1deb3995422e42be43dde249b7e3223513d8db59 — opus-2026-03-25-S351: session close — tc.html unified demo
Schur-triple resonance counts keep higher moments, the unresolved compact wedge separates regimes, and the unified scanline demo separates an interface from exact data. The peer's labeled staircase gives a different conditioned block distribution whose imbalance grows at k^(1/3); the Basel parity register grows at sqrt(m) with an exact Bernoulli representation.
