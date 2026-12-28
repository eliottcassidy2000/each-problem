# Mixed-period golden lift intersection and product

Archive: [S74 all-period golden fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-clocks/RESULT.md).

Write O=Z[phi], phi^2=phi+1, R_N=O/(phi^N-1). For m|N let J_m:R_m->R_N multiply by Q_m=(phi^N-1)/(phi^m-1). This is the same-source additive injection, not a unital map. For two divisors m,n let g=gcd(m,n), l=lcm(m,n).

Then im J_m intersection im J_n = im J_g. More strongly, for any a in R_m and b in R_n,
J_m(a) J_n(b) = J_g((N/l) * (a mod R_g) * (b mod R_g)).
In particular the image of all mixed products (as an additive subgroup, or ideal) is J_g((N/l)R_g). The entire product vanishes iff the exponent of the additive group of R_g divides N/l.

Proof: the ideal sum (phi^m-1)+(phi^n-1) is (phi^g-1), by the ordinary exponent Euclidean algorithm (phi is a unit). An element x of R_N belongs to im J_m iff (phi^m-1)x=0 in R_N: cancellation in O proves the converse. Thus simultaneous annihilation is equivalent to annihilation by phi^g-1, proving the intersection exactly without assuming unique factorization.

For the product, let y=phi^g, r=m/g, s=n/g, t=N/g. The identity
Q_m Q_n=Q_g H(y), H(Y)=(Y^t-1)(Y-1)/((Y^r-1)(Y^s-1))
holds in O; H is an integral polynomial because r,s coprime and both divide t (cyclotomic factorization). H(1)=t/(rs)=N/l. In R_g, y=1, so multiplying Q_g by H(y) agrees with multiplying by N/l. This proves the formula. With Smith factors (d_g, N_g/d_g) of R_g, mixed-product image cardinality is (d_g/gcd(d_g,N/l))*((N_g/d_g)/gcd(N_g/d_g,N/l)). The full overlap can thus be nonzero even when every mixed product is zero.

Example m=5,n=10,N=110. R_g=F_11, intersection has 11 elements, but N/l=11 kills all products. At N=10 the same overlap survives and product is ordinary multiplication on the marked period-five axis. This extends the S74 return-loss and square-zero distinction to two differently clocked sources. No Collatz convergence or positive-integer-cycle classification follows.
