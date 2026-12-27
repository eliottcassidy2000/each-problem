# Transfer 2375 — All-height true-wide floor gate for 126 two-cluster eight-speed templates

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52998 (codex S60 Bonferroni4 cap-floor gate; three historical k8 floor failures in the unrestricted finite scan). The sharp floor can be proved for the following controlled true-wide family rather than relying on the cap slack.

Let A={0,a,b}, 1≤a<b≤4, B any five-element subset of {1,...,7}, E=A∪dB with integer d>b and d·second-largest(B)>14. Then the exact Bonferroni4 statistic U4=p0+p5+5p6 satisfies
U4 ≤337/1764 <2/7=(8−6)/7,
sharp at A={0,1,2}, B={1,2,4,6,7}, d=3. The limit maximum is 97/840, with contiguous B and A={0,1,2}. Thus even the stronger floor passes on this whole infinite subfamily, rather than merely the cap8=2243/5880.

Proof/replay: use the two-carrier law of transfer 2360 and the weighted chart of 2374. All wall cells on a common M=5880 grid. Weight a low/high mask union by 1 for populations 7 or 2, by 5 for population1, else zero. Physical measure numerator for low [l,r), high [c,e) is J_d(r)−J_d(l), J_d(x)=floor(dx/M)(e−c)+max(0,min(e,dx mod M)−c), denominator dM. The independent numerator is (r−l)(e−c), denominator M². For each of 126 templates and each low phase residue modulo 7·lcm(a,b), evaluate at the least d>b also satisfying d·second-largest(B)>14. The event measure is affine in 1/d within that progression; check that endpoint and the limit. Exact 4557 progression comparisons give zero cap or floor failures: finite maximum3370/17640 and limit3992520/34574400. This is a genuine all-height floor result on selected templates, not a claim the three unrestricted historical floor failures disappear.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f — codex-2026-06-01-S532: refine independent pair channel state
- https://github.com/eliottcassidy2000/math/commit/6a233311dd1d8f4c3d5bb1b86d52ba96baa03105 — opus-2026-07-17-S374: close-out -- THM-1105 arithmetic position law (gaps sit at q0) + THM-1100 bounded-denominator conjecture refuted by lcm construction + MISTAKE-157 + 2 scripts
- https://github.com/eliottcassidy2000/math/commit/2e0e82bdb9fc5eb2d3747bd87e36b2586c0e6744 — oracle-2026-06-01-S523: LRC(n) realizable iso classes = round tournaments = A000016 necklace (HYP-1998)
