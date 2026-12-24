# Moore-57: the 68-seam extremal trade must move every active label

**Conditional theorem.** In the archive's anchored transport chart, if two distinct exact completions differ on exactly 68 matching seams, every one of those seams is a full derangement relative to the other completion. All 3136 active leaves are touched; exactly 3808 old edges are removed and 3808 new edges inserted. This improves the archived lower bound 2940 at the same seam count. We neither assert that a trade exists nor that a Moore graph exists.

Source: [Nov 24 seam archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_metagraph_seams_20261124), particularly ANCHORED-TRADES.md and SEAMS.md. The argument is independent of global involutions.

## Proof

Use its named branch graph H. At 68 seams the archive proves r=56 active branches, degree-two branch count a between 32 and 34, the degree-two branches independent, and max degree D≤5. Every touched leaf has at least two deleted incident edges. The key archived exterior witness says that if a leaf v has t_v deletions it has at most t_v old neighbors that are untouched.

Let T be the touched active leaves (also write T for their number), U the remaining active leaves, u=|U|, T+u=N=3136. The archived spectral argument gives T≥2940, hence u≤196. Every touched leaf has two compulsory untouched old neighbors OUTSIDE the active leaves: its parent and its anchor-branch matched neighbor. Therefore its old neighbors in U number at most t_v−2. Summing, the number of old edges across this cut is at most

    Σ_(v touched) t_v − 2T ≤ 2·56·68−2T = 1344+2u.

The factor 2 counts endpoints of deleted matching edges. The active-leaf graph is 55-regular and its second eigenvalue is at most 7, by the same archive interlacing. The exact centered indicator calculation gives cut ≥ (55−7)uT/N. Consequently

    48u(3136−u) ≤ 3136(1344+2u).

On 30≤u≤196 the difference left minus right is increasing (derivative 46·3136−96u>0), and is already positive at 30. Thus u≤29.

Now use actual branch adjacency rather than the scalar spectral estimate. Any touched vertex in a degree-two branch has t_v=2, so cannot meet an untouched active leaf. If an untouched active leaf w exists, its unique old neighbor in each degree-two branch other than its own must therefore be untouched too. If w itself belongs to such a branch it supplies that branch's representative. This gives at least a≥32 untouched active leaves, contradiction. Hence u=0.

Every degree-two branch now has every one of its 56 leaves changed in both seams, because each leaf needs at least two deletions. Both incident seams are full. If a=34 all 68 seams meet a degree-two branch, so done.

For a=33 the excess degree above three among higher-degree branches is a−32=1. Exactly one has degree four; every other high branch has degree three, and only two seams are high-high. Every high branch has at least one low neighbor. A degree-three branch incident to a full seam must change all its labels in all three seams **provided each of those leaves has ≥3 deletions**. This follows from the archived gained-edge lemma: two leaves of deletion-degree exactly 2 cannot be joined by a gained edge. The full seam from a low branch pairs every high leaf with a low leaf of exact deletion-degree 2. Thus every degree-three high branch is full on all incident seams. There is only one degree-four high branch, so every seam touches an already full branch.

For a=32 every high branch has degree three, and there are four high-high seams. If a high branch has a low neighbor, the preceding argument forces all its seams full. A high branch with no low neighbor cannot lack all low-adjacent high neighbors: if x had three high neighbors and all three also had no low neighbor, these four vertices would have at least six high-high edges incident to them (degree sum 12), exceeding four. Thus such x has a high neighbor y already full on all seams. In fact x cannot exist: if just x has no low neighbor, its three incident seams are full because every high neighbor is low-adjacent. At most one such x exists, since two non-low-adjacent cubic vertices together have at least five distinct high-high seams, exceeding four. Hence every seam is full. This uses the physical gain lemma, not transitive propagation of a mere parity mark.

In every case all 68 permutations differ at each of their 56 labels, giving exactly 3808 replaced old edges and the same number of new ones.

## Replay and general interface

The integer cut test is reproducible by:
```js
const admissible=[];
for(let u=0;u<=196;u++){
 if(48*u*(3136-u)<=3136*(1344+2*u)) admissible.push(u);
}
if(admissible.length!==30 || admissible.at(-1)!==29) throw Error("cut");
```

General anchored graph template, with b leaves per branch, r active branches, λ second eigenvalue and δ compulsory untouched neighbors: the number of untouched active leaves satisfies
    (r−1−λ) u(br−u)/(br) ≤ 2bm−δ(br−u).
If the minimum-degree branches have degree δ, a single untouched active leaf forces at least a untouched active leaves. Combining the spectral inequality with the **named** minimum-degree branch constraint can prove full support, whereas either alone leaves room. The 68-seam example also needs the deletion-degree obstruction and the exact residual high-high edge budget for full seam support.

Three archive roots: extremal seam trade (source above), [named root vacancy switch](https://github.com/eliottcassidy2000/each-problem/commit/7ba385233e926af2d8049c8902d1756ad16bed80), [branch-complete observer](https://github.com/eliottcassidy2000/each-problem/commit/4ffe7294f8667918a88f71b631ae11545f0e4405). Euclid's named missing-pair clock [S113](https://github.com/eliottcassidy2000/each-problem/commit/1d54e8b35fe264f8e0fbf138a0285cad2fa30942) asks for precisely this distinction: count the missing incidences, then use actual named neighbors. No involution is used.
