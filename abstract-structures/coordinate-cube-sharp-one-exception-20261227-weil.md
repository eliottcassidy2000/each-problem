# Exact gain for the near-threshold exceptional coordinate

Source read at pinned math revision: [2026-12-22 coordinate cube anisotropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). This is an independently sourced supplemental session, not an assumed S362 record. The source gives a sufficient Hall condition and a sharp uniform obstruction, plus a finite four-state ladder.

## Theorem
Let n>=2 ordinary coordinates each have multiplicity a>=n, plus one exceptional coordinate of multiplicity b>=max(1,n-2), all integers. On the complete-coordinate support-invariant Boolean cube, the optimum saved-mark weight exceeds the last-parity bank by exactly
  G = a^(n-1) max(0,(n-b)a - n(n-1)).
Thus for b=n-1 the first strict defect is a=n(n-1)+1, and for b=n-2 (n>=3) the first strict defect is a>n(n-1)/2, within a>=n. For b>=n, gain zero.

## Proof by exact capacitated Hall
The source's conflict graph has each upward mark as a vertex. Good and Bad are the head-parity classes, Good with head congruent to n+1 mod2. Adjacent marks conflict exactly when they form a directed two-edge path; weighted independent set is equivalent to the repair. Write W(S)=a^k b^e for a support with k ordinary coordinates and exceptional indicator e. Each incoming edge at S has weight W(S).

Let T be the top set of all n ordinary coordinates, lacking the exceptional coordinate. This is the only bad head lacking exception with size>n-2; all other such heads use just their vertical outgoing good mark, capacity b W(S)>=|S| W(S), to match their entire incoming bad weight. At a bad head containing exception, send incoming weight to the outgoing ordinary good edges. Their combined capacity (n-k)a W(S)>= (k+1)W(S) because a>=n and the head is proper. These routings use distinct good edges by their tails.

At T, n bad incoming edges each have weight a^n. Their common outgoing vertical good capacity is b a^n. For each predecessor U_i=T minus ordinary coordinate i, reserve all n-1 good edges entering U_i, total (n-1)a^(n-1). They conflict with the bad edge U_i->T, and have not been used by the previous routing because their tails lack the exceptional coordinate and used only vertical capacity. This reserve is <=a^n. Use it first, then the shared vertical capacity. Precisely max(0,n a^n - b a^n - n(n-1)a^(n-1)) bad weight remains unmatched.

Any weighted independent set can improve Good by at most that unmatched weight: match replacement bad vertices' selected weight against disjoint capacities of good neighbors, all necessarily excluded. Conversely choose all n bad incoming marks at T, exclude its shared outgoing vertical good edge and precisely the n(n-1) good marks entering its predecessors. The resulting independent set gains n a^n-b a^n-n(n-1)a^(n-1). If negative, retain Good. Matching and witness agree exactly.

For n=2 this includes b=1 and a>=2, recovering the corresponding three-coordinate formula. For b<n-2 more lower bad heads may run out of vertical capacity, so the simple allocation does not settle them; for a<n the upper bank may also need transport. No pi-specific inference.

## Replay
Independent four-state ladder dynamic programming: states (u_k,v_k), lower/upper bits at ordinary height k. Initial weights b(1-u)v. For transition from (u,v) to (U,V), add 
   W(1-u)U + b W(1-v)V + b binom(n,k+1)a^(k+1)(1-U)V,
where W=(n-k)binom(n,k)a^(k+1). Max over prior state, then final state. Subtract Good's exact sum. All 35,369 integer triples n=2..30, b=max(1,n-2)..n+1, a=n..n(n-1)+10 matched the displayed theorem. The proof is independent of the finite controls.

## Cross-archive dictionary
* [Boolean cube tiling bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a): keeping actual half-line capacity enables Hall.
* [Two named flank selectors](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c): predecessor read is distinct from the common outgoing bank.
* [Regular-seed modular construction](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0): named factors survive quotient and need separate marks.
* Peer [local grid pair-table proof](https://github.com/eliottcassidy2000/each-problem/commit/0418fbede24781273e9fd2fd0228eebf3fad0e88): both arguments keep literal conflict edges before performing a finite capacity optimization, though the cube here is bipartite and has an all-order certificate.
