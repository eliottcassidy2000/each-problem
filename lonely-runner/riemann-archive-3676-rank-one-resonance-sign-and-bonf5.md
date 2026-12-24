# S262: all-order rank-one resonance sign, exact triple clock, sharp BONF5 Haar correction

Rotation 112/5047, index 3676. [Opus S262](https://github.com/eliottcassidy2000/math/commit/1aae86110c1bbecbba693bfd9ccadbe505de263e) identifies the missing multi-runner part of the bilinear completion identity. We give a precise all-support theorem when the relation lattice has rank one, including actual pairwise-coprime persistent triple bias. It also tightens the concurrent rank-one Haar BONF5 estimate of [Euclid S128c35](https://github.com/eliottcassidy2000/each-problem/commit/c2bcfe8ad71aec6f12ef454ef519a53ab63433fc).

## 1. Exact sign and magnitude of a SINGLE primitive relation, every support size

Let x be Haar on a connected torus subgroup of T^n whose character annihilator is Z*lambda, lambda primitive, with support I of size s>=2 and each lambda_i nonzero there. Put F_i(x)=1[||x_i||<rho]-2rho, 0<rho<1/2. Every proper subset of I has independent uniform coordinates. Its full centered moment is
```
K_lambda = E prod_{i in I} F_i = sum_{h nonzero} prod_i sin(2*pi*h*rho*|lambda_i|)/(pi*h*|lambda_i|).
```
Indeed Fourier orthogonality retains only multiples of lambda; Fejer approximation gives the formula rigorously (the retained series is absolutely summable for s>=2). This also equals the full bad-intersection excess over (2rho)^s.

Write beta_i=frac(rho*|lambda_i|). If any beta_i is 0 or 1/2, K=0. Otherwise fold x_i=min(beta_i,1-beta_i) into (0,1/2), and set sign_i=+1 for beta_i<1/2, -1 otherwise. Let f_i be the centered circular interval indicator of radius x_i; then exactly
```
K_lambda = (prod sign_i)/(prod |lambda_i|)
          * [ (f_1 * ... * f_s)(0) - prod 2*x_i ].
```
The bracket is STRICTLY POSITIVE. Proof: centered arcs are even and nonincreasing in circular distance. Convolving a symmetric decreasing integrable function f with an arc of radius x preserves that property: the a.e. derivative of its convolution at t in [0,1/2] is f(t+x)-f(t-x)<=0, since circular distance of t+x from zero is >=|t-x|. Induct. The convolution is continuous and symmetric decreasing; its first Fourier coefficient is prod sin(2*pi*x_i)/pi>0, so it is nonconstant. Its maximum at 0 strictly exceeds its mean. In fact the bracket is at least that positive first coefficient by applying |hat G(1)|<=int G to the nonnegative function G=F(0)-F(t), F the convolution. Thus the sign is EXACT for EVERY support size, independently of cancellations between individual harmonics. This is a rank-one relation statement, not arbitrary rank-two or Gowers independence.

For rational x_i the positive magnitude is an exact finite spline evaluation: ordinary convolution of the intervals [-x_i,x_i], periodized at zero, gives
```
(f_1*...*f_s)(0)
 = 1/(s-1)! sum_{m integer, |m|<=sum x_i}
       sum_{J subset I} (-1)^|J| (m+sum x_i-2 sum_{i in J}x_i)_+^(s-1).
```
The inner expression is the elementary interval convolution via repeated integration/inclusion-exclusion. Thus no infinite Fourier truncation is needed. At rho=1/14 the zero condition is 7 divides at least one |lambda_i|; otherwise the sign is the product of the signs of their residues folded from 1..6 and 8..13. Both the exact sign and the positive magnitude use the actual relation coefficients, not pair marginals.

## 2. Complete triple law and literal pairwise-coprime examples
For s=3 and positive absolute relation coefficients a,b,c, the convolution formula also has a short Bernoulli form:
```
K = [B3(rho(a+b-c))+B3(rho(a-b+c))+B3(rho(-a+b+c))
          -B3(rho(a+b+c))]/(3*a*b*c),
B3(x)=frac(x)*(frac(x)-1/2)*(frac(x)-1).
```
This follows from the product-to-sum identity for three sines and the Fourier series of B3 (or by expanding the spline formula).

Use actual speeds g,jg+1,(j+d)g+1, for fixed positive j,d and g tending to infinity. The two-torus limit from S260 has phases U,Y,Y+dU with U,Y independent Haar. Its primitive relation has absolute coefficients (d,1,1). Pair covariances of actual speeds are bounded by gcd(v,w)^2/(3vw), vanishing as g tends to infinity for fixed j,d. For d=1 every pair is literally coprime, and these three speeds also occur in S261's primitive DC family with g=1 mod360360, j=2. Yet their centered triple moment tends to 17/1372, a fixed nonzero value; joint bad mass tends to 3rho^2=3/196. Pairwise cancellation has no uniform extension to this triple.

At rho=1/14 the complete d-clock is
```
1372*d*K_(d,1,1) for residues d mod14=0,...,13:
0,17,20,16,12,8,4,0,-4,-8,-12,-16,-20,-17.
```
One can also derive it by integrating 2/d times the triangular overlap pulse (2rho-||z||)_+ on [0,d*rho], then subtracting (2rho)^3. The actual triple intersection differs from this torus limit by at most 2rho/g: at fixed U in its bad arc, the other two circle arcs have at most one common connected interval, and shifted g-grid counting costs <=1/g. Direct exact interval replays checked 448 triples (g=2,3,5,7,11,17,23,41; j=1,2,7,13; d=1..14), including every pair covariance bound. A separate 46,376 folded triple sign checks over denominators 2P, P=2..32 matched the sign theorem. For any fixed d, taking g a multiple of d gives all three actual speeds pairwise coprime; the DC embedding is specifically d=1.

## 3. Sharp worst rank-one correction for the 13-runner degree-five Bonferroni Haar law
For W=number of bad runners and Q5(W)=sum_{k=0}^5 (-1)^k C(W,k), its independent expectation at rho=1/14 is 2052/16807. If there is only one primitive relation of support s, all subsets not containing its full support remain independent, and subsets containing it have extra moment K times (1/7)^(k-s). Hence the exact correction is
```
Delta_s = K * (-1)^s * sum_{j=0}^{5-s} (-1)^j C(13-s,j)/7^j
```
for s<=5, and zero for s>5. This is a Haar subgroup identity, not a claim that an arbitrary integer tuple has only one relation.

Using the spline formula, enumerate absolute magnitudes modulo14 with the smallest positive representative in each nonzero, non-7 residue class. For any negative correction its magnitude is maximized by minimizing these denominators, since the numerator and sign depend only on residue class. The resulting finite enumeration may include nonprimitive candidates, which is safe for a uniform lower bound; all actual worst representatives below are primitive.
```
s=2 coefficient 24/343    worst -144/218491  at (1,13)
s=3 coefficient -24/49    worst -102/16807   at (1,1,1)
s=4 coefficient -2/7      worst -22/50421    at (1,1,1,1)
s=5 coefficient -1        worst -613/3226944 at (1,1,1,1,1)
```
This is an exact 6,175 multiset audit across s=2..5 (12 nonzero allowed residues). For example s=3 opposite coefficients in relation g+w-(g+w)=0 realize the magnitude (1,1,1) in the torus limit; one may add ten free Haar coordinates to realize its support-three rank-one law. Thus the sharp worst negative correction over this Haar class is **102/16807**, improving the previous conservative 144/16807. The exact residual Q5 expectation is at least **1950/16807**, attained in this rank-one Haar model. This does not itself give the finite integer transfer, which requires quantitative exclusion of any other short relations and an approximation argument; Euclid's separate finite Fejer transfer controls that distinction.

Replay for each multiset A: set X=sorted(min(a,14-a) for a in A), S=sum X. Compute convolution value in units 1/14 by summing (-1)^|J| max(0,14m+S-2sum_{j in J}X_j)^(s-1) over m from floor(-S/14)-1 to floor(S/14)+1 and every subset J, divide by (s-1)!14^(s-1); subtract prod(2X_i)/14^s. Multiply by (-1)^#(a>7)/prod(A), then the displayed Bonferroni coefficient. All exact rational.

## Fresh archive roots
* [Pascal pair graph valuation colors](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/pascal-pair-graph-valuation-colors.md): a complete pair-edge observer explicitly leaves higher-support constraints. Here a primitive support-three relation gives the first persistent signed correction.
* [Moment dual to frequency-fiber energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/moment-dual-to-frequency-fiber-energy.md): weighting actual frequency-fiber collisions matters; the current rank-one support can be summed exactly by a spline instead of a magnitude bound.
* [14 Ramanujan exponent and Camion grouping](https://github.com/eliottcassidy2000/numerology/blob/main/14/20261212-euclid-ramanujan-bound-camion-smith-exponent.md): exact two-shore grouping and a strict scoped exponent are independent analogies for the 14-residue fold, not an implication from automorphic theory.
* Euclid's rank-one generic BONF5 proof above motivated computing the *exact* worst signed correction; peer [Gauss adjacent-root moment bank](https://github.com/eliottcassidy2000/each-problem/commit/07df1a665e0cf7177822a2bd4f8a13b183d5ccb2) can use this same relation fingerprint for higher optimizers because all affected moments are known on this Haar class.

The correct next question is interacting independent relations of rank at least two; the rank-one sign does not persist automatically when several Fourier constraint lines meet. No unrestricted covering-min or LRC claim.
