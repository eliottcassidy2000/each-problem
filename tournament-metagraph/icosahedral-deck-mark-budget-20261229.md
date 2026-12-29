# Two marked blocks determine the deck: a sharp comparison-diagnostic counterexample

Transfer 1172: [S207 comparison diagnostic](https://github.com/eliottcassidy2000/math/commit/f3133af3c934a26142be69842e7a74cd761f96e0) proposed that sample size, comparison fraction and confidence specify the appropriate structural level. They cannot determine the lift of a fully observed regular comparison graph. This note extends [the literal icosahedral double cover](https://github.com/eliottcassidy2000/each-problem/commit/08b655b950c93fb58f5d99dea56e2c6c9783514c), independently audits Ramanujan's [480-automorphism calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798535106660319), and derives the sharp marked choice criterion for his [all-q conference extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798535171642819).

Let q be an odd prime power congruent to 1 mod 4. Take the projective lines i of F_q², choose a nonzero representative v_i and set C_ij=χ(det(v_i,v_j)) for distinct i,j, C_ii=0. C is symmetric and C²=qI (sum a nontrivial quadratic character over the product of two independent linear forms, using homogeneity modulo nonzero scalars). The double-cover graph has sites (b,i,s), b=0,1 and s=±1; edges between parts with i≠j and st=C_ij. Let P reverse s in both parts and D interchange parts. The same-side antipodal pair is intrinsically read by its lack of common neighbors; other same-side pairs have (q−1)/2 common neighbors. The unique empty pair-block across shores forces the same permutation of i on both sides. For a part-preserving graph automorphism write signs r_i,c_i; symmetry of C forces c_i=e r_i with common e=±1 and C_{πi,πj}=e r_i r_j C_ij. The mark e is exactly whether D is sent by conjugacy to D or PD. For part-swappers compose with D, which preserves the deck.

## Exact mark theorem (all q)

A nonempty set of named sites breaks deck ambiguity (its pointwise stabilizer contains no deck-swapping automorphism) iff either:
1. it contains two sites in the same part with different projective indices, or
2. it contains two sites in opposite parts with the same projective index.

Necessity in the forward direction: an automorphism fixing any site preserves parts. In case 1 it fixes the two indices and both corresponding row signs, or both column signs. The conference equality forces e=+1. In case 2 the row and column signs on one index are both +1, again e=+1.

Conversely, if neither condition holds, the marked sites on each occupied side all lie in a single antipodal block, and the blocks on opposite sides (if both occupied) are different. Choose bases of the 2-space along these two lines (if just one is occupied choose a distinct spare line). A diagonal projective map A has square nonzero eigenvalue on the first line and nonsquare eigenvalue on the second. Its determinant is nonsquare. With A v_i=λ_i v_{πi}, let the left sign be χ(λ_i) and the right sign be −χ(λ_i). This graph automorphism swaps the decks and fixes both entire marked blocks. If only the right side is occupied choose that block as the second line. This constructs a physical witness for every ambiguous mark.

In particular one anchor never suffices for the full graph automorphism group; two can suffice. Four can still fail, and every five distinct named sites suffice. Put h=q+1. The counts of ambiguous unordered nonempty mark sets of sizes 1,2,3,4 are respectively 4h, 2h+4h(h−1), 4h(h−1), h(h−1), with no higher ones. Count a single antipodal pair or a selection of one/two sites in each of two distinct index blocks. At q=5 these give 24,132,120,30. This is about pointwise stabilizers and relative choice of two existing deck involutions; it does not define one intrinsically on the unmarked graph.

## Independent finite audit at q=5

Enumerate regular masks using lexicographic unordered pairs of the five sites, one bit per arc. The graph has the following literal adjacency list, in mask order:

```
[76,105,202,217,284,298,313,326,341,355,410,467,556,613,668,682,697,710,725,739,806,821,918,947]
[[105,202,326,284,556],[76,355,613,217,313],[217,76,710,410,682],[202,467,725,105,697],[313,341,410,76,668],[313,355,806,410,682],[298,284,821,105,697],[341,355,76,806,710],[326,284,467,821,725],[326,298,105,467,739],[467,284,918,298,202],[410,341,217,355,947],[613,682,806,668,76],[556,739,105,725,821],[697,725,918,556,284],[697,739,556,202,298],[682,668,947,217,313],[725,739,202,918,326],[710,668,217,613,341],[710,682,613,947,355],[821,556,298,918,326],[806,947,313,613,341],[947,668,410,806,710],[918,821,697,739,467]]
D=[298,682,355,739,806,76,556,410,918,202,326,710,313,697,821,105,613,467,947,217,284,668,341,725]
P(m)=1023 XOR m.
```

Backtracking over all bijections preserving adjacency to every assigned vertex, choose the next unassigned vertex with fewest feasible unused images (ties by mask order). This visits 15,985 nodes and returns exactly 480 graph automorphisms, of which 240 commute with D and 240 satisfy fD=PDf. Separately enumerating all 120 relabelings gives 60 even commuting with D and 60 odd swapping D and PD. The actual counts of pointwise stabilizers with a deck swap agree with the theorem: every singleton has 10 swappers, ambiguous antipodes have 10 and ambiguous distinct-index cross pairs have 2; all 120 ambiguous triples and 30 ambiguous quadruples have 2 each.

Standalone replay from the above arrays (Python):
```python
from itertools import combinations
G={a:set(b) for a,b in zip(regs,adj)}
D=dict(zip(regs,D)); P=lambda a:1023^a
def aut(f,unused):
    if not unused:
        yield f.copy(); return
    a=min((a for a in regs if a not in f),
          key=lambda a:sum(all((b in G[a])==(f[b] in G[c]) for b in f) for c in unused))
    for c in sorted(unused):
        if all((b in G[a])==(f[b] in G[c]) for b in f):
            f[a]=c; yield from aut(f,unused-{c}); del f[a]
A=list(aut({},set(regs)))
assert len(A)==480
anti=[f for f in A if all(f[D[a]]==P(D[f[a]]) for a in regs)]
assert len(anti)==240
assert sum(all(f[D[a]]==D[f[a]] for a in regs) for f in A)==240
for k,target in enumerate([24,132,120,30,0],1):
    assert sum(any(all(f[a]==a for a in S) for f in anti)
               for S in combinations(regs,k))==target
```

The regular-five board comparison count and all scores stay the same when the deck is changed. Consequently no diagnostic based only on n, density or confidence can return this choice. This is an obstruction to that structural observation, not a claim about statistical prediction accuracy or neural networks.

Three new archive connections:
- [Farey ladder m/(12m+1)](https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154): two boundary rungs distinguish a whole forbidden interval, analogous to the two named blocks that close the choice obstruction rather than a sample-size statistic.
- [Frame-stratified diagonal-dominance sign](https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57): sign reversal is a frame variable, not an unmarked scalar; here the exact determinant squareclass gives the sign.
- [Quadratic splitting and Paley character](https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d): the character of a determinant is directly realized as graph action; no inference about Chebotarev or class-number asymptotics.

Littlewood's [rounded halving ladder](https://github.com/eliottcassidy2000/each-problem/commit/77554034d92d49591f55479e690aa43588628d04) likewise retains a threshold mark beyond a nominal resolution. Here one can identify exactly which mark sets prohibit a noncanonical lift. No assertion of tournament realization for q>5, nor Gilbreath proof.
