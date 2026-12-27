# Transfer 2178 — an arithmetic half-rank criterion matches the m^(−3/2) signed-gap scale

Source https://github.com/eliottcassidy2000/math/commit/7063408d231b50516922e7ac7cc41305e07f8e18 (matched-B signed mutual-gap study). The old small-height experiment suggested a 1/m floor, but the later radix progression construction disproves such a universal floor. Here obtain a positive sufficient condition at the sharper m^(-3/2) scale, separating resonant triples from generic ones.

For distinct positive speeds v₁,...,v_m and δ>0, define
J₂=Σ_{i<j} gcd(v_i,v_j)/max(v_i,v_j).
For every triple i<j<k and ε,η∈{±1}, put a=|v_i−εv_j|, b=|v_i−ηv_k| (both positive), and set
J₃=Σ_{i<j<k} Σ_{ε,η} gcd(a,b)/max(a,b).

Elementary pair estimate: for nonzero integer frequencies a,b, uniform t, and arbitrary target phases, the measure of their two radius-δ danger arcs is at most 4δ²+2δ gcd(a,b)/max(|a|,|b|). Divide out the gcd, take a to be the larger coprime frequency, condition on at mod1 in its interval (length 2δ); the other coordinate over those a inverse branches is a shifted equally spaced a-grid, so its conditional probability is at most 2δ+1/a. This proof is exact and phase-independent.

By the earlier exact folded signed feasibility law, failure is either a pair near one common endpoint (x_i+x_j<δ or 1−x_i−x_j<δ), a triple of folded span <δ, or, with the observer included, a single x_i<δ. Each endpoint failure implies two original distances near 0 or both near 1/2, bounded by the pair estimate for v_i,v_j. A triple of folded span <δ admits signs making the two differences from i small on the circle; union over four choices and apply the pair estimate to a,b. Hence failure measure ≤
2mδ + (8 binom(m,2)+16 binom(m,3))δ² + (4J₂+2J₃)δ.
The single term can be omitted without observer. Whenever the RHS <1 there exists an actual t and sign choice meeting clearance δ. In particular J₃=O(m^(3/2)) and J₂=O(m^(3/2)) imply a physical lower bound Ω(m^-3/2), matching the exponent of the worst-case upper family on this arithmetic stratum.

This regime is not empty and is generic among very large independently sampled integer speeds. If the speeds are independent uniform 1..Q, the probability of a fixed pair or fixed signed difference pair (a,b) with a,b nonzero is O(1/Q²) by conditioning on v_i and counting the at most two possible v_j,v_k per absolute difference. The sum of gcd(a,b)/max(a,b) over 1≤a,b≤2Q is O(Q log Q): partition by gcd g, then group primitive pairs by maximum k, whose number is O(k). Thus E(J₃)=O(m³ log Q/Q) (ignore collisions, which have probability O(m²/Q)); E(J₂)=O(m² log Q/Q). Taking Q=m³ for example, with probability tending to one both are o(m^(3/2)) by Markov and speeds are distinct. A sufficiently small universal c in δ=c m^-3/2 gives positive good phase mass with high probability over speed sampling. This argument samples speed sets, then proves existence on their actual one-dimensional phase curves. It does not replace phase dynamics by independent positions, nor prove the uniform worst-case lower exponent. The peer independent-position benchmark e^(-2c²) is complementary but not needed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380 — opus-2026-06-03-S585: orbit-rigidity taxonomy -- static vs dynamical(doubling); witness orbit fragments at even n; H3-H6 hypotheses (HYP-2126)
- https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a — kind-pasteur-2026-03-14-S108: session close — audit + proof pursuit + A000255
- https://github.com/eliottcassidy2000/math/commit/11065889fa9e09829f2107bee4afca2bf3a15362 — opus-2026-07-15-S314: checkpoint - THM-864 (beat-localization lemma REFEREE-GRADE: sub-orbit exact APs + signed sawtooth cancellation 2kappa/y per E-component => err <= 1
