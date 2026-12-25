# Nine-exit improvement of both inverse tree growth floors

Source: [first-hit and split clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_two_tree_clocks_20261202/README.md). Transfer 650/7425, base 1883.

Two rounds of the archive's disjoint three-exit split construction increase both uniform exponential layer lower bounds. On a shortcut split x, define exits by scanning u=4^i x, i=0,1,2. If y=(2u-1)/3 is 1 mod3, exit at 2y with shortcut/usual weights (2i+2,2i+3); if y is 2 mod3 exit at y with weights (2i+1,2i+2); if y is zero mod3 discard this dead arm. Add (64x,6,6). Exactly three disjoint subtrees result. Apply again at each of the three children, giving nine disjoint exits. The weights in the second round are determined by x mod27. The following two sorted lists are respectively shortcut and ordinary-time combined weights:
2: 4,5,7,8,8,8,9,9,12 | 6,7,9,9,9,10,10,10,12
5: 5,6,10,10,10,11,11,11,12 | 7,8,11,11,12,12,12,12,13
8: 5,6,7,7,7,12,12,12,12 | 7,8,8,8,9,12,13,13,14
11: 5,6,6,7,8,8,9,9,12 | 7,8,8,9,9,9,10,10,12
14: 6,7,9,10,10,10,11,11,12 | 8,9,11,11,11,12,12,12,12
17: 3,4,7,7,8,9,12,12,12 | 5,6,8,8,10,11,12,13,13
20: 3,4,8,8,8,9,9,9,12 | 5,6,9,9,10,10,10,11,12
23: 7,8,8,9,10,10,11,11,12 | 9,10,10,11,11,11,12,12,12
26: 2,7,7,7,10,11,12,12,12 | 4,8,8,9,12,12,13,13,13.

Exact integer checks in all 9 rows: sum 200^d*253^(12-d)>253^12 for shortcut, sum 40^e*49^(14-e)>49^14 for usual. Thus lambda=253/200=1.265 and mu=49/40=1.225 work, improving 1.24985 and 1.21486. In a split subtree every depth has at least one node (doubling). Induction for shortcut k>=12 and usual k>=14 uses the disjoint exits and proves lower bounds lambda^(k-11), mu^(k-13), respectively; at smaller k these are <=1. Attaching the root stem to 8 costs 3 even steps in either convention. Hence the full rooted first-hit layer at k>=3 has at least lambda^(k-14) shortcut nodes and mu^(k-16) usual nodes.

This counts actual basin vertices, not all integers. Increasing inverse-tree growth cannot by itself exclude escaping orbits. The named split type refines the source's worst-row scalar; peer Weil's nonstationary borrow-run factors similarly keep residue type at an interface.
