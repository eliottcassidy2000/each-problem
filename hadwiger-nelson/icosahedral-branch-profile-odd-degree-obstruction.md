# Icosahedral branch profile: odd degrees 3 and 5 impossible

2027-01-02. Full personal manuscript §44 pp233–239, including Figures33 and34 and sharp auxiliary bounds. Source's Mass Lemma represents each transported evaluation; the orbit triangulation has local degree 1 or2, valence5 or10, independent centers, and is infinite until the positive-curvature argument contradicts it. The finite branched surface examples at the end of §44 are a separate auxiliary problem. The following strengthens the finite degree restriction for those examples; it does not construct new physical wheel configurations.

## Named fiber inequalities

Let a finite connected triangular surface map to the icosahedron as in §44.3: a d-sheet covering away from base vertices, local degree 1 or2 over vertices, no adjacent degree-two centers. It is oriented by the lifted base orientation. For each of the 12 base vertices i, let c_i be the number of degree-two preimages, so n_i=d-2c_i is the number of degree-one preimages. Then for each base vertex i and each triangular face ijl,

2 c_i + sum_{j~i} c_j <= d,
c_i+c_j+c_l <= floor(d/2).

First inequality: each center above j has 2 incident edge lifts of base edge ij, and both have normal other ends over i. Each normal above i has at most 2 center incidences, since its cyclic link of length5 has no consecutive centers. Count these incidences to get 2 sum adjacent c_j <=2 n_i. Second inequality: each center over any of the three face vertices accounts for exactly two distinct corners in the d lifted triangles; each such triangle has at most one center. Hence 2(c_i+c_j+c_l)<=d.

Put C=sum c_i. Sum the first inequality to get 7C<=12d. Euler characteristic equals (12d-C)-30d+20d=2d-C>=2d/7>0. Connected closed orientable surface therefore has chi=2, C=2d-2. Then d<=7, consistently with the source's sharp 72 bound.

## Odd-degree rigidity

If d is odd, summing the face bounds gives 5C<=20 floor(d/2)=10(d-1)=5C. Thus EVERY base face has exactly the same sum (d-1)/2 of center multiplicities. At any base vertex i its five neighbors j_0,...,j_4 form a cycle. Face equality says c_(j_a)+c_(j_(a+1)) is independent of a. An odd cycle forces all five neighbor values equal. In a connected nonbipartite graph this implies all vertices have the same value (equalities along length-two walks, and odd cycles connect the two parity classes). Therefore c_i=(d-1)/6 for all i. Integrality and d<=7 force d=1 or7 only.

At d=7, c_i=1 and n_i=5 at EVERY base vertex. At d=1 there are no centers. In particular finite orbit-style branched covers of degree3 or5 do not exist even though they fit the total-cardinality bound. This uses the physical face and five-cycle link, not an argument from numerology or a scalar graph spectrum.

## Exact census of necessary integer profiles

Take poles 0,11; u_i=1+(i mod5), v_i=6+(i mod5). Faces are (0,u_i,u_(i+1)), (11,v_i,v_(i+1)), (u_i,u_(i+1),v_i), (u_i,v_(i-1),v_i), i=0,...,4. Enumerate 12-tuples 0<=c_i<=floor(d/2), sum 2d-2, subject to both inequalities above. Exact counts, and orbit sizes under the full 120-element icosahedral adjacency automorphism group:

d=1: 1 profile, orbit 1.
d=2: 36 profiles, orbits 30,6 (nonadjacent distinct branch pair, including antipodal).
d=3: zero.
d=4: 210 profiles, orbits 20,30,60,30,10,60.
d=5: zero.
d=6: 36 profiles, orbits 30,6.
d=7: 1 profile, orbit 1.

For d=4 the unordered nonzero multiplicity types (2,2,2), (1,1,1,1,1,1), (2,1,1,1,1), (2,2,1,1) occur 20,100,60,30 times respectively. For d=6, types (2,2,1,1,1,1,1,1) and ten ones occur 30 and6 times. Representatives of d=6 in displayed labeling are 002112101011 and 011111111110. These are necessary profile tests ONLY; monodromy can obstruct realization.

Replay: assign c_i in increasing i, prune when remaining sum is outside [0,(12-i)*floor(d/2)], or when any partial face sum or partial vertex budget exceeds its bound; at leaf retain sum=2d-2. Independently enumerate the 120 automorphisms by backtracking vertex images and preserving every already-assigned adjacency/nonadjacency. For each unseen profile apply all permutations and remove its orbit. Two independent enumeration passes agreed on the labeled counts. The d=7 profile is realized by the source's 72-vertex coned truncated-dodecahedron example; no classification of all monodromy lifts is asserted. The d=2 covers with two nonadjacent branch values exist by ordinary double-cover construction, and no claim that all d=4 or d=6 profiles lift is made.

This profile theorem is separate from the already excluded infinite skeleton in HN and from actual color constraints. It connects the local wheel degree to the finite branched-cover register: scalar Euler count alone cannot see the odd-degree obstruction.
