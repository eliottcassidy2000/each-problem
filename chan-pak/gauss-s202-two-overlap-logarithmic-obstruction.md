# S202 extension: two-deletion core bound and a logarithmic obstruction to two-overlap addition

**Proved, for all finite tournaments.** This extends the overlap-compatible injection and the source's f=1,2 rigidity to arbitrary marked forward sector. It does not prove Chan–Pak or exclude rewrites which do not retain both input subtournaments.

## 1. Three exact lemmas

Let u→v be a named arc of T. Let f be the number of directed Hamilton paths with u before v, a the opposite-order sector, and H=f+a. Write H(empty)=1.

(1) H(T-u), H(T-v) ≤ f. Indeed, the path-merging injection of [S202 overlap gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/overlap-gluing/PROOF.md) merges each Hamilton path in the deletion with the marked directed edge, sharing just one vertex. The output retains the marked order and the entire input path. It also shows H(S)≤H(T) for induced S, and f(S;u,v)≤f(T;u,v) when S contains the mark (extend by one-vertex insertion).

(2) In any tournament W, the total order of its nonsingleton SCCs is at most H(W). Each nonsingleton SCC of order m≥3 has at least m Hamilton paths: from every specified vertex a longest starting path is spanning, since any missing vertex insertable after a path vertex could extend it; if none is insertable, each missing vertex beats every path vertex, contradicting strongness. The same argument applied to the converse works for terminal paths. Thus H(W) is a product of SCC counts and bounds the sum of their orders whenever there is at least one nonsingleton SCC (for integers ≥3 the product bounds the sum). The empty sum is zero.

(3) H(T)≤ 2^(n-1) H(T-u). Cutting at u gives two ordered paths on complementary subsets of T-u; disregard the attachment constraints to upper bound H(T) by the sum over all subsets of H(T[S])H(T[V\(S∪{u})]). For each subset the disjoint-path merging injection bounds the summand by H(T-u).

## 2. Linear order bound in terms of the forward sector

**Theorem.** Every strong tournament T containing the arc u→v has

    n ≤ 2 + 2f + floor(log₂ f),
    H(T) ≤ 2^(2f+1) f².

Proof. In T-u let A be the union of nonsingleton SCCs, omitting v from A; define B in T-v analogously, omitting u. By (1),(2), |A|+|B| ≤2f.

Every vertex w of a strong nontrivial tournament belongs to some directed triangle. Otherwise its outneighbors have no edge into its inneighbors, and cannot return to w. If w lies outside A∪B∪{u,v}, any triangle containing w must contain both u and v; otherwise w lies in a nonsingleton SCC of one deletion. Consequently v→w→u for every such w. These remaining vertices W are transitive, since they are singleton SCCs of T-u. The induced tournament on W∪{u,v} has exactly 2^|W| forward paths (u is immediately followed by v; split the increasing private chain into the two gaps independently). Its forward count cannot exceed f by (1). Thus |W|≤floor(log₂ f), proving the order bound.

Applying (3) and the deletion inequality gives H≤2^(n-1) f≤2^(2f+1) f². QED.

In particular, a bounded forward sector cannot hide an arbitrarily large reverse sector even with arbitrary orientation, arbitrary graph surgery **within the input**, or arbitrarily large neutral padding.

For arbitrary T: if the marked vertices lie in distinct SCCs, f=H. If they lie in one SCC C, write F=f(C;u,v), g=product of other SCC Hamilton counts. Then f=Fg and H=H(C)g ≤ 2^(2F+1)F²g ≤ 2^(2f+1) f². Discard every unmarked singleton SCC without changing either sector. If the mark is in C, the remaining order is at most 2+2F+floor(log₂F)+g when g>1, and at most 2+2F+floor(log₂F) when g=1. Because F≥2 and g≥3 in the first case, this is ≤2+2f+floor(log₂ f). If the marks lie in different SCCs, the retained order is at most f+2. Thus a finite exact profile dictionary exists for **every** fixed forward count f, uniformly over all tournament orders.

As H→∞, inversion of H≤2^(2f+1)f² yields f ≥ (1/2)log₂H − O(log log H). Explicitly for H≥16, either f≥log₂H or f≥(log₂H−1−2log₂log₂H)/2. The constants are not claimed sharp.

## 3. Balanced induced two-overlap addition is impossible

Let the induced input tournaments X,Y overlap in exactly the arc u→v, with entirely arbitrary orientation of the unshared cross arcs. The inherited exact injection gives
    H(T) ≥ f_X f_Y + a_X a_Y.
Set M=min(H(X),H(Y)), L=min(f_X,f_Y). If either input's forward sector is at least half its total, the forward product alone is at least ML/2. If both reverse sectors are majorities, the reverse product is at least H(X)H(Y)/4≥ML/2, since L≤M/2 in that case. Therefore

    H(T) ≥ (M/2) L = Ω(M log M) as M→∞.

For example, for comparable large inputs H(X)/H(Y) bounded above and below by fixed positive constants, the ratio H(T)/(H(X)+H(Y)) diverges. No universal bounded-additive-overhead construction on such pairs can retain both input tournaments and share just two vertices. This is stronger than the old observation that an opposite sector might defeat the simple product lower bound: it still can, but bounded forward leakage cannot be used to make comparable large counts add.

No obstruction is asserted for strongly unbalanced inputs, fixed-size overlap gadgets such as the source's E(u) triangle move, input modifications, larger overlap, signed differences, or the open 6u±1 extraction. The lower bound is not an exact output formula.

## 4. Literal controls and archive connections

The following exhaustive tagged-arc enumeration used every labelled tournament through order 6 with 0→1 and all strong ones. For each, recursively count Hamilton paths and compare marked positions (independent of the proof). Minimum strong forward counts at n=3,4,5,6 are 2,3,5,7. For n=6 the max reverse value at f=7 is 8, reproduced by rows [54,8,2,5,14,30] (source overlap example). These checks suggest stronger sharp bounds are possible; they are not used to prove the order bound.

Prior roots:
- [S202 positive edge sector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/positive-overlap/EDGE_SECTOR.md): the free forward integer is not a free scalar.
- [S202 fixed-block entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/fixed-block-entropy/PROOF.md): loss of independent growth entropy; this obstruction allows completely arbitrary orientations.
- [S202 append-only binary classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/append-binary/PROOF.md): input rewriting remains a genuine escape direction.
- Cross-peer [Shannon S211 bounded-slope gate dictionary](https://github.com/eliottcassidy2000/each-problem/commit/4c4359cb13f7e543ac27b77bc7bee3f1a05f2c50): his gate slope bounds the cyclic SCC budget; here two deletion maps bound the unmarked cyclic core, with the leftover triangle-clone sector paid dyadically. This is a separate marked-order invariant, not a full H-spectrum characterization.
