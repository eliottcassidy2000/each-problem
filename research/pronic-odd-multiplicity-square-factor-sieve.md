# Log-saving sieve and conditional main term for odd pronic multiplicity

Extend the [square/special and Pell split](https://github.com/eliottcassidy2000/each-problem/commit/5023197db34a31f569fdaee3fd3f7db761e556dc). Let N_odd(X) count odd positive c≤X with τ(c)τ(c+1)/2 odd. Then
```
N_odd(X) ≪ X^(1/4)/log X.
```
More precisely, the variable-prime sandwich branch admits an absolutely summable square-multiplier tail at this scale. Under the ordinary one-polynomial [Bateman–Horn conjecture](https://www.ams.org/mcom/1962-16-079/S0025-5718-1962-0148632-7/S0025-5718-1962-0148632-7.pdf) for the specified fixed quadratic progressions, we obtain an explicit positive main-term constant. No uniform Bateman–Horn conjecture is used.

## Uniform cutoff in the square multiplier

Put A=X^(1/4)+O(1). The square c branch contributes O(log X) by the negative-Pell formula. The other branches have c=a²(a²+δ), with δ=±2, a positive odd and a≤A and a²+δ positive, and satisfy a²+δ=p v² for an odd prime p and odd v. Retain the extra condition v_p(v) even for the exact count. The branches are disjoint: the two flanks m−1,m+1 cannot both be odd squares, and c determines m. For the upper bound ignore the condition on v_p(v).

For fixed v≤A^(1/8) and any root a₀ modulo 2v² with odd a₀, take a=a₀+2v²t, so f(t)=((a₀+2v²t)²+δ)/v² is an integer quadratic on an interval of length A/(2v²)+O(1). It has at most two roots at every prime ℓ∤2v, and exactly ρ_δ(ℓ)=1+(-δ/ℓ) there. Sieve over these primes. Write
```
g_δ(v)=∏_(ℓ|v, ℓ odd)(1−ρ_δ(ℓ)/ℓ)^−1.
```
A [Selberg upper-bound sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/#sec-2) with support R=A^(1/10) gives for this progression
```
≪ A g_δ(v)/(v² log A) + A^(1/4).
```
For detail, the count at squarefree d is (interval length) ρ_δ(d)/d+O(ρ_δ(d)), and the usual Selberg remainder is bounded by Σ_{d≤R²}τ₃(d)ρ_δ(d)≪_ε R^(2+ε). In the Selberg denominator restrict to primes ≤R^η for a sufficiently small fixed η. Under normalized Euler-product weights ρ_δ(ℓ)/(ℓ−ρ_δ(ℓ)), the expected log of the product is Σρ_δ(ℓ)logℓ/ℓ≪η log R; Markov retains at least half of the product weight at size ≤R. The unrestricted product of those weights is ≍ log R/g_δ(v), or larger up to a fixed constant, by Mertens in the reduced classes mod 8, since the mean root count is one. Prime outputs at most R^η can be restored at cost O(R^η) by the quadratic degree bound. The number of root progressions is ρ_δ(v²)≤2^ω(v), by simple Hensel lifting at odd primes; hence the summed errors are power-saving and the summed main terms converge absolutely.

For A^(1/8)<v≤A^(2/3), dropping primality and counting just a²≡−δ mod v² yields
```
Σ_v O(2^ω(v)(1+A/v²)) = O(A^(9/10))
```
by 2^ω(v)≪_ε v^ε with a fixed sufficiently small ε. For v>A^(2/3) the prime satisfies p≪A^(2/3). For each such p all the positive odd solutions of a²−p v²=−δ in the range number O(log A), uniformly. In fact the ratio of a larger and smaller positive a+v√p is a positive integral norm-one unit: the inverse denominator is ±2 and the two coefficients in the product numerator are both even. A distinct ratio >1 has integer coefficients and trace at least four, hence is at least 2+√3. All a+v√p are O(A). Sum over the candidate primes to obtain O(A^(2/3)log A). This same gap argument explains why any fixed finite prime bank yields only O(log X).

Combining all three ranges, the count with v>V is
```
≪ (A/log A) Σ_(odd v>V) ρ_δ(v²)g_δ(v)/v² + O(A^(9/10)),
```
uniformly for fixed or variable V≥1, interpreting an empty small range as zero. The sum tends to zero as V→∞ since the numerator is O_ε(v^ε). This proves the unconditional bound and justifies taking a fixed-progression asymptotic before removing the multiplier cutoff.

## Conditional coefficient

Let S_δ be the prime-value singular series of (2t+1)²+δ. For every permitted odd v, each root progression has singular series
```
S_δ ∏_(ℓ|v) (ℓ−1)/(ℓ−2).
```
Indeed at odd ℓ|v the quotient polynomial is linear mod ℓ with nonzero coefficient 4a₀, replacing two roots by one; at 2 it stays odd. At all other primes its local root count is unchanged. Every relevant quadratic is irreducible (discriminant −16δ) and has no fixed prime divisor. For fixed v, discarding p for which v_p(v) is odd costs only finitely many solutions. The one-polynomial conjecture gives the contribution of each root progression as its series times A/(4v² log A). Using the uniform cutoff proved above, sum over v; at each odd prime split by (−δ/ℓ)=1 the sum over exponents e≥1 contributes 2/((ℓ−2)(ℓ+1)). The square branch is negligible. As A~X^(1/4) we obtain the conditional equivalent
```
N_odd(X) ~ (Σ_(δ=±2) S_δ ∏_(ℓ odd, (−δ/ℓ)=1)
                  [1+2/((ℓ−2)(ℓ+1))]) X^(1/4)/log X.
```
The thin Pell rails therefore do not describe the conjectural leading mass. The upper bound alone does not establish this asymptotic or give a lower bound of prime-value size.
