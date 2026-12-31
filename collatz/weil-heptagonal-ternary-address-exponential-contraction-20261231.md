# The Collatz ternary address is an exact isometry, but parent descent requires exponential metric distortion

Dec 31, 2026. Inspired by the user's six pentagon screenshots and Lagrange's independent exact [reconstruction certificate](https://github.com/eliottcassidy2000/each-problem/blob/736abff264f998931c027eb2bbc53dccd179b945/pentagon-dissection/contractible-four-sets-exact-reconstruction.py): 13 strokes add 15 edges and 5 vertices to 11 initial groups, resulting in a planar complex with V−E+F=1. The actual connectivity certificate is distinct from the metric contraction after collapse.

## 1. Exact ternary isometry on a named odd inverse fiber

Write U(x)=(3x+1)/2^{v₂(3x+1)} for positive odd x, so U(1)=1. For an odd integer m not divisible by 3 let a=2 if m≡1 mod3, a=1 if m≡2 mod3. Its full odd inverse fiber is

    x_j=(2^a m 4^j−1)/3,  j≥0.

All x_j are positive odd, U(x_j)=m and the valuation is exactly a+2j. For j≠k, LTE (or the binomial theorem applied successively to powers of 4) gives

    v₃(x_j−x_k)=v₃((4^{j−k}−1)/3)=v₃(j−k),

where negative differences are handled by interchanging j,k. In detail v₃(4^u−1)=1+v₃(u). Thus j→x_j is an isometry for the 3-adic metric and extends uniquely to a bijective isometry Z₃→Z₃: for each s its reduction modulo 3^s is injective and hence surjective, and reductions commute with refinement.

Every block of 3^s consecutive exponents j gives each residue mod 3^s exactly once. At the coarsest ternary digit precisely one of any three consecutive children is a multiple of 3 (has no odd inverse predecessor), and the other two are units. The theorem is rooted, not a stationarity or averaging assertion. It does not require independence and does not imply that every integer reaches 1.

The same fiber has a striking mixed-prime law: for any dyadic precision b and any ternary precision s, choose a block of 3^s consecutive j with a+2j≥b throughout. All resulting x_j satisfy x_j≡−3^{-1} mod 2^b, but every residue modulo 3^s is attained. So a fully resolved ternary chart can still leave the dyadic register completely locked. On the root m=1 all of this occurs at odd inverse depth one, although x_j=(4^{j+1}−1)/3 has only O(log X) members ≤X. Full residue coverage is very far from physical density one.

## 2. An actual infinite rooted mixed tree inside ordinary Collatz

At each non-root unit odd m keep j=0,1,2. At root 1 replace j=0 (the self-loop) by j=3, which has the same ternary residue as j=0. Attach the one child divisible by 3 as a leaf and recurse at the other two. This produces exactly the abstract rooted full binary tree with one terminal leaf attached at each internal vertex. To prove injectivity, every chosen child has deterministic odd parent m; if two paths collide, their forward sequences agree until the root. Since 1 is excluded from the child bank, their lengths and all labels must agree. At level h of the continuing tree there are exactly 2^h distinct positive odd unit integers in the basin, with one terminal odd multiple of 3 per unit node. In the ordinary shortcut inverse graph each such terminal leaf has an infinite unary doubling ray, not a further odd branch. This is literal arithmetic, unlike a random branching model.

The lane using only continuing children is a rooted binary tree (root degree two and all other vertices degree three). Any such tree is isomorphic, with a chosen root edge removed, to a component of the universal covering graph of the cubic 1-skeleton of the regular hyperbolic {7,3} tiling. Indeed the simply connected covering graph of a connected 3-regular graph is the 3-regular infinite tree; deleting one edge gives two rooted binary trees. The underlying tiling is not itself a tree: the seven-edge facial circuits reappear under projection. It is the *graph* universal cover, not the universal cover of the filled hyperbolic tessellation, that is used. One can split a trivalent fork for each attached terminal leaf if desired, but the bare mixed tree is not isomorphic to the cubic graph because its internal non-root degree is four. These distinctions match the archive's marked 5–6–7 Moore register.

## 3. Exact Banach lift, with a sharp necessary distortion

Use the shortcut C(n)=n/2 if even, (3n+1)/2 if odd; modify C(1)=1. Let B be its actual basin of 1. Its connected functional graph rooted at 1 (remove the self-loop) is a tree: each vertex has one parent, finite first-hit depth h, and following the parent strictly reduces h. Every vertex has at most two children since the only possible inverse branches are 2m and (2m−1)/3 when integral and odd. Thus B embeds as a rooted subtree of the graph universal cover above. The assertion B=N is exactly Collatz.

For arbitrary R>1 put length R^{h−1} on every edge from level h≥1 to h−1. In the resulting vertex path metric the parent map has Lipschitz constant at most 1/R, by mapping each edge to an edge R times shorter or collapsing the first edge. Distinct vertices have distance ≥1, so the metric is complete. This gives a genuine Banach contraction on the actual basin, and extends to the whole positive domain iff Collatz is true (the reverse follows from uniform discreteness and Banach convergence to the fixed root). The latter equivalence is already explicitly noted in archive THM-4471; here we identify the graph metric and its geometric distortion.

More strongly, suppose d is *any* metric on B that satisfies d(Cx,Cy)≤q d(x,y), 0<q<1, and the distance from 1 to all other points is at least η>0. Then for h(x)≥1,

    d(x,1) ≥ η q^{−(h(x)−1)}.

This follows by applying h−1 parent steps and comparing the distance of the last nonroot point. The geometric edge construction attains the exponential rate, since its root distance is (R^h−1)/(R−1). In particular no metric quasi-isometric to unweighted tree distance can turn the parent map on an unbounded rooted tree into a strict Banach contraction. The inverse powers of two alone supply unbounded depth in B. Hyperbolic graph depth in the universal cover is linear, whereas a uniformly discrete strict metric necessarily has exponential radial distortion. A topological contraction of a finite planar tree is therefore not an arithmetic contraction at a uniformly controlled scale.

Completeness by itself is insufficient: on {0}∪{2^{−j}:j≥0} with the Euclidean metric, x→x/2 is a strict contraction toward 0 but no positive point reaches it in finitely many steps. Uniform isolation of the root is the essential extra property. The weighted inverse-tree metric assumes finite depths; it cannot serve as a noncircular proof of coverage. To obtain a sufficient certificate independent of known hitting times, seek a directly computed integer-valued proper rank H on all positive states with H(1)=0 and H(Cx)<H(x) for x≠1, or an independently proven uniformly root-isolated contracting metric. The 3-adic isometry identifies coherent addresses but cannot supply that inequality by itself.

## Checks and provenance

Exact BigInt replay: 757,911 tests of bijectivity and ternary valuation on odd unit roots m≤99, s=1..7. The replay enumerates x_j modulo 3^s using powers mod 3^{s+1}; for each k=0..s−1 it checks v₃(x_{j+3^k}−x_j)=k wherever both indices lie in the block. The twelve-level actual odd inverse tree was checked for positive integer labels, no repeats, U(x)=m, valuation a+2j (root exception e=8), and unit/terminal split. 4,095 internal nodes, 4,095 terminal children, 4,096 frontier units, 12,286 total labels, largest frontier label 1,106,193,406,531,349.

Archive:
- [THM-4471 fixed-point audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d): the successor and 3n−1 controls, discrete-metric equivalence. Our metric is an explicit tree realization, not a new proof of that equivalence.
- [Named 5–6–7 Moore register](https://github.com/eliottcassidy2000/math/commit/b92352559195553943685674fb126a3cf770cc15): the heptagon register distinguishes named paths from aggregate scores. Here the seven facial cycles are precisely what the graph universal cover forgets.
- [Uniform ternary cylinder exponent](https://github.com/eliottcassidy2000/math/commit/c5ecce131d306baf5619503e63ff3fe725aedcc8): averaged stationary law nearly uniform. The exact fiber isometry is different: fixed m, every consecutive exponent block, but not density or coverage.

The general Collatz conjecture remains open. The useful new bridge is the exact rooted ternary register plus a quantitative exponential lower bound on any candidate Banach metric.
