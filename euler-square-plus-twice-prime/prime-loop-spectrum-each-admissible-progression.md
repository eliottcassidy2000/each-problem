# Prime-loop multiplicity on each admissible unit progression

Continue the [marked pair chart](https://github.com/eliottcassidy2000/each-problem/commit/3e985518e191efe5fd400d2fccbd0e55126bab96), [frozen moment upper bound](https://github.com/eliottcassidy2000/each-problem/commit/573a2d3f57503342c58dafd2906af7ba0b8200d9), [weighted pair construction](https://github.com/eliottcassidy2000/each-problem/commit/75b2a23fee1b015eaadc8c4cc00e50f94b47e5ee) and [full spectrum argument](https://github.com/eliottcassidy2000/each-problem/commit/aa3cf854faab2399df16c041eff1e0dd26c6e5b7). A **target** progression costs one power of its modulus, not the four powers associated with one specified chart. The coefficient axes must be allowed to vanish locally.

Let b=log X, U=log b, w=X^(1/U²) and ν count distinct prime factors up to w. Take odd M≤b^D for fixed D, n a unit modulo M, and when 3|M require n≡2 mod 3. Restrict all sums below to positive N≤X, N≡3 mod 8, N≡n mod M. Write L for the number of representations N=a²+2p² with a>0 and p prime >√N/2. Uniformly in these progressions,

    Σ binom(L,2) z^ν(N) = (X/M) b^(2z−3+o(1))                   (z>0),
    #{N : L≥b^s} = (X/M) b^[α−1−α log(2α)+o(1)],   α=(1+s)/log 2,  s>0.

At s=0 replace the threshold by any fixed k≥2. For fixed integer r≥2 and z≥2^(1−r)/log 2 the r-th weighted binomial sum is (X/M) b^[2^(r−1)z−r−1+o(1)]. Parameters are fixed throughout. If 3|M and n≡1 mod 3, any loop would have p=3 and N<36, so the admissibility condition is necessary. A loop here uses **p²**, not p, as residual: this does not give Euler's conjectured prime exit.

## 1. An exact square in the chart count

Use residues A,B,g,h modulo M and put

    S=A²+2B², T=g²+2h², p=Ah−Bg, q=Ah+Bg.

Require ST=n and both owners p,q units. The number of charts is exactly

    ∏_{ℓ^e || M} ℓ^{3(e−1)} (ℓ−1) [ℓ−χ_{−8}(ℓ)−2·1_{n square mod ℓ}]².

At an odd prime write f=ℓ−χ_{−8}(ℓ). Every nonzero norm fiber has f points, from the split product or the quadratic field norm. Thus (ℓ−1)f coefficient pairs have S nonzero, each with f choices for T=n/S. On p=0 the root 2Bh+Ag has square n; the map to this root and p has determinant S. The same holds for the opposite root and q up to signs. Hence for nonsquare n nothing is removed. For square n each line removes two solutions; they are disjoint on the nonzero fiber unless AB=0, when they coincide. Exactly 2(ℓ−1) coefficient pairs have AB=0. This gives (ℓ−1)(f²−4f+4) in the square case. Smooth lifting in the two T variables (one derivative is a unit) yields ℓ³ choices per further digit with A,B also moving. Multiply by CRT. In particular there are M³ b^o(1) charts uniformly in admissible classes, since Σ_{ℓ|M}1/ℓ=o(U). At 3 we need AB=0, so excluding such coefficients would incorrectly lose every admissible class there.

## 2. Lower bound without a coprimality mistake in the new modulus

Use the same dyadic H and boxes as the weighted pair construction: Y=√X, Y^.10≤H≤Y^(1/6), B/H in [1,1.05], A/H in [2.7,2.8], odd coprime A,B; p/Y in [.295,.296], q/Y in [.301,.302]. The actual parameters are g=(q−p)/(2B), h=(q+p)/(2A) with q≡p mod B, q≡−p mod 4A. They are recoverable from each pair, and we use disjoint shells.

Fix one admissible chart. Impose its A,B residues and p residue. Since S is a unit, (A,B) is primitive at every marked prime. Write q=q₀+4ABt for the base progression. Then (g,h) varies by (2A,2B)t, which parametrizes **bijectively** the solutions of Ah−Bg=p modulo M: locally at each prime power one coefficient is invertible. Therefore precisely one t class modulo M hits the chart, yielding one reduced class modulo **4ABM**. This works even when M and AB share factors: the statement is not an application of coprime CRT to q mod M.

Here are the uniformity details for the cited short expansions.

* Omit primes dividing M from both short sieves (S and T are already units). The coefficient-box main term for each chart is H² M^(−2)b^(z−1+o(1)); for a lower bound use the same lower truncation, counting the additional lattice classes by CRT. All unmarked moduli have size X^o(1), and factors M^O(1) do not affect the power saving in lattice errors. The missing Euler factors change the exponent by o(1). Large common divisors cost O(H²/w) unweighted; the cited Cauchy bound is still negligible. For z>1 truncate ν(S) at C₀U with C₀ depending also on D, so that the cited 2^(−C₀U) times a fixed log power is negligible against the shrunken main term.
* The p progression costs 1/φ(M) by Siegel–Walfisz. Relative to 1/φ(4AB), the q progression costs φ(4AB)/φ(4ABM) between 1/M and 1/φ(M), hence M^(−1)b^o(1). The other T-factor main term remains b^(z−1+o(1)). For each squarefree unmarked selection d the q modulus is 4ABMd≤Y^(1/3+o(1)). For fixed M and p, the number of A,B,d giving each modulus is bounded by the same divisor power, and the unmarked lifted classes contribute at most 2^ω(d). Thus the same divisor-weighted Bombieri–Vinogradov discrepancy with arbitrary logarithmic savings absorbs the fixed costs in M and the truncated weights. Equivalently take the saving larger by a fixed multiple of D before summing over all charts. This is not a pointwise assertion for q in a polynomial-size modulus.

The coefficient estimate here is for the retained main term of the lower construction. Summing the shells and primes as in the pair proof gives a lower bound X M^(−4)b^(2z−3+o(1)) for each chart. Their actual parameter sets are disjoint. Section 1 recovers three powers of M.

## 3. Matching upper shift and passage to distinct targets

For each fixed positive integer r repeat the frozen proof of (1) in the linked upper bound. Discarded nonprimitive targets, small N and high-ν tails are still negligible by choosing the available log savings larger than D. For frozen norm product F, discard gcd(F,M)>1. The free factor γ=x+y√−2 must satisfy

    x²+2y² ≡ n/F mod M.

There are M∏_{ℓ|M}(1−χ_{−8}(ℓ)/ℓ) solutions modulo M, by the same norm and lifting count. Omit marked primes from the short sieve. CRT with each remaining modulus multiplies the area term by M^(−1)b^o(1); the box error gains at worst a fixed power of M, negligible since the free side is ≥X^(1/(4·2^(r−1))). No restriction is needed on the remaining frozen sum beyond the original estimate. This proves

    Σ binom(L,r) z^ν(N) ≤ (X/M) b^[2^(r−1)z−r−1+o(1)]

for every fixed z>0. The crucial point is the **same** factor for every moment.

For clarity, in a band |ν/U−α|≤ε the exponents after removing X/M are E_r=α−1−α log(2α)+r(α log 2−1) up to O(ε), as upper bounds for each moment and a lower bound at r=2. The latter follows by tilting at z=α/2 and comparing with ze^(±t) for small t; the common factor cancels. For σ=α log 2−1>0, pairs with L outside b^(σ±η) are negligible in that band by multiplying the first moment by b^(σ−η) and the third by O(b^(−σ−η)), taking ε sufficiently small. Divide the retained pairs by b^(2σ+2η) for the distinct-target lower bound, approaching the requested α from above. For the upper bound split ν at αU: above it use r=1 at z=α, below it choose r≥2 with z=α/2^(r−1)<1 and divide by the appropriate binomial threshold and weight. At fixed k use r=2 below the split. Both give E_0. Weighting the same retained targets at α=2^(r−1)z gives the higher moments claimed, approaching the endpoint from above.

## Local replay

This checks all unit classes in eight small rings, including prime powers and an overlapping composite modulus. It is not the proof of the global estimates.

```python
from collections import Counter
from itertools import product
from math import gcd
for m in (3,5,7,9,11,15,25,27):
    Z=range(m)
    C=Counter()
    for A,B,g,h in product(Z,repeat=4):
        n=(A*A+2*B*B)*(g*g+2*h*h)%m
        p,q=(A*h-B*g)%m,(A*h+B*g)%m
        if gcd(n*p*q,m)!=1: continue
        C[n]+=1
        assert sum(((g+2*A*t-g)%m==0 and (h+2*B*t-h)%m==0) for t in Z)==1
    assert set(C)=={n for n in Z if gcd(m,n)==1 and (m%3 or n%3==2)}
    for n in Z:
        if gcd(n,m)!=1: continue
        expected=1
        for l in (3,5,7,11):
            if m%l: continue
            e=1
            while m%(l**(e+1))==0: e+=1
            chi=1 if pow(-2,(l-1)//2,l)==1 else -1
            f=l-chi-2*int(pow(n,(l-1)//2,l)==1)
            expected*=(l-1)*f*f*l**(3*(e-1))
        assert C[n]==expected
    print(m,sorted(set(C.values())))
```
