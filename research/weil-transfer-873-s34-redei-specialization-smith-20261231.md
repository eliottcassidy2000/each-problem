# Transfer 873 (S34): principal-specialization dictionary, typed nullity, and exact factorial Smith tariffs

Actual [S34 closure](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403), [THM-067](https://github.com/eliottcassidy2000/math/blob/5df495d7c5d62b73d1af8147ab46c5303800c403/01-canon/theorems/THM-067-graph-equality.md) and MSG-059 read. THM-067 is correct: any pack containing a cycle through v has a unique such cycle, and the induced remainder is the tournament after removing that cycle's whole support. The higher-order inclusion-exclusion terms are zero exactly because two cycles through the same vertex conflict, not because arbitrary cycles are independently chosen.

The archive's statement that the typed power-sum function U_T does not recover its trivariate G_T is incorrect. The actual [Grinberg–Stanley Theorem 1.39](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf#page=14) states the tournament power-sum expansion in odd cycle permutation types; the coefficient equals the corresponding count times 2 to the number of nonsingleton cycles. This is a cited theorem, not a new proof. The transfer below is an exact integral compression beyond the previous [S33 rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/a784eaf339915f7638fd50defac486e09c0f9448), using the atlas [cycle-type inverse](https://github.com/eliottcassidy2000/abstract-structures/commit/fb5ceeddd078f075f758eb858873da7393999614) and the peer's [support independence](https://github.com/eliottcassidy2000/proven-conjectures/commit/e02de2b5d7eced2a1005ba7dc9967a1da904886c).

## 1. Exact deformed specialization

For a pack type λ with positive odd parts ≥3, let C_λ be its physical packing count, k its number of cycles, ℓ their total support and r=n−ℓ+k. Put F_T(q,x) equal to U_T after p_1=q and p_l=(x/2)q for odd l>1. Then
F_T(q,x)=q^n+Σ_λ C_λ x^k q^r.
Eulerian summation gives Σ_(q≥0)q^r t^q=t A_r(t)/(1−t)^(r+1), r≥1, hence
G_T(t,x)=(1−t)^(n+1)/t · Σ_(q≥0)F_T(q,x)t^q,
exactly the S33 polynomial. In particular G is computable from U for every n and x; it cannot be strictly more informative. Independently U_T(1^q) counts weakly increasing positive labels with a strict inequality at each forward arc, so a permutation with d forward steps contributes binom(q+n−1−d,n). Summation gives the same identity directly at x=2, with its actual forward distribution. Replacing x by individual variables x_l in the power-sum substitution retains all length types and is injective in the coefficient bank.

Let Q(n) count partitions of n into odd parts (allowing 1). There are Q(n)−1 nonempty pack types, uncovered vertices encoded by the 1 parts. The rank of the correction bank with x=2 is m=floor((n−1)/2), as each j=(ℓ−k)/2 produces an independently ordered vanishing degree 2j at t=1. Hence exact typed linear nullity Q(n)−1−m, not just the number of distinct support grades. At n=3,5,7,9,11,13,15 it equals 0,0,1,3,6,11,19. Independence of all C_λ as functions on the labeled tournament arc cube follows by refining the peer's maximal Walsh support argument: each type has a top support of vertex-disjoint even paths with its own multiset of lengths (one edge removed per cycle). Unique closure and nonzero top coefficient; descending total Walsh degree then separates every type. Thus the formal rank counts actual linear invariant functions, not just symbols. At fixed bivariate G, the rank is D=Σ_j min(j,n−2j), leaving Q(n)−1−D; first formal loss at n=10 (3+7 and 5+5), not an asserted physical equal-G pair at ten.

## 2. A sharp Smith law for integral forward-distribution corrections

Consider the integer linear map from **all formal integer packing type coefficients C_λ**, after subtracting the universal A_n, into the n integral coefficients of E_T(t)=G_T(t,2). This is not a description of which nonnegative tables are actual tournaments. Its nonzero Smith invariant factors in increasing order are:
- n odd: 2·1!, 2·3!, ... , 2·(n−2)!;
- n even: 2!, 4!, ... , (n−2)!.
For an empty list n≤2 the assertion is void. In each excess grade the weighted total is an even integer and every even integer is obtainable formally from the single-cycle type (weight 2). Unimodular column operations reduce each group to one 2 times a monomial of degree r=n−2j and zero columns. It therefore suffices to analyze the span of 2q^r, r=n−2,n−4,...≥1, under the Eulerian numerator transform L_n(f)=(1−t)^(n+1)Σ_(q≥0)f(q)t^q/t.

The saturated integral lattice in its rational image corresponds exactly to all rational polynomials f of that parity and degree≤n−2, f(0)=0, integer-valued at every nonnegative integer q: L_n(f) has integer coefficients iff its formal inverse does, by multiplication with (1−t)^±(n+1) and the shift t. Degree of the numerator is ≤n−1 by the finite-difference identity for a degree≤n polynomial with f(0)=0. This gives a genuine integral identification with the saturated lattice, no denominator lost.

For odd r=2a+1 use the monic central polynomial
P_r(q)=q∏_(j=1)^a(q²−j²),
and integer-valued basis B_r=P_r/r!=binom(q+a,2a+1).
For even r=2a, a≥1, use
P_r(q)=q²∏_(j=1)^(a−1)(q²−j²),
and B_r=2P_r/r!=binom(q+a,2a)+binom(q+a−1,2a).
Both vanish at q=1,... before the first positive node and equal 1 at the first node (q=a+1 odd, q=a even). The displayed binomial polynomials are integer-valued for integer q. Every rational polynomial in the prescribed parity is a unique linear combination; its values at q=1,...,m, where m=floor((n−1)/2), form a unit lower triangular system in B_r. Thus integrality at these m nodes implies all coefficients in the integer B basis are integral, and is equivalent to global integer-valuedness. The monic P_r likewise form an integral unimodular triangular change of the monomial basis q^r, so the monomial-to-saturated-lattice matrix diagonalizes to r! for odd r and r!/2 for even r. With the initial factor 2, these are exactly the asserted Smith factors; successive entries divide the next. They also give the complete prime-local precision losses v_p(2r!) or v_p(r!), not merely determinant growth. For n=6 the nonzero factors are 2,24, for n=7 they are 2,12,240, and n=10 gives 2,24,720,40320. These are linear lattice indices of the forward-distribution observer, separate from any counting conjecture.

## 3. Exact replay

For n=3,...,30 construct the m×m power-evaluation matrix at q=1..m; triangularly solve each column in B_r coordinates by integer binomial evaluation. Check divisible rowwise by the predicted unscaled central factorial tariff; check diagonal equals tariff and entries below diagonal zero. 2030 checks. Re-evaluate each transformed column at q=1..m+3; 2660 equalities. A standard odd-part coin-change recurrence independently verifies the nullities. No external kernel certification or unrestricted Hamilton claim. This completes the archived linear nullspace question and gives its integral refinement; the nonlinear physical-image question remains open.
