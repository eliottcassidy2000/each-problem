# S6037 — sharp rational Euclidean dimension four for six equal-opposite square chords, at the first integer center 65

Source [prime-current tetrahedra, fruit return and planar square obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_flow_tetrahedron_magic_fruit_20261209/README.md). Its Hadamard arms U,V,W have equal norm and opposite edges U±V, etc. It rules out a rational plane carrying all six rational chord lengths with square center, but left higher-dimensional feasibility open. We find a simple 2-adic obstruction to ordinary rational Euclidean dimension three, *and an explicit rational Euclidean four-dimensional realization with six distinct integer edge lengths at the first possible integer center 65*. This is a six-edge scheme, not a 3x3 magic square of distinct squares.

## 1. The exact 2-adic obstruction in arbitrary rank

Suppose k rational vectors in a rational positive definite metric space have common squared norm C²/2, C nonzero rational, and for each pair the lengths of sum and difference are rational. Write

    A_ij=||U_i+U_j||/C, B_ij=||U_i−U_j||/C,
    A_ij²+B_ij²=2, s_ij=2<U_i,U_j>/C²=A_ij²−1.

For any rational A,B satisfying A²+B²=2, both are 2-adic units. If their valuations are distinct, the valuation of the sum is twice the smaller, impossible since it is one. If equal, after extracting the common power of two both are odd units so their squared sum has valuation one, forcing the common valuation zero. Every odd 2-adic rational square is 1 mod8, hence s_ij in 8 Z_2.

The normalized Gram M=(2/C²)Gram has diagonal 1 and offdiagonal in 8 Z_2. Its determinant is 1 mod64, because each nonidentity permutation term has at least two off-diagonal factors. In particular it has full rank k. This proves the earlier planar obstruction for three arms without choosing a complex chart, and generalizes it to any number of arms in any rational positive definite metric.

If the ambient space is ordinary rational Euclidean Q^k and k is odd, the determinant of the Gram must be the square of the determinant of the rational coordinate matrix. But its 2-adic valuation is 2k v2(C)−k, an odd integer. Contradiction. Thus k=3 needs ambient rational Euclidean dimension at least FOUR, not merely rank three. An arbitrary rational metric in rank three is not excluded by the square determinant test; the distinction matters. More locally, ordinary integral Gram-Schmidt over Z_2 gives pivots 1 mod8 in M, hence squares, so M is 2-adically isometric to I_k. The normalized form is rigid, even if the ordinary real geometry admits all the angles.

## 2. Four-dimensional witness

Use rational unit directions in Q^4:

    u=(1,0,0,0),
    v=(24/25,7/25,0,0),
    w=(840,816,68,153)/1183.

They have squared norms one: notably 840²+816²+68²+153²=1183². Their three pair dots are

    (24/25, 120/169, 3696/4225).

For these dots the six numbers 1±dot are exactly

    (49/25,1/25), (289/169,49/169), (7921/4225,529/4225).

Take the rational linear map T on Q^4 sending (x1,x2,x3,x4) to ((x1+x2)/2,(x1−x2)/2,(x3+x4)/2,(x3−x4)/2), so T^T T=I/2. Define U=65Tu,V=65Tv,W=65Tw. They have the required squared norm 65²/2. The sum/difference lengths are now **91,13; 85,35; 89,23**. All are positive distinct integers, every pair has square sum 2·65²=8450. The actual four tetrahedron locations are obtained by inverse Hadamard:

    P0=(U+V+W)/2, P1=(U−V−W)/2,
    P2=(−U+V−W)/2, P3=(−U−V+W)/2.

The six edge vectors, up to sign, are precisely the six specified sum/differences. This is a genuine rational-coordinate 4D metric witness, not a formal positive matrix with unspecified embedding.

One useful construction route: the complementary rational chord pairs (7/5,1/5) and (17/13,7/13) have norm²2. Their complex product divided by (1+i) gives (89/65,−23/65), also norm²2, and its squared component minus one gives the third desired normalized dot 3696/4225. Once the three dots are fixed, their normalized Gram determinant numerator over denominator (17850625)² is 500406570625 = 71825²·97. Since 97=4²+9², the two final coordinates exist rationally; simplifying produces exactly 68/1183 and 153/1183. This is the constructive role of the fourth Euclidean coordinate. In contrast the same determinant is not twice a rational square, as the 2-adic test predicts.

## 3. Why center 65 is genuinely first (and still not magic)

If C is positive integer and all chord lengths are positive integer, the number of distinct unordered nondegenerate complementary pairs a<b with a²+b²=2C² is

    ( product_(p≡1 mod4, p|C)(2 v_p(C)+1) −1 )/2.

Indeed a,b are both odd after removing any common dyadic factor, neither can be zero, (C,C) is the one diagonal pair, and the standard Gaussian-integer count gives r2(2C²)=4 prod(2e+1). Diagonal accounts for four signed ordered solutions, each other positive pair for eight. Any p≡3 mod4 gives no orientation factor. Below 65 there is at most one split prime factor, with exponent at most two (smallest exponent-three possibility is 5³=125, smallest distinct pair 5·13=65). Thus at most two nondegenerate complementary pairs below 65. At 65 there are four: 13/91,23/89,35/85,47/79. Our realization uses three of these at the first possible integer center.

A magic square would need the fourth pair and its independent linear conditions. The four positive differences from C² are {2016,3000,3696,4056}. If they were |a|,|b|,|a+b|,|a−b| up to order, the largest would be the sum of two of the other three; even their two smallest sum to 5016, already greater than 4056. So center 65 cannot give a full distinct magic square by these four pairs. This is a finite arithmetic obstruction, not a general nonexistence proof.

## Exact replay

```js
const C=65n;
let a=[840n,816n,68n,153n];
if(a.reduce((s,x)=>s+x*x,0n)!==1183n**2n)throw "norm";
if(24n*24n+7n*7n!==25n**2n||840n*169n!==120n*1183n|| (24n*840n+7n*816n)*4225n!==3696n*25n*1183n)throw "dots";
for(let [u,v] of [[91n,13n],[85n,35n],[89n,23n],[79n,47n]])if(u*u+v*v!==2n*C*C)throw "squares";
let hits=[];for(let c=1;c<=65;c++){let s=[];for(let a=1;a<c;a++){let b=Math.sqrt(2*c*c-a*a);if(Number.isInteger(b))s.push([a,b])}if(s.length>=3)hits.push([c,s])}
console.log(hits)
```

## Dictionary

S6028 shows the first Pythagorean rail graph has a tight diameter budget, not a restriction on later primes; here the exact 2-adic defect sets the dimension budget and the 5·13 factorization fixes the first integer center. S6026's mixed metric separates rational-eigenvalue geometry from integral defect; the odd determinant valuation here is a related stronger obstruction to a rational *Euclidean* factorization. S6033's cyclic quotient sheets and Fermat S6175 Clebsch index-two seam illustrate why pairwise rational comparisons need an actual extra gluing direction. The prime-tetrahedron Hall comparisons do not themselves become these chords; the construction supplies a feasible rank-three arm configuration embedded in four dimensions, leaving the complete magic-square and arithmetic transport questions distinct.
