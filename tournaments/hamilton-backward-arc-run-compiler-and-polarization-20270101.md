# Exact marked backward-arc compiler for the Hamilton count

Source [opus S699j/k](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55559) searches strong low-H constructions by reversing a few arcs of a transitive tournament. Its exclusion-reduction is already addressed by the actual [Busch strong-min theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) and finite small-order spectra; see [prior joint SCC proof](https://github.com/eliottcassidy2000/each-problem/commit/d367876ed1b9330aa8da0ff88a0d6d4208d071fd). The new result is an exact fixed-parameter counter for the source's sparse-reversal model, not an assertion that every admissible H occurs.

Start with the transitive order 0,...,n-1, and reverse a specified set R of k forward arcs (u,v), u<v. Every Hamilton path splits uniquely into maximal increasing runs separated by descents. All descents are in R. Enumerate every ordered list of distinct reversed arcs that will be traversed backwards; the number of lists is sum_(r=0)^k (k)_r < e k!. For a list ((u_1,v_1),...,(u_r,v_r)), assign each vertex to one of r+1 runs, with the start of run j prescribed to be u_j for j>=1, and the end of run j-1 prescribed to be v_j for j<=r. If a named vertex belongs to two different prescribed runs, or a prescribed start exceeds its end, reject. A vertex can serve as both start and end of the same singleton run.

Within any run the vertices are increasing, and each consecutive pair must not be a reversed arc of R. Scan vertices in increasing order. Dynamic programming stores, for each run, only the last-vertex tag: EMPTY, NEUTRAL (a vertex not a lower endpoint of R), or the literal lower endpoint of an arc in R. The initial state is all EMPTY. When processing x:
1. Choose a run respecting any prescribed ownership of x and its start/end interval. If the run is EMPTY and has a prescribed start, x must equal it.
2. If its last tag u is a literal lower endpoint and (u,x) is reversed, reject.
3. Replace that run's tag by x if it is a lower endpoint, otherwise NEUTRAL.
Every state carries its exact integer number of assignments. At the end require every run nonempty. All forced endpoints have been assigned and interval conditions force the correct first/last vertices. Each accepted labeling produces one unique Hamilton path by increasing concatenation, using exactly the chosen descents. Conversely every Hamilton path has one such unique labeling. Thus summing the terminal weights across lists counts H without duplication.

There are at most (k+2)^(k+1) states per list, and at most k+1 choices per scanned vertex. The arithmetic-operation bound is O(k! (k+1) (k+2)^(k+1) n); integer weights have O(n log(n+1)) bits. In particular, for fixed backward-arc budget this is linear in n in arithmetic operations rather than enumerating n! paths. It parameterizes by the GIVEN transitive order, not the separate problem of finding a minimum feedback arc set.

Exact replay: all 1,505 one- or two-reversal boards over the fixed transitive orders n=3..9, compared with a literal Hamilton subset DP. No discrepancy. Pseudocode:
```text
H=0
for every ordered subset D of R:
  form forced owners, starts, ends; reject conflicts
  dp={tuple(EMPTY for each run):1}
  for x in 0..n-1:
    ndp={}
    for state,w in dp:
      for run j:
        if x forced elsewhere or outside its start/end interval: continue
        if state[j]=EMPTY and start[j] prescribed and x!=start[j]: continue
        if (state[j],x) in R: continue
        state2=state with j replaced by (x if x lower endpoint else NEUTRAL)
        ndp[state2]+=w
    dp=ndp
  H+=sum weights with no EMPTY
```

**Exact single-reversal polarization.** For d=v-u>=2, H=1+2^(d-1): the path not using v→u is the original ascending order, while paths using it put an arbitrary subset of the d-1 intermediate vertices before v and the complement after u. All vertices outside [u,v] stay uniquely before/after this interval. For d=1, the reversal just swaps adjacent vertices in a transitive order, so H=1. In particular d=4 gives a single flip 1→9 across the missing level 7, and d=6 gives 1→33 across 21. The holes forbid **landing** there, not crossing over them in one flip. These are exact all-order named gradients; the band-gap analogy should preserve that distinction.
