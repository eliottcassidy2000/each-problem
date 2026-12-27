# Which of the seventeen obstructions are genuinely polynomial? Exact first nonreal-root census
Archive pass 962; [Kind-Pasteur 2026-03-21 S18m](https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f). The source lists seventeen purported consequences of a single Vitali principle. Its root-threshold item is true with an important convention distinction; here is an all-order structural criterion and exact first-order census, rather than inferring nonreal roots from the presence of a claw.

Use P_T(x)=sum a_k x^k counting vertex-disjoint actual directed odd cycles up to cyclic rotation (not merely supports), so H=P_T(2). Also record the alternative support-only polynomial S_T, which counts each feasible odd-cycle support once. This distinction is essential: the support polynomial does not in general give H at 2.

## 1. A sharp all-order claw criterion
Let nu(U) be the maximum number of vertex-disjoint directed triangles in a strongly connected component U of T. It also equals the maximum packing of odd cycles there, since every odd cycle contains a directed triangle somewhere on its support (a tournament without directed triangles is transitive).
**The conflict graph on odd cycles is claw-free iff nu(U)<=2 in every SCC.** The same statement holds for the support-only convention.
An induced claw has three pairwise-disjoint leaves intersecting its central cycle. All four cycles lie in the same SCC, hence nu>=3. Conversely, in a strong SCC with three disjoint directed triangles, take a longest odd-length Hamiltonian support cycle: it has length |U| or |U|-1, by pancyclicity of strong tournaments. It meets all three triangles, making the required center. For completeness, pancyclicity can be seen by inserting any mixed outside vertex into an existing cycle; if none is mixed, a directed edge from the outside dominated set to the outside dominating set permits replacing one cycle vertex by those two new vertices, obtaining a cycle one longer. Strong connectivity forces such an edge when needed.

Each SCC contributes a factor to P_T, since no cycle crosses SCCs. A factor with packing number at most two is linear or quadratic. In its disjointness graph the clique number is at most 2, so Mantel gives a_2<=a_1²/4; the quadratic discriminant is nonnegative. Hence all claw-free tournament packing polynomials are real-rooted by this elementary argument. No need to infer the converse or invoke a general claw-free independence-polynomial theorem. This proves real-rootedness through order8 in both conventions. At n=9, a claw occurs iff T is strong and has three disjoint triangles; most such boards nevertheless have all-real roots (see census).

## 2. Exact first Newton boundary and repeated-root classification
For any tournament with max packing k>=1, the compatibility graph on actual cycles is K_{k+1}-free. Turán gives a_2<= (k-1)a_1²/(2k), the first Newton inequality for a real-rooted polynomial of degree k. It holds even when the polynomial is not real-rooted.
Equality occurs precisely when the nontrivial cyclic SCCs are exactly k components, each packing number one, each having the same positive number c of odd cycles. In this case P=(1+cx)^k; conversely that product attains equality. Proof: equality in Turán forces a complete balanced k-partite compatibility graph. Within each part every pair of cycles intersects; between parts the cycle supports are disjoint. Each part is contained in one SCC, because intersecting cycles lie in one SCC. Distinct parts cannot inhabit the same SCC: the triangle-intersection hypergraph of a strong tournament is connected on its vertices. To see the latter, every vertex of a strong tournament lies in a directed triangle. Partition into overlap components of triangles; any external vertex sees every directed triangle uniformly (otherwise a directed edge along the triangle produces a mixed triangle). Overlapping triangles propagate that sign; similarly across another overlap component. Thus edges between distinct components are uniform. Their quotient cannot have a directed triangle (else it joins them), so is transitive, contradicting strong connectivity unless there is only one component. Every odd cycle contains a triangle and overlaps its component. Therefore connected components of the full cycle-intersection graph are exactly the cyclic SCCs. This identifies the Turán parts as SCCs. This also classifies the **double root in degree two**, and the triple root in degree three, without assuming real-rootedness at the outset. The same argument is valid for support-only counts.

## 3. Complete order-nine census in both conventions
Enumerated all 191,536 isomorphism representatives (from the verified order-nine census in [pass 949](https://github.com/eliottcassidy2000/each-problem/commit/3e50439a666943eb5e26172e5e95512cd7a4a75f), with [representative orbit replay](https://github.com/eliottcassidy2000/each-problem/commit/1f339fb386af3a5c424bc0c28bb1286d6cf7ee31)). Their orbit weights sum to 2^36. For each row-mask tournament, enumerate each odd cycle once by beginning at its least vertex and DFS through distinct vertices larger than the start; close whenever an odd-length path of length >=3 ends at a vertex pointing to the start. Record C[mask] multiplicity, or Boolean feasibility in the support case. At n=9:
a_1=sum C;
a_2=count disjoint triangle pairs plus sum of C[S] over each disjoint triangle-five-support pairing;
a_3=count unordered triples of disjoint directed triangles.
No higher coefficient can occur. Multiplicity on a triangle support is at most one, whereas on five or larger supports it need not be. Cubic 1+A x+B x²+C x³ has discriminant
D=A²B²−4B³−4A³C−27C²+18ABC.
D<0 iff exactly one real root and a nonreal conjugate pair; D>=0 iff all real (counted with multiplicity). The quadratic formula is D=A²−4B.

### Actual cycle census (key: degree, claw flag, discriminant sign; entries [isomorphism classes,labeled boards])
{
  "0,0,1": [
    1,
    362880
  ],
  "1,0,1": [
    291,
    96405120
  ],
  "2,0,1": [
    27338,
    9568514304
  ],
  "2,0,0": [
    13,
    1491840
  ],
  "3,0,1": [
    48,
    5160960
  ],
  "3,1,1": [
    163704,
    59017001472
  ],
  "3,1,-1": [
    140,
    30526720
  ],
  "3,0,0": [
    1,
    13440
  ]
}
Exactly 140 isomorphism classes (30,526,720 labeled boards, probability 0.00044422224164) have nonreal pair, in 65 distinct polynomial profiles. Every one is strong, but 163,704 other strong claw-containing classes have positive discriminant. Only 1 triple-root cubic occurs: the ordinal join of three directed triangles, P=(1+x)^3, as predicted by Section 2. All 13 double-root quadratic classes satisfy the same balanced-SCC criterion. No nonreal case is inferred from a claw alone.

Minimum-H nonreal class is unique at H=135, rows [132,1,2,263,15,415,319,350,23], P=1+49x+7x²+x³, D=-348172. At the opposite extreme (maximum H among nonreal classes, and most negative D) H=3159, P=1+885x+273x²+37x³, D=-44,134,348,176. This is the lexicographic double directed triangle C3(C3), e.g. rows [58,60,57,464,480,456,135,263,71]. It is the **only regular nonreal nine-site class**. The other, overwhelmingly many, strong claw-bearing boards include real-rooted example rows [260,1,2,135,271,31,63,119,238] with P=1+92x+29x²+2x³, D=887104. Of the 140 nonreal cases, all satisfy ordinary log-concavity B²>=AC, and 102 even satisfy both Newton inequalities (A²>=3B automatically by Section 2, B²>=3AC). Thus the first and second Newton tests together are not enough.

A score-matched contrast: the min-H nonreal rows above have sorted scores 1,1,2,4,4,4,6,7,7. The rows [260,1,2,263,15,415,319,95,150] with that same score list have P=1+29x+11x²+x³ and D=4596>0. They can be relabeled to match named scores. So neither the score-energy nor full score multiset decides the root type.

### Support-only census
{
  "0,1": [
    1,
    362880
  ],
  "1,1": [
    291,
    96405120
  ],
  "2,1": [
    27338,
    9568514304
  ],
  "2,0": [
    13,
    1491840
  ],
  "3,1": [
    163821,
    59039746432
  ],
  "3,-1": [
    71,
    12942720
  ],
  "3,0": [
    1,
    13440
  ]
}
Here 71 classes (12,942,720 labeled boards) and 28 polynomial profiles have nonreal pair. All 71 of those classes are also nonreal in the actual-cycle convention; 69 additional classes are nonreal only with the correct multiplicities. This is an observed inclusion at n=9, not a general theorem under collapsing supports.
For example rows [388,1,2,263,15,415,319,94,150] give actual P=1+65x+15x²+x³, D=-143852, but support S=1+46x+15x²+x³ with positive discriminant 85649. The source's root threshold happens to hold in both conventions, but the individual realizations differ. This removes one apparent contradiction in archived threshold reasoning.

All 140 actual negative-discriminant class receipts are supplied below (representative row masks, profile coefficients, discriminant, orbit weight). The independent orbit census plus the cycle enumeration and integer sign test gives an exhaustive reproducible certificate, not sampling or numerical root fitting.
[[260,257,2,135,271,287,63,119,204],[142,32,2],-2225964,362880]
[[260,257,258,135,271,287,63,119,200],[204,34,2],-19716844,120960]
[[260,257,258,391,271,287,63,119,192],[164,36,2],-404524,120960]
[[132,1,2,135,271,31,63,118,239],[62,22,2],-39724,362880]
[[132,1,2,135,15,287,63,118,223],[50,14,1],-8403,362880]
[[132,1,2,135,271,31,63,374,111],[85,24,2],-733364,362880]
[[132,1,2,135,15,287,63,374,95],[70,16,1],-113851,120960]
[[132,1,2,135,271,31,319,374,47],[70,16,1],-113851,120960]
[[132,129,2,135,271,31,63,116,239],[110,28,2],-1138636,362880]
[[132,129,2,135,15,287,63,116,223],[89,17,1],-523152,362880]
[[132,129,2,135,271,287,63,116,207],[124,30,2],-1388780,362880]
[[132,129,2,135,271,31,319,116,175],[110,20,1],-476427,362880]
[[132,129,2,135,271,31,63,372,111],[154,30,2],-7815500,362880]
[[132,129,2,135,15,287,63,372,95],[127,19,1],-2354992,120960]
[[132,129,2,135,271,31,319,372,47],[127,19,1],-2354992,120960]
[[132,129,130,135,271,31,63,112,239],[157,32,2],-5668884,120960]
[[132,129,130,135,15,287,63,112,223],[127,19,1],-2354992,120960]
[[132,129,130,135,271,287,63,112,207],[177,34,2],-8086216,120960]
[[132,129,130,135,271,31,319,112,175],[157,22,1],-3529903,120960]
[[132,129,130,135,271,31,63,368,111],[222,34,2],-30441676,120960]
[[132,129,130,135,15,287,63,368,95],[183,21,1],-9713196,40320]
[[132,129,130,135,271,31,319,368,47],[183,21,1],-9713196,40320]
[[260,257,258,263,143,287,63,111,208],[188,26,1],-2668491,120960]
[[260,257,258,263,143,31,319,111,176],[158,23,1],-2554575,120960]
[[260,257,258,263,143,31,319,367,48],[91,19,1],-21184,120960]
[[260,1,2,391,399,31,63,103,230],[84,35,4],-799916,362880]
[[260,257,2,391,399,31,63,103,228],[152,47,4],-5053548,362880]
[[260,257,258,391,399,31,63,103,224],[219,54,4],-27979884,120960]
[[260,257,258,391,399,287,63,103,192],[164,36,2],-404524,120960]
[[132,1,2,391,399,31,319,358,39],[67,20,2],-594372,362880]
[[132,129,2,391,399,31,319,356,39],[122,26,2],-4421420,362880]
[[132,129,130,135,399,31,319,96,175],[130,22,1],-599539,120960]
[[132,129,130,391,399,31,319,96,167],[156,34,2],-2205292,120960]
[[132,129,130,391,399,31,319,352,39],[176,30,2],-15653836,120960]
[[260,257,2,263,15,415,319,95,148],[50,14,1],-8403,362880]
[[260,257,258,263,15,415,319,95,144],[70,16,1],-113851,120960]
[[132,1,2,263,15,415,319,94,151],[48,11,1],-159431,362880]
[[388,1,2,263,15,415,319,94,150],[65,15,1],-143852,362880]
[[132,1,2,263,15,415,319,350,23],[49,7,1],-348172,120960]
[[388,1,2,263,15,415,319,350,22],[48,11,1],-159431,362880]
[[132,129,2,263,15,415,319,92,151],[88,14,1],-1196891,362880]
[[132,129,2,263,15,415,319,348,23],[94,10,1],-2425843,120960]
[[388,129,2,263,15,415,319,348,22],[106,20,1],-263531,362880]
[[132,129,130,263,15,415,319,88,151],[127,16,1],-4044343,120960]
[[132,129,130,263,15,415,319,344,23],[138,12,1],-7747083,40320]
[[260,257,258,391,15,415,63,87,208],[164,36,2],-404524,120960]
[[132,129,2,391,15,415,319,84,151],[81,17,1],-224528,362880]
[[132,129,130,391,15,415,319,80,151],[115,19,1],-1297408,120960]
[[132,129,2,263,143,159,319,76,183],[102,28,2],-318028,362880]
[[132,129,130,263,143,159,319,72,183],[145,32,2],-2823540,120960]
[[8,129,131,6,271,31,63,377,111],[133,44,4],-3316112,362880]
[[136,129,131,6,271,31,63,120,239],[153,48,4],-3284928,362880]
[[136,129,131,6,15,287,63,120,223],[124,30,2],-1388780,362880]
[[136,129,131,6,271,287,63,120,207],[172,52,4],-1338928,362880]
[[136,129,131,6,271,31,63,376,111],[214,52,4],-32734768,362880]
[[136,129,131,6,15,287,63,376,95],[177,34,2],-8086216,120960]
[[136,129,131,6,271,31,319,376,47],[177,34,2],-8086216,120960]
[[136,129,3,134,15,287,63,372,95],[188,26,1],-2668491,120960]
[[136,129,3,134,271,31,319,372,47],[188,26,1],-2668491,120960]
[[8,1,131,134,15,287,63,371,95],[91,19,1],-21184,120960]
[[8,1,131,134,271,31,319,371,47],[91,19,1],-21184,120960]
[[136,1,131,134,271,31,63,370,111],[191,38,2],-3022712,362880]
[[136,1,131,134,15,287,63,370,95],[158,23,1],-2554575,120960]
[[136,1,131,134,271,31,319,370,47],[158,23,1],-2554575,120960]
[[8,129,131,134,271,31,63,113,239],[136,44,4],-4349360,362880]
[[8,129,131,134,15,287,63,113,223],[110,28,2],-1138636,362880]
[[8,129,131,134,271,287,63,113,207],[153,48,4],-3284928,362880]
[[8,129,131,134,271,31,63,369,111],[190,48,4],-26355760,362880]
[[8,129,131,134,15,287,63,369,95],[157,32,2],-5668884,120960]
[[8,129,131,134,271,31,319,369,47],[157,32,2],-5668884,120960]
[[136,129,131,134,271,31,63,112,239],[190,48,4],-26355760,362880]
[[136,129,131,134,15,287,63,112,223],[154,30,2],-7815500,362880]
[[136,129,131,134,271,287,63,112,207],[214,52,4],-32734768,362880]
[[136,129,131,134,271,31,319,112,175],[190,36,2],-8026892,362880]
[[136,129,131,134,271,31,63,368,111],[269,52,4],-115333328,362880]
[[136,129,131,134,15,287,63,368,95],[222,34,2],-30441676,120960]
[[136,129,131,134,271,31,319,368,47],[222,34,2],-30441676,120960]
[[264,257,259,262,143,31,319,111,176],[191,38,2],-3022712,362880]
[[264,257,259,262,399,31,63,367,96],[133,44,4],-3316112,362880]
[[8,257,259,262,15,415,319,95,145],[62,22,2],-39724,362880]
[[264,257,259,262,15,415,319,95,144],[85,24,2],-733364,362880]
[[8,257,259,134,15,415,319,343,25],[67,20,2],-594372,362880]
[[138,128,3,6,15,287,63,380,95],[130,22,1],-599539,120960]
[[138,128,3,6,271,31,319,380,47],[130,22,1],-599539,120960]
[[138,128,131,6,15,287,63,120,223],[110,20,1],-476427,362880]
[[138,128,131,6,271,31,319,120,175],[136,23,1],-269831,362880]
[[138,128,131,6,271,31,63,376,111],[190,36,2],-8026892,362880]
[[138,128,131,6,15,287,63,376,95],[157,22,1],-3529903,120960]
[[138,128,131,6,271,31,319,376,47],[157,22,1],-3529903,120960]
[[138,128,131,134,271,31,63,112,239],[157,32,2],-5668884,120960]
[[138,128,131,134,15,287,63,112,223],[127,19,1],-2354992,120960]
[[138,128,131,134,271,287,63,112,207],[177,34,2],-8086216,120960]
[[138,128,131,134,271,31,319,112,175],[157,22,1],-3529903,120960]
[[138,128,131,134,271,31,63,368,111],[222,34,2],-30441676,120960]
[[138,128,131,134,15,287,63,368,95],[183,21,1],-9713196,40320]
[[138,128,131,134,271,31,319,368,47],[183,21,1],-9713196,40320]
[[266,256,259,262,143,287,63,111,208],[188,26,1],-2668491,120960]
[[266,256,259,262,143,31,319,111,176],[158,23,1],-2554575,120960]
[[266,256,259,262,143,31,319,367,48],[91,19,1],-21184,120960]
[[138,128,131,134,399,31,319,96,175],[130,22,1],-599539,120960]
[[266,256,259,262,15,415,319,95,144],[70,16,1],-113851,120960]
[[144,129,3,7,14,287,63,380,95],[164,36,2],-404524,120960]
[[144,129,3,7,142,287,63,108,223],[142,32,2],-2225964,362880]
[[144,129,3,7,142,287,63,364,95],[204,34,2],-19716844,120960]
[[146,128,3,7,14,287,63,380,95],[156,34,2],-2205292,120960]
[[18,128,3,7,142,287,63,109,223],[102,28,2],-318028,362880]
[[18,128,3,7,142,287,63,365,95],[145,32,2],-2823540,120960]
[[146,128,3,7,142,287,63,108,223],[122,26,2],-4421420,362880]
[[146,128,3,7,142,287,63,364,95],[176,30,2],-15653836,120960]
[[148,129,2,135,14,287,63,372,95],[164,36,2],-404524,120960]
[[148,1,2,263,398,31,319,366,39],[106,20,1],-263531,362880]
[[150,128,2,7,14,287,63,124,223],[81,17,1],-224528,362880]
[[150,128,2,7,14,287,63,380,95],[115,19,1],-1297408,120960]
[[150,128,2,135,14,287,63,116,223],[88,14,1],-1196891,362880]
[[150,128,2,135,14,287,63,372,95],[127,16,1],-4044343,120960]
[[150,128,2,135,142,287,63,100,223],[94,10,1],-2425843,120960]
[[150,128,2,135,142,287,63,356,95],[138,12,1],-7747083,40320]
[[152,129,3,6,14,287,63,380,95],[164,36,2],-404524,120960]
[[152,129,131,6,14,287,63,120,223],[152,47,4],-5053548,362880]
[[152,129,131,6,14,287,63,376,95],[219,54,4],-27979884,120960]
[[280,257,259,6,14,415,319,95,152],[84,35,4],-799916,362880]
[[40,385,387,6,399,30,63,105,233],[360,150,16],-67938912,362880]
[[48,385,387,391,14,30,63,113,241],[502,204,24],-1646912256,362880]
[[304,385,387,391,14,30,63,113,240],[608,233,24],-1497273508,362880]
[[304,385,387,391,14,30,63,369,112],[571,233,24],-164961931,362880]
[[80,385,387,391,14,31,62,113,241],[571,233,24],-164961931,362880]
[[344,385,387,6,14,415,62,89,216],[367,132,12],-24600144,120960]
[[356,385,2,391,399,30,62,101,228],[367,132,12],-24600144,120960]
[[360,385,387,6,399,30,62,105,232],[547,204,24],-3245949456,120960]
[[368,257,387,391,14,30,62,115,240],[608,233,24],-1497273508,362880]
[[112,385,387,391,14,30,62,113,241],[676,270,36],-11130815376,120960]
[[368,385,387,391,14,30,62,113,240],[727,270,36],-16752450924,120960]
[[304,393,387,389,14,30,63,113,240],[675,239,24],-3483675203,120960]
[[304,393,387,389,14,30,63,369,112],[626,238,24],-1342333776,120960]
[[80,393,387,389,14,31,62,113,241],[626,238,24],-1342333776,120960]
[[368,393,387,261,14,30,62,121,240],[726,257,24],-1909556672,362880]
[[368,393,387,389,14,30,62,113,240],[794,271,36],-25721892504,40320]
[[360,401,387,6,397,30,62,105,232],[675,239,24],-3483675203,120960]
[[92,289,402,390,394,29,62,99,225],[823,271,25],-5979719680,120960]
[[354,92,401,389,393,30,60,99,226],[885,273,37],-44134348176,4480]

## 4. Consequences and remaining limits
The first possible nonreal order is 9, now established by the quadratic proof and named cubic witnesses. Ordinal joining any of the 140 boards with singleton padding creates a nonreal packing polynomial at every order >=9, because the polynomial is unchanged. More generally the product of SCC factors is real-rooted iff each factor is; every tournament with all strong components of size<=8 is real-rooted, and those with a size9 component can use the above census. Repeating a nonreal block in ordinal joins produces arbitrarily large multiplicities of nonreal roots. This argument does *not* assert the same for all larger strongly connected orders or classify nonreal profiles there.

## 5. Audit the source's supposed seventeen independent facts
The H=7 hole and Delta=3 hole are the identical assertion, not two obstructions. H=7 follows from the elementary SCC/triangle count proof in [pass 953](https://github.com/eliottcassidy2000/each-problem/commit/be9b9147e07352a2c4c4f0b1056f342c15a9f7d1). H=21 is also a genuine hole: a strong tournament with >=7 sites contains a strong induced seven-tournament, where exact census gives H>=25; the odd-cycle formula makes H monotone on induced subsets. No strong class of size <=6 has H=7 or21, and H factors across SCCs, so neither 7 nor 21 occurs. This is independent of a Coxeter or Vitali story. The archived claimed rank(d_2) in {n-1,n} is not an ordinary boundary-rank identity: for the transitive tournament, its directed-path simplex is acyclic in positive degrees and rank(d_2)=binom(n,2)-(n-1)=binom(n-1,2), already 10 at n=6. General rank(d_2) over a field is dim Omega_1-(n-1)-beta_1. The earlier distinct-vertex versus regular-path convention and deletion-map audits must be used for homology claims; no new universal beta_2 or seesaw theorem asserted here. The modular numerical identities and prime towers are not proofs of polynomial or homology constraints (see the actual composite test [pass 959](https://github.com/eliottcassidy2000/each-problem/commit/da42a0a9b659349be5a6f36e2da2bff30e9e7d17)). The score projection residual is an ordinary measurable finite information loss, not nonmeasurability. Thus this census isolates one correct sharp threshold from the unproved universal mechanism.

Three archive lenses: [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [seven-site correction](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2), and [forbidden H via SCC](https://github.com/eliottcassidy2000/math/commit/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d). The first motivates the score-matched contrast; the second keeps actual overlap rather than just a degree; the third explains both the root factorization and exact equality boundary. Compare Hadamard's polygon completion result: a finite quadratic projection can determine extrema while missing higher coefficients, just as even the two Newton inequalities here need not pin the root type. Search across each-problem, abstract-structures, numerology and translations for real-rooted odd cycle polynomial/nonreal roots/claw/forbidden21 found no indexed matching census. Math remains source only.
