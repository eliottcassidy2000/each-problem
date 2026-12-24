# One hot square sum costs exactly 27 on the square-143 scaffold

Source [ternary Ferrers square-sum splice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_ferrers_square_sum_splice_20261209/README.md). It supplies the endpoint-preserving six-hot-edge stitch on 143 sites using multiple hot sums and the arithmetic obstruction at one selected hot sum 169 for a nine-edge budget. Here the single-sum minimum is exactly 27 **over every possible hot square** on this restricted cold scaffold. Other roots: [reflection orbit canon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4510-sum-graphs-as-reflection-orbits-pythagorean-zigzags.md), [physical ternary Euler cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_euler_moore_curry_20261209/README.md), [Ferrers three-bit port lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/squaresum_ferrers_three_bit_port_lift_20261209/README.md).

## General structural constraint on one-sum returns

For an odd scale q, put Q=q², M=Qm, S=Qs with gcd(s,m)=1. Keep the original path-plus-cycles cold edge set given by the reflections: every edge of sums S,M,M+S on [1,M-1] is already present. Fix the original two endpoints, and allow just one additional square sum W with gcd(W,Q)=1. All new hot edges form a matching, since every x has at most one W-sum partner. Comparing with the original cover, the removed edges must form a matching of the same degree at every site. Their symmetric difference therefore consists of *simple* alternating cycles of cold/hot edges. For an exchange circuit with h hot edges, the old-to-new sums tie, so hW is divisible by Q and Q|h. Equivalently each old+hot pair changes the residue by +W modQ. This also gives the exact recurrence for the even-position sites x_i:
```
x_(i+1)=x_i+W-Q u_i, u_i∈{s,m,s+m},
Σ_i u_i = hW/Q.
```
All even-position sites must lie in the physical interval [max(1,W-(M-1)), min(M-1,W-1)], since they are incident to a hot edge. If the multiset of cold roots used restricts the increments to one residue class modulo g>1, then h distinct even sites demand at least h sites of that residue in this interval. This is a height-and-residue boundary test absent from the scalar budget.

In the folded sign sheet graph, unit W has adjacent sheets [jW] and [(j+1)W], j=0,...,(Q-3)/2, and exactly one loop at the far end [(Q-1)W/2]; no loop edge elsewhere. A path with original endpoints in the zero sheet must use every bridge at least twice, hence Q-1 cross-sheet edges. Together with divisibility this forces >=Q hot edges. If exactly Q are used, their projected sequence is uniquely the full forward sweep, the terminal loop, and the return sweep. Thus the minimum-height budget is a palindrome before any physical edge search.

## Lower bound 27 on 143 labels, without a search

For the source's (3,4,5) triple scaled by 3, Q=9, M=144, cold sums 81,144,225. The original endpoints are 72 and 81. A hot square not divisible by 3 must be between the least and greatest old sum, because it is their arithmetic average on each alternating circuit. The only possibilities are W=100,121,169,196. For h=9, solve 7B+16C=W-81 with B,C>=0 and B+C<=9, where A,B,C count the old rails 81,144,225. None of these four W permits a solution. Therefore no 9-hot-edge circuit exists.

The only 18-hot-edge arithmetic possibilities solve 7B+16C=2W-162, B+C<=18:
```
W=121: (A,B,C)=(13,0,5).
W=169: (A,B,C)=(7,0,11).
```
For W=100,196 there is none. The two possible solutions use ONLY old sums 81 and 225. The jumps of even-position sites are consequently +40,-104 for W121, or +88,-56 for W169. In both cases their gcd is 8. Every even site therefore stays in one mod-8 residue. For W121 the permitted hot interval is [1,120], length 120, with at most 15 representatives of any residue; for W169 it is [26,143], length 118, likewise at most 15. Eighteen distinct even sites are impossible. Since every alternating cycle pays a multiple of nine, no path can use fewer than 27 hot edges under these rules; multiple smaller cycles cannot evade the argument. The restriction to just the three existing cold rails is essential.

## Two sharp witnesses: both 121 and 169

The following cyclic orderings of 54 *distinct* sites replace alternate edges (first edge old), closing to their first site. Each produces one Hamilton path on [1,143] with endpoints 72,81. These are two distinct one-sum alternatives to the source's six-edge mixed-sum repair.

W=121:
```
1,80,41,40,81,63,58,23,98,46,75,6,115,110,11,70,51,30,91,53,68,13,108,36,85,59,62,19,102,42,79,2,119,106,15,66,55,26,95,49,72,9,112,113,8,73,48,33,88,56,65,16,105,120
```
Old rail counts 15,8,4. W=169:
```
26,55,114,30,139,86,83,142,27,54,115,29,140,85,84,60,109,35,134,91,78,66,103,122,47,34,135,90,79,65,104,121,48,33,136,89,80,64,105,120,49,32,137,88,81,63,106,119,50,31,138,87,82,143
```
Old rail counts 6,8,13. For each, the old-edge membership, hot sum, absence of repeated sites, final edge count 142, path length 143, distinctness 143 and endpoints were checked directly. Witnesses were found by an exact alternating-cycle DFS with remaining-budget pruning. Minimality does not rely on the search.

Thus flexibility in the hot sums cuts the exact boundary-preserving cost from 27 to 6 on this scaffold. Numerical 27 here is a physical edge exchange length, distinct from the preceding 27-site linear-color and three-sheet-cover results. This does not prove arbitrary square-sum graph Hamiltonicity or Chan–Pak. It offers a precise analog of single-interface versus mixed-interface optimization: one fixed sum forces the common residue and common height window, whereas two independent arithmetic rails can share a physical boundary with far lower cost.
