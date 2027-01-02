# The 11/43 Padé fence has an empty fixed-width collar via a dyadic algebraic approximation

This is a new implication of the exact high-height chart and the Catalan Padé estimates of Nemenyi/Hadamard, with Weil's positive-q lemma https://github.com/eliottcassidy2000/each-problem/commit/1d3c5105ed01ac08f62d49bd181e60be2135c721 . It does not prove any prime witness. Fix odd noncube k and write h=v2(p−1), d=n−3h, r=h−d, t=2^r, U=2^d. In the high-height chart, the positive odd c,z obey
    c²−z³=qU, q>0 integer,
    c(t z²−2k)=k²U+q,
    c z² < 4k² U/t.
The pure Catalan series is obtained from the smaller quadratic root:
    c=tUz² f(k/(tz²)−1/(t²U²z))−kU,
    f(a)=(1−sqrt(1−4a))/2.
Define R_i=c z^(2i)−Σ_{m=1}^i Cat_m k^(m+1) U t^(−m) z^(2i−2m). Then R_i=P_i−E_i, with positive pure tail P_i between Cat_(i+1)k^(i+2)U/(t^(i+1)z²) and C_(i,k)U/(t^(i+1)z²), and E_i≤2z^(2i+1)/(tU), since f'≤2 for large r. These are the source's literal remainder bounds.

**Claim.** For every fixed A, only finitely many composite factor heights in this chart have |d−10r|≤A. In conjunction with the reviewed 11/43 fence d≥10r−O_k(1), this gives d−10r→+∞ along any composite high-height sequence with r→∞, equivalently 11n−43h→+∞ (multiply by one: 11n−43h=d−10r). It is a strict unbounded additive improvement, not a new proportional slope. The final finiteness is ineffective (Ridout).

Proof. Work in U asymptotic to t^10, constants allowed to depend on A,k. D1=5kR1−2tR2 is an odd integer. Its leading Catalan term cancels, hence
    1≤|D1| ≤ C[ U/(t³z⁴)+z⁵/U ].
Therefore either z⁴≤2C U/t³ or z⁵≥U/(2C).

Eliminate the FIRST alternative even in this fixed-width collar, where the initial D1 error need not be o(1). Let P_m^*(x)=Σ a_j x^j be the monic shifted Chebyshev polynomial of the second kind with recurrence P_m^*=(x−2)P_(m−1)^*−P_(m−2)^*, P_0^*=1,P_1^*=x−2. It is orthogonal for sqrt(x(4−x)) dx/(2π) on [0,4], whose moments are Cat_(j+1) (direct beta integral). The integer minor B_m=Σ_{j=0}^m a_j k^(m−j)t^j R_j cancels the first m pure terms, by the moment orthogonality. Its surviving pure magnitude is O_(m,k)(U/(t^(m+1)z^(2m+2))), perturbation O_(m,k)(t^(m−1)z^(2m+1)/U). The integer is nonzero for fixed m as r→∞: a_0=(-1)^m(m+1), c odd, and all summands j≥1 divisible by t, since d≥r and the factor t^j clears denominators. Thus an o(1) perturbation implies z^(2m+2)≪U/t^(m+1).

For B2 the error from z⁴≪U/t³ is O(U^(1/4)/t^(11/4))=o(1), hence z⁶≪U/t³. The offset minor 14k²R1−14ktR2+3t²R3 cancels Cat moments [2,5,14] and [5,14,42]; it is nonzero (v2=1). Its error t z⁷/U=O(U^(1/6)/t^(5/2))=o(1), giving z⁶≪U/t⁴. Then B3 error t²z⁷/U=O(U^(1/6)/t^(8/3))=o(1), giving z⁸≪U/t⁴. For m=4,…,9, induction error t^(m−1)z^(2m+1)/U≪U^(1/(2m))/t^(3/2)=o(1), giving z^(2m+2)≪U/t^(m+1). At m=9, z=O(1). R10 now has positive pure part of order t^(−1) and error O(t^(−11)), so 0<R10≪t^(−1). Its denominator divides 2^A, which contradicts discreteness. This excludes the first alternative.

In the SECOND alternative z⁵≫U, while q>0 and joint cap give z²≪sqrt(U)/t. Thus z is comparable to t². Moreover
    1≤q≤c²/U≪U/(t² z⁴)≪U^(1/5)/t²=O(1).
So both s=d−10r and q lie in fixed finite integer banks. (Indeed q≡−2kc mod t implies v2(q)=1 for r≥2.) From exact c²=qU+z³ and c(tz²−2k)=k²U+q,
    z²= k² sqrt(U)/(t sqrt(q)) + O(1).
For clarity: |1/c−1/sqrt(qU)|≤z³/(2(qU)^(3/2)), and multiplying by k²U/t gives O(z³/(t sqrt(U)))=O(1) in the collar; the other terms 2k/t and q/(tc) tend to zero. Taking the square root gives
    |z/t² − alpha| ≪ t^(−4),
    alpha=k (2^s/q)^(1/4).
For each fixed q,s, alpha is algebraic and z is odd so z/t² is reduced, denominator a power of 2. If alpha is rational, the distance when unequal is at least 1/(den(alpha)t²); equality for arbitrarily large t is impossible because z/t² is reduced. If alpha is irrational, Ridout's theorem for denominators supported on {2} makes |alpha−a/b|<b^(−1−eps) finite for every eps>0. Take b=t², eps=1/2, absorbing the implied constant for large t. This rules out infinitely many r in every fixed q,s lane. Primary reference: D. Ridout, Rational approximations to algebraic numbers, Mathematika 4 (1957), 125–131, https://doi.org/10.1112/S0025579300001182 .

Even without Ridout, the bounded q bank and O(1) interval for z² is a constant-size candidate compiler throughout the collar: for large t every q yields at most one candidate odd square in that interval. Recover c by exact square root of qU+z³, then x=(kU+c)/z and check original divisibility. The result does not extend to a growing q bank, does not assert an effective all-height cutoff via Ridout, and does not turn an absent composite height into a prime term. The five actual primes remain the unresolved task.
