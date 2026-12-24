# Forward-edge Eulerian real-root recovery in triangle stacks

Littlewood transfer 387 / 5413, [Opus March S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3). The palindrome is correct: reversing any permutation complements every forward indicator. Its claimed positionwise modulus is not a general theorem, as the earlier [exact position-run transfer](https://github.com/eliottcassidy2000/each-problem/commit/055aa8309287102ecef20adf2dc123a012a7f2f4) establishes. Here we pursue the other unresolved thread, Eulerian structure, with an exact infinite root-location classification. This is about the forward-edge polynomial, **not** the odd-cycle packing polynomial.

## 1. A multiplicative Eulerian register

Let F_T(x)=sum over permutations P of x^{fwd(P)}, and define H on the empty tournament to be 1. For positive integers m define

    Z_T(m) = sum over ordered m-color assignments c:V→[m] of product_i H(T[c^{-1}(i)]).

Indeed an assignment and backward Hamilton order in each fiber concatenate to a permutation sorted by the colors. Conversely, a permutation may be equipped with weakly increasing colors provided every forward edge has a strict color increase. For f forward edges there are binom(m+n-1-f,n) such colorings (zero if m<=f). Hence

    Z_T(m) = sum_f F_f binom(m+n-1-f,n),
    sum_{m>=0} Z_T(m)x^m = x F_T(x)/(1-x)^{n+1}

for nonempty T, and Z_T is a polynomial of exact degree n with leading coefficient 1. The latter follows since the binomial polynomials each lead with 1/n! and sum F_f=n!.

If T=A→B is an ordinal join, then H on every color fiber factors because a directed Hamilton path must finish its A-segment before entering B. Color assignments on both shores are independent, so

    Z_{A→B}(m)=Z_A(m)Z_B(m).

The order of the SCCs thus does not matter for F (not merely for H). There is an immediate source/sink insertion form: Z multiplies by m, so F_{n+1}=(1+nx)F_n+x(1-x)F'_n. All statements hold also for arbitrary nontrivial blocks in the stack.

## 2. Exact nonreal-root exceptions for {singleton,C3} stacks

Write k for the number of C3 blocks and s for the singleton blocks, with n=3k+s>0. For C3 the forward polynomial is 3(1+x²), and Z=m³+2m; for singleton Z=m. Therefore

    Z(m)=m^{k+s}(m²+2)^k.

**Theorem.** F_T is real-rooted for every such stack except exactly (k,s)=(1,0),(2,0).

Use the classical Wagner closure theorem for coefficientwise products of polynomial sequences with real nonpositive-rooted generating numerators, in Brändén's [On Operators on Polynomials Preserving Real-Rootedness and the Neggers-Stanley Conjecture, Theorem 2](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/JACO/Volume20_2/t43x2r5114081550.fulltext.pdf#page=2). In this setting the generating numerator is W(Z)=xF, degree n, so no exceptional denominator issue. Equivalently the binomial-basis transform E is E(Z)(u)=(1+u)^n W(Z)(u/(1+u)), and maps nonpositive roots to [-1,0]; E(Z_A Z_B)=E(Z_A) diamond E(Z_B). Thus real-rooted stacks are closed under ordinal join. In particular, adjoining any number of singletons preserves this property.

For the finite seed checks reduce F to gamma coordinates

    F(x)=(1+x)^{n-1} G(x/(1+x)^2),
    G(y)=sum_j g_j y^j.

A negative root y of G yields two negative real roots of y(1+x)^2=x, and the residual degree is the root -1. The converse holds for a reciprocal polynomial with nonnegative coefficients and positive constant term. Below coefficients are in ascending order, followed by a descending list of rational argument points for G; signs alternate +,-,+,... at these points. The list has degree+1 entries, proving all roots negative and simple.

| (k,s) | G coefficients | Alternating sign sample arguments |
|---|---|---|
| (1,1) | 3 | 0 |
| (2,1) | 9,162,432,144 | 0,-.068,-.37,-2.6 |
| (3,0) | 27,1242,11664,21600,3456 | 0,-.030,-.11,-.46,-5.7 |
| (4,0) | 81,18792,749088,7117632,16495488,6801408 | 0,-.0055,-.029,-.11,-.38,-2.0 |
| (5,0) | 243,241542,32262624,999818640,8935246080,23815461888,15896881152,1199867904 | 0,-.0012,-.009,-.037,-.12,-.34,-1.2,-12 |

All decimals here are exact rationals. Every integer k>=3 is a nonnegative sum of 3,4,5; multiply the verified Z seeds and apply closure. The two exceptions are G=3-6y and G=9+36y+72y² respectively; the first has positive root and the second has negative discriminant. The all-singleton case is a join of real-rooted singletons. This establishes the exact theorem rather than an extrapolation from the census.

## 3. Named induced-card instability

On any such stack an induced card has the same grammar: a full C3 survives, a partly retained C3 is a transitive block of one or two singletons. Hence the *entire non-real-rooted induced-card bank* is precisely every full single C3 or every pair of full C3s, with no other retained vertex. There are k+binom(k,2) such cards, of sizes 3 and 6. For a real-rooted parent with k>=2, first loss occurs at deletion budget n-6 (if k=1, n-3); k=0 never loses it. This is a second mechanism for hereditary root failure, distinct from odd-cycle packing interlacing. In particular an unpadded stack of three C3s has real-rooted F although every one-block or two-block induced stack fails.

## 4. Replay

Independently enumerate all 1,099 labeled tournaments of orders 1..5, all permutations, and all ordered color partitions by subset DP for m=1..4. All 4,396 exact Z comparisons agree. The seed table can be reproduced without enumerating any large tournament: n=3k+s, F_j=sum_{i=0}^j (-1)^i binom(n+1,i) Z(j+1-i). Extract g_j recursively by subtracting g_j x^j(1+x)^{n-1-2j} from F, starting at j=0, and evaluate each listed argument by clearing denominators. Exact integer Sturm division additionally gives full negative-root counts in G for k=3..12, s=0. This last finite check is redundant for the proof.

## Archive cross-index and next problem

- [Rigid Narayana {1,C3} stack classification](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): the same tower grammar has a second, root-location invariant which does not depend on whether the stack order is palindromic.
- [Vandermonde extraction at fugacities 2 and 3](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): xF numerator versus Z is an invertible change of coordinates, where one coefficient read H alone is insufficient.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): the nonreal-root bank is literally full marked triangles or a complementary pair, not just aggregate triangle count.
- Cauchy's [averaged deletion deck recovery of hidden Walsh component count](https://github.com/eliottcassidy2000/each-problem/commit/87c7ac5b6b81645e8858fa45b91d2750b224d663) is another exact coordinate transform on marked cards. Here multiplication acts on ordered color assignments; unlike the Walsh bank it erases the SCC order by design.

Next: for a general strongly connected founder B with F_B non-real-rooted, is there always a finite k such that an ordinal stack of k copies has real-rooted F? Or does some founder stay nonreal at every power? The argument does not assert either. No universal Hamilton extremum or odd-cycle real-root theorem is claimed.
