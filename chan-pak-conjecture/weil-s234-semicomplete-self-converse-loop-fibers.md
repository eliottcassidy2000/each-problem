# S234 transfer: self-converse loop fibers for odd Hamilton count

Source: [S234 classification, pinned](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109). This extends the archived loop orbit totals to the converse-fixed subspace. All claims are conditional only on the archived complete semicomplete classification, not on a tournament-spectrum conjecture.

## A general fixed-path involution test

For a digraph with a positive odd number H of directed vertex-distinct Hamilton paths, its automorphism group G acts freely on the paths (an ordered path names every vertex). Thus |G| divides H and is odd. If the digraph is self-converse, its automorphisms and anti-automorphisms form an index-two extension, unless all arcs are symmetric. In the latter case odd H forces n=1, since reversal of any path of length at least two is a fixed-point-free involution. For n>1, a reversing involution tau exists by Cauchy's theorem. On Hamilton paths, reverse the order after applying tau. This is an involution of an odd set, so has a fixed path. Therefore tau has exactly n mod 2 fixed vertices and floor(n/2) transpositions: the vertices of the fixed path are paired by their positions. In particular an odd-H self-converse semicomplete digraph has exactly the same involution cycle type as an odd-H self-converse tournament, despite reciprocal arcs.

The same argument holds after adding arbitrary loop marks, because loops do not change H. If the original core has trivial G, the unique reversing map is an involution and exactly 2^ceil(n/2) loop subsets preserve it. More generally, the number of fixed loop-isomorphism classes is the twisted Burnside average |G|^-1 sum over reversing maps rho of 2^c(rho), where c is the number of permutation cycles. Proof: count pairs (loop mask, reversing map preserving it) and group by G-orbits of masks. For a fixed orbit each mask has exactly as many reversing stabilizers as ordinary stabilizers; hence the orbit contributes |G| pairs. All other orbits contribute zero. Equivalently, via the conjugacy of Sylow-2 subgroups in the full symmetry group and each mask stabilizer, fixed loop orbits may be represented by tau-invariant masks, quotiented by the centralizer C_G(tau). Indeed if g takes two tau-fixed masks to each other, g tau g^-1 and tau are in the target mask stabilizer; conjugate them there using an ordinary automorphism (an anti conjugator can be composed with tau). Adjust g accordingly.

## Exact at 7 and 21

Extract the 3 strong 4-site H=7 cores, 16 strong 5-site H=21 cores and 16 strong 6-site H=21 cores from the archived census. Direct permutation tests give:

|H|core order|total|self-converse|loop-decorated self-converse|
|--:|--:|--:|--:|--:|
|7|4|3|1|4|
|21|5|16|2|16|
|21|6|16|0|0|

Every self-converse core in this table is rigid. The only nonrigid entries are two non-self-converse 5-site cores with |G|=3.

The SCC order of a semicomplete graph is a total order, with no ambiguity in its positions. Reversal fixes its isomorphism class exactly when the list of strong components is reverse-converse symmetric. The H=21 product with one H=7 and one H=3 component fails that condition regardless of singleton gaps. A single strong core must be self-converse and have equally many singleton vertices on both sides. With loops each pair of matched singletons has one independent bit. Thus the exact ordinary generating functions for self-converse classes are

* loopless H=7: x^4/(1-x^2);
* loopless H=21: 2x^5/(1-x^2);
* loop-decorated H=7: 4x^4/(1-2x^2);
* loop-decorated H=21: 16x^5/(1-2x^2).

Consequently the converse-merged class count is half the sum of the archived total and these fixed counts. At every even n >= 6 there is no self-converse H=21 class, though arbitrary loopless classes do exist. The reverse direction holds for H=7 parity (only even n). Nothing here settles any missing count beyond the semicomplete sector.

## Exact small replay

The matrices below are the archived strong cores, not an independent completeness enumeration. The following standalone Python tests every permutation and every mark on each named matrix.

```python
from itertools import permutations
from collections import Counter
cores = [[7,4,[["0110","1011","1001","1000"],["0111","0011","1001","1000"],["0011","1011","0101","1000"]]],[21,5,[["01110","10101","10011","11001","10000"],["01111","10101","10011","01001","10000"],["01111","10101","01011","01001","10000"],["01111","00101","01011","11001","10000"],["01100","00111","01011","11001","10000"],["00111","10111","01011","01001","10000"],["01100","10110","10011","10001","11000"],["01111","00110","00011","10001","11000"],["01011","00110","10011","10001","11000"],["01110","10010","11011","10001","11000"],["01111","10010","01011","10001","11000"],["01110","00110","01011","10001","11000"],["00110","10110","01011","10001","11000"],["01011","10100","11011","01001","11000"],["00011","10100","11011","11001","11000"],["00101","10010","11011","11001","11000"]]],[21,6,[["011110","001111","000111","100011","000001","100000"],["011111","001111","000111","100011","000001","100000"],["011010","101111","100111","100011","000001","100000"],["011011","101111","100111","100011","000001","100000"],["001010","101011","110111","110011","000001","100000"],["000110","101011","110111","110011","000001","100000"],["001011","101011","110111","110011","000001","100000"],["000111","101011","110111","110011","000001","100000"],["010111","001111","100111","000011","100001","100000"],["010111","101111","100111","000011","100001","100000"],["010100","001111","100111","100011","100001","100000"],["010100","101111","100111","100011","100001","100000"],["010010","101011","100111","110011","100001","100000"],["010010","101011","110111","110011","100001","100000"],["000011","101011","100111","110011","010001","100000"],["000011","101011","110111","110011","010001","100000"]]]]
for h,n,rows in cores:
    hist=Counter()
    for A in rows:
        ps=list(permutations(range(n)))
        aut=[p for p in ps if all(A[i][j]==A[p[i]][p[j]]
                                for i in range(n) for j in range(n))]
        anti=[p for p in ps if all(A[i][j]==A[p[j]][p[i]]
                                 for i in range(n) for j in range(n))]
        seen=set()
        marked=0
        for m in range(1<<n):
            if m in seen: continue
            seen.update(sum(1<<p[i] for i in range(n) if (m>>i)&1)
                        for p in aut)
            marked+=any(all((m>>i)&1 == (m>>p[i])&1
                            for i in range(n)) for p in anti)
        hist[len(aut),len(anti),marked]+=1
    print(h,n,hist)
```

Expected: (7,4) {(1,0,0):2,(1,1,4):1}; (21,5) {(3,0,0):2,(1,0,0):12,(1,1,8):2}; (21,6) {(1,0,0):16}. Python bitwise-and binds more tightly than equality.

Cross-links: [rare self-converse symmetry sectors](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/metagraph_self_converse_rare_symmetry_sectors_20261210.md) distinguish a symmetry from a decoration orbit; [two sevenfold moving orbits](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euler-chan-pak-two-orbit-second-prime-and-converse.md) keep literal reversing port maps; [sixth Hamilton bit](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_self_converse_hamilton_mod64_witness_20261211.md) separates scalar parity from named orbit structure. The recent [prime-power packing fixed-orbit law](https://github.com/eliottcassidy2000/each-problem/commit/b7e7d7779ec6c458e3591063b621602df9c7e854) also illustrates counting fixed configurations before summing.
