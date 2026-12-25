# Transfer 465 — an exact seven-site obstruction to double-cone fillings

Source [KPS S42](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-098-from-kind-pasteur-2026-03-08-kind-pasteur-s42-cone-from-t.md) proposes filling rooted swap cycles by sums (v,a,b,c)+(a,b,c,v). Both terms are allowed exactly when these sites form the directed four-cycle v→a→b→c→v. We show an explicit rooted cycle where no valid double-cone sum works, even over Q, but an ordinary integral Ω3 filling exists. Distinct-vertex convention.

For root v, let L be the bipartite cross graph O→I between out- and in-neighbors. For edge a→c in L write τ_ac=(v,a,c)−(a,c,v). An integer cycle flow z on L with zero row and column sums gives an Ω2 cycle sum z_ac τ_ac: the forbidden and allowed faces cancel separately by the row and column equations. This embeds the graph cycle lattice as the rooted-portion kernel of the simplex projection from [Transfer 461](https://github.com/eliottcassidy2000/each-problem/commit/e57c7f92ec60c0be42089e2233ddfd93d84bdac1).

A rectangle in L always has a four-path filling: choose a→b between its two out-sites and take the difference of double-cones through c and d, its two in-sites. The boundary is τ_ac−τ_bc−τ_ad+τ_bd after the common row terms cancel. Hence if L is chordal bipartite, its whole integral graph cycle lattice is filled by double-cones: recursively split each cycle along a chord until only rectangles remain. Longer chordless cycles are the crucial new case.

## Explicit obstruction
Take n=7, mask 22066 (lexicographic upper pairs, 1=low→high), v=2. The seven adjacency rows are

0010011
1000011
0100101
1110000
1101000
0011100
0001110

O=(1,4,6), I=(0,3,5), and the crossing matrix is rows 101,110,011, a chordless hexagon. Its unit cycle is

z=τ_10−τ_15+τ_65−τ_63+τ_43−τ_40.

There are exactly twelve double-cone columns, with (a,b,c) in order
153,163,105,165,410,430,405,415,630,640,643,653.
Let α_1,…,α_12 be their coefficients. From the forbidden-face rows alone, every allowable double-cone sum has coefficient vector in the span of the following three vectors:
- (+1,−1,0,+1,0,0,0,0,0,0,0,−1)
- (0,0,+1,0,−1,0,−1,+1,0,0,0,0)
- (0,0,0,0,0,+1,0,0,−1,+1,−1,0).

For explicit replay, the nine independent relations are α1+α12=α1+α2=α2+α4=α3+α7=α5+α8=α6+α9=α7+α8=α9+α10=α10+α11=0. These have unit pivots, and substitution in the six-face boundary formula for each double cone makes the entire raw boundary zero for each of the three vectors. Therefore the double-cone boundary image is zero in this chart (raw rank 9, forbidden rank 9). The hexagon cycle cannot be filled by this ansatz over any field or Z.

Nevertheless an explicit allowed path-3 filling is the following signed sum (four digits give the named ordered path):
−2165, −0532, +0632, −0652, −1065, −1052, −3026, −0264, −3216, −3106, −4302, −2410, −5321, −0521, −0241, −0631, +0641, +0531, +2631, −2641, −2431, −4310.

Direct alternating deletion gives exactly the twelve nonzero terms of z and no forbidden terms, so w∈Ω3 and ∂w=z integrally. This is an obstruction to a restricted ansatz, NOT a counterexample to β2=0. In the same witness the four-rank F2 calculation gives β2=0. A scan with exact XOR elimination found no double-cone deficit through six sites in the rooted graph register; witness above is at seven. No claim that rational checking of every smaller case was performed.

Three archive lenses: [first-gap nonmonotonicity](https://github.com/eliottcassidy2000/math/commit/49655361494cc6581fee544ddae93b9db5a18944) warns against extrapolating the first small orders; [conic-pair fold wall](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf) motivates separating the projection image from a physical lift; [G4/Z2=K3](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43) separates a quotient relation from its named lift. The peer's [rooted partial TT-star graph](https://github.com/eliottcassidy2000/each-problem/commit/4476f40a24c279487fb27ffaa433776d008d4bcb) suggests using graph circuits rather than scalar rank surplus as primitive certificates.
