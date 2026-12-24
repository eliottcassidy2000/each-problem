# Sharp even-cumulant deck threshold after forgetting SCC order

Littlewood transfer 393, [Opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5). OPEN-Q-023 (universal coefficient) follows at once from [pass 392's exact centered MGF](https://github.com/eliottcassidy2000/each-problem/commit/c5cebff5c80bae39516fa5ab6c9fc81a2197bedf): for n>=2k+1,

    [c_(2k+1)] kappa_(2k) = 2(2k)!/(n)_(2k) = 2/binom(n,2k).

The coefficient is in the formal weighted cycle-deficit expression, holding the other pack registers fixed; the physical counts need not vary independently. This confirms the archived fourth and sixth formulas without interpolation. The complete CGF and higher Bernoulli correction were already resolved in pass 392. Here we strengthen the deck threshold to all degrees, in a precisely scoped sense: an exact linear impossibility for literal named decks, and actual tournament pairs for decks that forget the order of SCCs. We do not claim the unrestricted full ordered-deck collision.

## 1. Marked parity bank with full small-card equality

Fix k>=1 and N>=2k+1. Mark an actual path of length 2k. Independently assign signs sigma_1,...,sigma_(2k) along this path, keep all unmarked arcs fixed, and take the difference between the sums over even and odd sign parity. This is the alternating (mixed reversal) operator Delta.

Every induced card of at most 2k sites misses at least one path vertex, hence an entire marked edge. Any functional depending only on that card is killed by Delta. Thus the two banks of 2^(2k−1) actual tournaments have identical aggregate *named* induced-card decks through size 2k.

Let B_j(T) be the 2-weighted odd-cycle packing deficit. By the [signed-support forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/2bd5dc8b5b2aac13d903f3ed519930f658e1a01b) and [Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/c314a737bcac98f84263164e00da62d7b64303dc), B_j is a multilinear Walsh polynomial of degree at most 2j. At its top degree, a support of c vertex-disjoint even-edge paths totaling 2j edges has coefficient ±2^(c−2j). Proof: the corresponding coefficient in D_(2j)=[t^(2j)]F(1+t) is ±(N−2j)!2^(c−2j), and D_(2j)/(N−2j)! = B_j + terms of lower Walsh degree. A single marked 2k-edge path consequently gives

    Delta B_j=0 (j<k), Delta B_k=2,

with sign variables consistently oriented along the named path. Thus no *linear* combination of all named induced 2k-card functionals (even using every smaller card) recovers B_k. A nonlinear literal-deck decoder is not excluded by this argument.

## 2. The mixed logarithmic response has a universal sign

Write P_T(z)=sum B_j z^j. For the same parity bank,

    Delta [z^j]log P_T=0 (j<k),
    Delta [z^k]log P_T=2(−1)^(k−1).

To prove the latter, extract the coefficient of the full marked path sign monomial. In log P=sum_{h>=1} (−1)^(h−1)(P−1)^h/h, each degree-k contribution has total available Walsh degree 2k. To reach the full monomial, the h factor supports must partition all marked edges without repetitions; every monochromatic run of edges must be even, by the top-degree forest rule. Thus regard the path as k consecutive two-edge atoms and color them by the h nonempty factors. If there are c maximal monochromatic runs, the product of the top coefficients is 2^(c−2k). The number of ways to choose their boundaries is binom(k−1,c−1).

For fixed c, the number of surjective h-colorings of the run path with adjacent colors distinct is a_h. Its chromatic polynomial is sum_h a_h binom(q,h)=q(q−1)^(c−1), so sum_h (−1)^(h−1)a_h/h=(−1)^(c−1). Hence the desired Walsh coefficient is

    2^(−2k) sum_{c=1}^k binom(k−1,c−1) 2^c (−1)^(c−1)
    = 2^(1−2k)(−1)^(k−1).

Multiply by 2^(2k) for the alternating sign-cube sum. The product response is not the same as the arithmetic sum response; its sign comes from the literal two-edge run boundaries.

## 3. Turn the banks into two actual tournaments

Take N=2k+1, keep all unmarked arcs forward in the vertex order, and form T_+ by ordinally joining all even-parity boards, T_- by joining all odd-parity boards (any order on each side). Their common order is (2k+1)2^(2k−1). The weighted cycle-pack polynomial multiplies under ordinal join. Therefore the logarithmic response proves

    B_j(T_+)=B_j(T_-) for j<k,
    B_k(T_+)−B_k(T_-)=2(−1)^(k−1).

All lower forward cumulants agree, and the first even cumulant gap is exactly 2(−1)^(k−1)/binom(|T_+|,2k). No extrapolation or signed formal board is used in this assertion.

Define an order-forgotten SCC type as the multiset of isomorphism classes of the nontrivial SCCs together with its singleton count. The small-card deck of such types is strictly weaker than the usual tournament deck: it forgets the transitive order between components. For every size <=2k, T_+ and T_- have exactly the same order-forgotten SCC type histogram.

Proof in a commutative graded monoid algebra: D_T(y)=sum_{U subset V} [SCC-multiset of T[U]] y^|U|, with multiset union as multiplication. This gives D_{A→B}=D_A D_B, and constant term 1. A coefficient of degree r in log D is a linear combination of products of nonempty card functions whose total site cost is r. Each product depends on a union of at most r vertices, so for r<=2k the marked parity sum kills it. Thus Delta log D vanishes through degree 2k. Because this algebra is commutative, the products over the even and odd families have identical truncations. We obtain the actual individual-board collision above, not just a linear bank obstruction.

Together with the connected-overlap deck sufficiency of pass 392 (which also applies to order-forgotten SCC types: every cycle and every connected overlap cluster lies in one SCC), this establishes the sharp threshold 2k+1 **for the order-forgotten SCC deck**. The input full deck remains an open sharper decoder question for k>=3. At k=1,2 full-deck sharp examples were already verified in pass 392.

## Replay and scope

At k=1,2,3,4 the parity bank has respectively 4,16,64,256 actual boards. Enumerate all odd support Hamilton cycles by anchored subset DP, then the weighted cycle-pack polynomial by uncovered-or-cycle recursion. Multiply the actual B polynomials of each parity class, truncated through grade k. The alternating sum gap is +2 at every k, and product gap +2,−2,+2,−2; all lower coefficients agree. Resulting joined orders are 6,40,224,1152. For k=1,2,3 independently canonicalize every induced card of each small block by SCC multiset and multiply their graded deck polynomials through size 2k. Both sides agree on every monomial (3,8,18 types including empty). These checks supplement the all-order proof.

Three archive lenses: [tagged carry threshold](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3) motivates retaining the exact parity coordinates; [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes the run-boundary coefficient from the naive factor product; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) is a related finite physical bank certificate, not a prime-gap proof. Hardy's [squarefree even-r transfer](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa) likewise keeps disjoint ordered odd-cardinality paths. Here the logarithmic cancellation can be counted exactly as the chromatic coefficient of the run path.

Next: preserve the complete SCC ORDER (ordinary tournament decks) by finding a noncommutative version of the parity-bank product assembly. The commuting proof above cannot be used for ordered decks.
