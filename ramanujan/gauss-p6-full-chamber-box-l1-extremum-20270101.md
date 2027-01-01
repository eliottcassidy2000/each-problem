# Full P6 chamber reduces to a real box moment extremum (integer loss is constant)

2027-01-01 Gauss. **Exact finite reduction and asymptotic constant-factor equivalence.** Complements [Lagrange's squared-binomial Hahn proof](https://github.com/eliottcassidy2000/each-problem/commit/26f554d52154d713242824d36fe96111c3420f1d), actually read, which proved exponential base 8/17 with a remaining square-root polynomial gap. Also builds on the [comparison chamber criterion](https://github.com/eliottcassidy2000/each-problem/commit/18752b807bd1477060713ee8f66b589c90e9eb27).

For n and 0<=r<=n define the REAL extremum
M_(n,r)=max { a_r : F(t)=sum c_k t^k, |c_k|<=binom(n,k), a_j=[x^j]F(1+x)=0 for j<r }.
Let M_n=max_r M_(n,r). Real coefficients temporarily allowed. Then the full closed right-hand odds chamber radius rho_n, for all INTEGER event polynomials of depth <=n, satisfies
rho_n = Theta(1/M_n).
There is no extra n-dependent rounding penalty. Moreover there is an exact finite root-set formula:
M_(n,r) = (1/r!) min_(S subset {0,...,n}, |S|=r) sum_(k=0)^n binom(n,k) | product_(i in S)(k-i) |.
This converts the remaining polynomial-order gap into the L1 norm of a discrete monic extremal polynomial with binomial weights, rather than the squared-binomial L2 norm. No matching polynomial asymptotic is asserted yet.

## Exact L1 dual

The primal is a finite box LP: a_j=sum c_k binom(k,j). Its dual is the minimum, over real lambda_0,...,lambda_(r-1), of
sum_k binom(n,k) | binom(k,r) - sum_(j<r) lambda_j binom(k,j) |.
Equivalently minimize the weighted L1 norm of a degree-r polynomial with leading coefficient 1/r!. The minimum exists since the evaluation map is injective on the r free lower coefficients and all weights are positive (coercivity). On any fixed closed sign chamber of the evaluation coordinates, this objective is linear. Choose a chamber containing an optimum. Its recession cone contains no line: a line would force a lower-degree variation vanishing at every grid site. Hence an optimum occurs at a vertex of the sign chamber. There r independent inequalities are active, i.e. the residual polynomial vanishes at r distinct integer k's. This gives the stated formula, including r=0 (empty product). It is also possible to solve the dual as a rational LP without scanning the binomially many root sets.

Complementary slackness provides a geometric picture: the maximizing c_k is at the signed capacity bound except possibly at the r roots, where the remaining moment constraints fix the permitted adjustment. This tells which Hamming layers are actual partial members of the events, not only a Taylor estimate.

## Lower chamber radius

For a nonzero integer event polynomial of depth m<=n, let a_j be its first nonzero Taylor coefficient, integral and |a_j|>=1. Divide it by |a_j| then subtract sign(a_j)(t-1)^j. The resulting real polynomial has zero coefficients through j, box norm at most twice the depth-m capacities, and next Taylor coefficient a_(j+1)/|a_j| (because the subtracted polynomial has no higher Taylor terms). Thus |a_(j+1)/a_j|<=2 M_(m,j+1)<=2 M_n. Here M_n>=2 M_(n-1), because multiplying a feasible polynomial by (1+t) doubles its first nonzero Taylor coefficient and obeys the next Pascal capacity. The j=n case is automatic.

All original absolute Taylor coefficients sum to <=3^m; therefore on 0<x<=c/M_n the relative tail after the next degree is <=3^n x²=o(1). For the last fact use Lagrange's Hahn test M_n>=max_r D_r=Omega((17/8)^n/sqrt(n)), since any unit L2 norm vector obeys the box. Taking c small gives sign stability throughout the entire interval, including arbitrarily high ties at fair.

## Upper chamber radius with general real extremizer

Choose r with M_(n,r)=M_n. It can be taken 1<=r<=n/4 for all sufficiently large n: Lagrange's exact D_r formula gives M_(n,r)<=sqrt(n+1)D_r; its binomial(2n+1,1/17) tail is exponentially small for r>=n/4, while r near 2n/17 has D_r=Omega((17/8)^n/sqrt(n)). The r=0 bound 2^n is smaller too.

Let a real extremizer be (t-1)^r G(t), with G(1)=M_n. Scale G by 1/8 and round each ordinary coefficient to its nearest integer, yielding G_int. The rounding error after multiplying by (t-1)^r is coefficientwise at most (1/2)binom(n,k), because the absolute multiplier (1+t)^r times the all-ones polynomial of degree n-r is coefficientwise dominated by (1+t)^n. Thus (t-1)^r G_int costs at most (5/8) binom(n,k), and G_int(1)=M_n/8+O(n).

Now form the literal comparison polynomial

    F_int(t) = (t-1)^(r-1) t - (t-1)^r G_int(t).

The first term costs binom(r-1,k-1)<= (r/n)binom(n,k)<=binom(n,k)/4. Hence the combined integer coefficients fit the original Hamming-layer capacities. Its first nonzero Taylor coefficient (degree r-1) is 1, the next is 1-G_int(1)=-M_n/8+O(n). All further absolute Taylor coefficients are bounded in total by 3^n. After factoring x^(r-1), at x=16/M_n the sign is strictly negative for large n since the tail O(3^n/M_n²)=o(1), whereas at x sufficiently small it is positive. This constructs a strict interior crossing as desired. **No positivity of G_int is required.** This is why rounding an arbitrary box LP optimizer works, not just the special positive squared-binomial polynomial.

The exact asymptotic task is now M_n, sandwiched by the known D_r and sqrt(n+1)D_r. The L1 formula may support an asymptotic analysis of optimal integer root placements. No claim about infinite Borel representation, or product law identification from a finite qualitative chamber.

## Three lenses
- [factorial and p-ordering precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): the first surviving coefficient is preserved before rounding the annihilator quotient.
- [Hahn sentinels](https://github.com/eliottcassidy2000/math/commit/bb5aefe77318eec5bd26d395fe5e034d14b3fd5b): the squared-binomial comparison is a different norm than the exact L1 dual.
- [pair resonance vs screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md): retain the real capacity constraint rather than a second-moment surrogate.
