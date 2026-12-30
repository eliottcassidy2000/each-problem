# Raw projective congruences on a smooth plane cubic, including bad primes

**Theorem.** From a smooth projective plane cubic F over Q given by integral coefficients of absolute value ≤H (H≥2), one can compute positive integers A,B ≤H^O(1), independent of all marks, as below. At any finite set of distinct primes prescribe arbitrary raw projective residues modulo p^e (primitive homogeneous coordinates up to units). No regularity assumption on the reduction is needed. Write M=∏p^e.

If there is a rational point with the prescribed residues, the orbit of such a point under translations preserving the marks contains the translate of a subgroup of J(Q) of index at most

    I = 9^ω(M) M gcd(A, M^c) gcd(B, M^c)² ≤ 9^ω(M) M A B²,

where J is the Jacobian, ω counts distinct primes, and c may be any integer ≥log₂(AB)+1. Equivalently take I=∏_{p|M} 9p^{e+v_p(A)+2v_p(B)}. This is polynomial in M and H. Neither a local group exponent nor a supplied atlas of integral action charts is required.

Consequently the [rank-free Gaussian height proof](https://github.com/eliottcassidy2000/each-problem/commit/18d9ef32359c2be86eb81dcb83c5d3b7af5a6cc0) under numerical BSD for J gives a witness algorithm for these marked points outside up to b prescribed geometric points. Logarithmic height is ≤(1+b)² (HM)^O(1). This complements the [good-model argument](https://github.com/eliottcassidy2000/each-problem/commit/7cf78d1d6def449bc7bb0d244d30e56fd3ad5be2). It does not infer a global point from separate local ones.

## 1. One loss on the raw input coordinates

Use the intrinsic ternary morphism τ(P,Q,R)=P+Q−R on the cubic C. It is defined without a rational origin. On a dense open it is third(third(P,Q),R) by the chord law. To compute the third point rationally, for two distinct generic points X,Y write F(sX+tY)=st(as+bt); then use [s:t]=[b:−a]. Compose twice. The generic construction extends as stated by the group law after choosing a geometric flex, and the result descends since the expression is intrinsic.

Compute its **graph** over Q by closing the generic graph, not merely cross-multiplying at zero coordinates. For example on each product chart of C⁴ take the input equations and the equations for a normalized output using the rational tuple, saturating by the selected output denominator. On that nonzero open the scheme is a graph over a smooth integral source, so this gives the actual graph ideal after closure. If an open is empty the chart ideal is the unit ideal. All polynomials can be cleared to integral coefficients.

Normalize Q and R in the same source patch. In each chart of this graph, adjoining the two affine coordinate differences Q−R yields the scheme-theoretic diagonal restriction: it is the graph over Q=R, with output Y=P. Thus each projective minor Y_i P_j−Y_j P_i belongs to that ideal over Q **without taking a power**. Clear the denominators of polynomial membership identities; use the product of these positive denominators over finitely many charts and minors as A. This is why the input precision loss is additive, not a multiple of e.

For primitive local coordinates choose unit patches for P,Q,R,Y; congruent Q,R share a unit patch. If Q≡R modulo p^(e+v_p(A)), substituting in those identities gives Y≡P modulo p^e. This holds for all P simultaneously, including points reducing to singular points of the given plane model.

## 2. Count the actual residue classes

Make F primitive. On each of its three affine patches f=0, smoothness in characteristic zero gives an integer identity

    B_patch = U f + V f_x + W f_y,

after denominator clearing. Let B be the product of the nonzero absolute constants. For p fixed put a=v_p(B). At every integral local solution a partial derivative has valuation ≤a. The number of projective classes hit by actual local points modulo p^m is at most 9p^(m+2a).

Indeed a primitive homogeneous F gives a nonzero polynomial of degree ≤3 modulo p in each affine patch. It has at most 3p zeros there. For m≤a+1 lift arbitrarily: 3p·p^(2m−2)≤3p^(m+2a). For m>a+1 first lift the mod-p rows to precision a+1, costing at most 3p^(2a+1) rows. In any occupied row, choose a partial, say f_y, of valuation h≤a, constant in valuation throughout that row. There are p^(m−a−1) choices of x modulo p^m. Two actual solutions with x matching to that precision have y matching modulo p^(m−h), by subtracting f and using the divided difference in y, whose valuation remains h because the y-values agree mod p^(a+1). Hence at most p^a possible y residues. Multiply and sum the three patches. We have not counted all possibly spurious singular solutions of a truncated equation.

All graph and membership operations above are fixed-format. For example use an auxiliary variable for saturation, elimination and rational linear algebra in bounded degree. With fixed numbers of variables and degrees there is a uniform effective bound on the number of arithmetic operations, independent of coefficient heights; one can use fixed-format elimination and ideal membership bounds. A fixed number of rational operations grows the bit length by at most a constant factor plus a constant. This gives A,B≤H^O(1) and a primitive-recursive construction.

## 3. Index, not annihilator

Let K be the subgroup of J(Q) whose translations preserve the raw reductions of **all** rational points at all marks. This is a subgroup: the inverse follows by applying the property at the translated point. Once there is a rational point, identify C(Q) with a J(Q)-torsor. By §1, Q,R matching at each deeper precision have Q−R in K. Hence distinct cosets require different tuples of deeper reductions. Section 2 gives [J(Q):K]≤I. No coset representatives have to be computed.

The canonical cubic map P↦[3P−H_line] carries this orbit onto a translate of 3K. The projection of K to the free lattice has index at most I. Apply the Gaussian result before scaling by 3, so the squared radius budget is multiplied by ≤9I², not by the square of a factorial or a product of unknown component exponents. In positive rank use b+1 distinct short target values as in the preceding proof. Each has at least one rational lift retaining all marks. At least one fiber avoids the excluded points. In rank zero enumerate every rational torsion target. Solve each bounded fiber and check its actual rational lifts and the marks. This is an existence-to-bounded-search argument; no simultaneous p-adic approximation principle is assumed.
