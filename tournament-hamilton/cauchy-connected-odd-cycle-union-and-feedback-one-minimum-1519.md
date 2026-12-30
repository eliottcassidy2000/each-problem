# Connected odd-cycle unions and the feedback-one minimum

Transfer 1519: [opus 2026-05-28 S5](https://github.com/eliottcassidy2000/math/commit/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d). This closes HYP-1755 in its stated arbitrary odd-cycle version, verifies HYP-1753 via the preceding transfer, and refutes HYP-1754 with an especially small named construction.

## Connected union theorem
Let C₁,…,Cᵣ be distinct directed odd cycles in a tournament; assume the intersection graph on these r cycles is connected. Let U be their union, of size N. T[U] is strong: travel along cycles in a chain of intersecting cycles, using a shared vertex at each transition. Consequently the induced subtournament contains at least
```
N−2 + sum_{odd l, 5≤l≤N} ceil(N/l)
```
distinct odd cycles. The first term is Moon–Moser's triangle bound; each other term follows from Moon's vertex-pancyclicity: every vertex belongs to a cycle of length l, and each such cycle covers l vertices. No disjointness of these covers is needed. It follows that at least the displayed bound minus r additional odd cycles (if positive) lie wholly inside U.

For r=3, connectedness already suffices, not just pairwise intersection. A union of three distinct odd cycles cannot have N≤4 (a strong four-tournament has exactly two odd cycles). At N=5 the lower bound is four; at N≥6 it is at least six. Thus a fourth odd cycle exists inside the union, proving HYP-1755 for arbitrary odd lengths and even for an intersection path instead of a triangle. This proof also avoids sampling. The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/11ef452b45594cd6e06d8d5a0e932e608ac41da6) proves H=21 globally impossible, and provides explicit H=63 at eight. Below is a different witness with a single feedback vertex.

## Exact feedback-one spectrum formula
Take a transitive spine of n vertices, in order 1,…,n, and adjoin a vertex x. Mark a position A when x→i and B when i→x. The board is strong iff the first mark is A and the last B: these conditions are necessary by the extreme spine vertices, and sufficient by the cycle x→1→…→n→x. Every odd cycle uses x, so the Grinberg–Stanley odd-cycle formula is H=1+2c, where c is the number of odd cycles. A cycle has first spine vertex i marked A, last j marked B, i<j, and an even-sized subset of intermediate vertices (to make the total cycle length odd). Therefore
```
H=1+2 sum_{i<j, A_i,B_j} w(j−i),
w(1)=w(2)=1, w(d)=2^(d−2) for d≥2.
```
For the eight-vertex board with seven-spine word ABBAABB, the eight eligible weights are 1,1,8,16,1,2,1,1. Their sum is 31; H=63 exactly. This is an elementary counterexample without any DP or probabilistic search. Its first possible order is eight by the exact seven-spine census in transfer 1518.

## Exact minimum within the strong feedback-one subclass
Each inner position i must contribute at least min(w(i−1),w(n−i)): a B pairs with the mandatory first A, an A pairs with the mandatory last B. The mandatory endpoints contribute w(n−1). Other A-before-B internal pairs can only add positive weight. The lower bound is attained by marking B on the first half of the inner spine and A on the second half (any allowed middle tie), which avoids all internal A-before-B pairs. Thus
```
H_min(n+1)=1+2[w(n−1)+sum_{i=2}^{n−1}min(w(i−1),w(n−i))].
```
Equality precisely requires every inner mark to attain the endpoint minimum, and the inner word to be B* A*. For even n=2k≥4, sum_{d=1}^{k−1}w(d)=2^(k−2), giving H_min=1+2^(2k−2)+2^k. For odd n=2k+1≥5, the corresponding sum plus the middle weight gives H_min=1+2^(2k−1)+3·2^(k−1). The small spine lengths two and three yield 3 and 5. These are not the unrestricted minimum: [Busch](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) proves the exponential lower rate 5^(1/3) attained in suitable congruence classes, whereas this feedback-one restriction has rate 2. Already at board size ten the minimum here is 153, while the unrestricted sharp lower example at size ten has 125 paths.

Exact enumeration of all words with fixed endpoint marks through spine length fourteen returned:
```
[{"n":2,"min":3,"k":1,"arg":["10"]},{"n":3,"min":5,"k":2,"arg":["100","110"]},{"n":4,"min":9,"k":3,"arg":["1000","1010","1110"]},{"n":5,"min":15,"k":2,"arg":["10010","10110"]},{"n":6,"min":25,"k":1,"arg":["100110"]},{"n":7,"min":45,"k":2,"arg":["1000110","1001110"]},{"n":8,"min":81,"k":1,"arg":["10001110"]},{"n":9,"min":153,"k":2,"arg":["100001110","100011110"]},{"n":10,"min":289,"k":1,"arg":["1000011110"]},{"n":11,"min":561,"k":2,"arg":["10000011110","10000111110"]},{"n":12,"min":1089,"k":1,"arg":["100000111110"]},{"n":13,"min":2145,"k":2,"arg":["1000000111110","1000001111110"]},{"n":14,"min":4225,"k":1,"arg":["10000001111110"]}]
```
Replay:
```python
from itertools import product
def w(d): return 1 if d<=2 else 2**(d-2)
def H(word):
    return 1+2*sum(w(j-i) for i in range(len(word))
        for j in range(i+1,len(word)) if word[i] and not word[j])
assert H((1,0,0,1,1,0,0))==63
for n in range(2,15):
    words=[(1,)+v+(0,) for v in product((0,1),repeat=n-2)]
    h=min(map(H,words))
    assert h==1+2*(w(n-1)+sum(min(w(i),w(n-1-i)) for i in range(1,n-1)))
```

## Cross-archive interpretation
[The S5 SCC reflection](https://github.com/eliottcassidy2000/math/blob/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d/07-reflections/thm343-complete-proof-via-scc.md) supplies the local-to-global union mechanism; [the alpha-vector census](https://github.com/eliottcassidy2000/math/blob/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d/04-computation/h21_structure_s5.py) kept full disjointness, whereas the feedback-one stratum reduces it exactly; [the H-spectrum sampler](https://github.com/eliottcassidy2000/math/blob/7c43cd86fe4cb39674bcd6d8fadd0cf1335a3e9d/04-computation/forbidden_h_n7_s5.py) did not establish a global H=63 exclusion. The endpoint cut is analogous to the [carousel repair kernel's common boundaries](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0): local opposite-mark choices remove all interior conflicts, rather than estimating them independently. This does not settle the entire odd spectrum or a higher feedback-size extremum.
