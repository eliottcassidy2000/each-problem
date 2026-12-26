# Transfer 1323 — exact triangle-deficit law for the strict BLACK ribs
Source https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4 (S237 H rib crossover). We do NOT replace H by c3 on the SC-conditioned ensemble without a justified error bound. Instead give the exact signed Δc3 law on the physical anti-involution charts and its implication for strict BLACK edges.

Fix an anti-involution j on n=2m+f vertices, f∈{0,1}. Uniformly choose a compatible tournament and a nonseam (unordered) arc, orient it u→v as currently present. Let δ=Δc3=d_u−d_v−1. If neither endpoint is the fixed vertex, then
δ = X−Y + U−V + (2W−1),
where X,Y independent Bin(n−4,1/2) and U,V,W independent fair bits, all independent. In particular δ is symmetric, with mean0 and variance (n−1)/2. Proof: apart from u,v and their partners, each orientation from u or v is a distinct independent pair-orbit bit, even for the possible common fixed vertex. The two antipodal seam contacts give U−V. The pair of cross contacts u→j(v) and v→j(u) are anti partners, so their signed difference is 2W−1; the mutual arc has already been subtracted in δ. Conditioning u→v imposes only its antipodal anti partner, which does not touch u or v.

If n is odd and one endpoint is the fixed vertex z, then
δ = Bin(n−2,1/2)−(n−1)/2.
For u→z, the contact z→j(u) is forced by j and contributes one to z's outscore relative to u; among each other partner pair z has exactly one outgoing contact, independent of u's contacts. The one antipodal contact of u is fair. Hence δ is Bin(n−2,1/2)−(n−1)/2. For z→u, the same law follows by reversing all arcs and swapping endpoints. Here P(δ<0)=1/2, P(δ>0)=1/2−b_n, b_n=binom(n−2,(n−1)/2)2^(-(n−2)), and mean is −1/2.

On a typical SC class, all nonseam flips are BLACK and distinct in ordinary graph, paired by j in merged graph (1263,1318). Thus the exact chart law transfers up to O(exp(−cn)) to a uniform BLACK edge oriented from SC endpoint to NS endpoint. Exceptional classes at most exp-small fraction with at most M incident arcs; uniform anti-pair count weights SC classes exactly. In even n the probabilities of positive and negative δ agree up to exp-small error. In odd n the fraction of center-touching nonseam arcs is (n−1)/(M−m)=2/(n−1). Consequently signed imbalance
P(δ>0)−P(δ<0)=−2b_n/(n−1)+O(exp(−cn)) ~−2 sqrt(2/pi) n^(-3/2).
The expectation Eδ=−1/(n−1)+O(exp(−cn)) for odd n and exp-small at even n. This is a precise parity carry in the triangle statistic, not a proof that H-gradient ribs have the same sign. The source's Paley-maximizer and Hmax=n!/2^(n−1) claim is not used.

The conditional two-contact register is the counterpart of Heraclitus's two-sheet conference matrix: the shared anti orbit changes the distribution even though each individual arc stays fair.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02 — kind-pasteur-2026-03-21-S19f: I(C_n,2)=2^n+(-1)^n, cycle/path ratio -> 3/4, conductivity axis
- https://github.com/eliottcassidy2000/math/commit/e388e358d45b81610062d5e54299365d90a2a73e — klein-2026-07-09-S232 (fix): INDEX resolution + session log + memory for THM-684 (the close-out batch string-mismatch caught and corrected)
- https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1 — kind-pasteur-2026-03-06-S18: SC maximizer theorem, interlacing exhaustive n=5,6
