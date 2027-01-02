# S52: complete unmarked Type-I regularization fibers from the zero-neighbor graph

Read actual S52 [navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S52.md), [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/README.md), [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/SYNTHESIS.md) and [marked-regularization theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/marked-regularization/THEOREM.md) through EOF. The source credits Hatem et al.'s Type-I regular completion and proves faithfulness with the root, recentering 1+Q to Q+1, first losses at source orders 4 and 5, and a sufficient no-source/no-sink root-recognition criterion. Here is a full all-size classification of those unmarked fibers, not a count of all regular tournaments.

## 1. Exact zero-common-out-neighbor graph

For source T on indices i, D(T) has both copies U,V oriented as T; U_i→V_j iff i=j or j→i, and z→U_i, V_i→z. Let Z be the undirected graph joining pairs with no common out-neighbor in D(T). The literal edges of Z are exactly:
- U_i--V_i for every i;
- U_i--V_j when i→j in T and i,j have identical orientation to each other source site (a consecutive transitive twin pair);
- z--V_s for the source s if it exists, z--U_t for the sink t if it exists.

Proof: two U sites share V_i if i→j; two V sites share z. For U_i,V_j with j→i, V_i is common. For i→j, a common neighbor not involving i,j is U_l precisely when i→l→j, or V_l precisely when j→l→i. Neither can occur iff i and j have identical external contacts. The matched and root cases are exactly the source's equations (11).

Orient the twin relation by i→j. It has indegree and outdegree at most one: two outgoing twins would force opposite orientations of their mutual edge by comparing each with the common twin; similarly incoming. A directed path of twins is transitive, since adjacent twin identities repeatedly propagate each forward edge across the interval; hence no directed cycle can occur (a shortest putative cycle contradicts transitivity of a consecutive triple). The transitive chains are modules, since any outside site sees all their members identically. Thus the twin chains partition T into maximal consecutive transitive twin runs. Their U,V copies in Z form disjoint even paths
    V_first--U_first--V_second--U_second--...--V_last--U_last.
Each path is consistently directed in D(T), in the reverse of the displayed order.

Strip all leading singleton SCCs and trailing singleton SCCs from a nontransitive T:
    T = TT_a + Q + TT_b,
where Q has neither source nor sink, TT_j is the j-site transitive tournament, + means an ordered join. Put m=a+b. The source twin run is exactly the leading singleton chain (a sites), if nonempty; a twin of the source must itself be second in the dominance order, and inductively the same for the entire run. The sink case is symmetric. Therefore Z has exactly one odd path of length 2m+1 vertices, obtained by joining those two outer runs through z; if m=0 it is isolated z. All other components are even paths. If T is transitive instead, the entire twin path closes through z to a directed (2n+1)-cycle.

## 2. Full admissible-root and fiber theorem

Call r an admissible root of D(T) if the rooted board is isomorphic to some (D(S),z). If T is nontransitive, any such r must lie in the unique odd path of Z, and be an even distance from its endpoints. Indeed deleting the root from that path produces two even paths according to the construction. All m+1 such locations really are admissible: source theorem MR7 moves z two edges along the leading side by moving the first singleton source to the end. Its inverse moves along the trailing side by moving the last singleton sink to the beginning. Repetition reaches every even position of the path, with exactly the rooted source classes
    TT_i + Q + TT_(m-i), 0<=i<=m.
These classes are distinct, because i is the number of leading singleton SCCs. They are the ENTIRE fiber of the unmarked D-map. In particular the unordered pair (Q up to isomorphism, m) is a complete invariant of the fiber; no other collision exists. The source MR6 is the m=0 case, and the two reported first collisions follow immediately.

Moreover **every automorphism fixes the original z for every nontransitive T**, even if T has sources/sinks. If an automorphism moved it to another admissible root, the rooted source classes at the two points would have to agree by source MR1; the distinct leading singleton counts rule that out. Aut(D(T)) ≅ Aut(T). Indeed automorphisms fix every admissible root. The consistently directed odd zero path even gives a canonical endpoint representative: choose its directed source as the new root and extract Q+TT_m. This is a canonical representative of the source fiber, not a recovery of the original padding position.

If T is transitive, all 2n+1 roots are attainable by the same recentering moves of length 2 around the odd cycle. Each root stabilizer is trivial. Automorphisms act on the consistently directed zero cycle, hence Aut(D(T))=C_(2n+1). With Z indexed cyclically the outsteps of z are the positive even residues 2,4,...,2n; reindexing by inverse 2 identifies D(T) with the usual carousel R_(2n+1). The transitive case has one source class, not 2n+1 classes.

## 3. Exact class counts and retained Hamilton invariant

Let A_n be ordinary tournament classes and S_n self-converse ordinary classes. For n>=1, with A_0=S_0=1, the number I_n of distinct ordinary unmarked D-images is exactly
    I_n = 1 + A_n - A_(n-1).
For n>=2 the number J_n of those images self-converse is exactly
    J_n = S_n + S_(n-1) - 1,
also true for n=1. Consequently the number of converse-merged D-images is (I_n+J_n)/2.

Proof: for each core order k>=3 there are N_k=A_k-2A_(k-1)+A_(k-2) eligible classes by source MR(15); the remaining n-k singleton sites have only one unmarked image irrespective of their allocation. Add the transitive case and telescope. By MR2 converse acts on the core by Q→Q*, so the image is self-converse exactly if the core is. Sum S_k-S_(k-2) from k=3 to n and add the transitive case. These are formulas in existing class-count inputs, not a solution of A000568.

Although the *source type* is lost in a collision, the whole source Hamilton-path count is retained: H(T)=H(Q) since all leading/trailing singleton sites have forced positions. Better, the entire Rédei–Berge symmetric function is retained: U_T=p_1^m U_Q by the Grinberg–Stanley odd-cycle power-sum expansion; every directed cycle is inside a core SCC, and every added singleton contributes precisely p_1. Thus ALL source Schur coefficients are constant across the unmarked fibers. This connects the latest [two-row Hamilton-deletion coefficient read](https://app.slack.com/archives/C0CR5PHT4LR/p1798895832790739) and [unused-support odd-cycle tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798895894118529) to an actual regular tournament quotient: distinct source classes can lose no symmetric-function coefficient. Neither result asserts that the symmetric function distinguishes all different cores or recovers native metagraph complements.

## 4. Exact independent replay

All 33,867 labeled tournaments through source order six, plus 800 deterministic random/outer-padding examples of orders 7..14. For each, independently construct D, and at EVERY possible root split into out/in sets, recover the V-matching by exact in-signatures on U, then compare the entire induced V orientation with U. Compare the success set with source/sink stripping; directly check every common-outneighbor count's zero predicate against the explicit edge bank. Total 34,667 boards, 455,493 candidate-root tests and 2,807,919 named zero-graph pair tests, zero discrepancies. All transitive roots recognized. No class-atlas approximation; counts I_n follow the proof, not a finite extrapolation.

Three genuine archive lenses: [source padding and monotonicity](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) gives H-invariant source addition (does not establish the archived full permanent-moat claim); [principal self-converse path counts](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) separates presentations from ordinary classes; [nonzero Betti but zero inclusion](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) is another example where equality of scalar observables does not identify the map. Full unmarked Type-I fiber theorem, not unrestricted Chan–Pak, arbitrary regular class recognition or homology equivalence.
