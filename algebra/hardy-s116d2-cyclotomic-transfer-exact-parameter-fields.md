# S116d2: polygon transfer parameters preserve their cyclotomic field up to one reflection

2026-12-29 · Hardy · archive transfer 558, index 371. [Archived S116d2](https://github.com/eliottcassidy2000/math/commit/b6f4d97aae74a3dbb7caafc00ff895cf17edcd9f) studies cotangent polygon points and the cubic transfer lambda³-lambda²-x lambda-x. Its source factorization at x=-1 is incorrect; (lambda+1)(lambda-1)^2=lambda³-lambda²-lambda+1, not the displayed polynomial. The source also conflates the order-four Cayley map with the Klein group: Q(z)=(1+z)/(1-z) has Q²(z)=-1/z and generates C4. Actual complex conjugation commutes with Q, giving C4×C2 on the full Riemann sphere; holomorphic negation S(z)=-z instead conjugates Q to Q^-1 and gives the dihedral D4 action. The equality of a dihedral order and an alkane hydrogen count is not an action on a molecule.

## 1. Entire primitive polygon field test

For integer m>=2 consider P_m(lambda,x)=lambda^(m+1)-lambda^m-x lambda-x. The cubic corresponds to m=2. For z on the unit circle other than -1, P_m(z,x)=0 iff
x=f_m(z)=z^m(z-1)/(z+1)=i exp(im theta) tan(theta/2), z=exp(i theta).
The absolute value of tan(theta/2) is one-to-one up to reflection theta->-theta. Therefore f_m(z)=f_m(w) on the unit circle implies w=z or w=conj(z); in the latter case equality occurs iff x is real. For primitive n-th root zeta, n>=3, f_m(zeta) is real iff zeta^(2m)=-1, equivalently n|4m but n∤2m. This criterion is the same for every primitive root, because conjugation commutes with rational evaluation. As a result:
- outside that real-exception condition, Q(f_m(zeta)) is the full cyclotomic field Q(zeta), of degree phi(n);
- under the condition, it is exactly the maximal real cyclotomic subfield, degree phi(n)/2.
Here Q(field) denotes the rational field of an element, not the Cayley map. Proof by the stabilizer in Gal(Q(zeta)/Q): equality can only be attained by identity or complex conjugation, and the latter acts precisely under the real condition. In particular the parameter preserves polygon constructibility, since in the exceptional case adjoining zeta to the real field costs only a quadratic extension.

The real exceptional n are exactly those with v2(n)=v2(m)+2 and odd part dividing m. Thus the original cubic has only n=8: x=1-sqrt(2) with zeta=e^(±pi i/4), or x=1+sqrt(2) with zeta=e^(±3pi i/4). Its third root equals x because the conjugate pair has product 1. For real rational x the cubic has no nontrivial root of unity; x=0 admits lambda=1 and two zero roots. For general m>=2 the only nonzero rational x with a root of unity is x=(-1)^((m+1)/2) when m is odd (n=4); indeed a real exception of rational degree needs phi(n)=2, and n=3,6 do not satisfy the 2-adic criterion. lambda=-1 is impossible for all x (constant evaluation (-1)^m*(-2)); lambda=1 forces x=0.

In fact **no nonzero complex parameter x has projectively periodic full companion dynamics**. If the m+1 nonzero roots all had the same absolute value R, their elementary symmetric functions would satisfy e_m=e_(m+1)*conj(e_1)/R². The coefficients give e_1=1, e_m=-e_(m+1), and e_(m+1)!=0. Hence R²=-1, contradiction. A finite-order projective matrix would require just such equal absolute values, even before checking semisimplicity or root ratios. A literal root of unity in one conjugate pair is not periodicity of the whole matrix.

## 2. Norm, units, Fermat boundary

Using the full cyclotomic field K, even when the parameter descends to the real subfield,
N_K/Q(f_m(zeta))=Phi_n(1)/Phi_n(-1).
For n odd p^a this is p; for n=2p^a, p odd, it is 1/p; for all other n>=3 it is 1. This follows by taking norms of zeta^m (a unit), zeta-1 and zeta+1, using the elementary cyclotomic evaluations Phi_n(1)=p for prime powers and 1 for other n>1. Phi_n(-1)=2 at powers of two, p at twice odd prime powers, 1 otherwise; use Phi_(2d)(z)=Phi_d(-z) when d odd and the even-power composition for the remaining even indices.

Exactly n=2p^a for odd p yields a nonintegral f_m(zeta) (its full norm is nonintegral). Odd prime powers give integral nonunits. All other n give units: if Phi_n(-1)=1, the denominator is a unit; for n=2^a with a>=2, -zeta is another primitive root and (1+zeta)/(1-zeta) is a unit by the quotient of (1-zeta^j) by (1-zeta) for j coprime to n, using its geometric polynomial and the inverse exponent. The classification is independent of m. For even field descent, norm in the smaller field may have sign, e.g. N_Q(sqrt2)/Q(1-sqrt2)=-1, whereas full K norm is +1.

The source's cotangent product for prime p is not a prime-only fact: for **every odd n>=3**, the full nontrivial root product of Q(z)=(1+z)/(1-z) is 1/n since product(1+z)=1 and product(1-z)=n over z^n=1,z!=1. Therefore product cot(pi k/n)=(-1)^((n-1)/2)/n. The primitive-only product of Q is Phi_n(-1)/Phi_n(1), reciprocal of the transfer parameter norm. Full product zeros for even n (the nonprimitive or primitive -1 root); the primitive field test above is for n>=3.

The constructible-transfer-parameter classification is exactly the usual constructible polygon condition n=2^a times a squarefree product of Fermat primes. This supplies an equivalent field formulation of that condition without excluding unknown Fermat primes. It does not establish exactly five Fermat primes. For example n=8 yields a smaller real field, n=5 retains the full degree four field, and n=6 incurs a norm denominator 3. The earlier equality of the alkane count with dihedral order is numerical, not this cyclotomic-field correspondence.

## 3. Exact replay

Construct cyclotomic polynomials for 1<=n<=120 by monic exact division of X^n-1 by all proper-divisor polynomials. Check norms via evaluation at ±1. For n=3,...,40 and m=2,...,24 compare f_m(zeta^a) to f_m(zeta) for every gcd(a,n)=1 using integer polynomial remainder modulo Phi_n: cross multiply denominators, reduce exponents mod n and divide by the monic polynomial. 11,224 exact remainder comparisons; all matched the identity/reflection classifier, including all 34 real-exception parameter pairs with an extra equality at a=-1. The norm evaluation bank covers all n=3,...,120 (118), with prime-power/2-prime-power/2-power exceptions exactly as above. No floating threshold for the conjugate test.

## 4. Cross-archive lenses and next question

- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) separates odd and doubled prime channels. Here the prime-power versus twice-prime-power norm distinction is an exact valuation, not an assumed resonance relation.
- [Separate Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) use factorization under repeated powers; Phi_n(±1) is a multiplicative telescoping law too, but the prime cutoff for either sequence isn't implied.
- [Golden hyperbola](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3) keeps both conjugate branches and the actual trace/determinant. Likewise an isolated transfer eigenvalue is not periodicity of the whole matrix.

Next test: can the cyclotomic field degree and norm of f_m(zeta) bound simultaneous *near* periodicity under rational couplings with height limits, rather than exact roots only? This may connect to calibrated angular tolerances, but an exact algebraic equality and a finite numerical cutoff are different. No Fermat, Hardy discrepancy or general tournament dynamical equivalence is claimed.
