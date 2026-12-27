# Exact binary and ternary primary staircases of the dyadic compatibility curvature

The [finite curvature inertia theorem](https://github.com/eliottcassidy2000/each-problem/commit/c69281c6e065a7e2384222b2b84d407404a6e235) uses K_m=Toeplitz(32,−25,11,−2) and N=m+3. The Smith reduction via the three-dimensional boundary register gives all but at most three invariant factors equal to one. Here we extract their exact 2-primary and 3-primary components by elementary valuation calculations. This is a companion to the integral Smith reduction, not a new proof of all its general divisor formulas.

Put A=2^N. The exact absolute determinants (from the primitive inverse evaluation Gram and, at singular clocks, border elimination) are:

|N mod6|det magnitude D|
|---|---|
|0|N[(A−1)/3]^2|
|1|(A−2)[(N−2)A+2]/9|
|2|[(N−3)(2A+1)+9]/9|
|3|[(N−4)A²+2NA+N+4]/9|
|4|abs(A[(N−6)A+2(N+3)])/9|
|5|abs((2A−1)(2A−N−2))/9|

For nonresonant Dirichlet T, the Gram in the prior proof used second evaluation entries 2^i rather than primitive 2^(i−1); hence det K=abs(det T ·det Gram/4). On N=3 mod6 the magnitude of pseudodeterminant of T equals the squared norm 2N/3 of the actual null vector, from differentiating its characteristic Chebyshev recurrence at the sixth-root resonance. The first guard pairing with that null vector is 2 and the second covector is twice its primitive version, so the bordered determinant magnitude is exactly |w^T x| in that report's notation, giving the fourth line. The N=0 determinant follows from the three-factor Smith product.

The Smith boundary formulas used here: for N=0, h=(A−1)/3, factors d1=gcd(N,h/3), d2=(h/3)gcd(N,3h)/d1, d3=3Nh/gcd(N,3h). For N=1, set h=(2^(N−1)−1)/3, d1=1,d2=2gcd(N−1,h/3),d3=D/d2. For N=5, set h=(2^(N+1)−1)/3, d1=1,d2=gcd(N+1,h/3),d3=D/d2. All remaining clocks have cyclic cokernel.

## Complete primary exponent table

Each entry lists the exponents of 2 or3 in the last three Smith factors, in increasing order. Exponent zero means unit; dummy units may be dropped for small m.

| N mod6 | 2-primary exponents |3-primary exponents |
|---|---|---|
|0|(0,0,v₂(N))|(a−1,a,a+1), a=v₃(N)|
|1|(0,1,1)|(0,a−1,a), a=v₃(N−1)|
|2|(0,0,v₂(N+6))|(0,0,v₃(N−2)−1)|
|3|(0,0,0)|(0,0,v₃(N)−1)|
|4|(0,0,N+1)|(0,0,v₃(N+2)−1)|
|5|(0,0,0)|(0,a−1,a), a=v₃(N+1)|

### Binary proof

At N=0, h is odd: both initial invariant factors odd and v2(D)=v2(N). At N=1, write t=N−1, B=2^t, h=(B−1)/3. Then D=(4h/3)(tB−3h), with h/3 odd and bracket odd, while d2 has exactly one factor2. At N=2 numerator D times9 is N+6 modulo 2^(N+1), and N+6<2^(N+1) for the physical N≥8. At N=3 every factor in the factored numerator (A+1)[N(A+1)−4(A−1)] is odd. At N=4 the bracket (N−6)A+2(N+3) has binary depth1. At N=5 both h/3 and 3h−(N+1) are odd.

### Ternary proof

For t divisible6, LTE gives v3((2^t−1)/3)=v3(t). At N=0 apply this to h and substitute the Smith gcds: d1 has depth a−1, d2 depth a, d3 depth a+1. At N=1, D=(4h/3)(tB−3h), bracket depth a since tB depth a and 3h depth a+1. At N=5, D=(h/3)|3h−t| similarly. In both cases v3(D)=2a−1, and the displayed d2 gives depth a−1.

For N=2, j=(N−2)/6≥1. Substitute A=4·64^j:

    D=6j+(6j−1)·8(64^j−1)/9.

LTE gives v3(64^j−1)=2+v3(j), so only the second term has depth exactly v3(j). Hence v3(D)=v3(N−2)−1.

For N=3, the numerator determinant factors as (A+1)[N(A+1)−4(A−1)]. Odd N divisible3 gives v3(A+1)=1+v3(N), and the other bracket is a 3-adic unit. Divide by9.

For N=4, j=(N+2)/6≥1; substitute A=64^j/4:

    (N−6)A+2(N+3) = [(3j−4)(64^j−1)+27j]/2.

The first summand has depth2+v3(j), the second3+v3(j), hence D has depth v3(j)=v3(N+2)−1 after division by9. The Smith group is cyclic on N=2,3,4, so those determinant valuations determine the entire primary part.

Direct fraction-free determinants m=1..60 agree with all binary exponents summed and with all ternary exponents summed (including the N=2 and N=4 formulas, checked against the displayed exact determinant identity). The factor depths themselves use the stated integral boundary Smith reduction. The comparison with the real curvature is a separation: the negative-index progression does not see the exponential binary exponent N+1 on one clock and the logarithmic v2(N+6) on another.
