# Effective p-adic Pareto witnesses for fixed polynomial products

This answers the quantitative question raised by the finite central-factorial evaluation bank in https://github.com/eliottcassidy2000/each-problem/commit/500fe21fcc72407add8de7e2d7aa40834e216656. It is independent of the exponents in the product.

Let f_1,...,f_s be nonzero integer polynomials, F=product f_i of degree D and leading coefficient A. For any prime p put B_0=v_p(A D!)+1, B_{j+1}=B_0+D B_j. Let M=(D+1)p^{B_s} (a deliberately generous bound). For every positive integer k there is an integer 1<=r<=min(k,M) such that
v_p(f_i(r))<=v_p(f_i(k)) for all i, with v_p(0)=infinity. In addition v_p((r-1)!)<=v_p((k-1)!). Consequently for every exponent vector e_i>=0 the minimum defining
v_p(gcd_{k>=1} (k-1)! product_i f_i(k)^e_i)
equals the minimum on 1<=k<=M. The same bank works without the factorial. Zero exponents ignore the corresponding factor.

## Proof

For any residue class a mod p^b (choose 1<=a<=p^b), the polynomial G(T)=F(a+p^b T) has leading coefficient A p^{bD}. Its D-th forward difference is the constant D! A p^{bD}. Hence among T=0,...,D some value has valuation <=v_p(A D!)+bD = B_0−1+bD. At the corresponding r<= (D+1)p^b all individual valuations are at most that bound, since each is nonnegative. The same assertion holds for b=0.

Now fix k>M; define b=0 initially and maintain a class congruent to k mod p^b. Call a coordinate frozen if its valuation at k is strictly below b: every representative has exactly that valuation (integer-coefficient polynomials preserve congruence). At stage b choose r in the class by the forward-difference result. If all unfrozen valuations at k are at least B_0−1+bD, then r is a simultaneous dominating witness. Otherwise an unfrozen coordinate has finite valuation <B_0−1+bD. Set b'=B_0+bD. This locks that coordinate, retains all previously frozen ones, and proceed. Each failure locks at least one more coordinate; after at most s failures all are frozen and the next representative works. All b are bounded by B_s, including D=0 (constant case immediate). Thus r<=M<k. If k<=M take r=k. Factorial valuation is monotonically nondecreasing. Taking nonnegative linear combinations proves the stated minima, including cases with exact zero factors.

This gives a fully explicit, primitive-recursive uniform bank, even for polynomials sharing roots or with arbitrarily deep p-adic roots. It does not rely on compactness, roots in the residue field, distinctness of factors or prime splitting. The bound is not claimed sharp. A much smaller adaptive bank often results by using the actual frozen subset's product and removing factors that are already frozen. The primitive-recursive finite optimization here is unrelated to existence of a uniform PR rational-point bound for arbitrary cubic varieties.
