# Transfer 1045: the two-diagonal erasure fiber is exactly Fibonacci

Source [KPS S20au](https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2) extends the score codec by fixing high-range arcs and then treating the remaining low-range graph as if it were a complete tournament. The incomplete graph is the essential object. Here is an exact Fibonacci ambiguity law, with canonical decoding and a parameterized extension to any band.

Suppose all arcs at index distance >2 are known, and the exact named scores are supplied. Subtract each known contribution; let s_i denote the remaining desired outdegree in the unknown P_n² graph (adjacent arcs and distance-two arcs). Then the maximum compatible orientation fiber size is precisely F_n (F_1=F_2=1), n≥3. At n=3 the unique maximizing residual score vector is (1,1,1). At every n≥4 the only maximizing vectors are
(1,1,2,...,2,1) and (1,2,...,2,1,1),
with n−3 entries equal to 2, exchanged by orientation reversal. Therefore the exact worst-case sidecar beyond fixed distant arcs plus scores requires ceil(log₂ F_n) bits, not the full cycle-rank n−2 bits. The n=3 case also obeys the stated ceiling.

## Two-state transfer proof

For i=0,...,n−2 write a_i=1 if i→i+1, and for i=0,...,n−3 write b_i=1 if i→i+2. Set fictitious b_{−1}=b_{n−2}=0. The number f_i of forward unknown arcs crossing the prefix cut {0,...,i} is fully determined by scores:
f_i=Σ_{j≤i}s_j−#unknown edges with both endpoints≤i.
The crossing edges are exactly a_i,b_{i−1},b_i (omit the fictitious ones), hence
a_i=f_i−b_{i−1}−b_i∈{0,1}.
Conversely all these cut equations plus the total sum determine every named residual score by successive subtraction. Thus count or decode all b-words with fixed endpoints 0 satisfying transitions M_{f_i}, where rows denote b_{i−1} and columns b_i:
M₀=[[1,0],[0,0]], M₁=[[1,1],[1,0]], M₂=[[0,1],[1,1]], M₃=[[0,0],[0,1]].
The exact number is (M_{f_0} ... M_{f_{n−2}})_{00}. This is an O(n) integer recurrence, and can rank/unrank or uniformly sample a compatible b-word by backward counting. Once a_i recovered as above, all unknown arcs are fixed. If the count is zero, the supplied observations are inconsistent. No greedy approximation is used.

For the maximum, start with row (1,0). Each transition sends a nonnegative row (x,y) to a pair whose larger coordinate is at most x+y, and its smaller at most max(x,y). Therefore after t transitions sorted descending the pair is bounded coordinatewise by (F_{t+1},F_t). The final zero coordinate acceptance after n−1 transitions is at most F_n. All cuts f_i=1 attain it by M₁ powers. For uniqueness, first f_0=1 is necessary (the endpoints only allow f_0∈{0,1,2}; other choices lose the first Fibonacci growth). Last f_{n−2}=1 is necessary to put the sum in the accepting zero coordinate (other choices keep at most one predecessor). At internal steps of a maximizer both sorted Fibonacci bounds must stay saturated; otherwise subsequent sums cannot recover the loss. From the first tied pair (1,1), choose M₁ or M₂. Once an unequal pair is created, the next transition attaining both bounds is exactly M₁ if first coordinate larger and M₂ if second larger; its larger coordinate remains in that same position. Hence all interior f_i are identically 1 or identically 2. This also proves uniqueness for n=4 where there is just one interior cut; n=3 has no interior cut. Taking score differences recovers the stated vectors. Note orientation reversal replaces f_i by size(cut_i)−f_i, fixing both endpoint cuts and swapping the two interior phases, consistent with the result.

## General band decoder

When all arcs of distance >r are known (fixed named labels, not sorted scores), retain residual outdegree demands as before. Process vertices from left to right. At step i, the active future records store for every site i,...,min(n−1,i+r−1) its outgoing wins to already processed sites. For the jth future offset, only r−j prior sites can be incident, so each coordinate ranges in 0,...,r−j. There are at most (r+1)! states, not 2^{r(r+1)/2} individual oriented crossing-bit configurations. At i choose a subset of its at most r future neighbors to beat, of cardinality equal to s_i minus its already accumulated outgoing wins. Increment the accumulated count of each future vertex beating i and shift the window. This DP counts exactly all consistent completions, accepts iff feasible, and yields a canonical or uniform exact reconstruction by suffix completion counts. Arithmetic step count O(n(r+1)!·2^r), memory of two forward state layers O((r+1)!), or store all layers for full decoding. Integer counts themselves may require growing bit precision. At r=1 the unknown graph is a path and exact scores determine its orientation uniquely if feasible (forest case). For r=2 the two-state cut formula above is much sharper and supplies the explicit optimal worst-case entropy bound.

## Controls

Exhaustively oriented all low-band graphs P_n² for n=3,...,11, grouping by residual score list. Maximum and complete maximizing-list census:
[
  {
    "n": 3,
    "N": 8,
    "max": 2,
    "keys": [
      "111"
    ],
    "count": 1
  },
  {
    "n": 4,
    "N": 32,
    "max": 3,
    "keys": [
      "1121",
      "1211"
    ],
    "count": 2
  },
  {
    "n": 5,
    "N": 128,
    "max": 5,
    "keys": [
      "11221",
      "12211"
    ],
    "count": 2
  },
  {
    "n": 6,
    "N": 512,
    "max": 8,
    "keys": [
      "112221",
      "122211"
    ],
    "count": 2
  },
  {
    "n": 7,
    "N": 2048,
    "max": 13,
    "keys": [
      "1122221",
      "1222211"
    ],
    "count": 2
  },
  {
    "n": 8,
    "N": 8192,
    "max": 21,
    "keys": [
      "11222221",
      "12222211"
    ],
    "count": 2
  },
  {
    "n": 9,
    "N": 32768,
    "max": 34,
    "keys": [
      "112222221",
      "122222211"
    ],
    "count": 2
  },
  {
    "n": 10,
    "N": 131072,
    "max": 55,
    "keys": [
      "1122222221",
      "1222222211"
    ],
    "count": 2
  },
  {
    "n": 11,
    "N": 524288,
    "max": 89,
    "keys": [
      "11222222221",
      "12222222211"
    ],
    "count": 2
  }
]
The frequencies 2,3,5,8,13,21,34,55,89 are the actual orientation fiber sizes, not a numerical resemblance.

## Archive lenses and scope

- [Golden shift norm fibers](https://github.com/eliottcassidy2000/each-problem/commit/132b5eb8cfc926aee6f67681e45849963dc9b09e): keep the marked state that realizes the recurrence, not only a Fibonacci number.
- [Residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision): finite state counts and the required precision of actual sidecars differ.
- [Finite row/column mode recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md): combine physical cut rows by a correct two-sided state.

This is a sharp refinement of [the cactus/theta score fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/0ad86733f597ecbea3e5c0f25c8ebabadfd45524): P_n² is a chain of overlapping triangles, not a disjoint cactus, and its best ambiguity is Fibonacci rather than 2^(n−2). The actual high-range index mask is fixed, not inferred from a purported true ranking. This is a lossless sidecar bound for a named partial board and exact score observations, not a statement about the compression quality of arbitrary tournaments or an open number-theory conjecture.
