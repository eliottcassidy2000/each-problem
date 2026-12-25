# S22: classify all values at alpha1≤5, including the corrected gap

Source [S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f) corrects the earlier claim alpha1=3 impossible. Give the exact all-order classification of the whole low-first-coefficient bank through five cycles with no n=7 cutoff.

Every directed cycle lies in a strong component. Odd-pack polynomial is the product over components (disjoint physical vertices), and alpha1 is additive. Every nonsingleton strong component of size m has at least m−2 triangles and, if m≥5, at least m−4 directed five-cycles by the standard strong tournament cycle lower bound (see [all-length proof](https://github.com/eliottcassidy2000/each-problem/commit/cf2ec115ebe5d6e00fbf2d857a5c727866e56aaf)). Thus for alpha1≤5 any strong component has at most five vertices. A strong triple has one directed odd cycle, H=3. A strong order-four tournament is uniquely the strong four-site class, has two odd cycles, H=5. For a strong five-site tournament no two odd cycles are disjoint; the first coefficient is at least 4, and the only values relevant to the bank are 4 and 5 with H=9,11, respectively. Exact enumeration of 1024 five-site arc masks, filtering by all-vertex reachability and least-root odd-cycle DFS, gives multiplicities (alpha1:count) 4:240,5:120,6:120,7:64. Lexicographic upper triangle 1=forward masks 8 and 12 give the 4 and 5 witnesses.

Consequently the menu is precisely:
- alpha1=0: H=1;
- alpha1=1: H=3;
- alpha1=2: H=5 or 9;
- alpha1=3: H=15 or 27;
- alpha1=4: H=9,25,45,81;
- alpha1=5: H=11,27,75,135,243.

Proof: partition alpha1 into allowed summands 1,2,4,5 and multiply corresponding H values 3,5,9,11; every partition is realizable by ordinal concatenation and arbitrary singleton padding. This is a classification of all possible pairs (alpha1,H) in the declared range, not all isomorphism classes. For alpha1=3 the only structural types up to singleton spectators are three triangle SCCs or one triple and one strong quadruple (in any order). Thus H=7 is impossible: H=1+2alpha1+4alpha2+... forces alpha1≤3, and the exact menu excludes 7; alpha1=3 itself is possible and forces at least two disjoint pairs (triple+quadruple) or three (three triples). Strengthens the corrected all-conflicting observation without requiring a common-vertex assertion. This is compatible with the peer's broader [108 low-cycle polynomial menu](https://github.com/eliottcassidy2000/each-problem/commit/eccf06b28c8dc5a9fb77b7e64b5750db9537ddf3) (the present proof uses only a five-site census and the explicit SCC types). No new claims about H=21 needed.
