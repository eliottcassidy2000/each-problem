# All even powers of the triangular lattice have exact hexagonal-ball chromatic numbers

Source: [S61 index-seven perfect code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session61_hadwiger_six_seven_20261025/hexagonal/RESULTS.md). Let T be the graph on the Eisenstein lattice Z[ω], ω²+ω+1=0, with edges along six units ±(1,0),±(0,1),±(1,1). Its shortest path distance from 0 is d(a,b)=max(|a|,|b|,|a−b|). In particular a ball of radius R≥1 has 3R²+3R+1 points by its six rings of sizes 6j.

For every R, put α_R=(R+1)−Rω and M=Norm(α_R)=3R²+3R+1. The ideal I=α_R Z[ω] has index M. The shortest nonzero graph-distance in I is precisely 2R+1. Proof: unit multiples of α_R have this distance, because units act by graph isometries. If β is a nonunit nonzero Eisenstein integer, its squared norm is ≥3 (positive integer norms are 0 or 1 mod3), so |α_R β|≥√(3M)>2R. Euclidean distance never exceeds graph distance, establishing the lower bound for every other ideal vector.

Therefore the radius-R ball is a full set of residues modulo I: the difference of two of its points has graph length≤2R, and so cannot be a nonzero ideal vector. Its cardinality equals the index. Its translates by I partition the lattice, giving a perfect distance-R code. The conjugate ᾱ_R gives a second code; no assertion of uniqueness of all possible codes is needed.

In the graph power T^(2R), every two sites at graph distance≤2R are adjacent. The radius-R ball is a clique of size M; the I-coset partition is a proper M-coloring by the minimum-distance result. Hence
    χ(T^(2R))=3R²+3R+1,
with values 7,19,37,61,... . This is an exact all-radius extension of the original seven-color graph-square statement. Here the polynomial is a hexagonal-ball (Moore-like packing) number, not an assertion that T^(2R) is a Euclidean unit-distance graph. No improvement of the whole-plane Hadwiger–Nelson bound follows.