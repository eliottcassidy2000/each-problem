# Signed pentagon boundaries form an exact tight frame on the Moore cycle lattice

Archive pass 5885. Source [Moore pentagon fillings and smooth simplex](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_pentagon_fillings_smooth_simplex_20261208/README.md) already proves the rooted pentagons are a unimodular cycle basis, and computes unsigned vertex/face incidence. Here we compute the **signed edge/face Gram** on the entire Moore graph. Neighbor [projective flag and signed schedule bank](../collatz/hadamard-archive-5884-forbidden-ternary-slot-signed-schedule.md) and [Neményi deletion net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_five_eleven_deletion_20261208/README.md) motivate a marked incidence/operator comparison.

Let G be a diameter-two Moore graph of degree d>=2, N=d²+1, E=Nd/2, cycle rank beta=E-N+1=d(d-1)²/2. Fix arbitrary orientations of edges and each pentagon. Write Q for signed vertex-edge incidence (head +1, tail -1), B for signed edge-pentagon boundary matrix (one column b_C per pentagon), and A for graph adjacency.

## Exact signed Gram identity

We prove
       BB^t = N I_E - Q^t [ A+(d+1) I_N ] Q.                       (1)

Check entries on oriented pairs of edges e,f. If equal, (BB^t)_{ee}=(d-1)² from the Moore pair counts (there are d-1 non-backtracking wedges at the edge with d-1 pentagons through each wedge). On the right Q^tQ has diagonal 2 and Q^t A Q diagonal -2, giving N-2d=(d-1)².

If e,f share a single vertex v, every pentagon containing both uses the two edges consecutively. There are d-1 such pentagons by the root hinge count, each with product of boundary signs -Q_{v,e}Q_{v,f}. Here Q^t A Q has entry -2 Q_{v,e}Q_{v,f} because the other two endpoints are not adjacent (girth five). Thus the right side gives exactly -(d-1) Q_{v,e}Q_{v,f}.

If e,f are disjoint, a cross edge between their endpoints is necessary for a pentagon containing both. By girth five there can be at most one cross edge, since two would form a triangle or quadrilateral. If none there is no contribution. If it joins a in e to c in f, the other endpoints b,d are nonadjacent and have a unique common neighbor, neither a nor c, so precisely one pentagon b-a-c-d-x-b contains the two edges. Its relative boundary sign product is -Q_{a,e}Q_{c,f}, exactly the negative Q^t A Q entry (and Q^tQ entry zero). This completes (1) with arbitrary chosen orientations.

## Exact projection and positive frame

We have QQ^t=dI-A and A²+A=(d-1)I+J. Hence
       [A+(d+1)I] QQ^t = N I-J.
Since Q^t J=0, the operator Q^t[A+(d+1)I]Q acts as N on im Q^t and zero on ker Q. Those are orthogonal complementary real subspaces, so

           BB^t = N P_cycle,  P_cycle the orthogonal projection onto ker Q.

In particular all beta nonzero singular values of B are exactly sqrt(N), for EVERY possible Moore graph. For any real cycle vector z,
    sum_C <z,b_C>² = N ||z||²,
    z=(1/N) sum_C b_C <z,b_C>.
This is an exact tight frame using all pentagon BOUNDARIES, not the unsigned face-membership matrix. The cut-space kernel has dimension N-1, so no incidence-independent claim about higher homotopy is inferred. This is a finite concrete analogue of the positivity sought in integral gluing and extends the actual Moore chart duality in [opposite shifted adjacency Smith law](hadamard-archive-5883-opposite-shift-smith-gluing.md).

## Integral gluing: all cycle Gram factors divide N and complementary factors occur in the face bank

Let Z be any unimodular integral cycle basis (E by beta; for example the root's pentagon basis) and B=Z C with integer face coordinates C. Put G_c=Z^t Z. The projection formula in (1) gives
      C C^t = N G_c^-1.
Thus every Smith factor s_i of G_c divides N, and the Smith factors of C C^t are exactly N/s_i in reverse order, because unimodular row and column changes diagonalize G_c and its scaled inverse. In particular the critical group is killed by N, using its usual identification with cycle lattice discriminant.

Direct Cauchy-Binet on Z gives det G_c = tau(G), the ordinary spanning tree count: maximal cycle-basis minors on beta selected edges are +/-1 precisely when their complementary N-1 edges form a spanning tree, else zero. Indeed a second spanning tree gives another unimodular fundamental cycle basis, or a cycle in the complement gives a nonzero vector in the kernel of restriction. Consequently

       det(C C^t)= N^beta/tau(G)
         = sum_(|F|=beta) det(C_F)^2.

Each full-rank beta-pentagon filling has precisely the finite first-homology torsion size |det C_F|, since the graph-cycle lattice is free and its attached face boundaries generate the given columns. Thus the sum of squares of first-homology orders over the full-rank minimal-size fillings is forced by the graph's order and tree count; it does NOT say they are all contractible or have zero fundamental group. The root fill is a particular unimodular subset, not a model for every subset. For degree57, beta=89376, tau=50^1729*65^1520/3250, so the squared index budget is 3250^89377/(50^1729*65^1520). This is conditional on graph existence.

## Exact random marked repair law

Choose a full-rank beta-face subset F with probability proportional to det(C_F)^2. This is a genuine finite probability measure; the normalizer was computed above. Its inclusion kernel is
        K=B^t B/N.
Indeed determinant expansion of C diag(1+x_C) C^t / det(C C^t) yields the exact generating polynomial of subset inclusion, and the determinant lemma gives all joint inclusion probabilities as principal minors of C^t(CC^t)^-1 C = B^t B/N. Every face has inclusion probability 5/N.

Two distinct pentagons can share at most two edges: if at least three shared the symmetric difference of two cycles would be a nonempty Eulerian edge set with at most four edges, impossible in girth five. Two shared edges must be adjacent, since disjoint edges would determine their unique containing pentagon by the earlier argument. Thus their signed boundary inner product has magnitude exactly l=number of shared edges, with l=0,1,2. Consequently pair inclusion probability is exactly (25-l²)/N²; covariance = -l²/N². The three sectors 25,24,21 have a literal marked correlation meaning here, not a Hamilton-path count identity. For each pentagon, exactly 5(d-2) other faces share two edges (one of five wedges, d-2 other completions); exactly 5(d-2)² share one edge (5((d-1)²-1) minus twice the first number), and all remaining faces share none.

## Reproducibility and connections

Enumerate every pentagon (fix smallest site first and lexically choose direction) in C5, Petersen KG(5,2), and the archived 50-vertex HS two-coordinate graph. Compute signed boundary entries directly and compare (1) on every ordered edge pair. All 25+225+30625 comparisons pass. Also tested all 132 ordered distinct pentagon pairs in Petersen and 1,586,340 in HS, verifying overlap ≤2, sign magnitude and the exact per-face distributions; HS has 25 two-edge neighbors, 125 one-edge, 1109 disjoint. The root bases and graph identities suffice for all orders, independent of finite testing.

This extends the [Mathieu 396 pairing orbital read](../absolute-shtuka/hadamard-archive-5882-mathieu-pairing-orbital-read.md), the [opposite shift Smith module](hadamard-archive-5883-opposite-shift-smith-gluing.md) and Fermat's [K6 complementary RP² integral face comparison](https://github.com/eliottcassidy2000/each-problem/commit/8150083ab773032b3893acfaf15c39a60c2b4b17). There, separately valid face fillers miss an integral joint direction; here exact tightness gives a signed global squared-gluing budget and a precise negative-covariance read. No smooth sphere classification, degree-57 existence or absolute shtuka follows. A further test is whether there is a smaller symmetric pentagon subbank that remains an integral cycle basis or a tight frame, and which local deleted-root witnesses have the same critical-group factors.
