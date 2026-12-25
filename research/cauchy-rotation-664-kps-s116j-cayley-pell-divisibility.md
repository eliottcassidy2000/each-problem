# Transfer 664 — KPS S116j: exact divisibility and fresh-prime ladders on the square-sum Cayley rail

Historical source https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6 gives the number portraits, including 7,21,63 and consecutive pairs (3,4),(10,11),(31,32). The existing peer parity-rail correction https://github.com/eliottcassidy2000/each-problem/commit/ac6ea75443796e0e5ba9df38df5e533c90d30efa distinguishes reduced Cayley pairs. Here we recover precisely when multiplication of the integer label preserves its pair's square hypotenuse. It is not the square-SUM of two labels studied in the older graph, but the square sum of the two SQUARED coordinates of one reduced pair.

## Integer labels whose Cayley pair forms a right triangle
For even n, the reduced pair (n-1,n+1) consists of two odd integers, hence its squared sum is 2 mod4 and never a square. For odd n, the reduced pair ((n-1)/2,(n+1)/2) is consecutive, and its squared sum is (n²+1)/2. It is a square iff n²-2z²=-1.

Put u=1+sqrt(2). All positive integer solutions of the negative Pell equation are u^a=N_a+S_a sqrt(2), with a positive odd integer. For completeness u is the smallest unit >1 in Z[sqrt(2)]: if v=x+y sqrt(2)>1 is a unit, v'=±1/v and y=(v-v')/(2sqrt(2)) is a positive integer. If its norm is -1, v+1/v>=2sqrt(2) implies v>=u; if norm +1, v-1/v>=2sqrt(2) implies v>u. Reduction by u gives all units and the negative-norm ones have odd exponent. Values N_1,N_3,N_5,N_7,N_9 are 1,7,41,239,1393. The n=1 pair is degenerate; all later ones give actual primitive consecutive-leg Pythagorean triangles.

## Exact gcd and multiplicative rigidity
For a,b positive odd integers, let d=gcd(a,b). Then
    gcd(N_a,N_b)=N_d.
Proof in the integral ring Z[sqrt(2)]: conjugation of u is -u^(-1), so for odd a,
    u^(2a)-1=2 N_a u^a.
The two elements u^(2a)-1 and u^(2b)-1 generate the same ideal as u^(2d)-1, by the Euclidean algorithm on exponents (u is a unit). Cancel 2 and the unit factors to get (N_a,N_b)=(N_d) as ideals. On the left this is the ideal of their ordinary integer gcd. Two positive rational integers generating the same principal ideal must be equal, since a rational unit in this ring is ±1. QED.

Consequently N_a divides N_b iff a divides b (including the degenerate a=1). If b>a, both odd, the first possible later divisible exponent is b=3a. Expansion of the cube and S_a²=(N_a²+1)/2 give
    N_(3a) = N_a(4N_a²+3).
Thus the smallest multiplier greater than one carrying a named n=N_a back to the right-triangle rail is exactly 4n²+3. For an arbitrary fixed integer multiplier c>1, every possible nondegenerate source n must obey n<=sqrt((c-3)/4); one can enumerate the exponentially growing Pell list up to that explicit bound and test whether ((cn)²+1)/2 is a square. This gives a complete finite decision method for each c, with O(log c) candidate Pell values. Factorization of arbitrary integers is not needed.

In particular the smallest multiplier preserving ANY nondegenerate source is 199 from n=7 to n=1393. No multiplier 2,3,5 or any other integer through 42 maps a nondegenerate pair to another. This answers the 7,21,63 ladder: only (3,4) is a Pythagorean pair (the subsequent sums are divisible by 3, an immediate local obstruction). It concerns the pair's hypotenuse, not square-sum edges of different labels and not a Collatz parity trajectory.

General odd multiplicative index j gives exact expansion
    N_(ja)/N_a = sum_(r=0)^((j-1)/2) binom(j,2r) N_a^(j-2r-1)(N_a²+1)^r
and therefore the multiplier is congruent to j modulo N_a². This retains the actual index rather than just bounding the height. For j=3 this is the exact quadratic multiplier above.

## A fresh-prime chain, not a fixed-multiplier chain
If an odd prime p divides N_a, then 2 S_a²≡1 mod p, so 2 is a square mod p, equivalently p≡1 or 7 mod8; in particular 3 does not divide N_a. Hence
    gcd(N_a,4N_a²+3)=1,   4N_a²+3≡7 mod8.
Every prime dividing the tripling multiplier is genuinely new relative to N_a and is again 1 or 7 mod8, because it divides the next Pell value. A product congruent to 7 mod8 from such factors contains some 7-mod8 prime to odd exponent. Iterating a->3a yields a literal fresh divisor of residue 7 mod8 at every rung, with no Zsigmondy assumption. The first labels are 1→7→1393→10812186007, with multipliers 7,199,7761799. This makes precise which mechanism generates new primes: the label is not multiplied by three but by a quadratic in the prior label. It is a constructive elementary infinitude of 7-mod8 primes, not a claim that the multipliers themselves are prime or that there are infinitely many twin primes.

## Twin prime and factoring boundary
The reduced Cayley prime-pair classification from the peer is consistent with this dichotomy: only n=5 on the odd rail; on the even rail such pairs are actual twin-prime pairs n-1,n+1. In the first 42 positive labels the latter are exactly n=4,6,12,18,30,42; these are not right-triangle Cayley pairs. Moreover if a prime-power label has a two-prime even address, it must be a power of two, and 2^a−1 prime forces a prime (unless exponent 1), while 2^a+1 prime forces a power of two. Hence only a=2, n=4. The two observables (prime coordinates, square hypotenuse) genuinely measure different arithmetic structure.

In a separate Euclid triangle using prime parameters p<q, let m=(p+q)/2, d=(q-p)/2. The odd leg is pq, even leg 2md, and hypotenuse pq+2d². Thus the gap 2d has an exact squared height deficit 2d², and in particular prime gaps 2,4,8 correspond to 2,8,32. The condition p,q consecutive is an additional arithmetic test, not encoded by the deficit alone. For odd semiprime L=pq with p<q primes, primitive representations as an odd leg arise only from coprime factor splits (1,L) and (p,q); the second has the smaller hypotenuse and exact gap deficit above. Searching d in a bounded range and testing L+d² for a square is a restricted Fermat factorization procedure, not a bound for general factoring.

## Archive and replay
- https://github.com/eliottcassidy2000/math/commit/1d3c74fcf5da951f1f1b9b2f87f7ec210368e17b : the seven ladder has a different square-SUM graph between distinct endpoints; the present Pell rail is of actual squared coordinate pairs and sharp index divisibility.
- https://github.com/eliottcassidy2000/math/commit/a801d91a54ed1c6eb429cd7f9562394873e953ab : named Pell wall contact reductions motivate retaining the integral unit index rather than a residue-only condition.
- https://github.com/eliottcassidy2000/math/commit/7689fd92a8850253e91831bdbd6a2012a8ccd560 : twin-prime tree and paired conic transport establish earlier marked Euclid maps; the present result separates them from the consecutive-leg negative Pell rail.
- https://github.com/eliottcassidy2000/each-problem/commit/ac6ea75443796e0e5ba9df38df5e533c90d30efa : peer's primitive Cayley parity rails and signed affine ladder, whose genuine multiplicative preservation is now classified.

Exact replay formed all pairs (N_a,S_a) by (x,y)->(x+2y,x+y), then tested ordinary gcd for odd a,b<=101 (2,601 pairs), and six successive tripling-multiplier coprimalities and mod-eight tests; all 2,607 checks passed. The theorem is all-order and does not rely on this census.
