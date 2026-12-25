# Transfer 609 — pronic composition parity and Pell sandwiches
Historical [KPS S116d4](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693). The source lists numerical echoes of c(c+1). Rather than infer a physical law from the echoes, retain an exact parity of the composition count. This extends [transfer 602](https://github.com/eliottcassidy2000/each-problem/commit/3d88c88823bc9d7e31028beff308a2301e0a9038).

## Complete parity criterion
For positive integer c, integer solutions a,b>0 to ab=c(a+b+1) have a,b>c and
    (a−c)(b−c)=c(c+1).
The pronic lies strictly between c² and (c+1)², so the unordered factor pair count is R(c)=tau(c)tau(c+1)/2. The 2-adic valuation is
    v2(R(c)) = sum_{p^e || c(c+1)} v2(e+1)−1.
Define special N to mean N=p^(4k+1) v² with p prime, k>=0, p not dividing v. Equivalently N has precisely one odd prime exponent, and that exponent equals 1 mod 4. Then R(c) is odd iff exactly one of c,c+1 is a square and the other is special. Proof: tau(N) odd iff all exponents are even, while tau(N)=2 mod4 iff precisely one factor (e+1) has valuation one, all others zero. The two integers are coprime and cannot both be positive squares.

## The odd target is a sparse union of two explicit branches
For c odd there are two cases.

1. c=m² with m odd. Then v2(m²+1)=1, so the special condition is exactly m²+1=2y². Every positive solution is
    m+y sqrt(2)=(1+sqrt(2))^(2j+1), j>=0.
Indeed multiplication by 3−2sqrt(2) descends from any solution m>=7 to a smaller positive solution, and direct checks give the base (1,1). Thus the first c are 1,49,1681,57121, and the number up to X is log X/[4 log(1+sqrt(2))]+O(1).

2. c=m²−1 with m even. The two factors m−1 and m+1 are odd and coprime. Here R(c) is odd iff one of m−1,m+1 is an odd square a² and the other is special. The special factor has a distinguished prime congruent to 3 mod4 (the two odd numbers differ by two, so the neighbor of an odd square is 3 mod4). Equivalently m=a²±1 and a²±2=p^(4k+1)v² with p=3 mod4, p not dividing v. Both orientations are allowed; a=1 on the minus orientation gives m=0 and is excluded.
For c<=X, a<=sqrt(sqrt(X+1)+1), giving O(X^(1/4)) such candidates before primality or exponent screening. Together with the first case this proves a power-saving upper bound O(X^(1/4)) for ALL odd targets of odd composition multiplicity, rather than the general square-target O(sqrt X) upper bound.

## Infinite genuine second branch
Take a_j+b_j sqrt(3)=(1+sqrt(3))(2+sqrt(3))^j. Then a_j²+2=3b_j², all a_j,b_j odd, and a_j not divisible by 3 (a_{j+1}=2a_j mod3). The recurrence modulo 3 has period six, with b sequence 1,0,2,2,0,1. Thus if j !=1 mod3, b_j is a unit at 3. The target
    c=(a_j²+1)²−1=3(a_j b_j)²
is odd, c+1 is a square and c special with distinguished prime exactly 3 to exponent one. This produces infinitely many second-branch targets, beginning 3,131043,25421763,956722646883. In fact this branch alone supplies Omega(log X), with at least [1/(6 log(2+sqrt(3)))] log X+O(1) targets by the asymptotic a_j ~ [(1+sqrt(3))/2](2+sqrt(3))^j and retention of two indices per three. No assertion of infinitely many primes of the form a²±2 is needed.

## Literal parity run restriction and exact census
There cannot be three consecutive positive targets of odd multiplicity: each target must touch a square, and any two distinct positive squares beyond 1 and 4 have gap at least five. The exceptional interval 1..4 has R(2)=2 even (also R(1),R(3),R(4) odd), so no run of three. Every adjacent pair of odd-multiplicity targets is therefore centered on a single square: c=m²−1,c+1=m². This differs from a run of odd integers themselves.

Exact sieve through 1,000,000: compute smallest prime factors and divisor counts through X+1. For every c compare tau(c)tau(c+1) mod4 to the square/special criterion; for each odd c independently compare the two structural cases. No discrepancy. 177 odd multiplicities: 23 odd targets (4 Pell square targets and 19 neighbor-square targets) and 154 even targets. Adjacent pairs start at 3,48,99,575,6723,28223,28899,50175,193599; no longer run. First negative-Pell m=1,7,41,239 give four square targets within the census. Counts are finite observations, not a density law.

## Three archive lenses and peer connection
* [Parity-restricted Andrica square/pronic board](https://github.com/eliottcassidy2000/math/commit/833a8dddf43e9161282e24f796f1f4d581ec8084) distinguishes literal named offsets around a square from counts in its block. Here we retain both neighbors m−1,m+1, rather than a pronic scalar.
* [Blue grid square/pronic exponents](https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b) provides the independent square/pronic parity carrier. The number of factor pairs is a different observable, and its parity forces an actual square.
* [Marked Collatz rail twin sandwiches](https://github.com/eliottcassidy2000/math/commit/7e65e29f6da905e3e31f3331fbb2780aee93410a) preserves flanks rather than their centroid. Our two flanks differ by 2 with one forced square; the other has distinguished prime 3 mod4, not necessarily prime.
* Peer [integral parity-face trade ladder](https://github.com/eliottcassidy2000/each-problem/commit/7a8f91e44e1b97a93fa74294eb3740f4c768f2fd) likewise exposes a parity buried by a count, but its histogram-trade lattice is not this divisor parity law.

The exact constructions are independent of spectroscopy and biology. No claim that numerical equality transfers those external laws. Improving the upper bound to match the logarithmic Pell subfamilies would require controlling the variable distinguished prime; the finite bank is not a prime-density theorem.
