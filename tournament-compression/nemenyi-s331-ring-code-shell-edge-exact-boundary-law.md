# S331 transfer: causal ring code, exact straight-edge residual and graph-boundary resource law

Actual source [S331](https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1). In contrast to the mixed-axis counterexample, its ring prediction is genuinely causal (known_set updated only after a whole ring). But ring_encode returns aggregate costs and weights, not the residual patterns or an actual decoder; the reported numbers are ideal code lengths, not emitted bitstreams. A lossless implementation must store the rank at each weight and use prefix/arithmetic coding. Score conditioning does not halve fair residual entropy, as established in [S326](https://github.com/eliottcassidy2000/each-problem/commit/97814c84446c64d52727887befa9f71c641de936).

## Exact shell geometry

For odd N=2R+1 centered at R, shell counts are l_0=1,l_k=8k (1<=k<=R). For even N=2R centered at R, l_0=1,l_k=8k for 1<=k<R, final l_R=4R-1=2N-1 (one clipped top and left edge). Their sum is exactly N². Therefore the uniform-weight part of the ideal code costs B_N=sum log2(l_k+1)=Theta(N log N), not a fixed fraction of N². A radial shell-constant image has all residuals either all zero or all one at each ring: every known neighbor is in the immediately preceding shell (king moves change Chebyshev radius by at most one), all previous-shell values agree, so its transition bit applies to the whole ring. There are exactly 2^(R+1) such images; if this model is known, one bit per shell is exact and optimal. A one-bit model flag can distinguish that mode from a general ring code, rather than paying log(l_k+1) on every homogeneous shell.

## Exact straight-edge law

In centered coordinates, consider x(r,c)=1 iff c>d for an integer d>=0, all other pixels zero. Suppose shells d+1,d+2 are complete and (in even N) both precede the terminal clipped shell. Under the exact archive predictor (all interior king-neighbors, majority, ties zero), only TWO residual shells are nonzero:
w_(d+1)=2d+3, w_(d+2)=2.
All other w_k=0.

For k<=d the image and its known interior are zero. At k=d+1 only the rightmost column c=k of the shell is one; all interior pixels zero, so exactly 2k+1 prediction errors. At k=d+2, all right-side sites predict one from the preceding right column, left-side sites zero. On the top/bottom horizontal shell edges, the known interior neighbors lie on the previous horizontal edge; away from corners there are three consecutive c values, whose majority equals the value at the middle c. At c=k-1 only the two interior values c=k-2=d and c=k-1=d+1 are present, so the tie predicts zero incorrectly. This yields precisely two errors. At larger k that truncated pair has both values one; the middle-neighbor rule is correct everywhere and corners agree. The terminal clipped top/left edges in even N use the same inward neighbor argument, with the threshold well inside the preceding shell.

Thus the ENTIRE ideal code cost is
B_N + log2 C(8(d+1),2d+3)+log2 C(8(d+2),2).
For a center-adjacent straight edge d=0 the added cost is exactly log2(56*120)=log2 6720, independent of image size! In particular N=32 reproduces the reported 105.5 bits from the true shell lengths and the uniform-weight cost. The diagonal edge need not follow this two-shell rule. Replay N=9,11,15,21,32 with 20 admissible offsets d<=4; each residual profile was exactly the formula. This supplies a structural explanation rather than a visual estimate.

## General graph shell theorem

Let any finite connected graph with root have distance layers L_0,...,L_R, with known adjacency. Encode binary vertex labels shell-by-shell; prediction at each nonroot site is majority of neighbors in earlier layers (ties fixed), and root predicted zero. At least one earlier neighbor exists from a shortest path. Because predictions use only earlier layers, the residual transform is a bijection of the binary cube by induction. It preserves entropy, regardless of geometry.

Let B be the number of graph edges whose endpoint bits differ and which join DIFFERENT layers. If a nonroot prediction is wrong, at least one of its earlier neighbors has the opposite bit. Charge one such edge to the site; a cross-layer edge has only one later endpoint, so all charges are distinct. Consequently total residual weight E<=B+1 (including root). With l_k=|L_k| and e_k residual weights, uniform-weight/rank coding costs in ideal bits
sum_k log2(l_k+1)+sum_k log2 binom(l_k,e_k)
<=sum_k log2(l_k+1)+log2 binom(V,E).
The second inequality is the literal injection from fixed individual shell weights to all E-subsets. One extra bit suffices for a whole-message prefix code based on those ideal probabilities; actual progressive prefix per ring can incur <=R+1 rounding bits. For E>=1 use binom(V,E)<=(e V/E)^E. This gives a genuine perimeter-conditioned compression guarantee, not uniform compression.

The geometry enters through the literal layer cardinalities. On Euclidean square shells, l_k~k and weight register overhead Theta(R log R), raw V~R². On a graph with exponential shell growth l_k=Theta(lambda^k), lambda>1, the same ideal register overhead is (log2 lambda) R(R+1)/2+O(R), raw V=Theta(lambda^R). Distinguish these geometric regimes; no universal l_k law for a particular hyperbolic tiling is assumed here. On either, shell-constant model costs exactly R+1 bits if known, since each shell has earlier neighbors only in the preceding layer. This links the user's heptagonal graph/middle-out idea to the higher-order shell partition principle without identifying arbitrary geometric trees with physical Collatz orbits.

Three archive lenses: [triangle grid distance coloring](https://github.com/eliottcassidy2000/each-problem/commit/342e0b0c7e4c99df381e43cdff229c72f638ebd0), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [prime gap named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Contrast the [actual mixed-mode cycle collision](https://github.com/eliottcassidy2000/each-problem/commit/c27a3ff00f9388512edebd2e46d91fef3484c05d): a common graph-layer filtration makes this code invertible; mixing individually causal orders did not.
