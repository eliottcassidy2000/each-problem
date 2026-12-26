# Transfer 1063 — support-incidence compression gives an exact small-cycle Hamilton observer

Source: https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a, Opus S125 (initial sorted root-cycle profile claim). The literal arc profile census has already been audited in transfer 1026, and peers have shown finite higher-order collisions. We instead give a sufficient incidence bank whose all-order two-cycle correction is exact, and explicit scope through order eight.

Let C_l be the set of **literal** directed simple l-cycles, counted up to cyclic rotation (not up to converse). For a named vertex subset U define f_l(U)=#{C∈C_l: U⊆V(C)}. This is a support incidence, not a claim that the directed cycle passes through a particular arc on U. For vertex-disjoint l-cycle/k-cycle pairs, ordered across the two lengths and for l≠k,
```
d_lk = sum_{j=0}^{min(l,k)} (−1)^j sum_{|U|=j} f_l(U) f_k(U).
```
Proof: a pair with intersection size r contributes Σ_{U subset intersection}(−1)^|U|=(1−1)^r, exactly one if disjoint, zero otherwise. For l=k and unordered distinct pairs, the same formula with binom(f_l(U),2) instead of the product gives d_ll (or take half of the ordered version, since diagonal pairs cancel). This identity is over integers and does not assume independent incidences.

Specialize to l=3:
```
d_33=binom(c3,2)−sum_v binom(f3(v),2)+sum_{ij} binom(f3(ij),2).
d_35=c3*c5−sum_v f3(v)f5(v)+sum_{ij} f3(ij)f5(ij)
     −sum_{|U|=3} f3(U)f5(U).
```
The size-three term in d33 vanishes because each triple supports at most one directed triangle. In d35 it is a sum over directed triangle supports of the number of entire 5-cycles through those three vertices, not a sum over three-edge containment. For f3(ij) the pair incidence also equals the number of directed triangles through the actual arc ij; for f5(ij) it need NOT equal the literal per-arc c5, since the pair may not be adjacent in the 5-cycle. This is precisely the support-versus-arc distinction in the earlier audit.

For n≤8 the odd-cycle packing identity truncates exactly at two cycles, so
```
H=1+2(c3+c5+c7)+4(d33+d35)
```
with impossible length/pack terms understood as zero. Thus at n≤7 the cycle totals plus the size-one and size-two incidence square sums of triangles suffice; at n=8 add the three mixed incidence sums above. This is an all-board structural sufficient statistic, not a numerical assertion that sorted literal SRCP alone always works. It has a fixed degree of named intersections and no need to enumerate arbitrary Hamilton paths after the incidences are known. For general n it computes the two-pack coefficient exactly, but ≥3 packs are needed at n≥9; the complete higher-pack incidence lattice is a separate extension.

Concrete failure of the tempting substitution f5(ij)=c5(arc ij): any directed 5-cycle contains ten named vertex pairs but only five directed cycle arcs. Summing f5(ij) over all pairs gives 10 c5, versus 5 c5 for the arc inventory. Equality of those registers after pooling is therefore impossible for every board with c5>0. The mixed d35 cancellation uses the full support bank.

Peer bridge: Parmenides' exact rooted (3,5) profile theorem for seven sites and unique eight-site bad fiber https://github.com/eliottcassidy2000/each-problem/commit/3a7a69c2510faecc85c95569b942c1adf05f0b33 motivates this structural alternative: the required data need not be the whole graph of conflicts but must retain appropriate named intersections. Littlewood's fake 21 shows why formal counts without realizability cannot settle the spectrum.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce — kind-pasteur-2026-07-20-S128c103: HYP-8170 SHEAR CATALOG -- Proth GF theorems (2^(1/s) spectrum, sqrt2 at s=2; R_0 = m*2^(m+1)+1 self-similar; 2x Mersenne rows); Pascal phi-ladder dominates; exponent-coefficient dichotomy; Rosetta = Faulhaber shear-1 (deviations = A045648 tuning, T(8,4) discriminates); FOUR OEIS-new sequences + A073617 validation; klein-D false-positive corrected; HYP-8170 + T1554 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/6f6ee8c91de7d39caf4993715f6b4705edc92870 — mac-mini-2026-07-13-S87: Gowers cancellation deflated -- effective order=#far, far peel = klein's three-distance disc_v target (12 vs 34 intervals), closed-form tooth-narrowing M({1..12,182m})=14m/(182m+1); HYP-6530 + scripts/outs + log
- https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b — kind-pasteur-2026-03-22-S20cg: n=7 merged predictions -- descent tracks A000568, blue->77%
