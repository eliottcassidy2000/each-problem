# S660: exact score-prescribed single-card reattachment kernel

The [actual S660 paired deleted-score study](https://github.com/eliottcassidy2000/math/commit/b1566ea7f1e535bbf485655995a292c9cb7bd47a) distinguishes all checked tournaments through six vertices by the FULL deck paired with deleted score. We separate a weaker inverse problem: a SINGLE named card plus missing outdegree and parent score histogram. This is an exact finite extension channel, and it can remain ambiguous even in H. The full paired deck may still resolve it.

## Count by score strata
Let card C have m=n-1 vertices, score-class sizes b_j (# card vertices with outdegree j), target parent histogram a_j for j=0,...,n-1, and new root's prescribed outdegree d. Put b_(n-1)=0. For each j let y_j count card vertices of card score j that beat the new root, thus gaining one in parent score. Then
```
a_j - 1[j=d] = b_j-y_j+y_(j-1), y_-1=0,
y_j = sum_{i<=j} (b_i-a_i+1[i=d]).
```
These are necessary, and sufficient when the y_j are integers in [0,b_j] and sum y_j=m-d (also require the histograms have the intended sizes). Select arbitrary y_j named sites of each score class to beat the root; all other sites lose to it. This constructs exactly the desired parent histogram and root score. The number of labeled reattachments is
```
prod_j binom(b_j,y_j).
```
Root-preserving isomorphisms correspond exactly to Aut(C)-orbits of these chosen subsets. For each automorphism g, each whole g-cycle must be either in or out of the chosen subset. All its vertices have a common card degree. Hence the exact rooted extension-class count is
```
(1/|Aut(C)|) sum_g prod_j [z^y_j] prod_{cycles O of g in class j}(1+z^|O|).
```
No naive division by automorphism group size is used. If every y_j is zero or b_j, the named extension is unique; otherwise score constraints leave a literal subset-choice bank. Also parent and child c3 totals are already determined by their respective score histograms through c3(T)=binom(n,3)-sum_v binom(outdeg(v),2), so the scalar c3 loss adds no information to this channel.

## First H ambiguity at order five
Use zero-based sites and out-neighbor masks for the four-site card:
```
C = [8,1,3,6].
```
The card score histogram has two of degree1 and two of degree2. Prescribe root outdegree2 and parent sorted scores (1,2,2,2,3). The formula forces y_1=y_2=1; four possible labeled attachments. The root's out-neighbor masks 5,6,9,10 have H values 15,11,11,13 respectively. In particular the explicit two parent masks
```
[8,17,3,22,5]  H=15
[24,1,3,22,6]  H=11
```
have the SAME literal root-deleted card, same root score and complete parent score histogram (thus same c3 loss) but different H. Their deletion is not claimed to give identical FULL decks. Exhaustively enumerating all labeled cards and all new-root arc choices at parent sizes 3,4 finds no H ambiguity under this register; the size-five example is first. All four exact H values were independently replayed by subset-ending dynamic programming.

Three lenses: [fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [named marked-path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [S659 full-support polynomial](https://github.com/eliottcassidy2000/each-problem/commit/38fb6e56038dcdacca598000718dff6187a27e0e). The actual missing mark for one card is the allocation of y_j within score classes, not its histogram, and this is distinct from the source's global paired-deck reconstruction question.
