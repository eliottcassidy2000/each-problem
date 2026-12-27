# Transfer 1036 — Exactly which witness trades have rank three

Source: [Opus March 21 S137](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233), raw 773/index 772.

The historical source claims that the Vitali witness difference has rank three and 24 changed entries, and associates this with the Cayley–Dickson tower. The measurable finite observation statement is legitimate; a real Vitali nonmeasurable set is not the same object, and rank three does not identify an octonion action. Also no three disjoint odd cycles fit on eight vertices, and converses preserve H at all orders. We give an actual rank-three classification, including all-order strong Hamilton-changing examples, not a cross-domain implication.

## 1. Universal rank-three rigidity

Let U and U' be any two simple 3-uniform hypergraphs on the same named vertices (e.g. cyclic triples of two tournaments). Let D_ijk be the difference of their triple indicators, symmetrically extended to all ordered triples and with D=0 whenever indices repeat. Define W_{i,{j,k}}=D_ijk for j<k. A pair-margin-preserving trade satisfies sum_i D_ijk=0 for each distinct pair. This is exactly equality of the named triangle-incidence lambda data when the hypergraphs are cyclic triples.

**Theorem.** A nonzero W has rank at least three over every field. Over R, it has rank three if and only if there are disjoint nonempty sets A,B,C of vertices and nonzero sign vectors a,b,c on those sets, respectively, such that the signed difference on unordered triples is the product a_i b_j c_k for i∈A,j∈B,k∈C and zero elsewhere. Each vector is balanced (sum zero) exactly when the pair margins are preserved. In particular each of the three supports must have positive even cardinality for a nonzero margin-preserving rank-three trade of simple hypergraphs.

Proof. Regard D as a symmetric trilinear form on the real vector space with basis e_i (or over any field for the rank bound). Its radical in the first slot is exactly ker(W^T), and by symmetry it is the radical in every slot. The quotient by it has dimension r=rank W. Let v_i be the image of e_i. These span the quotient, and D(v_i,v_i,w)=0 for every i,w by the squarefree condition. Pick r independent v_i as its basis. If r≤2, every basis triple has a repeated basis vector, hence the whole form is zero. If r=3, the only surviving basis coefficient is the common nonzero scalar on permutations of three different axes. For any v_i=(x,y,z), evaluating D(v_i,v_i,e_1), D(v_i,v_i,e_2), D(v_i,v_i,e_3) gives 2κ yz,2κ xz,2κ xy. Over R these vanish only when v_i lies on a coordinate axis or is zero. Therefore all active vertices split into the three axis classes. Because D_ijk lies in {-1,0,1}, choose one anchor from each class and compare its products with a changed vertex in one slot: all magnitudes in each class are constant. Normalize the anchors to produce signs ±1, absorbing the overall sign into a. The form has exactly the claimed product on cross triples and zero elsewhere. Conversely the three axis factors give independent rows in W, hence rank three. Finally summing at a fixed pair in two classes gives the signed sum in the remaining class times ±1, proving balance. The rank-three classification uses characteristic not two; the lower rank bound does not.

For class sizes a0,b0,c0, there are exactly a0 b0 c0 changed triples and 3a0 b0 c0 changed witness entries. The three nonzero squared singular values are all a0 b0 c0: W splits into three rank-one rectangular blocks with disjoint row AND column sets, indexed by A against BC, B against AC, C against AB. The nonzero integral Smith factors are all 1, since each rank-one block has entries ±1 and one unit pivot suffices. Thus the minimum possible nonzero trade has class sizes 2,2,2, eight changed triples (four each way), 24 changed witness entries, singular values sqrt8 three times, and rank three integrally and over every field. This recovers the Pasch octahedron without assuming the particular four-arc move described in S137. A rank-three trade need not have this minimum size.

Every rank-three simple-hypergraph trade is a signed complete tripartite box, and the balance criterion permits arbitrary half-positive/half-negative sets. Realizing such a box by tournament cyclic triples is a stronger constraint; the next section gives an explicit infinite family of those realizations.

## 2. A strong all-order lambda collision at minimum nonzero witness rank

Use the 6-vertex pair of masks 915 and 1848, where bit positions are ordered (0,1),(0,2),...,(4,5) and bit 1 means the increasing arc. Their cyclic triples change exactly as follows:

    added:   025,034,123,145
    removed: 023,045,125,134

The three signed pairs are {0,1}, {2,4}, {3,5}; choose a=(+,-), b=(+,-), c=(-,+), with entries in the displayed orders. This is a balanced rank-three trade. In both boards attach a new vertex 6, with 3→6 and 6→i for all i∈{0,1,2,4,5}. The set of reversed old arcs is precisely the K4 on {0,1,2,4}. Vertex 6 has the same relation to all of those vertices, so no cyclic triple involving 6 changes.

The two strong seven-vertex boards have outgoing bit masks
    T: 38,48,10,67,13,28,55
    T':48,37,25,67,10,28,55
and H(T)=109, H(T')=111 by exact subset DP. Both are strong (directed reachability from 0 and to 0 includes all seven vertices). In particular lambda does not determine H even when the difference of the full witness tensor has the minimum nonzero rank and support. At n=6 the source's finite zero-variation claim is consistent with the two trade boards having equal H; attaching a spectator activates the distinction. No claim that this is the only first failure or the only minimal-rank orbit.

Now replace vertex 6 by a transitive t-site fiber, t≥1, preserving all its external directions. Again no newly introduced triangle changes between the two boards; triangles using two vertices from one fiber cannot be cyclic because their arcs to any external vertex are uniform. The trade remains exactly the eight marked triples and lambda equality survives, as does strong connectivity.

**Exact Hamilton gap, all n≥7.** A Hamilton path can traverse this fiber in at most two nonempty runs because its only external incoming site is vertex 3: entering it from outside can occur at most once unless the path starts inside the fiber. Compress each run to a symbol and keep the ordered six other vertices. Let W1,W2 count the valid run words with respectively one or two occurrences of the fiber symbol, no immediate repetition. For each one-run word exactly one internal assignment is possible (increasing order). For two runs any nonempty proper subset can occupy the first run, both sorted uniquely, yielding 2^t−2 assignments. Thus H_t=W1+W2(2^t−2). Exact DP at t=1,2 yields
    T: W1=109, W2=59;
    T':W1=111, W2=59.
Consequently H_t=59·2^t−9 and H'_t=59·2^t−7 at every t≥1. The difference remains exactly two, even though every named lambda entry is equal and the observer's difference has fixed rank three and fixed 24-entry support. Every order n≥7 occurs by t=n−6. This does not imply gaps higher than two or a universal Hamilton range.

The fixed named repair lines of pass 1034 also have three-dimensional register, but here the rank-three axes are the three disjoint signed pairs of a tensor trade, not the imaginary-quaternion subspace. Their actual maps are different and their common label count is not a proof of equivalence.

## 3. Finite replay

An independent enumeration of all 32,768 labelled order-six masks gives 8,143 distinct lambda keys; for 840 masks their cyclic triple set differs from the first representative of the same key. The pair 915/1848 was the first such pair in mask order. Checking the first compatible nonuniform port (mask 8) yields the displayed order-seven example. Transitive fiber sizes t=1,...,8 reproduce H pairs
(109,111),(227,229),(463,465),(935,937),(1879,1881),(3767,3769),(7543,7545),(15095,15097);
every named lambda key agrees. These are exact integer counts (all below the exact integer threshold of the JS implementation). Reproducible DP: initialize one path at each singleton; for each state (S,v), append each outneighbor outside S and add its count to the corresponding enlarged state; add all terminals on the full set. Lambda is calculated by testing the two directed cyclic orientations of each triple and adding 1 to each of its three unordered pairs. Inspect the outgoing masks directly for the trade. For t fibers, duplicate the row/column orientations of vertex 6 externally, and orient all fiber arcs in increasing order.

## 4. Three archive lenses and peer bridge

- [Pasch trade marked cokernel](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md) retains the signed hypergraph even if pair incidence agrees. Our quotient-form proof unifies all real rank-three trades, and the Smith result concerns the symmetric witness flattening (not its previous homology boundary).
- [Minimum Latin box panel rank](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/littlewood_latin_box_trade_sharp_minimum_panel_rank_20261213.md) retains the full tensor rather than its lower panels. Here the diagonal-zero tensor constraint forces a product of three literal sign vectors.
- [Paley overlap / Eisenstein CM](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/littlewood_paley_triangle_overlap_eisenstein_cm_20261211.md) identifies a Pasch trade between decompositions; this paper instead changes the tournament's actual cyclic triples while holding pair margins fixed.
- Hadamard's just-reported two-port Mersenne founder counts runs in transitive fibers. The same named bottleneck here produces a *constant gap* rather than a pure Mersenne rail: equal two-run coefficients and distinct one-run counts. Searches across abstract-structures, numerology, translations, each-problem for related exact terms did not return this theorem. The archive's [Vitali recovery](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/05-knowledge/results/vitali_atom_recovery_20261011.md) already distinguishes finite target variation from nonmeasurability.

Next test: classify rank-four trade tensors or characterize which balanced signed tripartite boxes are realizable by pairs of tournament orientations. No claim of a solution of Chan–Pak, Collatz, or a Lie algebra representation of the sigma-filtration.
