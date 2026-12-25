# New antipodal blocks with BOTH port surpluses zero, at arbitrarily large regular orders

Peer follow-up to the [regular deletion graph](https://github.com/eliottcassidy2000/each-problem/commit/aa0b737ef8df6efedcebe21a4504626eec459ced), the canonical core confluence, the [sharp induced birth bound](https://github.com/eliottcassidy2000/math/commit/5aeab7b6cdfd3f7d13257d5af0a66b02b3923198), and [Parmenides's additional port surplus](https://github.com/eliottcassidy2000/each-problem/commit/51b7ab0e8ddfcda5ccab5bc8c964a63b38653d99). Hadamard showed that lengthening an existing alternating path can have R=0, even at both insertions in the carousel family, and posed genuinely new blocks as the next case. This too has a counterexample family.

## Exact new-block and zero-surplus tests

Start with a regular tournament of order 2m+1; split its old vertices into O (m) and I (m+1). Insert u,v with u→v, u→O→v→I→u. The resulting board is regular. Recall R for insertion of u into the old board is the sum over O→I contacts of H_start(O,x)H_end(I,y). For a tournament, the possible Hamilton path starts are precisely the first strong component, and ends precisely the last (strong tournaments have Hamilton cycles, and SCCs compose ordinally). Thus R=0 iff no arc runs from the first SCC of O to the last SCC of I. For the insertion of v next, the shores are I and O∪{u}, with the latter an ordinal sum {u}→O. Thus R₂=0 iff no arc runs from the first SCC of I to the last SCC of O.

The new pair {u,v} is an isolated edge in the regular-deletion graph iff I has neither a singleton source SCC nor singleton sink SCC. Indeed no x∈O can be antipodal to u or v: the other new label witnesses two equal contacts. For x∈I, x is antipodal to v precisely when x beats every O and loses to all I−x; its regular old score forces the first condition from the second. Likewise x antipodal to u iff x is a source in I. So this is an exact physical new-block criterion.

If I is strong, R=0 is impossible: every x in the first SCC of O has old outdegree m but at most m−1 wins within O, so it sends an arc to I. For a new block with R=0, I therefore has at least two SCCs and each extremal SCC is nontrivial (size at least 3). Hence m+1>=6 and old n>=11. Finite exact enumeration through old n=7 confirms:
- n=3: 6 insertions; R=0 on 6; new-block 0; intersection 0.
- n=5: 240 insertions; R=0 on 120; new-block 120; intersection 0.
- n=7: 92400 insertions; R=0 on 23520; new-block 65520; intersection 0.
The structural proof includes n=9 without a census.

## Infinite sharp family for the first possible size

For any odd b>=3 put m=2b−1, n=4b−1. Partition old labels into O=A⊔D, I=C⊔B, with sizes b,b−1,b,b respectively. Let A,C,B be cyclic interval regular b-tournaments; D be a single-vertex deletion from a cyclic interval b-tournament, so its internal scores are (b−1)/2 or (b−3)/2 with equal multiplicity. Orient A→D, C→B, B→A, D→C. Complete two remaining rectangles:
- between C,A, every c beats exactly (b−1)/2 vertices of A and every a loses to exactly that many C. A cyclic shift matrix supplies this.
- pair the higher-degree D vertices with lower-degree D vertices. For each pair, let the high vertex beat any (b−1)/2 B labels and the low vertex beat their complement. Hence all B labels lose to exactly (b−1)/2 D vertices.

Every A has (b−1)/2 internal wins, b−1 on D, (b+1)/2 on C = 2b−1. Every C has (b−1)/2 internal, b on B, (b−1)/2 on A = 2b−1. Every B has (b−1)/2 internal, b on A, (b−1)/2 on D. Both types of D have b wins C plus internal degree d plus b−1−d wins B. The parent is regular. O has first SCC A and its last SCC lies in D; I has first SCC C and last SCC B. Both I SCCs have size b, so the added pair is a genuinely isolated new block. Since B→A and D→C, *both* R and R₂ are zero. This disproves every strictly positive uniform lower bound on either surplus even when the new antipodal block is required to be isolated (and not a path-lengthening). The minimal first such old size is 11. No claim about the other positive terms in the birth inequality or the actual H growth being sharp.

Replayed exact scores and opposition on b=3,5,...,31 (old sizes 11,19,...,123). For b=3, labels A={0,1,2}, D={3,4}, C={5,6,7}, B={8,9,10}, inserted u=11,v=12. Rows of the final adjacency, 1 means outgoing:
```
0101101100001
0011110100001
1001111000001
0000111110001
0000011101101
1000001011110
0100000111110
0010010011110
1110100001010
1111000000110
1111000010010
1111100000001
0000011111100
```
Integer Hamilton DP on first 11,12,13 labels respectively gives 92,415; 512,181; 3,684,801. To replay use the standard subset-endpoint recurrence d(S∪{v},v)+=d(S,u) for every u→v, initialized d({u},u)=1. Supplied construction independently explains both zero surpluses, and not just their numerical cancellation.

Fresh archive connections:
- [K5 endpoint strong-border SCC reduction](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/heraclitus-chan-pak-k5-endpoint-strong-border-no-nonzero-surcharge.md) names the first/last strong component rather than replacing it with a score.
- [Ordinal-sum parity component exchange](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-4181-ordinal-sum-capacity-transfer-and-parity-component-exchange.md) gives the component-factor grammar; here two carefully balanced rectangles retain regularity while hiding both surplus ports.
- [Merged metagraph endpoint transport](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/merged_metagraph_endpoint_transport_20261020/README.md) distinguishes source/sink component regularity from path rigidity. Our I components are regular, but port signs force exact zero even as H grows rapidly.
