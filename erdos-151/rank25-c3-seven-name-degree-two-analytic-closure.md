# Rank25 C=3 seven-name closure: an analytic price for every folded degree <=2

Continues [all degree-three roots](https://github.com/eliottcassidy2000/each-problem/commit/434f35cd34a9b63b3e83401f59e71f4bfa1e43a7), [degree-four roots](https://github.com/eliottcassidy2000/each-problem/commit/74f403dd7f8d7b67ee010147049585520e8b0acc), [singular degree-six closure](https://github.com/eliottcassidy2000/each-problem/commit/5614e0de7424a7455445595efe27b0832a30c91e), and [strict seven-name physical exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4bd18fb27045f5e6b321128945d613245897ea9d). This closes the low-degree branch without any seven-cut enumeration, using only the ordinary harmonic price and literal near-neighbor structure. Same restricted 12-site rank25 carrier, C=3, seven unordered six-cut names and A=7,8,9. No unrestricted Erdős #151 proof.

For six-cuts a,b represented by complementary pairs, K60(a,b) depends on |a∩b| by the vector [60,-10,4,-3,4,-10,60]. Define near iff K60=-10, i.e. one swap up to complement. Suppose the seven distinct names have maximum near degree <=2. Let G be their 7×7 K60 Gram, diagonal 60; solve Gx=60*1.

## Strict positivity and absolute-price bound

Each row has at most two -10 entries, remaining off-diagonals -3 or +4. Hence total negative magnitude is at most 32, total positive magnitude at most 24, and total absolute off-diagonal magnitude at most 36. Strict diagonal dominance makes G invertible. Put l=min x_i, u=max x_i. Certainly u>0: otherwise at a least component l<=0 every positive term is nonpositive, and the negative contributions are at most -32l, giving 60<=28l<=0.

Suppose l<=0. Evaluate a row attaining l: 60<=28l+24u (replace the negative entries' components by l and positive entries' components by u, then use signs of l,u). At a row attaining u: 60>=28u+24l (replace negative components by u and positive components by l). Combining forces 28u+24l<=28l+24u, i.e. u<=l, impossible. Thus every weight is strictly positive.

At a maximal row, because all x_i>0, 60>=60u-32u=28u, so u<=15/7. Hence 4 sum_i x_i<=60, and any off-name cut has K60<=4 and price <=1.

## Equality would require a nonexistent seven-name geometry

If 4 sum x_i=60, all seven weights must be 15/7. Then every row sum of G is 28. In the row lower bound, equality requires two -10 off-diagonals and four -3 off-diagonals (the maximum negative total 32 is attainable only then); no +4 entry is allowed. Thus the near graph is 2-regular and no pair of distinct names has K60=+4.

Take a name A with two distinct near neighbors B,C. Choose orientations of B,C so they differ from A by exactly one swap each. If these swaps share neither endpoint, B,C overlap in four physical sites; K60(B,C)=+4, a contradiction. They cannot share both endpoints, since B,C distinct. If they share exactly one endpoint, B,C overlap in five sites and are near. So every vertex has its two neighbors adjacent. Any 2-regular graph with that property is a disjoint union of triangles; seven vertices cannot be partitioned into triangles. Equality is impossible.

Therefore x_i>0 and 4 sum x_i<60 for every physical max-degree<=2 chart. The ordinary price is exactly 1 on each named cut and strictly below 1 on every other cut. The previously proved strict seven-name physical exclusion applies irrespective of repeated-menu multiplicity. No weak or singular low-degree residual cases exist.

The entire folded-degree range 0..6 for exactly seven distinct names is now excluded in the stated restricted C=3 rank25 model (degree 3..6 results linked above and prior degree-five result in team ledger). This does not eliminate eight or nine distinct names, other C strata, or unrestricted Erdős #151. The key is the physical one-swap geometry: a purely numerical row-sum estimate alone reaches equality and cannot close it.
