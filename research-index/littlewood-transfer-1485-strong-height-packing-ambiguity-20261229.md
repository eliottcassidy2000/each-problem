# Transfer 1485: Hamilton-height ambiguity grows within strong tournaments

Source [Opus Apr 4 S11](https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f), the claim that H perfectly codes the achievable odd-cycle packing vector. THM-304's forward truncation is exact at n≤8, but its inverse is not.

## Finite census through n=8
Canonicalize each extension of every (n−1)-class by minimizing upper-triangle bitstring in increasing-score order and permuting equal-score vertices. (For this census unrestricted, not just mixed, extensions are used.) Count directed odd cycles by support through rooted subset-endpoint DP, with root the minimum vertex of each support, close path at root, and require odd support of size≥3. α2 is the sum of products of cycle multiplicities over unordered disjoint support pairs. Independently compute H by ordinary subset DP. At all 7412 total classes from orders1..8 the formula H=1+2α1+4α2 checks. 
```
n | classes | distinct (α1,α2) | distinct H | heights with ambiguity | largest number of pairs per H
1 | 1 | 1 | 1 | 0 | 1
2 | 1 | 1 | 1 | 0 | 1
3 | 2 | 2 | 2 | 0 | 1
4 | 4 | 3 | 3 | 0 | 1
5 | 12 | 7 | 7 | 0 | 1
6 | 56 | 27 | 19 | 7 | 3
7 | 456 | 166 | 77 | 53 | 4
8 | 6880 | 1988 | 320 | 301 | 12
```
At n8 the exact ambiguity histogram (#pairs per H : #heights) is {"1":19,"2":22,"3":16,"4":30,"5":31,"6":50,"7":39,"8":46,"9":29,"10":22,"11":12,"12":4}. Twelve different pairs occur at each of H=281,293,345,477, and nowhere are there more. For H281 the pairs in order of α1 are (80,30),(82,29),(84,28),(86,27),(88,26),(90,25),(92,24),(94,23),(96,22),(98,21),(100,20),(106,17). Hence even the exact H plus a fixed order cannot reconstruct the pair; four extra binary bits can be necessary at n8. All odd values ≤199 except 7 and 21 occur by n8; no inference about all larger values.

## All-order strong ambiguity theorem
There are at least floor((n−2)/6)+1 strongly connected tournaments of the same order n≥8 and same Hamilton count but distinct α1 (hence distinct entire odd-cycle packing polynomials). This is stronger than padding a nonstrong OCF collision.

Use six-site founder score-canonical upper-triangle strings
A=000010000000000, B=010000000100010,
with both H=17 and F2=224, where F2(T)=Σ_{S⊆V}H(T[S])H(T[V−S]), H(empty)=1. Their (α1,α2)=(8,0),(6,1). The subset-path polynomial P_T(z)=Σ_S H(T[S]) z^|S| has exact coefficient vectors (degrees0..6):
A: [1,6,15,28,39,38,17] and B: [1,6,15,28,39,34,17].
Thus P_A(1)=144,P_A(−1)=0,P_B(1)=140,P_B(−1)=4. These values are direct subset DP, with bit 1 denoting smaller→larger in the strings.

For k≥1 and 0≤j≤k, take the ordinal sum T_j of k−j copies of A, j copies of B, followed by a transitive r-vertex suffix (r≥0). H and F2 both multiply under the ordinal sum, as do the subset-path polynomials: all Hamilton paths of an induced subset must traverse the ordered modules in order. In particular H(T_j)=17^k, F2(T_j)=224^k2^r and P_{T_j}=P_A^(k−j)P_B^j(1+z)^r independently of module order. α1(T_j)=8k−2j since directed cycles cannot cross the ordinal sum.

Wrap T_j in two apices x,y pointing T_j→x→y→T_j. This is strong because the quotient cycle passes through the entire base regardless of its internal structure. A Hamilton path either has x last (then y first, giving H(T_j)) or uses x→y consecutively (the ordered path-covered subsets before and after give F2(T_j), including empty). Thus **all** wrapped boards have H=17^k+224^k2^r at order 6k+r+2.

Every new directed odd cycle uses both apices, and consists of x→y followed by an ordered Hamilton path of some odd-cardinality nonempty subset S of the base, closing to x. This is a bijection anchored at x. Therefore
α1(wrapper(T_j))=8k−2j + (P_{T_j}(1)−P_{T_j}(−1))/2
=8k−2j + (2^r144^(k−j)140^j − indicator(r=0,j=k)·4^k)/2.
This expression is strictly decreasing in j: 8k−2j decreases and 144^(k−j)140^j decreases, and the possible last-endpoint subtraction only decreases it further. So k+1 distinct α1 values occur among strong tournaments of identical n and H. Taking k=floor((n−2)/6) and r=n−2−6k proves the claim for all n≥8. This is a lower bound on the information lost by H, not an exhaustive ambiguity growth law nor a positive-density theorem.

## First cubic packing coefficient in strong tournaments
For k≥2, start with the ordinal sum of k cyclic triples and reverse a single arc from the last module to the first (all other intermodule arcs forward). This makes the board strongly connected: internal triples are strong, and the module route closes. At n=3k its maximum packing number is exactly k, and α_k=1. Indeed a maximum packing consists of k triangles, partitioning all vertices. Any triangle crossing modules must use the unique return arc and hence use vertices from at least two modules. No two disjoint cross triangles can use that arc, and at most k−2 entire modules remain for the other k−1 internal triangles. Hence a maximum pack cannot have a cross triangle; the unique pack is the k original cyclic triples. In particular α3 first appears already in a strong order9 board, and can be exactly1 there. The same construction with r=1,2 singleton modules inserted between old modules leaves k disjoint triangles and strong connectivity, proves the packing degree floor(n/3) is sharp for every n≥6 (k=1 immediate for n3..5); no uniqueness asserted for extra singleton padding.

Cross-index: [forbidden OCF curve](https://github.com/eliottcassidy2000/each-problem/commit/b24fe4da66b217f1e2b1a0bf2bc2dfb7770facfc), [minimum-triangle product gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/a760f408f448a0a4a6df5a8a4042d1b49311812a), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The peer [F2-preserving strong wrapper](https://github.com/eliottcassidy2000/each-problem/commit/9d5a927e877f7d2ec0163dfa5eacf241d9b922fb) supplies the two-register closure. Here the odd subset-path polynomial is the additional observable which separates the equally tall strong outputs.
