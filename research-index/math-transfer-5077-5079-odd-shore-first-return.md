# Archive transfer 5077–5079, and the first both-odd two-shore return

- [S70: named Hamilton-path guards](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session70_attachment_guard_alignment_20261026/README.md). Complete legality reconstructs the labelled tournament, while one-step relocation guards do not. An individual hidden alignment needs only k named reads; the 2^k linear dimension concerns laws, not a deterministic code.
- [S71: two involutions in dissection](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session71_dissection_norm_alignment_20261026/README.md). The labelled side-matching diagrams retain both involutions and endpoint order; their product alone need not retain connectedness. Norm membership cannot determine Dudeney's cut minimum.
- [S72: fixed-operation quotient spectra](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/README.md). Ordinary, switching and score-parity types give different spectra under the same weighted single-arc operation. They are not quotients of a literal Hamilton-path-complement walk without another proof.

## 3×3 certificate: the odd phase obstruction is not a native obstruction

The [simultaneous bound](https://github.com/eliottcassidy2000/each-problem/commit/918a4ad400171d889adcf2267a97cd4ec60c9be4) is nine. Take R={0,1,2}, M={3,4,5}, initially all arcs R→M. Each shore is transitive or cyclic; cyclic means reversing the first-to-last edge of the increasing orientation. In the parity-normalized board perform the following directed paths, flipping exactly the five path arcs at each step. For unnormalized boards the displayed order is reversed on odd numbered starting rungs (starting rung zero).

```
00: 012345 021354 031245 042153 120543 130245 103254 230145 210354
01: 012345 021543 032514 041523 105324 201345 102354 201453 102543
10: 012345 032154 045123 132054 102435 201534 140235 210453 012543
11: 012345 032154 045123 105324 201354 140253 104235 240153 210435
```

Each sequence is legal and reverses all nine cross arcs in nine steps, so it is optimal. Interleaving the shores is essential: a one-cross concatenation-only schedule can trap the internal orientation, whereas the actual words above may cross three or five times within an event with *net* one.

The exact reachable-state counts at steps 0,…,9 when net cross reversal advances by one per step are:
```
00: 1 1 12 137 1122 2764 2327 1104 288 32
01: 1 3 27 264 1734 3243 2480 1128 288 32
10: 1 3 27 264 1734 3243 2480 1128 288 32
11: 1 9 90 699 2673 3744 2640 1152 288 32
```
To reproduce, encode the 15 arc orientations in bits, initialize by the chosen shore types, and at each stage iterate all permutations beginning in R and ending in M. Keep it only if all five successive pairs are directed in the current board; XOR their edge mask, and deduplicate resulting boards. At step nine the cross block must be reversed; the internal six-bit difference has even parity, since 9·5 and 9 have the same parity. Exactly 32 internal boards satisfy that restriction, and the census reaches **all 32** from each initial shore choice. This is a finite certificate and does not resolve general odd shores.

The relevance of a mixed path versus a one-stagger scalar profile is the named legality distinction in [Fermat’s staggered-phase report](https://github.com/eliottcassidy2000/each-problem/commit/b88efaa9791a57dbf8a97c9cb3070cae6ae00c9e). The fixed label order is also why this parity statement makes no claim about unmarked classes.
