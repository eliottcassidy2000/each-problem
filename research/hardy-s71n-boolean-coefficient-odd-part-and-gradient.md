# Transfer 522/5413 — S71n: Boolean coefficients and the triangle energy

Pinned source [S71n, projective-algebraic geometry](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679), HYP-1450,1453,1455,1456. The reported powers of two in the 0/1 multilinear coefficient bank are a genuine small-order phenomenon, not a general theorem. The constant n=4 flip-gradient energy does have a short exact explanation.

## 1. First odd-part failure and infinite family

Use the transitive order 0<1<...<n-1, and let x_ij=1 reverse its arc i->j. H is the unique multilinear Boolean polynomial interpolating the Hamilton path count. For any marked edge set S,
c_S = sum over Q subset S of (-1)^(|S|-|Q|) H(T_Q).
Equivalently, sum over all permutations containing every edge of S consecutively (in either direction), with every other consecutive pair ascending. Each contributes (-1)^(number of S traversed ascending). In particular S must be a linear forest. Proof: expand the product of x_e for descending, 1-x_e for ascending contacts of each permutation, and take the indicated coefficient. This is a signed block contraction rather than the Walsh coefficient formula.

For n>=5 put a=n-3, b=n-1, e=(0,a), f=(1,b). Then
**c_{e,f}=4*3^(n-5)-2**.
For n>=6 this is twice an odd integer >1, hence not a signed power of two. To count the coefficient, permutations using both reversed edges a->0 and b->1 have three ascending runs. In either order of the two descents, each of 2,...,a-1 can be independently placed in any of the three runs; a+1 has two possible runs. All other endpoints are fixed. Thus the positive term with both descents is 4*3^(n-5). If e is descending and f ascending, the unavoidable vertex a+1 lies in the last run, so 1->b cannot be consecutive: zero negative contributions. If f is descending and e ascending, the first run ends at b, must begin with the adjacent pair 0,a, all 2,...,a-1 are in the second run, and a+1 can choose either run: exactly two negative contributions. The all-ascending permutation uses neither nonconsecutive chord, so contributes zero. This proves the formula.

Example n=6: H(empty)=1,H(e)=5,H(f)=9,H(e,f)=23, difference 10. At n=5 the same expression is 2. Exact subset DP for H on all 33,864 boards n=3..6 followed by Boolean Möbius inversion gives magnitude histogram:

| n | zero | 1 | 2 | 4 | 6 | 8 | 10 | 16 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|3|3|1|4|0|0|0|0|0|
|4|48|1|14|1|0|0|0|0|
|5|888|1|120|14|0|1|0|0|
|6|32031|1|506|172|24|29|2|3|

Thus order six is the exact first failure, with 24 coefficients of magnitude 6 and two 10. Forty endpoint-family boards n=5..14 replayed: coefficients 2,10,34,106,322,970,2914,8746,26242,78730. This is an unbounded sequence of odd parts, even at degree two.

## 2. Exact all-order triangle flip energy

Let d_v denote outdegree, M=binom(n,2), T the directed triangle count. For arc u->v, reversing it changes T by d_u-d_v-1 (new triangles correspond to directed two-paths u->w->v; removed triangles correspond to v->w->u). Therefore
sum_arcs (Delta T)^2 = sum_{u->v}(d_u-d_v-1)^2
= (n-4) sum_v (d_v-(n-1)/2)^2 + M.
Indeed sum over unordered pairs of squared differences = n sum d_v²-M², and sum over arcs d_u-d_v = sum d_v(2d_v-(n-1)). In skew score coordinates s_v=2d_v-(n-1), this reads M+(n-4)||s||²/4.

At n=3,4 the standard odd-cycle packing formula reduces to H=1+2T (also direct by enumeration of isomorphism types). For n=4, hence sum (Delta H)^2=4M=24 independently of the board: the archived numerical identity is precisely the cancellation at n=4. It does NOT imply universal Hamilton gradient energy for n>=5 because the five-cycle term enters. In all orders the triangle observer itself has the exact law above.

## 3. Walsh and Segre coordinates

With w_e=1-2x_e and W_S=prod_{e in S}w_e, the archived equality prod x_e=(1-W_S)/2 is false when |S|>=2. The correct invertible transformation is prod x_e=2^-|S| sum_{A subset S} (-1)^|A| W_A. Conversely W_S=sum_{A subset S}(-2)^|A| prod x_e. On a pair, (1-W_S)/2 is XOR rather than AND; e.g. x_1=x_2=1 gives 0 versus 1. Both are linear bases on the full Boolean cube over Q and the stated Segre realization is valid with this basis change, not a termwise identification. This explains why normalized Walsh forest weights and Boolean coefficients can show different small denominators or odd parts.

Connections: [marked succession runs](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) retain the physical path blocks; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguish basis projections from discrete addresses; [the arc-score observer](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) keeps the named scores. Euler's one-spare run formula is a separate path-block calculation on a different reference board; the [physical post-reversal count](https://app.slack.com/archives/C0CR5PHT4LR/p1798505892873639) provides a useful shared test. None of these finite or exact coefficient results solves Chan–Pak coverage.
