# Transfer 1362 — a common-path theorem for strict wiggly charts

Source https://github.com/eliottcassidy2000/math/commit/d6c46be36165ce519cc3c9c0af16c710092cb84e; terminology refined in S273b. Wiggly class means a chosen non-base-path arc of the fixed-Hamilton-path tiling cube, not any pair in the full orientation cube. The archive's full-cube color universality is true there but false in this chart.

All ordinary nonloop metagraph edges nevertheless occur in the UNION of the strict wiggly matchings. In fact, if reversing arc u->v gives a nonisomorphic tournament, u and v cannot be true twins (otherwise transposing them realizes the flip). A distinguishing third vertex w exists, so either u->w->v or v->w->u is a directed 3-vertex path avoiding uv. Merge this path with a Hamilton path on all remaining vertices. The elementary head merge preserves each order: choose the head beating the other current head, and recur; the chosen head beats both possible next heads (it also beats its own next vertex). All cross-set pairs are available. This constructs a Hamilton path common to both boards, since its restrictions preserve the separated endpoints with w between them. Relabel that path as the fixed base path, and the changed arc becomes one of the strict tiles. The same argument covers every nonloop merged edge since unmerged endpoints then differ. This proves union coverage at all orders, with no claim of coverage by a particular tile. It also gives at least H(T-{u,v,w}) common paths for each distinguishing w by restriction injectivity. For n=3 the empty path has count one.

A sharp obstruction to individual-color universality is the transitive node. Its unique Hamilton path orders the names, so it occurs at exactly one tiling in that chart. Reversing a tile of span d=j-i>=2 creates exactly 1+2^(d-1) Hamilton paths: the old increasing path, and one for each distribution of the d-1 intervening vertices before or after the reversed arc, both segments increasing. All exterior vertices are forced to stay on their respective sides. Different spans give different H, hence different neighbors even after converse merging. For n>=4 at least two distinct spans are available.

More generally, for distinct ordinary classes A,B let W(A,B) be the number of strict-chart edges joining them, counting each labeled tile once. An exact common-path weight identity:
n! W(A,B) = sum_{T in A, unordered e: T^e in B} H(T-e),
where T-e means delete its directed edge, not reverse it. Proof: count triples (T,e,P) where P is a Hamilton path avoiding e. Every such P identifies a unique relabeling to the fixed increasing base order; conversely every chart witness and every one of n! identifications of the base names gives exactly one triple. There is no stabilizer multiplicity because a path names every vertex. In particular pinned full-cube multiplicities are equal across positions, whereas strict-chart counts vary because the path constraint is literal.

Exact replay n=3..7, ordinary and merged tile counts, plus ordinary number-of-colors histogram:
```json
[
 {
  "n": 3,
  "V": 2,
  "Merged": 2,
  "ordinaryEdges": 1,
  "mergedEdges": 1,
  "tiles": [
   {
    "span": 2,
    "i": 0,
    "j": 2,
    "ordinary": 1,
    "merged": 1
   }
  ],
  "colorHist": {
   "1": 1
  },
  "neutral": 0,
  "weighted": 1
 },
 {
  "n": 4,
  "V": 4,
  "Merged": 3,
  "ordinaryEdges": 5,
  "mergedEdges": 3,
  "tiles": [
   {
    "span": 2,
    "i": 0,
    "j": 2,
    "ordinary": 2,
    "merged": 2
   },
   {
    "span": 3,
    "i": 0,
    "j": 3,
    "ordinary": 3,
    "merged": 2
   },
   {
    "span": 2,
    "i": 1,
    "j": 3,
    "ordinary": 2,
    "merged": 2
   }
  ],
  "colorHist": {
   "1": 3,
   "2": 2
  },
  "neutral": 5,
  "weighted": 7
 },
 {
  "n": 5,
  "V": 12,
  "Merged": 10,
  "ordinaryEdges": 30,
  "mergedEdges": 21,
  "tiles": [
   {
    "span": 2,
    "i": 0,
    "j": 2,
    "ordinary": 15,
    "merged": 15
   },
   {
    "span": 3,
    "i": 0,
    "j": 3,
    "ordinary": 17,
    "merged": 17
   },
   {
    "span": 4,
    "i": 0,
    "j": 4,
    "ordinary": 19,
    "merged": 14
   },
   {
    "span": 2,
    "i": 1,
    "j": 3,
    "ordinary": 12,
    "merged": 11
   },
   {
    "span": 3,
    "i": 1,
    "j": 4,
    "ordinary": 17,
    "merged": 17
   },
   {
    "span": 2,
    "i": 2,
    "j": 4,
    "ordinary": 15,
    "merged": 15
   }
  ],
  "colorHist": {
   "1": 7,
   "2": 4,
   "3": 10,
   "4": 1,
   "5": 2,
   "6": 6
  },
  "neutral": 20,
  "weighted": 172
 },
 {
  "n": 6,
  "V": 56,
  "Merged": 34,
  "ordinaryEdges": 290,
  "mergedEdges": 143,
  "tiles": [
   {
    "span": 2,
    "i": 0,
    "j": 2,
    "ordinary": 208,
    "merged": 125
   },
   {
    "span": 3,
    "i": 0,
    "j": 3,
    "ordinary": 197,
    "merged": 127
   },
   {
    "span": 4,
    "i": 0,
    "j": 4,
    "ordinary": 208,
    "merged": 127
   },
   {
    "span": 5,
    "i": 0,
    "j": 5,
    "ordinary": 212,
    "merged": 107
   },
   {
    "span": 2,
    "i": 1,
    "j": 3,
    "ordinary": 191,
    "merged": 98
   },
   {
    "span": 3,
    "i": 1,
    "j": 4,
    "ordinary": 192,
    "merged": 93
   },
   {
    "span": 4,
    "i": 1,
    "j": 5,
    "ordinary": 208,
    "merged": 127
   },
   {
    "span": 2,
    "i": 2,
    "j": 4,
    "ordinary": 191,
    "merged": 98
   },
   {
    "span": 3,
    "i": 2,
    "j": 5,
    "ordinary": 197,
    "merged": 127
   },
   {
    "span": 2,
    "i": 3,
    "j": 5,
    "ordinary": 208,
    "merged": 125
   }
  ],
  "colorHist": {
   "1": 17,
   "2": 6,
   "3": 22,
   "4": 58,
   "5": 4,
   "6": 17,
   "7": 8,
   "8": 19,
   "9": 35,
   "10": 104
  },
  "neutral": 264,
  "weighted": 4856
 },
 {
  "n": 7,
  "V": 456,
  "Merged": 272,
  "ordinaryEdges": 4086,
  "mergedEdges": 2123,
  "tiles": [
   {
    "span": 2,
    "i": 0,
    "j": 2,
    "ordinary": 3407,
    "merged": 2012
   },
   {
    "span": 3,
    "i": 0,
    "j": 3,
    "ordinary": 3358,
    "merged": 2012
   },
   {
    "span": 4,
    "i": 0,
    "j": 4,
    "ordinary": 3427,
    "merged": 2035
   },
   {
    "span": 5,
    "i": 0,
    "j": 5,
    "ordinary": 3434,
    "merged": 2021
   },
   {
    "span": 6,
    "i": 0,
    "j": 6,
    "ordinary": 3388,
    "merged": 1768
   },
   {
    "span": 2,
    "i": 1,
    "j": 3,
    "ordinary": 3396,
    "merged": 1820
   },
   {
    "span": 3,
    "i": 1,
    "j": 4,
    "ordinary": 3327,
    "merged": 1806
   },
   {
    "span": 4,
    "i": 1,
    "j": 5,
    "ordinary": 3419,
    "merged": 1780
   },
   {
    "span": 5,
    "i": 1,
    "j": 6,
    "ordinary": 3434,
    "merged": 2021
   },
   {
    "span": 2,
    "i": 2,
    "j": 4,
    "ordinary": 3386,
    "merged": 1765
   },
   {
    "span": 3,
    "i": 2,
    "j": 5,
    "ordinary": 3327,
    "merged": 1806
   },
   {
    "span": 4,
    "i": 2,
    "j": 6,
    "ordinary": 3427,
    "merged": 2035
   },
   {
    "span": 2,
    "i": 3,
    "j": 5,
    "ordinary": 3396,
    "merged": 1820
   },
   {
    "span": 3,
    "i": 3,
    "j": 6,
    "ordinary": 3358,
    "merged": 2012
   },
   {
    "span": 2,
    "i": 4,
    "j": 6,
    "ordinary": 3407,
    "merged": 2012
   }
  ],
  "colorHist": {
   "1": 45,
   "2": 12,
   "3": 38,
   "4": 123,
   "5": 442,
   "6": 28,
   "7": 16,
   "8": 52,
   "9": 83,
   "10": 210,
   "11": 82,
   "12": 138,
   "13": 47,
   "14": 256,
   "15": 2514
  },
  "neutral": 5504,
  "weighted": 240256
 }
]
```
Algorithm: assign all masks their ordinary class by orbit flood under adjacent transpositions, merged ID=min(class,converse class). Enumerate masks with increasing base-path edges fixed, and all one-bit flips of nonadjacent pairs (once per physical chart edge). Record class pairs and their actual tile positions. E.g. n7 union4086 ordinary /2123 merged, only 2514 ordinary edges have all 15 tile colors, 45 have exactly one. Additional subset-Hamilton-DP checks over every ordinary rep n<=7 and every arc found no missing common path except on a true twin pair (does not assert all twins lack one):
```json
[
 {
  "n": 3,
  "zeros": 2,
  "nonTwin": 0,
  "nonNeutral": 0,
  "ex": []
 },
 {
  "n": 4,
  "zeros": 3,
  "nonTwin": 0,
  "nonNeutral": 0,
  "ex": []
 },
 {
  "n": 5,
  "zeros": 6,
  "nonTwin": 0,
  "nonNeutral": 0,
  "ex": []
 },
 {
  "n": 6,
  "zeros": 13,
  "nonTwin": 0,
  "nonNeutral": 0,
  "ex": []
 },
 {
  "n": 7,
  "zeros": 36,
  "nonTwin": 0,
  "nonNeutral": 0,
  "ex": []
 }
]
```
This is a global union theorem plus exact obstruction, not a claim about strict simple edges having every color.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e — codex-2026-06-03-S569: atlas LRC safe-box connections
- https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70 — kps-2026-06-22-S31c: resonance bound (Vitali) converges with mac-mini's L_y route -- marginal-uniformity decorrelation = the far-element half of consec-maximizes-L_y; notify mac-mini
- https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1 — opus-2026-03-14-S80: Grand Rosetta Stone — 27 connections, 18 new hypotheses
The safe-box atlas, marginal decorrelation and broad synthesis motivate comparing a full family of observers to an individual fixed chart. Hadamard's large numerical SC repair gap and Euclid's marked port data are complementary examples: a physical path can preserve named structure even when the scalar label changes substantially.
