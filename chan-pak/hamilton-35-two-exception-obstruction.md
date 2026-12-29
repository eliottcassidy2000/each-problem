# Hamilton count 35 requires two exceptional vertices

This is a structural obstruction for the [two-family Chan–Pak reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018), not a solution to either infinite family. A tournament with H=35 has a single nontrivial strong component, since a proper nontrivial factorization would require one component with H=7, impossible by the known small-count result in that reduction. Removing singleton components preserves its H. If one vertex deletion made the full tournament transitive, then the same would hold inside its nontrivial strong component.

For that component use a transitive spine of m vertices and one apex. Let w_i=1 if apex beats spine site i, in increasing transitive order. Strongness is equivalent to w_1=1,w_m=0: otherwise the board has a source or sink, while these two arcs close the ordered spine into a directed cycle. Counting Hamilton paths by their last spine vertex j before the apex and first spine vertex i after it gives
H=2 + (# adjacent 01 pairs in w) + Σ_(i<j,w_i=1,w_j=0) 2^(j−i−1).
An apex at either end yields the two constant paths. When i<j, the interior indices distribute freely before and after the apex; when j<i, the runs can only cover the spine if j,i are adjacent.

The maximum for fixed m is 2+(2^floor(m/2)−1)(2^ceil(m/2)−1): swapping an internal adjacent 01 to 10 adds its own weighted pair, loses at most one 01 transition, and strictly increases the weighted endpoint terms. Then optimize the sizes of the two remaining runs. In particular m<=5 gives H<=23. For m>=7 merely sum the endpoint pair of weight 2^(m−2) and the cheapest endpoint contact at each internal site; plus the two end placements this exceeds 35 (already at m=7 the endpoint term is 32 and there are five internal contacts of weight at least 1). At m=6 the exact enumeration of 16 internal words gives {25,27,31,33,37,39,45,47,51}. Hence no one-apex completion of any order has H=35, including with all apex arcs freely chosen.

A seven-site witness is given by binary adjacency rows:
```
0101011
0000001
1100110
0110011
1101011
0100000
0010010
```
Exact Hamilton counts by last vertex are [2,11,1,3,1,12,5]. Deleting 1,2 leaves transitive order [4,0,3,6,5]. Every H=35 witness needs at least seven sites, since the order-six census (and padding by singleton vertices) excludes 35. Thus this example minimizes both order and deletion budget.

For comparison, the four-run one-apex word 1^a0^b1^c0^d has
H=3+(2^a−1)(2^b−1)+(2^c−1)(2^d−1)+2^(b+c)(2^a−1)(2^d−1).
Checking residues mod 3 of a,b,c,d yields exactly two patterns producing 7|H: (1,2,2,2) and its reversal. This agrees with the [seven-adic ladder](https://github.com/eliottcassidy2000/each-problem/commit/10e33379b36e568cbc5500b20706637eaaa162d3) and yields mixed prime atoms 7·61, 7·457, 7·5557 on words (1,5,2,2),(1,5,5,2),(1,2,2,11), respectively. It does not give H=35 or complete the mixed family.