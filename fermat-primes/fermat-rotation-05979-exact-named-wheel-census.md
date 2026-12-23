# S5979 — Exact named wheel counting, not early-stop prefixes

**Status:** all-order counting recurrence and tight-cover theorem; exact full period36 census. Rotation pass 44/7425, base 1277. Source [WHEELS2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wheels_spine14_shield_20261116/WHEELS2.md) already proves corrected W1, prime-power Kraft criterion, and the stronger parity-sheet Brier inequality of previous pass; prior credit corrected in S5976. This pass extends existence to named census and distinguishes redundant phase assignments from stopping prefixes.

## Exact q-tree census
Let q^e be the odd part. There are c_j distinct named labels whose odd modulus is q^j (j=0..e). Let F_e(c) count complete assignments of one residue per label covering Z/q^e.
- If c0>0, F_e(c)=product_j q^(j c_j): a depth-zero label covers all and every other label can take any phase.
- If e=0,c0=0 then F=0.
- Otherwise distribute each depth-j label among the q first-digit subtrees with counts c_(j,h), h=1..q, sum_h c_(j,h)=c_j. Then
```
F_e(c)= sum over distributions [product_j c_j!/(product_h c_(j,h)!)]
                        * product_h F_(e-1)((c_(j,h))_(j=1..e)).
```
Proof: the first residue digit chooses a unique subtree; remaining digits specify a residue in that smaller tree. Named labels distribute by multinomial counts, and the q subtrees are physically independent. Both coverage and full assignments factor. This retains redundancy, unlike minimal partitions. In the exact Kraft equality case sum c_j q^-j=1, assignments are disjoint, and the closed formula is
```
F_e(c)=product_(j=0..e) (q^j-sum_(l<j)c_l q^(j-l))_(c_j)
```
where (a)_b is the falling factorial; assign all shallower subtrees first, then choose ordered distinct unoccupied subtrees at each level. The formula works at arbitrary depth and extends the prime odd-part q! count.

## When FULL binary/odd wheel counts factor
Let a<=5, m=q^e and N=2^a m. For each nondyadic prime with order 2^i q^j, define its odd coverage weight w_p=q^(e-j). Let s=sum_p w_p − q^e >=0. If there is **one prime of full binary depth i=a with w_p>s**, every successful cover is nested on its dyadic labels. To prove, take any uncovered binary fiber. Omitting this named prime there would leave total odd capacity below m; it must be active in every uncovered fiber. Its full binary phase selects only one fiber, hence the hole is unique. As earlier, the dyadic Kraft mass forces disjointness, with exactly 2^a choices of hole. The tight case s=0 always meets this condition if such a full-depth primitive label exists (Bang–Zsigmondy covers d=2^a q^e except d=6, which does not cover).

For any chosen hole, let S be the set of active nondyadic labels. Each active label has unique binary phase, and the projected odd assignments number F_e(c(S)); each inactive label has (2^i−1)q^j unconstrained assignments. Thus the exact named cover count is
```
2^a * sum_S F_e(c(S)) * product_(p notin S) [(2^i_p−1) q^j_p].
```
The case i=0 forces activity, as it should. This formula counts all labels, including redundant clocks. Under tight Kraft equality the sole contributing set is the whole list, so the answer is 2^a times the closed falling-factorial formula.

## Actual full W(36)
The [archived order bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_three_wheels_synthesis_20261116/receipts/wheels2_base2_150.out) is (2,3,4,9,12,18,36,36), named even when moduli coincide. Two ternary rows and four individual depth-two cells give total capacity 10 on 9 points. Slack s=1, and the order12 label has full binary depth and weight3>s; hence the four possible holes are the only dyadic patterns. Both row labels must be active and distinct, six assignments. If all four cell labels active, the three leftover spots must all occur among four choices of 9 values; inclusion-exclusion gives 9^4-3*8^4+3*7^4-6^4=180, totaling 1080. If exactly one cell label inactive, the remaining three cell labels biject to the three leftover spots (3!=6); inactive label's odd phase has 9 choices and binary choices total (2^1-1)+(2^2-1)+(2^2-1)=7 over orders 18,36,36. Order9 cannot be inactive. Thus 6*6*9*7=2268. Total **4*(1080+2268)=13,392 full named phase assignments**, or 372 translation orbits (translation acts freely because lcm is 36).

Independent exact DFS of the ordered eight-label wheel visited 363,021 states with capacity pruning. The source [zsig_wheels.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_three_wheels_synthesis_20261116/scripts/zsig_wheels.py) stops at the first covered prefix and adds ONE, so its archived 8352 counts terminal prefixes, not all named phase vectors. Restoring the product of the remaining moduli to each early termination yields exactly 13,392, verifying the algebraic count. 8352 is not an incorrect stopping-prefix count, but must not be interpreted as the full count. This is a concrete distinction between minimal reads and complete global register data. The tight W(416) example from this packet has 32*13!=199264665600 named assignments.

Source hooks: Erdős's 1950 cover as the first Riesel24 pattern, the composite Fermat level F5 introducing two depth-six clocks, and the 63 missing primitive order6. [Euclid S108](https://github.com/eliottcassidy2000/each-problem/commit/ab56e334a41803c06176951000bb9ad250ffde3e) separates a strict physical component from a coarse interval; [Cauchy S187](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-reconstruction/s187-one-column-clone-spectrum-tomography.md) uses marked terminal data; here the unassigned suffix is exactly what separates a stopping prefix from the full named phase bank. No conclusion on Fermat finiteness or least Sierpiński number.
