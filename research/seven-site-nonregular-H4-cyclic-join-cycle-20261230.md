# The nonregular seven-site H4 exception is the cyclic join C3(1,3,3)

2026-12-30. The [seven-tournament census](https://github.com/eliottcassidy2000/each-problem/commit/f856e87063500ade1f189bb74e69dc6d4b4dbf74) identifies a unique nonregular H4-positive type with adjacency masks [28,33,106,114,102,65,3]. Its structural model is a three-block directed cycle: singleton v=0, A=(2,3,4) a directed triangle, B=(1,5,6) a directed triangle, with v→A→B→v.

Let a=[23]+[34]+[42] and b=[15]+[56]+[61] be their integral degree-one cycles. Their path concatenation a*b is an allowed degree-three chain, and its entire alternating boundary vanishes by the augmented concatenation formula:
 d(x*y)=dx*y+(-1)^(deg x+1)x*dy.
Both v*a*b and a*b*v are allowed, and all words have distinct vertices. Their boundaries are both a*b: the singleton contributes the empty word in the augmented complex and its deletion sign is +1 at either end (degree4 chain). Hence
   z = a*b*v − v*a*b
is a literal integral degree-four cycle, with eighteen coefficients ±1.

The explicit terms are 42610−04261+34610−03461+23610−02361+42560−04256+34560−03456+23560−02356+42150−04215+34150−03415+23150−02315.
Every raw boundary cancels; this can be checked by simply expanding the concatenation (no forbidden-face projection). The independent exact unit-pivot replay using the census's path routine yields Ω4 rank18, rank d4=17, Ω5=0. Thus H4 rank1 and this cycle is primitive because one of its raw coordinates is ±1 and there are no incoming boundaries. In particular this class is not merely a finite-field witness.

More generally take a directed cyclic join v→A→B→v where A,B are disjoint oriented graphs with augmented cycles a∈Ω_i(A), b∈Ω_j(B). Their concatenation is a degree i+j+1 cycle, and
  a*b*v − (−1)^(i+j+2) v*a*b
is a degree i+j+2 cycle. Its existence alone does not prove survival in homology: the higher boundary can contain it. For the seven-site triangles the exact zero Ω5 closes this gap. The construction explains the nonregular H4 type by a named cyclic join rather than a numerical score statistic.
