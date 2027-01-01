# Fewer prime scales for the cuspidal test: reciprocal pairing versus coherent phases

Source: [31 December release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026), Arithmetic Tensor Curve XX, [strip and prime Gram argument](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L4991-L5179) and [phase sum, Newton projector and realization](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L5306-L5446).

**Scope.** The algebraic statements below are elementary and independent of the preprint. The Hecke application assumes its analytic, representation-theoretic and controlled-test inputs. This is not a verification of those inputs. The resource being reduced is the largest prime scale in this particular implementation, not the degree of the resulting convolution polynomial.

## 1. The exact polynomial test

Let r≥2 and write K=binom(r,2), H=max(3,K+1). The paper uses r² scales. The following rational polynomial in just the first H consecutive reads, j=1,...,H, returns 1 for a cusp and 0 otherwise. The three lists allowed here are:

* all zeros (a longer block has been killed by the local symbol);
* all ones (one length-one block);
* u_j=m+Σ_{i=1}^k (z_i^j+z_i^(-j)), 2≤m≤r, 0≤k≤binom(m,2).

Indeed the m diagonal pairs are always present. Off the diagonal, equality of centered cuspidal types selects unordered pairs; the two orders give reciprocal phases. Coincident phases, including 1, are retained with multiplicity. No independence of these phases is assumed.

For a trial m define c_{−1}=0, c_0=1 and

    j c_j(m) = Σ_{a=1}^j (m−u_a)c_{j−a}(m).

Set

    R(u)=u_1 c_3(2) ∏_{m=3}^r ∏_{k=0}^{binom(m,2)} [c_{k+1}(m)−c_{k−1}(m)].

The test is R(u)/R(1,...,1). On the true m the generating series is

    exp( Σ_{j≥1}(m−u_j) w^j/j ) = ∏_{i=1}^k (1−z_i w)(1−w/z_i).

It is reciprocal of degree 2k, so the two coefficients adjoining its center agree. This also works for k=0. At m=2 the polynomial has degree ≤2; this is why c_3(2) works. On the cusp list the series is (1−w)^(1−m): coefficients are strictly increasing for m≥3, and c_3(2)=1. Hence the normalization is positive. The first factor handles the all-zero input exactly.

**Optimality for the relaxed reciprocal-pair model.** For r≥3, take m=r, k=K. Prescribe coefficients 0 through K from (1−w)^(1−r) and complete by reflection to degree 2K. This reciprocal polynomial has constant 1, nonzero reciprocal roots and even multiplicity at ±1 (write it as w^K times a polynomial in w+1/w). It therefore supplies K reciprocal pairs giving u_1=...=u_K=1 by the same triangular recurrence. The roots need not have modulus one. Still, any polynomial test vanishing for all *independently chosen* unit phases vanishes for all nonzero complex phases by the Laurent polynomial identity, one variable at a time. Thus K reads cannot work for that polynomial problem. For r=2 one primitive cube root already mimics the cusp for two reads. This does not assert optimality under the actual common-block constraints.

## 2. With genuine common phases, r+1 reads suffice for a threshold, sharply

Let the blocks be grouped by equal centered type with group sizes m_g. In the length-one case

    u_j = Σ_g |Σ_{b in g} x_b^j|²,   |x_b|=1.

Put D_J=(2/J) Σ_{j=1}^J (1−j/(J+1)) u_j. This is a convex average. On expanding, the nonnegative kernel |Σ_{a=0}^J z^a|²/(J+1) gives

    J D_J ≥ (J+1)m − Σ_g m_g² ≥ (J+1)m − m².

Only diagonal contributions have been kept after adding back the zeroth moment. At J=r+1 and 2≤m≤r the last expression is ≥2r, by concavity. Thus longer blocks give 0, cusps give 1 and all other lists give ≥2r/(r+1). An entry error less than (r−1)/(2(r+1)) preserves classification by nearest region.

At J=r the example of all (r+1)-st roots except one, in a single group, gives u_j=1 throughout. It even exhausts the ambiguity: equality forces m=r (since (m−1)(r−m)=0), one group, and every off-diagonal ratio a nontrivial (r+1)-st root. The example is realizable at the phase level by r twists of one character, rotating together to center their product. The threshold is **not** a polynomial projector.

## 3. Integration into the weighted Hecke approximation

For a direct substitution keep the paper's prime windows and replace its Newton derivative by R/R(1). The bounded inputs and fixed-rank polynomial give O_N(Q P^(−1/50)) error exactly as there, but primes are ≤2P^H, not 2P^(r²). A longer block still produces exact zero, including after the polynomial operations. Rank one still just takes the level unit.

There is a separate improvement preserving a **linear** spectral weight. For any fixed 0<ε<1/4, choose relative width δ=Y^(−1/4) with the same nonnegative bump. Then the entry error is

    O_{N,ε}(Q Y^(−1/4+ε)).

Indeed take σ=1/2+ε/2. The source's zero-free-disc proof of the logarithmic derivative estimate works down to σ: take a closed radius strictly between 3/2−ε/2 and 3/2 before applying Cauchy. The pole term on the shifted line is bounded in terms of ε. Combine the trivial Mellin bound and two integrations by parts to get min(1,δ^(−2)(1+|v|)^(−2)) up to a constant. Its integral against log(L(Q+2+|v|)) is O(δ^(−1) log(L(Q+2+δ^(−1)))), splitting at 1/δ. Thus the shifted integral is

    O_{N,ε}(Y^(−1/2+ε/2) δ^(−1) log(L(Q+2+δ^(−1)))).

Here L≤Y/4, and logarithms are absorbed using Q≥2. Higher prime powers cost O_N(Y^(−1/2)δ^(−1)log²Y); the pole smoothing costs O(Qδ) by the first absolute moment. The local symbol replacement remains O_N(1/Y). This also bounds the weight mass by applying the estimate in trivial rank one. In particular no Q² loss from a second-order Taylor estimate is necessary.

At X≥2, take P=X^E with integer E≥max(C+2,40,A/(1/4−ε)). Then for L≤X^C the composed scalar is uniformly bounded in terms of rank and ε, has error O_{N,A,C,ε}(X^(−A)Q), and uses primes ≤2X^(EH). The new fourth-root width is accessible by the same power operations; the rational normalization and fixed number of sums and convolutions are handled by the same controlled finite-test calculus. This conclusion depends on the same source inputs, not an unconditional zero-free claim.

## 4. Exact arithmetic check

The following standard-library replay includes repeated phases, reciprocal pairs off the unit circle, both signs of unit real phases, empty off-diagonal sets and both special lists. It checks 530 noncuspidal pair lists through rank five; the proof above covers every rank.

```python
from fractions import Fraction as F
from itertools import combinations_with_replacement as multis
def coeff(u,m):
    c={-1:F(0),0:F(1)}
    for i in range(1,len(u)+1):
        c[i]=sum((m-u[j-1])*c[i-j] for j in range(1,i+1))/i
    return c

def read(u,r):
    v=u[0]*coeff(u,2)[3]
    for m in range(3,r+1):
        c=coeff(u,m)
        for k in range(1+m*(m-1)//2):
            v*=c[k+1]-c[k-1]
    return v
tests=0
for r in range(2,6):
    H=max(3,1+r*(r-1)//2)
    assert read([1]*H,r)>0 and read([0]*H,r)==0
    for m in range(2,r+1):
        for k in range(1+m*(m-1)//2):
            for a in multis([F(-1),F(1),F(2)],k):
                u=[m+sum(x**j+x**(-j) for x in a) for j in range(1,H+1)]
                assert read(u,r)==0
                tests+=1
print(tests)
```
