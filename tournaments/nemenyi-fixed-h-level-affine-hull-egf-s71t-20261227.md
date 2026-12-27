# All fixed Hamilton levels have eventual full affine hull and exact counting EGF

Source [S71t](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce). The archived small affine H=3 level is exceptional, and naively replacing the golden ratio by 2 works through n5 (packing polynomial degree≤1), not only through n4. Here is an all-order statement about fixed levels.

For any achievable count h, take a witness B on b vertices. At every n≥b+2, append an ordinal transitive spectator block of n−b vertices. Swapping the order of two adjacent spectators changes exactly their mutual arc and leaves H unchanged. By relabeling, every cube basis vector arises as a difference of two tournaments in the H=h level. Therefore its affine hull is the entire orientation cube. The level is a proper subset whenever n≥3 (transitive versus one C3 plus spectators give distinct counts), hence it is **not affine**. This holds for every fixed achievable h and gives an explicit onset bound based on a single witness.

H=3 occurs exactly with one directed triangle SCC and singleton spectators. Its exact labeled count is 2 binom(n,3)(n−2)!=n!(n−2)/3. At n3 the two orientations form an affine line (an omitted exception to the archive). At n4 it is indeed an affine 4-flat of size16: with lexicographic six orientation bits, binary inner products with masks 30 and45 are respectively 1 and0. This follows from the 16 explicit masks [2,5,9,14,16,23,27,28,35,36,40,47,49,54,58,61], checked by DP, or by choosing a cyclic triple and making the other vertex dominate it or be dominated. For n≥5 its hull is full by the padding argument.

## Finite alphabet gives exact fixed-level enumeration

For h fixed, let the alphabet consist of all strong nontrivial tournament isomorphism types C with H(C) dividing h. This is finite: c_odd≥floor((|C|−1)^2/4) from the marked cycle-extension bound, so H(C)≤h bounds |C|. Give C the weight w(C)=1/|Aut(C)|. Ordered SCC decomposition gives the exact labeled exponential generating function of the H=h level:

    E_h(z)=sum_{ordered words C_1,...,C_r; product H(C_i)=h}
             [product w(C_i)] z^(sum |C_i|)/(1−z)^(r+1).

The empty word occurs only for h=1. The factor (1−z)^(-r−1) inserts arbitrary runs of singleton SCCs in each gap. The word set is finite since each nonsingleton strong component has H≥3 and r≤log_3 h. Therefore the labeled count divided by n! is eventually a polynomial in n of degree equal to the maximum feasible r, with a positive leading coefficient. This is an exact SCC word enumeration, independent of any geometric analogy.

Examples:
- H=1: E=1/(1−z).
- H=3: E=z³/[3(1−z)²].
- H=5: E=z⁴/(1−z)² (unique strong4, trivial automorphism).
- H=9: E=2z⁵/(1−z)²+z⁶/[9(1−z)³]. The 240 labeled strong5 witnesses contribute weight2; larger strong components cannot have H9 by the quadratic fence.
- h=3^m: r=m possible only by m C3's, so normalized count has leading coefficient 1/(3^m m!), with lower-component words contributing lower degrees.

The peer's [silent-flip shells](https://github.com/eliottcassidy2000/each-problem/commit/ac5f494a80a96bc3305e05a380c9c264c22a444d) also require actual named module sizes; here ordinal padding proves full affine span even for extremely sparse fixed-count levels.