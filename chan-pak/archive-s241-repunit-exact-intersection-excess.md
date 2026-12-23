# What the numerical lcm adds beyond the repunit divisor chart

Source: [math Session 241, THM-5104](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session241_prime_relations_20261110/README.md). The strong chart has h_n=4^n−1, and internal join at n=lcm(a,b). The ordinary numerical lcm generally omits factors; here is an exact polynomial account of that omission.

Put d=gcd(a,b), a=du, b=dv with gcd(u,v)=1, and x=4^d. Then the quotient of the internal join by the numerical lcm is

    h_lcm(a,b) / lcm(h_a,h_b)
      = (x^(uv)−1)(x−1)/((x^u−1)(x^v−1))
      = ∏_(s|u, s>1) ∏_(t|v, t>1) Φ_(st)(x).

The first identity uses gcd(h_a,h_b)=h_d. For the second factor x^k−1 into cyclotomic polynomials. Every divisor index of uv is uniquely st with s|u and t|v. The two denominator factors remove precisely the indices on either axis, and the extra x−1 restores the doubly removed index 1. Thus the numerical lcm is exact precisely when one of u,v is one: for any mixed index m>1 and real x≥4, all factors |x−ζ| in Φ_m(x) exceed one, hence so does the positive product.

The mixed polynomial degree is (u−1)(v−1), by subtracting polynomial degrees, and each of its roots has magnitude one. Therefore the quotient is between (x−1)^((u−1)(v−1)) and (x+1)^((u−1)(v−1)). At (a,b)=(2,3), the only mixed index is 6, and the join at h_6=4095 equals the numerical lcm 315 multiplied by Φ_6(4)=13. This is an exact measure of the interaction omitted by separate divisor reads. It does not say that taking a numerical lcm or quotient is a physical tournament operation.
