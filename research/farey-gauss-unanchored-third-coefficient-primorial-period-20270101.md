# The first oscillatory free-phase Farey coefficient has exact primorial period
2027-01-01. Extends [Cauchy's anchored two-chamber formula](https://github.com/eliottcassidy2000/each-problem/commit/29c8739ce9d64e6b9dc22312f9a0661ca70d62c6) and Hardy/Ramanujan's independent all-chamber unanchored gap formulas shared in the seminar.

Let N=k−1≥1, x,t uniform on the circle, and P_N(c) be the probability that all t+jx (mod1), 0≤j≤N, lie in one fixed arc of length c. Fix 0<c<1, h=1−c and K=ceil(1/h)−1, so the small denominators are 1..K. For N≥2K, the exact finite expression is

 P_N(c)= Σ_{b=1}^K (1/b−h)^2 Σ_{0≤r<b, gcd(N−r,b)=1} [(r+1)/(N−r)+(b−r−1)/(N−r−b)].

When b=1 the second numerator is zero. Formula valid at endpoints by zero gap margins; denominator N−r−b positive since N≥2K.

Derivation: on Farey cell a/b<x<A/B, set α=bx−a, β=A−Bx. The successor permutation sends i→i+b if i≤N−b, i→i−B if i≥B, else i→i+b−B. These images partition the indices and their forward positive lengths sum to Bα+bβ=1, so this is the actual circular successor. Multiplicities α,β,α+β are N+1−b,N+1−B,b+B−N−1. The shift measure is Σ(gap−h)_+. Integration of each affine gap gives its positive triangular area. For N≥2K one denominator in any contributing cell is small b≤K, the other B=N−r with 0≤r<b and gcd(b,B)=1; 1/B≤h. Only β and mixed gaps contribute in the orientation with b on the left. Their integrals are (1/b−h)^2/(2B) and (1/b−h)^2/(2(B−b)). Multiply by their counts r+1 and b−r−1, respectively, and combine reflected cell to obtain the formula. The Farey ordered coprime pairs occur exactly once. Independent 9,866 literal gap checks and 7,672 numerical full-cell versus short-bank comparisons agreed.

Expand for fixed h:

 P_N(c) = C1(h)/N + C2(h)/N² + C3(h,N)/N³ + O_h(N^−4)

 C1=Σ_{b≤K} φ(b)b(1/b−h)^2,
 C2=Σ_{b≤K} φ(b)b(b−1)(1/b−h)^2,
 C3=Σ_{b≤K}(1/b−h)^2 Σ_r 1_{gcd(N−r,b)=1} b[−r²+(b−2)r+b(b−1)].

The first two coefficients have no residue dependence, as independently noted by Ramanujan. **The exact minimal period of C3 is the product of the distinct primes ≤K**, with empty product 1. In particular it is not lcm(1,...,K) once K≥4. In fact every coefficient of the convergent expansion at 1/N has period dividing the same primorial: the only N-dependent selector uses gcd, which sees rad(b). We now prove minimality at order 3.

Let p≤K be prime, z=exp(−2πi/p). Work over a full common period and compute the normalized Fourier coefficient of C3 at frequency 1/p. Terms with p∤b vanish because their periods divide b. For p|b write f_b(r)=b[−r²+(b−2)r+b(b−1)]. Its DFT at z is
 Σ_{r=0}^{b−1} f_b(r)z^r = 2b²/(1−z)^2,
 by Σ z^r=0, Σ r z^r=−b/(1−z), Σ r²z^r=−b²/(1−z)−2bz/(1−z)^2. The unit indicator U_b(s)=1[gcd(s,b)=1] has Fourier sum Σ_s U_b(s)z^s=−φ(b)/(p−1): the reduced residues are equidistributed among the p−1 nonzero residues mod p, whose exponential sum is −1. Thus the Fourier coefficient of the convolution f_b*U_b normalized by b is
 −2b φ(b)/[(p−1)(1−z)^2].
The positive weights (1/b−h)^2 cannot cancel these terms. The b=p term is strictly present, so every prime p≤K must divide every period of C3. Together with the primorial upper period this proves exact minimality.

The denominator-2 chamber is especially transparent: for 1/2<c≤2/3 and N≥4,
 P_N(c)=c²/N+(c−1/2)²*[1/N+1/(N−2)] for N odd,
 P_N(c)=c²/N+2(c−1/2)²/(N−1) for N even.
At c=4/7, this gives C1=33/98, C2=1/98. At c=6/7 (h=1/7), C1=48/35, C2=309/245, and C3 has exact period 2*3*5=30 (not 60). This is an actual free phase calculation, not an independent phase or LRC theorem.

Archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [valuation-conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [separate Mersenne/Lucas chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The first fluctuating coefficient records squarefree conductors, not the full denominators. No claim about arbitrary multiple-arc coverage.
