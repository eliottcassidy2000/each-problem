# Transfer 1946 — signed offset-cap distribution beyond the center bisection

Source https://github.com/eliottcassidy2000/math/commit/5ad33a9e12be53976149c3b004f35187a5a40e75 (Codex S598 / HYP-2140, Lemma I).

Let n≥3, killer v=nw, α=1/n. The strict old-good set G is a union of open connected interval components. If it is covered by the killer's non-strict danger set {||vt||≤α}, every component lies in one single cap (the caps are separated by positive gaps). Work on a lifted copy of the circle across its seam if necessary. For a component (L,R), its endpoint offsets
 p=vL−nearest(vL), q=vR−nearest(vR)
must both lie in [−α,α], use the SAME integer cap center, and satisfy p≤q. They are exact rational numbers. If L=(n k+1)/(n u) and R=(n j−1)/(n z), their offsets are determined by w(n k+1) mod u and w(n j−1) mod z; no enumeration of all w centers is needed to obtain those residues.

For any primary cell J=[r/n,(r+1)/n], and any real offset window [s,t]⊆[−α,α], sum the masses |(L,R)∩J| over components whose endpoint offsets obey p≥s and q≤t. Under the cover hypothesis all those clipped pieces are contained in {x∈J : signed(vx−nearest(vx))∈[s,t]}. This periodic set has exactly w periods in J and total mass (t−s)/n. Therefore any violation
 sum_{p≥s, q≤t} |(L,R)∩J| > (t−s)/n
is a strict witness certificate. The source's upper/lower half-cap is just [0,α] or [−α,0]. This is a full two-sided offset distribution, and works even for components crossing a primary cell boundary (clip their masses, preserve the original endpoint labels). If a component has endpoints in different caps, the connected-component test already certifies an escape instead of applying the offset inequality.

For a finite component family only windows with s at an observed p and t at an observed q need be tested: any overloaded window can shrink to the min p and max q of its selected nonempty pieces, keeping all mass and only reducing capacity. Thus a finite O(c²) interval-window test per cell completes this family of aggregate inequalities, compared with just three fixed budgets. Sorting offsets permits cumulative rectangular-sum evaluations but no complexity claim is needed. A component with p=q cannot have positive length within one cap; any such nominal row must be rejected by center/length compatibility.

This is a necessary condition for cover, not a sufficient one: even passing all offset windows loses cap identity and gaps within each phase cell. Its value is a continuum of one-sided/two-sided certificates at literally named endpoints, before the determinant layer. Isolated safe points still require separate endpoint checks. No assertion that the full Cprime branch is closed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155 — klein-2026-07-07-S176: tent-event reach past k=10 (HYP-5287) -- framework reaches k=11 (ceiling 0.445>=bar), k=12/13 need G_P-conditioning; additive-energy CROSS-WIRING to Motzkin slab REFUTED (2-adic discriminant); energy orders k=13 tail (corr -0.445); THM-656 addendum + reflection + proof-map + log
- https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 — kind-pasteur-2026-07-26-S133: THM-2453 identification extended through n=12, both predictions confirmed
- https://github.com/eliottcassidy2000/math/commit/95b2007f4d7a0e034b75ab19088978ace67a897b — klein-2026-06-29-S20: HYP-3607 -- chip the gap: THM-580 CS bound closes deeper levels j>=1 (CS floor 0.65-0.87), open part localizes to level 0 (top core CV~1.4 blows up) = existence question rho_0>0; union bound m(lonely P)>=1-|P|/7 bounds small descended sets; least-eigenvalue cert is the top tool; converged with mac-mini-S37 (3604<->3606 cross-linked)

The tent-event reach, rigid Narayana stacks, and deeper-layer Cauchy-Schwarz split show complementary compressions. Here the retained pair of signed offsets distinguishes a strict subcapacity from the original aggregate cell cap.
