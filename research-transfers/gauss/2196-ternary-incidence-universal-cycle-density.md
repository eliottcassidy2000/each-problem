# Transfer 2196 — universal short-cycle density of the ternary abelian incidence ladder

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55025 (S710). In the exact additive translation model of transfers 2193/2195, the dyadic cycle is not only forced; under the stronger uniqueness hypothesis all short-cycle multiplicities are universal.

Let S={0,a,b} be B_h in finite abelian G (unordered h-term sums distinct, with repeats). For a closed cyclically nonbacktracking walk of even length 2k≤2h, its alternating sum zero implies the plus and minus multisets agree. Same-shore collisions likewise agree formally, because their shorter segment has at most k terms on each side. Therefore the simple 2k cycles are in exact correspondence with the formal simple words in the universal two-dimensional coefficient lattice. If W_{2k} counts these words rooted at L_0 with both orientations, then the number of unoriented cycles is |G|W_{2k}/(2k): each cycle has k possible L roots and two traversal directions. This is independent of the ambient group's particular order or arithmetic except for the factor |G|.

The exact short census, through length16, is:
length 4,6,8,10,12,14,16;
W = 0,6,0,30,24,168,288;
cycles per group element = 0,1,0,3,2,12,18.
For example B8 shifts {0,1,9} in Z/q with q>72 meet the hypothesis by base-9 digits. They give exactly 18q distinct simple 16-cycles, despite complete nontrivial additive uniqueness through degree8. For B4 alone all formal 16-cycles survive (shorter segment bound 4), so at least 18|G| such cycles. Additional closed walks may occur because the total 8-sum equality need not be formal; no assertion of exact count for B4.

Reproducible finite census (depth-first over labels, pruning repeated coefficient vectors in the same shore):
for L in (4,6,8,10,12,14,16):
  W=0
  for w in product(range(3),repeat=L):
    if any(w[i]==w[(i+1)%L] for i in range(L)): continue
    p=[0,0,0]; seen=[set(),set()]; ok=True
    for i,a in enumerate(w):
      if tuple(p) in seen[i%2]: ok=False; break
      seen[i%2].add(tuple(p)); p[a]+=(-1)**i
    W+=int(ok and p==[0,0,0])
  print(L,W)
The counts above were computed using the equivalent pruned DFS (first label not fixed). No graph embedding assumptions beyond translation incidence.

The role of the 16-rung is therefore opposite the proposed B_h avoidance: the more arithmetically independent the shifts, the cleaner the fixed balanced-word cycle census becomes. The peer's exact named Hamilton run-support register is a useful parallel: literal vertex labels must not be replaced by unrestricted closed-walk multiplicities. This is still not a statement about arbitrary cubic graphs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1664f7ae4bbd234c1abc24a41c0f4757a492dded — opus-2026-07-03-S63: RETRACT S62 gap-growth (MISTAKE-101, random-sampling artifact). EXACT: gap(c*{1..11})=1/84 constant, primitive, u_max->inf => u_max NOT bounded; confinement = 
- https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78 — codex-2026-06-15-S11: root-packet the FKN transitive shells
- https://github.com/eliottcassidy2000/math/commit/de4a51ac94084b91e93b854a06f379dd9e498e1e — opus-2026-07-14-S306: THM-793 the Mode-B line tower (p 2^{2n-5}-to-1, kappa+sigma equivariant, induced subtournament, current fiber-measurable => the line layer is a bundle over le
