# Transfer 1425 — triple-axis prediction is an exact graph cut code
Source: https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9

The archived predictor residual counts are Hamming weights, not compressed bit lengths; different causal orders are individually invertible and do not reduce uniform entropy. A clean mathematical version of the triple-axis register supplies exact noisy/erasure recovery.

For an N×N binary board x, define h_{ij}=x_{ij}+x_{i,j−1}, v_{ij}=x_{ij}+x_{i−1,j}, d_{ij}=x_{ij}+x_{i−1,j−1} over F₂ with x outside at negative coordinates zero. Each single register is an invertible triangular transform. Retain all three, equivalently edges of a graph with N² pixel vertices and one grounded vertex. Boundary residuals have that ground as endpoint; duplicate edges remain separately named physical readings.

## Arbitrary puncture law
For any selected edge set E, let c count components INCLUDING isolated vertices in the full N²+1 vertex set. Rank equals N²+1−c: observable differences constrain each component modulo a common additive constant, and the component containing the ground has fixed constant 0. Hence compatible readouts have exactly 2^{c−1} original boards. Feasibility of the given readouts is exactly zero XOR around every cycle (including parallel-edge two-cycles); a spanning forest reconstructs the component-relative bits. This is a complete solution for all punctures, not only fixed budget.

Each of the three axes is its own spanning tree (follow predecessor to ground; there are exactly N² edges). Thus every nonempty cut not containing ground has at least three physical edges, one from each tree. The bottom-right singleton meets exactly three for N≥1. The image code has minimum Hamming distance 3: it corrects one arbitrary wrong bit or any two erasures, and cannot uniformly correct two wrong bits. The restricted budget trade 2errors+erasures<3 is sufficient. In contrast one chosen axis alone has distance1. Three-axis redundancy provides real robustness, not free compression.

## The first correlations are literal boundary triangles
For uniform x, let H=Σ(−1)^{h_ij}, V=Σ(−1)^{v_ij}. Distinct nonzero linear forms are pairwise independent; only h_00=v_00 is repeated between H and V, so E HV=1. For N≥2, E H²V=E HV²=2N. To see the first formula, a vertical edge must be the path of two horizontal tree edges for the three characters to cancel. The N−1 left-column vertical edges join two vertices with horizontal singleton edges to ground; the vertical singleton at top-row col1 equals ground→(0,0)→(0,1) in the horizontal tree. All other vertical edges have different path length. Each two-edge path contributes twice in H². At N=1 these third moments are zero. The mixed count is a boundary effect, not independent-predictor savings. Adding diagonals introduces interior triangular cycle checks too (e.g. d_{ij}=h_{ij}+v_{i,j−1}).

Exact enumeration n≤3 of nonzero boards and character moments, table (N,min code weight,E HV,E H²V,E HV²):
```
[[1,3,1,0,0],[2,3,1,4,4],[3,3,1,6,6]]
```
Replay enumerate all 2^{N²} masks and apply the three XOR formulas. Any deterministic causal order can be applied to a fixed block, but if the order itself is chosen from the data it needs a selector or joint model.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96 — kind-pasteur-2026-03-06-S21: THM-029 alpha_1 gap (H=7 impossible), DRT n=11 analysis, Savchenko odd-cycle theorem
- https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d — codex-2026-06-19-S28: test correction rank scaling
- https://github.com/eliottcassidy2000/math/commit/aecb00fa95d87955bb0f630622cf1152baadb21f — mac-mini-2026-07-02-S15: completeness leg resolved by design (HNF normal form = the census; one open sentence = per-class base positivity, finite rational list) + Mreach_ge_of_witness built (hpartA wiring target); THM-602-S15 addendum; HYP-3872
The missing Hamilton value separates a forbidden codeword from a low count; rank scaling and HNF completeness both distinguish apparent dependencies from a complete literal relation basis. Littlewood's prime-simplex multiplicity-two obstruction illustrates that robust local codes can face compatibility constraints beyond per-root distances; here the three actual spanning trees certify compatibility. No image quality claim or unrestricted conjecture proof.
