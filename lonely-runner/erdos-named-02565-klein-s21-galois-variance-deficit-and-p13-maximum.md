# Klein S21: Galois variance deficit, exact maximum at thirteen

[Source HYP-3608](https://github.com/eliottcassidy2000/math/commit/df81cb08aadcd4088b45eb83a4c4a2ef6d4184be) catalogs the seven-core spectral landscape and conjecturally describes the doublet as a universal minimum across primes. The earlier [S11 counterexample and antipodal product](https://github.com/eliottcassidy2000/each-problem/commit/f11eff4b94cd8ffc4daa5cc4b3302baa51df5329) already refutes that general minimum; the present theorem concerns the opposite, maximal-gap end. We derive an analytic, all-prime deficit bound using integral difference counts and the degree of the actual Galois orbit. It proves the exact maximum at p=13 without a full spectral scan.

Let O⊆Z/p, p an odd prime, k=|O|. Write a_d=|O∩(O+d)| (in particular a_0=k), α_h=|Σ_{x∈O}ζ^(hx)|², g=min_{h≠0}α_h. For the nontrivial mode spectrum the mean is μ=k(p−k)/(p−1), and the mean of nonzero difference counts is λ=k(k−1)/(p−1). Let e=[Q(α_1):Q], which divides (p−1)/2 because α_1 belongs to the real cyclotomic subfield.

## Rational gap and Galois-orbit variance

The α_h for h≠0 are precisely the e distinct conjugates of α_1, each repeated (p−1)/e times. Thus g rational iff e=1, and then all α_h are equal. Since α_h is an algebraic integer, rational g is an integer. Fourier inversion says the spectrum is flat exactly when a_d is constant for all d≠0, i.e. O is a cyclic difference set (allowing trivial cases). This proves the source's prime-seven observation in every prime order.

Define v=mean_(h≠0)(α_h−μ)². The Fourier transform of a_0−k=0 and a_d−λ for d≠0 has zero trivial mode and nontrivial modes α_h−μ. Parseval gives
v = p/(p−1) Σ_{d≠0}(a_d−λ)².
Since the a_d are integers with mean λ, and θ=λ−floor(λ), the sum is ≥(p−1)θ(1−θ), by convexity or writing r=a_d−floor(λ) and r(r−1)≥0. Equality requires all counts to be floor or ceiling. If λ is integer and the spectrum is not flat, some deviations are positive and some negative; symmetry a_d=a_(-d) means they occur in ± pairs, so the sum is at least 4.

For e>1 let ε=μ−g. Write the e conjugates as μ+z_i with mean zero. Each z_i≥−ε and hence z_i≤(e−1)ε. Convexity of the square on this interval yields v≤(e−1)ε². Equivalently use (z_i+ε)((e−1)ε−z_i)≥0 and sum. The reverse bound v≥ε²/(e−1) follows by Cauchy on the other e−1 values after taking a minimum. Consequently
**g≤μ−√[p θ(1−θ)/(e−1)]**
when θ≠0, and for integer λ with nonflat spectrum,
**g≤μ−√[4p/((p−1)(e−1))]**.
Both upper bounds can be made degree-free by replacing e by (p−1)/2. For e>2 the variance inequalities are strict, because equality would repeat a conjugate and contradict the distinct roots of its irreducible polynomial. This is an actual quantitative distinction between nearly flat and flat, not a generic concentration interpretation across unequal cardinalities.

The basic upper bound μ≤(p+1)/4 is attained only at k=(p±1)/2 and flat difference counts. For p≡1 mod4 those balanced counts have θ=1/2, so no flat extremizer is possible there and the degree-free deficit is at least √(p/(2(p−3))). For p≡3 mod4 the Paley quadratic residue difference set attains μ=(p+1)/4, using its classical constant difference incidence. No claim that the Paley core is the unique extremizing difference set is made.

## Exact maximum at order 13

By complement symmetry assume 1≤k≤6. Then k≤3 gives g≤μ≤5/2. At k=4 μ=3 and equality means a (13,4,1) difference set; {0,1,3,9} is one (all twelve ordered nonzero differences occur once). At k=5, μ=10/3, λ=5/3, θ=2/3. Degree-free e≤6 gives
g≤10/3−√(26/45)<3.
At k=6, μ=7/2, λ=5/2, θ=1/2 gives
g≤7/2−√(13/20)<3.
Thus the **global maximum is exactly 3**, attained precisely by cyclic (13,4,1) difference sets and their complements. It is not the balanced cardinality and not the quadratic residue set. The actual normalized gap comparisons must keep size fixed.

An independently exact 715-subset difference-count census yields 52 such 4-sets, a single affine orbit; 52 complements. No complex floating-point comparison is needed. The following short replay verifies the orbit count, while the variance proof excludes all other sizes.

```python
from itertools import combinations
p=13
reps={}
for O in combinations(range(p),4):
    counts=[0]*p
    for x in O:
        for y in O:counts[(x-y)%p]+=1
    if counts[1:]!=[1]*(p-1):continue
    rep=min(sum(1<<((a*x+b)%p) for x in O)
            for a in range(1,p) for b in range(p))
    reps[rep]=reps.get(rep,0)+1
assert reps=={83:52}
```

## Archive and peer transfer boundaries

- [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) identifies the actual difference set; a scalar spectrum extremum need not choose a balanced cardinality when integrality intervenes.
- [Cubic period trace resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) motivates retaining all actual conjugates, here through e rather than an assumed cubic order.
- [Degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates the second moment and the omitted force; here Galois multiplicity makes a variance-to-minimum estimate exact.
- [Peer joint vertex register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4) likewise shows why the real physical joint count, not the individual histograms, is the input to a sharp correction.

The prime-order maximum is a restriction of the core Fourier spectrum, not a physical Lonely Runner decorrelation theorem. The prior positive/zero mass results stay separate.
