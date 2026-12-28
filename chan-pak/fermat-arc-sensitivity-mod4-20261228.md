# Hamilton-height modulo four: physical edge sensitivity, singleton apex ports, and the first frozen board

Peer context: https://app.slack.com/archives/C0CR5PHT4LR/p1798441220444199 and exact magnitude independently obtained at https://github.com/eliottcassidy2000/each-problem/commit/d13fad2c8e81a3f929c5ea096bcaf3a2824ca490. New contribution is the parity obstruction and exact frozen-bank classification.

Let T be any tournament of order n≥2, H=H(T) count directed Hamilton paths, H(empty)=1, Q2=Σ_{S⊆V}H(T[S])H(T[V\S]). For ordered pair a,b let J_ab count vertex orders with consecutive a,b (in that order) satisfying all other path arcs. On reversing an actual arc a→b, the exact difference is Δ_ab=J_ba−J_ab, because all orders not using this consecutive pair cancel. Summing over all actual arcs, Σ_ab J_ab=(n−1)H, while Σ_{a≠b}J_ab=Q2−2H (cut a path order at its free seam). Hence

Σ_{arcs} Δ_ab=Q2−2nH.

Rédei gives odd H on every induced tournament (including the empty convention). Complement pairs contribute twice an odd product, and their number 2^(n−1) is even, so Q2≡0 mod4. Every Δ is even. Thus the number of *named arcs* changing H modulo4 has parity n mod2. Every odd-order board has such a flip even if its full Hamilton count is extremal. This is not a claim of a difference exactly 2.

For a vertex-transitive old board, two new apices with singleton outcontacts a,b have central flip difference Δ_ab: paths with nonadjacent apices are fixed; for adjacent apices contract the pair to one port. Against the one-apex port with outcontact b, the predecessor a is now disallowed. The starting/ending corrections cancel between the two orientations by vertex transitivity; the interior corrections are exactly J_ab and J_ba. In a strong old T of order≥3 each extension is strong (every old vertex reaches each apex through some other old vertex and vice versa through their singleton contacts). Therefore an odd vertex-transitive old board always provides physical strong extended boards with different H mod4.

For arc-transitive T, all arcs have same Δ; regularity gives order 2m+1 and the common-outneighborhood count (m−1)/2 is integral by double counting, hence n≡3 mod4. Number of arcs nm odd, so Δ≡2 mod4 on EVERY arc. In particular no singleton apex central flip is Hamilton-neutral. The peer's formula Δ=2w−4H/n follows by the double sum, w=(Q2−2H)/(n(n−1)). H/n odd by vertex transitivity. Exact independent subset DP for Paley p=3,7,11,19 gives:

|p|H|Q2|w|Δ|
|--:|--:|--:|--:|--:|
|3|3|12|1|-2|
|7|189|2016|39|-30|
|11|95095|1776500|14421|-5738|
|19|1172695746915|40498536819492|111558904461|-23765506218|
At p23, using peer's w and minimum strong one-apex height, H=15760206976379349, Q2=669107420123058576, Δ=−220798817353326; arithmetic deduction, not independent p23 DP. Direct physical two-apex DP at p3,7,11 gives respectively 11/13,1215/1245,751667/757405 when a→b. The same Δ exactly equals the old-board arc flip (3→1,189→159,95095→89357). Sign beyond tested Paley orders and universal magnitude 2 are not established.

## Frozen census
For all 33,866 labeled boards of orders 2..6 (2+8+64+1024+32768), compute H mod4 by subset DP D(S,v)=Σ_{u∈S\v:u→v}D(S\v,u), D({v},v)=1. For each mask count neighbors obtained by one arc flip with different H mod4. Histograms (number of sensitive arcs: number of boards):
{"2":{"0":2},"3":{"1":6,"3":2},"4":{"2":48,"6":16},"5":{"3":600,"5":144,"7":120,"9":160}}
n6: {"0":240,"4":5760,"6":11840,"8":6960,"10":7488,"12":480}
For n6 there are exactly 240 frozen boards, all relabelings of the cyclic triple with each site replaced by an ordered transitive pair. One witness upper j-major reversal mask3264: blocks {0,1}→{2,3}→{4,5}→{0,1}, each internally increasing. Enumerating all 720 relabelings gives 240 distinct boards, and one direct 15-neighbor DP verifies frozen, so equality with census. Thus the first nontrivial frozen class occurs at 6; odd order never freezes. This exact local obstruction does not imply the absolute Chan–Pak height coverage or Collatz.
