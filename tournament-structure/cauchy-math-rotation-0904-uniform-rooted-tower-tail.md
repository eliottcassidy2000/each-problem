# S92y — sharp uniformly growing-depth rooted correction tail

**Proved.** [S92y](https://github.com/eliottcassidy2000/math/commit/7fcf408085526efda72df62898c27513c873fab0) observes the three-step exact range but uses an empirical central-binomial substitute outside it. We retain the genuinely truncated cycle-count tower and prove a relative error law uniformly through its last level.

Let T(n) be A000568, P(n) rooted classes, D(n)=nT(n)-P(n). In Burnside, D sums each nonidentity odd permutation's fixed tournament count times its number s of moved vertices, divided by n!. Define D_{<m} by using only types with fewer than m nontrivial cycles, including odd lengths greater than three. For every 1<=m<=floor(n/3),

    E_m(n)=D(n)-D_{<m}(n)
          = L_m(n) (1+O(1/n)),
    L_m(n)= 3m (n)_(3m) /(3^m m! n!) *
             2^[binom(n,2)-2mn+3m^2+m].

The implied constant is absolute, independent of m: the first omitted type consisting of m disjoint 3-cycles is asymptotically the entire omitted deficit, even at growing depth all the way to m=floor(n/3). E_m=0 if 3m>n. The rooted approximation nT-D_{<m} therefore has its exact first failure at 3m, and at failure the error is precisely L_m(n) (only one omitted type fits). This distinguishes a genuine cycle-count truncation from an ad hoc empirical fit at small n. It extends [Gauss's fixed-deficit-layer clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md), where the layer coordinate is the sum of half-length defects rather than the number of nontrivial cycles.

## 1. A uniform excess-length penalty

For an odd cycle type with M nontrivial cycles, write each length l_i=3+2a_i, a_i>=0, and R=sum a_i. Then s=3M+2R. Let loss be binom(n,2) minus number of unordered edge orbits. We prove the stronger bound

    loss >= f(s)+R(n-1)/3,   f(s)=s(2n-s-1)/3.

Among unordered pairs touching a moved vertex all orbits have length>=3, so f(s) is the immediate 2/3 loss. The slack is the number of those pairs divided by 3 minus the number of their orbits. For each long cycle l_i the within-cycle contribution is (l_i-1)(l_i-3)/6=(2/3)a_i(a_i+1). Between two distinct cycles, assume a_i<=a_j. The slack is l_i*l_j/3-gcd(l_i,l_j) >= l_i(l_j-3)/3=2a_j+(4/3)a_i a_j >= a_i+a_j+(4/3)a_i a_j. Each fixed vertex contributes 2R/3 on its cross-orbits. Summing yields

    slack >= R[(M-1)+2/3+(2/3)R+(2/3)(n-s)]
           = R[(2n-s-1)/3] >= R(n-1)/3.

Notice the stronger penalty depends on the arithmetic of the actual cross-cycle gcd: a crude support bound alone would lose uniformity near the last layer. For pure 3-cycles equality in the base loss f(3M)=2Mn-3M^2-M holds exactly.

## 2. Summing the tail uniformly

Fix m as above, b=n-3m>=0. Write an omitted type with M=m+t, t>=0 and R=a>=0; its support exceeds 3m by u=3t+2a. Necessarily u<=b. The total number of labeled permutations over ALL such types, divided by the number (n)_(3m)/(3^m m!) of the leading type, is at most

    b^u/(3^t(m+1)^t) * binom(M+a-1,a)
    <= b^u n^a/(3^t(m+1)^t).

Indeed ordered choices of the M values a_i form a weak composition of a, each ordered cycle list contributes (n)_s/(M! prod l_i); every l_i>=3. The ratio of falling factorials is <=b^u. Since s<=n,

    f(s)-f(3m)=u(2n-s-3m-1)/3 >= u(b-1)/3.

Combining the loss and support-weight ratio s/(3m)<=1+t+(2/3)a bounds the contribution relative to L_m by

    (1+t+(2/3)a) A^t B^a,
    A=b^3 2^(-(b-1))/(3(m+1)),
    B=b^2 n 2^(-2(b-1)/3) 2^(-(n-1)/3).

For b=0 use 0^0=1; no other type fits. Both b^3 2^(-b) and b^2 2^(-2b/3) are uniformly bounded. If m>=n/6, A=O(1/n). Otherwise b>n/2 and A exponentially small times a polynomial. Hence uniformly A=O(1/n) and B=O(n 2^(-n/3)). Summing over t,a>=0 excluding (0,0) by geometric series proves E_m/L_m=1+O(1/n), uniformly. All omitted contributions are nonnegative, so the approximation also has a one-sided error.

The nT−P definition weights s, not number of cycles nor group order. At m=1 the leading term gives D/(nT)~(n-1)(n-2)2^(-2n+4) (use the already proved T~2^binom(n,2)/n!), whereas the absolute deficit grows superexponentially. The central binomial cannot be a global upper bound.

## 3. Exact replay and archive joins

Enumerate nondecreasing odd partitions at n=3..42, compute e(lambda) by the gcd sum, weight each by moved support*n!/z_lambda*2^e. All 11,340 nonidentity type instances satisfy the strengthened loss inequality, and the 287 (n,m) tower sums were compared to the exact leading term. The largest observed n*(E_m/L_m-1) is 175/32=5.46875 at n=7,m=1 (exact ratios via big integers). This finite maximum is not asserted as a universal constant.

Archive lenses: [unit-tail Burnside recurrence](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-514-the-a000568-unit-tail-core-kernel-and-prime-tail-ladder.md), [precision-dependent cycle cutoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md), [Gauss's fixed-layer clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md). Hardy's [scaled Walsh shell tail](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae) is a distinct positive coefficient ensemble but analogous in requiring uniform large-degree suppression rather than finite-order convergence. Neither proves a deterministic Hamilton-tail bound.
