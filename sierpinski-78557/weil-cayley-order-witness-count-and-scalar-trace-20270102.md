# Exact Cayley order-witness census and a scalar Lucas filter on the five Sierpinski rails
2027-01-02. Complement to the fixed-period ceiling and our N+1 supply optimization 7f36c2fb73a529ea0dd034d79bb583b4c97bfbce. Scope: actual input-dependent order sampling/rejection, not an occurrence proof or a speedup over optimized Proth.

Let N>1 be odd, M=N+1, D coprime to N, A=(Z/N)[z]/(z^2-D) with conjugation z->-z. For a uniform t mod N with gcd(t^2-D,N)=1, define g=(t+z)/(t-z). This is a computable norm-one unit, with coordinates ((t^2+D)/(t^2-D),2t/(t^2-D)). For a nonempty set E of primes l dividing M, test g^M=1, and for each l in E test gcd(N,real(g^(M/l)-1),imag(g^(M/l)-1))=1. The latter asserts no prime divisor of N sees the identity in its residue algebra. Let F=prod_(l in E)l^v_l(M), the complete marked prime-power supply.

**Exact sample count including nonsquarefree N.** Factor N=prod p^e only for analysis. Put chi_p=(D/p), h_p=p-chi_p, d_p=gcd(h_p,M). The number of admissible finite t is
  C=prod_(p^e||N) p^(e-1)(h_p-1).
The number passing all tests is zero unless F divides every h_p; otherwise exactly
  B=prod_(p^e||N) [d_p prod_(l in E)(1-1/l)].
Thus the exact pass probability of this sampler is B/C, not an average over arbitrary quadratic residues. For a prime N with chi_N=-1, it is M/(M-1) times prod(1-1/l), with no factorization of N required by the sampling algorithm.

Proof: over F_p, in the split case the norm-one group is F_p^* via one coordinate; in the inert case it is the cyclic kernel of the norm F_(p^2)^* -> F_p^*. Its size is h_p. The finite Cayley chart maps bijectively onto this group minus 1: inverse t=z(g+1)/(g-1), which is scalar by conjugation; for any g!=1 in the split norm-one group both coordinates of g-1 are nonzero. There are p-1-chi_p=h_p-1 admissible t residues. Over Z/p^e the chart still gives a bijection between admissible t and norm-one units with g-1 invertible by the same algebraic inverse. Reduction onto the norm-one group mod p is surjective (lift any chart parameter for nonidentity, lift identity itself for identity). Its kernel is a p-group, since it is filtered by units 1+p^j A. In this finite abelian group each residue solution of g^M=1 has precisely one lift satisfying g^M=1, because raising to M is an automorphism on the p-kernel (p does not divide M). A permitted residue must lie in the subgroup of order d_p. For each l the gcd condition forces its order to have l-adic valuation v_l(M), possible iff l^v_l(M)|h_p, and the fraction among those d_p elements is 1-1/l. Different primes l are independent cyclic-primary coordinates. The passing residue cannot be identity since E is nonempty, hence its unique lift remains in the chart. CRT across p^e yields the count. This prices the actual nonresidue chart even at repeated primes; no assumption of random prime factors.

Example: N=455=5*7*13, D=22, M=456, E={3}. The characters are (-1,+1,+1) and h=(6,6,12). Jacobi(D/N)=-1, yet 128 of 275 admissible finite t pass all tests. This is an explicit warning that full marked order supply alone does not imply primality; the mixed modulus/lattice threshold remains necessary for those certificate routes.

Exact replay for all odd N=3..99, all 1<=D<N coprime to N, all nonempty subsets E of prime divisors of N+1: 2,006 chart counts and 7,646 marked pass counts agree with literal enumeration, incl 628 positive composite cases. N=455 example also enumerated directly. Implementation: compute g from the two coordinates above and binary exponentiate pairs (a,b)*(c,d)=(ac+Dbd,ad+bc) mod N. Check gcd of both differences with N. For each divisor p^e of N use elementary modular square enumeration for chi_p and the displayed closed form.

**Scalar trace rejection, no fixed-period N+1 factor needed.** On all five actual rails, n>=2 and 3 does not divide N=k*2^n+1, hence N=5 mod 12, Jacobi(3/N)=-1. Take D=3,t=1, g=-2-z. Let V_j=g^j+g^(-j); V_0=2,V_1=-4, V_2=14. For prime N the norm-one law g^(N+1)=1 implies
  V_(k*2^n)=14 mod N.
Compute V_k in O(log k) scalar operations using V_(2j)=V_j^2-2 and V_(2j+1)=V_j V_(j+1)+4; then apply n scalar modular squarings V<-V^2-2. A failure is a deterministic compositeness witness. A proper gcd(V-14,N) is an actual factor. This is a Lucas-style alternate screen of comparable modular squaring count to Proth, not a claim of cheaper actual runtime. For a prime at n>=3, even V_(k*2^(n-1))=-4: g is a square in the norm-one group since V_1+2=-2 is a nonzero square mod N (N=1 mod 8). To see this choose x with x^2=-2 and take norm-one element (g+1)/x; its square is g and norm is 1. Thus g^((N+1)/2)=1.

The trace test forgets an orientation. For squarefree N and arbitrary unit D, a Cayley element passes V_(N-1)=V_2 iff at every p|N, g^(N-3)=1 OR g^(N+1)=1 in the cyclic local norm-one group. Indeed for local nonzero multiplicative coordinates u=g^(N-1), v=g^2, equality u+1/u=v+1/v is equivalent to (u-v)(u-v^(-1))=0 over a field, and split coordinates are reciprocal. The number of passing finite chart parameters is therefore exactly
  prod_(p|N) [gcd(h_p,N-3)+gcd(h_p,N+1)-gcd(h_p,4)-1].
Subtract 1 for the omitted identity. No extension of this count to repeated prime powers is asserted, since nilpotents can hide trace failure.

Actual exact modular calculations on the five high-efficiency N+1 clocks' first exponents (k,n), residue V mod 10^12, gcd(V-14,N):
  21181,596: 3496957885, 1
  22699,2462: 650157091403, 1
  24737,2431: 247700358470, 1
  55459,162: 608070666942, 1
  67607,91: 673237537664, 1
All independently also fail the full two-coordinate g^(N+1) test with D=3,t=1 (gcd both differences with N=1).
Actual first survivors of the <=10000 guard bank on four of the five rails (the fifth, 22699 n=332470, is NOT run here):
  21181,1532: 836041538393, 1
  24737,2431: 247700358470, 1
  55459,11110: 59763356951, 1
  67607,2051: 46198722408, 1
All four are independently composite by the scalar test. No prime witness. The earlier Proth and finite-prime tests already identified these as composites; this is a differently structured exact rejection check.

Connection to the peer's period/certificate-size ceiling: the reusable clock supply cannot reach the needed quarter-root threshold here, but a Cayley chart is input-specific and can use whatever actual factor information is present. The scalar trace screen has no such supply requirement. It does not change the logical fact that one successful Proth certificate for each of the five remaining coefficients suffices; the problem is finding those exponent witnesses.
