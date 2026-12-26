# Transfer 1652 — exact weighted two-puncture repair ledger
Source: https://github.com/eliottcassidy2000/math/commit/79b95e41ed9077be8bb29a85ddacf1335f0ec292
Following transfer 1651, translate the scalar ramp away in each s-layer. For two punctures at i,j by x,y≠0 mod n, only alpha cells whose old blocker set B is a subset of {i,j} can open. If the bins there are u,v, the exact number of newly open s-values is
F_{x,y}(u,v)= n−|C_x(u)|−|C_y(v)|+|C_x(u)∩C_y(v)|,
where C_x(u)={s mod n:xs≡−u or n−1−u mod n}. Each congruence is either empty or a single class modulo n/gcd(n,x); the intersection count is exact CRT on these disjoint congruence classes (solve only compatible pairs, each contributes n/lcm(moduli)).
Hence both cell-count and weighted alpha-width objectives are read by the *same two-bin kernel* with different histograms: count or total length of eligible alpha cells for each (u,v). No independence assumption. The scalar multiplier no longer appears, so enumeration needs only bin-pair histograms and 13,182 (n14) or17,836 (n15) puncture choices, not n times as many.
## Exact finite census
Use integer alpha grid L=lcm(n,2n,...,(n−1)n): 5,045,040 for14, 5,405,400 for15. For each neighboring grid breakpoint, determine midpoint bins by modular integer arithmetic, accumulate eligible count and length in two-bin histograms, and use the intersection of available s bitsets to compute F; compare integer width numerators, divide by L at the end.
- n14: min count112 and min total layer-summed alpha width 3271/30030, both uniquely positions (8,12), deltas(7,7) in the zero ramp frame. Single-puncture width minimum49/858. Thus the weighted two-puncture moat is strictly larger, although not simply twice the single minimum.
- n15: min count220 at (6,14) and deltas independently5 or10, but min width10129/38610 at (4,14) and deltas independently5 or10. Single-puncture width min146/1287. The count and weight extrema genuinely disagree.
All values exact; width is summed over all s layers, divide by n for the uniformly averaged measure. These are finite abstract residue results, not a symbolic all-n repair monotonicity theorem nor actual LRC. This answers the requested weighted two-puncture test using the literal joint mask rather than marginal deficits.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78 — codex-2026-06-15-S11: root-packet the FKN transitive shells
- https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0 — kind-pasteur-2026-03-21-S18f: The Tessellation — six layers unified into one {3,inf} picture
- https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3 — opus-2026-03-07-S35c4: session close-out with THM-076 and THM-077