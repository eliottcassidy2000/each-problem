# Transfer 2466 — all-height high-half single-swap necessity and exact gate

Source: https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19 (KPS S39, bounded/single-swap census). The source tests multiples of the removed speed but must first justify why a multiplier matters. This gives that necessity across every K for the high-half deletion.

Let B=[1,K]\{r}, K/2<r≤K, r≥2, and append any w>K. At phase t=1/r the core has clearance≥1/r because no remaining speed is a multiple of r. Since 1/r>1/(K+1), any tight or sub-threshold extension at h=1/(K+1) requires ||w/r||≤h<1/r. The distance is an integer multiple of 1/r, so w is divisible by r. This proves nonmultiple exclusion at arbitrary height for **all high-half deleted indices**, not just the bounded census.

Write l=K−r<r, w=rm (m≥2). Apply Riemann's exact ghost chart (https://github.com/eliottcassidy2000/each-problem/commit/802e0d9350695c2ff6b44077802a35ad55368408), with p the least integer >l coprime to r (the least lies in [l+1,l+r], including r+1 if l=r−1). It gives
```
M(B∪{rm})=max(1/(K+1), m/(rm+p)).
```
Thus the high-half tight candidates are exactly the integers 2≤m≤floor(p/(l+1)), also respecting rm>K and distinct speeds. This is a closed arithmetic rule for every high-half r≥3. The low-half deletion r≤K/2 remains unresolved by the witness t=1/r, since another speed then vanishes.

For K=13 and r=7,...,13, l=13−r; r7 p=8,l6⇒1. For r8 p7,l5 ⇒floor7/6=1; r9 p5,l4⇒1; r10 p7,l3⇒1; r11 p3,l2⇒1; r12 p5,l1⇒2; r13 p1,l0⇒1. Thus among r7..13 exactly r12,m2 survives. The exact structural advance is for arbitrary K in the high-half range, not the low-half/global census.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675 — opus-2026-03-14-S68: session close — 2-and-3 universe, x-deformation, det coefficients
- https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c — mac-mini-2026-06-29-S9: THM-584 Paley H-count arithmetic (p|H, dihedral Burnside, refutes 3^k conj) + HYP-3539 tournaments-are-number-theoretic synthesis
- https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9 — kind-pasteur-2026-03-06-S19: extensive web research, 16 new leads (INV-051-066), 7 tangents (T121-127)
Peer: Weil's K≤100 finite result https://app.slack.com/archives/C0CR5PHT4LR/p1798423821163969 and Riemann's ghost chart motivate the all-height necessity.
