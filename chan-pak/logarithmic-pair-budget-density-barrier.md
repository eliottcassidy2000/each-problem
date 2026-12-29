# A positive pair budget must grow at least logarithmically for dense coverage

Improve the [transitive-complement core encoding](https://github.com/eliottcassidy2000/each-problem/commit/3c799270b28162dd4f03aaddb382766d04db0a9f). Let k be the number of disjoint odd-cycle pairs (positive), U the incident-triangle core, and s the size of a maximum disjoint-triangle packing in U. There is a pair of incident triangles, so s≥2. The packing complement is transitive. For s≥4, each incident triangle not in the packing meets at most three of the s named packing triangles, since the latter have disjoint supports. It therefore consumes at least s−3 distinct disjoint-pair edges to that packing. These edges are counted only once (each has one packed endpoint). The packing itself consumes binom(s,2) more. Thus
     
    |U| ≤ 3s + 3(k−binom(s,2))/(s−3).
     
A labeled encoding may put the 3s packed vertices first in any order and the complementary vertices in transitive order. The arbitrary arcs are only among the first 3s vertices and across to the rest. With u=|U| this costs at most
     
    binom(3s,2)+3s(u−3s)
    ≤ (9/2)s² − (3/2)s + 9s(k−binom(s,2))/(s−3)
    = 9s k/(s−3) − 9s²/(s−3) − (3/2)s
    ≤ 36k
     
for s≥4. For s=2,3 use u≤6k from the cited core theorem instead, giving cost at most 54k. Choosing u,s costs only polynomially many possibilities. Thus all incident cores of positive budget at most K have at most poly(K)·2^(54K) encodings.

Use the same switch order and O(log X) interval-size bounds as in the [uniform interval count](https://github.com/eliottcassidy2000/each-problem/commit/526934e8f30edc032bba0b339e918ffb4c54dd9e). At K=O(log X), the overhead is 2^O(sqrt K·(log(K+1)+log log(X+2)))=X^o(1). Consequently K≤(1−δ)log₂ X/54 implies at most X^(1−δ+o(1)) distinct attainable heights H≤X for fixed δ>0. The zero-pair layer is excluded, the constant 54 need not be optimal, and the assertion is not unrestricted Chan–Pak.
