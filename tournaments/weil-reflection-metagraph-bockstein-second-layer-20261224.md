# Reflection-paired metagraphs: exact second dyadic layer and full order-seven 2-primary group

Chronological entry 4845 S20 [quotients/conductor flags](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_quotients_conductor_flags_20261021), especially [actual metagraph network](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_network_invariants_20261021). Inherit G=B+2Q and the mod2 rank c_B-1+b_B. New: exact Bockstein second-layer form, conditional all-depth elimination, and independently reclassified order-seven full 2-primary group. Roots S20 blue bicycle/Kron loss, S17 congruence deck stages, S52 complete graph score quotient. Peer Fermat S6002 phase Smith and Klein S121 crossing Smith illustrate why the integral comparison needs more than a mod2 kernel.

Fix a connected component, ground one vertex, write L=L_B+2L_Q (reduced integral Laplacian), K=ker(L_B mod2) over F2. Define on K
    b(x,y) = (x_tilde^T L y_tilde)/2 mod2
for any integral lifts. This is well-defined: L y_tilde and L x_tilde are even; adding twice a vector to either lift changes the divided pairing by an even integer. It is symmetric bilinear.

## The exact next Smith layer
Let k=dim K = c_B-1+b_B, r=rank_F2 b. Then among Smith factors:
    exactly v2=1 : r,
    v2>=2 : k-r.
Equivalently #ker(L mod4)=2^(2k-r). Proof: a mod2 kernel x lifts to a mod4 root iff L x_tilde/2 lies in the image of L mod2; since L is symmetric, consistency is equivalent to pairing zero against all K. This is precisely x in rad b. Every liftable residue has 2^k distinct mod4 lifts. Compare with the independent Smith count: #ker mod4=2^(k + # factors with v2>=2). Thus r and k-r follow. This is the literal second dyadic layer, not a heuristic of the tree polynomial.

Component flags are the subspace C⊆K of vectors constant on each blue component and zero at ground component. For component basis indicators, the blue L_B annihilates their integer lifts exactly, so restriction b|C equals the reduced contracted black Laplacian of Q/B modulo2. Cross terms against bicycle lifts use their actual black incidences. Bicycle-bicycle entries additionally contain the half-blue pairing. Therefore the first-layer count alone cannot price the next layer; even the restriction to component flags may omit cross-coupling when b_B>0.

## All-depth odd-blue-component reduction
If every blue component has odd tree count, b_B=0. Choose one distinguished site in each component (ground in its own), then use those non-ground constant-component indicator columns and the standard coordinate columns at all nondistinguished sites as an integral unimodular basis. In that basis the reduced L is congruent to
    [ A+2X    2Y ;
      2Y^T    2Z ],
where A is the direct sum of grounded blue component Laplacians with odd determinant and Z=(L_(Q/B))_red. Over Z_2 the first block is a unit matrix up to invertible congruences, so eliminate by Schur:
    L equivalent to (A+2X) direct sum 2[ Z-2Y^T(A+2X)^(-1)Y ].
This normalized Schur matrix is integral 2-adically, and its entire 2-primary Smith sequence shifted up by one is the nontrivial 2-primary sequence of physical L. In particular if Q/B has odd tree count as well, all nontrivial factors have order exactly2. If not, the next step depends on the actual harmonic-extension correction. No claim of integer global Kron equivalence is made; this is a local Z_2 change of basis fixing the underlying finite critical-group p-primary module.

## Independent actual metagraph census
Rebuild all path-fixed tilings n=3..7 (2,8,64,1024,32768 boards respectively), canonicalize tournament and converse independently by outdegree-block vertex permutations, choose lesser canonical mask as merged owner. Add every literal complement line once; mark blue when staircase reflection fixes its tiling. Independently verify non-blue L difference is even on every entry and owner counts match the archived atlas.

| tournament size | merged owners | k=2-rank | r=v2 exactly1 | deep>=2 |
|---:|---:|---:|---:|---:|
|3|2|0|0|0|
|4|3|1|1|0|
|5|10|3|3|0|
|6|34|25|24|1|
|7|272|195|192|3|

For n7 a separate modular Smith reduction of the actual 271x271 integer reduced Laplacian over Z/2^10 and Z/2^14 returns multiplicities v2=0:76, v2=1:192, v2=2:3, none deeper. Algorithm: repeatedly find an odd pivot anywhere in residual matrix, swap into position, eliminate its column with a unit inverse and discard the unit pivot (row/column operations remove its row as well). If residual has no odd entry, divide it by2 and reduce working modulus by2, increment current exponent. Because all pivots terminate with positive remaining precision, no unknown large valuation is hidden. Both precisions give same result. Hence the full order-seven 2-primary critical group is
    (Z/2)^192 × (Z/4)^3,
with v2(tree count)=198. The archive only claimed full critical groups through n6; this extends the actual rebuilt carrier by one order without full giant integer determinant. At n6 the existing v2=26 together with k25 and r24 gives (Z/2)^24 × Z/4, and order-five gives (Z/2)^3, all consistent.

Independent generic verification on 500 connected integer weighted networks of orders2..6: enumerate all rooted vectors mod4 and compare exactly #ker=2^(2k-r). No mismatch. The symbolic proof applies to every component even where global metagraph connectivity is unknown.

Consequently N=7 second-stage torsion has precisely three order-four slots; a parity-only quotient loses these. No claim of recurrence in tournament order or all-order metagraph wiring classification.
