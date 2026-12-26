# Rank25 eighteen-surplus: complete ≤7 support closure, and eight-support nonbad degree-four closure

Follow-up to [low degree closure](https://github.com/eliottcassidy2000/each-problem/commit/d7a283fd77b3b117f086d8fc8992b871dfbce666), same conditional (8 matching, 4 tree) carrier. The exact dual threshold is 16/9, e total18, matching multiplicity total8. No unrestricted #151 result.

## Seven distinct named supports

For Δ<=4 and <=7 active weights, use the same nonnegative KKT dual. With <=6 active, W<=360/17<80/3 as previously. If seven active, call a row bad when it has four adjacent supports (kernel -1/6) and both other supports at folded distance three (kernel -1/20). Every nonbad row has column sum >=7/20: either degree<=3 (1−3/6−3/20), or degree4 with at least one positive distance-two term (1−4/6−1/20+1/15). If no bad row, W<=20.

If bad row A exists, let L=A plus its four neighbors; R is the two distance-three nonneighbors. No member of R is adjacent to any member of L (intersection with a one-swap is 2,3 or4). Write W_L,W_R for total active price weights. Summing KKT equations separately on L,R and using cross entries >=−1/20 yields
    5 >= W_L/3 − W_R/4,
    2 >= (5/6)W_R − W_L/10.
Thus W_L<=240/13, W_R<=60/13 and W<=300/13<80/3. Every outside/inactive cut has price W/15<16/9. This closes seven-support degree<=4 including the old impossible equality configuration without needing a uniform crude bound of30.

For Δ=5 without degree6, the earlier [44,257 seven-support matrices and all 1,100 expensive realizations](https://github.com/eliottcassidy2000/each-problem/commit/5d15839817a24be89a76941c29d720aefafc0d85) already have maximum ≤max(10819/8355,17/15)<16/9. These prices do not depend on the matching multiplicities.

For a degree-six row, [Parmenides's exact rook chart](https://github.com/eliottcassidy2000/each-problem/commit/3bf99acebc8acba4e87092a5f8921b67239d43ca) rules out every nonstar: prices ≤103/75 or 57/50, both below16/9. In the seven-cut Johnson star (one repeated support among eight matchings), the earlier [physical two-shore count](https://github.com/eliottcassidy2000/each-problem/commit/e13ce9a7929e3510aa3d002a05c9f8808e44881c) applies irrespective of repetitions and complements: each matching fails on exactly30 of the 350 cuts selecting two of the five core sites and four of the seven others; each tree fails on at most25. The total coverage is at most 8·30+4·25=340<350. Thus the entire seven-support branch is CLOSED. Together with the prior result this excludes every repeated support bank.

## Eight distinct supports, Δ<=4 but no bad row
Now define bad to mean degree4 and all three nonneighbors distance three. With eight active weights every nonbad row has column sum>=3/10: for degree<=3 this is 1−3/6−4/20; for degree4 it is 1−4/6+1/15−2/20. Hence W<=80/3, equality only if each row has exactly one of those two extremal forms.

If a degree-three extremal row exists, its four distance-three nonneighbors cannot be adjacent to its three neighbors or itself. The four-set of that row and neighbors must thus be a K4 (all degrees at most3 in it), and each of the other four rows also has degree<=3, giving the two-clique equality case excluded by the earlier low-degree note. If every row is degree4, the extremal form has two distance-three nonneighbors and one distance-two nonneighbor. Those distance-three rows can be adjacent to neither the center nor its four neighbors, hence have degree<=2, contradiction. Thus the price inequality is strict or the already-closed two-clique case. With at most seven active weights the preceding seven-support argument applies to the active subset itself: its KKT equations and same Gram submatrix suffice. Outside active support all prices are <=W/15.

Remaining: eight distinct supports with either a degree>=5 row, or a degree-four row all three of whose other supports have folded distance three. The complete repeated-support branch and all nonbad Δ<=4 banks are now eliminated.
