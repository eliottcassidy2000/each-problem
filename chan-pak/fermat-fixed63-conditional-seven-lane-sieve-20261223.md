# Fixed 63 near-sink branch: conditional seven-adic sieve

Source [fixed63_missing_lane_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fixed63_missing_lane_20261116), rotation base1242 / expanded5944. Literal word 1 then 4+6t near-sinks yields H=7q_t, q_t=(1840·64^t−41)/7, q_0=257. Archive proves q_t is 7-adically bijective/isometric. Prime survival is not thereby guaranteed.

The recurrence q_(t+1)=64q_t+369 implies q_t≡5+5t mod7, so t=6 mod7 never gives prime q_t (q_t≥257). For other phases, the following verified prime bank gives exact conditional survivor densities, constant under fixing any subsequent 7-adic digits. Triples (p, order64 mod p, unique forbidden t mod order):
(67,11,1), (71,35,28), (239,119,73), (251,25,1), (257,8,0), (281,35,21), (421,70,43), (617,77,71), (827,413,51), (911,91,23), (1051,175,98).
Each is checked by iterating 64^i mod p for the given period, requiring 1 first at the stated order and 1840·64^i=41 mod p exactly at the listed residue (all p prime, coprime to 7·1840). Thus these describe entire zero classes, not finite absolute tests.

The 1051 class is redundant globally: t=98 mod175 implies t=28 mod35, rejected by 71. The 251 class t=1 mod25 is redundant within phase0, as 281 rejects t=21 mod35. Thus multiplying unconditional local densities is not exact.

Fix t mod7^a, a≥1. The five pairwise coprime residual CRT widths are 200 (71,251,257,281,421,1051), 11 (67,617), 17 (239), 59 (827),13 (911). Each is coprime to 7, and the initial digit decides whether a 7-dependent forbidden class is active. The following are numerator tuples over these widths:
t mod7 | q_t mod7 | survivors
0 | 5 | 105,10,17,59,13
1 | 3 | 148,9,17,59,13
2 | 1 | 168,10,17,58,12
3 | 6 | 168,10,16,59,13
4 | 4 | 168,10,17,59,13
5 | 2 | 168,10,17,59,13
6 | 0 | all rejected by 7

Proof of width200 group: phase0 excludes t=1 or3 mod5 then t=0 mod8, so 3/5·7/8=105/200. Phase1 excludes t=3 mod10 (20 slots), t=0 mod8 (25 slots), and t=1 mod25 (8 slots); the first is disjoint from both others, which overlap in one slot. Hence 148. Remaining phases have just the mod8/mod25 overlap, giving 168. Width11 has two distinct forbidden residues in phase1, otherwise one. Width17 excludes one in phase3; width59 and13 exclude one each in phase2. Multiply entries divided by widths, by CRT, exactly. Enumerating each residual register confirms the table. The prime exception q_0=257 must be retained when interpreting zero residues as proper divisors. Survivor densities here are for local sieve status only, not prime counts.

Three archive connections: the physical 15-profile mod15 bank from this session, the old 1/8 wedge and Fermat 257 mark, and the first-25 periodic sieve's false-positive theorem. Euclid's clock seam and Riemann's marked critical lanes give the same warning: the named 7-adic continuation can be exact while transverse CRT marks still decide admissibility. This never proves full absolute 7p coverage.
