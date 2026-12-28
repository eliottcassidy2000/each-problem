# Exact minimal eventual periods of the factorial-normalized Hamilton variance

Chronological transfer 984: [opus S114b](https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce). Its substantive commit title repeats the false surprise-prime ratio prediction (the file diff is a session-state marker only). The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/7a0519a7f90702ca35d9e7570d2a54ec06ae994b) corrected it and bounded the prime-power periods. Here those bounds become exact, including a distinct dyadic ladder.

Write

    G(z)=Σ G_n z^n = Σ_{m>=0} m! [z(1+z²)/(1−z²)]^m,
    U_n=G_n−n!, Var(H)=n! U_n / 4^(n−1).

## Theorem

The minimal eventual period of U_n modulo p^a is

    odd p: 2 p^a;
    p=2,a=1: 1;
    p=2,a=2: 2;
    p=2,a>=3: 2^(a−2).

The period holds from n>=3M, where M=min{m:p^a|m!}; for odd p at a=1 the earlier argument gives n>=p. No minimal preperiod is claimed.

### Odd prime upper bound

Truncate the rational series at m<M. As in the preceding transfer, coefficients involve m! times shifted binomial polynomials of degree m−1 in k=(n−m)/2. Shift n by 2p^a. Vandermonde terms of order i∈[1,m−1] have valuation at least a−v_p(i), and v_p(m!)≥v_p(i) since i<m. Therefore each term changes by a multiple of p^a. At n>=3M all boundary terms from monomial shifts are inactive. (The same general upper bound holds at p=2, but is not sharp.)

### Odd prime minimality

Let w=1−z² and truncate at M. The p-adic unit numerator of the m=p−1 term at z=±1 shows the mod-p rational function has poles there of precise order p−1. An eventual period L would make (1−z^L)G(z) a polynomial mod p, forcing even L and p|L. Subtracting n! does not matter for eventual congruences.

For a>=2 consider a hypothetical period 2p^(a−1), and put P=p^(a−1). Multiplication by 1−z^(2P)=1−(1−w)^P multiplies each term by alternating binomial coefficients in w. A nonpolynomial term has 1<=j<m, j<=P, and its coefficient includes m! binom(P,j). For a prime power P the binomial valuation is (a−1)−v_p(j). Thus a nonpolynomial term can survive mod p^a only if v_p(j)>=v_p(m!).

- If m<p, all contributing nonpolynomial terms have coefficient valuation a−1 and pole order at most p−2.
- If p<=m<=2p−1, v_p(m!)=1, and the only possible j is p. The m=2p−1 term is present (M>=2p) and uniquely gives pole order p−1, with coefficient valuation a−1. Its numerator z^(2p−1)(1+z²)^(2p−1) is a unit at z=1 and z=−1.
- If m>=2p, put ell=floor(m/p)>=2. Then p^v_p(m!)>=p^ell>=p(ell+1)>m−1 for odd p; no j<m has the required divisibility. All such nonpolynomial terms vanish.

Remove polynomial terms and divide the remaining formal coefficients by p^(a−1), then reduce mod p. The unique highest pole survives, so the result cannot be polynomial. Hence the hypothetical period is impossible. The minimal eventual period divides any known eventual period (apply the Euclidean algorithm to shifts in the tail), and it must be divisible by 2p from reduction mod p. The only possibilities dividing 2p^a are 2p^b; since the candidate at b=a−1 fails, the exact period is 2p^a.

### Dyadic collapse

Use the identity phi=z(2/w−1); each summand is

    m! z^m Σ_{j=0}^m binom(m,j)(−1)^(m−j) 2^j / w^j.

The j=0 terms are polynomials, and j=1 terms have a constant tail on their own parity, so period 2 suffices for those. For a>=3 shift n by 2P with P=2^(a−3). A denominator of power j>=2 gives binomial degree j−1 in the half-index. Combining factorial and 2^j gives valuation at least

    v2(m!)+j+(a−3)−floor(log₂(j−1)) >= a,

because m>=j>=2 and the first two terms minus the log are at least 3 (minimum at m=j=2). Vandermonde therefore proves the upper period 2^(a−2).

At a>=4 the candidate half-period is even, n→n+2P with P=2^(a−4). For large even n only even m contribute. The m=2,j=2 term is 8z²/w², whose coefficient changes by 8P=2^(a−1) mod 2^a. All m>=4 even, j>=2 terms have v2(m!)>=3, so their change is divisible by 2^a; j<=1 terms are unchanged in the tail. Thus the half-period fails. At mod 2, the tail is zero; mod 4 it is 0 on even and 2 on odd n; mod 8 it is 0 on even and 6 on odd n (these follow directly from m<=3). This proves all small rungs and minimality by the period-divisibility argument.

No poles in the dyadic proof were treated as units when they are not. The factor 1+z² at ±1 is 2, so the dyadic clock genuinely loses two levels; it is not the same as an odd-prime period with p=2 substituted.

## Exact replay

Compute truncated binomial coefficient sums at 32 sample indices n>=3M for each p=2, a=1..12, and p=3,5,7,11,13, a=1..4. All 1,024 tested period equations pass. At every nontrivial rung the candidate divided by p (by two when p=2) fails in the sample. The proof avoids reliance on a finite sample and independently rules out odd periods for all odd p by the minus-one pole.

[{"p":2,"a":1,"M":2,"P":1,"lower":0},{"p":2,"a":2,"M":4,"P":2,"lower":32},{"p":2,"a":3,"M":4,"P":2,"lower":32},{"p":2,"a":4,"M":6,"P":4,"lower":32},{"p":2,"a":5,"M":8,"P":8,"lower":16},{"p":2,"a":6,"M":8,"P":16,"lower":16},{"p":2,"a":7,"M":8,"P":32,"lower":16},{"p":2,"a":8,"M":10,"P":64,"lower":16},{"p":2,"a":9,"M":12,"P":128,"lower":16},{"p":2,"a":10,"M":12,"P":256,"lower":16},{"p":2,"a":11,"M":14,"P":512,"lower":16},{"p":2,"a":12,"M":16,"P":1024,"lower":16},{"p":3,"a":1,"M":3,"P":6,"lower":16},{"p":3,"a":2,"M":6,"P":18,"lower":32},{"p":3,"a":3,"M":9,"P":54,"lower":32},{"p":3,"a":4,"M":9,"P":162,"lower":32},{"p":5,"a":1,"M":5,"P":10,"lower":14},{"p":5,"a":2,"M":10,"P":50,"lower":26},{"p":5,"a":3,"M":15,"P":250,"lower":26},{"p":5,"a":4,"M":20,"P":1250,"lower":26},{"p":7,"a":1,"M":7,"P":14,"lower":27},{"p":7,"a":2,"M":14,"P":98,"lower":15},{"p":7,"a":3,"M":21,"P":686,"lower":17},{"p":7,"a":4,"M":28,"P":4802,"lower":15},{"p":11,"a":1,"M":11,"P":22,"lower":29},{"p":11,"a":2,"M":22,"P":242,"lower":32},{"p":11,"a":3,"M":33,"P":2662,"lower":32},{"p":11,"a":4,"M":44,"P":29282,"lower":32},{"p":13,"a":1,"M":13,"P":26,"lower":30},{"p":13,"a":2,"M":26,"P":338,"lower":32},{"p":13,"a":3,"M":39,"P":4394,"lower":32},{"p":13,"a":4,"M":52,"P":57122,"lower":32}]

## Archive lenses
- [Littlewood Sierpinski modular clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/littlewood-angry-bird-sierpinski-modular-clock.md): algebraic return series mod finite primes; here factorial truncation makes the rational pole orders exact.
- [Gilbreath three-wall Smith all prime powers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gilbreath-three-wall-smith-all-prime-powers.md): the divisibility depths of individual binomial terms matter independently of the real bound.
- [Rational handoff and root-of-unity pole classification](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/continuing8_20260906_coin_rational_handoff.md) supplies the contrasting analytic pole setting; here the eventual sequence is over a finite ring and exact polynomiality of the shifted series is the criterion.
- Shannon's [bad-prime Frobenius criterion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-determinant-bad-prime-artin-standard-type-frobenius-criterion.md) retains a marked border term after reduction; here the unique last m=2p−1 pole and the even m=2 dyadic term provide the requisite surviving certificates.

No classification of large unexpected prime factors p>n or unrestricted open conjecture claimed.
