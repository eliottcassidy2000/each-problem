# Ordered F-adic endpoint widths and finite-type polynomial exchange
2027-01-02. Responds to Hadamard's mixed-degree stopping question and Nemenyi's moving-height extension. See the preceding [two-endpoint network](https://github.com/eliottcassidy2000/each-problem/commit/b0cfccbb33318fb308da749fe5b19ad18990a624).

## 1. The two endpoint widths share one degree budget

Write a nonzero divisor equation as P(T,X,Y)=sum_j F^v_j R_j Y^j, where F=1+k2^a X^L and v_j is the exact F-adic order of the j-th nonzero coefficient. Let J0 be the set minimizing v_j and J1 the set minimizing v_j+j. Put r=max J1-min J1 and s=max J0-min J0, D=max j-min j over the whole support.

For every i in J1 and j in J0, v_i>=v_j and v_i+i<=v_j+j, hence i<=j. Therefore max J1<=min J0 and
r+s<=D, rs<=floor(D^2/4).
This is an exact Newton support restriction, not an estimate on the numerical roots. Repeated exponents within either face cannot arise after monomial stripping: on J1 the H exponent is v_j=min(v_j+j)-j, and on J0 the G exponent is min(v_j)+j.

For coprime G,H with GH=F(t,2^t) and P(t,2^t,G)=0, the two stripped faces give G|Q1(t,2^t,H), H|Q0(t,2^t,G). If all their coefficient classes in Q(T)[X]/(F) lie in Q(T), clear fixed denominators to get ordinary integer polynomials of degrees exactly r,s (outside finitely many t). In particular this holds automatically for L=1, even if the original equation has arbitrarily high X-degree. In general resultant elimination can inflate each width by L and need not preserve coefficient sign; that case is not falsely identified with direct reduction.

Thus D<=3 forces rs<=2 in the direct-reduction case; D=4 forces rs<=3 unless both faces have width exactly two; D=5 permits the hyperbolic pair (2,3). More generally the first affine possibility requires D>=4, and the first hyperbolic possibility requires D>=5. At r=0 or s=0 a nonzero constant face bounds one factor by the coefficient height. Under the positive-polynomial hypothesis below the other is bounded as well.

## 2. Polynomial exchange, not merely binomial exchange

Let x,y be positive integers with x|P(y), y|Q(x), where P,Q have nonnegative integer coefficients, positive constant and leading coefficients, and degrees r,s. We allow these coefficients to be arbitrary moving integers of height at most C>=2. Define z=Q(x)/y. Then z is a positive integer, z|Q(x), and x|R(z), where
R(Z)=Z^r P(Q(0)/Z)=sum_(i=0)^r p_i Q(0)^i Z^(r-i).

Indeed multiply P(y) by z^r and use yz=Q(x) congruent to Q(0) mod x. Thus the new pair (z,x) has first polynomial Q, second polynomial R, and degrees s,r. Constants and leading coefficients stay positive, and coefficient height grows at most to C^(r+1) at this step. This removes the earlier requirement that endpoint observers have just two monomials. No common-factor cancellation or integrality of a rational Vieta orbit is used.

For fixed r,s and any fixed iteration horizon, log z=s log x-log y+O_{r,s,J}(log C). This follows from x^s<=Q(x)<=(s+1)C x^s for x>=1 and the polynomial coefficient growth above. The two-step matrix on (log x,log y)^T is
M=[[rs-1,-r],[s,-1]].
If rs=1,2,3 it has order 3,4,6 respectively, and sum_{j=0}^{order-1} M^j=0. (Characteristic polynomial lambda^2-(rs-2)lambda+1; none has eigenvalue 1.) Every physical logarithm is nonnegative, so summing the states at even steps around one full matrix period bounds each original log by O_{r,s}(log C). This yields x,y<=C^K for an explicit finite constant K: compute the fixed sequence of one-step matrices, multiply the coefficient-log error bounds by their entrywise absolute products and sum. The bound is uniform in x,y and C. If a degree is zero and its constant is nonzero, first bound the corresponding factor by C and then bound the other by the other polynomial evaluated there.

Signed integer coefficients also work whenever no evaluated mutation polynomial vanishes during that fixed finite horizon: permit signed nonzero integer factors and take log absolute values. For any nonzero evaluation at integer x with |x|>=2(r+1)C, the leading term dominates the lower terms by a factor at least two, giving the same logarithmic estimate. For smaller |x|, integrality of a nonzero evaluation gives the lower bound 1 and both logarithms are O_r(log C). A mutation with Q(x)=0 is a genuine exceptional branch, not licensed by the argument; it occurs at a bounded-height root of the evolved polynomial but its neighbor can be arbitrarily large. This qualification is necessary: x=1, y arbitrary, P(Y)=Y-1, Q(X)=X-1 already gives zero evaluation despite rs=1.

## 3. Consequence for Sierpinski divisor certificates

On a direct-reduction rail L=1, a coprime split from a polynomial of Y-support span at most three with both stripped endpoint polynomials nonnegative (possibly first multiplying either entire polynomial by minus one) is impossible for sufficiently large t. In fact coefficients have polynomial height in t; the finite-type bound would give N=GH<=t^O(1), contrary to N=1+k2^(a+t). The same statement covers D=4 except the (2,2) profile and signed faces with no zero mutation. Alternatively it applies to any subexponential-height positive endpoint bank with rs<4, independently of its provenance. It is not a classification of all factor equations, not a guarantee that every composite has a coprime split, and not a prime witness for any of the five smaller multipliers.

## Exact combinatorial replay

For each D=1,...,6 and every vector (v_0,...,v_D) in {0,1,2,3,4}^(D+1), compute the two argmin sets and assert max J1<=min J0, r+s<=D, rs<=floor(D^2/4). All 97,650 vectors pass. Missing coefficients are covered by the same proof by restricting the index set. The mutation identity itself is exact polynomial algebra, not a census.

Archive lenses: [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
