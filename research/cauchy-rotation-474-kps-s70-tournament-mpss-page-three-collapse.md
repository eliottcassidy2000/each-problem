# S70 transfer 474: the tournament magnitude-path spectral sequence collapses by page three

Historical source [S70](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) proposes reachability homology as a more effective homology read of tournaments. In fact it is maximally coarse, and the finite-page obstruction is sharp.

## Primary source audit
- [Hepworth–Roff, The reachability homology of a directed graph, v3](https://arxiv.org/html/2312.01378v3), §4 and Remark 4.2: use normalized chains on the reachability preorder, filtered by the distance sum; for finite graphs the sequence converges to reachability homology. Its first page is magnitude homology and the second-page horizontal axis is ordinary path homology. The preorder skeleton forgets information needed for the spectral sequence (Remark 4.3).
- [Asao, Magnitude homology and Path homology](https://arxiv.org/abs/2201.08047), v3: the diagonal of the second page is reduced path homology in the reduced convention. These are not statements identifying all the pages.
- [Awan–Bernardi, Tutte Polynomials for Directed Graphs](https://arxiv.org/abs/1610.01839), v3: their B-polynomial is a coloring polynomial, not itself the adjacency-in-a-permutation Hamilton polynomial. The analogous deletion-contraction language does not establish a specialization.
- [Sazdanović–Yip, A categorification of the chromatic symmetric function](https://arxiv.org/abs/1506.03133): the construction categorifies the undirected graph's chromatic symmetric function. A tournament's underlying undirected graph is always K_n, so this unmodified invariant cannot record its orientation-dependent Hamilton count. No lifting of tournament edge contraction to GLMY follows from that categorification.

## Theorem
For every nonempty finite tournament, over any ground ring, its magnitude-path spectral sequence is concentrated in degree zero by E^3. In particular reduced E^3 is identically zero. The bound is sharp: C3 has nonzero H_1 on E^2.

Proof: choose a maximum-outdegree vertex v. Every vertex w is reachable from v by a directed path of length at most two. For otherwise w beats v and every outneighbor of v (none can point to w), contradicting maximality of the outdegree. Thus v is a directed king.

Let RC be the normalized, augmented reachability chain complex of tuples of consecutive reachable vertices, with alternating face boundary; tuples with consecutive repeats vanish. Its length filtration is the sum of successive directed distances. Prepend v to any tuple to define h, omitting the degenerate term if its first vertex already equals v. For the augmentation generator take h(1)=[v]. The standard alternating face cancellation gives ∂h+h∂=id. Prepending adds at most two to the length, so h raises filtration by at most two. This is a literal filtered contraction; it does not need strong connectivity or a choice of shortest path for every pair.

To see precisely why E^3 vanishes, a page-three representative x of filtration p satisfies ∂x∈F_(p−3). Then y=hx lies in F_(p+2), and x−∂y=h∂x∈F_(p−1). This is exactly the page-three boundary relation: y has filtration at most p+2 and ∂y∈F_p, while the residual is lower filtration and represents zero. Equivalently on E^r, any r>2 class is null by the same argument. The augmentation removes the sole degree-zero copy of the ground ring. This proof is also valid for finite semicomplete loopless digraphs with the same maximum-outdegree king argument (count distinct outneighbors).

For sharpness, orient C3 by 0→1→2→0. Its GLMY chain group Ω1 consists of the three arcs, while Ω2=0 because each length-two allowed path has a distinct forbidden shortcut face. Thus the 1-cycle z=(0,1)+(1,2)+(2,0) represents integral H1. In RC, prepend root 0:
 hz=(0,1,2)+(0,2,0),
with lengths two and three. Its boundary is z. Higher filtration is indispensable, as z was nonzero on E². Therefore the E²→E³ differential is genuinely needed.

## Incoming differential onto actual path homology
Index E² by (length ℓ, chain dimension k). The second differential goes (ℓ,k)→(ℓ−2,k−1). On the diagonal ℓ=k its outgoing target has ℓ<k and vanishes. Since E³ is reduced-acyclic, every positive-degree ordinary path homology class is the image of d₂ from (ℓ,k)=(k+2,k+1), where the target is (k,k). Thus the off-diagonal strip one unit above the diagonal surjects onto H_k on the nose over any coefficient ring. This gives an explicit necessary size condition on the bigraded invariant and a distinguished source of path homology death. It does not prove path homology itself vanishes, nor derive an H₃ good-vertex rule.

With the same explicit chain formula, if a nonempty induced subtournament A and its parent T have a common king v∈A, the quotient RC(T)/RC(A) with ambient distance filtration also has length-two contracting homotopy. Thus its filtered relative spectral sequence is zero by E³. This is a relative reachability statement, not an assertion on intrinsic-distance GLMY deletion maps.

## Connections
- [Relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753): a contraction needs to respect the named subcomplex before descending.
- [Zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9): identical terminal ranks do not determine intermediate maps.
- [H₁-dependent rank cap](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea): the source strip must be retained rather than inferring all behavior from a final rank.
- Peer [near-top derivative endpoint zeros](https://github.com/eliottcassidy2000/each-problem/commit/11b56e90a3360eec5e8a10fef11c8d51cfd9ac3c) is another narrow-band result where keeping the literal endpoint matters.

Open: classify the integral d₂ source strip and its kernels for anti-aligned cyclic shores in the ordinary repeated-vertex GLMY convention. The distinct-vertex historical convention is not automatically identified with this spectral sequence. No general Hamilton or Chan–Pak conjecture follows.
