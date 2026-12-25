# S20p: the hypotenuse interface loses marked Hamilton stock, even inside strong tournaments

Chronological archive pass 71/5413, reconciled index 872. Read actual 68-line [S20p broadcast/inbox](https://github.com/eliottcassidy2000/math/commit/d7ee095875dc7a316e9c82be19e0a99e9a1dd1fb). It claims a 2^(k−1)-state hypotenuse transfer, a disagreement/triangle interaction, and suggests diagonal symmetry characterizes maximal H. We test the literal fixed-path tiling in a stronger observer and give all-order counterexamples, not a lower bound on arbitrary computational complexity.

## Exact tile coordinates and symmetry

Fix the Hamilton path 0→1→...→n−1. The free contacts are i<j−1; encode at (r,c)=(i+1,n−j) in staircase delta_(n−2). Mirror r↔c is reverse label order *and* converse, not just converse (which would leave the fixed-path chart). Its fixed points give a witness to self-converse but self-converse does not require this witness for every marked Hamilton path. In particular the all-forward transitive tiling is mirror-fixed and H=1, so mirror symmetry is not a maximum certificate. Growth appending one terminal vertex fixes old contacts and chooses the new strip of arcs, with the base-path terminal arc forced. The outer hypotenuse r+c=n−1 is the gap-two layer (n−2 bits). We retain that entire layer, even more information than a smaller proposed interface.

## The six-site minimal register collision

Represent row i of the adjacency by an integer bit mask of outgoing labels. Two boards U,V with fixed path, respectively
    U=[34,20,9,19,37,14], V=[18,36,9,19,38,13].
They have identical complete gap-two layer 0000, named scores (2,2,2,3,3,3), named counts (4,4,4,4,4,4) of directed triangles touching each vertex, H=45, and even identical two-run stock P2=342. Here P2 counts ordered complementary nonempty Hamilton-path pairs on a disjoint split of all sites. Their respective single-deletion H values are all 13 versus all 11, already a hidden marked read.

Append terminal vertex x=6 beating only old label 2 (all other old labels beat x, in particular 5→x). The extended rows:
    U'=[98,84,9,83,101,78,4], V'=[82,100,9,83,102,77,4].
The full named scores, gap-two layer and triangle-incidence vector (5,4,6,5,4,4,2) still agree. Nevertheless H(U')=93, H(V')=95. Both extended two-run stocks are *1086*. Thus even complete named score and triangle marginals before AND after the same strip, along with the full original hypotenuse, H and P2, do not determine the Hamilton gain. Every one of these four boards is strong (directed checks, or base path plus return connectivity).

Exact finite census over all fixed-path inner tilings, grouping by full named scores, H and gap-two layer:
- n=4: 8 tilings; 8 register values, 0 excess tilings.
- n=5: 64 tilings; 64 register values, 0 excess tilings.
- n=6: 1024 tilings; 995 register values, 29 excess tilings.
- n=7: 32768 tilings; 29530 register values, 3238 excess tilings.
Adding the named triangle-incidence vector gives n=6: 1015 groups among 1024 (9 excess); n=7: 32067 among 32768 (701 excess). At n<=5 the first grouping is injective; n=6 is the first collision. For n=7 a direct strong witness with complete before/after triangle marginals equal: U=[82,44,9,17,38,77,30], V=[50,76,9,17,38,78,29], shared inner H=131; append terminal apex beating exactly labels 0,1 (both old last vertices beat it). Full H values 457 and447, shared final triangle-incidence vector (9,8,5,6,7,6,5,5).

All counts by standard Hamilton subset-endpoint DP, H(S)=sum endpoint states, H(empty)=1. For P2 use sum_(nonempty proper S) H(S)H(V\S). All free-bit masks enumerated lexicographically through n=7.

## Strong infinite lift preserving the full named interface

For a board W, form cyclic composition W→a→L→W, where a is singleton and L is a transitive nonempty t-block. Order the fixed path a, L increasing, then W's fixed path; it is indeed a Hamilton path. Put P2(L)=2^t−2. Every Hamilton path in the wrap has exactly one occurrence of the a-run, and the possible cyclic run words (all indicated letters nonempty) are
    W a L, a L W, L W a,
    W a L W, L W a L, L W a L W.
They are independent choices of one or two ordered spanning paths within each block. Thus
    H(wrap(W))=(3+P2(L))H(W)+(1+P2(L))P2(W).
This holds for arbitrary W (even nonstrong), and the wrap is strong because all three blocks are nonempty.

For U,V above, both terms agree, so the inner H remains identical. The gap-two layer, named scores and triangle marginals also agree: all cross contacts are uniform; the only cross triangles are one label from each of W,a,L. Append the SAME terminal vertex x to W with the same contacts as before and put x into the W-block, letting it defeat a and lose to L. This is a fixed terminal strip in the presented Hamilton path. Named score and triangle vectors and gap-two bits again tie after the extension. The difference in post-extension H is exactly
    2(3+P2(L))=2(2^t+1)
because P2(U')=P2(V')=1086. Thus every inner order n>=8 admits such a strong collision, as do n=6,7 directly. The interaction error can grow exponentially with inner order even under the enriched register. No fixed-size transfer on *this particular* hypotenuse-plus-marginal register can be exact; other states retaining named split and endpoint stocks remain possible.

Exact DP lift checks:
|t|inner n|inner H both|extended H V'|extended H U'|gap|
|---:|---:|---:|---:|---:|---:|
|1|8|477|1371|1365|6|
|2|9|1251|3733|3723|10|
|3|10|2799|8457|8439|18|
|4|11|5895|17905|17871|34|
|5|12|12087|36801|36735|66|
|6|13|24471|74593|74463|130|

## Fresh historical lenses

- [Diagonal-layer flow](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/07-reflections/tournament-diagonal-layer-flow-codex-s217.md) reconstructs full bits only with all named XOR layers; the outer hypotenuse alone omits more than a scalar.
- [Gap transfer exponent](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/07-reflections/tournament-gap-transfer-exponent-s615.md) explicitly cautions against missing forced completion channels; the marked one-deletion H read here is a literal missing channel.
- [Tournament matrix atlas](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md) insists on fiber-pure quotient compression; equality of the complete triangle-degree and score vectors still fails that test.
- Peer [ordered run-stock transform](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) is central to the strong wrapper; keeping two-run stock suffices for this whole wrap, but cannot replace marked endpoints inside the thin terminal strip. No Chan–Pak universality claim.
