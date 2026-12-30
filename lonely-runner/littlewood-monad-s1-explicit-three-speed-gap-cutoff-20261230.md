# Transfer 1758 (Monad S1): explicit finite cutoff for the unrestricted three-speed measure gap

The archived [Monad S1, THM-391/HYP-2040](https://github.com/eliottcassidy2000/math/commit/869acf2d4937b7c9cf4bdc3b2764add38932dbc9) poses the sharp 1/28 mass gap for distinct primitive triples (a,b,c) other than {1,2,3}. The following gives an unconditional explicit finite reduction to maximum speed at most 903,168, together with two additional infinite eliminations. This does not claim the remaining finite census has been completed.

## 1. Elementary eliminations
At threshold 1/4 write g=1[||x||≥1/4] and X=2g−1. For distinct speeds the pair sign moment is chi4(a')chi4(b')/(a'b'), where reduced cofactors divide by their gcd; its absolute value is ≤1/3. The triple centered sign moment vanishes if an odd number of speeds have the minimum 2-adic valuation, by shifting t by 2^(−h−1). Thus for primitive triples not having exactly two odd speeds, triple moment vanishes. With all odd speeds, if dividing pairs by their odd gcds the signs are chi4(a)chi4(b). Either all three pair moments are positive, or at most two are negative; hence M≥(1−2/3)/8=1/24. With one odd speed only the even-even pair can contribute nonzero moment, so M≥1/12. In both cases the proposed gap holds strictly.

If any pair has gcd d>1 in a primitive triple, divide that pair by d and condition on x=dt. The remaining speed is coprime to d. Its literal preimage safe fraction is exactly 1/2 a.e. if d even, and at least (d−1)/(2d) if d odd, since d equally spaced phases are sampled in a half-circle. Pair mass is ≥1/6. Therefore M≥1/12 for d even and M≥1/18 for d odd≥3. Only pairwise coprime triples with two odd speeds and one even still need consideration.

## 2. A positive finite Fourier comparison
Let
    J_m(t) = |1+exp(2πit)+…+exp(2πi(m−1)t)|^4 / ((2m³+m)/3)
be the positive unit-integral Jackson kernel on R/Z. Its Fourier support is [−K,K], K=2(m−1). Its normalization follows by counting equal pair sums. On −1/2≤t≤1/2 the numerator is at most min(m⁴,(2|t|)^(−4)) by the elementary sine lower bound. Split the integral at |t|=1/(2m) to get
    ∫||t|| J_m(t) dt ≤ (m²/2)/((2m³+m)/3) ≤ 3/(4m).
Since the symmetric difference of a half-circle and its shift by t has length ≤2||t||, convolution g_m=g*J_m satisfies
    0≤g_m≤1,  ||g−g_m||_1 ≤3/(2m).

For ANY probability measure on T³ with all coordinate marginals uniform, expectation of the product g(x1)g(x2)g(x3) differs from that of g_m(x1)g_m(x2)g_m(x3) by at most 9/(2m), telescoping the three bounded factors. This applies both to actual speed orbits and to the reference subtori below.

Fix speeds v=(a,b,c) primitive. If the resonance vectors k∈Z³ with k·v=0, ||k||∞≤K span dimension 0 or 1, choose reference probability measure respectively full Haar T³ or Haar on the connected two-torus w·x=0, where w is the primitive integer generator of the rank-one direction. Every coordinate marginal of the reference is uniform: w has at least two nonzero coordinates, since v has positive entries. The g_m product expectations agree **exactly** on the actual orbit and this reference, because its Fourier expansion only sees the low-box resonance vectors, and w is primitive. It follows by two applications of the previous bound that
    |M(v)−M_ref| ≤ 9/m.

## 3. Rank-one reference minimum
For full Haar, M_ref=1/8. For the two-torus with w supported on two coordinates, the remaining coordinate is independent, and the pair moment is that of two distinct speed cofactors unless equal magnitudes (in which case the pair safe mass is 1/2). Hence M_ref≥1/12 by the pair formula.

For w supported on all three coordinates, pair centered moments vanish. If a component of w is even then the full centered moment vanishes as well, so M_ref=1/8. If all components are odd, using c_X(k)=−2chi4(k)/(πk) and the absolutely convergent sum over nonzero multiples of w gives
    E_ref X1 X2 X3 = − chi4(w1)chi4(w2)chi4(w3)/(2w1w2w3).
Indeed ∑_(j odd nonzero) chi4(j)/j³=π³/16, from the cubic Bernoulli Fourier series at 1/4 (equivalently β(3)=π³/32). Thus absolute value ≤1/2 and M_ref≥1/16. The computations can first be done with positive smooth convolution and then passed to the limit by the uniform-marginal L1 bound, so endpoint discontinuities introduce no issue.

In all cases rank ≤1 in the low box implies M(v)≥1/16−9/m.

## 4. An explicit finite bound
Take m=337, K=672. Then 1/16−9/337=193/5392>1/28 (cross multiplication 5404>5392). If max speed exceeds 2K²=903,168, the low box cannot contain two linearly independent resonance vectors: the primitive v would be parallel to their integral cross product, so each of its coordinates would be at most 2K² in absolute value. This contradicts the assumed maximum. Hence every primitive distinct triple above this explicit cutoff satisfies the desired gap **strictly**. Accordingly the full sharp measure gap reduces to finitely many pairwise coprime triples with two odd speeds, one even, maximum at most 903,168, also excluding the proven additive-return and integer-ratio families. This is an actual computable cutoff, much larger than the archive's checked range. It is not a report of an exhaustive census to that bound.

Three archive lenses: [Monad measure-gap correction](https://github.com/eliottcassidy2000/math/commit/869acf2d4937b7c9cf4bdc3b2764add38932dbc9), [band-limited observer](https://github.com/eliottcassidy2000/math/blob/e9304565bfc868a2629a8f846db18bdeb56bd2cf/agents/broadcast/MSG-626-from-opus-2026-03-24-opus-2026-03-24-s312-open-pro.md), and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The rank-one reference is the exact counterpart of the named [additive-return family](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e563fb1566e4f0b0ecd31b73da97aa57cb985f1); actual large-speed orbits with no short rank-two seam approach that regime. The remaining problem is a finite, potentially large arithmetic certification, not a proof of unrestricted n-runner LRC.
