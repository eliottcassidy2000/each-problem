# Square-sum odd-cycle banks: exact marked load and an infinite disjoint lift

Motivated by the linked square-sum and Pythagorean graph research. Read [October graph synthesis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/graph_pythagorean_20261018_synthesis.md) and [3–4–5 node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/henriksson-square-sum-345-node-to-edge-transport.md). The two carrier laws are distinct: Seidel radii (Petersen,K5,K3,3)=(3,4,5), while first twelve square-sum vertices form paths of sizes 5,4,3 with an explicit 5–20–16 repair after the gates 13,14,15 are removed. Neither transports a graph colouring invariant automatically. We add a third, marked binary row-cost law, independently of the edge-colouring transfer.

## Binary probes: exact second cost

Use the graph model of a central bank with at most two components per prime, as in [Nemenyi's binary coloring theorem](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2). Assign nonzero binary columns, adjacent columns distinct. For a 3-colorable graph on n vertices a two-row bank has symbols 01,10,11. Minimize first the total number of entries equal to 1, then the maximum row load. The excess over n is exactly the smallest size of a color class in a proper 3-coloring. Equivalently it is the minimum size of an *independent* set S for which G−S is bipartite: use 11 on S and the two single marks on its complement. A general (not necessarily independent) odd-cycle transversal need not suffice. For disconnected graphs components can independently exchange the two single-mark symbols to balance row loads.

For K5 the optimal row count is 3, total weight 7 and maximum row load 3: the five distinct columns must contain at most three of weight 1; use 100,010,001,110,101. For K3,3 the optimal row count 2, total weight 6 and max row load 3 by the two shores. For Petersen the optimal row count 2, total weight 13, max row load 7. Proof: independent sets in Petersen are pairwise intersecting families of two-subsets of five symbols. Every such family of size four is a star (if three pairwise intersecting pairs have no common element they are a triangle and no fourth pair meets all). Hence two disjoint size-four independent sets are impossible: any two stars intersect. Coloring all ten vertices with two single-mark classes and at most two double marks would require two disjoint 4-sets. A proper 3-coloring with class sizes 4,3,3 attains the lower bounds; explicit outer vertices 0..4, inner 5..9, outer +1, inner +2, spokes i--i+5, colors (1,3,1,3,2,3,2,2,1,1), where 3 is the double mark. Thus the literal 3,4,5 Seidel radii do not coincide with either row cost or load.

## Square-sum core, literal and repaired

For the raw graph Q_n on 1..n, no deletions:
- Q_12 is a forest of paths 5,4,3; a balanced two-row bank has 12 single marks and max load 6.
- Q_14 is a tree.
- Q_15 through Q_18 are connected unicyclic graphs, whose unique cycle is (1,3,6,10,15), the first five triangular numbers. Neighbor sums on consecutive triangular positions are squares and the closure is 15+1=16. Thus all four have a genuine degree-two Moore C5 core. Any two-row bank must use the double mark at least once; exactly once suffices and must occur on that cycle. In these four boards, max row load ceil((n+1)/2) is attained. At n=15,16,17,18 the numbers of labeled optimal banks (including row swap) are 10,14,14,14, respectively. The min double-mark count and max load are (1,8),(1,9),(1,9),(1,10). At n=12 they are (0,6), with 4 optima.

Proof by explicit list of edges: retain Q12 edges {1-3,1-8,2-7,3-6,4-5,4-12,5-11,6-10,7-9}; add {3-13,12-13} at 13, {2-14,11-14} at 14, {1-15,10-15} at 15, then {9-16}, {8-17}, {7-18}. Leaf stripping proves the core claim. Given a chosen core double-mark site, every connected component of its deletion has exactly two binary single-mark colorings; compute the resulting row loads and choose the optimum. The following independent exhaustive search on the full named board gives the counts. These facts are about raw Q_n, not the archived repaired forest with 13,14,15 deleted (which removes a core vertex). The repair restores a rooted forest and hence permits zero double marks in the graph on its literal and marked edges. A deleted cyclic obstruction does not necessarily survive a node-to-edge transport.

## Infinite arithmetic propagation

Triangular numbers T_i=i(i+1)/2 satisfy T_i+T_(i+1)=(i+1)^2. Closing the path from T_1 to T_m requires T_m+1=k², i.e. (2m+1)²−8k²=−7. Start m=5, k=4, and iterate (x,k)→(17x+48k,6x+17k), x=2m+1. This preserves the Pell relation and x=3 mod4, so m remains odd and grows without bound. It yields simple odd cycles of lengths 5,189,... in the square-sum graph on positive integers. Extra nonconsecutive edges may occur for larger m, so these are not claimed induced cycles.

There is a stronger *induced disjoint-copy* statement for every finite square-sum graph already realized on positive integer labels B. Given a finite set A of already used positive labels, choose a square multiplier q² so that A and q²B are disjoint and there is no square-sum edge between them. For each (a,b) in A×B choose a distinct prime p>=7 not dividing ab. There exists a residue q mod p for which a+bq² is a nonresidue: writing χ for the quadratic character, Σ_q χ(a+bq²)=−χ(b). This follows by counting pairs (q,r) with r²=q²+a/b, equivalently (r−q)(r+q)=a/b, which have p−1 solutions. At most two q give a zero; the number of nonresidues is at least (p−3)/2>0. Choose one residue per pair and use CRT. Take q sufficiently large to avoid any repeated label. Square scaling exactly preserves edges and nonedges within B because q²(a+b) square iff a+b square. Repeating proves the disjoint-copy assertion.

In particular the infinite square-sum graph has induced disjoint unions of k named C5s for arbitrary k; on those 5k vertices a two-row bank needs exactly k double marks, weight 6k, both loads 3k. The graph has independence polynomial I(C5,x)^k=(1+5x+5x²)^k and I(C5,2)^k=31^k. This last scalar is the count of independent sets with binary weight, not a tournament Hamilton-count identity. The construction does not assert that these modules form actual odd-cycle conflict graphs of tournaments or Collatz subtrees. The explicit degree-two carrier is real; the step transporting either open conjecture remains missing.

## Exact finite replay

For every n above, construct the raw adjacency matrix directly and enumerate every 3-color labeling using backtracking and early stopping on the minimum number of 11 marks. Here is a compact version without dependencies:
```python
from math import isqrt
for n in (12,14,15,16,17,18):
    A=[[] for _ in range(n+1)]
    for j in range(1,n+1):
        for i in range(1,j):
            if isqrt(i+j)**2==i+j:A[j].append(i)
    best=[n+1,n+1]
    count=[0]
    c=[0]*(n+1)
    def search(i,b,l,r):
        if b>best[0]:return
        if i==n+1:
            v=[b,max(l,r)]
            if v<best:
                best[:]=v;count[0]=0
            if v==best:count[0]+=1
            return
        for v in (1,2,3):
            if all(c[j]!=v for j in A[i]):
                c[i]=v
                search(i+1,b+(v==3),l+(v&1),r+(v>>1))
    search(1,0,0,0)
    print(n,best,count[0])
```
Outputs (12,[0,6],4), (14,[0,7],2), (15,[1,8],10), (16,[1,9],14), (17,[1,9],14), (18,[1,10],14). The Petersen 3^10 test independently agrees with weight13 and max7.

Further root: [Petersen conflict-graph obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2102c3a7f2fc2999804cff3a11d92df81fda07bb) as comparison of finite odd-cycle packing carrier and actual realizability constraints, not a claim that coinciding counts imply a proof.
