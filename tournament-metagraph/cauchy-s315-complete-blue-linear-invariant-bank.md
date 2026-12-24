# S315: complete affine invariant bank of the paired-site blue graph

Source [S315 paired sites and exact physical blue moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/PAIRED_SITES.md). The paired chart uses m named canonical toothpicks, one tournament A, one independent undirected G, optional center bits u, and literal path-reversal moves. We determine every F₂-linear invariant of its labelled move graph (and every affine linear bipartition), with exact small connected-component controls. This is not the assertion that all higher connectivity follows from linear invariants.

Work over F₂ with A_ij=[a_i→a_j] for fixed i<j and G_ij as in S315. Define
 B_tot = Σ_{i<j}(A_ij+G_ij),  U_tot=Σ_i u_i (odd order).
A signed site Hamilton order in the half-chart toggles exactly one A/G bit on each successive pair (A if signs agree, G if they differ); odd order toggles the last center bit. At even order additionally regauge the terminal toothpick, which preserves A+G of every incident pair. This regauge swaps A,G with both complemented if the regauged site is the lower labelled index, and swaps without complement if it is the upper index. Thus its total B effect is zero.

## Complete invariant theorem
For m≥2 in odd order the space of homogeneous F₂-linear functions constant along every actual labelled blue edge is exactly one-dimensional:
  B_tot + (m−1) U_tot.
For even order m≥2 the dimension is one if m is odd (generator B_tot), otherwise zero.
All affine linear edge-colorings which change by a CONSTANT on every edge are obtained by the same coefficient characterization below. In odd order there are two possibilities with constant change one (U_tot, U_tot+B_tot+(m−1)U_tot). In even order m even the unique nontrivial such linear bipartition is B_tot; for even order m odd none exists (this last statement does not exclude nonlinear bipartitions in general).
At m=1 odd order only the single center bit toggles and no nonzero invariant exists; at m=1 even order no free coordinates.

Proof for odd n: every ordered signed transversal can be made a valid half-path in some physical chart: each adjacent pair imposes exactly one bit constraint on a distinct pair, and the center condition constrains only the last site. With fixed site order and either first sign, successive sign agreement/difference can therefore be prescribed independently at each edge. Comparing choices that differ at one pair's toggle type forces the linear coefficients of its A and G bits equal. Denote the common pair coefficient by c_ij and center coefficients d_i. The change of the linear form is Σ_{path edges} c_ij+d_last. Reverse the order; the edge sum is unchanged, and last can be any first/last pair. Hence all d_i equal. Compare orders beginning i,j,k and j,i,k with the remainder identical (for m=3, k is the common last): only c_jk vs c_ik differs, so every edge weight c_ij is equal. For m=2 there is only one edge so this is vacuous. Thus the change is exactly (m−1)c+d. Constant zero and one give the claimed invariants and bipartitions.

For even n with m≥3, choose any pair {i,j}, make i terminal with last sign tail and choose its predecessor distinct from j. The bits A_ij,G_ij are unconstrained by adjacency tests (not a consecutive pair), and can vary independently while the signed path remains valid. The terminal regauge swaps these two coordinates, so constancy of the change forces their coefficients equal. This works for every named pair. The even argument then reduces to Σ_path c, unchanged by the regauge. Adjacent transposition of the first two sites again forces all pair coefficients equal. The change is (m−1)c. At m=2 direct termination has both possible singleton difference masks in the two free pair coordinates, giving no invariant and B_tot as the linear bipartition. The displayed constant-change functions are all possible. For n odd the raw move-span dimension is m²−1; for n even it is m(m−1) minus the stated invariant dimension.

## Quotient warning and a literal odd cycle
A site permutation changes Σ_{i<j} A_ij by the parity of the permutation (flipping orientation comparisons for inversions), whereas G and u sums are unchanged. Thus every B-containing invariant switches its value under odd relabeling. It is not an ordinary unlabelled component barrier; the intrinsic U parity still grades the odd unlabelled blue graph as in S315. Likewise at even m a labelled linear bipartition need not survive merging ordinary site classes.

At even order6 (m=3), the actual *labelled* move graph contains a triangle. Encode the three A bits then the three G bits in lexicographic pair order, least significant first. The states 0→51→43→0 are joined by signed site orders [2,1,0] with sign bitmask1, [2,0,1] with sign bitmask2, [1,2,0] with sign bitmask2, where bit=1 selects head at that occurrence. These satisfy the actual directed path and final-tail condition. Therefore nonbipartiteness is not solely the absence of a linear coloring in this first odd-m even case.

## Finite component tests
Enumerate every chart, every signed site order, constrain its true path feasibility, apply the actual toggles/regauge and union consecutive charts. Exact results at m=2,3,4:
[{"m":2,"odd":0,"N":4,"edges":8,"rank":2,"components":1,"hist":{"4":1}},{"m":2,"odd":1,"N":16,"edges":32,"rank":3,"components":2,"hist":{"8":2}},{"m":3,"odd":0,"N":64,"edges":384,"rank":5,"components":2,"hist":{"32":2}},{"m":3,"odd":1,"N":512,"edges":3072,"rank":8,"components":2,"hist":{"256":2}},{"m":4,"odd":0,"N":4096,"edges":98304,"rank":12,"components":1,"hist":{"4096":1}}]
Odd m=4 additional full control: {"m":4,"odd":1,"N":65536,"edges":1572864,"components":2,"hist":{"32768":2}}.
Thus where the linear bank has codimension one, the small labeled graphs have exactly two equal components; where it has codimension zero, the tested graphs are connected. This motivates, but does not prove, that these are the complete connectivity invariants at all m. Rank alone never licenses this conclusion.

## Additional named endpoint result in this session
The [seven-site prescribed-endpoint counterexample](https://github.com/eliottcassidy2000/each-problem/commit/feac6c4e9faff13da2ad6c91b7db722fa914ee9d) answers Parmenides's separate-single-root max-closure question: both individual repeat maxima are two, but their simultaneous achievement with the same two endpoints is impossible. It complements S315's insistence that both half-cut endpoints be retained.

Historical roots: S314 exact mirror flux Gram, S303 actual fiber geometry and S296 noisy marked cards. Fermat's paired-carousel support repair and Abel's odd/even inertia ambiguity give related actual pinning versus quotient distinctions. The new span theorem concerns all possible literal blue moves, not an auxiliary single-arc graph and not black edge closure.

Open: general labeled blue component connectivity, full unlabelled black wiring, full A000568 enumeration, and Chan–Pak.
