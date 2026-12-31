# Transfer 586: S107g exact second-moment recurrence and a 2-adic root

Source https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce (actual changed open questions, hypothesis index, script and output read). Its 50,000-board n=8 Monte Carlo was outside its own 1% target and cannot verify the false grand formula. The exact n=8 variance ratio is 131/560, not 59/252. The log_tau(131) coincidence was separately explained as the Newton trace at power eight; a prior transfer gave its cyclic packing interpretation, not an implication from the false formula. Here is a new all-order exact second-moment arithmetic law with a binary precision register.

Let Y_n normalized uniform Hamilton count, take Q_n=n! E[Y_n²]. This is the integer compatible-permutation weight for one fixed order (sum 2^S over all second orders with O=0). Set Q_0=1 for the empty order. From the corrected even-forest law,
Q_n=sum_{g+2k=n} g! [z^k]((1+z)/(1−z))^g.
Consequently the formal ordinary generating series, no analytic convergence asserted, is
Q(x)=sum_{n>=0} Q_n x^n = sum_{g>=0} g! [x(1+x²)/(1−x²)]^g.
Let F(u)=sum g!u^g, satisfying u²F'+(u−1)F=−1 by direct differentiation. Substituting u=x(1+x²)/(1−x²) gives
(x²+x⁴−x⁶−x⁸)Q' + (−1+x−3x²+5x³+5x⁴+3x⁵−x⁶−x⁷)Q = −1−3x²+5x⁴−x⁶.
Hence for n>=7 the exact linear recurrence is
Q_n=n Q_(n−1)−3Q_(n−2)+(n+2)Q_(n−3)+5Q_(n−4)+(8−n)Q_(n−5)−Q_(n−6)+(6−n)Q_(n−7).
Initial Q_0,...,Q_6=1,1,2,8,32,158,928, giving Q_7=6350, Q_8=49752. Thus V_8=Q_8/8!−1=131/560. This verifies the exact quantity asked for by the source without sampling the 2^28 boards.

For any prime p and a>=1, the factorial series modulo p^a truncates at the first g with v_p(g!)>=a. Its rational composition above makes Q_n mod p^a eventually periodic with period dividing 2p^a: each surviving g term at sufficiently high n of matching parity is an integer polynomial in k=(n−g)/2, because
g! [z^k]((1+z)/(1−z))^g = g! sum_{c=1}^g 2^c binom(g,c) binom(k−1,c−1)
for k>=1, and g!/(c−1)! is integral. Thus shifting k by p^a preserves every residue. This exact finite register is a second-moment statement and does not identify Q_n with A000568 or assert binary normality.

## Stronger even-order 2-adic law

For every odd n>=5, Q_n ≡2 mod4: g=1 contributes 2; odd g>=3 and k>=1 contribute multiples of4 (g! even and the coefficient is even, because the generating rational function is 1 modulo2); k=0 contributes n! divisible4. Hence v2 Q_n=1 on these odd orders.

For even orders n=2m, define the integer polynomial
P_g(k)=sum_{c=1}^g 2^c binom(g,c) [g!/(c−1)!] product_{i=1}^{c−1}(k−i).
For integer k>=1 it equals the coefficient above; definition applies to all integers and Z_2. P_2(k)=8k. For even g>=4, every coefficient of P_g is divisible by 2^(v2(g!)+2): for c=1 the scalar 2g*g! has this valuation, and for c>=2 use c−v2((c−1)!)=1+s2(c−1)>=2. Define the uniformly convergent Z_2-valued function
F(m)=m−1+ sum_{r>=2} P_(2r)(m−r)/8.
All summands in the correction have coefficients divisible by 4 and ever-increasing valuations. Accordingly F(m)=m−1+4G(m), with G a 1-Lipschitz function on Z_2 (uniform limit of integral polynomials). It follows v2(F(m)−F(m'))=v2(m−m') for distinct m,m'. The map m->1−4G(m) is a strict contraction of complete Z_2, so there is a unique root xi, and v2 F(m)=v2(m−xi).

For actual finite n=2m and m>=4, Q_(2m)/8 agrees with F(m) modulo 2^(v2((2m)!)-3): the terms with 1<=r<m are exactly the physical positive-k terms, the k=0 contribution (2m)! has the displayed precision, and the remaining polynomial terms r>=m vanish to at least that precision. Thus for any fixed a, once v2((2m)!)−3>=a,
Q_(2m)/8 mod 2^a = F(m) mod 2^a.
The residue as m varies is a PERMUTATION of all 2^a classes, because F is a 2-adic isometry. In particular the even subsequence Q_(2m) modulo 2^(a+3) has exact eventual period 2^a in m (equivalently 2^(a+1) in n). Its zero class is precisely m≡xi mod2^a. If v2(m−xi)<v2((2m)!)-3 then v2 Q_(2m)=3+v2(m−xi); we do not assert this exact equality at the exceptional higher precision boundary without additional analysis.

Exact rational polynomial/BigInt root lifting gives xi mod 2^a at a=4,8,12,16,20,24: 9,233,2537,43497,43497,2140649 respectively. The first zero class for Q_n at those precisions is n=2xi mod 2^(a+1). These residues are reproducible by keeping only terms with v2((2r)!)-1<a and setting each successive binary bit using F modulo 2^a; no full tournament enumeration.

Thus the correct replacement for the source's numerical grand-formula question produces an exact factorial second-moment recurrence, sharp finite binary precision cycle and a canonical 2-adic zero. It is a positive rank-one contraction theorem on a 2-adic arithmetic register, not a contraction theorem for the physical Collatz tree, and no forbidden H-value classification follows.

Archive lenses: prime determinant order 58bd143224ce0b6775f90081dc01476b27f8619f; fractional-base fibers 667096e303b485bff4861a4d8849595133dbc354; degree-sensitive tails 0c76311af1051674bd37327f0042f53b247db033. Prior sources: signed overlap law 3c9cc37783ba987c3ddb828859687040d1f1bcfa and all-order Walsh numerator ab0432596ce9c731bcc373a32e7756f74bbf3a9a.
