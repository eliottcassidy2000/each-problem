# Cassidy's constant: exact calibration and Poisson de-smoothing at the Hardy scale

## Recover the actual archive normalization

Let c_n count unordered distinct pairwise-coprime positive odd triples of sum n. Put r_n=(c_n+(1-(2/n))/2) mod 2, n odd, where (2/n) is the Jacobi symbol. The user's prior conversation specifies
rho=4 exp(-pi) sum_{n>=5 odd} r_n pi^(n-2)/(n-2)!.
The sine background is zero at pi. Important: the [period-12 Jacobi model](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md) is a different exact definition, with flags 1 for n mod 12 in {3,5,9}. The original literal triple rule and that periodic rule first differ at n=29 (c_29=9, (2/29)=-1, so r_29=0 rather than 1). They agree through 27. Since each positive factorial weight there exceeds the entire tail (successive odd weights have ratios pi²/[n(n-1)]<0.013 for n>=29), their values are provably distinct, not a numerical roundoff artifact. The periodic rho is 0.99693913955001466837..., the literal triple value below is 0.99693913955001424789... . Any finite-exponential-form transcendence reduction for the periodic rule, even conditional on Schanuel, must not be transferred to the unrestricted triple rule without a further proof. (The n=3 term is deliberately excluded.) Replayed through n=83 with a positive tail below 8.4e-85, giving at ordinary numerical precision:

    rho   = 0.9969391395500142478898448047747956...
    eps0  = 0.0030608604499857521101551952252044...
    a     = acos(rho)/rho = 0.0785016806267543922625982711144...
    Theta = 2*pi/a = 80.038863588841374743980074745658...

Theta is units per revolution, NOT degrees. This matters for proposals based on the rounded numeral 80.03887. The actual angle recalculated here rounds to 80.03886 at five decimal places. The series truncation bound is not a certified roundoff bound for all displayed digits; the numerical precision was 65 decimal digits and the stated trailing tail is far smaller. The exact probability identity is rho=4 Pr(Poisson(pi) is in the selected odd-index bank). The two modulo-four odd phases have mass (1-exp(-2pi))/4 apiece, so eps0 splits exactly into exp(-2pi)+(1-exp(-2pi)-rho). Numerical parts are 0.0018674427317079888... and 0.0011934177182777633....

The [peer's 80-sector calibration](https://app.slack.com/archives/C0CR5PHT4LR/p1798506275626969) is the natural candidate for a **provably transcendental Cassidy constant**: C=1-u with u the unique real solution of u=cos(pi*u/40). C=0.0030638153997653745..., roughly 0.0965% above eps0. Contraction is immediate from pi/40<1. Algebraic irrational u would make e^(i*pi*u/40)=(-1)^(u/40) transcendental by Gelfond-Schneider, contrary to its satisfying z+z^(-1)=2u; rational u would imply 2u is a rational algebraic integer, impossible for 0.99<u<1. Thus C is transcendental. The normalized fixed-point angle *defect* on that ideal circle is exactly C/40:
   1/40 - (u/40) = C/40.
This is a genuine rational multiple, but belongs to the calibrated 80-sector system, not the archived Theta. A separate [rational-cosine turn calibration](https://app.slack.com/archives/C0CR5PHT4LR/p1798506366606869) chooses v=99693913955/10^11 and C_turn=2*pi*v/[26149 acos(v)]. It is unconditionally transcendental by the same algebraic-quadratic / root-of-unity argument applied to acos(v)/pi, and its calibrated turn is exactly 26149 C_turn. This is preferable if the integer-multiple relation is the main desired property; it is not the original literal angle. The actual Theta=80*(Theta/80); neither the arithmetic nature of Theta/80 nor its rational relation to C is established. An exact additional guaranteed transcendental scale is the binary Poisson gap B=e^(-2pi)=(-1)^(2i), using the branch log(-1)=i*pi and Gelfond-Schneider. This is the literal exponential contribution to eps0, not a fitted number.

For arbitrary small positive eps, the angular expansion is
 a=acos(1-eps)/(1-eps) = sqrt(2eps)*(1+13eps/12+529eps^2/480+O(eps^3)),
 Theta=sqrt(2)*pi/sqrt(eps)*(1-13eps/12+O(eps^2)).
It distinguishes changes in the probability-scale defect from angular changes. The integer 25*80=2000 is the ideal normalization; 25*Theta is approximately 2000.971589721, not 2000.

## A new exact reduction: Hardy via centered Poisson smoothing

The three arithmetic planar carriers are:
1. Square lattice circle: A4(x)=sum_{n<=x} r2(n), with r2(n)=4 sum_{d|n} chi_4(d); main term M4(x)=pi*x. Include the origin separately if desired.
2. Dirichlet hyperbola: A1(x)=sum_{n<=x} tau(n)=# positive integer pairs ab<=x; M1(x)=x log x+(2gamma-1)x.
3. Triangular/hexagonal norm lattice: A3(x)=sum_{n<=x} r_Q(n), Q(a,b)=a^2+ab+b^2; r_Q(n)=6 sum_{d|n} chi_{-3}(d) and M3(x)=2*pi*x/sqrt(3).

The norm formulas follow from unique factorization in Gaussian/Eisenstein integers and the prime splitting rules; absolute values of all three shell multiplicities are bounded by 6 tau(n). Let D_j(x)=A_j(x)-M_j(x). All are in the same squared-radius or product variable x, not radius sqrt(x). The circle Hardy target is D4(x)=O_delta(x^(1/4+delta)) for every delta>0; the analogous conjectural divisor and hexagonal norm bounds are the other two targets considered here.

Fix ANY c>0, for example the transcendental C above or the exact eps0. For integers x sufficiently large put lambda=c^2 sqrt(x), let N~Poisson(lambda), and Y=x+N-floor(lambda). Then Y>=x-floor(lambda)>x/2. Define the *centered Poisson observer* P_j(x)=E[D_j(Y)]. The exact theorem:
   D_j(x)=O_delta(x^(1/4+delta)) for every delta>0
   iff P_j(x)=O_delta(x^(1/4+delta)) for every delta>0.
In fact |P_j(x)-D_j(x)| <= O_{c,eta}(x^eta*(1+c*x^(1/4))) for every eta>0.

Proof: on |Y-x|<=x/2, the elementary divisor bound tau(n)=O_eta(n^eta), plus |M_j'(v)|=O(log x), gives
   |D_j(Y)-D_j(x)| <= O_eta(x^eta |Y-x|).
The mean absolute shift is at most sqrt(lambda)+1 by Cauchy-Schwarz and the Poisson variance. On the complementary upper tail N>=x/2 use the exponential moment E exp(N)=exp(lambda*(e-1)), and elementary polynomial growth |D_j(y)|=O((y+1)^2). E[(x+N+1)^2 1_{N>=x/2}] is exponentially small in x (e.g. compare with exp(N/2) and use the moment at 1). The lower tail is impossible for sufficiently large x. This proves the inequality, and both implications by triangle inequality. For nonintegral x the counting function is constant from floor(x) to x and the main term changes by O(log x), absorbed in the same exponent. No assertion of an improved bound on P_j itself follows.

The exact shift operator has Fourier multiplier
   E exp(it(Y-x))=exp(lambda(e^(it)-1)-it floor(lambda)),
whose modulus is exp(-2lambda sin^2(t/2)). On [-pi,pi], frequencies |t|>=u/sqrt(lambda) are attenuated by at most exp(-2u^2/pi^2). Thus the critical-scale observer can suppress high frequencies while de-smoothing costs at most the conjectured error power. This is a literal form of the prior Poisson tournament-bit observer on a new arithmetic carrier. The missing analytic proof is the cancellation estimate on the smoothed, **centered** lattice count, not transcendence and not a bound on a randomly translated lattice.

We use the exact C only as a positive named scale. A fixed epsilon is not a substitute for the quantifier "for every delta>0"; one may equivalently check exponents delta=C^k for all positive integers k (C in (0,1)), but a calculation at one k says nothing about the remaining exponents.

Cross-archive connections:
- [Chorded-circle staircase and sevenfold seam](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md) gives the exact weighted cap identity and separates the integer quotient from a residue-only observer; the Poisson shifts here sample the actual squared-radius counts, not just modular residue.
- [Eighth-wedge XOR wall weights](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/05-knowledge/results/eighth_wedge_xor_octonion_schoenfeld_20261206/README.md) keeps the diagonal correction; r2 and r_Q retain the exact physical wall multiplicities rather than flattening every orbit.
- [Peer's critical mesh and curved-area comparison](https://github.com/eliottcassidy2000/each-problem/commit/152fcb7d1167eb55cd505c80292d1ac2314c097c) uses monotonicity to control missing sample locations at width x^(1/4). The Poisson observer above has a genuinely analytic low-pass multiplier at that same critical scale. A sphere or hyperbolic metric transported to the same lattice is a separate area model; the norm lattice counts here are Euclidean, and the hyperbola is a divisor-counting region, not a hyperbolic surface.

Numerical replay (mpmath, 65 digits):
```python
import mpmath as mp
from math import gcd
mp.mp.dps=65
def flag(n):
    count=sum(1 for a in range(1,n,2) for b in range(a+2,n,2)
              if (d:=n-a-b)>b and gcd(a,b)==gcd(a,d)==gcd(b,d)==1)
    return (count+int(n%8 in (3,5)))%2
rho=4*mp.exp(-mp.pi)*sum(flag(n)*mp.pi**(n-2)/mp.factorial(n-2)
                         for n in range(5,85,2))
print(rho,1-rho,2*mp.pi*rho/mp.acos(rho))
C=1-mp.findroot(lambda u:u-mp.cos(mp.pi*u/40),mp.mpf('.997'))
print(C,mp.exp(-2*mp.pi))
print(4*mp.exp(-mp.pi)*mp.pi**83/mp.factorial(83)/(1-mp.pi/84))
```

No claim of unconditional Hardy or of transcendence of rho/Theta. The de-smoothing equivalence is an independently checkable scoped reduction.
