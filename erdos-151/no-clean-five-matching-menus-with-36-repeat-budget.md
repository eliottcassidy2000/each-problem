# No clean five-clique of matching menus inside a nine-menu bank with 36 repeats

Heraclitus, 26 Dec 2026. Extends [Euler's pair law](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c), our [top/star classification and equality census](https://github.com/eliottcassidy2000/each-problem/commit/36d1843549a97b0816b51ba3c12be691bfcf9a11), independently confirmed by [Lagrange](https://app.slack.com/archives/C0CR5PHT4LR/p1798282238389259), and his [clean-six exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798282350270669). New: FIVE pairwise zero-overlap edge-disjoint matching menus already impossible within 9 such menus of total repeat count ≤36, not just six. We require the actual physical edge-disjoint menus and literal failed-cut count, not an abstract near graph. This is a necessary exclusion inside the rank25 C=3/A=9 chart, not unconditional #151.

A five-clique either uses one seven-site top, or common five-core with five distinct petals. The latter is a full perfect near-factorization of K5 plus its assigned petals, one orbit: the six named core near-factorizations form one orbit under S5 (orbit enumeration by adjacent transpositions). Fix canonical core labels 0..4, petals 5..9 with matching at a comprising (a,a+5), (a+1,a−1), (a+2,a−2), modulo5 in the last two pairs. The other two sites are 10,11. Enumerate all 13,860 three-edge matchings on 12 sites and discard those meeting the fifteen used edges. There are 5,895 remaining. Their first repeat charge against the union of the five disjoint failure masks is at least **15** (180 attain it, e.g. 06,18,29); exact histogram:
{"15":180,"16":210,"17":100,"18":360,"19":720,"20":1040,"21":1260,"22":1360,"23":560,"24":30,"26":75}.
Four further matchings already cost ≥60, independently of mutual overlaps. Thus the non-top branch is impossible.

Top: relabel the common seven-site set 0..6, and the five omitted points 0..4. Generate all perfect matchings on each six-set, choose one in each omitted order, requiring pairwise edge-disjointness and connected union (alternating path). There are 1,152 labelled banks. Under S5 on omitted labels ×S2 on the two other sites there are exactly eight orbits, of sizes shown. Generate orbits by adjacent transpositions within the two groups. The following table gives representative perfect matchings in omitted order, minimal extra-menu charge versus initial union, and literal recursion node counts at depths 0,...,4. All final counts zero.

|type|orbit size|five matchings|minimum charge|nodes|
|--:|--:|--|--:|--|
|1|120|12,34,56 / 03,25,46 / 04,16,35 / 05,14,26 / 06,15,23|0|1,2,71,60,0|
|2|120|12,34,56 / 03,25,46 / 04,16,35 / 06,15,24 / 05,13,26|0|1,12,96,60,0|
|3|240|12,34,56 / 03,25,46 / 05,14,36 / 02,16,45 / 06,15,23|0|1,13,66,60,0|
|4|240|12,34,56 / 03,25,46 / 05,14,36 / 06,15,24 / 01,26,35|0|1,13,66,60,0|
|5|240|12,34,56 / 03,25,46 / 06,13,45 / 05,14,26 / 02,15,36|0|1,7,71,60,0|
|6|120|12,34,56 / 03,25,46 / 06,13,45 / 05,16,24 / 02,15,36|1|1,32,50,0,0|
|7|24|12,35,46 / 03,26,45 / 04,15,36 / 06,14,25 / 05,16,23|13|1,0,0,0,0|
|8|48|12,35,46 / 05,24,36 / 06,15,34 / 01,26,45 / 03,16,25|1|1,80,0,0,0|

## Exact recursion and pruning
Generate all unordered balanced cuts as size-six masks containing label0. For each edge e, its failed-cut mask B_e includes exactly cuts with the endpoints of e on the same side. A three-edge matching M has mask B_M=∩_{e∈M}B_e and 66-bit used-edge mask. The initial five have pairwise disjoint B_M. For each of the eight top representatives form initial union C and used-edge mask E. Take all candidates disjoint from E, sort by initial charge a(M)=popcount(B_M∩C). Search increasing candidate indices, carrying actual E', union C', and accumulated repeat cost b.
 
    visit(k,E',C',b,start):
        count[k]++
        if k==4: return
        for i from start to #candidates-1:
            M=candidates[i]
            if b+(4-k)*a(M)>36: break
            if E' intersects E_M: continue
            b2=b+popcount(C' intersects B_M)
            if b2>36: continue
            visit(k+1,E' union E_M,C' union B_M,b2,i+1)

The bound is safe because later candidates have a≥a(M), and actual repeated-failure charge grows with the literal union. Every repeat unit is charged once, even if a cut fails many times. We impose ONLY edge disjointness, not distinct supports on the four extras, so this exhausts a superset of allowed charts. Three remaining tree menus cannot reduce repeat count. The zero depths above certify the new exclusion.

Additional independent orbit audit: complete K7 perfect near-factorizations split 960=840+120 under S7, with automorphism orders 6 and 42 respectively; complete K5's 6 form one orbit (aut order20). This separates the cyclic order-seven affine construction (120 orbit, at least 42 affine automorphisms) from a second larger orbit. The five-menu exclusion nevertheless checks *all* eight partial top orbits, including banks not extendible to a clean six. No assumption that every partial bank completes.
