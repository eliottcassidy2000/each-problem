# S6110 — Exact NFA state count of every Hamilton-word tournament language

Source: [tiling machines](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tiling_machines_20261123/README.md). The source distinguishes count, accepted language and evolving computation. It gives exact DFA and exponential NFA lower bound on a cyclic three-block sentinel. Here the exact NFA count is a sum of Boolean ranks for every tournament. PROVED, even allowing epsilon transitions; finite census for first savings. No assertion about undecidability or RH.

Let V be the n≥1 vertex alphabet. For each nontrivial subset S let E(S) be endpoints of Hamilton paths on T[S], and B(V−S) their starting-point analog for the complement. Let A_S have rows E(S), columns B(V−S), with entry 1 exactly for a directed arc from its row to column. Let b(A) be Boolean rank, equivalently minimum number of all-one rectangles covering its ones; b(0)=0. Let r(A) be the number of distinct nonzero rows.

**Theorem.** Minimum NFA size (partial transitions allowed) is
2 + Σ_{∅≠S⊊V} b(A_S).
Minimum complete DFA size is
3 + Σ_{∅≠S⊊V} r(A_S).
Thus nondeterminism buys exactly Σ(r−b) states apart from the complete DFA's dead state.

**Lower bound.** Trim an NFA to states on accepting runs. Each state has a unique used set S: if two prefixes reaching it use different sets, append any accepting continuation from that state. Both resulting words must be permutations of V, which forces the used sets to coincide. This argument also applies to epsilon transitions. Each state of set S yields a rectangle of prefix/suffix pairs accepted through it. Choose one valid Hamilton prefix ending at every row endpoint and one valid Hamilton suffix beginning at each column. The pair concatenates to a valid complete word iff its edge is in A_S. Each state therefore gives an all-one rectangle on A_S, and all ones must be covered. The empty and full used sets require one state each. For deterministic residuals, a prefix endpoint's remaining language consists of exactly those valid suffixes with first vertices supported by its row. Distinct nonempty rows therefore give distinct residuals, and the remaining alphabet distinguishes different S. There is one start, one terminal, and a dead residual.

**Upper bound and compatibility across cuts.** For each S choose a minimum rectangle cover L_i^S × R_i^S of A_S and create one state per rectangle. From the start reading x, enter every state of {x} with x∈L. From state i at S, reading x is permitted to a state j at S∪{x} exactly when x∈R_i^S∩L_j^(S∪{x}). For the last symbol read, go to the terminal if x∈R_i^S. For n=1 read its letter directly. Induction shows a reachable prefix ends in its current rectangle's L, and every next arc is valid, since its next vertex lies in R. Conversely for a full valid word one may choose independently a covering rectangle for each successive cut containing the actual last/next pair; all those choices link by the displayed rule. Thus all independently optimal covers compose into one NFA. This is a concrete local-to-global gluing theorem, not an arbitrary automata factorization claim.

## First true savings and exact sentinel cost
If n≤5, at least one side of every cut has ≤2 vertices, so that side has a unique Hamilton endpoint or start. A_S then has at most one row or one column, hence b=r. At n=6 take outgoing masks (10,20,25,18,33,15). The two cyclic triples cut S={0,1,2} gives support rows (100,010,110) (up to column order), exactly 3 distinct rows and Boolean rank 2. The full board has 66 nondead DFA states and 65 NFA states. So 6 is the minimum order with any saving.

Exhaustion of all 32,768 labelled order-six boards: r−b summed over cuts equals 0 on 29,168, 1 on 2,880, and 2 on 720. All 1,098 labelled boards at orders 2–5 have zero savings. Counted by endpoint DP, then exact rectangle cover at each cut (enumerate row subsets, take common columns, extend rows to maximal all-one rectangle, and recursively cover the first remaining one). The matching lower and upper arguments establish the formula independently of the census.

For the archive's W→b→a→W sentinel with |W|=m, each of its 3·2^m+m+1 nonempty DFA residuals has a different remaining alphabet. Hence each cut has r≤1 and b=r; its minimum NFA is exactly 3·2^m+m+1, just one fewer than the complete DFA. In this family nondeterminism cannot compress even one live state, despite the scalar count 2^m+1.

## Cross-source directions
* The support-parity reconstruction keeps the entire Hamilton-permutation language; the cut rectangles specify which residual identity information can actually be compressed.
* Padding machines at fixed height 3 use an explicit separate control register. This theorem prices streaming recognition of a finite board, not unbounded machine behavior.
* The complement-line tape versus literal physical arcs distinction persists: the gluing edge between rectangles is a named actual next vertex and is not merely a scalar count.
* Kaczynski's [unbounded Hankel-rank connector family](https://github.com/eliottcassidy2000/each-problem/commit/9bec3de686aaea44fa14b0429034e50d2ea65841) separates fixed linear count memory from actual words. Our Boolean cut rank gives another exact budget for the latter; neither rank is interchangeable with the other.
* Euclid's [one-class flip defect](https://github.com/eliottcassidy2000/each-problem/commit/e9442f70d26bf19cafc5817e1a3929dae792b0ca), answering S6106, is another case where each marked side must be retained to make a seemingly scalar cost exact.
