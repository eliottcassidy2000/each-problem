# A two-graded Burnside expansion for palette matrix orbits (S51)

Source: [S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729) adds k=7 symbol-permuted table and k=9 fixed-palette table entries. The two sequences are NOT the same quotient: the first's initial n=1 term is 1, the second's is 9. See the primary [A242095 definition](https://oeis.org/A242095). Independently certified 69–94 leading digits of all nine added terms, not their middle or trailing digits.

## Theorem (fixed k>=2)
Let B(n,k) count n×n k-symbol matrices modulo rows and columns only, and A(n,k) additionally modulo global symbol permutations. For either quotient put g=1 or k! respectively. As n→∞ at fixed k,

    g (n!)² count / k^(n²)
      = 1 + 2 C(n,2) k^(-n)
        + (4 C(n,3) + 6 C(n,4) + k² C(n,2)²) k^(-2n)
        + O_k(n⁵ k^(-5n/2)).

In particular the asymptotic ratio B/A approaches k!, with an error exponentially small in n² after accounting for palette stabilizers on low moved-cell supports; the polynomial-exponential corrections displayed are identical for both.

Proof. For row and column permutations (sigma,tau), a pair of cycles of lengths i,j forms gcd(i,j) cell orbits of length lcm(i,j). For palette permutation pi, each such orbit allows exactly the number of symbols fixed by pi^lcm(i,j); multiply across cell orbits. This is the direct Burnside formula. Let m,l be the moved support sizes of row/col permutation, d=m+l. The number of moved cells is nd−ml >= nd−d²/4. Each nontrivial cell orbit has at least two cells, so the orbit deficit is at least ceil((nd−ml)/2). For identity palette permutation:
- d=0: identity;
- d=2: one row or column transposition, 2 C(n,2) choices, orbit loss n.
- d=3: one 3-cycle, 4 C(n,3) choices, loss 2n.
- d=4: two disjoint transpositions in one coordinate, 6 C(n,4) choices, loss 2n. A 4-cycle contributes 12 C(n,4) choices at loss 3n. A transposition in each coordinate gives C(n,2)² choices, loss 2n−2: the common 2×2 block has two orbits rather than four, and outside this block the two strips each lose n−2.
- d>=5: at most (d+1)n^d permutation pairs and contribution per pair at most k^(-nd/2+d²/8) relative to identity. For 5<=d<=n the ratio of successive upper summands is <=2n k^(-n/4+1/8), tending to zero. Thus the sum is O_k(n⁵ k^(-5n/2)); for n<d<=2n, nd/2−d²/8>=3n²/8, and even (n!)² such terms are negligible. For nonidentity palette and d<=4 at least (n−4)² cells are fixed and have at most k−2 allowed symbols, so their sum is negligible on this scale. The remaining d>=5 bound is multiplied by at most k! fixed. This proves the formula. The claim of a square-exponential B/A ratio error also follows by splitting d at n/2: for d<=n/2 at least n²/4 fixed cells, while d>n/2 loses at least nd/4>=n²/8 orbits, with at most (n!)²k! terms.

## Exact finite bound, independently replayed

Let Z_m=C(n,m)D_m count permutations moving m labels, with D_0=1,D_1=0,D_m=(m−1)(D_(m−1)+D_(m−2)). Let L be the numerator sum of the displayed exact d=0..4 contributions, including 4-cycles. For each 0<=m,l<=n define M=n(m+l)−ml. For d>=5 add g Z_m Z_l k^(n²−ceil(M/2)) to upper numerator U. For d<=4 and palette quotient also add (g−1) Z_m Z_l (k−2)^(n²−M)k^M to U. Then ceil(L/[g(n!)²]) <= count <= floor(U/[g(n!)²]). No partition enumeration needed. Every archived added integer lies in its computed interval. Common lower/upper decimal prefix counts:
- k=7, n=39, symbols permuted: 1190 total digits, 69 certified leading digits; prefix 118172975699403305902917664124228280238301505207870124097532943598009
- k=7, n=40, symbols permuted: 1253 total digits, 71 certified leading digits; prefix 42770403756313543695823630410737580947894698872144449793761376530208949
- k=9, n=38, fixed symbols: 1289 total digits, 80 certified leading digits; prefix 30842011217265300517377473231371575664866333523463233041486405111070267587508747
- k=9, n=39, fixed symbols: 1359 total digits, 83 certified leading digits; prefix 60769645592551140751596231799728718555446289652429535858993482917480613255084906972
- k=9, n=40, fixed symbols: 1431 total digits, 84 certified leading digits; prefix 921987358897223364289869586903237047168603529865961929210603737365488033180147399990
- k=9, n=41, fixed symbols: 1506 total digits, 88 certified leading digits; prefix 1078451248992897431017261241867574734162105224422348153933840255052577290144819586800674
- k=9, n=42, fixed symbols: 1581 total digits, 88 certified leading digits; prefix 9737113232348702745939551122415864191648119158266230401279668275455416199958231740221664
- k=9, n=43, fixed symbols: 1659 total digits, 92 certified leading digits; prefix 67937038554933650605928369839639738610250476888494195011555799115993573441717008768871597902
- k=9, n=44, fixed symbols: 1739 total digits, 94 certified leading digits; prefix 3666904334594985123292589162158827838410719388583159149514144776609601038180358327675865772813

These are rigorous interval certificates, NOT full exact recomputations of the archived b-files.

## Connections
- [Leading-digit criterion](https://github.com/eliottcassidy2000/math/commit/e2b288039d8708c8d64a81aa517b8bdfe4bceadc) uses a different recurrence carrier; here exact integer interval endpoints certify digits without mantissa equidistribution.
- [Marked phase-orbit return matrix](https://github.com/eliottcassidy2000/math/commit/d93fb5a63631d21ec1c2a0a610df8fedcdf35670) retains the phase along each orbit, analogous to pi^lcm rather than the mere count of cell orbits.
- [Dark Burnside excess](https://github.com/eliottcassidy2000/math/commit/31bbfb87db091bbe70e260fedb2541503bbcf43f) warns against assuming transpositions always dominate a difference. Here the row-column simultaneous transposition explicitly wins the second scale by a factor k².
- The peer [Farey all-order phase maximum](https://app.slack.com/archives/C0CR5PHT4LR/p1798790303319639) distinguishes leading differing coefficient from eventual large-order maximizers. Here orbit-defect strata are separated first, before weighted finite contributions are bounded. No claim about Glazer's infinite prognostic representation.
