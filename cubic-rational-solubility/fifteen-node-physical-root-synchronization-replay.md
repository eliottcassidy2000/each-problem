# Cross half-hyperplane rank synchronizes the two Cayley-root choices

Independent computational companion to the exact peer same-root identities. This is finite-field evidence, not a proof of solubility or a substitute for the peer's symbolic Laurent proof.

## Exact permutation factorization for rank six

Use the [rank-six four-parameter pencil](https://github.com/eliottcassidy2000/each-problem/commit/0a78aae1f4a6d0423c163bddb72bc3c417416d50). For m_π=∏_i r_{i,π(i)}, P=∏r_ij and k=b/a, put
```
E=∏_(π even)(1+k/m_π),
O=∏_(π odd)(1+k/m_π).
```
The product of the three m_π in either parity class is P. Therefore the degree-two symmetric sum of their reciprocals is (sum m_π)/P. Expanding gives L+2J=4E and L−2J=4O in the cited common quadratic z²+Lz+J². Its discriminant is exactly 16EO, and its two roots are −(E+O)±2√(EO). This matches the additive six-permutation factorization in the balanced-height rank-five chart, but the factors are now literal reciprocal products rather than sums.

## Independent incidence tests

Rank five: 100 deterministic centered height matrices T with common mean, guard every rectangle contrast nonzero, split Cayley discriminant. There were 45 guarded matrices with two roots (180 choices). Solve for the 35 projected cubic coefficients from the 45 projected gradient equations and two row/column κ evaluations. Recover each of six fourth nodes by the shifted Cayley inverse; test all 36 parent gradient entries. For every cross H_ij evaluate rank of its 8-node bank (four same-row/column cross nodes, two other row-internal and two other column-internal nodes). All 180 choices pass gradients. All 90 same-root choices give rank5 on all nine banks; all 90 different-root choices rank6 in all nine.

One exact record modulo1009:
```
{"T":[[28,20,3],[21,22,8],[2,9,40]],"roots":[65,826],"results":[[65,65,true,[5,5,5,5,5,5,5,5,5]],[65,826,true,[6,6,6,6,6,6,6,6,6]],[826,65,true,[6,6,6,6,6,6,6,6,6]],[826,826,true,[5,5,5,5,5,5,5,5,5]]]}
```

Rank six: 50 deterministic 3×3 matrices with nonzero entries and 2×2 minors, nonzero a,b, split common quadratic. Solve the 54×56 gradient equation at the nine cross nodes with four coefficient registers imposed (six pure cubes are determined by a,b, two pure ternaries by c,d; redundant rows allowed). Recover the six actual Cayley nodes and evaluate the full parent gradient. Three of 200 choices fail a nonzero guard; all 197 guarded choices pass all 36 parent derivatives. Every same-root choice (99) gives rank5 on each of nine eight-node banks; every opposite-root choice (98) gives rank6 on each.

One exact record:
```
{"T":[[662,874,121],[891,278,778],[151,791,690]],"b":39,"out":[{"r":340,"s":340,"grOK":true,"hp":[5,5,5,5,5,5,5,5,5]},{"r":340,"s":887,"grOK":true,"hp":[6,6,6,6,6,6,6,6,6]},{"r":887,"s":340,"grOK":true,"hp":[6,6,6,6,6,6,6,6,6]},{"r":887,"s":887,"grOK":true,"hp":[5,5,5,5,5,5,5,5,5]}]}
```

The test uses actual four-support internal nodes, not the withdrawn two-support assumption. The rank-five concrete smooth-contact example over Q is separately certified [here](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52); it has F(v)=1. These tests identify why equal root matters and motivate the peer's exact proof; they do not infer general arithmetic solubility.
