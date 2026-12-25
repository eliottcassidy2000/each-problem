# Transfer 640 — the exact top five Hamilton levels at fixed odd-cycle stock

Source: [Opus S71e](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c), simplex H=3^m and the α₁ gaps. Instead of using numerical proximity of projective sizes to claim coverage, fix m=α₁, the number of all named directed odd cycles. We can give the largest five possible H values among all tournament orders, with sharp structural rigidity throughout the top band.

## Theorem
For each m≥6, the five largest distinct attainable Hamilton counts at fixed m are, in decreasing order,
3^m, 5·3^(m−2), 25·3^(m−4), 125·3^(m−6), 9·3^(m−4).
Every value above the fifth comes from a tournament whose nontrivial strongly connected components are exclusively triangles and strong four-tournaments. If b is the number of strong four-components, the physical conflict polynomial is (1+x)^(m−2b)(1+2x)^b, and the first four levels have b=0,1,2,3 respectively. Equality at the fifth forces the conflict graph to be one K4 and m−4 isolated vertices.

Proof. All odd cycles are contained in individual SCCs, and their conflict graph (adjacency means share a vertex) is a disjoint union across SCCs. The odd-cycle-pack identity gives H=I(Ω,2). A strong component on three vertices has one directed odd cycle; a strong four-component has two directed triangles, both intersecting (its score sequence is 1,1,2,2). Therefore if no SCC has size ≥5, the conflict graph is exactly (m−2b)K1⊔bK2, giving H=3^(m−2b)5^b.

Every strong tournament on ≥5 vertices contains a strong five-card. For completeness start with a directed triangle. For a cycle of length 3 or 4, a mixed adjacent outside vertex can be inserted in some arc; if no outside vertex has mixed contacts, strongness implies both dominating and dominated outside classes are nonempty with an arc from the dominated class to the dominating class. Then those two vertices and any three consecutive cycle vertices give a five-cycle. In either regime a five-cycle is obtained after at most two insertions. Its induced five-card is strong. Each outdegree lies in [1,3] and their sum is 10. Convexity yields Σ binom(d_i,2)≤7 (at 1,1,2,3,3), so its triangle count is at least binom(5,3)−7=3. In addition the five-cycle itself is an odd cycle. Any two of these four named odd cycles share a vertex because their lengths are ≥3 and the card has only five vertices. Thus Ω contains a K4.

Consequently the presence of a large SCC implies
H≤I(K4⊔(m−4)K1,2)=9·3^(m−4).
This inequality is strict if there is any extra conflict edge: the two endpoints of an added edge, which were a legitimate independent pair before, contribute positive weight 4 and are lost. Equality therefore requires exactly the displayed conflict graph; it is realized by a strong five-tournament having exactly four odd cycles (the one-feedback shore word 1000 has C=4) and m−4 disjoint triangle components in ordinal order. This proves attainability of the fifth.

For small-SCC graphs H/3^m=(5/9)^b. The values for b=0,1,2,3 are all greater than 1/9, while those for b≥4 are less than 1/9. Since m≥6 permits all four b values, these are the precise four levels above the large-SCC cutoff. Each is realized by the stated SCC product, and they decrease strictly. For m=4,5 only the first three b-values fit, so the K4 cutoff is the next level rather than fifth. This clarifies the simplex/cuboid gap in terms of actual full conflict geometry.

This is a stock-conditioned ranking theorem, not a bound on H at fixed number of sites (the constructions may use many sites). It gives no unrestricted Chan–Pak proof. In particular the archive's claim that one successful H=73 proves every other value exists is not logically valid.

## Cross-links
- [Partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a): the top levels are a genuine partition of cycle stock into 1- and 2-components.
- [THM-200/201/202 H-spectrum gaps](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54): retain the full conflict graph before claiming a missing scalar value.
- [Pair overlap containment floor](https://github.com/eliottcassidy2000/math/commit/658bbd6c76f7b04bb0d02d3fed75e090e0dea35f180): K4 is a physical overlap certificate, independent of score coincidences.
- Littlewood's [factor-sensitive cyclic core bound](https://github.com/eliottcassidy2000/each-problem/commit/fc132ec1bf097b2ca5e8d2ed28149461f523d7f9) likewise separates a small-component product sector from the first large core. Here fixed odd-cycle stock gives a sharp transport barrier rather than a size estimate.
