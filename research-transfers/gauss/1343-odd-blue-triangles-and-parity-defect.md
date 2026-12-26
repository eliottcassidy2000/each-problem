# Transfer 1343 — strict BLUE at odd order is not bipartite
Source https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3 (S255 cross-field applications, extrapolates a fixed-chart parity law to full SC graph). Keep strict BLUE=SC-SC, not fixed-reflection tiles. The defined graph contains a triangle at every odd order n>=5. It is not bipartite, and bipartiteness would not imply connectivity in any case.

Exact independent full orbit replay: generate lexicographic pair bitmasks, bit1 means lower vertex beats higher; for each ordinary+converse orbit find representative, determine SC by whether ordinary relabeling contains its converse, and project every flip. Compute c3 from scores. Results:
```json
[
 {
  "n": 5,
  "E": 12,
  "same": 3,
  "tri": 3,
  "ex": [
   [
    8,
    3
   ],
   [
    10,
    3
   ]
  ],
  "tw": [
   8,
   10,
   12
  ]
 },
 {
  "n": 7,
  "E": 174,
  "same": 30,
  "tri": 16,
  "ex": [
   [
    17,
    3
   ],
   [
    21,
    3
   ]
  ],
  "tw": [
   17,
   21,
   25
  ]
 }
]
```
At n5 the three representative masks 8,10,12 are distinct SC classes, mutually adjacent, all have c3=3 (score histograms can be equal, as already noted in the golden-spine census). At n7 another explicit triangle is 17,21,25. Full strict BLUE graph has 3 and 16 triangles at n5,7 respectively; same-c3-parity edges 3 of12 and30 of174. Neither field analogy nor a parity theorem confined to one named anti-involution can forbid these edges.

For every n=5+2s, pad each of the order-five boards by s singleton SCCs before and s after. Converse reverses the SCC order and replaces each SCC by its converse, so padded boards remain SC. Their classes remain distinct: if two padded sequences of SCCs are isomorphic, stripping s singleton components from each end recovers the original sequence, including any singleton components already present in the original board. Every original edge extends by flipping the same internal arc. Thus the odd-order strict BLUE triangle persists at every odd n>=5. This is a direct infinite counterexample with no large-n census assumption.

The correct constraint is local: when a physical flip between SC T,T' preserves one common anti-involution j, the flipped coordinate must be an antipodal seam. Then d_u+d_v=n−1 and Δc3=2d_u−n is odd at odd n. An odd-order edge preserving c3 parity therefore requires a change of anti chart in every physical witness. Most SC classes nevertheless lie in isolated seam cubes (1263), so the fraction of exceptional parity edges tends to zero exponentially (1321). Exact global bipartiteness and asymptotic local cube structure are different statements.

This also clarifies Heraclitus's regular-five triangle-interchange conference atlas: that graph uses three-arc directed triangle reversals on fixed named scores, not the single-arc SC quotient. Its bipartiteness is real but cannot be transferred to this graph.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/581f1b16524baf467c2437f208205b76ba49e2f8 — opus-2026-04-02-S13: HEIC support — native decode + JPEG extraction fallback
- https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae — opus-2026-03-23-S235: terminology fix — BLUE/BLACK/GREEN/RED standardized
- https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a — codex-2026-06-03-S590: add orbit sheaf monodromy audit
