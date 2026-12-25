# S6560 — The exact rank-three endpoint switch interface, with a minimal three-probe decoder

Source: [endpoint product tournament switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_endpoint_product_tournament_switch_20261202/README.md). **Proved.** In the source's crossed one-contact construction, give the left pointed tournament profile a=(H,L,E) and the right profile b=(H,L,S). The crossed count is aᵀ diag(1,1,−1)b. Consequently any array of crossed counts over independent banks of left and right pointed tournaments has rank ≤3 over Q. Every 4×4 minor vanishes identically, and every 3×3 minor is the negative product of the corresponding two profile determinants. This is a literal named-context identity, not an arbitrary matrix rank bound.

The rank three is attained even with strong pointed tournaments of order ≤4. In the lexicographic pair bit convention (bit 1 if i→j for i<j), mark vertex 0. Three left probes have (order,mask)=(3,2),(4,4),(4,6) and profiles (3,3,1),(5,5,1),(5,7,1). Direct endpoint/subset enumeration gives these profiles. The determinant of the profile rows is 4, so with converse right probes the crossed array is
    [[17,29,35],[29,49,59],[35,59,73]],
with determinant −16. The whole boards are strong because each factor is strong and a return edge crosses the join; no endpoint hypothesis is omitted. 

For any unknown right pointed tournament, the three crossed heights x₁,x₂,x₃ read its exact profile:
    L=(x₃−x₂)/2,
    H=(x₂−x₁)/2−L,
    S=3(H+L)−x₁.
Thus a third probe distinguishes the lost marked endpoint from the baseline and the reentry count; the Smith factors of this fixed probe matrix are 1,2,2 (gcd entries 1, gcd 2-minors 2, determinant 4). Three probes are necessary for this *linear* universal recovery over Q because the physical profile span has rank three. This does not imply no two nonlinear queries can identify a constrained finite bank; nor does it construct arbitrary desired profiles. The source's five-site internal flip is a special row difference (0,0,2), so its mixed four-corner gain reads just the negative endpoint product. Connections with the peer's triple observer are exact at the interface level: retaining a small marked dictionary is stronger than a total-height read.
