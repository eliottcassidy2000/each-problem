# Robust matching-register arc reads via cubic subdivision
Corpus pass 104, chunk109, lines41141–41539. Assume the entire signed perfect-matching term list is correct, and recover the FULL labeled orientation with fixed distinct physical arc reads. The known kernel on n=2m>=4 sites is x_ij=s_i+s_j+c over F2, sum s_i=mc, modulo global complement of s; dimension n−1. See https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pfaffian_pentagon_boundary_20261129/DECODING.md.
In the measured spanning graph G, c=0 has weight |δ_G(S)| for even-size S (nontrivial up to complement); c=1 has weight the number of monochromatic edges for a coloring with |S|≡m mod2. Correcting one wrong bit or two located erasures is equivalent to every nonzero kernel word having restricted weight >=3, including that no word vanish.

## One located erasure
Dimension requires >=n reads. For even n>=6, disjoint cycles C3 and C_(n−3) give n edges: after any deletion the components stay odd and one contains an odd cycle, so the archived clean criterion applies. At n=4 the three weight-two kernel words are the perfect matchings (c=1, balanced coloring) and partition the six edges. Omitting any arc destroys distance two. All six suffice for one erasure; even full measurement cannot correct one wrong bit or two erasures.

## One wrong bit or two erasures
Let e(n) be the minimum number of fixed reads with distance>=3. For even n>=6:
e(n)>=ceil((6n−1)/5);
if n is divisible by10, e(n)>=6n/5+1;
if n≡10 mod20, e(n)=6n/5+1;
for all even n, e(n)=6n/5+O(1).
This is a LINEAR excess over the clean dimension, not a Hamming logarithmic excess.

Lower bound. Every two-vertex set has cut>=3. If some vertex is isolated all others have degree>=3, so e>=3(n−1)/2 suffices. Otherwise at most one leaf exists (two have boundary<=2). Let l∈{0,1} be leaf count, k number of degree-two vertices. Degree-two vertices are independent because an adjacent pair has cut2. The leaf, if present, neighbors a vertex of degree>=4 by the pair-cut inequality, so the low-degree sites are independent. Counting incident edges gives e>=2k+l; degree sum yields 2e>=3n−k−l (the leaf costs two degrees below 3 but its neighbor gives one back). Eliminate k to get 5e>=6n−l.
For n divisible by10, equality e=6n/5 requires either l=0, k=3n/5, every other degree3, all edges low-high; or l=1, k=3n/5−1, one high vertex degree4 and others degree3, exactly one high-high edge. Isolates cannot attain this equality. In the first case color the low and high shores; in the second use the same partition. If color-size parity agrees with m the c=1 word has weight 0 or1. Otherwise flip one degree-two vertex in the first case or the leaf in the second: this fixes parity and yields weight2 in either case. Thus e=6n/5 is impossible.
Construction. Use cubic 3-edge-connected graph on v vertices, K4 for v=4 or circular prism C_(v/2) square K2 for even v>=6. The latter has min cut3: if both cyclic layers are cut properly they cost at least4 cycle edges; one proper layer costs at least two plus one rung; opposite constant layers cost v/2>=3. Subdivide EVERY edge once, making n0=5v/2 and e=6n0/5. Any cut of size<=2 isolates one subdivider or its complement (if both sides contain old vertices then three old crossing edges contribute; otherwise every contrary subdivider contributes2). Thus all even nontrivial cuts have weight>=3.
If n0≡10 mod20, v≡4 mod8 and the two bipartite shores have even sizes but m=n0/2 odd. Add one direct edge on the old endpoints of a subdivided edge. For a c=1 coloring, its difference from the proper original bipartite coloring is an odd subset. If the cut of that difference in the subdivision has weight2, it isolates a subdivider or complement, so the additional direct old-edge is still monochromatic and raises weight to3. Otherwise weight already >=3. Thus total 6n0/5+1 meets lower bound.
For any n0 divisible by10, add three direct old edges on distinct subdivided edges; the three edge-disjoint triangles force at least three monochromatic edges in every coloring. Now to reach any even n>=10 use n0=10 floor(n/10), joining each of the n−n0 new vertices to three distinct old (not subdividing) vertices. In any cut<=2, the restriction to the original core must be trivial or isolate one subdivider/complement; all new vertices must stay on the side with the old vertices, since each has three links there. So the only nontrivial small cuts still isolate one subdivider, which is odd. The triangles remain. Cost 6n/5+O(1).

## Small exact cases
Hamming bound 2^(e−(n−1))>=e+1 gives exact optimum e(6)=9,e(8)=11,e(10)=13 with these witnesses (zero-based):
6: 01,02,03,04,05,12,13,14,15.
8: 06,07,13,15,16,26,35,36,46,47,57.
10: 05,07,12,15,16,27,35,47,49,56,58,79,89.
Exact replay enumerated s with last spin zero and both c satisfying parity, checking every nonzero word weight>=3. Exhaustive six-site search found 555 qualifying 9-edge banks. At n4 the full bank fails distance3.
This is a fixed raw arc bank for the full orientation, not a scalar H claim or adaptive model. No error in the given matching term register is permitted.

Historical roots: https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md (comparison pentagon); https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0 (cubic branch mark); https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 (literal boundary). Peer Gauss's proper-marginal checkerboard and Shannon's marked deletion Smith lattice show the analogous importance of which physical reads are permitted. No Chan–Pak or Fermat conclusion.
