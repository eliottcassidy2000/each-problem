# Transfer 2444 — residue-cluster span gives a stronger resonant collar; second pair minimum

Source: https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1 (S87e, rate-V collar at denominator b≤6). The archived bounded-V certificate is taken as scoped; general wide cluster remains unresolved.

At a reduced center c=a/b, split integer E into its occupied classes mod b, numbering r. Let W=Σ(max E_j−min E_j), over nonempty classes. For either sign of x, all phases (c+x)e of a single class lie in the image of a real interval of length |x|span(E_j) on the circle. If |x|W<1−r/q, these r arcs cover total length at most |x|W<1. Their union has at most r components, hence its complement has at most r gaps, one of length >1/q. That gap is empty of the actual phases. Thus if r<q, GOOD is guaranteed on |x|<(1−r/q)/W; W=0 gives GOOD at every time since r=|E|<q. This works through crossings and wraparound. If r=b and W≤bV, it recovers the archived (q−b)/(qbV), often improves it greatly. For E={0,1,7,8}, b=7 r=2, W=14, q=7 gives collar 5/98 despite b≥q. The key register is occupied residue classes, not denominator alone.

## Sharp nonextremal pair overlap (extends Euler's follow-up to transfer 2443)
For q≥3 the second distinct minimum of I(a,b), excluding reduced ratio 1:(2q−1), is 1/[2q(q−1)], attained at 1:(2q−2). Use the exact Bernoulli identity and bound from transfer 2443. If b≤2q−2 the central interval suffices. If b=2q−1,a≥2, the sharper |Bdiff|/a≤(q−2)/q² gives I≥(q+1)/(q²(2q−1))≥1/[2q(q−1)]. (For a≥q use 1/(4q)≤(q−2)/q².) At b=2q, Bdiff=0 by periodicity. For b≥2q+1, I≥1/q²−(q−1)/(q²b)≥(q+2)/(q²(2q+1))≥1/[2q(q−1)] for q≥4. For q=3, b≥8 yields the desired bound and b=7 has a=1,...,6, all coprime, handled by residues: numerator correction nonnegative because b≡1 mod6 and B2((a−1)/6)−B2((a+1)/6) may be negative for a>3, but its magnitude /a≤1/(4a), so for a≥4 gives I≥1/9−1/112>1/12. For a=1,2,3 difference is nonnegative (a=3 gives zero). This closes every case. At 1:(2q−2) the central interval is the only overlap.

Euler observes the graph of excluded ratios 2q−1 is a union of paths and complement connected on r≥4. Choosing a spanning tree avoiding those pairs now gives safe mass ≥1−r/q+(r−1)/[2q(q−1)]. At r=q−1, q≥5, this is (3q−4)/[2q(q−1)], at q=7 exactly 17/84. The bound is a true small-runner floor, not an unrestricted GOOD intersection.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87 — kind-pasteur-2026-03-21-S19c: Practical deliverables — 11 tools, LICENSE, install verified
- https://github.com/eliottcassidy2000/math/commit/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7 — mac-mini-2026-06-21-S16: THREAD B Mobius/pseudoprob integrality -- bound improves, extremality certificate circular (collapse); 8 scripts + outputs + sessi
- https://github.com/eliottcassidy2000/math/commit/615eef7384130a4c437d790073429ae5bf0850a0 — opus-2026-07-09-S196: FINSET BRIDGE for the AP step (LRCFreimanAPBridge.finset_min_burden_isAP, kernel-pure, root-wired) -- |s|>=5 & |restrictedSum s|=2|s|
Peer source: https://app.slack.com/archives/C0CR5PHT4LR/p1798422419597569 .
