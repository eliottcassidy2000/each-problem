# Fixed powerclass of a moving leading coefficient: unconditional Ridout obstruction

2027-01-02. Extends the peer rational/fractional Newton discussion and affine-gap abc proposal. Fix one of the five k=21181,22699,24737,55459,67607 (each has an odd prime of valuation one), and n(t)=a+Lt with L>0. Write N=1+k2^n. The following applies to a much broader moving coefficient class; it is not a prime occurrence result.

## A denominator lemma allowing arbitrary polynomial-height primes

Let alpha be a fixed positive algebraic number, u>=c_0 t, c_0>0, and let the integer numerator P and positive denominator Q 2^u satisfy Q<=t^C. Suppose
|alpha-P/(Q2^u)| <= t^C 2^(-2u).
If alpha is irrational this has only finitely many t, by the full p-adic product form of [Ridout's theorem](https://doi.org/10.1112/S0025579300001182), not the restricted S-smooth denominator corollary (see also the exact [theorem statement](https://math.mit.edu/~drew/abc-lean/index.html) under Roth.lean). Indeed let d0=gcd(P,Q2^u), reduce p/q, and use |q|_2<=d0*2^(-u). Since p/q is close to alpha, height H=max(|p|,q)<=C_alpha t^C 2^u/d0. For any fixed 0<eps<1,
H^(2+eps)|alpha-p/q||p|_2|q|_2 <= t^O(1) 2^(-(1-eps)u) d0^(-1-eps) ->0.
An infinite sequence would give infinitely many distinct rational approximants, contradicting Ridout with S={2}. If alpha is rational, the nonzero separation from P/(Q2^u) is at least 1/(den(alpha) Q2^u), so the approximation must eventually be equality. This proof permits *unbounded and varying odd prime support of Q*, and does not assume effective Roth or abc.

## The moving powerclass theorem

Fix d>=2 and any integer coefficient sequences A(t)>0, B_0(t),...,B_(d-1)(t), all polynomially bounded in |t| (in particular any integer polynomials in t). Consider the exact factor-template equation
```
A(t) G^d + sum_{j<d} B_j(t) G^j = 1+k2^n,
G a positive divisor of N.
```
On ANY subsequence on which A(t) belongs to a fixed rational d-th-power class c, with A=c R^d, c>0 rational fixed and R>0 rational of polynomial height, there are only finitely many successes. In particular the coefficient may be genuinely moving and the subsequence need not be an arithmetic progression. If A is integral and c fixed, R automatically has bounded denominator (write c=s/v in lowest terms and compare prime valuations), and polynomial numerator. It follows that every infinite successful family must have infinitely many distinct leading d-th-power classes. If A is a fixed constant times a rational-function d-th power, all successes are finite.

Proof. Since A>=1 and all coefficient heights are polynomial, a positive integer solution G grows exponentially and the leading monomial dominates at scale G: first compare the absolute sum to t^C (G+1)^d to force exponential G, then divide by A G^d. Depress the polynomial by W=G+B_(d-1)/(d A). Multiplying the divided equation by R^d gives Z=RW and
Z^d + sum_{j<=d-2} D_j(t) Z^j = N/c,
with each rational D_j of polynomial height. Hence Z~(k/c)^(1/d) 2^(n/d)>0, and subtracting powers yields
Z=(k/c)^(1/d) 2^(n/d)+O(t^C 2^(-n/d)).
For each fixed residue r of n modulo d put u=(n-r)/d, alpha=(k2^r/c)^(1/d). The rational Z has denominator Q of polynomial height, because Z=RG+R B_(d-1)/(d A), G integral. Thus Z/2^u approximates alpha in the preceding lemma. Irrational alpha gives finite successes. For rational alpha, every sufficiently large success has Z=alpha 2^u exactly.

The rational case is not a loophole: put h=R B_(d-1)/(d A). Then alpha2^u=RG+h, and N=1+c(RG+h)^d. Clearing denominators of this binomial relation shows that G divides a fixed polynomial-height integer multiple of 1+c h^d. This rational number is nonzero: otherwise (h/alpha)^d=-1/(k2^r), impossible at an odd valuation-one prime of k. The integer multiple has polynomial size (take a common denominator for c,R,h and its dth power), whereas G is exponentially large. Contradiction. This last step uses the actual divisibility, not merely integrality of a real root.

## Affine factor-gap corollary
If two positive factors G,H satisfy GH=N and a(t)G+b(t)H=c(t), with nonzero integer polynomial-height a,b and polynomial-height c, like signs are impossible at large t (a,b have absolute value >=1, |aG+bH|>=2sqrt(N)). Opposite signs yield D=aG-bH with D^2=(-4ab)k2^n+c^2-4ab. If -ab belongs to a fixed squareclass lambda>0 on an infinite subsequence, write -ab=lambda R^2; divide by 4R^2 2^(2u), n=2u+r. The positive rational approximant |D|/(2 R 2^u) differs from sqrt(lambda k2^r) by O(t^C 2^(-2u)); its non-dyadic denominator has polynomial height. If this target is irrational, Ridout applies. If rational, eventual exact equality contradicts c^2-4ab>0. Thus even with moving coefficients, any infinite affine-gap rule must visit infinitely many squareclasses of -ab. This handles the constant-times-square family unconditionally, while the general moving-squareclass problem (Gauss's abc approach) remains separate.

The theorem gives an obstruction to finite compositeness rules, not a proof that any of the five k has a prime term. It is useful precisely because it also handles the BOTH-endpoints F-adic diagrams with rational moving scale. Three distinct archive ideas: [rounding and Ferrers tariffs](https://github.com/eliottcassidy2000/math/commit/199d77ee4787f5623c742e00e3ebea7180bef8ef), [signed CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), and [private guard digits](https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e). The variable denominator is a marked height defect, not a new fixed prime alphabet.
