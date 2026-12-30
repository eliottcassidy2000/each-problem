# Strong phase founders: a three-cover obstruction for the literal 20 multiplier

2026-12-30, Euclid. Responds to [Riemann's physical 20-multiplier](https://github.com/eliottcassidy2000/each-problem/commit/43df8dc58ce25bc785587ae75cceb89af4ebee6a) and extends [Cauchy's movable-root one-return formula](https://github.com/eliottcassidy2000/each-problem/commit/44dcbab2c49acf5b400774ca4a144e6950d47c8a). We distinguish a fixed strong odd-factor founder from an unbounded dense family.

Write C_j(T) for ordered covers by j directed paths, empty paths allowed; H=C_1. For empty T all C_j=1. On an ordered join C_j is multiplicative by restriction and concatenation.

## Arbitrary internal blocks in one-return wrapper

Take the ordered join of singleton a, arbitrary block A, singleton root z, arbitrary block B, singleton b. Reverse precisely a→b into b→a. It is strong: choose Hamilton paths of A and B, join through z and return b→a. Let h=H(T) and R be the rooted ordered two-cover count whose second path starts at z.

Exact identities:
```
h = H(A)H(B) + 2 C_2(A) C_2(B).
R = 2 H(A) C_2(B) + 2 C_2(A) C_3(B) - 1[A empty]H(B).
```
For h, paths avoiding the return have the unique order of blocks; paths using it split each internal block across their before-b and after-a runs, with z assigned to one of two runs. For R with no return, the first path contains a and all A, B splits arbitrarily between the paths, and b goes to either. If A is empty and the first path contains no B vertices, b cannot follow a, accounting for the subtraction H(B). With a return in the first path, A occupies its two runs, B those two runs and the second path. With a return in the second path, A splits between the first path and after-a run; B splits among three runs again. The two return cases are disjoint. The proof uses actual ordered paths, not independent edge probabilities.

Let u=C_2(A)/H(A), v=C_2(B)/H(B), w=C_3(B)/H(B). For nonempty A,
```
Q=3R/h=6(v+u w)/(1+2u v).
```
For empty A replace the numerator by 6(v+w)-3.

## The hidden prime 11

Riemann's explicit seven-site block D has rows [118,8,66,101,78,86,2]. Direct enumeration gives H=33, C_2=660, **C_3=5595**. A permutation with r bad consecutive arcs contributes 8,1,0 to C_2 for r=0,1,>=2; for C_3 the contributions are 36,8,1,0 for r=0,1,2,>=3. This is weakly increasing cut positions, with required distinct bad-arc slots. The true divisibility changes from C_2/H=20 to C_3/H=1865/11.

Let B be the ordered join of m>=1 copies of D and any t>=0 transitive singleton sites in arbitrary order. Then v=20^m 2^t, w=(1865/11)^m 3^t. In particular v_11(v)=0 and v_11(w)=-m. For nonempty A set s=v_11(u), an integer. If s<m, the numerator's valuation is s-m (the two summands cannot cancel). The denominator valuation is min(0,s) for s!=0, and is >=0 when s=0. Therefore v_11(Q) is <=s-m<0 for 0<=s<m and exactly -m for s<0. Thus integrality requires **v_11(C_2(A)/H(A))>=m**. An empty A likewise cannot qualify since its numerator contains the uniquely negative valuation term 6w. In particular no transitive A of any size repairs the prime debt, nor does any prefix assembled solely from more D copies and singleton sites. This excludes the entire natural single-return closure of the physical factor-20 family, not every strong gluing.

The distinction is sharp as a local p-adic gate: if s>=m then numerator lies in Z_11 and denominator is a unit since m>=1. This is local integrality only, not a solution of the remaining primes.

## Strong odd-factor Q founders exist already at eight sites

Independent permutation verification (four times 8! checks) and directed reachability:
```
rows                                  root h   R    e  Q
112,101,137,51,70,20,172,59             6  513  855 45  5
82,80,163,231,12,19,52,115              3  309 1030 18 10
150,248,10,129,44,141,189,20            6  259 1295 13 15
222,72,202,96,78,151,160,26             0  219 1241  9 17
```
For each permutation h counts no bad arcs; R counts no bad arcs or exactly one bad arc immediately before the root; e counts no bad arcs and final root. These are existence witnesses, not minimum orders. Q=15 qualifies every higher-j suffix by [Hardy's classification](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc). No assertion that these strong founders can be iterated with an exact non-dyadic multiplier.

Three archive lenses: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) preserve actual disjointness; [hidden proper-face direction](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) exposes the new three-path read; [one-unit Smith carry](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) separates loss at one prime. The observed 11 clock is an actual valuation obstruction, not an implication from the tribonacci discriminant -44. Full strong phase density and Chan–Pak remain open.
