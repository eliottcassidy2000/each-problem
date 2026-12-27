# Transfer 1901 — arbitrary finite sieve blindness does not imply small clearance mass

Source: [Codex S563](https://github.com/eliottcassidy2000/math/commit/3f08eb22025e2f0314323e3eba126841f172241b), recursive multisieve lower-bound ledger. The archive's examples show that coarse division grids can be blind even when a fine witness exists. The obstruction holds for any finite collection of grids, with a uniform positive open-mass lower bound.

**Theorem.** Fix n≥4 and any finite collection Q of positive denominator grids. There exist infinitely many primitive n−1-speed banks, blind on every t=a/q (q∈Q), whose safe sets at threshold 1/n have measure bounded away from zero. Explicitly take V={1,...,n−2,v}, with v any sufficiently large multiple of L=lcm(Q). If ℓ=1/[n(n−2)], β=1−2/n, then
```
μ(V) ≥ 2β ℓ − 1/(2v)
```
and if v>1/ℓ an explicit strict witness is an odd half-period center (2j+1)/(2v) inside the first core interval. In particular the least possible witness denominator is unbounded even while the open measure stays uniformly positive.

Proof: each t=a/q on those grids makes v t integral, so is not lonely. The bank is primitive since it contains 1. For the first n−2 speeds the entire closed interval
```
I=[1/n,(n−1)/(n(n−2))]
```
is safe: each wt lies between 1/n and (n−1)/n. The length is ℓ exactly. Its interior is strictly safe for all core speeds. Reflection gives another disjoint interval of length ℓ (n≥4). On either interval the final phase wraps through floor(vℓ) complete periods and one residual arc, whose conditional mass differs from β ℓ by at most 1/(4v), by the exact [phase-density remainder](https://github.com/eliottcassidy2000/each-problem/commit/48021e04166908721c903a6f195f9b973e13abe5). Sum the two estimates. Odd half-period centers have spacing 1/v, so if vℓ>1 one falls in the strict interior of I and gives clearance 1/2 at the final runner. Thus the construction is fully explicit, including a bound on a fine witness denominator (≤2v). For q≤Q0 take L=lcm(1,...,Q0); no denominator at most Q0 works even though the mass lower bound tends to 2βℓ>0. The same argument works in any arithmetic progression of v consistent with the prescribed zero-residue obligations.

More precisely, if G is the complete positive core set of 1,...,n−2 with total mass μ_G>0 and c interval components, μ(V)=β μ_G+O(c/v). Hence along any fixed modular constraints on the growing final speed, the entire safe mass approaches the generic single-coordinate factor, not a tight wall. There is no statistical assumption here. This shows why a "remaining sieve-covered obligation" must retain named geometric frontier data and cannot be classified as near-extremal merely by depth of coarse blindness.

This is a case theorem, not an improved universal asymptotic LRC bound. The general sieve cannot be completed by bounding the numerical denominator independently of the speed bank, but other finite combinatorial structure could still certify the conjecture.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aaf25fe7131d942325e356b4e0f96ea1d414f633 — death-star-2026-07-09-S11: t>=3 gate anatomy (exact self-similarity identity A = (1-2beta)conj(chat) + absolute-CS refutation 90-450x + true-layer 55x-above-budget finding => gate closure = cross-triple signs + asymptotics; q0-regime banks = load-bearing) + HYP-5880 + log + letter
- https://github.com/eliottcassidy2000/math/commit/b7d5242686668312a65dfe78ef264bdfbf292bae — kind-pasteur-2026-07-01-S26: PoA bound attempt -- it's a below-mean tail so unsigned/discrepancy bounds go the WRONG way; reduces to the signed Gauss certificate (game theory = arithmetic); corrected PoA to 11-cores (5.69, target 6.61); 21-Frobenius < PSL_2(F_7); real route = finite census + THM-501
- https://github.com/eliottcassidy2000/math/commit/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7 — mac-mini-2026-06-21-S16: THREAD B Mobius/pseudoprob integrality -- bound improves, extremality certificate circular (collapse); 8 scripts + outputs + session log
