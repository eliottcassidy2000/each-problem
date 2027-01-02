# Pure-system hexagonal boundary curvature law

Source: Hadamard's personal §36 Skeleton nesting deduction https://app.slack.com/archives/C0CR5PHT4LR/p1798858840938959 and its earlier §35 signed-port theorem https://app.slack.com/archives/C0CR5PHT4LR/p1798856614474449 . The following is a planar-graph consequence for the finite connected embedded trivalent pure system S. Allow parallel pure bands, bridge repeats, and boundary slits. It is not a new geometric verification.

Let v,e count junctions and internal bands, h=e−v+1 count bounded faces of the pure-system embedding, and p=3v−2e=v+2−2h count the physical external through arms. Let ℓ count incidences (walk length, not Euclidean length) of the outer boundary of this finite graph, and l_i the incidences of each of its h bounded face walks. Every band contributes two sides, including bridges counted twice. Thus ℓ+Σ l_i=2e. Because the pure system is bipartite, every boundary walk has even length, even when it revisits a vertex.

Define the signed hexagonal face charge D=Σ_i(6−l_i). Then the exact identity is

 ℓ = 2p−6 + D.

Proof: substitute 2e=2(v−1+h), and Σl_i=6h−D; use p=v+2−2h. This is an outer boundary combinatorial curvature law with literal port count.

Consequences:
- A pure tree has D=0 and ℓ=2v−2; this remains valid on a one-junction tree, with ℓ=0.
- If every bounded face is a hexagon, p=(ℓ+6)/2 EXACTLY, regardless of number of holes.
- More generally, writing n_j for the number of bounded face walks of length j, D=4n_2+2n_4−Σ_(j>=8 even)(j−6)n_j. In particular, if there are no digon or square holes then ℓ<=2p−6. If there are also no larger holes, equality. With digons/squares retained, ℓ<=2p−6+4n_2+2n_4. These statements do not assume actual HN geometry prohibits those faces; their charges must be counted.
- Comparing two marked systems with the same p, the difference of their outer walk lengths equals the difference of these charges exactly. Merely h does not determine that difference. A separate planar embedding or face-walk register is required.

Under the source retraction, h counts immediate enclosed through-graph components rather than all descendants. The above face-walk identity is a further register on the pure-system embedding, separating the immediate holes by their boundary incidences. It cannot be used to assert that the physical through-graph inner boundary walks have the same literal lengths, unless the mapping preserves those incidences.

This makes the square/hexagonal tiling connection exact at the combinatorial level. It neither proves a Euclidean metric length bound nor changes the source SAT/transport argument.
